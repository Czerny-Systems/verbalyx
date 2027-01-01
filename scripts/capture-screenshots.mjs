#!/usr/bin/env node
/**
 * Purpose: capture Verbalyx screenshots for the README gallery.
 * Uses Playwright with headless Chromium. Each view is opened through the
 * web app's ?view= parameter so captures are deterministic and do not
 * depend on clicking through navigation.
 *
 * Usage:
 *   npm run dev                      # in another terminal, or set BASE_URL
 *   node scripts/capture-screenshots.mjs
 *   BASE_URL=http://localhost:5173 node scripts/capture-screenshots.mjs
 *
 * Requires Playwright: npm install --save-dev playwright
 * and its Chromium build: npx playwright install chromium
 * Output: docs/screenshots/<view>-desktop.png and <view>-phone.png
 */
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "docs", "screenshots");
const BASE_URL = process.env.BASE_URL ?? "http://localhost:5173";

/** Views captured, matching the web app's ?view= routing contract. */
const VIEWS = ["onboarding","home","path","lesson","review","conversation","grammar","grammar-detail","dictionary","culture","leagues","placement","profile","achievements","mistakes","phrasebook","script","settings","account","pricing","notifications"];

const FORM_FACTORS = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false },
  { name: "phone", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true },
];

async function loadChromium() {
  try {
    const { chromium } = await import("playwright");
    return chromium;
  } catch {
    console.error("Playwright is not installed. Run: npm install --save-dev playwright && npx playwright install chromium");
    process.exit(1);
  }
}

async function main() {
  const chromium = await loadChromium();
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  let captured = 0;
  try {
    for (const factor of FORM_FACTORS) {
      const context = await browser.newContext({
        viewport: factor.viewport,
        deviceScaleFactor: factor.deviceScaleFactor,
        isMobile: factor.isMobile,
        colorScheme: "light",
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      // Seed a returning learner so onboarding does not cover every screen;
      // the onboarding capture itself uses a fresh profile below.
      await page.addInitScript(() => {
        if (!location.search.includes("onboarding=1")) {
          localStorage.setItem("verbalyx-progress-v1", JSON.stringify({
            xp: 1240, weeklyXp: 320, weekKey: "", streak: 6, bestStreak: 11,
            lessonsCompleted: 14, answersTotal: 168, answersCorrect: 141,
            language: "es", level: "A2", dailyGoal: 50, todayXp: 35,
            onboarded: true, displayName: "Jerathel",
          }));
        }
      });
      for (const view of VIEWS) {
        const url = view === "onboarding" ? `${BASE_URL}/?onboarding=1` : `${BASE_URL}/?view=${view}`;
        await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
        // Let entrance animations settle so captures are stable.
        await page.waitForTimeout(600);
        const file = join(OUT_DIR, `${view}-${factor.name}.png`);
        await page.screenshot({ path: file, fullPage: false });
        captured += 1;
        console.log(`captured ${view} (${factor.name}) -> docs/screenshots/${view}-${factor.name}.png`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  console.log(`done: ${captured} screenshots in docs/screenshots/`);
}

main().catch((error) => {
  console.error(`screenshot capture failed: ${error.message}`);
  console.error(`Is the web app running at ${BASE_URL}? Start it with: npm run dev`);
  process.exit(1);
});
