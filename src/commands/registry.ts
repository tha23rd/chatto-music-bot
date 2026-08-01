import { formatDuration, resolveTrack } from '../sourcing/ytdlp.ts';
import type { VoiceManager } from '../voice/player.ts';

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
}

/** Command handlers. Malformed/unknown commands never reply (FDR-001); these
 * handlers reply to every *valid* invocation, including failures. */
export function createCommands(deps: CommandDeps): ReadonlyMap<string, CommandHandler> {
  const requireVoice = async (ctx: CommandContext): Promise<boolean> => {
    if (deps.voice.enabled) return true;
    await ctx.reply('voice is not configured on this deployment');
    return false;
  };

  return new Map<string, CommandHandler>([
    [
      'ping',
      async (ctx) => {
        await ctx.reply('pong');
      },
    ],
    [
      'play',
      async (ctx) => {
        if (!(await requireVoice(ctx))) return;
        const query = ctx.args.join(' ').trim();
        if (!query) {
          await ctx.reply('usage: !play <url or search terms>');
          return;
        }
        let track: Awaited<ReturnType<typeof resolveTrack>>;
        try {
          track = await resolveTrack(query);
        } catch (err) {
          await ctx.reply(err instanceof Error ? err.message : 'could not find that');
          return;
        }
        const player = await deps.voice.join(ctx.roomId);
        const position = player.enqueue(track);
        if (position > 0) {
          await ctx.reply(
            `queued #${position}: ${track.title} [${formatDuration(track.durationSec)}]`,
          );
        }
        // position 0 gets the worker's "▶ now playing" announcement instead.
      },
    ],
    [
      'skip',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        await ctx.reply(player?.skip() ? 'skipped' : 'nothing is playing');
      },
    ],
    [
      'stop',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        if (!player) {
          await ctx.reply('nothing is playing');
          return;
        }
        player.stopAll();
        await ctx.reply('stopped and cleared the queue');
      },
    ],
    [
      'queue',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        const current = player?.current ?? null;
        const upcoming = player?.upcoming ?? [];
        if (!current && upcoming.length === 0) {
          await ctx.reply('the queue is empty');
          return;
        }
        const lines: string[] = [];
        if (current) lines.push(`▶ ${current.title} [${formatDuration(current.durationSec)}]`);
        // "#N" rather than "N." — message bodies are CommonMark, and "N."
        // would render as an ordered list, eating the number.
        upcoming.slice(0, 10).forEach((t, i) => {
          lines.push(`#${i + 1} ${t.title} [${formatDuration(t.durationSec)}]`);
        });
        if (upcoming.length > 10) lines.push(`… and ${upcoming.length - 10} more`);
        await ctx.reply(lines.join('\n'));
      },
    ],
    [
      'join',
      async (ctx) => {
        if (!(await requireVoice(ctx))) return;
        if (deps.voice.get(ctx.roomId)?.inCall) {
          await ctx.reply('already in this call');
          return;
        }
        await deps.voice.join(ctx.roomId);
        await ctx.reply('joined the call');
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
