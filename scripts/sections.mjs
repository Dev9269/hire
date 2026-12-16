import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const base = process.env.SHOT_BASE ?? "http://localhost:3000";
const out = "C:/Users/jainam/AppData/Local/Temp/opencode/hire-shots";
const mode = process.argv[2] ?? "desktop";
const path = process.argv[3] ?? "/";

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const mobile = mode === "mobile";
const ctx = await browser.newContext({
  viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  deviceScaleFactor: mobile ? 2 : 1,
  isMobile: mobile,
  hasTouch: mobile,
});
const page = await ctx.newPage();
await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);

// hide dev overlay
await page.evaluate(() => {
  document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
});

const H = await page.evaluate(() => document.documentElement.scrollHeight);
const step = mobile ? 844 : 900;
let i = 0;
for (let y = 0; y < H; y += step) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(350);
  const name = `${mode}-${i.toString().padStart(2, "0")}.png`;
  await page.screenshot({ path: `${out}/${name}` });
  i++;
}
console.log(mode, path, "height", H, "shots", i);
await browser.close();
