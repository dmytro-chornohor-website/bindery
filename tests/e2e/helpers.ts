import { expect, type Page } from "@playwright/test";

export const cont = (page: Page) => page.getByRole("button", { name: "Continue", exact: true }).click();

export async function demo(page: Page, control: RegExp | string, kind: "switch" | "button" = "switch") {
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole(kind, { name: control }).click();
  await page.getByRole("button", { name: "Demo" }).click();
}

/** Example chip → through the interview → the Outline step. */
export async function toOutline(page: Page, chip = "Quick family dinners") {
  await page.goto("/create");
  await page.getByRole("button", { name: chip }).click();
  await cont(page); // idea
  await cont(page); // details
  await cont(page); // your touch (optional)
  await cont(page); // title (first suggestion pre-selected)
  await expect(page.getByRole("heading", { level: 1, name: "Check your chapters" })).toBeVisible();
}

/** Example chip → through the interview → cover → Book screen. */
export async function toBook(page: Page, chip = "Quick family dinners") {
  await toOutline(page, chip);
  await page.getByRole("button", { name: "Write my book" }).click();
  await expect(page.getByRole("heading", { name: "Choose your cover" })).toBeVisible();
  await page.getByRole("button", { name: "Use this cover" }).click();
  await expect(page.getByRole("complementary", { name: /Chapter \d editor/ })).toBeVisible();
}

/** Book screen → demo "Skip wait" writes every chapter → Finish book → the Done screen. */
export async function toDone(page: Page) {
  await toBook(page);
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: "Finish book" }).click();
  await expect(page.getByText("Your book is ready")).toBeVisible();
}

/**
 * Resolves once every finite animation on the page has finished — CSS transitions and animations, and
 * Motion's (it runs them as Web Animations). Endless ones, like a loading shimmer, are ignored.
 */
export async function animationsDone(page: Page) {
  // On a slow machine nothing is animating yet before React hydrates: elements still sit at their
  // server-rendered start (often faded), so wait for hydration and two frames before trusting "no animations".
  await page.waitForFunction(() => Object.keys(document.body).some((k) => k.startsWith("__reactFiber")));
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getComputedTiming().iterations === Infinity),
  );
}

/** Resolves once the page stops scrolling: the same scroll position for 10 frames in a row. */
export async function scrollAtRest(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let last = window.scrollY;
        let still = 0;
        const tick = () => {
          still = window.scrollY === last ? still + 1 : 0;
          last = window.scrollY;
          if (still >= 10) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

/**
 * The scroll position on every frame for `ms` milliseconds, with the time of each sample. Only for tests
 * where movement over a stretch of time is the thing measured (inertia, or a page that must not move).
 */
export function scrollSamples(page: Page, ms: number) {
  return page.evaluate(
    (ms) =>
      new Promise<{ t: number; y: number }[]>((resolve) => {
        const out: { t: number; y: number }[] = [];
        const start = performance.now();
        const tick = () => {
          out.push({ t: performance.now() - start, y: window.scrollY });
          if (performance.now() - start < ms) requestAnimationFrame(tick);
          else resolve(out);
        };
        requestAnimationFrame(tick);
      }),
    ms,
  );
}
