import { EncryptionType, KeyDerivationFunction, TrackSource } from '@livekit/rtc-ffi-bindings';
import {
  AudioSource,
  LocalAudioTrack,
  Room,
  RoomEvent,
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
  /** Invoked exactly once when the session ends, however it ends. */
  onClosed: (() => void) | null = null;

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

    await this.#room.connect(livekitUrl, tok.token, {
      autoSubscribe: false,
      dynacast: false,
      encryption: e2eeOptions(tok.e2eeKey),
    });
    const track = LocalAudioTrack.createAudioTrack('music', this.#source);
    await this.#room.localParticipant?.publishTrack(
      track,
      new TrackPublishOptions({ source: TrackSource.SOURCE_MICROPHONE }),
    );
    log.info('voice track published', { roomId: this.roomId });
  }

  /** Feed one decode into the publication; any current playback is replaced.
   * Resolves when playback finishes or is stopped. */
  async play(decode: FfmpegDecode): Promise<void> {
    this.stopPlayback();
    this.#playback = decode;
    try {
      for await (const frame of decode.frames) {
        if (this.#closed || this.#playback !== decode) break;
        await this.#source.captureFrame(frame);
      }
      if (!this.#closed && this.#playback === decode) await this.#source.waitForPlayout();
    } finally {
      decode.stop();
      if (this.#playback === decode) this.#playback = null;
    }
  }

  stopPlayback(): void {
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

/** At most one voice session per room; sessions for different rooms are
 * independent LiveKit connections. */
export class VoiceManager {
  readonly #api: ChattoApi;
  readonly #livekitUrl: string | null;
  readonly #sessions = new Map<string, VoiceSession>();

  constructor(api: ChattoApi, livekitUrl: string | null) {
    this.#api = api;
    this.#livekitUrl = livekitUrl;
  }

  get enabled(): boolean {
    return this.#livekitUrl !== null;
  }

  get(roomId: string): VoiceSession | undefined {
    return this.#sessions.get(roomId);
  }

  async join(roomId: string): Promise<VoiceSession> {
    if (!this.#livekitUrl) throw new Error('voice is not configured (LIVEKIT_URL unset)');
    const existing = this.#sessions.get(roomId);
    if (existing) return existing;
    const session = new VoiceSession(roomId, this.#api);
    this.#sessions.set(roomId, session);
    session.onClosed = () => {
      if (this.#sessions.get(roomId) === session) this.#sessions.delete(roomId);
    };
    try {
      await session.connect(this.#livekitUrl);
    } catch (err) {
      await session.close({ leaveCall: true });
      throw err;
    }
    return session;
  }

  async leave(roomId: string): Promise<boolean> {
    const session = this.#sessions.get(roomId);
    if (!session) return false;
    await session.close({ leaveCall: true });
    return true;
  }

  async closeAll(): Promise<void> {
    await Promise.all([...this.#sessions.values()].map((s) => s.close({ leaveCall: true })));
  }
}
