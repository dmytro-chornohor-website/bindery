/**
 * Everything that changes a draft, as named transitions. Each one mutates the copy it is given
 * (the store hands it a fresh clone) and has no React state, timers or analytics, so it is unit-tested.
 * Components call them through `dispatch(action, ...args)`.
 */
import {
  applyCoverEdit,
  applyEdit,
  ASK_STORY,
  alternativeOutline,
  buildOutline,
  chapterBlocks,
  coverOptions,
  detectGenre,
  exampleFor,
  findBaseBook,
  getBook,
  kindOf,
  moodForIdea,
  titleOptions,
  type Answers,
  type Block,
  type BookStyle,
  type GenreId,
  type NovelSubgenre,
  type OutlineChapter,
} from "@/lib/book";
import { EDIT_ILLUSTRATIONS, MOODS } from "@/content/catalog";
import { cycle } from "@/lib/invariant";
import { uid } from "./create";
import { INTERVIEW_STEPS, type ChapterState, type ChatMessage, type Draft, type InterviewStep, type Phase } from "./model";
import { chapterSeconds, writingTarget } from "./selectors";

/** Title suggestions shown at a time; "More ideas" pages through the rest. */
export const TITLES_PER_PAGE = 4;

const aiMessage = (text: string, suggestions?: string[]): ChatMessage => ({
  id: uid(),
  from: "ai",
  text,
  ...(suggestions && { suggestions }),
});

// ---------------------------------------------------------------- simple fields

export function updateAnswers(d: Draft, patch: Partial<Answers>) {
  Object.assign(d.answers, patch);
}

export function setPhase(d: Draft, phase: Phase) {
  d.phase = phase;
}

export function setStyle(d: Draft, style: BookStyle) {
  d.style = style;
}

export function setPhoto(d: Draft, photo: string | undefined) {
  d.photo = photo;
}

export function setSignature(d: Draft, signature: string | undefined) {
  d.signature = signature;
}

// ---------------------------------------------------------------- interview

/** The genre the idea reads as, unless the person picked one; the sub-genre likewise, on its own. */
function detectFromIdea(d: Draft) {
  const a = d.answers;
  const guess = detectGenre(a.idea);
  if (!a.genreOverridden) a.genre = guess.genre;
  if (!a.subgenreOverridden) a.subgenre = guess.subgenre;
}

/** Typing the idea: the genre follows it until the person picks one themselves. */
export function setIdea(d: Draft, idea: string) {
  d.answers.idea = idea;
  detectFromIdea(d);
}

/** An example chip: its idea and its book's genre; typing over it detects again. */
export function pickExampleIdea(d: Draft, idea: string) {
  const a = d.answers;
  a.idea = idea;
  a.genreOverridden = false;
  a.subgenreOverridden = false;
  detectFromIdea(d);
  const example = exampleFor(idea);
  if (example) {
    a.genre = example.genre;
    a.subgenre = example.subgenre ?? a.subgenre;
  }
}

/** The person picks the genre: from now on the idea never overrides it. */
export function pickGenre(d: Draft, genre: GenreId) {
  d.answers.genre = genre;
  d.answers.genreOverridden = true;
}

/** Picking a sub-genre makes the book a novel. On the Details step it also swaps in that sub-genre's book. */
export function pickSubgenre(d: Draft, subgenre: NovelSubgenre) {
  pickGenre(d, "novel");
  d.answers.subgenre = subgenre;
  d.answers.subgenreOverridden = true;
  if (d.step !== "idea") applyIdea(d);
}

/** Dictation adds each phrase to what's already written. */
export function appendTouch(d: Draft, phrase: string) {
  const touch = d.answers.touch.trim();
  d.answers.touch = touch ? `${touch} ${phrase}` : phrase;
}

/** Changing answers after the outline exists rebuilds it (unless the user edited it by hand). */
export function updateDetails(d: Draft, patch: Partial<Answers>) {
  Object.assign(d.answers, patch);
  if (!d.outlineDirty) d.outline = [];
}

export function moreTitleIdeas(d: Draft) {
  const count = titleOptions(getBook(d.baseId), d.answers).length;
  d.titleOffset = (d.titleOffset + TITLES_PER_PAGE) % Math.max(count, 1);
}

