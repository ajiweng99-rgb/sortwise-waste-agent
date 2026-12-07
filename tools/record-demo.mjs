// SortWise demo recorder — scripted screen capture per DEMO.md.
// Run: npm run record  (server must be on http://localhost:3000)
// Writes raw video + timeline.json to /tmp/sortwise-clips/
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const OUT = '/tmp/sortwise-clips';
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
const timeline = [];
const mark = (event) => {
  const t = (Date.now() - t0) / 1000;
  timeline.push({ event, t: +t.toFixed(2) });
  console.log(`[${t.toFixed(1)}s] ${event}`);
};

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
});
const page = await context.newPage();
mark('record-start');

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await sleep(1500);
mark('loaded-empty');

// 0:00-0:12 — title hold on the empty app
await sleep(10500);
mark('title-end');

// --- banana peel ---
await page.fill('#input', 'banana peel');
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelectorAll('.verdict').length >= 1, null, { timeout: 10000 });
mark('banana-verdict');
await sleep(1500);
await page.evaluate(() => { [...document.querySelectorAll('.log-btn:not([disabled])')].pop()?.click(); });
await sleep(10500);
mark('banana-end');

// --- bottle (clarify flow) ---
await page.fill('#input', 'bottle');
await page.click('button[type="submit"]');
await page.waitForSelector('.opt-row .opt', { timeout: 10000 });
mark('bottle-clarify');
await sleep(5000);
await page.click('.opt-row .opt:first-child');
await page.waitForFunction(() => document.querySelectorAll('.verdict').length >= 2, null, { timeout: 10000 });
mark('bottle-verdict');
await sleep(1500);
await page.evaluate(() => { [...document.querySelectorAll('.log-btn:not([disabled])')].pop()?.click(); });
await sleep(10500);
mark('bottle-end');

// --- baterai ---
await page.fill('#input', 'baterai');
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelectorAll('.verdict').length >= 3, null, { timeout: 10000 });
mark('baterai-verdict');
await sleep(1500);
await page.evaluate(() => { [...document.querySelectorAll('.log-btn:not([disabled])')].pop()?.click(); });
await sleep(10500);
mark('baterai-end');

// --- my week ---
await page.fill('#input', 'my week');
await page.click('button[type="submit"]');
await sleep(3000);
mark('myweek');
await sleep(12000);
mark('myweek-end');

// --- reasoning trace: scroll chat to top, expand first trace ---
await page.evaluate(() => { document.getElementById('chat').scrollTop = 0; });
await sleep(1000);
await page.click('.trace summary >> nth=0');
mark('trace-open');
await sleep(8000);
mark('trace-end');

// --- typo test ---
await page.evaluate(() => { const c = document.getElementById('chat'); c.scrollTop = c.scrollHeight; });
await page.fill('#input', 'bateray');
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelectorAll('.verdict').length >= 4, null, { timeout: 10000 });
mark('typo-verdict');
await sleep(7000);
mark('typo-end');

// --- unknown test ---
await page.fill('#input', 'quantum flux capacitor');
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelectorAll('.verdict').length >= 5, null, { timeout: 10000 });
mark('unknown-verdict');
await sleep(7000);
mark('unknown-end');

// --- closing hold ---
await page.evaluate(() => { const c = document.getElementById('chat'); c.scrollTop = c.scrollHeight; });
await sleep(2000);
mark('closing-start');
await sleep(18000);
mark('closing-end');

await context.close();
await browser.close();
fs.writeFileSync(`${OUT}/timeline.json`, JSON.stringify(timeline, null, 2));
console.log('DONE', JSON.stringify(timeline, null, 2));
