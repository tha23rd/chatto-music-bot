// Live-verify !ping: alice sends it in the real frontend; assert the rendered
// DOM shows musicbot's "pong" reply.
import { chromium } from 'playwright-core';

const SHOT_DIR = new URL('./shots/', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

await page.goto('http://localhost:4000');
await page.waitForTimeout(1500);
await page.getByLabel(/username or email/i).fill('alice');
await page.getByLabel(/^password/i).fill('foobar123');
await page.getByRole('button', { name: /sign in/i }).click();
await page.waitForTimeout(2500);

const noThanks = page.getByRole('button', { name: /no thanks/i });
if (await noThanks.count()) await noThanks.first().click().catch(() => {});
await page.getByText('spike-voice', { exact: false }).first().click();
await page.waitForTimeout(1500);

// composer: contenteditable "Type a message..."
const composer = page.locator('[contenteditable="true"]').first();
await composer.click();
const nonce = `ping-check-${Math.floor(Math.random() * 1e6)}`;
await composer.type('!ping');
await composer.press('Enter');
console.log('sent !ping (nonce for log only:', nonce, ')');

// wait for pong from musicbot to render
const countPongs = async () => ((await page.locator('body').innerText()).match(/\bpong\b/g) ?? []).length;
let pongSeen = false;
const before = await countPongs();
for (let i = 0; i < 20; i++) {
  await page.waitForTimeout(500);
  if ((await countPongs()) > before) { pongSeen = true; break; }
}
console.log('pongs before send (already in history):', before);
console.log('PONG_RENDERED=' + pongSeen);
const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
const idx = body.indexOf('pong');
console.log('context:', body.slice(Math.max(0, idx - 120), idx + 40));
await page.screenshot({ path: `${SHOT_DIR}/ping-pong.png` });
await browser.close();
process.exit(pongSeen ? 0 : 1);
