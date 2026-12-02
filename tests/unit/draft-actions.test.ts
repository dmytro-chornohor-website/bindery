import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/content/books";
import { coverOptions, getBook } from "@/lib/book";
import {
  advanceWriting,
  applyChapterEdit,
  applyIdea,
  bookProgress,
  chooseCover,
  createDraft,
  finishAll,
  goToStep,
  newCovers,
  pickCover,
  rateChapter,
  removeChapter,
  resolvePending,
  retryChapter,
  secondsLeft,
  setPhase,
  startWriting,
  updateAnswers,
  type Draft,
} from "@/lib/draft";
import { required } from "../required";

const DINNER = getBook("dinner").idea;

/** A draft that has gone through the interview with this idea and is on the Book screen. */
function bookDraft(idea = DINNER): Draft {
  const d = createDraft();
  updateAnswers(d, { idea });
  applyIdea(d);
  goToStep(d, "outline");
  startWriting(d);
  setPhase(d, "book");
  return d;
}

/** Ticks the writer until the first chapter is ready. */
function writeFirstChapter(d: Draft) {
  advanceWriting(d, 0.2, null);
  advanceWriting(d, 60, null);
}

const firstId = (d: Draft) => required(d.outline[0], "a first chapter in the outline").id;
const first = (d: Draft) => required(d.chapters[firstId(d)], "the first chapter's state");

describe("interview", () => {
  it("an example idea brings its answers, and a new topic afterwards clears them", () => {
    const d = createDraft();
    updateAnswers(d, { idea: DINNER });
    applyIdea(d);
    expect(d.baseId).toBe("dinner");
    expect(d.answers.audience).not.toBe("");

    updateAnswers(d, { idea: "Learning to sketch in the park" });
    applyIdea(d);
    expect(getBook(d.baseId).template).toBe(true);
    expect(d.answers).toMatchObject({ audience: "", outcome: "", genre: "", hero: "", title: "" });
    expect(d.outline).toEqual([]);
  });

  it("reaching the outline picks a title and builds the chapters", () => {
    const d = createDraft();
    updateAnswers(d, { idea: DINNER });
    applyIdea(d);
    goToStep(d, "outline");
    expect(d.answers.title).not.toBe("");
    expect(d.outline.length).toBeGreaterThan(0);
    expect(d.reached).toBe(4);
  });

  it("starting again keeps chapters already written and queues the rest", () => {
    const d = bookDraft();
    writeFirstChapter(d);
    const written = first(d).blocks;
    startWriting(d);
    expect(first(d)).toMatchObject({ status: "ready", blocks: written });
    expect(d.outline.slice(1).every((c) => d.chapters[c.id]?.status === "waiting")).toBe(true);
    expect(d.phase).toBe("cover");
  });
});

describe("writing", () => {
  it("starts the next chapter, moves it forward, and reports it ready with a chat message", () => {
    const d = bookDraft();
    expect(advanceWriting(d, 0.2, null)).toEqual([{ type: "started", chapterId: firstId(d), index: 0 }]);
    expect(first(d).status).toBe("writing");
    expect(first(d).blocks.length).toBeGreaterThan(0);

    expect(advanceWriting(d, 1.1, null)).toEqual([]);
    expect(first(d).progress).toBeCloseTo(0.2);

    expect(advanceWriting(d, 60, null)).toEqual([{ type: "ready", chapterId: firstId(d), index: 0 }]);
    expect(first(d)).toMatchObject({ status: "ready", progress: 1 });
    expect(first(d).chat[0]?.text).toContain("Chapter 1 is ready");
  });

  it("fails the demo's target halfway, and the next chapter still gets written", () => {
    const d = bookDraft();
    const target = firstId(d);
    advanceWriting(d, 0.2, target);
    expect(advanceWriting(d, 1, target)).toEqual([]);
    expect(advanceWriting(d, 2.5, target)).toEqual([{ type: "failed", chapterId: target, index: 0 }]);
    expect(first(d)).toMatchObject({ status: "failed", progress: 0 });
    expect(advanceWriting(d, 0.2, null)[0]).toMatchObject({ type: "started", index: 1 });
  });

  it("doesn't write before the cover is chosen", () => {
    const d = bookDraft();
    setPhase(d, "cover");
    expect(advanceWriting(d, 0.2, null)).toEqual([]);
  });

  it("Skip wait finishes everything that isn't failed", () => {
    const d = bookDraft();
    advanceWriting(d, 0.2, firstId(d));
    advanceWriting(d, 5, firstId(d));
    finishAll(d);
    expect(first(d).status).toBe("failed");
    expect(d.outline.slice(1).every((c) => d.chapters[c.id]?.status === "ready")).toBe(true);
  });

  it("retry puts a failed chapter back in line and follows it", () => {
    const d = bookDraft();
    const id = firstId(d);
    advanceWriting(d, 0.2, id);
    advanceWriting(d, 5, id);
    d.follow = false;
    retryChapter(d, id);
    expect(d.chapters[id]).toMatchObject({ status: "waiting", progress: 0 });
    expect(d).toMatchObject({ activeChapter: id, follow: true });
  });

  it("removing a chapter opens the one before it, or the cover", () => {
    const d = bookDraft();
    const a = required(d.outline[0], "chapter 1");
    const b = required(d.outline[1], "chapter 2");
    removeChapter(d, b.id);
    expect(d.outline.map((c) => c.id)).not.toContain(b.id);
    expect(d.chapters[b.id]).toBeUndefined();
    expect(d.activeChapter).toBe(a.id);
    d.outline = [a];
    removeChapter(d, a.id);
    expect(d.activeChapter).toBe("cover");
  });
});

