import type { RoomTimelineEvent } from '@chatto/api-types/api/v1/room_timeline_pb';
import {
  type RealtimeProjectionEvent,
  RealtimeProjectionReactionAction,
  type RealtimeProjectionRoomTimelineEventUpsert,
  type RealtimeProjectionRoomTimelineReplace,
} from '@chatto/api-types/realtime/v1/realtime_pb';

/**
 * Pure reducer over the realtime projection stream.
 *
 * The stream is a projection feed, not an event gateway: the server sends
 * ordered, idempotent mutations of the bot's authorised view, and this class
 * folds them into local state. A compacted `reset` is normal operation.
 *
 * Newness semantics — the part command dispatch depends on:
 * - A message is `message-new` only the first time its timeline event ID is
 *   seen via an *upsert*. Later upserts of the same ID are `message-edit`.
 * - Messages arriving inside a `room_timeline_replace` page are history being
 *   (re)materialised, never `message-new`. Commands in messages that land
 *   while the bot is disconnected are therefore dropped, by design.
 * - `reset` clears all state, including seen-IDs. History can then reappear
 *   as upserts; callers must apply their own age guard before acting.
 */

export interface ChatMessage {
  /** Timeline event ID (stable across edits; reactions reference it). */
  eventId: string;
  /** Message record ID. */
  messageId: string;
  roomId: string;
  actorId: string;
  body: string;
  createdAtMs: number;
  deleted: boolean;
}

export type ReducerChange =
  | { kind: 'reset' }
  | { kind: 'timeline-replace'; roomId: string }
  | { kind: 'message-new'; message: ChatMessage }
  | { kind: 'message-edit'; message: ChatMessage }
  | { kind: 'message-remove'; roomId: string; eventId: string }
  | { kind: 'reaction'; reaction: ReactionEvent };

/** A live reaction add/remove, extracted from the timeline upsert it rides
 * on. Drives the now-playing message's reaction controls. */
export interface ReactionEvent {
  roomId: string;
  action: 'added' | 'removed';
  messageEventId: string;
  emoji: string;
  userId: string;
}

/** Per-room retained timeline size. Oldest-inserted entries are pruned; the
 * bot only ever acts on fresh messages, so this bounds memory, not behavior. */
const MAX_MESSAGES_PER_ROOM = 500;

function toChatMessage(roomId: string, event: RoomTimelineEvent): ChatMessage | null {
  if (event.event.case !== 'messagePosted') return null;
  const message = event.event.value.message;
  if (!message) return null;
  return {
    eventId: event.id,
    messageId: message.id,
    roomId,
    actorId: event.actorId,
    body: message.body ?? '',
    createdAtMs: event.createdAt ? Number(event.createdAt.toDate().getTime()) : 0,
    deleted: message.deletedAt !== undefined,
  };
}

export class ProjectionState {
  /** roomId → (timeline event ID → message). Insertion order is arrival order. */
  readonly rooms = new Map<string, Map<string, ChatMessage>>();

  apply(event: RealtimeProjectionEvent): ReducerChange[] {
    const changes: ReducerChange[] = [];
    for (const op of event.operations) {
      switch (op.operation.case) {
        case 'reset':
          this.rooms.clear();
          changes.push({ kind: 'reset' });
          break;
        case 'roomTimelineReplace':
          changes.push(...this.#applyReplace(op.operation.value));
          break;
        case 'roomTimelineEventUpsert':
          changes.push(...this.#applyUpsert(op.operation.value));
          break;
        case 'roomTimelineEventRemove': {
          const { roomId, eventId } = op.operation.value;
          if (this.rooms.get(roomId)?.delete(eventId)) {
            changes.push({ kind: 'message-remove', roomId, eventId });
          }
          break;
        }
        case 'roomRemove':
          this.rooms.delete(op.operation.value.roomId);
          break;
        default:
          // Presence, notifications, viewer state, calls, … — not this bot's
          // concern on the command plane.
          break;
      }
    }
    return changes;
  }

  #applyReplace(replace: RealtimeProjectionRoomTimelineReplace): ReducerChange[] {
    const timeline = new Map<string, ChatMessage>();
    for (const event of replace.page?.events ?? []) {
      const message = toChatMessage(replace.roomId, event);
      if (message) timeline.set(message.eventId, message);
    }
    this.rooms.set(replace.roomId, timeline);
    this.#prune(timeline);
    return [{ kind: 'timeline-replace', roomId: replace.roomId }];
  }

  #applyUpsert(upsert: RealtimeProjectionRoomTimelineEventUpsert): ReducerChange[] {
    const changes: ReducerChange[] = [];
    const rc = upsert.reactionChange;
    if (rc && rc.action !== RealtimeProjectionReactionAction.UNSPECIFIED) {
      changes.push({
        kind: 'reaction',
        reaction: {
          roomId: upsert.roomId,
          action: rc.action === RealtimeProjectionReactionAction.ADDED ? 'added' : 'removed',
          messageEventId: rc.messageEventId,
          emoji: rc.emoji,
          userId: rc.userId,
        },
      });
    }
    if (!upsert.event) return changes;
    const message = toChatMessage(upsert.roomId, upsert.event);
    if (!message) return changes;
    let timeline = this.rooms.get(upsert.roomId);
    if (!timeline) {
      timeline = new Map();
      this.rooms.set(upsert.roomId, timeline);
    }
    const isNew = !timeline.has(message.eventId);
    timeline.set(message.eventId, message);
    this.#prune(timeline);
    changes.push({ kind: isNew ? 'message-new' : 'message-edit', message });
    return changes;
  }

  #prune(timeline: Map<string, ChatMessage>): void {
    while (timeline.size > MAX_MESSAGES_PER_ROOM) {
      const oldest = timeline.keys().next().value;
      if (oldest === undefined) break;
      timeline.delete(oldest);
    }
  }
}
