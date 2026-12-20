// The About portrait follows the clock in Islamabad (UTC+5): the golden-hour
// photo by day, the blue-hour one at night. The button shows the other.
//
// The clock is installed, not fixed: GSAP reads Date.now(), so a frozen clock
// would leave the entrance animation stuck part-way.

import { expect, expectHealthy, settle, test, wheel } from "./helpers";

for (const { when, utc, opacity, other, after } of [
  { when: "day", utc: "2026-01-15T07:00:00Z", opacity: "1", other: "See it by night", after: "0" },
  { when: "night", utc: "2026-01-15T17:00:00Z", opacity: "0", other: "See it by day", after: "1" },
]) {
  test(`portrait shows the ${when} photo when it is ${when} in Islamabad`, async ({ page, health }) => {
    await page.clock.install({ time: new Date(utc) });
    await page.goto("/about");
    await settle(page);

    const day = page.locator(".about-portrait__day");
    const toggle = page.locator(".about-portrait__toggle");
    await toggle.scrollIntoViewIfNeeded();
    await expect(toggle).toHaveText(other);
    await expect(day).toHaveCSS("opacity", opacity);

    // From the keyboard, so the hover swap is not involved.
    await toggle.press("Enter");
    await expect(day).toHaveCSS("opacity", after);

    expectHealthy(health);
  });
}

test("hovering the portrait shows the other photo, and leaving restores it", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-01-15T07:00:00Z") });
  await page.goto("/about");
  await settle(page);

  const day = page.locator(".about-portrait__day");
  const card = page.locator(".about-portrait");
  await card.scrollIntoViewIfNeeded();
  await expect(day).toHaveCSS("opacity", "1");
  // The entrance animation clips the card, and a clipped area takes no hover.
  await expect(card).toHaveCSS("clip-path", "none");
  const box = (await card.boundingBox())!;
  await page.mouse.move(box.x + 200, box.y + 100, { steps: 4 });
  await expect(day).toHaveCSS("opacity", "0");
  await page.mouse.move(2, 2, { steps: 4 });
  await expect(day).toHaveCSS("opacity", "1");
});

test("scrolling the portrait under a still cursor keeps the right photo", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-01-15T07:00:00Z") });
  await page.goto("/about");
  await settle(page);

  const card = page.locator(".about-portrait");
  await page.mouse.move(400, 450);
  const top = await card.evaluate((el) => Math.round(el.getBoundingClientRect().top + window.scrollY));
  await wheel(page, top - 250);
  expect(await card.evaluate((el) => el.matches(":hover"))).toBe(true);
  await expect(page.locator(".about-portrait__toggle")).toHaveText("See it by night");
  await expect(page.locator(".about-portrait__day")).toHaveCSS("opacity", "1");
});

test.describe("for a visitor in New York", () => {
  test.use({ timezoneId: "America/New_York" });

  test("the portrait caption gives the time difference", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-01-15T07:00:00Z") });
    await page.goto("/about");
    await settle(page);
    await expect(page.locator(".about-portrait__caption")).toContainText("12:00 pm in Islamabad");
    await expect(page.locator(".about-portrait__caption")).toContainText("10 hours ahead of you");
  });
});

test("each Anthropic certificate links to its verification page", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("link", { name: /Claude Platform 101.*Verify/ })).toHaveAttribute("href", /^https:\/\/academy\.claude\.com\/verify\//);
  await expect(page.getByRole("link", { name: /Claude Code in Action.*Verify/ })).toHaveAttribute("href", /^https:\/\/verify\.skilljar\.com\/c\//);
});

test("each security certificate opens its own PDF", async ({ page, request }) => {
  await page.goto("/about");
  for (const name of [/Cybersecurity Essentials V3.*PDF/, /OWASP 2021.*PDF/]) {
    const href = await page.getByRole("link", { name }).getAttribute("href");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});

test("opening a question closes the one that was open", async ({ page }) => {
  await page.goto("/about");
  await settle(page);
  const items = page.locator(".faq-chat__item");
  await expect(items.nth(0)).toHaveAttribute("open", "");
  await items.nth(2).locator("summary").click();
  await expect(items.nth(2).locator(".faq-chat__reply")).toBeVisible();
  await expect(items.nth(0)).not.toHaveAttribute("open", "");
});
