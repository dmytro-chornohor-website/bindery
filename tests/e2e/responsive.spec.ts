import { expect, test, type Page } from "@playwright/test";
import { animationsDone, toBook } from "./helpers";

const WIDTHS = [375, 768, 1024, 1280];

async function noSidewaysScroll(page: Page, where: string) {
  // Things that slide in from the side may stick out while they move; measure the page at rest.
  await animationsDone(page);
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
    await page.goto("/system");
    await noSidewaysScroll(page, "design system");
  });
}

const rootSize = (page: Page) => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

test("large screens: the interface grows with the screen", async ({ page }, info) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect.poll(() => rootSize(page)).toBe(16);

  // A 3440×1440 ultrawide monitor: grows by height (1.375× cap), not by its extra width.
  await page.setViewportSize({ width: 3440, height: 1300 });
  // Polled: on a slow CI machine the restyle after a resize can land a moment later.
  await expect.poll(() => rootSize(page)).toBe(22);
  await noSidewaysScroll(page, "welcome");
  await toBook(page);
  await noSidewaysScroll(page, "book");
  await page.screenshot({ path: info.outputPath("book-3440.jpg"), quality: 50, type: "jpeg" });
});

test("phone: the chapter editor opens as a bottom sheet", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await toBook(page);
  const handle = page.getByRole("button", { name: /Chapter 1 editor/ });
  await expect(handle).toHaveAttribute("aria-expanded", "false");
  await handle.click();
  await expect(handle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("button", { name: "Shorter" })).toBeInViewport();
});

test("phone: every interview step fits the width (Your touch used to scroll sideways)", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await noSidewaysScroll(page, "idea");
  for (const step of ["details", "touch", "title", "outline"]) {
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await noSidewaysScroll(page, step);
  }
});
