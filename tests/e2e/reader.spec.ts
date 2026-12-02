import { expect, test } from "@playwright/test";

test("example book opens in the reader", async ({ page }) => {
  await page.goto("/b#example=lighthouse");
  await expect(page.getByRole("heading", { level: 1, name: "The Last Lighthouse" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Contents" })).toBeVisible();
  // nothing overflows sideways on a phone
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("a broken link shows a friendly page", async ({ page }) => {
  await page.goto("/b#broken-link");
  await expect(page.getByRole("heading", { name: "This book isn't available" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Make your own book" })).toBeVisible();
});

test("Listen reads the book aloud from the chapter on screen, with pause, next chapter and stop", async ({ page }) => {
  // A recording stand-in for the browser's voice. Like Chrome, cancelling fires `end` on the utterance it stops.
  await page.addInitScript(() => {
    // __endsDue: `end` events from cancel() not delivered yet — the test waits for them instead of guessing a delay.
    const w = window as unknown as { __said: string[]; __endsDue: number };
    w.__said = [];
    w.__endsDue = 0;
    let current: { text: string; onend?: () => void } | null = null;
    class Utterance {
      text: string;
      onend?: () => void;
      constructor(text: string) {
        this.text = text;
      }
    }
    Object.defineProperty(window, "SpeechSynthesisUtterance", { value: Utterance, configurable: true });
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        getVoices: () => [],
        speak(u: { text: string; onend?: () => void }) {
          w.__said.push(u.text);
          current = u;
        },
        cancel() {
          const u = current;
          current = null;
          const onend = u?.onend;
          if (!onend) return;
          w.__endsDue++;
          setTimeout(() => {
            onend();
            w.__endsDue--;
          }, 0);
        },
        finish() {
          const u = current;
          current = null;
          u?.onend?.();
        },
      },
    });
  });
  const said = () => page.evaluate(() => (window as unknown as { __said: string[] }).__said);
  const finishPhrase = () => page.evaluate(() => (window.speechSynthesis as unknown as { finish: () => void }).finish());

  await page.goto("/b#example=dinner");
  await page.getByRole("button", { name: /^Listen$/ }).click();
  const bar = page.getByRole("region", { name: "Read aloud" });
  await expect(bar).toContainText("Chapter 1");
  expect((await said())[0]).toMatch(/^Chapter 1\. /);
  await expect(page.locator('[data-say="0-t"]')).toHaveClass(/bg-tint-butter/);

  // When a phrase ends, the next one is read and highlighted.
  await finishPhrase();
  await expect(page.locator('[data-say="0-0"]')).toHaveClass(/bg-tint-butter/);

  await bar.getByRole("button", { name: "Pause" }).click();
  await expect(bar.getByRole("button", { name: "Resume" })).toBeVisible();
  await bar.getByRole("button", { name: "Resume" }).click();

  // Next chapter: the cancelled phrase must not push reading on by one more.
  await bar.getByRole("button", { name: "Next chapter" }).click();
  await expect(bar).toContainText("Chapter 2");
  // The phrase that Next chapter cancelled ends late; once it has, reading must still be at chapter 2.
  await expect.poll(() => page.evaluate(() => (window as unknown as { __endsDue: number }).__endsDue)).toBe(0);
  expect((await said()).at(-1)).toMatch(/^Chapter 2\. /);

  await bar.getByRole("button", { name: "Stop listening" }).click();
  await expect(bar).toBeHidden();
});
