import { formatDuration, resolveTrack } from '../sourcing/ytdlp.ts';
import type { VoiceManager } from '../voice/player.ts';

export interface CommandContext {
  roomId: string;
  actorId: string;
  args: string[];
  /** Post a message to the room; returns its event ID for later edits. */
  post(body: string): Promise<string>;
  /** Edit a message previously posted by the bot. */
  edit(eventId: string, body: string): Promise<void>;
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
    await ctx.post('voice is not configured on this deployment');
    return false;
  };

  return new Map<string, CommandHandler>([
    [
      'ping',
      async (ctx) => {
        await ctx.post('pong');
      },
    ],
    [
      'play',
      async (ctx) => {
        if (!(await requireVoice(ctx))) return;
        const query = ctx.args.join(' ').trim();
        if (!query) {
          await ctx.post('usage: !play <url or search terms>');
          return;
        }
        // Immediate acknowledgment, edited into the outcome so the room gets
        // fast feedback without a second message.
        const ackId = await ctx.post('🔍 searching…');
        try {
          const track = await resolveTrack(query);
          const player = await deps.voice.join(ctx.roomId);
          const position = player.enqueue(track);
          await ctx.edit(
            ackId,
            position > 0
              ? `queued #${position}: ${track.title} [${formatDuration(track.durationSec)}]`
              : `▶ ${track.title} [${formatDuration(track.durationSec)}] — starting`,
          );
        } catch (err) {
          await ctx.edit(ackId, err instanceof Error ? err.message : 'could not find that');
        }
      },
    ],
    [
      'skip',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        await ctx.post(player?.skip() ? 'skipped' : 'nothing is playing');
      },
    ],
    [
      'pause',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        if (!player?.setPaused(true)) await ctx.post('nothing is playing');
      },
    ],
    [
      'resume',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        if (!player?.setPaused(false)) await ctx.post('nothing is playing');
      },
    ],
    [
      'stop',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        if (!player) {
          await ctx.post('nothing is playing');
          return;
        }
        player.stopAll();
        await ctx.post('stopped and cleared the queue');
      },
    ],
    [
      'queue',
      async (ctx) => {
        const player = deps.voice.get(ctx.roomId);
        const current = player?.current ?? null;
        const upcoming = player?.upcoming ?? [];
        if (!current && upcoming.length === 0) {
          await ctx.post('the queue is empty');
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
        await ctx.post(lines.join('\n'));
      },
    ],
    [
      'join',
      async (ctx) => {
        if (!(await requireVoice(ctx))) return;
        if (deps.voice.get(ctx.roomId)?.inCall) {
          await ctx.post('already in this call');
          return;
        }
        await deps.voice.join(ctx.roomId);
        await ctx.post('joined the call');
      },
    ],
    [
      'leave',
      async (ctx) => {
        const left = await deps.voice.leave(ctx.roomId);
        await ctx.post(left ? 'left the call' : 'not in a call here');
      },
    ],
  ]);
}
