import { describe, expect, test } from 'bun:test';
import { Timestamp } from '@bufbuild/protobuf';
import { Message } from '@chatto/api-types/api/v1/message_types_pb';
import {
  RoomMessagePosted,
  RoomTimelineEvent,
  RoomTimelinePage,
} from '@chatto/api-types/api/v1/room_timeline_pb';
import {
  RealtimeProjectionEvent,
  RealtimeProjectionOperation,
  RealtimeProjectionReset,
  RealtimeProjectionRoomTimelineEventRemove,
  RealtimeProjectionRoomTimelineEventUpsert,
  RealtimeProjectionRoomTimelineReplace,
} from '@chatto/api-types/realtime/v1/realtime_pb';
import { ProjectionState } from '../src/realtime/reducer.ts';

const ROOM = 'Rtestroom0000001';

function messageEvent(opts: {
  eventId: string;
  body: string;
  actorId?: string;
  createdAt?: Date;
  deletedAt?: Date;
}): RoomTimelineEvent {
  return new RoomTimelineEvent({
    id: opts.eventId,
    actorId: opts.actorId ?? 'Uactor0000000001',
    createdAt: Timestamp.fromDate(opts.createdAt ?? new Date('2026-08-01T12:00:00Z')),
    event: {
      case: 'messagePosted',
      value: new RoomMessagePosted({
        message: new Message({
          id: `M${opts.eventId}`,
          roomId: ROOM,
          body: opts.body,
          deletedAt: opts.deletedAt ? Timestamp.fromDate(opts.deletedAt) : undefined,
        }),
      }),
    },
  });
}

function systemEvent(eventId: string): RoomTimelineEvent {
  // user_joined_room — a timeline event that is not a message.
  return new RoomTimelineEvent({
    id: eventId,
    actorId: 'Uactor0000000001',
    event: { case: 'userJoinedRoom', value: {} },
  });
}

function upsert(event: RoomTimelineEvent): RealtimeProjectionEvent {
  return new RealtimeProjectionEvent({
    operations: [
      new RealtimeProjectionOperation({
        operation: {
          case: 'roomTimelineEventUpsert',
          value: new RealtimeProjectionRoomTimelineEventUpsert({ roomId: ROOM, event }),
        },
      }),
    ],
  });
}

function replace(events: RoomTimelineEvent[]): RealtimeProjectionEvent {
  return new RealtimeProjectionEvent({
    operations: [
      new RealtimeProjectionOperation({
        operation: {
          case: 'roomTimelineReplace',
          value: new RealtimeProjectionRoomTimelineReplace({
            roomId: ROOM,
            page: new RoomTimelinePage({ events }),
          }),
        },
      }),
    ],
  });
}

function remove(eventId: string): RealtimeProjectionEvent {
  return new RealtimeProjectionEvent({
    operations: [
      new RealtimeProjectionOperation({
        operation: {
          case: 'roomTimelineEventRemove',
          value: new RealtimeProjectionRoomTimelineEventRemove({ roomId: ROOM, eventId }),
        },
      }),
    ],
  });
}

function reset(): RealtimeProjectionEvent {
  return new RealtimeProjectionEvent({
    operations: [
      new RealtimeProjectionOperation({
        operation: { case: 'reset', value: new RealtimeProjectionReset() },
      }),
    ],
  });
}

