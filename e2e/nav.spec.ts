// The pill at the top of every page, on desktop: its links, the menu and the
// search it opens into. Phones: nav.mobile.spec.ts.

import { expect, expectHealthy, scrollLock, settle, test } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/portfolio");
  await settle(page);
});

test("the pill marks the current page, and its links navigate", async ({ page, health }) => {
  const links = page.getByRole("navigation", { name: "Main" });
  await expect(links.locator('[aria-current="page"]')).toHaveText("Portfolio");
  await links.getByRole("link", { name: "Blog" }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(links.locator('[aria-current="page"]')).toHaveText("Blog");
  expectHealthy(health);
});

test.describe("menu", () => {
  test("it lists what is inside the page being pointed at", async ({ page }) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("list", { name: "In Portfolio" })).toBeVisible();
    await menu.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Blog" }).hover();
    await expect(menu.getByRole("list", { name: "In Blog" })).toBeVisible();
  });

  test("Escape closes it, frees the scroll, and hands focus back", async ({ page }) => {
    const button = page.getByRole("button", { name: "Menu", exact: true });
    await button.click();
    await expect.poll(() => scrollLock(page)).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
    await expect.poll(() => scrollLock(page)).toBe("");
    await expect(button).toBeFocused();
  });

  test("a section link goes to that section of the home page", async ({ page }) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Home" }).hover();
    await menu.getByRole("link", { name: "Certificates" }).click();
    await expect(page).toHaveURL(/\/#certificates$/);
    await expect(menu).toBeHidden();
    await expect(page.locator("#certificates h2")).toBeInViewport();
  });
});

test.describe("search", () => {
  test("Ctrl+K finds a post and Enter opens it", async ({ page, health }) => {
    await page.keyboard.press("Control+k");
    const input = page.getByRole("combobox", { name: "Search the site" });
    await expect(input).toBeFocused();
    await input.fill("idem");
    await expect(page.getByRole("option").first()).toContainText(/idempotency/i);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/blog\/request-to-pay-idempotency$/);
    await expect(page.getByRole("dialog", { name: "Search the site" })).toBeHidden();
    expectHealthy(health);
  });

  test('"/" opens it; Escape closes it and releases the scroll lock', async ({ page }) => {
    await page.keyboard.press("/");
    await expect(page.getByRole("dialog", { name: "Search the site" })).toBeVisible();
    await expect.poll(() => scrollLock(page)).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Search the site" })).toBeHidden();
    await expect.poll(() => scrollLock(page)).toBe("");
  });

  test("a skill filters the list, and nonsense says there is no match", async ({ page }) => {
    // Closed, it renders nothing: every page is prerendered.
    await expect(page.locator(".sr-o")).toHaveCount(0);
    await page.getByRole("button", { name: "Search the site" }).click();
    const all = await page.getByRole("option").count();
    await page.getByRole("button", { name: "Redis", exact: true }).click();
    expect(await page.getByRole("option").count()).toBeLessThan(all);
    await page.getByRole("combobox", { name: "Search the site" }).fill("zzzzqqq");
    await expect(page.locator(".sr-no")).toBeVisible();
  });
});
