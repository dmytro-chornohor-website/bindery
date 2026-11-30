import { expect, test, type Page } from "@playwright/test";
import { toBook } from "./helpers";

const WIDTHS = [375, 768, 1024, 1280];

async function noSidewaysScroll(page: Page, where: string) {
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, `${where}: page scrolls sideways by ${overflow}px`).toBeLessThanOrEqual(0);
}

for (const width of WIDTHS) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await noSidewaysScroll(page, "welcome");
    await toBook(page);
    await noSidewaysScroll(page, "book");
    await page.goto("/b#example=dinner");
    await noSidewaysScroll(page, "reader");
  });
}

test("phone: the chapter editor opens as a bottom sheet", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await toBook(page);
  const handle = page.getByRole("button", { name: /Chapter 1 editor/ });
  await expect(handle).toHaveAttribute("aria-expanded", "false");
  await handle.click();
  await expect(handle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("button", { name: "Shorter" })).toBeInViewport();
});
