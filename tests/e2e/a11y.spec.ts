import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { toBook } from "./helpers";

async function noSeriousIssues(page: Page) {
  await page.waitForTimeout(800); // let entrance animations finish so colours are final
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(serious.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
}

test("welcome", async ({ page }) => {
  await page.goto("/");
  await noSeriousIssues(page);
});

test("idea step", async ({ page }) => {
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await noSeriousIssues(page);
});

test("book screen", async ({ page }) => {
  await toBook(page);
  await noSeriousIssues(page);
});

test("reader", async ({ page }) => {
  await page.goto("/b#example=dinner");
  await noSeriousIssues(page);
});
