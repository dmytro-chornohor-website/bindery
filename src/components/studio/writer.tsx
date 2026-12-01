"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { advanceWriting, writingTarget } from "@/lib/draft";
import { dispatchBackground, useOnline, useStore } from "@/lib/store";

const TICK = 200;

/**
 * Drives the simulated writing loop (the steps themselves are `advanceWriting`). Mounted for the whole
 * studio; writing only advances on the Book screen, or on the Cover screen once it has started.
 * Pauses when offline (real or simulated) and resumes by itself; a failed chapter doesn't stop the others.
 */
export function Writer() {
  const online = useOnline();
  const failTarget = useRef<string | null>(null);

  useEffect(() => {
    if (!online) return;
    const t = window.setInterval(() => {
      const { draft, demo, setDemo } = useStore.getState();
      // Only the visible tab writes: two open tabs must not both advance (and save) the same book.
      if (!draft || document.hidden) return;
      const target = writingTarget(draft);
      if (!target) return;
      // Demo: fail the chapter being written right now (if it's early enough), otherwise the next one.
      if (demo.failNextChapter && (!target.writing || target.progress < 0.5)) {
        failTarget.current = target.chapter.id;
        setDemo({ failNextChapter: false });
      }
      const events = dispatchBackground(advanceWriting, TICK / 1000, failTarget.current) ?? [];
      for (const e of events) {
        if (e.type === "failed") {
          failTarget.current = null;
          track("chapter_failed", { chapter: e.index + 1 });
        }
        if (e.type === "ready") track("chapter_ready", { chapter: e.index + 1 });
      }
    }, TICK);
    return () => window.clearInterval(t);
  }, [online]);

  return null;
}
