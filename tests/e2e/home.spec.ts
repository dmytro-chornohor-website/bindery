import { expect, test } from "@playwright/test";

test("a cover in the strip opens its example book", async ({ page }) => {
  // The strip glides on its own; Playwright only clicks elements that hold still.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/); // hydrated: a click before that can be lost on slow CI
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
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  // Lenis attaches after hydration; on a slow CI machine a wheel sent before that scrolls natively, in one jump.
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.mouse.move(700, 400);
  await page.mouse.wheel(0, 600);
  // Record position and time on every frame. A smooth scroll keeps moving for most of a second;
  // a native wheel scroll is done in about 0.2 s. Measuring time, not frames, holds on slow machines too.
  const samples = await page.evaluate(
    () =>
      new Promise<{ t: number; y: number }[]>((resolve) => {
        const out: { t: number; y: number }[] = [];
        const start = performance.now();
        const tick = () => {
          out.push({ t: performance.now() - start, y: window.scrollY });
          if (performance.now() - start < 1500) requestAnimationFrame(tick);
          else resolve(out);
        };
        requestAnimationFrame(tick);
      }),
  );
  const moving = samples.filter((s, i) => i > 0 && s.y !== samples[i - 1]?.y);
  const firstMove = moving.at(0);
  const lastMove = moving.at(-1);
  expect(firstMove && lastMove ? lastMove.t - firstMove.t : 0).toBeGreaterThan(400);
  expect(samples.at(-1)?.y).toBeGreaterThan(300);
});

test("an open dialog stops the page from scrolling behind it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 }); // short window, so the page behind can scroll
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Paste my own" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeGreaterThan(100);
  // Let the smooth scroll that brought the button into view come to rest first.
  await expect
    .poll(async () => {
      const a = await page.evaluate(() => window.scrollY);
      await page.waitForTimeout(150);
      return (await page.evaluate(() => window.scrollY)) - a;
    })
    .toBe(0);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(40, 400);
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test("the big home sections fill at least one screen; the cover row fits in one", async ({ page }) => {
  for (const [width, height] of [
    [1440, 860],
    [3440, 1300],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const heights = await page.evaluate(() =>
      Object.fromEntries(["covers", "editing", "people"].map((id) => [id, document.getElementById(id)?.offsetHeight ?? 0])),
    );
    for (const [id, h] of Object.entries(heights)) expect(h, `${id} at ${width}×${height}`).toBeGreaterThanOrEqual(height);
    expect(heights.covers, `covers at ${width}×${height}`).toBeLessThanOrEqual(height + 1);
  }
});

test.describe("an unfinished book on the home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/create");
    await page.getByRole("button", { name: "Quick family dinners" }).click();
    await page.goto("/");
  });

  test("clicking the card continues the book", async ({ page }) => {
    await page.getByRole("button", { name: /^Continue “/ }).click();
    await expect(page).toHaveURL(/\/create$/);
  });

  test("the cross deletes it, after a confirmation", async ({ page }) => {
    await page.getByRole("button", { name: /^Delete “/ }).click();
    await page.getByRole("button", { name: "Keep it" }).click();
    await expect(page.getByRole("button", { name: /^Continue “/ })).toBeVisible();

    await page.getByRole("button", { name: /^Delete “/ }).click();
    await expect(page.getByRole("dialog")).toContainText("can’t be undone");
    await page.getByRole("button", { name: "Delete book" }).click();
    await expect(page.getByRole("button", { name: "Start your book" })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("button", { name: "Start your book" })).toBeVisible();
  });
});

test("buttons show the hand cursor", async ({ page }) => {
  await page.goto("/");
  const cursor = await page.getByRole("button", { name: "Start your book" }).evaluate((el) => getComputedStyle(el).cursor);
  expect(cursor).toBe("pointer");
});