/** Trimmed, so a stray space never reaches the cover. */
export function setBookDetails(d: Draft, details: Pick<Answers, "title" | "subtitle" | "author">) {
  d.answers.title = details.title.trim();
  d.answers.subtitle = details.subtitle.trim();
  d.answers.author = details.author.trim();
}

/**
 * Applies the idea to the draft: genre (unless the person picked one), base book and
 * the example's defaults. Called when leaving the Idea step.
 */
export function applyIdea(d: Draft) {
  const a = d.answers;
  detectFromIdea(d);
  const base = findBaseBook(a.idea, a.genre, a.subgenre);
  if (base.id === d.baseId) return;
  const fromExample = !getBook(d.baseId).template;
  d.baseId = base.id;
  d.outline = [];
  d.outlineDirty = false;
  d.titleOffset = 0;
  a.title = "";
  a.subtitle = "";
  if (!base.template) {
    a.audience = base.defaults.audience ?? a.audience;
    a.outcome = base.defaults.outcome ?? a.outcome;
    a.hero = base.defaults.hero ?? a.hero;
    a.readerAge = base.defaults.readerAge ?? a.readerAge;
    a.mood = base.defaultMood;
    return;
  }
  // Coming from an example book: its answers ("Busy parents…") don't belong to a new topic.
  if (fromExample) {
    a.audience = "";
    a.outcome = "";
    a.hero = "";
  }
  a.mood = moodForIdea(a.idea, a.genre) ?? base.defaultMood;
}

/** First suggestion is pre-selected so the user can just continue (design: "one is pre-selected"). */
export function ensureTitle(d: Draft) {
  if (d.answers.title.trim()) return;
  const opts = titleOptions(getBook(d.baseId), d.answers);
  d.answers.title = opts[0]?.title ?? "Untitled";
  d.answers.subtitle = opts[0]?.subtitle ?? "";
}

export function ensureOutline(d: Draft) {
  if (d.outline.length && d.outlineDirty) return;
  d.outline = buildOutline(getBook(d.baseId), d.answers);
}

export function goToStep(d: Draft, step: InterviewStep) {
  d.step = step;
  d.reached = Math.max(d.reached, INTERVIEW_STEPS.indexOf(step));
  if (step === "title" || step === "outline") ensureTitle(d);
  if (step === "outline") ensureOutline(d);
}

/** Leaving a step applies what it decided. */
export function nextStep(d: Draft) {
  if (d.step === "idea") applyIdea(d);
  const to = INTERVIEW_STEPS[INTERVIEW_STEPS.indexOf(d.step) + 1];
  if (to) goToStep(d, to);
}

export function previousStep(d: Draft) {
  const to = INTERVIEW_STEPS[INTERVIEW_STEPS.indexOf(d.step) - 1];
  if (to) goToStep(d, to);
}

// ---------------------------------------------------------------- outline

/** Any change to the chapter list by hand: from now on it isn't rebuilt from the answers. */
export function setOutline(d: Draft, outline: OutlineChapter[]) {
  d.outline = outline;
  d.outlineDirty = true;
}

export function renameOutlineChapter(d: Draft, id: string, title: string) {
  setOutline(
    d,
    d.outline.map((c) => (c.id === id ? { ...c, title } : c)),
  );
}

export function deleteOutlineChapter(d: Draft, id: string) {
  setOutline(
    d,
    d.outline.filter((c) => c.id !== id),
  );
}

/** Swaps a chapter with its neighbour; false when it is already at that end. */
export function moveOutlineChapter(d: Draft, index: number, delta: -1 | 1) {
  const a = d.outline[index];
  const b = d.outline[index + delta];
  if (!a || !b) return false;
  const next = [...d.outline];
  next[index] = b;
  next[index + delta] = a;
  setOutline(d, next);
  return true;
}

export function addOutlineChapter(d: Draft) {
  setOutline(d, [...d.outline, { id: `own-${uid()}`, title: "New chapter", summary: "", icon: "note-2", sourceId: null }]);
}

export function anotherOutline(d: Draft) {
  setOutline(d, alternativeOutline(getBook(d.baseId), d.answers, d.outline));
}

