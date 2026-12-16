import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const root = process.cwd();
const base = process.env.SHOT_BASE ?? "http://localhost:3000";
const out = path.join(root, "public", "img");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

// 1) OG image
{
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto("file:///" + path.join(root, "scripts", "og.html").replace(/\\/g, "/"));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const raw = await page.screenshot({ type: "png" });
  const buf = await sharp(raw).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
  writeFileSync(path.join(out, "og.png"), buf);
  console.log("og.png ->", buf.length, "bytes");
  await page.close();
}

// 2) Template screenshots
const templates = ["launch", "local-business", "portfolio"];
for (const slug of templates) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1080 },
    deviceScaleFactor: 1,
  });
  await page.goto(`${base}/templates/${slug}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => {
    document.querySelectorAll("nextjs-portal").forEach((el) => el.remove());
    return document.fonts.ready;
  });
  await page.waitForTimeout(700);
  const tmp = path.join(root, "scripts", `_shot-${slug}.png`);
  await page.screenshot({ path: tmp, fullPage: false });
  const dest = path.join(out, `tpl-${slug}.webp`);
  await sharp(tmp)
    .resize({ width: 1200 })
    .webp({ quality: 80, effort: 6 })
    .toFile(dest);
  console.log(`tpl-${slug}.webp written`);
  await page.close();
}

await browser.close();
console.log("done");
