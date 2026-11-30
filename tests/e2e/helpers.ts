import { expect, type Page } from "@playwright/test";

export const cont = (page: Page) => page.getByRole("button", { name: "Continue", exact: true }).click();

export async function demo(page: Page, control: RegExp | string, kind: "switch" | "button" = "switch") {
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole(kind, { name: control }).click();
  await page.getByRole("button", { name: "Demo" }).click();
}

/** Example chip → through the interview → cover → Book screen. */
export async function toBook(page: Page, chip = "Quick family dinners") {
  await page.goto("/create");
  await page.getByRole("button", { name: chip }).click();
  await cont(page); // idea
  await cont(page); // details
  await cont(page); // your touch (optional)
  await cont(page); // title (first suggestion pre-selected)
  await page.getByRole("button", { name: "Write my book" }).click();
  await expect(page.getByRole("heading", { name: "Choose your cover" })).toBeVisible();
  await page.getByRole("button", { name: "Use this cover" }).click();
  await expect(page.getByRole("complementary", { name: /Chapter \d editor/ })).toBeVisible();
}
