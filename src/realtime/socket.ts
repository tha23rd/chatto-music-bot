import {
  RealtimeClientFrame,
  RealtimeClientHello,
  RealtimeHydrateRoom,
  type RealtimeProjectionEvent,
  RealtimeServerFrame,
  RealtimeSubscribeEvents,
} from '@chatto/api-types/realtime/v1/realtime_pb';
import type { CursorStore } from '../cursor-store.ts';
import { log } from '../log.ts';

/**
 * Connection state machine for Chatto's realtime WebSocket
 * (`GET <base>/api/realtime`, binary protobuf frames).
 *
 * Lifecycle per connection:
 *   open → send hello{protocolVersion: 2, bearerToken}
 *        → recv hello{heartbeatIntervalSeconds}
 *        → send subscribeEvents{resumeCursor?, retainedRoomIds}
 *        → recv subscribed, then projection events; hydrateRoom is sent for
 *          each retained room so timelines materialise without UI interaction
 *        → recv caughtUp{cursor}: the replay-to-live boundary
 *
 * Reconnect rules:
 * - Cursor rejection arrives as an error frame (`invalid_cursor`,
 *   `cursor_expired`, `replay_limit_exceeded`) followed by a socket close.
 *   The cursor is cleared and the next attempt subscribes fresh, which yields
 *   a compacted reset — normal operation, not an error path.
 * - `authentication_required` is fatal: the token is bad and retrying cannot
 *   help.
 * - A close frame carries `reconnect` + `retryAfterMs`; socket-level drops use
 *   exponential backoff with jitter, reset once a connection reaches caughtUp.
 * - Heartbeats: any inbound frame feeds a watchdog; three missed heartbeat
 *   intervals tears the connection down.
 */

export const REALTIME_PROTOCOL_VERSION = 2;

const CURSOR_REJECTION_CODES = new Set([
  'invalid_cursor',
  'cursor_expired',
  'replay_limit_exceeded',
  'replay_unavailable',
]);

const BACKOFF_MIN_MS = 1_000;
const BACKOFF_MAX_MS = 30_000;
const DEFAULT_HEARTBEAT_MS = 25_000;
const MISSED_HEARTBEATS_BEFORE_STALL = 3;

export interface RealtimeCallbacks {
  onProjectionEvent(event: RealtimeProjectionEvent): void;
  /** Reached the replay-to-live boundary; commands may now be dispatched. */
  onCaughtUp(): void;
  /** Connection lost; live dispatch must pause until the next onCaughtUp. */
  onConnectionDown(): void;
  /** Unrecoverable (bad token, server refuses reconnection). */
  onFatal(reason: string): void;
}

export interface RealtimeSocketOptions {
  chattoUrl: string;
  token: string;
  roomIds: string[];
  cursor: CursorStore;
  callbacks: RealtimeCallbacks;
}

