import { expect, test } from "@playwright/test";
import { cont, demo, toBook } from "./helpers";

test("without browser voice typing, Dictate plays a demo dictation that Stop keeps", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    delete w.SpeechRecognition;
    delete w.webkitSpeechRecognition;
  });
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await cont(page); // idea
  await cont(page); // details
  await expect(page.getByText("Dictate plays a short demo")).toBeVisible();
  await page.getByRole("button", { name: "Dictate" }).click();
  await expect(page.getByText(/Demo dictation/)).toBeVisible();
  await expect(page.locator("#touch")).toHaveValue(/Every Sunday my grandma/, { timeout: 10_000 });
  await page.getByRole("button", { name: "Stop" }).click();
  const kept = await page.locator("#touch").inputValue();
  await page.waitForTimeout(800);
  expect(await page.locator("#touch").inputValue()).toBe(kept);
});

test("Edit text lets you change headings, not only paragraphs", async ({ page }) => {
  await toBook(page);
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: /Skip wait/ }).click();
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: "Edit text" }).click();
  const heading = page.getByRole("textbox", { name: /^Heading/ }).first();
  await heading.fill("Where the minutes really go");
  await page.getByRole("button", { name: "Save text" }).click();
  await expect(page.getByRole("heading", { name: "Where the minutes really go" })).toBeVisible();
});

test("a blocked microphone explains how to allow it and offers the demo", async ({ page }) => {
  await page.addInitScript(() => {
    class Blocked {
      onerror: ((e: { error: string }) => void) | null = null;
      onend: (() => void) | null = null;
      onresult = null;
      lang = "";
      continuous = false;
      interimResults = false;
      start() {
        setTimeout(() => {
          this.onerror?.({ error: "not-allowed" });
          this.onend?.();
        }, 50);
      }
      stop() {}
      abort() {}
    }
    // Chromium also ships an unprefixed SpeechRecognition, which the app prefers — replace both.
    (window as unknown as Record<string, unknown>).SpeechRecognition = Blocked;
    (window as unknown as Record<string, unknown>).webkitSpeechRecognition = Blocked;
  });
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await cont(page);
  await cont(page);
  await page.getByRole("button", { name: "Dictate" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "microphone is blocked" })).toBeVisible();
  await page.getByRole("button", { name: "Show a demo instead" }).click();
  await expect(page.getByText(/Demo dictation/)).toBeVisible();
});

test("one press of Continue moves one step, with animations on (it used to take two)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  for (const heading of ["Who is this book for?", "Make it yours", "Pick a title", "Check your chapters"]) {
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible({ timeout: 2000 });
  }
});

test("a radio group is one Tab stop, and arrow keys move the choice", async ({ page }) => {
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  for (let i = 0; i < 4; i++) await cont(page);
  const group = page.getByRole("radiogroup", { name: "Book style" });
  const rich = group.getByRole("radio", { name: /^Rich/ });
  const classic = group.getByRole("radio", { name: /^Classic/ });
  await expect(rich).toHaveAttribute("aria-checked", "true");
  await rich.focus();
  // Held, like a real key press: Radix moves focus a tick after keydown and checks the radio it lands on.
  await page.keyboard.down("ArrowRight");
  await expect(classic).toBeFocused();
  await expect(classic).toHaveAttribute("aria-checked", "true");
  await page.keyboard.up("ArrowRight");
  // Tab leaves the group instead of walking through every option; coming back lands on the checked one.
  await page.keyboard.press("Tab");
  await expect(group.locator(":focus")).toHaveCount(0);
  await page.keyboard.press("Shift+Tab");
  await expect(classic).toBeFocused();
});

const canvasCount = (page: import("@playwright/test").Page) => page.evaluate(() => document.querySelectorAll("canvas").length);

async function finishBook(page: import("@playwright/test").Page) {
  await toBook(page);
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: /Skip wait/ }).click();
  await page.getByRole("button", { name: "Demo" }).click();
  await page.getByRole("button", { name: "Finish book" }).click();
  await expect(page.getByText("Your book is ready")).toBeVisible();
}

test("finishing a book fires confetti once, not again on reload", async ({ page }) => {
  // canvas-confetti reads the motion setting once, when it loads, so this test sets it before anything runs.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await finishBook(page);
  await expect.poll(() => canvasCount(page)).toBe(2); // background + confetti layer
  await page.reload();
  await expect(page.getByText("Your book is ready")).toBeVisible();
  await page.waitForTimeout(600);
  expect(await canvasCount(page)).toBe(1);
});

test("no confetti with reduced motion", async ({ page }) => {
  await finishBook(page); // the suite runs with reduced motion
  await page.waitForTimeout(600);
  expect(await canvasCount(page)).toBe(1);
});

test("own topic: new covers come in other moods, the title can be fixed later, the editor asks for the story", async ({
  page,
}) => {
  await page.goto("/create");
  await page.locator("#idea").fill("Beginner sourdough baking at home");
  await cont(page); // idea
  await cont(page); // details
  await cont(page); // your touch: skipped, so the editor will ask for the story
  await cont(page); // title
  await page.getByRole("button", { name: "Write my book" }).click();

  // "3 new covers" on a typographic cover shows the layouts in other moods, and picking one keeps that mood
  const firstHints = await page.getByRole("radiogroup", { name: "Cover designs" }).innerText();
  await page.getByRole("button", { name: "3 new covers" }).click();
  const options = page.getByRole("radiogroup", { name: "Cover designs" }).getByRole("radio");
  await expect(page.getByRole("radiogroup", { name: "Cover designs" })).not.toHaveText(firstHints);
  await options.nth(1).click();
  await page.getByRole("button", { name: "Use this cover" }).click();
  await expect(page.getByRole("complementary", { name: /Chapter \d editor/ })).toBeVisible();

  // A typo in the title is fixed without starting over
  await page.getByRole("button", { name: /^Your book — step/ }).click(); // the stepper step opens Title & author
  await page.getByRole("dialog").getByLabel("Title", { exact: true }).fill("Sourdough Sundays");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByRole("navigation", { name: "Chapters" }).getByRole("button", { name: "Cover" }).click();
  await expect(page.getByRole("region", { name: "Chapter text" }).getByText("Sourdough Sundays").first()).toBeVisible();

  // Asking for "my story" without one: the editor asks, and the next message becomes the story
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: /^Chapter 1:/ }).click();
  await page.getByLabel("Ask for a change…").fill("add my story");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("I don't have your story yet")).toBeVisible();
  await page.getByLabel("Ask for a change…").fill("My first loaf came out flat as a pancake.");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("My first loaf came out flat as a pancake.").last()).toBeVisible();
});
