import { SignalResponse } from '@livekit/protocol';
import { log } from '../log.ts';

/**
 * Local LiveKit-signaling proxy that fixes stereo negotiation for the bot's
 * publisher connection.
 *
 * Why this exists: libwebrtc configures its Opus *encoder* from the remote
 * answer's fmtp. The Rust SDK (rtc-node) never offers `stereo=1` in the
 * default topology, the SFU's answer mirrors the offer, and the encoder
 * silently downmixes our stereo source to mono. The SDK exposes no knob for
 * this (verified against rust-sdks: stereo munging exists but only in
 * single-PC mode). Rewriting the SFU's *answer* on its way to the SDK is the
 * one place the fix fits without forking anything. Subscribing browser
 * clients already munge stereo on their side, and E2EE is unaffected — frame
 * encryption wraps the already-encoded payload.
 *
 * Delete this the day rust-sdks signals stereo for multichannel sources.
 */

/** Add `stereo=1;sprop-stereo=1` to every Opus fmtp line that lacks it.
 * Exported for tests. */
export function mungeStereoIntoSdp(sdp: string): string {
  const eol = sdp.includes('\r\n') ? '\r\n' : '\n';
  const lines = sdp.split(eol);
  const opusPayloadTypes = new Set<string>();
  for (const line of lines) {
    const m = /^a=rtpmap:(\d+) opus\/48000/i.exec(line);
    if (m?.[1]) opusPayloadTypes.add(m[1]);
  }
  const out = lines.map((line) => {
    const m = /^a=fmtp:(\d+) (.*)$/.exec(line);
    if (!m || !m[1] || m[2] === undefined) return line;
    if (!opusPayloadTypes.has(m[1]) || m[2].includes('stereo=')) return line;
    return `a=fmtp:${m[1]} ${m[2]};stereo=1;sprop-stereo=1`;
  });
  return out.join(eol);
}

/** Rewrite a server→client signal frame if it carries the publisher answer;
 * anything unparseable passes through untouched. */
export function mungeSignalFrame(frame: Uint8Array): Uint8Array {
  try {
    const res = SignalResponse.fromBinary(frame);
    if (res.message.case !== 'answer' || !res.message.value.sdp) return frame;
    const munged = mungeStereoIntoSdp(res.message.value.sdp);
    if (munged === res.message.value.sdp) return frame;
    res.message.value.sdp = munged;
    log.debug('sdp proxy: stereo munged into publisher answer');
    return res.toBinary();
  } catch {
    return frame;
  }
}

interface ProxySocketData {
  upstream: WebSocket;
  queued: (string | Uint8Array)[];
}

export class StereoSignalProxy {
  #server: ReturnType<typeof Bun.serve> | null = null;
  #upstreamBase = '';

  /** Start (idempotently) and return the local ws:// URL to connect to. */
  start(upstreamUrl: string): string {
    if (this.#server && this.#upstreamBase === upstreamUrl.replace(/\/+$/, '')) {
      return `ws://127.0.0.1:${this.#server.port}`;
    }
    this.stop();
    this.#upstreamBase = upstreamUrl.replace(/\/+$/, '');
    const upstreamBase = this.#upstreamBase;
    this.#server = Bun.serve<ProxySocketData, never>({
      hostname: '127.0.0.1',
      port: 0,
      fetch(req, server) {
        const url = new URL(req.url);
        // The Rust SDK authenticates the signal socket via headers, not the
        // query string — forward everything except hop-by-hop WS handshake
        // headers, which the upstream client generates itself.
        const headers: Record<string, string> = {};
        req.headers.forEach((value, name) => {
          if (!/^(host|connection|upgrade|sec-websocket-.*)$/i.test(name)) headers[name] = value;
        });
        const protocol = req.headers.get('sec-websocket-protocol') ?? undefined;
        const upstream = new WebSocket(`${upstreamBase}${url.pathname}${url.search}`, {
          headers,
          ...(protocol ? { protocols: protocol.split(',').map((p) => p.trim()) } : {}),
        });
        upstream.binaryType = 'arraybuffer';
        if (server.upgrade(req, { data: { upstream, queued: [] } })) return undefined;
        return new Response('websocket only', { status: 426 });
      },
      websocket: {
        open(ws) {
          const { upstream } = ws.data;
          upstream.onopen = () => {
            for (const msg of ws.data.queued) upstream.send(msg);
            ws.data.queued = [];
          };
          upstream.onmessage = (ev) => {
            if (typeof ev.data === 'string') ws.send(ev.data);
            else ws.send(mungeSignalFrame(new Uint8Array(ev.data as ArrayBuffer)));
          };
          upstream.onclose = () => ws.close();
          upstream.onerror = () => ws.close();
        },
        message(ws, message) {
          const { upstream } = ws.data;
          const payload = typeof message === 'string' ? message : new Uint8Array(message);
          if (upstream.readyState === WebSocket.OPEN) upstream.send(payload);
          else if (upstream.readyState === WebSocket.CONNECTING) ws.data.queued.push(payload);
        },
        close(ws) {
          try {
            ws.data.upstream.close();
          } catch {
            // already gone
          }
        },
      },
    });
    log.info('sdp proxy listening', { port: this.#server.port });
    return `ws://127.0.0.1:${this.#server.port}`;
  }

  stop(): void {
    this.#server?.stop(true);
    this.#server = null;
  }
}
