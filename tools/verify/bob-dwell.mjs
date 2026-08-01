// Opens the verifier page (bob joins the room's voice call) and stays connected
// for a controlled dwell before leaving. Usage: node bob-dwell.mjs <dwellSeconds>
// Prints CONNECTED/CLOSED wall-clock timestamps for correlating with bot logs.
import { chromium } from 'playwright-core';

const dwellSec = Number(process.argv[2] ?? 60);
const ts = () => new Date().toISOString().slice(11, 19);

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: [
    '--autoplay-policy=no-user-gesture-required',
    '--use-fake-ui-for-media-stream',
    '--use-fake-device-for-media-stream',
  ],
});
const page = await browser.newPage();
await page.goto('http://localhost:8123/');
await page.click('#start');

let connected = false;
for (let i = 0; i < 40; i++) {
  await page.waitForTimeout(1000);
  const log = await page.textContent('#log');
  if (log.includes('connected as')) { connected = true; break; }
  if (log.includes('error')) break;
}
console.log(`${connected ? 'CONNECTED' : 'CONNECT_FAILED'} ${ts()}`);
if (connected) await page.waitForTimeout(dwellSec * 1000);
console.log('--- page log:');
console.log(await page.textContent('#log'));
await browser.close();
console.log(`CLOSED ${ts()}`);
