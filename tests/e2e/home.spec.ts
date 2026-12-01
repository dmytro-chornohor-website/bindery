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
