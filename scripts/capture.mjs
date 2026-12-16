import { chromium } from 'playwright-core';
import fs from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out = process.argv[2] || 'public/shots';
fs.mkdirSync(out, { recursive: true });

const targets = [
  { url: 'https://dev9269.github.io/duskwave/', name: 'duskwave-site' },
  { url: 'https://dev9269.github.io/greenheavens-co-site/', name: 'shining-star' },
  { url: 'https://dev9269.github.io/dev-fitness/', name: 'dev-fitness' },
];

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

for (const t of targets) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  try {
    await page.goto(t.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(3500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/${t.name}.png` });
    console.log('ok', t.name);
  } catch (e) {
    console.log('fail', t.name, e.message.slice(0, 160));
  }
  await ctx.close();
}

await browser.close();
