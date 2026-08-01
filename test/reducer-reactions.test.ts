import { describe, expect, test } from 'bun:test';
import {
  RealtimeProjectionEvent,
  RealtimeProjectionOperation,
  RealtimeProjectionReactionAction,
  RealtimeProjectionReactionChange,
  RealtimeProjectionRoomTimelineEventUpsert,
} from '@chatto/api-types/realtime/v1/realtime_pb';
import { ProjectionState } from '../src/realtime/reducer.ts';

const ROOM = 'Rtestroom0000001';

function reactionUpsert(action: RealtimeProjectionReactionAction): RealtimeProjectionEvent {
  return new RealtimeProjectionEvent({
    operations: [
      new RealtimeProjectionOperation({
        operation: {
          case: 'roomTimelineEventUpsert',
          value: new RealtimeProjectionRoomTimelineEventUpsert({
            roomId: ROOM,
            reactionChange: new RealtimeProjectionReactionChange({
              action,
              messageEventId: 'Enowplaying00001',
              emoji: '⏭️',
              userId: 'Ureactor00000001',
            }),
          }),
        },
      }),
    ],
  });
}

describe('reducer reaction extraction', () => {
  test('an added reaction riding an upsert becomes a reaction change', () => {
    const state = new ProjectionState();
    const changes = state.apply(reactionUpsert(RealtimeProjectionReactionAction.ADDED));
    expect(changes).toEqual([
      {
        kind: 'reaction',
        reaction: {
          roomId: ROOM,
          action: 'added',
          messageEventId: 'Enowplaying00001',
          emoji: '⏭️',
          userId: 'Ureactor00000001',
        },
      },
    ]);
  });

  test('removed reactions are reported as removed', () => {
    const state = new ProjectionState();
    const changes = state.apply(reactionUpsert(RealtimeProjectionReactionAction.REMOVED));
    expect(changes[0]).toMatchObject({ kind: 'reaction', reaction: { action: 'removed' } });
  });

  test('unspecified action is dropped', () => {
    const state = new ProjectionState();
    expect(state.apply(reactionUpsert(RealtimeProjectionReactionAction.UNSPECIFIED))).toEqual([]);
  });
});
