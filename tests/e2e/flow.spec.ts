import { expect, test } from "@playwright/test";
import { required } from "../required";
import { cont, demo, toBook } from "./helpers";

test("happy path: idea → book → PDF and share link", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your book" }).click();
  await expect(page).toHaveURL(/\/create$/);

  await expect(page.getByRole("button", { name: "Continue", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await expect(page.getByRole("radio", { name: /^Practical guide/ })).toHaveAttribute("aria-checked", "true");
  await cont(page);

  await expect(page.getByRole("heading", { name: "Who is this book for?" })).toBeVisible();
  await page.getByRole("radio", { name: /Calm & minimal/ }).click();
  await cont(page);

  await page.locator("#touch").fill("Every Sunday my grandma made a huge pot of lentil soup.");
  await cont(page);

  await expect(page.getByRole("radio", { name: /Dinner in Twenty/ })).toHaveAttribute("aria-checked", "true");
  await page.getByLabel("Your name").fill("Maya Ortiz");
  await cont(page);

  await expect(page.getByText("1. Why twenty minutes is enough")).toBeVisible();
  await page.getByRole("button", { name: "Write my book" }).click();
  await page.getByRole("button", { name: "Use this cover" }).click();

  // Finish is blocked until every chapter is written (aria-disabled, so Playwright needs force to click it)
  await page.getByRole("button", { name: "Finish book" }).click({ force: true });
  await expect(page.getByText(/Available when all \d chapters are ready/)).toBeVisible();

  // The user's story is in the book, word for word
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: /^Chapter 2:/ }).click();
  await expect(page.getByText("Every Sunday my grandma made a huge pot of lentil soup.")).toBeVisible();

  await page.getByRole("button", { name: "Finish book" }).click();
  await expect(page.getByText("Your book is ready")).toBeVisible();

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download PDF" }).click();
  expect((await download).suggestedFilename()).toBe("dinner-in-twenty.pdf");

  const link = required(await page.locator("#share-link").textContent(), "the share link");
  const reader = await context.newPage();
  await reader.goto(link);
  await expect(reader.getByRole("heading", { level: 1, name: "Dinner in Twenty" })).toBeVisible();
  await expect(reader.getByText("MAYA ORTIZ", { exact: false }).first()).toBeVisible();
});

test("chapter editor: change, compare, keep original", async ({ page }) => {
  await toBook(page);
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: /^Chapter 1:/ }).click();
  await page.getByRole("button", { name: "More examples" }).click();
  await expect(page.getByText("Compare on the left")).toBeVisible();
  await expect(page.getByText("Choose a version first")).toBeVisible();
  await page.getByRole("button", { name: "Keep original" }).click();
  await expect(page.getByText("Kept your original")).toBeVisible();

  await page.getByLabel("Ask for a change…").fill("make it better");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Tell me what to change")).toBeVisible();
});

test("errors: failed chapter, offline, failed PDF", async ({ page }) => {
  await toBook(page);
  await demo(page, /Fail the next chapter/);
  await expect(page.getByText(/needs a retry|Couldn't write this chapter/).first()).toBeVisible({ timeout: 15_000 });

  await demo(page, /Go offline/);
  await expect(page.getByText("You're offline. We paused writing")).toBeVisible();
  await demo(page, /Go offline/);
  await expect(page.getByText("You're offline. We paused writing")).toBeHidden();

  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: "Finish book" }).click();
  await expect(page.getByText("One chapter isn't written")).toBeVisible();
  await page.getByRole("button", { name: "Finish without it" }).click();

  await demo(page, /PDF fails/);
  await page.getByRole("button", { name: "Download PDF" }).click();
  await expect(page.getByText("We couldn't create the PDF")).toBeVisible();
});

test("autosave: a returning visitor can continue", async ({ page }) => {
  await page.goto("/create");
  await page.getByRole("button", { name: "A novel set in a lighthouse" }).click();
  await expect(page.getByRole("radio", { name: /^Novel/ })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("radio", { name: "Literary", exact: true })).toHaveAttribute("aria-checked", "true");
  await cont(page);
  await expect(page.getByRole("heading", { name: "Tell me about your story" })).toBeVisible();
  await page.goto("/");
  await page.getByRole("button", { name: "Continue your book" }).click();
  await expect(page.getByRole("heading", { name: "Tell me about your story" })).toBeVisible();
});

test("a damaged saved draft starts a fresh book instead of breaking the page", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem("bindery-draft-v1", JSON.stringify({ state: { draft: { id: 1, phase: "book" } }, version: 1 })),
  );
  await page.goto("/create");
  await expect(page.getByRole("heading", { name: "What's your book about?" })).toBeVisible();
});
