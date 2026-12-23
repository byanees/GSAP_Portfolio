import { readFileSync } from "node:fs";
import { test as base, expect, type Page } from "@playwright/test";

export const SITE_URL = "https://byanees.com";

/** Every route in the built sitemap, as a path. New posts and case studies are
 *  covered as soon as they are published, with no list to keep up to date. */
export function sitemapPaths(): string[] {
  const xml = readFileSync("dist/sitemap.xml", "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

type Health = { problems: string[] };

/**
 * `health` records console errors and warnings, uncaught exceptions, and
 * failed same-origin requests while a test runs. Call `expectHealthy()` to
 * assert there were none.
 */
export const test = base.extend<{ health: Health }>({
  // Playwright calls the second argument `use`; it is renamed so the React
  // hooks lint rule doesn't mistake it for a hook.
  health: async ({ page, baseURL }, provide) => {
    const problems: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" || msg.type() === "warning") problems.push(`console.${msg.type()}: ${msg.text()}`);
    });
    page.on("pageerror", (err) => problems.push(`uncaught: ${err.message}`));
    page.on("requestfailed", (req) => {
      if (req.url().startsWith(baseURL!)) problems.push(`request failed: ${req.url()} (${req.failure()?.errorText})`);
    });
    page.on("response", (res) => {
      if (res.url().startsWith(baseURL!) && res.status() >= 400 && res.request().resourceType() !== "document")
        problems.push(`HTTP ${res.status()}: ${res.url()}`);
    });
    await provide({ problems });
  },
});

export { expect };

export function expectHealthy(health: Health) {
  expect(health.problems, "console errors, exceptions, or failed requests").toEqual([]);
}

/** Resolves once hydration has run and GSAP-driven effects have had a moment. */
export async function settle(page: Page) {
  await page.waitForLoadState("load");
  await page.waitForFunction(() => !document.getElementById("site-loader") || document.getElementById("site-loader")!.classList.contains("is-leaving"), null, { timeout: 10_000 }).catch(() => {});
  // React attaches after first paint, seconds later on a busy machine, and a
  // click before that does nothing. The menu button carries its props once live.
  await page.waitForFunction(() => {
    const menu = document.querySelector(".burger");
    return !menu || Object.keys(menu).some((key) => key.startsWith("__reactProps"));
  });
  await page.waitForTimeout(600);
}

/** Scrolling is locked behind an open panel, and only then. */
export const scrollLock = (page: Page) => page.evaluate(() => document.documentElement.style.overflow);
