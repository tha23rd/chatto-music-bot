import { MessageService } from '@chatto/api-types/api/v1/messages_connect';
import { RoomDirectoryService } from '@chatto/api-types/api/v1/room_directory_connect';
import { ViewerService } from '@chatto/api-types/api/v1/viewer_connect';
import { VoiceCallService } from '@chatto/api-types/api/v1/voice_calls_connect';
import { createPromiseClient, type PromiseClient } from '@connectrpc/connect';
import { createConnectTransport } from '@connectrpc/connect-web';

/**
 * Thin ConnectRPC client wrapper for the parts of Chatto's API the bot uses.
 *
 * The whole `chatto.api.v1` surface is mounted at `<base>/api/connect/` and
 * authenticated with `Authorization: Bearer <token>`.
 */
export class ChattoApi {
  readonly messages: PromiseClient<typeof MessageService>;
  readonly viewer: PromiseClient<typeof ViewerService>;
  readonly roomDirectory: PromiseClient<typeof RoomDirectoryService>;
  readonly voice: PromiseClient<typeof VoiceCallService>;

  constructor(baseUrl: string, token: string) {
    const transport = createConnectTransport({
      baseUrl: `${baseUrl}/api/connect`,
      interceptors: [
        (next) => (req) => {
          req.header.set('Authorization', `Bearer ${token}`);
          return next(req);
        },
      ],
    });
    this.messages = createPromiseClient(MessageService, transport);
    this.viewer = createPromiseClient(ViewerService, transport);
    this.roomDirectory = createPromiseClient(RoomDirectoryService, transport);
    this.voice = createPromiseClient(VoiceCallService, transport);
  }

  /** The bot's own user ID; used to ignore its own messages. */
  async getSelfUserId(): Promise<string> {
    const res = await this.viewer.getViewer({});
    const id = res.user?.profile?.id;
    if (!id) throw new Error('GetViewer returned no user profile');
    return id;
  }

  /** Every room the bot is currently a member of, in sidebar order. */
  async listMemberRoomIds(): Promise<string[]> {
    const res = await this.roomDirectory.listRoomGroups({});
    const ids: string[] = [];
    for (const group of res.groups) {
      for (const item of group.items) {
        if (item.item.case !== 'room') continue;
        const entry = item.item.value;
        if (entry.viewerState?.isMember && entry.room?.id) ids.push(entry.room.id);
      }
    }
    return ids;
  }

  /** Post a plain message; returns its stable message event ID (usable for
   * edits and reactions). */
  async postMessage(roomId: string, body: string): Promise<string> {
    const res = await this.messages.createMessage({ roomId, body });
    const id = res.message?.id;
    if (!id) throw new Error('CreateMessage returned no message');
    return id;
  }

  /** Edit a message the bot previously posted. */
  async updateMessage(roomId: string, eventId: string, body: string): Promise<void> {
    await this.messages.updateMessage({ roomId, eventId, body });
  }

  async addReaction(roomId: string, messageEventId: string, emoji: string): Promise<void> {
    await this.messages.addReaction({ roomId, messageEventId, emoji });
  }

  /** The active voice call `userId` is currently a participant of, if any.
   * ListActiveCalls only reports rooms the bot is a member of, so a call the
   * bot cannot see (and could not join anyway) resolves to null. */
  async findUserActiveCall(userId: string): Promise<{ roomId: string; roomName: string } | null> {
    const res = await this.voice.listActiveCalls({});
    for (const call of res.calls) {
      if (!call.room?.id) continue;
      if (call.participants.some((p) => p.user?.id === userId)) {
        return { roomId: call.room.id, roomName: call.room.name };
      }
    }
    return null;
  }
}
