import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { cont } from "./helpers";

/** Downloads the PDF and returns its raw bytes plus any react-pdf layout warnings logged while building it. */
async function downloadPdf(page: Page, click: () => Promise<void>) {
  const warnings: string[] = [];
  page.on("console", (m) => /can't wrap|bigger than available/i.test(m.text()) && warnings.push(m.text()));
  const download = page.waitForEvent("download", { timeout: 90_000 });
  await click();
  const raw = readFileSync(await (await download).path(), "latin1");
  return { raw, warnings };
}

const sizes = (raw: string) =>
  [...raw.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g)].map(
    ([, w, h]) => `${Math.round(Number(w))}x${Math.round(Number(h))}`,
  );

test("an illustrated example prints as A5 with the brand fonts and no layout overflow", async ({ page }) => {
  await page.goto("/b#example=dinner");
  const { raw, warnings } = await downloadPdf(page, () => page.getByRole("button", { name: /PDF/ }).first().click());
  expect(new Set(sizes(raw))).toEqual(new Set(["420x595"])); // every page A5 — a broken cover used to be 0 pt tall
  expect(raw).toContain("Newsreader");
  expect(raw).toContain("PlusJakartaSans");
  expect(warnings).toEqual([]);
});

test("a long story from the author flows across pages instead of being cut off", async ({ page }) => {
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await cont(page);
  await cont(page);
  await page.locator("#touch").fill("Every Sunday my grandma made a huge pot of lentil soup. ".repeat(34));
  await cont(page);
  await cont(page);
  await page.getByRole("button", { name: "Write my book" }).click();
  await page.getByRole("button", { name: "Use this cover" }).click();
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: /Skip wait/ }).click();
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: "Finish book" }).click();
  const { warnings } = await downloadPdf(page, () => page.getByRole("button", { name: "Download PDF" }).click());
  expect(warnings).toEqual([]);
});
