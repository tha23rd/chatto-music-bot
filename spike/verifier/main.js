// SPIKE-001 verifier: joins the call as bob using the REAL livekit-client
// browser E2EE path (ExternalE2EEKeyProvider + e2ee worker + insertable
// streams), subscribes to the bot's audio, and FFTs the decoded PCM.
import { Room, RoomEvent, ExternalE2EEKeyProvider } from 'livekit-client';

const logEl = () => document.getElementById('log');
const log = (m) => { logEl().textContent += m + '\n'; };
const setResult = (m) => { document.getElementById('result').textContent = m; };

async function start() {
  const state = await (await fetch('/state.json')).json();
  const rpc = async (m, body) => {
    const r = await fetch(`${state.base}/api/connect/chatto.api.v1.VoiceCallService/${m}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${state.bobToken}` },
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error(`${m}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
    return r.json();
  };

  await rpc('JoinCall', { roomId: state.roomId });
  const tok = await rpc('GetCallToken', { roomId: state.roomId });
  log(`got call token, callId=${tok.callId}`);

  // Byte-for-byte the frontend's wiring (voiceCall.svelte.ts):
  const keyProvider = new ExternalE2EEKeyProvider();
  const worker = new Worker('/e2ee-worker.js');
  const room = new Room({ encryption: { keyProvider, worker } });
  room.on(RoomEvent.EncryptionError, (e) => log('ENCRYPTION_ERROR ' + (e?.message ?? e)));
  room.on(RoomEvent.ParticipantEncryptionStatusChanged, (enc, p) =>
    log(`encryptionStatus ${p?.identity ?? 'local'}: ${enc}`));
  room.on(RoomEvent.MediaDevicesError, (e) => log('mediaDevicesError ' + e.message));
  room.on(RoomEvent.TrackSubscribed, (track, _pub, participant) => {
    log(`subscribed ${participant.identity} kind=${track.kind}`);
    if (track.kind !== 'audio') return;
    analyse(track, participant.identity);
  });

  await keyProvider.setKey(tok.e2eeKey);
  await room.setE2EEEnabled(true);
  await room.connect(state.livekitUrl, tok.token);
  log('connected as ' + room.localParticipant.identity);
  log('remote participants: ' +
    [...room.remoteParticipants.values()].map((p) => p.identity).join(', '));
}

function analyse(track, identity) {
  const el = track.attach();
  el.muted = false;
  document.body.appendChild(el);
  const ctx = new AudioContext({ sampleRate: 48000 });
  const src = ctx.createMediaStreamSource(new MediaStream([track.mediaStreamTrack]));
  const an = ctx.createAnalyser();
  an.fftSize = 16384;
  src.connect(an);
  const freq = new Float32Array(an.frequencyBinCount);
  const time = new Float32Array(an.fftSize);
  setInterval(() => {
    an.getFloatFrequencyData(freq);
    an.getFloatTimeDomainData(time);
    let maxI = 1;
    for (let i = 2; i < freq.length; i++) if (freq[i] > freq[maxI]) maxI = i;
    const hz = (maxI * ctx.sampleRate) / an.fftSize;
    let rms = 0;
    for (let i = 0; i < time.length; i++) rms += time[i] * time[i];
    rms = Math.sqrt(rms / time.length);
    setResult(
      `PEAK_HZ=${hz.toFixed(1)} PEAK_DB=${freq[maxI].toFixed(1)} ` +
      `RMS=${rms.toFixed(4)} FROM=${identity}`,
    );
  }, 1000);
}

document.getElementById('start').addEventListener('click', () => {
  document.getElementById('start').disabled = true;
  start().catch((e) => log('FATAL ' + e.message));
});
