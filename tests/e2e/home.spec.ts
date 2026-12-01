import { expect, test } from "@playwright/test";

test("a cover in the strip opens its example book", async ({ page }) => {
  // The strip glides on its own; Playwright only clicks elements that hold still.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("link", { name: /open the example book/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/b#example=(dinner|freelance|lighthouse|kite)$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("with reduced motion every scene shows its finished state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause" })).toHaveCount(0);
  for (const text of ["No account needed", "Family cooks"]) {
    const el = page.getByText(text, { exact: true }).first();
    await el.scrollIntoViewIfNeeded();
    // Effective opacity: the element and every wrapper up to its section.
    const opacity = () =>
      el.evaluate((n) => {
        let o = 1;
        for (let x: Element | null = n; x && x.tagName !== "SECTION"; x = x.parentElement)
          o *= Number(getComputedStyle(x).opacity);
        return o;
      });
    await expect.poll(opacity).toBe(1);
  }
});

test("the wheel scrolls smoothly, with inertia", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(700, 400);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(60);
  const early = await page.evaluate(() => window.scrollY);
  await page.waitForTimeout(900);
  const settled = await page.evaluate(() => window.scrollY);
  expect(early).toBeLessThan(settled * 0.8);
  expect(settled).toBeGreaterThan(400);
});

test("an open dialog stops the page from scrolling behind it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 }); // short window, so the page behind can scroll
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Paste my own" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeGreaterThan(100);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(40, 400);
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test("every home section fills at least one screen; the cover row fits in one", async ({ page }) => {
  for (const [width, height] of [
    [1440, 860],
    [3440, 1300],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const heights = await page.evaluate(() =>
      Object.fromEntries(
        ["features", "covers", "editing", "people"].map((id) => [id, document.getElementById(id)!.offsetHeight]),
      ),
    );
    for (const [id, h] of Object.entries(heights)) expect(h, `${id} at ${width}×${height}`).toBeGreaterThanOrEqual(height);
    expect(heights.covers, `covers at ${width}×${height}`).toBeLessThanOrEqual(height + 1);
  }
});
