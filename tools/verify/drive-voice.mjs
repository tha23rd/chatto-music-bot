// Sends a command as alice in spike-voice and waits for the bot's reply text.
// Usage: node drive-voice.mjs '!join' 'joined the call'
import { chromium } from 'playwright-core';

const [cmd, expect] = process.argv.slice(2);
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

const countMatches = async () =>
  ((await page.locator('body').innerText()).match(new RegExp(expect, 'g')) ?? []).length;
const before = await countMatches();

const composer = page.locator('[contenteditable="true"]').first();
await composer.click();
await composer.type(cmd);
await composer.press('Enter');

let ok = false;
for (let i = 0; i < 30; i++) {
  await page.waitForTimeout(500);
  if ((await countMatches()) > before) { ok = true; break; }
}
console.log(`REPLY_SEEN=${ok} cmd=${cmd} expect="${expect}" (before=${before})`);
await browser.close();
process.exit(ok ? 0 : 1);
