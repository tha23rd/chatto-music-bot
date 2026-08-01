import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true,
  args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto('http://localhost:8123/');
await page.click('#start');
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(2500);
  console.log(`t+${(i+1)*2.5}s:`, await page.textContent('#result'));
}
console.log('log:', (await page.textContent('#log')).replace(/\n/g, ' | '));
await browser.close();
