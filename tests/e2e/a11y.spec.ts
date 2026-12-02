import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { animationsDone, toBook, toDone, toOutline } from "./helpers";

async function noSeriousIssues(page: Page) {
  await animationsDone(page); // entrance fades over: colours are final
  // The home cover wall is pure decoration (aria-hidden), which WCAG 1.4.3 exempts from contrast.
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .exclude("[data-decorative]")
    .analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(serious.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
}

test("welcome", async ({ page }) => {
  // Scroll scenes start mid-flight (faded, off to the side); check them in their finished state.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await noSeriousIssues(page);
});

test("idea step", async ({ page }) => {
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await noSeriousIssues(page);
});

test("outline step", async ({ page }) => {
  await toOutline(page);
  await noSeriousIssues(page);
});

test("cover step", async ({ page }) => {
  await toOutline(page);
  await page.getByRole("button", { name: "Write my book" }).click();
  await expect(page.getByRole("heading", { name: "Choose your cover" })).toBeVisible();
  await noSeriousIssues(page);
});

test("book screen", async ({ page }) => {
  await toBook(page);
  await noSeriousIssues(page);
});

test("done screen", async ({ page }) => {
  await toDone(page);
  await noSeriousIssues(page);
});

test("reader", async ({ page }) => {
  await page.goto("/b#example=dinner");
  await noSeriousIssues(page);
});

test("design system", async ({ page }) => {
  await page.goto("/system");
  await expect(page.getByRole("heading", { level: 1, name: "Design system" })).toBeVisible();
  await noSeriousIssues(page);
  // Every chapter style renders without issues too.
  for (const style of ["Classic", "Plain"]) {
    await page.getByRole("radio", { name: style }).click();
    await noSeriousIssues(page);
  }
});
