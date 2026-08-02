import { mkdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import type { ChattoApi } from '../chatto/api.ts';
import { log } from '../log.ts';
import type { ReactionEvent } from '../realtime/reducer.ts';
import { downloadTrack, formatDuration, type Track } from '../sourcing/ytdlp.ts';
import { decodeAudioFile } from './audio.ts';
import { EmptyCallTimer } from './empty-call-timer.ts';
import { StereoSignalProxy } from './sdp-proxy.ts';
import { VoiceSession } from './session.ts';

/** Upper bound on queued tracks per room; enqueue past this is refused. */
export const MAX_QUEUE_LENGTH = 50;

/** How long the bot stays in a call with no other participants before it
 * leaves on its own. */
export const EMPTY_CALL_LEAVE_MS = 2 * 60 * 1000;

/** Reaction controls seeded onto the now-playing message. Chatto's reaction
 * API speaks emoji *shortcode names* from its gemoji catalog, not Unicode —
 * these render as ⏯ ⏭ ⏹ in clients. */
export const CONTROL_PAUSE = 'play_or_pause_button';
export const CONTROL_SKIP = 'next_track_button';
export const CONTROL_STOP = 'stop_button';

/** Body of the room's single, edited-in-place now-playing message. Exported
 * for tests. Plain text only: Chatto has no embeds, and ordinal "N." prefixes
 * would render as CommonMark lists. */
export function nowPlayingBody(state: {
  current: Track | null;
  paused: boolean;
  upcoming: readonly Track[];
}): string {
  const lines: string[] = [];
  if (state.current) {
    const marker = state.paused ? '⏸ paused' : '▶ now playing';
    lines.push(`${marker}: ${state.current.title} [${formatDuration(state.current.durationSec)}]`);
  } else {
    lines.push('nothing playing — queue something with !play');
  }
  state.upcoming.slice(0, 5).forEach((t, i) => {
    lines.push(`#${i + 1} ${t.title} [${formatDuration(t.durationSec)}]`);
  });
  if (state.upcoming.length > 5) lines.push(`… and ${state.upcoming.length - 5} more`);
  if (state.current) lines.push('react: ⏯ pause/resume · ⏭ skip · ⏹ stop');
  return lines.join('\n');
}

/**
 * Per-room playback: a queue of resolved tracks feeding one VoiceSession,
 * fronted by a single now-playing message that is edited in place as state
 * changes and carries reaction transport controls.
 *
 * The worker loop downloads each track to a scratch file, plays it through
 * the shared ffmpeg → E2EE pipeline, and deletes the file — no cache
 * retention policy exists yet, deliberately. The queue is in-memory: a bot
 * restart drops it.
 */
export class RoomPlayer {
  readonly roomId: string;
  readonly #api: ChattoApi;
  readonly #livekitUrl: string;
  readonly #cacheDir: string;
  readonly #selfUserId: string;
  #session: VoiceSession | null = null;
  /** Auto-leave countdown, alive exactly as long as #session is. */
  #emptyTimer: EmptyCallTimer | null = null;
  #queue: Track[] = [];
  #current: Track | null = null;
  #working = false;
  #closed = false;
  /** Bumped by skip/stop; a worker iteration that started under an older
   * epoch discards its track even if the download only finished later. */
  #epoch = 0;
  /** Event ID of the now-playing message, once created. */
  #surfaceId: string | null = null;
  /** Serializes surface writes so out-of-order edits can't interleave. */
  #surfaceChain: Promise<void> = Promise.resolve();

  constructor(opts: {
    roomId: string;
    api: ChattoApi;
    livekitUrl: string;
    cacheDir: string;
    selfUserId: string;
  }) {
    this.roomId = opts.roomId;
    this.#api = opts.api;
    this.#livekitUrl = opts.livekitUrl;
    this.#cacheDir = opts.cacheDir;
    this.#selfUserId = opts.selfUserId;
  }

  /** Invoked once when the player ends, however it ends. */
  onClosed: (() => void) | null = null;

  get inCall(): boolean {
    return this.#session !== null;
  }

  get current(): Track | null {
    return this.#current;
  }

  get upcoming(): readonly Track[] {
    return this.#queue;
  }

  get paused(): boolean {
    return this.#session?.paused ?? false;
  }

  /** Join the room's voice call (no-op if already joined). */
  async ensureJoined(): Promise<void> {
    if (this.#closed) throw new Error('player is closed');
    if (this.#session) return;
    const session = new VoiceSession(this.roomId, this.#api);
    session.onClosed = () => {
      // Media connection gone (call ended, SFU restart, …): the player is
      // over. A later !play builds a fresh one with a fresh per-call key.
      if (this.#session === session) {
        this.#session = null;
        void this.close({ leaveCall: false });
      }
    };
    const emptyTimer = new EmptyCallTimer({
      delayMs: EMPTY_CALL_LEAVE_MS,
      onExpired: () => {
        log.info('voice call empty, auto-leaving', { roomId: this.roomId });
        void this.close({ leaveCall: true });
      },
    });
    session.onRemoteCountChanged = (count) => emptyTimer.update(count);
    this.#session = session;
    this.#emptyTimer = emptyTimer;
    try {
      await session.connect(this.#livekitUrl);
    } catch (err) {
      this.#session = null;
      this.#emptyTimer = null;
      emptyTimer.dispose();
      session.onClosed = null;
      await session.close({ leaveCall: true });
      throw err;
    }
  }

  /** Queue a resolved track; returns its 1-based queue position (0 = playing
   * next to immediately). Starts the worker if idle. */
  enqueue(track: Track): number {
    if (this.#closed) throw new Error('player is closed');
    if (this.#queue.length >= MAX_QUEUE_LENGTH) throw new Error('the queue is full');
    this.#queue.push(track);
    const position = this.#queue.length - (this.#working ? 0 : 1);
    if (this.#working) this.#updateSurface();
    else void this.#work();
    return position;
  }

  /** Skip the current track (playing or still downloading); returns false
   * when there is no current track. */
  skip(): boolean {
    if (!this.#current) return false;
    this.#epoch++;
    this.#session?.stopPlayback();
    return true;
  }

  /** Stop playback (or the in-flight download) and clear the queue; stays in
   * the call. */
  stopAll(): void {
    this.#epoch++;
    this.#queue = [];
    this.#session?.stopPlayback();
    this.#updateSurface();
  }

  /** Pause/resume the current track; returns false when nothing is playing. */
  setPaused(paused: boolean): boolean {
    if (!this.#current || !this.#session) return false;
    this.#session.setPaused(paused);
    this.#updateSurface();
    return true;
  }

  /** A live reaction on the now-playing message from another user acts as a
   * transport control. Only adds trigger; removing a reaction is how a user
   * re-arms their own button. */
  handleReaction(reaction: ReactionEvent): void {
    if (this.#closed || reaction.action !== 'added') return;
    if (reaction.userId === this.#selfUserId) return;
    if (!this.#surfaceId || reaction.messageEventId !== this.#surfaceId) return;
    switch (reaction.emoji) {
      case CONTROL_PAUSE:
        this.setPaused(!this.paused);
        break;
      case CONTROL_SKIP:
        this.skip();
        break;
      case CONTROL_STOP:
        this.stopAll();
        break;
      default:
        break;
    }
  }

  async close(opts: { leaveCall: boolean }): Promise<void> {
    if (this.#closed) return;
    this.#closed = true;
    this.#queue = [];
    this.#emptyTimer?.dispose();
    this.#emptyTimer = null;
    const session = this.#session;
    this.#session = null;
    if (session) {
      session.onClosed = null;
      await session.close(opts);
    }
    if (this.#surfaceId) {
      await this.#api.updateMessage(this.roomId, this.#surfaceId, 'left the call').catch(() => {});
    }
    this.onClosed?.();
    this.onClosed = null;
  }

  /** Create-or-edit the now-playing message; first creation seeds the
   * reaction controls. Serialized so concurrent updates keep order. */
  #updateSurface(): void {
    const body = nowPlayingBody({
      current: this.#current,
      paused: this.paused,
      upcoming: this.#queue,
    });
    this.#surfaceChain = this.#surfaceChain.then(async () => {
      if (this.#closed) return;
      try {
        if (!this.#surfaceId) {
          this.#surfaceId = await this.#api.postMessage(this.roomId, body);
          for (const emoji of [CONTROL_PAUSE, CONTROL_SKIP, CONTROL_STOP]) {
            await this.#api.addReaction(this.roomId, this.#surfaceId, emoji);
          }
        } else {
          await this.#api.updateMessage(this.roomId, this.#surfaceId, body);
        }
      } catch (err) {
        log.warn('now-playing surface update failed', {
          roomId: this.roomId,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    });
  }

  async #work(): Promise<void> {
    this.#working = true;
    try {
      while (!this.#closed) {
        const track = this.#queue.shift();
        if (!track) break;
        this.#current = track;
        const epoch = this.#epoch;
        let path: string | null = null;
        try {
          path = await downloadTrack(track, this.#cacheDir);
          // Skipped or stopped while downloading: discard silently. (The
          // download itself is not aborted, only its result.)
          if (this.#closed || epoch !== this.#epoch) continue;
          this.#updateSurface();
          await this.#session?.play(decodeAudioFile(path));
        } catch (err) {
          log.warn('track playback failed', {
            roomId: this.roomId,
            trackId: track.id,
            error: err instanceof Error ? err.message : String(err),
          });
          await this.#api
            .postMessage(this.roomId, `skipping ${track.title} — playback failed`)
            .catch(() => {});
        } finally {
          this.#current = null;
          if (path) {
            try {
              unlinkSync(path);
            } catch {
              // already gone
            }
          }
        }
      }
    } finally {
      this.#working = false;
      if (!this.#closed) this.#updateSurface();
    }
  }
}

/** One player per room, created on demand; rooms are independent. */
export class VoiceManager {
  readonly #api: ChattoApi;
  readonly #livekitUrl: string | null;
  readonly #cacheDir: string;
  readonly #selfUserId: string;
  readonly #players = new Map<string, RoomPlayer>();
  /** Sessions connect through this local proxy so the SFU's answer carries
   * stereo Opus params — see sdp-proxy.ts for why. */
  readonly #proxy = new StereoSignalProxy();

  constructor(api: ChattoApi, livekitUrl: string | null, dataDir: string, selfUserId: string) {
    this.#api = api;
    this.#livekitUrl = livekitUrl;
    this.#cacheDir = join(dataDir, 'cache');
    this.#selfUserId = selfUserId;
    mkdirSync(this.#cacheDir, { recursive: true });
  }

  get enabled(): boolean {
    return this.#livekitUrl !== null;
  }

  get(roomId: string): RoomPlayer | undefined {
    return this.#players.get(roomId);
  }

  /** Get or create the room's player and make sure it is in the call. */
  async join(roomId: string): Promise<RoomPlayer> {
    if (!this.#livekitUrl) throw new Error('voice is not configured');
    let player = this.#players.get(roomId);
    if (!player) {
      const created: RoomPlayer = new RoomPlayer({
        roomId,
        api: this.#api,
        livekitUrl: this.#proxy.start(this.#livekitUrl),
        cacheDir: this.#cacheDir,
        selfUserId: this.#selfUserId,
      });
      created.onClosed = () => {
        if (this.#players.get(roomId) === created) this.#players.delete(roomId);
      };
      this.#players.set(roomId, created);
      player = created;
    }
    await player.ensureJoined();
    return player;
  }

  /** Route a live reaction event to the room's player, if any. */
  handleReaction(reaction: ReactionEvent): void {
    this.#players.get(reaction.roomId)?.handleReaction(reaction);
  }

  async leave(roomId: string): Promise<boolean> {
    const player = this.#players.get(roomId);
    if (!player) return false;
    await player.close({ leaveCall: true });
    return true;
  }

  async closeAll(): Promise<void> {
    await Promise.all([...this.#players.values()].map((p) => p.close({ leaveCall: true })));
    this.#proxy.stop();
  }
}
