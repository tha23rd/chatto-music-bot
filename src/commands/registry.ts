import { decodeAudioFile, decodeTestTone } from '../voice/audio.ts';
import type { VoiceManager } from '../voice/session.ts';

/** Command handlers. Voice-plane commands are `!join` / `!leave`; the queue
 * and `!play` arrive with DESIGN step 4. */

export interface CommandContext {
  roomId: string;
  actorId: string;
  args: string[];
  /** Post a message to the room the command came from. */
  reply(body: string): Promise<void>;
}

export type CommandHandler = (ctx: CommandContext) => Promise<void>;

export interface CommandDeps {
  voice: VoiceManager;
  /** `!join` test playback: a configured file, or a generated 440 Hz tone. */
  testAudioPath: string | null;
}

export function createCommands(deps: CommandDeps): ReadonlyMap<string, CommandHandler> {
  return new Map<string, CommandHandler>([
    [
      'ping',
      async (ctx) => {
        await ctx.reply('pong');
      },
    ],
    [
      'join',
      async (ctx) => {
        if (!deps.voice.enabled) {
          await ctx.reply('voice is not configured on this deployment');
          return;
        }
        if (deps.voice.get(ctx.roomId)) {
          await ctx.reply('already in this call');
          return;
        }
        const session = await deps.voice.join(ctx.roomId);
        await ctx.reply('joined the call — playing a test sound');
        // Playback runs after the reply so a slow decode can't stall the
        // command plane; failures surface in the room, not just the log.
        void session
          .play(deps.testAudioPath ? decodeAudioFile(deps.testAudioPath) : decodeTestTone(3))
          .catch(async () => {
            await ctx.reply('test playback failed').catch(() => {});
          });
      },
    ],
    [
      'leave',
      async (ctx) => {
        const left = await deps.voice.leave(ctx.roomId);
        await ctx.reply(left ? 'left the call' : 'not in a call here');
      },
    ],
  ]);
}
