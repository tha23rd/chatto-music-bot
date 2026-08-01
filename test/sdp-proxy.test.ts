import { describe, expect, test } from 'bun:test';
import { mungeStereoIntoSdp } from '../src/voice/sdp-proxy.ts';

const SDP = [
  'v=0',
  'm=audio 9 UDP/TLS/RTP/SAVPF 111 63 0 8',
  'a=rtpmap:111 opus/48000/2',
  'a=fmtp:111 minptime=10;useinbandfec=1',
  'a=rtpmap:63 red/48000/2',
  'a=fmtp:63 111/111',
  'a=rtpmap:0 PCMU/8000',
  'm=video 9 UDP/TLS/RTP/SAVPF 96',
  'a=rtpmap:96 H264/90000',
  'a=fmtp:96 packetization-mode=1',
].join('\r\n');

describe('mungeStereoIntoSdp', () => {
  test('adds stereo params to opus fmtp only', () => {
    const out = mungeStereoIntoSdp(SDP);
    expect(out).toContain('a=fmtp:111 minptime=10;useinbandfec=1;stereo=1;sprop-stereo=1');
    // red and video fmtp untouched
    expect(out).toContain('a=fmtp:63 111/111\r\n');
    expect(out).toContain('a=fmtp:96 packetization-mode=1');
  });

  test('is idempotent when stereo is already present', () => {
    const once = mungeStereoIntoSdp(SDP);
    expect(mungeStereoIntoSdp(once)).toBe(once);
  });

  test('preserves CRLF line endings', () => {
    const out = mungeStereoIntoSdp(SDP);
    expect(out.split('\r\n').length).toBe(SDP.split('\r\n').length);
  });

  test('handles LF-only SDP', () => {
    const lf = SDP.replace(/\r\n/g, '\n');
    const out = mungeStereoIntoSdp(lf);
    expect(out).toContain(';stereo=1;sprop-stereo=1');
    expect(out).not.toContain('\r\n');
  });

  test('munges every opus payload type independently', () => {
    const multi = `${SDP}\r\nm=audio 9 UDP/TLS/RTP/SAVPF 109\r\na=rtpmap:109 opus/48000/2\r\na=fmtp:109 minptime=10`;
    const out = mungeStereoIntoSdp(multi);
    expect(out).toContain('a=fmtp:109 minptime=10;stereo=1;sprop-stereo=1');
  });
});
