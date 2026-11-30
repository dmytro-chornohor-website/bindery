import { expect, test } from "@playwright/test";

test("example book opens in the reader", async ({ page }) => {
  await page.goto("/b#example=lighthouse");
  await expect(page.getByRole("heading", { level: 1, name: "The Last Lighthouse" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Contents" })).toBeVisible();
  // nothing overflows sideways on a phone
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("a broken link shows a friendly page", async ({ page }) => {
  await page.goto("/b#broken-link");
  await expect(page.getByRole("heading", { name: "This book isn't available" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Make your own book" })).toBeVisible();
});
