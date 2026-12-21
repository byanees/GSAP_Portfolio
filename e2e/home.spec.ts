// The home page's hero actions.

import { expect, expectHealthy, settle, test } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await settle(page);
});

test("the three hero actions share one height and point where they say", async ({ page, health }) => {
  const buttons = page.locator(".hero-actions .hero-btn");
  await expect(buttons).toHaveCount(3);
  const heights = await buttons.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(new Set(heights).size, `heights ${heights}`).toBe(1);

  await expect(page.locator(".hero-btn--primary")).toHaveAttribute("href", "/portfolio");
  await expect(page.locator(".hero-btn--secondary")).toHaveAttribute("download", "");
  await expect(page.locator(".hero-btn--secondary")).toHaveAttribute("href", /\.pdf$/);
  expectHealthy(health);
});
