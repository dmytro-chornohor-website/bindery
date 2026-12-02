import { expect, test, type Page } from "@playwright/test";
import { cont, demo, toBook, toDone } from "./helpers";

test("without browser voice typing, Dictate plays a demo dictation that Stop keeps", async ({ page }) => {
  await page.clock.install(); // time runs as usual; after Stop the test fast-forwards it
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
  // A dictation that kept running would type its next words within these 2 s of its word timer.
  await page.clock.runFor(2000);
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
    // A microphone is plugged in (CI machines have none), so the browser's own "blocked" answer is what we test.
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { enumerateDevices: async () => [{ kind: "audioinput", deviceId: "mic", label: "", groupId: "" }] },
    });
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

const canvasCount = (page: Page) => page.evaluate(() => document.querySelectorAll("canvas").length);

/**
 * Two signals the confetti tests wait for instead of a fixed delay: the Done screen has checked whether
 * to celebrate (it reads its sessionStorage key), and canvas-confetti has loaded (as it loads, it starts its
 * drawing worker from a blob: URL; it then fires at once — or, with reduced motion on, does nothing).
 */
async function watchCelebration(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __celebration: { checked: boolean; loaded: boolean } };
    w.__celebration = { checked: false, loaded: false };
    const getItem = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key: string) {
      if (key.startsWith("bindery-celebrated-")) w.__celebration.checked = true;
      return getItem.call(this, key);
    };
    const NativeWorker = window.Worker;
    window.Worker = class extends NativeWorker {
      constructor(url: string | URL, options?: WorkerOptions) {
        super(url, options);
        if (String(url).startsWith("blob:")) w.__celebration.loaded = true;
      }
    };
  });
  return (key: "checked" | "loaded") =>
    page.evaluate((k) => (window as unknown as { __celebration: Record<string, boolean> }).__celebration[k], key);
}

test("finishing a book fires confetti once, not again on reload", async ({ page }) => {
  // canvas-confetti reads the motion setting once, when it loads, so this test sets it before anything runs.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const celebration = await watchCelebration(page);
  await toDone(page);
  await expect.poll(() => canvasCount(page)).toBe(2); // background + confetti layer
  await page.reload();
  await expect(page.getByText("Your book is ready")).toBeVisible();
  await expect.poll(() => celebration("checked")).toBe(true);
  // Already celebrated: confetti is never even loaded (that would show as a request before the network goes quiet).
  await page.waitForLoadState("networkidle");
  expect(await celebration("loaded")).toBe(false);
  expect(await canvasCount(page)).toBe(1);
});

test("no confetti with reduced motion", async ({ page }) => {
  const celebration = await watchCelebration(page);
  await toDone(page); // the suite runs with reduced motion
  // Once canvas-confetti has loaded, it has already fired — or, with reduced motion, decided not to.
  await expect.poll(() => celebration("loaded")).toBe(true);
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
