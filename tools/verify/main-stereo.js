// Stereo diagnosis build of the verifier: per-channel FFT + receiver stats.
import { Room, RoomEvent, ExternalE2EEKeyProvider } from 'livekit-client';

const log = (m) => { document.getElementById('log').textContent += m + '\n'; };
const setResult = (m) => { document.getElementById('result').textContent = m; };

async function start() {
  const state = await (await fetch('/state.json')).json();
  const rpc = async (m, body) => {
    const r = await fetch(`${state.base}/api/connect/chatto.api.v1.VoiceCallService/${m}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${state.bobToken}` },
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error(`${m}: HTTP ${r.status}`);
    return r.json();
  };
  await rpc('JoinCall', { roomId: state.roomId });
  const tok = await rpc('GetCallToken', { roomId: state.roomId });
  const keyProvider = new ExternalE2EEKeyProvider();
  const worker = new Worker('/e2ee-worker.js');
  const room = new Room({ encryption: { keyProvider, worker } });
  room.on(RoomEvent.TrackSubscribed, (track, _pub, participant) => {
    if (track.kind !== 'audio') return;
    log(`subscribed ${participant.identity}`);
    analyse(track);
  });
  await keyProvider.setKey(tok.e2eeKey);
  await room.setE2EEEnabled(true);
  await room.connect(state.livekitUrl, tok.token);
  log('connected as ' + room.localParticipant.identity);
}

function analyse(track) {
  const el = track.attach();
  el.muted = false;
  document.body.appendChild(el);
  const ms = new MediaStream([track.mediaStreamTrack]);
  const ctx = new AudioContext({ sampleRate: 48000 });
  const src = ctx.createMediaStreamSource(ms);
  const splitter = ctx.createChannelSplitter(2);
  src.connect(splitter);
  const anL = ctx.createAnalyser();
  const anR = ctx.createAnalyser();
  anL.fftSize = anR.fftSize = 16384;
  splitter.connect(anL, 0);
  splitter.connect(anR, 1);

  const peak = (an) => {
    const freq = new Float32Array(an.frequencyBinCount);
    an.getFloatFrequencyData(freq);
    let maxI = 1;
    for (let i = 2; i < freq.length; i++) if (freq[i] > freq[maxI]) maxI = i;
    // also read the level at 440 and 880 bins specifically
    const bin = (hz) => Math.round((hz * an.fftSize) / ctx.sampleRate);
    return {
      peakHz: +((maxI * ctx.sampleRate) / an.fftSize).toFixed(1),
      db440: +freq[bin(440)].toFixed(1),
      db880: +freq[bin(880)].toFixed(1),
    };
  };

  const stats = async () => {
    try {
      const receiver = track.receiver;
      if (!receiver) return 'no receiver';
      const report = await receiver.getStats();
      let out = '';
      report.forEach((s) => {
        if (s.type === 'codec') out += ` codec=${s.mimeType} fmtp="${s.sdpFmtpLine ?? ''}"`;
        if (s.type === 'inbound-rtp' && s.kind === 'audio') {
          out += ` bytes=${s.bytesReceived}`;
        }
      });
      return out;
    } catch (e) {
      return 'stats error ' + e.message;
    }
  };

  setInterval(async () => {
    const L = peak(anL);
    const R = peak(anR);
    setResult(
      `L: peak=${L.peakHz} 440=${L.db440}dB 880=${L.db880}dB | ` +
      `R: peak=${R.peakHz} 440=${R.db440}dB 880=${R.db880}dB |${await stats()}` +
      ` | settings=${JSON.stringify(track.mediaStreamTrack.getSettings().channelCount ?? 'n/a')}`,
    );
  }, 1000);
}

document.getElementById('start').addEventListener('click', () => {
  document.getElementById('start').disabled = true;
  start().catch((e) => log('FATAL ' + e.message));
});
