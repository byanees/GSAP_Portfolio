// The portfolio, the case studies and the notes: the working models, the
// diagram that steps through itself, and which footer each page carries.

import { expect, expectHealthy, settle, test } from "./helpers";

test("the portfolio shows six case studies, one to a row", async ({ page, health }) => {
  await page.goto("/portfolio");
  await settle(page);
  const reads = page.getByRole("link", { name: /Read the case study/ });
  await expect(reads).toHaveCount(6);
  const tops = await reads.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(6);
  expectHealthy(health);
});

test("the case study diagram lights the step that is pressed", async ({ page, health }) => {
  await page.goto("/portfolio/request-to-pay");
  await settle(page);
  const steps = page.locator(".t-steps button");
  await steps.nth(2).scrollIntoViewIfNeeded();
  await steps.nth(2).click();
  await expect(steps.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.t-steps button[aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator(".dg .lit").first()).toBeAttached();
  expectHealthy(health);
});

test("the truck footer is on the home page, and the reading pages have the small one", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer.truck")).toHaveCount(1);
  for (const path of ["/portfolio", "/portfolio/request-to-pay", "/blog", "/blog/request-to-pay-idempotency"]) {
    await page.goto(path);
    await expect(page.locator("footer.mf"), path).toHaveCount(1);
    await expect(page.locator("footer.truck"), path).toHaveCount(0);
  }
});