export class RealtimeSocket {
  readonly #opts: RealtimeSocketOptions;
  readonly #wsUrl: string;
  #ws: WebSocket | null = null;
  #stopped = false;
  #live = false;
  #backoffMs = BACKOFF_MIN_MS;
  #heartbeatMs = DEFAULT_HEARTBEAT_MS;
  #lastFrameAt = 0;
  #watchdog: ReturnType<typeof setInterval> | null = null;
  #reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(opts: RealtimeSocketOptions) {
    this.#opts = opts;
    this.#wsUrl = `${opts.chattoUrl.replace(/^http/, 'ws')}/api/realtime`;
  }

  get live(): boolean {
    return this.#live;
  }

  start(): void {
    this.#stopped = false;
    this.#connect();
  }

  stop(): void {
    this.#stopped = true;
    if (this.#reconnectTimer) clearTimeout(this.#reconnectTimer);
    this.#teardown();
  }

  #connect(): void {
    if (this.#stopped) return;
    log.info('realtime connecting');
    const ws = new WebSocket(this.#wsUrl);
    ws.binaryType = 'arraybuffer';
    this.#ws = ws;

    ws.onopen = () => {
      if (this.#ws !== ws) return;
      this.#lastFrameAt = Date.now();
      this.#send(
        new RealtimeClientFrame({
          frame: {
            case: 'hello',
            value: new RealtimeClientHello({
              protocolVersion: REALTIME_PROTOCOL_VERSION,
              bearerToken: this.#opts.token,
            }),
          },
        }),
      );
    };

    ws.onmessage = (msg) => {
      if (this.#ws !== ws) return;
      this.#lastFrameAt = Date.now();
      let frame: RealtimeServerFrame;
      try {
        frame = RealtimeServerFrame.fromBinary(new Uint8Array(msg.data as ArrayBuffer));
      } catch {
        // Never continue past a frame we could not understand: a later
        // caught_up boundary would make the missed mutation permanent.
        log.error('undecodable realtime frame; reconnecting');
        ws.close(1003, 'invalid realtime frame');
        return;
      }
      this.#handleFrame(frame);
    };

    ws.onclose = () => {
      if (this.#ws !== ws) return;
      this.#handleDisconnect();
    };
    ws.onerror = () => {
      if (this.#ws !== ws) return;
      // onclose follows; nothing to do here.
    };
  }

  #handleFrame(frame: RealtimeServerFrame): void {
    switch (frame.frame.case) {
      case 'hello': {
        const seconds = frame.frame.value.heartbeatIntervalSeconds;
        this.#heartbeatMs = seconds > 0 ? seconds * 1000 : DEFAULT_HEARTBEAT_MS;
        this.#armWatchdog();
        const resumeCursor = this.#opts.cursor.load() ?? undefined;
        log.info('realtime hello', {
          serverVersion: frame.frame.value.serverVersion,
          resuming: resumeCursor !== undefined,
        });
        this.#send(
          new RealtimeClientFrame({
            frame: {
              case: 'subscribeEvents',
              value: new RealtimeSubscribeEvents({
                resumeCursor,
                retainedRoomIds: this.#opts.roomIds,
              }),
            },
          }),
        );
        break;
      }
      case 'subscribed':
        // Timelines are lazily materialised; hydrate every retained room so
        // upserts land on a real timeline even though no UI is attached.
        for (const roomId of this.#opts.roomIds) {
          this.#send(
            new RealtimeClientFrame({
              frame: { case: 'hydrateRoom', value: new RealtimeHydrateRoom({ roomId }) },
            }),
          );
        }
        break;
      case 'projectionEvent': {
        const event = frame.frame.value;
        if (event.resumeCursor) this.#opts.cursor.save(event.resumeCursor);
        this.#opts.callbacks.onProjectionEvent(event);
        break;
      }
      case 'caughtUp':
        this.#opts.cursor.save(frame.frame.value.cursor);
        this.#backoffMs = BACKOFF_MIN_MS;
        if (!this.#live) {
          this.#live = true;
          log.info('realtime caught up; live');
          this.#opts.callbacks.onCaughtUp();
        }
        break;
      case 'heartbeat':
      case 'pong':
      case 'event':
        break;
      case 'error': {
        const { code, fatal } = frame.frame.value;
        log.warn('realtime error frame', { code, fatal });
        if (CURSOR_REJECTION_CODES.has(code)) {
          this.#opts.cursor.clear();
        }
        if (code === 'authentication_required') {
          this.#fatal(`realtime authentication rejected (${code})`);
          return;
        }
        // Fatal errors are followed by a server-initiated close; the onclose
        // handler owns reconnection.
        break;
      }
      case 'close': {
        const { code, reconnect, retryAfterMs } = frame.frame.value;
        log.warn('realtime close frame', { code, reconnect, retryAfterMs });
        if (!reconnect) {
          this.#fatal(`server closed realtime session (${code})`);
          return;
        }
        this.#scheduleReconnect(retryAfterMs > 0 ? retryAfterMs : undefined);
        break;
      }
      default:
        break;
    }
  }

  #handleDisconnect(): void {
    if (this.#stopped) return;
    log.warn('realtime disconnected');
    this.#scheduleReconnect();
  }

  #scheduleReconnect(delayMsOverride?: number): void {
    this.#teardown();
    if (this.#stopped) return;
    if (this.#live) {
      this.#live = false;
      this.#opts.callbacks.onConnectionDown();
    }
    const base = delayMsOverride ?? this.#backoffMs;
    const delay = base + Math.floor(Math.random() * base * 0.25);
    this.#backoffMs = Math.min(this.#backoffMs * 2, BACKOFF_MAX_MS);
    log.info('realtime reconnect scheduled', { delayMs: delay });
    this.#reconnectTimer = setTimeout(() => this.#connect(), delay);
  }

  #armWatchdog(): void {
    if (this.#watchdog) clearInterval(this.#watchdog);
    this.#watchdog = setInterval(() => {
      const stallMs = this.#heartbeatMs * MISSED_HEARTBEATS_BEFORE_STALL;
      if (Date.now() - this.#lastFrameAt > stallMs) {
        log.warn('realtime heartbeat stall; reconnecting', { stallMs });
        this.#scheduleReconnect();
      }
    }, this.#heartbeatMs);
  }

  #send(frame: RealtimeClientFrame): void {
    this.#ws?.send(frame.toBinary());
  }

  #teardown(): void {
    if (this.#watchdog) {
      clearInterval(this.#watchdog);
      this.#watchdog = null;
    }
    const ws = this.#ws;
    this.#ws = null;
    if (ws && ws.readyState !== WebSocket.CLOSED) {
      try {
        ws.close();
      } catch {
        // already closing
      }
    }
  }

  #fatal(reason: string): void {
    this.#stopped = true;
    this.#teardown();
    if (this.#live) {
      this.#live = false;
      this.#opts.callbacks.onConnectionDown();
    }
    this.#opts.callbacks.onFatal(reason);
  }
}
