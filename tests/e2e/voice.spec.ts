import { expect, test, type Page } from "@playwright/test";
import { cont } from "./helpers";

async function toTouchStep(page: Page) {
  await page.goto("/create");
  await page.getByRole("button", { name: "Quick family dinners" }).click();
  await cont(page); // idea
  await cont(page); // details
}

test("no microphone: Dictate says so and offers a demo, instead of pretending to listen", async ({ page }) => {
  await page.addInitScript(() => {
    class Recognition {
      start() {}
      stop() {}
      abort() {}
    }
    // Chromium has both names; stub both or the real one runs.
    for (const name of ["SpeechRecognition", "webkitSpeechRecognition"])
      Object.defineProperty(window, name, { value: Recognition, configurable: true });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { enumerateDevices: async () => [{ kind: "videoinput", deviceId: "cam", label: "", groupId: "" }] },
    });
  });
  await toTouchStep(page);
  await page.getByRole("button", { name: "Dictate" }).click();
  await expect(page.getByText(/No microphone found/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Stop" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Show a demo instead" })).toBeVisible();
});

test("dictation switched off (Safari): the error ends listening even when the browser never sends end", async ({ page }) => {
  await page.addInitScript(() => {
    class Recognition {
      onerror: ((e: { error: string }) => void) | null = null;
      onend: (() => void) | null = null;
      start() {
        setTimeout(() => this.onerror?.({ error: "service-not-allowed" }), 50);
      }
      stop() {}
      abort() {}
    }
    // Chromium has both names; stub both or the real one runs.
    for (const name of ["SpeechRecognition", "webkitSpeechRecognition"])
      Object.defineProperty(window, name, { value: Recognition, configurable: true });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { enumerateDevices: async () => [{ kind: "audioinput", deviceId: "mic", label: "", groupId: "" }] },
    });
  });
  await toTouchStep(page);
  await page.getByRole("button", { name: "Dictate" }).click();
  await expect(page.getByText(/turn on Dictation/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Stop" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Dictate" })).toBeVisible();
});

test("listening keeps one voice: changing speed or skipping never switches it", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __voices: string[] };
    w.__voices = [];
    const voices = [
      { name: "Daniel (Enhanced)", lang: "en-GB", default: false, localService: true },
      { name: "Samantha", lang: "en-US", default: true, localService: true },
    ];
    class Utterance {
      text: string;
      voice?: { name: string };
      onend?: () => void;
      constructor(text: string) {
        this.text = text;
      }
    }
    Object.defineProperty(window, "SpeechSynthesisUtterance", { value: Utterance, configurable: true });
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        getVoices: () => voices,
        speak: (u: { voice?: { name: string } }) => w.__voices.push(u.voice?.name ?? "default"),
        cancel() {},
      },
    });
  });
  await page.goto("/b#example=dinner");
  await page.getByRole("button", { name: /^Listen$/ }).click();
  const bar = page.getByRole("region", { name: "Read aloud" });
  await bar.getByRole("button", { name: /Reading speed/ }).click();
  await bar.getByRole("button", { name: "Next chapter" }).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __voices: string[] }).__voices.length)).toBeGreaterThan(2);
  const used = await page.evaluate(() => (window as unknown as { __voices: string[] }).__voices);
  // The system's default voice, every time.
  expect(new Set(used)).toEqual(new Set(["Samantha"]));
});

test("Stop always stops listening, even when the browser never reports the end", async ({ page }) => {
  await page.addInitScript(() => {
    class Recognition {
      start() {}
      stop() {}
      abort() {}
    }
    for (const name of ["SpeechRecognition", "webkitSpeechRecognition"])
      Object.defineProperty(window, name, { value: Recognition, configurable: true });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { enumerateDevices: async () => [{ kind: "audioinput", deviceId: "mic", label: "", groupId: "" }] },
    });
  });
  await toTouchStep(page);
  await page.getByRole("button", { name: "Dictate" }).click();
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(page.getByRole("button", { name: "Dictate" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Stop" })).toHaveCount(0);
});
