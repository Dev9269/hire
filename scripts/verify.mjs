import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const base = process.env.SHOT_BASE ?? "http://localhost:3000";
const out = "C:/Users/jainam/AppData/Local/Temp/opencode/hire-shots";
mkdirSync(out, { recursive: true });

const routes = [
  ["home", "/"],
  ["duskwave", "/work/duskwave/"],
  ["shining-star", "/work/shining-star/"],
  ["darkforce", "/work/darkforce/"],
  ["thanks", "/thanks/"],
  ["notfound", "/does-not-exist/"],
];

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});

async function shoot(name, path, viewport, fullPage = true) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: viewport.width < 500,
    hasTouch: viewport.width < 500,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));

  await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);

  // scroll through to trigger in-view reveals
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);

  const metrics = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
    scrollH: document.documentElement.scrollHeight,
    webgl: (() => {
      const c = document.querySelector("canvas");
      if (!c) return "no-canvas";
      return `${c.width}x${c.height}`;
    })(),
    fallback: !!document.querySelector(".orb-fallback"),
    title: document.title,
  }));

  await page.screenshot({ path: `${out}/${name}.png`, fullPage });
  console.log(name, JSON.stringify(metrics), errors.length ? "ERRORS: " + errors.join(" | ") : "ok");
  await ctx.close();
}

for (const [name, path] of routes) {
  await shoot(`${name}-desktop`, path, { width: 1440, height: 900 });
  await shoot(`${name}-mobile`, path, { width: 390, height: 844 });
}

await browser.close();
