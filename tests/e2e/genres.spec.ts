import { expect, test, type Page } from "@playwright/test";
import { cont } from "./helpers";

/** Idea step: type an idea, pick the genre (and a novel's sub-genre), then through the interview to the Outline step. */
async function outlineFor(page: Page, idea: string, genre: RegExp, subgenre?: string) {
  await page.goto("/create");
  await page.locator("#idea").fill(idea);
  await page.getByRole("radio", { name: genre }).click();
  if (subgenre) await page.getByRole("radio", { name: subgenre, exact: true }).click();
  await cont(page); // idea
  await cont(page); // details
  await cont(page); // your touch (optional)
  await cont(page); // title (first suggestion pre-selected)
  await expect(page.getByRole("heading", { level: 1, name: "Check your chapters" })).toBeVisible();
}

const IDEA = "Keeping bees on a city rooftop";

for (const [genre, first, later] of [
  [/^Practical guide/, "1. Why start small", "Mistakes almost everyone makes"],
  [/^Reference/, "1. The essentials: key terms", "Troubleshooting"],
  [/^Novel/, "1. An ordinary life", "The first night"],
  [/^Children's story/, "1. A wish at the window", "The tricky part"],
  [/^Memoir/, "1. Where it begins", "The people who shaped it"],
] as const) {
  test(`genre ${genre.source.slice(1)} gets its own chapters`, async ({ page }) => {
    await outlineFor(page, IDEA, genre);
    await expect(page.getByText(first)).toBeVisible();
    await expect(page.getByText(later).first()).toBeVisible();
  });
}

test("a novel's sub-genre changes its opening chapter, and the genre picked first is never overridden", async ({ page }) => {
  await page.goto("/create");
  // Picked before typing: the idea, which reads as a guide, doesn't change it.
  await page.getByRole("radio", { name: /^Novel/ }).click();
  await page.locator("#idea").fill("How to start running after 40");
  await expect(page.getByRole("radio", { name: /^Novel/ })).toHaveAttribute("aria-checked", "true");
  await page.getByRole("radio", { name: "Fantasy", exact: true }).click();
  await cont(page);
  await expect(page.getByRole("heading", { name: "Tell me about your story" })).toBeVisible();
  await cont(page);
  await cont(page);
  await expect(page.getByRole("radio", { name: /The Door Beneath Alder Street/ })).toBeVisible();
  await cont(page);
  await expect(page.getByText("1. The map in the drawer")).toBeVisible();
});

test("typing an idea pre-selects the genre it reads as", async ({ page }) => {
  await page.goto("/create");
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await page.locator("#idea").fill("A memoir about growing up on a farm");
  await expect(page.getByRole("radio", { name: /^Memoir/ })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("Picked from your idea")).toBeVisible();
  await page.getByRole("button", { name: "A bedtime story for my kid" }).click();
  await expect(page.getByRole("radio", { name: /^Children's story/ })).toHaveAttribute("aria-checked", "true");
});
