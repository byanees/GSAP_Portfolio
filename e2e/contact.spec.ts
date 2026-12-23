// The contact form. The server is stood in for, so no test sends a message.

import { expect, settle, test } from "./helpers";

test("missing and wrong answers are pointed out, and nothing is sent", async ({ page }) => {
  let sent = 0;
  await page.route("**/api/contact", (route) => {
    sent++;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/contact");
  await settle(page);

  await page.locator('[name="email"]').fill("someone@");
  await page.getByRole("button", { name: "Send message" }).click();
  for (const name of ["name", "email", "message"]) {
    await expect(page.locator(`[name="${name}"]`)).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator(`#letter-${name}-hint`)).toBeVisible();
  }
  await expect(page.locator('[name="name"]')).toBeFocused();
  expect(sent).toBe(0);
});

test("a complete letter is sent once, with its topics", async ({ page }) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route("**/api/contact", (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/contact");
  await settle(page);

  await page.locator('[name="name"]').fill("Test Visitor");
  await page.locator('[name="email"]').fill("visitor@example.com");
  await page.locator('[name="message"]').fill("A message written by the test suite.");
  await page.getByRole("button", { name: "Backend & APIs" }).click();
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.locator(".letter").getByRole("status")).toContainText("Message sent.");
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ name: "Test Visitor", email: "visitor@example.com", topics: ["Backend & APIs"], website: "" });
});

test("a server error keeps what was written", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ status: 500, json: { ok: false } }));
  await page.goto("/contact");
  await settle(page);

  const message = page.locator('[name="message"]');
  await page.locator('[name="name"]').fill("Test Visitor");
  await page.locator('[name="email"]').fill("visitor@example.com");
  await message.fill("A message written by the test suite.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator(".letter").getByRole("status")).toContainText("That didn't send.");
  await expect(message).toHaveValue("A message written by the test suite.");
});