/** "Write my book": chapters already written stay; everything else waits for the writer. */
export function startWriting(d: Draft) {
  d.phase = "cover";
  d.chapters = Object.fromEntries(
    d.outline.map((c): [string, ChapterState] => {
      const written = d.chapters[c.id];
      return [c.id, written?.status === "ready" ? written : { status: "waiting", progress: 0, blocks: [], chat: [] }];
    }),
  );
  d.activeChapter = d.outline[0]?.id ?? null;
  if (!d.coverChat.length) {
    d.coverChat = [aiMessage(`Here are three covers for “${d.answers.title}”. Want anything different?`)];
  }
}

// ---------------------------------------------------------------- cover

function currentCoverOptions(d: Draft) {
  return coverOptions(getBook(d.baseId), d.cover.seed, d.answers);
}

export function pickCover(d: Draft, variant: number) {
  d.cover.variant = variant;
}

export function newCovers(d: Draft) {
  const options = currentCoverOptions(d);
  // A topic of your own: pictures drawn for a mood, not for this book; another mood changes the book's colours.
  const byMood = options.some((o) => o.mood);
  const drawn = options.every((o) => o.layout === "art");
  d.cover.seed += 1;
  d.coverChat.push(
    aiMessage(
      byMood
        ? "Here are three pictures from other moods. Pick one and its colours become your book's."
        : drawn
          ? "Here are three new pictures for your cover."
          : "Here are the same three designs in other moods. Pick one and its colours become your book's.",
    ),
  );
}

export function addCoverMessage(d: Draft, text: string, meta: string) {
  d.coverChat.push({ id: uid(), from: "user", text, meta });
}

/** The cover chat's reply: the change applied, or a hint at what it can do. */
export function requestCoverEdit(d: Draft, text: string) {
  const res = applyCoverEdit(d.cover, text, currentCoverOptions(d).length);
  if (res.ok) d.cover = res.next;
  d.coverChat.push(aiMessage(res.ok ? res.reply : res.coach));
}

/** "Use this cover": a cover picked in another mood makes that mood the book's palette everywhere. */
export function chooseCover(d: Draft) {
  d.answers.mood = currentCoverOptions(d)[d.cover.variant]?.mood ?? d.answers.mood;
  d.phase = "book";
}

// ---------------------------------------------------------------- writing

export type WritingEvent = { type: "started" | "ready" | "failed"; chapterId: string; index: number };

/**
 * One step of the simulated writing: starts the next waiting chapter, or moves the one being written
 * `dtSeconds` further. `failChapterId` (the demo's "fail the next chapter") fails that chapter halfway.
 */
export function advanceWriting(d: Draft, dtSeconds: number, failChapterId: string | null): WritingEvent[] {
  const target = writingTarget(d);
  if (!target) return [];
  const { chapter, index, state: s } = target;
  if (!target.writing) {
    s.status = "writing";
    s.progress = 0;
    s.blocks = chapterBlocks(getBook(d.baseId), chapter, index, d.answers, d.outline);
    if (d.follow) d.activeChapter = chapter.id;
    return [{ type: "started", chapterId: chapter.id, index }];
  }
  s.progress = Math.min(1, s.progress + dtSeconds / chapterSeconds(d, index));
  if (failChapterId === chapter.id && s.progress >= 0.55) {
    s.status = "failed";
    s.progress = 0;
    return [{ type: "failed", chapterId: chapter.id, index }];
  }
  if (s.progress >= 1) {
    s.status = "ready";
    if (!s.chat.length) s.chat.push(readyMessage(index));
    return [{ type: "ready", chapterId: chapter.id, index }];
  }
  return [];
}

const readyMessage = (i: number) => aiMessage(`Chapter ${i + 1} is ready. Anything you'd like to change?`);

