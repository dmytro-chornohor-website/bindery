import type { StateStorage } from "zustand/middleware";

/**
 * Saving the draft to localStorage.
 *
 * Writing runs five times a second while chapters are being written, and a draft can carry an author photo
 * and a signature as data URLs. So writes are coalesced: the latest value is written at most once per
 * `delay`, and flushed right away when the tab is hidden or closed, so nothing is lost.
 */
export function throttledLocalStorage(delay = 1000): StateStorage {
  let pending: { name: string; value: string } | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const flush = () => {
    if (timer) clearTimeout(timer);
    timer = null;
    if (!pending) return;
    try {
      localStorage.setItem(pending.name, pending.value);
    } catch {
      // Storage full or blocked (private mode): the draft lives on in memory for this visit.
    }
    pending = null;
  };

  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
  }

  return {
    getItem: (name) => (pending?.name === name ? pending.value : localStorage.getItem(name)),
    setItem: (name, value) => {
      pending = { name, value };
      timer ??= setTimeout(flush, delay);
    },
    removeItem: (name) => {
      if (pending?.name === name) pending = null;
      localStorage.removeItem(name);
    },
  };
}

const PHASES = new Set(["interview", "cover", "book", "done"]);
const STEPS = new Set(["idea", "details", "touch", "title", "outline"]);
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * A saved draft comes from an older version of the app, another tab, or a hand-edited localStorage.
 * Anything that doesn't have the draft's shape is dropped, and the visitor starts fresh instead of
 * landing on a broken screen.
 */
export function looksLikeDraft(v: unknown): boolean {
  if (!isObject(v)) return false;
  const { id, phase, step, answers, outline, chapters, cover } = v;
  return (
    typeof id === "string" &&
    typeof phase === "string" &&
    PHASES.has(phase) &&
    typeof step === "string" &&
    STEPS.has(step) &&
    isObject(answers) &&
    typeof answers.idea === "string" &&
    typeof answers.title === "string" &&
    Array.isArray(outline) &&
    outline.every((c) => isObject(c) && typeof c.id === "string" && typeof c.title === "string") &&
    isObject(chapters) &&
    Object.values(chapters).every((s) => isObject(s) && Array.isArray(s.blocks) && Array.isArray(s.chat)) &&
    isObject(cover) &&
    typeof cover.variant === "number" &&
    typeof cover.seed === "number"
  );
}
