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

/** A command plus the metadata `!help` renders. One table drives both
 * dispatch and help, so the listing cannot drift from reality. */
export interface CommandSpec {
  /** Invocation syntax shown in help, e.g. "!play <url | search>". */
  usage: string;
  /** One-line description shown in help. */
  description: string;
  handler: CommandHandler;
}

export interface CommandDeps {
  voice: VoiceManager;
  /** Resolve the active voice call `userId` is currently in, if any (used by
   * `!join` to follow the user rather than the room the command was typed in). */
  findUserCall(userId: string): Promise<{ roomId: string; roomName: string } | null>;
}

/** CLI-style help: aligned usage/description columns in a code block (the
 * one reliable monospace surface in Chatto's restricted CommonMark). */
export function renderHelp(specs: Iterable<CommandSpec>): string {
  const rows = [...specs];
  const width = Math.max(...rows.map((s) => s.usage.length)) + 3;
  const lines = rows.map((s) => s.usage.padEnd(width) + s.description);
  lines.push('');
  lines.push('reaction controls on the now-playing message: ⏯ pause · ⏭ skip · ⏹ stop');
  return `\`\`\`\n${lines.join('\n')}\n\`\`\``;
}

/** Command handlers. Malformed/unknown commands never reply (FDR-001); these
 * handlers reply to every *valid* invocation, including failures. */
export function createCommands(deps: CommandDeps): ReadonlyMap<string, CommandSpec> {
  const requireVoice = async (ctx: CommandContext): Promise<boolean> => {
    if (deps.voice.enabled) return true;
    await ctx.post('voice is not configured on this deployment');
    return false;
  };

  const commands = new Map<string, CommandSpec>();
  const define = (name: string, usage: string, description: string, handler: CommandHandler) =>
    commands.set(name, { usage, description, handler });

  define(
    'play',
    '!play <url | search>',
    'queue a track — any URL yt-dlp reads, or a search',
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
  );

  define('skip', '!skip', 'skip the current track', async (ctx) => {
    const player = deps.voice.get(ctx.roomId);
    await ctx.post(player?.skip() ? 'skipped' : 'nothing is playing');
  });

  define('pause', '!pause', 'pause playback', async (ctx) => {
    const player = deps.voice.get(ctx.roomId);
    if (!player?.setPaused(true)) await ctx.post('nothing is playing');
  });

  define('resume', '!resume', 'resume paused playback', async (ctx) => {
    const player = deps.voice.get(ctx.roomId);
    if (!player?.setPaused(false)) await ctx.post('nothing is playing');
  });

  define('stop', '!stop', 'stop playback and clear the queue', async (ctx) => {
    const player = deps.voice.get(ctx.roomId);
    if (!player) {
      await ctx.post('nothing is playing');
      return;
    }
    player.stopAll();
    await ctx.post('stopped and cleared the queue');
  });

  define('queue', '!queue', "show what's playing and what's next", async (ctx) => {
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
  });

  define('join', '!join', "join the voice call you're in", async (ctx) => {
    if (!(await requireVoice(ctx))) return;
    // Follow the user: join whichever call they are currently in, even when
    // the command was typed in a different room. When they are in no call,
    // fall back to this room so !join still summons the bot ahead of a call
    // (FDR-002).
    const userCall = await deps.findUserCall(ctx.actorId);
    const targetRoomId = userCall?.roomId ?? ctx.roomId;
    const elsewhere = targetRoomId !== ctx.roomId;
    if (deps.voice.get(targetRoomId)?.inCall) {
      await ctx.post(elsewhere ? 'already in your call' : 'already in this call');
      return;
    }
    await deps.voice.join(targetRoomId);
    if (!elsewhere) await ctx.post('joined the call');
    else if (userCall?.roomName) await ctx.post(`joined your call in ${userCall.roomName}`);
    else await ctx.post('joined your call');
  });

  define('leave', '!leave', 'leave the call', async (ctx) => {
    const left = await deps.voice.leave(ctx.roomId);
    await ctx.post(left ? 'left the call' : 'not in a call here');
  });

  define('ping', '!ping', 'check the bot is alive', async (ctx) => {
    await ctx.post('pong');
  });

  define('help', '!help', 'this list', async (ctx) => {
    await ctx.post(renderHelp(commands.values()));
  });

  return commands;
}
