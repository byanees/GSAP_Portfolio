// The header on a phone: the pill names the page, and the menu holds the links.

import { expect, expectHealthy, scrollLock, settle, test } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await settle(page);
});

test("the menu locks scroll, and a link navigates and closes it", async ({ page, health }) => {
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await expect.poll(() => scrollLock(page)).toBe("hidden");

  await menu.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(menu).toBeHidden();
  await expect.poll(() => scrollLock(page)).toBe("");
  expectHealthy(health);
});

test("the menu's search row opens search in its place", async ({ page }) => {
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("button", { name: /Search the site/ }).click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
  await expect(page.getByRole("combobox", { name: "Search the site" })).toBeFocused();
  await page.getByRole("button", { name: "Close search" }).click();
  await expect(page.getByRole("dialog", { name: "Search the site" })).toBeHidden();
});

for (const path of ["/", "/portfolio", "/blog", "/contact"]) {
  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    await settle(page);
    const { content, screen } = await page.evaluate(() => ({
      content: document.documentElement.scrollWidth,
      screen: document.documentElement.clientWidth,
    }));
    expect(content).toBeLessThanOrEqual(screen);
  });
}