describe('ProjectionState', () => {
  test('first upsert of a message is message-new', () => {
    const state = new ProjectionState();
    const changes = state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    expect(changes).toHaveLength(1);
    expect(changes[0]).toMatchObject({
      kind: 'message-new',
      message: { eventId: 'E1', roomId: ROOM, body: '!ping', deleted: false },
    });
  });

  test('second upsert of the same event is message-edit, not message-new', () => {
    const state = new ProjectionState();
    state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    const changes = state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping edited' })));
    expect(changes[0]).toMatchObject({
      kind: 'message-edit',
      message: { eventId: 'E1', body: '!ping edited' },
    });
  });

  test('timeline replace materialises history without emitting message-new', () => {
    const state = new ProjectionState();
    const changes = state.apply(
      replace([
        messageEvent({ eventId: 'E1', body: 'old one' }),
        messageEvent({ eventId: 'E2', body: '!ping' }),
      ]),
    );
    expect(changes).toEqual([{ kind: 'timeline-replace', roomId: ROOM }]);
    // …and a later upsert of an event the replace already carried is an edit.
    const after = state.apply(upsert(messageEvent({ eventId: 'E2', body: '!ping' })));
    expect(after[0]?.kind).toBe('message-edit');
  });

  test('a replayed upsert after reconnect (same id) does not re-trigger message-new', () => {
    const state = new ProjectionState();
    state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    // Server replays the same upsert when resuming from a cursor.
    const replayed = state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    expect(replayed[0]?.kind).toBe('message-edit');
  });

  test('deleted messages carry the deleted flag', () => {
    const state = new ProjectionState();
    state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    const changes = state.apply(
      upsert(messageEvent({ eventId: 'E1', body: '!ping', deletedAt: new Date() })),
    );
    expect(changes[0]).toMatchObject({ kind: 'message-edit', message: { deleted: true } });
  });

  test('remove deletes the event and reports it once', () => {
    const state = new ProjectionState();
    state.apply(upsert(messageEvent({ eventId: 'E1', body: 'bye' })));
    expect(state.apply(remove('E1'))).toEqual([
      { kind: 'message-remove', roomId: ROOM, eventId: 'E1' },
    ]);
    // Removing an unknown event is a no-op, not an error.
    expect(state.apply(remove('E1'))).toEqual([]);
  });

  test('reset clears all state; a previously seen id becomes new again', () => {
    const state = new ProjectionState();
    state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    expect(state.apply(reset())).toEqual([{ kind: 'reset' }]);
    // After a compacted reset the seen-set is gone by design; the dispatcher's
    // age guard is what prevents acting on this again.
    const changes = state.apply(upsert(messageEvent({ eventId: 'E1', body: '!ping' })));
    expect(changes[0]?.kind).toBe('message-new');
  });

  test('non-message timeline events are ignored', () => {
    const state = new ProjectionState();
    expect(state.apply(upsert(systemEvent('E9')))).toEqual([]);
  });

  test('unknown operations are ignored', () => {
    const state = new ProjectionState();
    const event = new RealtimeProjectionEvent({
      operations: [new RealtimeProjectionOperation({})],
    });
    expect(state.apply(event)).toEqual([]);
  });

  test('a mixed frame applies operations in order', () => {
    const state = new ProjectionState();
    const mixed = new RealtimeProjectionEvent({
      operations: [
        new RealtimeProjectionOperation({
          operation: {
            case: 'roomTimelineReplace',
            value: new RealtimeProjectionRoomTimelineReplace({
              roomId: ROOM,
              page: new RoomTimelinePage({
                events: [messageEvent({ eventId: 'E1', body: 'history' })],
              }),
            }),
          },
        }),
        new RealtimeProjectionOperation({
          operation: {
            case: 'roomTimelineEventUpsert',
            value: new RealtimeProjectionRoomTimelineEventUpsert({
              roomId: ROOM,
              event: messageEvent({ eventId: 'E2', body: '!ping' }),
            }),
          },
        }),
      ],
    });
    const changes = state.apply(mixed);
    expect(changes.map((c) => c.kind)).toEqual(['timeline-replace', 'message-new']);
  });

  test('per-room timeline is pruned to its cap by insertion order', () => {
    const state = new ProjectionState();
    for (let i = 0; i < 520; i++) {
      state.apply(upsert(messageEvent({ eventId: `E${i}`, body: `m${i}` })));
    }
    const timeline = state.rooms.get(ROOM);
    expect(timeline?.size).toBe(500);
    expect(timeline?.has('E0')).toBe(false);
    expect(timeline?.has('E519')).toBe(true);
  });
});
