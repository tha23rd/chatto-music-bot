import { ChattoApi } from './chatto/api.ts';
import { parseCommand } from './commands/parser.ts';
import { createCommands } from './commands/registry.ts';
import type { Config } from './config.ts';
import { FileCursorStore } from './cursor-store.ts';
import { log } from './log.ts';
import { type ChatMessage, ProjectionState } from './realtime/reducer.ts';
import { RealtimeSocket } from './realtime/socket.ts';
import { VoiceManager } from './voice/player.ts';

/** The realtime stream retains at most this many rooms per connection. */
const REALTIME_ROOM_CAP = 64;

/**
 * Wires the command plane together: Chatto API client, realtime socket,
 * projection reducer, and command dispatch.
 *
 * Dispatch policy — commands fire only for messages that are ALL of:
 * - first-seen via a live upsert (never replayed history or timeline pages),
 * - received while the connection is past its caught-up boundary,
 * - younger than `commandMaxAgeMs`,
 * - not deleted, and not authored by the bot itself.
 */
export async function runBot(config: Config): Promise<never> {
  const api = new ChattoApi(config.chattoUrl, config.token);

  const selfUserId = await api.getSelfUserId();
  log.info('authenticated', { selfUserId });

  let roomIds = config.roomIds ?? (await api.listMemberRoomIds());
  if (roomIds.length === 0) {
    log.warn('bot is not a member of any room; it will idle until restarted with rooms');
  }
  if (roomIds.length > REALTIME_ROOM_CAP) {
    log.warn('member room count exceeds realtime cap; truncating', {
      rooms: roomIds.length,
      cap: REALTIME_ROOM_CAP,
    });
    roomIds = roomIds.slice(0, REALTIME_ROOM_CAP);
  }
  log.info('operating rooms', { count: roomIds.length });
  const voice = new VoiceManager(api, config.livekitUrl, config.dataDir, selfUserId);
  log.info('voice plane', { enabled: voice.enabled });
  const commands = createCommands({
    voice,
    findUserCall: (userId) => api.findUserActiveCall(userId),
  });

  const state = new ProjectionState();

  const dispatch = async (message: ChatMessage): Promise<void> => {
    if (message.deleted) return;
    if (message.actorId === selfUserId) return;
    if (Date.now() - message.createdAtMs > config.commandMaxAgeMs) return;
    const parsed = parseCommand(message.body);
    if (!parsed) return;
    const spec = commands.get(parsed.name);
    if (!spec) return;
    log.info('command', { name: parsed.name, roomId: message.roomId, eventId: message.eventId });
    try {
      await spec.handler({
        roomId: message.roomId,
        actorId: message.actorId,
        args: parsed.args,
        post: (body) => api.postMessage(message.roomId, body),
        edit: (eventId, body) => api.updateMessage(message.roomId, eventId, body),
      });
    } catch (err) {
      log.error('command handler failed', {
        name: parsed.name,
        roomId: message.roomId,
        error: err instanceof Error ? err.message : String(err),
      });
      // Details stay in the log; the room only learns that it failed.
      await api.postMessage(message.roomId, `!${parsed.name} failed`).catch(() => {});
    }
  };

  let fatal: ((reason: string) => void) | undefined;
  const fatalPromise = new Promise<never>((_, reject) => {
    fatal = (reason) => reject(new Error(reason));
  });

  const socket = new RealtimeSocket({
    chattoUrl: config.chattoUrl,
    token: config.token,
    roomIds,
    cursor: new FileCursorStore(config.dataDir),
    callbacks: {
      onProjectionEvent: (event) => {
        const changes = state.apply(event);
        if (!socket.live) return;
        for (const change of changes) {
          if (change.kind === 'message-new') void dispatch(change.message);
          else if (change.kind === 'reaction') voice.handleReaction(change.reaction);
        }
      },
      onCaughtUp: () => {},
      onConnectionDown: () => {},
      onFatal: (reason) => fatal?.(reason),
    },
  });

  socket.start();
  process.on('SIGINT', () => void shutdown(socket, voice));
  process.on('SIGTERM', () => void shutdown(socket, voice));

  return fatalPromise;
}

async function shutdown(socket: RealtimeSocket, voice: VoiceManager): Promise<void> {
  log.info('shutting down');
  socket.stop();
  await voice.closeAll().catch(() => {});
  process.exit(0);
}
