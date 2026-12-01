"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { chapterBlocks, getBook } from "@/lib/book";
import { uid, useOnline, useStore, type Draft } from "@/lib/store";

const TICK = 200;

/** Seconds to write one chapter. Long books write the first three in full view, the rest faster "in the background". */
function chapterSeconds(d: Draft, index: number) {
  if (d.answers.length === "long" && index >= 3) return 2.2;
  return d.answers.length === "short" ? 5.5 : 4.5;
}

/** Seconds until every chapter is written, from the same pacing the writer uses. */
export function secondsLeft(d: Draft) {
  return d.outline.reduce((n, ch, i) => {
    const s = d.chapters[ch.id];
    if (!s || s.status === "ready" || s.status === "failed") return n;
    return n + chapterSeconds(d, i) * (s.status === "writing" ? 1 - s.progress : 1);
  }, 0);
}

export function finishAll(d: Draft) {
  // "Skip wait" in the demo panel: everything that's waiting or being written is done at once.
  const book = getBook(d.baseId);
  d.outline.forEach((ch, i) => {
    const s = d.chapters[ch.id];
    if (!s || s.status === "ready" || s.status === "failed") return;
    s.blocks = s.blocks.length ? s.blocks : chapterBlocks(book, ch, i, d.answers, d.outline);
    s.status = "ready";
    s.progress = 1;
    if (!s.chat.length) s.chat.push(readyMessage(i));
  });
}

function readyMessage(i: number) {
  return { id: uid(), from: "ai" as const, text: `Chapter ${i + 1} is ready. Anything you'd like to change?` };
}

/**
 * The simulated writing loop. Mounted only on the Book screen. Pauses when offline (real or simulated)
 * and resumes by itself; a failed chapter doesn't stop the others.
 */
export function Writer() {
  const online = useOnline();
  const failTarget = useRef<string | null>(null);

  useEffect(() => {
    if (!online) return;
    const t = window.setInterval(() => {
      const { draft, demo, edit: commit, setDemo } = useStore.getState();
      // Only the visible tab writes: two open tabs must not both advance (and save) the same book.
      if (!draft || document.hidden) return;
      const edit = (recipe: (d: Draft) => void) => commit(recipe, { touch: false });
      // Writing runs on the Book screen, and keeps going if the user goes back to change the cover.
      const started = draft.outline.some((c) => draft.chapters[c.id] && draft.chapters[c.id].status !== "waiting");
      if (draft.phase !== "book" && !(draft.phase === "cover" && started)) return;
      const book = getBook(draft.baseId);
      const writingIdx = draft.outline.findIndex((c) => draft.chapters[c.id]?.status === "writing");

      if (writingIdx === -1) {
        const nextIdx = draft.outline.findIndex((c) => draft.chapters[c.id]?.status === "waiting");
        if (nextIdx === -1) return;
        const ch = draft.outline[nextIdx];
        if (demo.failNextChapter) {
          failTarget.current = ch.id;
          setDemo({ failNextChapter: false });
        }
        edit((d) => {
          const s = d.chapters[ch.id];
          s.status = "writing";
          s.progress = 0;
          s.blocks = chapterBlocks(book, ch, nextIdx, d.answers, d.outline);
          if (d.follow) d.activeChapter = ch.id;
        });
        return;
      }

      const ch = draft.outline[writingIdx];
      // Demo: fail the chapter being written right now (if it's early enough), otherwise the next one.
      if (demo.failNextChapter && (draft.chapters[ch.id]?.progress ?? 1) < 0.5) {
        failTarget.current = ch.id;
        setDemo({ failNextChapter: false });
      }
      const step = TICK / 1000 / chapterSeconds(draft, writingIdx);
      edit((d) => {
        const s = d.chapters[ch.id];
        if (!s) return;
        s.progress = Math.min(1, s.progress + step);
        if (failTarget.current === ch.id && s.progress >= 0.55) {
          failTarget.current = null;
          s.status = "failed";
          s.progress = 0;
          track("chapter_failed", { chapter: writingIdx + 1 });
          return;
        }
        if (s.progress >= 1) {
          s.status = "ready";
          if (!s.chat.length) s.chat.push(readyMessage(writingIdx));
          track("chapter_ready", { chapter: writingIdx + 1 });
        }
      });
    }, TICK);
    return () => window.clearInterval(t);
  }, [online]);

  return null;
}