/** "Skip wait" in the demo panel: everything that's waiting or being written is done at once. */
export function finishAll(d: Draft) {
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

/** Failed chapters go back in line; the reader opens the first and follows the writing again. */
export function retryChapters(d: Draft, ids: string[]) {
  ids.forEach((id) => {
    const s = d.chapters[id];
    if (!s) return;
    s.status = "waiting";
    s.progress = 0;
  });
  d.activeChapter = ids[0] ?? d.activeChapter;
  d.follow = true;
}

export function retryChapter(d: Draft, id: string) {
  retryChapters(d, [id]);
}

/** Drops a chapter from the book and opens the one before it (or the cover). */
export function removeChapter(d: Draft, id: string) {
  const index = d.outline.findIndex((c) => c.id === id);
  d.outline = d.outline.filter((c) => c.id !== id);
  delete d.chapters[id];
  d.activeChapter = d.outline[Math.max(0, index - 1)]?.id ?? "cover";
}

export function finishBook(d: Draft, now = Date.now()) {
  d.phase = "done";
  d.finishedAt = now;
}

// ---------------------------------------------------------------- reading and editing chapters

export function selectChapter(d: Draft, id: string) {
  d.activeChapter = id;
  // Following the writing resumes only when the user opens the chapter being written.
  d.follow = d.chapters[id]?.status === "writing";
}

export function saveChapterText(d: Draft, id: string, blocks: Block[]) {
  const s = d.chapters[id];
  if (s) s.blocks = blocks;
}

export function addUserMessage(d: Draft, chapterId: string, text: string, meta: string) {
  d.chapters[chapterId]?.chat.push({ id: uid(), from: "user", text, meta });
}

export interface ChapterEditRequest {
  chapterId: string;
  /** The draft the request was made in; a reply that lands after the book was replaced is dropped. */
  draftId: string;
  text: string;
  /** Demo: this edit fails. */
  fail: boolean;
}

/**
 * The editor's reply to a chat request: a proposed version to compare (returns true), or a coaching
 * message. A story sent in the chat becomes the book's "Your touch" too, so it isn't asked for again.
 */
export function applyChapterEdit(d: Draft, { chapterId, draftId, text, fail }: ChapterEditRequest): boolean {
  const s = d.chapters[chapterId];
  // The book was replaced or the chapter removed while the reply was "being written".
  if (!s || d.id !== draftId) return false;
  if (fail) {
    s.chat.push(aiMessage("That change didn't work. Your chapter is unchanged — try again or ask for something else."));
    return false;
  }
  const book = getBook(d.baseId);
  const index = d.outline.findIndex((c) => c.id === chapterId);
  const sourceId = d.outline[index]?.sourceId;
  const source = book.chapters.find((c) => c.id === sourceId) ?? cycle(book.chapters, Math.max(index, 0));
  const lastAi = [...s.chat].reverse().find((m) => m.from === "ai");
  const res = applyEdit(s.blocks, text, {
    source,
    touch: d.answers.touch.trim(),
    illustration: EDIT_ILLUSTRATIONS[d.baseId] ?? MOODS[d.answers.mood].image,
    kind: kindOf(d.answers.genre),
    awaitingStory: lastAi?.text === ASK_STORY,
  });
  if (!res.ok) {
    s.chat.push(aiMessage(res.coach, res.suggestions));
    return false;
  }
  if (res.kinds.includes("story-added") && !d.answers.touch.trim()) d.answers.touch = text;
  s.pending = { blocks: res.blocks, request: text };
  s.chat.push(aiMessage(`${res.reply} Compare on the left and keep the version you like.`));
  return true;
}

/** Keep new / Keep original. */
export function resolvePending(d: Draft, chapterId: string, keep: boolean) {
  const s = d.chapters[chapterId];
  if (!s?.pending) return;
  if (keep) s.blocks = s.pending.blocks;
  s.pending = undefined;
  s.chat.push(aiMessage(keep ? "Kept the new version." : "Kept your original. Nothing changed."));
}

/** Thumbs toggle; the first thumbs-down asks what should change. */
export function rateChapter(d: Draft, chapterId: string, rating: "up" | "down") {
  const s = d.chapters[chapterId];
  if (!s) return;
  s.rating = s.rating === rating ? undefined : rating;
  if (s.rating === "down" && !s.chat.some((m) => m.text.startsWith("Sorry it missed"))) {
    s.chat.push(aiMessage("Sorry it missed. What should change?", ["Simpler", "More examples", "Shorter"]));
  }
}
