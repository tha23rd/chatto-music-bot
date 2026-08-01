// SPIKE-001 publisher: join the Chatto voice call as musicbot and publish an
// E2EE-encrypted 440 Hz sine wave via @livekit/rtc-node.
// Never logs tokens or the e2ee key.
import { readFileSync } from 'node:fs';
import {
  Room, RoomEvent, AudioSource, AudioFrame, LocalAudioTrack,
  TrackPublishOptions, TrackSource,
} from '@livekit/rtc-node';
import { EncryptionType, KeyDerivationFunction } from '@livekit/rtc-ffi-bindings';

const state = JSON.parse(readFileSync(new URL('./state.json', import.meta.url)));
const LIVEKIT_URL = process.env.LIVEKIT_URL ?? 'ws://localhost:4005';

async function rpc(method, body) {
  const r = await fetch(`${state.base}/api/connect/chatto.api.v1.VoiceCallService/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${state.botToken}` },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`${method} failed: HTTP ${r.status} ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

// JoinCall is what makes a call active; GetCallToken requires one.
const joined = await rpc('JoinCall', { roomId: state.roomId });
console.log('JoinCall:', JSON.stringify(joined));
const tok = await rpc('GetCallToken', { roomId: state.roomId });
console.log('GetCallToken: callId=%s tokenLen=%d keyLen=%d',
  tok.callId, (tok.token ?? '').length, (tok.e2eeKey ?? '').length);
if (!tok.token || !tok.e2eeKey) throw new Error('missing token or e2ee key');

const room = new Room();
room.on(RoomEvent.EncryptionError, (e) => console.log('ENCRYPTION ERROR:', e?.message));
room.on(RoomEvent.ParticipantConnected, (p) => console.log('participant connected:', p.identity));
room.on(RoomEvent.Disconnected, (reason) => console.log('disconnected:', reason));

// Mirror the frontend: ExternalE2EEKeyProvider.setKey(<e2eeKey string>) with
// livekit-client defaults. The shared key is the raw UTF-8 passphrase bytes;
// salt must match livekit-client's default explicitly because RoomOptions
// merging is shallow.
await room.connect(LIVEKIT_URL, tok.token, {
  autoSubscribe: true,
  dynacast: false,
  encryption: {
    encryptionType: EncryptionType.GCM,
    keyProviderOptions: {
      sharedKey: new TextEncoder().encode(tok.e2eeKey),
      ratchetSalt: new TextEncoder().encode('LKFrameEncryptionKey'),
      ratchetWindowSize: 16,
      failureTolerance: -1,
      // Required by the FFI proto but missing from rtc-node's TS types.
      // PBKDF2 matches livekit-client's ExternalE2EEKeyProvider.setKey(string).
      keyRingSize: 16,
      keyDerivationFunction: KeyDerivationFunction.PBKDF2,
    },
  },
});
console.log('connected as:', room.localParticipant?.identity);

const SAMPLE_RATE = 48000;
const source = new AudioSource(SAMPLE_RATE, 1);
const track = LocalAudioTrack.createAudioTrack('sine-440', source);
const pub = await room.localParticipant.publishTrack(
  track, new TrackPublishOptions({ source: TrackSource.SOURCE_MICROPHONE }),
);
console.log('published track sid:', pub.sid);

// 100 ms frames of a 440 Hz sine at -12 dBFS, forever (killed externally).
const FRAME = SAMPLE_RATE / 10;
const AMP = 0.25 * 32767;
let phase = 0;
const step = (2 * Math.PI * 440) / SAMPLE_RATE;
for (;;) {
  const data = new Int16Array(FRAME);
  for (let i = 0; i < FRAME; i++) {
    data[i] = Math.round(AMP * Math.sin(phase));
    phase += step;
    if (phase > 2 * Math.PI) phase -= 2 * Math.PI;
  }
  await source.captureFrame(new AudioFrame(data, SAMPLE_RATE, 1, FRAME));
}
