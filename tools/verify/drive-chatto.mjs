// Drives the real Chatto frontend as alice: login, open spike-voice, join the
// active call, and report participants + E2EE console guard matches.
import { chromium } from 'playwright-core';

const SHOT = (n) => new URL(`./shots/${n}.png`, import.meta.url).pathname;
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: [
    '--autoplay-policy=no-user-gesture-required',
    '--use-fake-ui-for-media-stream',
    '--use-fake-device-for-media-stream',
  ],
});
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
const consoleLines = [];
page.on('console', (m) => consoleLines.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => consoleLines.push(`[pageerror] ${e.message}`));

// capture every MediaStream the app routes into WebAudio or media elements
await page.addInitScript(() => {
  window.__streams = [];
  const orig = AudioContext.prototype.createMediaStreamSource;
  AudioContext.prototype.createMediaStreamSource = function (stream) {
    window.__streams.push(stream);
    return orig.call(this, stream);
  };
  const desc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'srcObject');
  Object.defineProperty(HTMLMediaElement.prototype, 'srcObject', {
    ...desc,
    set(v) { if (v) window.__streams.push(v); return desc.set.call(this, v); },
  });
});
await page.goto('http://localhost:4000');
await page.waitForTimeout(2000);
// login
await page.getByLabel(/username or email/i).fill('alice');
await page.getByLabel(/^password/i).fill('foobar123');
await page.getByRole('button', { name: /sign in/i }).click();
await page.waitForTimeout(3000);
await page.screenshot({ path: SHOT('01-logged-in') });

// open the spike room
await page.getByText('spike-voice', { exact: false }).first().click();
await page.waitForTimeout(2000);
await page.screenshot({ path: SHOT('02-room') });

// dismiss notification prompt if present, join the room if prompted
const noThanks = page.getByRole('button', { name: /no thanks/i });
if (await noThanks.count()) await noThanks.first().click().catch(() => {});
const joinRoom = page.getByRole('button', { name: /^join room$/i });
if (await joinRoom.count()) {
  await joinRoom.first().click();
  await page.waitForTimeout(2000);
}

// list candidate call buttons
const listButtons = async () => {
  const out = [];
  for (const b of await page.getByRole('button').all()) {
    const name = (await b.getAttribute('aria-label')) ?? (await b.textContent())?.trim();
    if (name) out.push(name.slice(0, 60));
  }
  return out;
};
console.log('buttons:', JSON.stringify(await listButtons()));

// open the call panel, then join/start the call
const showCall = page.getByRole('button', { name: /show call/i });
if (await showCall.count()) {
  await showCall.first().click();
  await page.waitForTimeout(1500);
}
console.log('buttons after Show call:', JSON.stringify(await listButtons()));
const joinBtn = page
  .getByRole('button', { name: /join call|start call|join voice|connect/i })
  .or(page.getByText(/^(join|start) call$/i))
  .first();
await joinBtn.click({ timeout: 15000 });
await page.waitForTimeout(9000);
await page.screenshot({ path: SHOT('03-in-call') });

// FFT the decoded audio inside the real frontend page itself
const fft = await page.evaluate(async () => {
  const streams = (window.__streams ?? []).filter(
    (s) => s.getAudioTracks().some((t) => t.readyState === 'live' && !t.muted),
  );
  if (!streams.length) return { error: 'no live audio streams captured', total: (window.__streams ?? []).length };
  const ctx = new AudioContext({ sampleRate: 48000 });
  const results = [];
  for (const stream of streams.slice(0, 4)) {
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser();
    an.fftSize = 16384;
    src.connect(an);
    await new Promise((r) => setTimeout(r, 3000));
    const freq = new Float32Array(an.frequencyBinCount);
    const time = new Float32Array(an.fftSize);
    an.getFloatFrequencyData(freq);
    an.getFloatTimeDomainData(time);
    let maxI = 1;
    for (let i = 2; i < freq.length; i++) if (freq[i] > freq[maxI]) maxI = i;
    let rms = 0;
    for (let i = 0; i < time.length; i++) rms += time[i] * time[i];
    results.push({
      peakHz: +((maxI * ctx.sampleRate) / an.fftSize).toFixed(1),
      peakDb: +freq[maxI].toFixed(1),
      rms: +Math.sqrt(rms / time.length).toFixed(4),
    });
  }
  return { results };
});
console.log('in-frontend FFT:', JSON.stringify(fft));

// what does the call UI show?
const bodyText = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
console.log('musicbot visible in UI:', /musicbot/i.test(bodyText));
console.log('page text around call:', bodyText.slice(0, 700));

const guard = /e2ee|cryptor|encoded transform|insertable stream/i;
console.log('--- E2EE guard console matches:');
console.log(consoleLines.filter((l) => guard.test(l)).join('\n') || '(none)');
console.log('--- console errors:');
console.log(consoleLines.filter((l) => l.startsWith('[error]') || l.startsWith('[pageerror]')).slice(0, 15).join('\n') || '(none)');
await browser.close();
