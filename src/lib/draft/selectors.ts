/** Read-only questions about a draft. Pure, so the studio and the tests ask them the same way. */
import { coverPick, getBook, kickerFor, type CoverPick } from "@/lib/book";
import type { ChapterState, Draft } from "./model";

export function bookProgress(d: Draft) {
  const states = d.outline.map((c) => d.chapters[c.id]?.status ?? "waiting");
  return {
    total: states.length,
    ready: states.filter((s) => s === "ready").length,
    failed: states.filter((s) => s === "failed").length,
    busy: states.some((s) => s === "writing" || s === "waiting"),
    writingIndex: states.findIndex((s) => s === "writing"),
  };
}

export function failedChapters(d: Draft) {
  return d.outline.filter((c) => d.chapters[c.id]?.status === "failed");
}

/** Seconds to write one chapter. Long books write the first three in full view, the rest faster "in the background". */
export function chapterSeconds(d: Draft, index: number) {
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

/**
 * The chapter the writer works on next: the one being written, else the first waiting one.
 * Null when nothing should be written — writing runs on the Book screen, and keeps going if the
 * user goes back to change the cover.
 */
export function writingTarget(d: Draft) {
  const started = d.outline.some((c) => (d.chapters[c.id]?.status ?? "waiting") !== "waiting");
  if (d.phase !== "book" && !(d.phase === "cover" && started)) return null;
  const writing = d.outline.findIndex((c) => d.chapters[c.id]?.status === "writing");
  const index = writing >= 0 ? writing : d.outline.findIndex((c) => d.chapters[c.id]?.status === "waiting");
  const chapter = d.outline[index];
  const state = chapter && d.chapters[chapter.id];
  if (!chapter || !state) return null;
  return { chapter, state, index, writing: writing >= 0, progress: state.progress };
}

export function kickerOf(d: Draft) {
  return kickerFor(getBook(d.baseId), d.answers);
}

/** The cover the book has now: the picked design in the book's mood. */
export function coverOf(d: Draft): CoverPick {
  return coverPick(getBook(d.baseId), d.cover, d.answers.mood);
}

/** What a proposed change actually did, so "After" is never a guess: changed blocks are marked and counted. */
export function pendingDiff(s: ChapterState) {
  if (!s.pending) return null;
  const before = new Set(s.blocks.map((b) => JSON.stringify(b)));
  const after = new Set(s.pending.blocks.map((b) => JSON.stringify(b)));
  return {
    before,
    added: s.pending.blocks.filter((b) => !before.has(JSON.stringify(b))).length,
    removed: s.blocks.filter((b) => !after.has(JSON.stringify(b))).length,
  };
}
