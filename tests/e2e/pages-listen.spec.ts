import { expect, test } from "@playwright/test";
import { demo, toBook } from "./helpers";

test("reviewing a chapter shows the pages it will print on", async ({ page }) => {
  await toBook(page);
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: /^Chapter 1:/ }).click();
  const text = page.getByRole("region", { name: "Chapter text" });
  await expect(text.getByText(/^Pages \d+–\d+/)).toBeVisible();
  await expect(text.getByText(/^Page \d+$/).first()).toBeVisible();
  await page.getByRole("button", { name: /^Chapter 2:/ }).click();
  await expect(text.getByText(/^Pages? \d+/).first()).toBeVisible();
});

test("the finished book can be heard on the Book screen, and the screen follows the chapter", async ({ page }) => {
  // A stand-in voice that records what is said; ending a phrase moves reading on.
  await page.addInitScript(() => {
    const w = window as unknown as { __said: string[] };
    w.__said = [];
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
        },
        cancel() {},
      },
    });
  });
  await toBook(page);
  await demo(page, /Skip wait/, "button");
  await page.getByRole("button", { name: /^Chapter 2:/ }).click();
  await page.getByRole("button", { name: /^Listen$/ }).click();
  const bar = page.getByRole("region", { name: "Read aloud" });
  await expect(bar).toContainText("Chapter 2");
  await expect.poll(() => page.evaluate(() => (window as unknown as { __said: string[] }).__said[0])).toMatch(/^Chapter 2\. /);
  await bar.getByRole("button", { name: "Next chapter" }).click();
  await expect(bar).toContainText("Chapter 3");
  await expect(page.getByRole("button", { name: /^Chapter 3:/ })).toHaveAttribute("aria-current", /.+/);
});
