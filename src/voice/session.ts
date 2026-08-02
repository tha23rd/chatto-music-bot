import {
  AudioEncoding,
  EncryptionType,
  KeyDerivationFunction,
  TrackSource,
} from '@livekit/rtc-ffi-bindings';
import {
  AudioSource,
  LocalAudioTrack,
  Room,
  RoomEvent,
  type RoomOptions,
  TrackPublishOptions,
} from '@livekit/rtc-node';
import type { ChattoApi } from '../chatto/api.ts';
import { log } from '../log.ts';
import { CHANNELS, type FfmpegDecode, SAMPLE_RATE } from './audio.ts';

/**
 * Build the rtc-node encryption options that interoperate with Chatto's
 * frontend (`ExternalE2EEKeyProvider.setKey(<e2ee_key string>)`).
 *
 * Every field is set explicitly — the FFI proto marks most of them `required`
 * (including two the TS types don't declare, keyRingSize and
 * keyDerivationFunction), and rtc-node's option merging is shallow, so
 * defaults do not fill nested gaps. PBKDF2 + the livekit-client default salt
 * is what matches the browser; HKDF emits noise. See SPIKE-001.
 */
export function e2eeOptions(e2eeKey: string) {
  return {
    encryptionType: EncryptionType.GCM,
    keyProviderOptions: {
      sharedKey: new TextEncoder().encode(e2eeKey),
      ratchetSalt: new TextEncoder().encode('LKFrameEncryptionKey'),
      ratchetWindowSize: 16,
      failureTolerance: -1,
      keyRingSize: 16,
      keyDerivationFunction: KeyDerivationFunction.PBKDF2,
    },
  };
}

/**
 * One joined voice call: a LiveKit room connection with an E2EE-encrypted
 * audio publication. Sessions are single-use — the E2EE key is per-call, so a
 * new call always means a new session (and a fresh `GetCallToken`).
 */
export class VoiceSession {
  readonly roomId: string;
  readonly #api: ChattoApi;
  readonly #room = new Room();
  readonly #source = new AudioSource(SAMPLE_RATE, CHANNELS);
  #playback: FfmpegDecode | null = null;
  #closed = false;
  #pauseGate: Promise<void> | null = null;
  #releasePause: (() => void) | null = null;
  /** Invoked exactly once when the session ends, however it ends. */
  onClosed: (() => void) | null = null;
  /** Invoked with the remote-participant count after connect and on every
   * participant join/leave. The local participant is never counted. */
  onRemoteCountChanged: ((count: number) => void) | null = null;

  constructor(roomId: string, api: ChattoApi) {
    this.roomId = roomId;
    this.#api = api;
  }

  /** JoinCall → GetCallToken → connect with the per-call E2EE key → publish. */
  async connect(livekitUrl: string): Promise<void> {
    await this.#api.voice.joinCall({ roomId: this.roomId });
    const tok = await this.#api.voice.getCallToken({ roomId: this.roomId });
    if (!tok.token || !tok.e2eeKey) throw new Error('GetCallToken returned no token or key');
    log.info('voice joining call', { roomId: this.roomId, callId: tok.callId });

    this.#room.on(RoomEvent.EncryptionError, (err: Error) =>
      log.error('voice encryption error', { roomId: this.roomId, error: err?.message }),
    );
    this.#room.on(RoomEvent.Disconnected, () => {
      log.info('voice disconnected', { roomId: this.roomId });
      void this.close({ leaveCall: false });
    });
    // autoSubscribe:false suppresses media, not participant events.
    const reportRemoteCount = () => {
      if (!this.#closed) this.onRemoteCountChanged?.(this.#room.remoteParticipants.size);
    };
    this.#room.on(RoomEvent.ParticipantConnected, reportRemoteCount);
    this.#room.on(RoomEvent.ParticipantDisconnected, reportRemoteCount);

    // livekitUrl points at the local StereoSignalProxy (see sdp-proxy.ts),
    // which fixes the mono-downmix the SDK otherwise negotiates.
    await this.#room.connect(livekitUrl, tok.token, {
      autoSubscribe: false,
      dynacast: false,
      encryption: e2eeOptions(tok.e2eeKey),
    } as RoomOptions);
    const track = LocalAudioTrack.createAudioTrack('music', this.#source);
    await this.#room.localParticipant?.publishTrack(
      track,
      // Music-tuned publication: the SDK defaults are speech-oriented. DTX
      // inserts silence-detection gaps and RED costs bitrate that Opus should
      // keep; 192 kbps stereo Opus is transparent for streaming sources.
      new TrackPublishOptions({
        source: TrackSource.SOURCE_MICROPHONE,
        dtx: false,
        red: false,
        audioEncoding: new AudioEncoding({ maxBitrate: 192_000n }),
      }),
    );
    log.info('voice track published', { roomId: this.roomId });
    // Seed the initial count — the bot may well join a call that is already
    // empty (the commander typed !play from outside voice).
    reportRemoteCount();
  }

  /** Feed one decode into the publication; any current playback is replaced.
   * Resolves when playback finishes or is stopped. */
  async play(decode: FfmpegDecode): Promise<void> {
    this.stopPlayback();
    this.#playback = decode;
    try {
      for await (const frame of decode.frames) {
        if (this.#closed || this.#playback !== decode) break;
        if (this.#pauseGate) await this.#pauseGate;
        if (this.#closed || this.#playback !== decode) break;
        await this.#source.captureFrame(frame);
      }
      if (!this.#closed && this.#playback === decode) await this.#source.waitForPlayout();
    } finally {
      decode.stop();
      if (this.#playback === decode) this.#playback = null;
    }
  }

  get paused(): boolean {
    return this.#pauseGate !== null;
  }

  /** Pause holds the frame loop mid-track (the ~1 s already queued in the
   * source drains first); resume picks up exactly where it stopped. */
  setPaused(paused: boolean): void {
    if (paused && !this.#pauseGate) {
      this.#pauseGate = new Promise((resolve) => {
        this.#releasePause = resolve;
      });
    } else if (!paused && this.#pauseGate) {
      this.#releasePause?.();
      this.#pauseGate = null;
      this.#releasePause = null;
    }
  }

  stopPlayback(): void {
    this.setPaused(false); // release a paused frame loop so it can exit
    this.#playback?.stop();
    this.#playback = null;
    this.#source.clearQueue();
  }

  async close(opts: { leaveCall: boolean }): Promise<void> {
    if (this.#closed) return;
    this.#closed = true;
    this.stopPlayback();
    try {
      await this.#room.disconnect();
    } catch {
      // already gone
    }
    if (opts.leaveCall) {
      await this.#api.voice.leaveCall({ roomId: this.roomId }).catch((err: unknown) => {
        log.warn('LeaveCall failed', {
          roomId: this.roomId,
          error: err instanceof Error ? err.message : String(err),
        });
      });
    }
    this.onClosed?.();
    this.onClosed = null;
  }
}

// Room-level orchestration (queues, one-player-per-room) lives in
// ../voice/player.ts; this module stays a single call's media lifecycle.
