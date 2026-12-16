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
  ["template-launch", "/templates/launch/"],
  ["template-local-business", "/templates/local-business/"],
  ["template-portfolio", "/templates/portfolio/"],
  ["thanks", "/thanks/"],
  ["notfound", "/does-not-exist/"],
];

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
});

async function shoot(name, path, viewport, fullPage = true) {
  const mobile = viewport.width < 500;
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));

  await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  // The home page's pinned reel takes over once its lazy motion chunk loads.
  if (name === "home") {
    try {
      await page.waitForSelector(".reel.is-ready", { timeout: 7000 });
    } catch {
      errors.push("reel did not enhance");
    }
  }
  await page.waitForTimeout(600);

  // Scroll through small steps so any trigger/lazy work settles, then return
  // to the top. (Home's full page isn't captured — the reel is a pinned scene.)
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 900) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);

  const metrics = await page.evaluate(() => {
    const reel = document.querySelector("[data-reel]");
    const display = (sel) => {
      const el = document.querySelector(sel);
      return el ? getComputedStyle(el).display : null;
    };
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      scrollH: document.documentElement.scrollHeight,
      canvas: !!document.querySelector("canvas"),
      reel: reel ? reel.className : null,
      staticDisplay: display(".reel-static"),
      cinemaDisplay: display(".reel-cinema"),
      title: document.title,
    };
  });

  await page.screenshot({ path: `${out}/${name}.png`, fullPage });
  console.log(
    name,
    JSON.stringify(metrics),
    errors.length ? "ERRORS: " + errors.join(" | ") : "ok",
  );
  await ctx.close();
}

for (const [name, path] of routes) {
  await shoot(`${name}-desktop`, path, { width: 1440, height: 900 }, name !== "home");
  await shoot(`${name}-mobile`, path, { width: 390, height: 844 }, name !== "home");
}

// Reduced motion: the reel must stay a plain, readable static list.
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
  await page.goto(base + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => {
    const reel = document.querySelector("[data-reel]");
    const display = (sel) => getComputedStyle(document.querySelector(sel)).display;
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      reel: reel.className,
      staticDisplay: display(".reel-static"),
      cinemaDisplay: display(".reel-cinema"),
      staticLinks: document.querySelectorAll(".reel-static a").length,
    };
  });
  await page.screenshot({ path: `${out}/home-reduced.png` });
  console.log(
    "reduced-motion",
    JSON.stringify(m),
    errors.length ? "ERRORS: " + errors.join(" | ") : "ok",
  );
  await ctx.close();
}

await browser.close();
