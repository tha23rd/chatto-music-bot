import { mkdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import type { ChattoApi } from '../chatto/api.ts';
import { log } from '../log.ts';
import { downloadTrack, formatDuration, type Track } from '../sourcing/ytdlp.ts';
import { decodeAudioFile } from './audio.ts';
import { VoiceSession } from './session.ts';

/** Upper bound on queued tracks per room; enqueue past this is refused. */
export const MAX_QUEUE_LENGTH = 50;

/**
 * Per-room playback: a queue of resolved tracks feeding one VoiceSession.
 *
 * The worker loop downloads each track to a scratch file, announces it, plays
 * it through the shared ffmpeg → E2EE pipeline, and deletes the file — no
 * cache retention policy exists yet, deliberately. The queue is in-memory:
 * a bot restart drops it (announced nowhere; users just re-queue).
 */
export class RoomPlayer {
  readonly roomId: string;
  readonly #api: ChattoApi;
  readonly #livekitUrl: string;
  readonly #cacheDir: string;
  readonly #announce: (body: string) => Promise<void>;
  #session: VoiceSession | null = null;
  #queue: Track[] = [];
  #current: Track | null = null;
  #working = false;
  #closed = false;
  /** Bumped by skip/stop; a worker iteration that started under an older
   * epoch discards its track even if the download only finished later. */
  #epoch = 0;
  /** Invoked once when the player ends, however it ends. */
  onClosed: (() => void) | null = null;

  constructor(opts: {
    roomId: string;
    api: ChattoApi;
    livekitUrl: string;
    cacheDir: string;
    announce: (body: string) => Promise<void>;
  }) {
    this.roomId = opts.roomId;
    this.#api = opts.api;
    this.#livekitUrl = opts.livekitUrl;
    this.#cacheDir = opts.cacheDir;
    this.#announce = opts.announce;
  }

  get inCall(): boolean {
    return this.#session !== null;
  }

  get current(): Track | null {
    return this.#current;
  }

  get upcoming(): readonly Track[] {
    return this.#queue;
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
    this.#session = session;
    try {
      await session.connect(this.#livekitUrl);
    } catch (err) {
      this.#session = null;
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
    if (!this.#working) void this.#work();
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
  }

  async close(opts: { leaveCall: boolean }): Promise<void> {
    if (this.#closed) return;
    this.#closed = true;
    this.#queue = [];
    const session = this.#session;
    this.#session = null;
    if (session) {
      session.onClosed = null;
      await session.close(opts);
    }
    this.onClosed?.();
    this.onClosed = null;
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
          await this.#announce(
            `▶ now playing: ${track.title} [${formatDuration(track.durationSec)}]`,
          );
          await this.#session?.play(decodeAudioFile(path));
        } catch (err) {
          log.warn('track playback failed', {
            roomId: this.roomId,
            trackId: track.id,
            error: err instanceof Error ? err.message : String(err),
          });
          await this.#announce(`skipping ${track.title} — playback failed`).catch(() => {});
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
    }
  }
}

/** One player per room, created on demand; rooms are independent. */
export class VoiceManager {
  readonly #api: ChattoApi;
  readonly #livekitUrl: string | null;
  readonly #cacheDir: string;
  readonly #players = new Map<string, RoomPlayer>();

  constructor(api: ChattoApi, livekitUrl: string | null, dataDir: string) {
    this.#api = api;
    this.#livekitUrl = livekitUrl;
    this.#cacheDir = join(dataDir, 'cache');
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
        livekitUrl: this.#livekitUrl,
        cacheDir: this.#cacheDir,
        announce: (body) => this.#api.postMessage(roomId, body),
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

  async leave(roomId: string): Promise<boolean> {
    const player = this.#players.get(roomId);
    if (!player) return false;
    await player.close({ leaveCall: true });
    return true;
  }

  async closeAll(): Promise<void> {
    await Promise.all([...this.#players.values()].map((p) => p.close({ leaveCall: true })));
  }
}
