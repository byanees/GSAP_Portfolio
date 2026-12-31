// Renders scripts/og-card/og-card.html to the site's share cards:
//
//   public/assets/imgs/og/og-card-<version>.png            the fallback, for every other page
//   public/assets/imgs/og/blog/<slug>-<version>.png        one per post
//   public/assets/imgs/og/portfolio/<slug>-<version>.png   one per case study, with
//                                                          the ones told inside a note
//
//   node scripts/og-card/render.mjs
//
// <version> is OG_VERSION in src/seo/siteConfig.ts, which says when to raise it.
// Run this after adding or retitling a post or case study; the prerender fails
// the build when a page points at a card that does not exist.
//
// Uses Playwright's Chromium (`npx playwright install chromium`). Set
// CHROME_PATH to use another Chromium binary instead.
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { cardHtml, loadCards, root, template } from "./cards.mjs";

const cards = await loadCards();

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--allow-file-access-from-files"],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// Opened once from disk, so the template's relative paths resolve for every card.
await page.goto(pathToFileURL(template).href);

for (const card of cards) {
  await page.setContent(await cardHtml(card), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(root, "public", card.file);
  await mkdir(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: "png" });
  console.log(`wrote ${path.relative(root, out)}`);
}

await browser.close();