describe("editing a chapter", () => {
  function proposed() {
    const d = bookDraft();
    writeFirstChapter(d);
    const ok = applyChapterEdit(d, { chapterId: firstId(d), draftId: d.id, text: "Shorter", fail: false });
    return { d, ok };
  }

  it("a clear request proposes a version to compare", () => {
    const { d, ok } = proposed();
    expect(ok).toBe(true);
    expect(first(d).pending?.request).toBe("Shorter");
  });

  it("a reply for a replaced book, or a demo failure, changes nothing", () => {
    const d = bookDraft();
    writeFirstChapter(d);
    const id = firstId(d);
    expect(applyChapterEdit(d, { chapterId: id, draftId: "old", text: "Shorter", fail: false })).toBe(false);
    expect(applyChapterEdit(d, { chapterId: id, draftId: d.id, text: "Shorter", fail: true })).toBe(false);
    expect(first(d).pending).toBeUndefined();
  });

  it("Keep new takes the proposed version", () => {
    const { d } = proposed();
    const next = required(first(d).pending, "a proposed version").blocks;
    resolvePending(d, firstId(d), true);
    expect(first(d).blocks).toEqual(next);
    expect(first(d).pending).toBeUndefined();
  });

  it("Keep original leaves the text as it was", () => {
    const { d } = proposed();
    const before = first(d).blocks;
    resolvePending(d, firstId(d), false);
    expect(first(d).blocks).toEqual(before);
    expect(first(d).pending).toBeUndefined();
  });

  it("thumbs toggle, and the first thumbs-down asks once what should change", () => {
    const d = bookDraft();
    writeFirstChapter(d);
    const id = firstId(d);
    rateChapter(d, id, "down");
    rateChapter(d, id, "down");
    expect(first(d).rating).toBeUndefined();
    rateChapter(d, id, "down");
    expect(first(d).rating).toBe("down");
    expect(first(d).chat.filter((m) => m.text.startsWith("Sorry it missed"))).toHaveLength(1);
  });
});

describe("cover", () => {
  it("using a cover from another mood makes that mood the book's", () => {
    const d = bookDraft("Learning to sketch in the park");
    const mood = d.answers.mood;
    newCovers(d);
    pickCover(d, 2);
    const picked = required(coverOptions(TEMPLATES.guide, 1, { mood })[2], "a third cover");
    chooseCover(d);
    expect(d.answers.mood).toBe(picked.mood);
    expect(d.phase).toBe("book");
  });
});

describe("selectors", () => {
  it("bookProgress counts ready, failed and the chapter being written", () => {
    const d = bookDraft();
    expect(bookProgress(d)).toMatchObject({ ready: 0, failed: 0, busy: true, writingIndex: -1 });
    writeFirstChapter(d);
    advanceWriting(d, 0.2, null);
    expect(bookProgress(d)).toMatchObject({ total: d.outline.length, ready: 1, writingIndex: 1 });
    finishAll(d);
    expect(bookProgress(d)).toMatchObject({ ready: d.outline.length, busy: false });
  });

  it("secondsLeft follows the writer's pace and shrinks as a chapter is written", () => {
    const d = bookDraft();
    const n = d.outline.length;
    expect(secondsLeft(d)).toBeCloseTo(5.5 * n);
    advanceWriting(d, 0.2, null);
    advanceWriting(d, 2.75, null);
    expect(secondsLeft(d)).toBeCloseTo(5.5 * (n - 0.5));
  });
});
