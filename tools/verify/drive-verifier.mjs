// Drives the verifier page in headless Chrome and reports the FFT result.
import { chromium } from 'playwright-core';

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
const consoleLines = [];
page.on('console', (m) => consoleLines.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => consoleLines.push(`[pageerror] ${e.message}`));

await page.goto('http://localhost:8123/');
await page.click('#start');

// let it connect, subscribe, and accumulate FFT windows
for (let i = 0; i < 12; i++) {
  await page.waitForTimeout(2500);
  const result = await page.textContent('#result');
  console.log(`t+${(i + 1) * 2.5}s: ${result}`);
  if (i === 11 || (result.includes('PEAK_HZ') && i >= 3)) break;
}
console.log('--- page log:');
console.log(await page.textContent('#log'));
console.log('--- console (e2ee/cryptor/transform/insertable matches):');
const guard = /e2ee|cryptor|encoded transform|insertable stream/i;
console.log(consoleLines.filter((l) => guard.test(l)).join('\n') || '(none)');
console.log('--- console errors/warnings:');
console.log(consoleLines.filter((l) => l.startsWith('[error]') || l.startsWith('[warning]')).slice(0, 20).join('\n') || '(none)');
await browser.close();
