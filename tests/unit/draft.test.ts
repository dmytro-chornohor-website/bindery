import { afterEach, describe, expect, it, vi } from "vitest";
import { looksLikeDraft, throttledLocalStorage } from "@/lib/draft/persist";
import { createDraft } from "@/lib/store";

describe("saved draft", () => {
  it("accepts a real draft and rejects anything else", () => {
    expect(looksLikeDraft(createDraft())).toBe(true);
    for (const bad of [null, "x", [], {}, { ...createDraft(), phase: "nope" }, { ...createDraft(), chapters: { a: {} } }])
      expect(looksLikeDraft(bad)).toBe(false);
  });
});

describe("throttled saving", () => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
  afterEach(() => vi.useRealTimers());

  it("writes the latest value once per interval, and reads back what is pending", () => {
    vi.useFakeTimers();
    const set = vi.spyOn(localStorage, "setItem");
    const s = throttledLocalStorage(1000);
    for (let i = 0; i < 10; i++) s.setItem("draft", String(i));
    expect(set).not.toHaveBeenCalled();
    expect(s.getItem("draft")).toBe("9");
    vi.advanceTimersByTime(1000);
    expect(set).toHaveBeenCalledTimes(1);
    expect(store.get("draft")).toBe("9");
  });
});
