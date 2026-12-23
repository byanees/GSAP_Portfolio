// Phones: the hero fits the screen that is left, and the contact button keeps
// off everything that can be pressed.

import { expect, settle, test } from "./helpers";

const box = async (l: import("@playwright/test").Locator) => (await l.boundingBox())!;

for (const [width, height] of [
  [360, 512],
  [360, 664],
  [390, 740],
  [430, 800],
]) {
  test(`the hero fits ${width} by ${height}, and the sun keeps off the words`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await settle(page);

    const cv = await box(page.locator(".hero .b2"));
    expect(cv.y + cv.height).toBeLessThanOrEqual(height);

    const words = await box(page.locator(".hero .time"));
    const sun = page.locator(".sun");
    await sun.focus();
    // Three presses an hour, so a full day.
    for (let i = 0; i < 72; i++) {
      await page.keyboard.press("ArrowRight");
      expect((await box(sun)).y).toBeGreaterThanOrEqual(words.y + words.height);
    }
  });
}

test("the name is gone before it reaches the nav", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 664 });
  await page.goto("/");
  await settle(page);
  const first = page.locator(".name span").first();
  await expect(first).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo(0, 40));
  await expect(first).toHaveCSS("opacity", "0");
});

test("the contact button waits at the top, then leads to the contact page", async ({ page }) => {
  await page.goto("/portfolio/request-to-pay");
  await settle(page);
  const dock = page.locator(".dock");
  await expect(dock).toHaveCSS("opacity", "0");

  const text = page.getByRole("heading", { name: "The problem" });
  await text.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(dock).toHaveCSS("opacity", "1");
  await dock.click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator(".dock")).toHaveCount(0);
});

test("the contact button leaves for the footer", async ({ page }) => {
  await page.goto("/blog");
  await settle(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  await expect(page.locator(".dock")).toHaveCSS("opacity", "0");
});
