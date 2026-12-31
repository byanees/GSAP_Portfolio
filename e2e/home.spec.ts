// The home page: the hero's sun, the experience wheel, the reviews on their
// thread, the certificates, and the two games.

import { expect, expectHealthy, settle, test } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await settle(page);
});

test("the hero's two actions point where they say", async ({ page, health }) => {
  await expect(page.locator(".hero h1")).toHaveText("Muhammad Anees");
  await expect(page.locator(".hero .role")).toHaveText("Full Stack Engineer");
  await expect(page.locator(".hero .b1")).toHaveAttribute("href", "/portfolio");
  await expect(page.locator(".hero .b2")).toHaveAttribute("href", /\.pdf$/);
  expectHealthy(health);
});

test("the sun is a slider that the arrow keys move", async ({ page }) => {
  const sun = page.getByRole("slider", { name: "Time in Islamabad" });
  await sun.focus();
  // It shows the time in Islamabad now, which is somewhere on the arc at any hour.
  const before = Number(await sun.getAttribute("aria-valuenow"));
  const key = before > 720 ? "ArrowLeft" : "ArrowRight";
  await page.keyboard.press(key);
  await expect.poll(async () => Number(await sun.getAttribute("aria-valuenow"))).not.toBe(before);
});

// Day and night are two different photos. Both at once would show two faces.
test("the hero shows one photo at a time, at every hour", async ({ page }) => {
  const sun = page.getByRole("slider", { name: "Time in Islamabad" });
  const opacities = () =>
    page.locator(".sky .lay").evaluateAll((layers) =>
      Object.fromEntries(layers.map((l) => [l.className.split(" ").at(-1)!, getComputedStyle(l).opacity])),
    );
  const day = { day: "1", "day-cut": "1", "night-photo": "0", "night-cut": "0" };
  const night = { day: "0", "day-cut": "0", "night-photo": "1", "night-cut": "1" };

  for (const [utc, photo] of [
    ["2026-12-31T12:48:00Z", day], // 5:48 pm in Islamabad
    ["2026-12-31T13:10:00Z", night], // 6:10 pm
    ["2026-12-31T00:50:00Z", night], // 5:50 am
    ["2026-12-31T01:10:00Z", day], // 6:10 am
  ] as const) {
    await page.clock.setFixedTime(new Date(utc));
    await page.reload();
    await settle(page);
    await expect.poll(opacities).toEqual(photo);
  }

  await sun.focus();
  for (let i = 0; i < 72; i++) {
    await page.keyboard.press("ArrowRight");
    const t = Number(await sun.getAttribute("aria-valuenow"));
    expect(await opacities()).toEqual(t >= 360 && t < 1080 ? day : night);
  }
});

test("the wheel turns with the arrow keys, and only the front card's links take focus", async ({ page }) => {
  const front = page.locator(".role-card.cur h3");
  await expect(front).toHaveText("Systems Limited");
  await page.locator(".fan").focus();
  await page.keyboard.press("ArrowRight");
  await expect(front).toHaveText("Axian Group");
  await expect(page.locator(".role-card.cur .payr")).toContainText("Payroll by");
  await expect(page.locator('.role-card:not(.cur) a:not([tabindex="-1"])')).toHaveCount(0);
});

test("a review opens when its card is pressed, and closes the one before it", async ({ page }) => {
  const cards = page.locator(".hang .mini");
  await cards.nth(0).scrollIntoViewIfNeeded();
  await cards.nth(0).click();
  await expect(cards.nth(0)).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('.hang .mini[aria-expanded="true"]')).toHaveCount(1);
});

test("each company logo links to its own site", async ({ page }) => {
  for (const [name, href] of [
    ["Systems Limited", "https://www.systemsltd.com"],
    ["Axian Group", "https://www.axian-group.com"],
    ["DPL", "https://www.dplit.com"],
    ["Axontick Technologies", "https://www.axontick.com"],
    ["LantroTech", "https://www.lantrotech.com"],
    ["Bytewise", "https://www.bytewiseltd.com"],
  ]) {
    const link = page.getByRole("link", { name: `${name} website (opens in a new tab)`, includeHidden: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});

test("each Anthropic certificate links to its verification page", async ({ page }) => {
  for (const name of [/Building with the Claude API.*Verify/, /Claude Platform 101.*Verify/]) {
    await expect(page.getByRole("link", { name })).toHaveAttribute("href", /^https:\/\/academy\.claude\.com\/verify\//);
  }
  await expect(page.getByRole("link", { name: /Claude Code in Action.*Verify/ })).toHaveAttribute("href", /^https:\/\/verify\.skilljar\.com\/c\//);
});

test("each security certificate opens its own PDF", async ({ page, request }) => {
  for (const name of [/Cybersecurity Essentials V3.*PDF/, /OWASP 2021.*PDF/]) {
    const href = await page.getByRole("link", { name }).getAttribute("href");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});

test("cricket: a ball that is never hit takes the wicket", async ({ page, health }) => {
  const card = page.locator(".g-cri");
  await card.scrollIntoViewIfNeeded();
  const button = card.locator(".go");
  await button.click();
  await expect(button).toHaveText("Hit");
  await expect(card.getByRole("status")).toContainText("Bowled.", { timeout: 5000 });
  await expect(card.locator("#over li").first()).toHaveText("W");
  await expect(button).toHaveText("Bowl");
  expectHealthy(health);
});

test("FIFA: a shot is scored or saved, then the ball goes back", async ({ page, health }) => {
  const card = page.locator(".g-fif");
  await card.scrollIntoViewIfNeeded();
  await card.locator(".aim button").first().click();
  await expect(card.getByRole("status")).toContainText(/(Goal|Saved)\. [01] from 1\./);
  await expect.poll(() => card.locator("#football").evaluate((el) => (el as SVGElement).style.transform)).toBe("");
  expectHealthy(health);
});

test("the gym and hiking cards are animations, with nothing to press", async ({ page }) => {
  await expect(page.locator(".g-gym button, .g-run button")).toHaveCount(0);
});
