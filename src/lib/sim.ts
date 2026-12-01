/**
 * The simulated "AI". Pure functions only — no timers, no storage — so everything here is unit-tested.
 * Real product: these calls would go to a language model. The prototype uses fully written books
 * (src/content/books) and fills the user's own words into them.
 */
import { EXAMPLE_BOOKS, TEMPLATES } from "@/content/books";
import { MOODS_BY_KIND } from "@/content/catalog";
import type { IconName } from "@/components/ui/icon-paths";
import type { Block, BookKind, BookStyle, LengthId, MoodId, ReaderAge, SourceBook, TitleOption } from "./types";

export interface Answers {
  idea: string;
  kind: BookKind;
  kindOverridden: boolean;
  audience: string;
  outcome: string;
  genre: string;
  hero: string;
  readerAge: ReaderAge;
  mood: MoodId;
  length: LengthId;
  touch: string;
  include: string[];
  exclude: string[];
  title: string;
  subtitle: string;
  author: string;
}

// ---------------------------------------------------------------- book type

const STORY_WORDS =
  /\b(story|stories|novel|novella|tale|fairy|bedtime|fable|mystery|romance|thriller|fantasy|adventure|sci-?fi|saga|poem|poems|plot|character|detective|dragon|princess|wizard|ghost|once upon)\b/i;
const GUIDE_WORDS =
  /\b(how|guide|tips|basics|learn|learning|beginners?|recipes?|plan|planning|start|starting|manual|handbook|course|steps|ways|money|budget|habits?|workout|garden|gardening|cook|cooking|business|career|skills?|lessons|explained)\b/i;

export interface KindGuess {
  kind: BookKind;
  /** True when the idea gives a clear signal; otherwise we still guess "guide" but don't claim it loudly. */
  confident: boolean;
}

export function detectKind(idea: string): KindGuess {
  const text = idea.trim();
  if (!text) return { kind: "guide", confident: false };
  const story = STORY_WORDS.test(text);
  const guide = GUIDE_WORDS.test(text);
  if (story && !guide) return { kind: "story", confident: true };
  if (guide && !story) return { kind: "guide", confident: true };
  if (story && guide) {
    // "a story about learning to cook" — the noun that comes first usually wins.
    const s = text.search(STORY_WORDS);
    const g = text.search(GUIDE_WORDS);
    return { kind: s <= g ? "story" : "guide", confident: false };
  }
  return { kind: "guide", confident: false };
}

/** "cooking" is too vague to make a good book — coach, don't block. */
export function isVague(idea: string) {
  const words = idea.trim().split(/\s+/).filter(Boolean);
  return words.length > 0 && words.length < 3;
}

// ---------------------------------------------------------------- base book

const EXAMPLE_HINTS: Record<string, RegExp> = {
  dinner: /\b(weeknight|dinners?)\b/i,
  freelance: /\bfreelanc/i,
  lighthouse: /\blighthouse/i,
  kite: /\bkite\b/i,
};

/** A mood that fits a custom idea (a garden reads fresh, a bedtime story playful); null when nothing stands out. */
const MOOD_HINTS: [RegExp, MoodId][] = [
  [/\b(garden|plant|grow|hik|outdoor|nature|yoga|health|fit|run|walk|travel|trip)/i, "fresh"],
  [/\b(kid|child|bedtime|toddler|bunny|dragon|magic|fairy)/i, "playful"],
  [/\b(murder|mystery|ghost|war|night|dark|thriller|crime|storm)/i, "dark"],
  [/\b(start-?up|launch|sell|sales|market|pitch|sport|race)/i, "bold"],
  [/\b(money|budget|calm|mind|sleep|meditat|minimal|declutter|retire)/i, "calm"],
  [/\b(cook|bak|food|recipe|kitchen|family|home|grandm)/i, "warm"],
];
export function moodForIdea(idea: string, kind: BookKind): MoodId | null {
  const allowed = MOODS_BY_KIND[kind];
  const hit = MOOD_HINTS.find(([rx, mood]) => rx.test(idea) && allowed.includes(mood));
  return hit ? hit[1] : null;
}

export function findBaseBook(idea: string, kind: BookKind): SourceBook {
  const text = idea.trim().toLowerCase();
  const exact = EXAMPLE_BOOKS.find((b) => b.idea.toLowerCase() === text);
  if (exact) return exact;
  const hinted = EXAMPLE_BOOKS.find((b) => b.kind === kind && EXAMPLE_HINTS[b.id]?.test(text));
  return hinted ?? TEMPLATES[kind];
}

export function getBook(id: string): SourceBook {
  return EXAMPLE_BOOKS.find((b) => b.id === id) ?? (id === "story-template" ? TEMPLATES.story : TEMPLATES.guide);
}

// ---------------------------------------------------------------- filling the user's words

/** "Starting a vegetable garden — for small balconies" → "starting a vegetable garden" */
export function topicFrom(idea: string) {
  let t = idea.trim().split(/\s+[—–-]\s+|[:;.!?\n]/)[0] ?? "";
  t = t.replace(/^(a |an )?(book|guide|novel|story)\s+(about|on)\s+/i, "");
  t = t.replace(/^(i want to write |i'd like to write |write )/i, "");
  t = t.replace(/^how to\s+/i, "");
  t = t.replace(/\s+/g, " ").trim();
  if (!t) return "your idea";
  // keep acronyms and proper nouns (e.g. "AI", "Lisbon"), lowercase only the first letter of a normal word
  return /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
}

const SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "with"]);

export function titleCase(s: string) {
  return s
    .split(" ")
    .map((w, i) => (i > 0 && SMALL_WORDS.has(w.toLowerCase()) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** For titles only: "starting a vegetable garden on a small balcony" → "starting a vegetable garden". */
export function titleTopic(idea: string) {
  const topic = topicFrom(idea);
  const cut = topic.split(/\s+(?:on|for|in|with|at|when|while|without|using)\s+/i)[0];
  return cut.split(/\s+/).length >= 2 ? cut : topic;
}

export function fill(text: string, a: Pick<Answers, "idea" | "audience" | "outcome" | "hero">) {
  const topic = topicFrom(a.idea);
  // {short}: the core of the topic, for chapter lines ("starting a vegetable garden", not "... on a small balcony").
  const short = titleTopic(a.idea);
  const audience = a.audience.trim() ? a.audience.trim().replace(/^./, (c) => c.toLowerCase()) : "beginners";
  const outcome = a.outcome.trim() ? a.outcome.trim().replace(/^./, (c) => c.toLowerCase()) : "get started with confidence";
  const hero = a.hero.trim() || "Nora";
  return text
    .replaceAll("{Short}", capitalize(short))
    .replaceAll("{short}", short)
    .replaceAll("{Topic}", capitalize(topic))
    .replaceAll("{topic}", topic)
    .replaceAll("{audience}", audience)
    .replaceAll("{outcome}", outcome)
    .replaceAll("{hero}", hero)
    .replaceAll("{Hero}", capitalize(hero));
}

export function fillBlock(block: Block, a: Answers): Block {
  switch (block.type) {
    case "p":
    case "h":
    case "quote":
    case "author":
      return { ...block, text: fill(block.text, a) };
    case "tip":
      return { ...block, title: fill(block.title, a), text: fill(block.text, a) };
    case "list":
      return { ...block, items: block.items.map((i) => fill(i, a)) };
    default:
      return block;
  }
}

// ---------------------------------------------------------------- titles

export function titleOptions(book: SourceBook, a: Answers): TitleOption[] {
  // Titles use the short core of the topic, so they stay cover-length.
  const short = { ...a, idea: titleTopic(a.idea) };
  return book.titleOptions.map((o) => ({
    title: book.template ? titleCase(fill(o.title, short)) : o.title,
    subtitle: fill(o.subtitle, a),
  }));
}

export function kickerFor(book: SourceBook, a: Answers) {
  if (!book.template) return book.kicker;
  if (a.kind === "story" && a.readerAge === "kids") return "A bedtime story";
  if (a.kind === "story" && a.genre.trim()) return `A ${a.genre.trim().toLowerCase()} story`.replace("story story", "story");
  return book.kicker;
}

// ---------------------------------------------------------------- outline

export interface OutlineChapter {
  id: string;
  title: string;
  summary: string;
  icon: IconName;
  /** Source chapter the text comes from; null for a chapter the user added. */
  sourceId: string | null;
}

export const LENGTHS: Record<LengthId, { label: string; pages: string; minutes: string; icon: IconName }> = {
  short: { label: "Short", pages: "~20 pages", minutes: "about 1 min to write", icon: "note-2" },
  medium: { label: "Medium", pages: "~60 pages", minutes: "about 2 min to write", icon: "book" },
  long: { label: "Long", pages: "~200 pages · novel", minutes: "first chapters in 2 min", icon: "book-saved" },
};

export function buildOutline(book: SourceBook, a: Answers): OutlineChapter[] {
  return book.chapters
    .filter((c) => (a.length === "long" ? true : a.length === "medium" ? !c.longOnly : !c.optional && !c.longOnly))
    .map((c) => ({
      id: c.id,
      title: fill(c.title, a),
      summary: fill(c.summary, a),
      icon: c.icon,
      sourceId: c.id,
    }));
}

/** "Another outline": same chapters, a different angle — reorders the middle and swaps in the optional ones. */
export function alternativeOutline(book: SourceBook, a: Answers, current: OutlineChapter[]): OutlineChapter[] {
  const all = book.chapters.map((c) => ({
    id: c.id,
    title: fill(c.title, a),
    summary: fill(c.summary, a),
    icon: c.icon,
    sourceId: c.id,
  }));
  const used = new Set(current.map((c) => c.sourceId));
  const unused = all.filter((c) => !used.has(c.sourceId));
  const first = current[0];
  const last = current[current.length - 1];
  const middle = current.slice(1, -1).reverse();
  if (unused.length) middle.splice(Math.min(1, middle.length), 1, unused[0]);
  return [first, ...middle, last].filter(Boolean);
}

/** Paste my own outline: one chapter per non-empty line ("1. Title — summary" works too). */
export const CHAPTER_TITLE_MAX = 80;

export function parseOutline(text: string, book: SourceBook): OutlineChapter[] {
  const icons = book.chapters.map((c) => c.icon);
  return text
    .split("\n")
    .map((l) => l.replace(/^\s*(\d+[.)]|[-*•])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 20)
    .map((line, i) => {
      const [title, ...rest] = line.split(/\s+[—–-]\s+/);
      return {
        id: `own-${i}-${Math.random().toString(36).slice(2, 7)}`,
        // Same limits as renaming a chapter by hand.
        title: title.trim().slice(0, CHAPTER_TITLE_MAX),
        summary: rest.join(" — ").trim().slice(0, 120),
        icon: icons[i % icons.length],
        sourceId: book.chapters[i % book.chapters.length]?.id ?? null,
      };
    });
}

// ---------------------------------------------------------------- chapter text

export function wordsIn(blocks: Block[]) {
  return blocks.reduce(
    (n, b) => n + ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "").split(/\s+/).filter(Boolean).length,
    0,
  );
}

/**
 * Share of a page the chapter illustration takes in the A5 PDF, measured against real renders:
 * the Rich picture pushes most of a page of text along, the Classic vignette a little.
 */
export const ART_PAGES: Record<BookStyle, number> = { rich: 0.85, classic: 0.17, plain: 0 };

/** Pages a chapter fills in the A5 PDF (~170 words a page, each chapter starts on a new page). */
export function chapterPages(blocks: Block[], style: BookStyle = "plain", hasImage = false) {
  return Math.max(1, Math.ceil(wordsIn(blocks) / 170 + (hasImage ? ART_PAGES[style] : 0)));
}

/** What a book of this length would really come to: front matter + every chapter as written + about the author. */
export function plannedPages(book: SourceBook, a: Answers, length: LengthId, style: BookStyle = "rich") {
  const answers = { ...a, length };
  const outline = buildOutline(book, answers);
  return (
    3 +
    outline.reduce(
      (n, ch, i) => n + chapterPages(chapterBlocks(book, ch, i, answers, outline), style, !!chapterImage(book, ch)),
      0,
    ) +
    (a.author.trim() ? 1 : 0)
  );
}

/** The illustration drawn for an outline chapter, if its source chapter has one. */
export function chapterImage(book: SourceBook, ch: Pick<OutlineChapter, "sourceId">) {
  return book.chapters.find((c) => c.id === ch.sourceId)?.image;
}

/** Drops anything that mentions a "Leave out" topic; the author's own words are never touched. */
function leaveOut(blocks: Block[], exclude: string[]): Block[] {
  const terms = exclude.map((t) => t.trim().toLowerCase()).filter((t) => t.length > 2);
  if (!terms.length) return blocks;
  const hits = (text: string) => terms.some((t) => text.toLowerCase().includes(t));
  return blocks.flatMap((b): Block[] => {
    if (b.type === "author" || b.type === "image") return [b];
    if (b.type === "list") {
      const items = b.items.filter((i) => !hits(i));
      return items.length ? [{ ...b, items }] : [];
    }
    if (b.type === "tip") return hits(b.title + " " + b.text) ? [] : [b];
    return hits(b.text) ? [] : [b];
  });
}

export function chapterBlocks(
  book: SourceBook,
  ch: OutlineChapter,
  index: number,
  a: Answers,
  outline: OutlineChapter[],
): Block[] {
  const source = book.chapters.find((c) => c.id === ch.sourceId) ?? book.chapters[index % book.chapters.length];
  const blocks = source.blocks.map((b) => fillBlock(b, a));
  // Longer books go deeper: every chapter gets its worked example.
  if (a.length !== "short" && source.extraExample) {
    const lastP = blocks.map((b) => b.type).lastIndexOf("p");
    blocks.splice(lastP >= 0 ? lastP : blocks.length, 0, fillBlock(source.extraExample, a));
  }
  // The author's own story goes in verbatim, as in the design ("From the author"):
  // into the chapter that mentions one of the "must include" items, or the second chapter.
  const touch = a.touch.trim();
  if (touch) {
    const target = touchChapterIndex(outline, a);
    if (index === target) {
      const at = Math.min(1, blocks.length);
      blocks.splice(at, 0, { type: "author", text: touch });
    }
  }
  return leaveOut(blocks, a.exclude);
}

/** Which chapter of the book as outlined gets the author's story: the first that mentions a "must include" item, else the second. */
export function touchChapterIndex(outline: OutlineChapter[], a: Answers) {
  const words = a.include.flatMap((i) => i.toLowerCase().split(/\W+/)).filter((w) => w.length > 3);
  const chapters = outline;
  const hit = chapters.findIndex((c) => {
    const text = (c.title + " " + c.summary).toLowerCase();
    return words.some((w) => text.includes(w));
  });
  return hit >= 0 ? hit : Math.min(1, chapters.length - 1);
}

// ---------------------------------------------------------------- chapter editor ("tell AI what to change")

export type EditResult =
  { ok: true; blocks: Block[]; reply: string; kinds: string[] } | { ok: false; coach: string; suggestions: string[] };

export const QUICK_EDITS = ["Shorter", "Simpler", "More examples", "Add an illustration"] as const;

interface EditContext {
  source: { extraExample: Block; simplerOpening: string };
  touch: string;
  illustration: string;
  kind?: BookKind;
  /** The editor just asked for the author's story: this message is that story. */
  awaitingStory?: boolean;
}

export const ASK_STORY = "I don't have your story yet. Type or dictate it here and I'll add it in your words.";

const RX = {
  shorter: /\b(shorter|shorten|cut it|trim|too long|less text|condense|tighter)\b/i,
  simpler: /\b(simpler|simple|easier|plain(er)?|clearer|less jargon)\b/i,
  examples: /\b(examples?|more detail|concrete|specific)\b/i,
  illustration: /\b(illustration|picture|image|photo|drawing|art)\b/i,
  author: /\b(my (own )?(story|words|tip|note)|grandma|grandmother|from me|from the author|my soup|personal)\b/i,
  remove:
    /\b(drop|remove|delete|cut|lose|get rid of|without)\b\s+(?:the\s+)?(?:bit|part|section|paragraph)?\s*(?:about|on)?\s*([\w'-]+)/i,
  tone: /\b(friendl(y|ier)|warm(er)?|funn(y|ier)|lighter|tone|casual|formal)\b/i,
  list: /\b(list|checklist|shopping)\b/i,
};

const WARM_NOTE = "If this feels like a lot, that's completely normal.";

const VAGUE = /^(make it )?(better|good|great|nicer|improve( it)?|fix( it)?|change( it)?|redo( it)?|again)\.?$/i;

function firstParagraphIndex(blocks: Block[]) {
  return blocks.findIndex((b) => b.type === "p");
}

export function applyEdit(blocks: Block[], request: string, ctx: EditContext): EditResult {
  const text = request.trim();
  const coach = {
    ok: false as const,
    coach: "Tell me what to change and I'll do it. For example: shorter, add an example, or a friendlier tone.",
    suggestions: ["Shorter", "More examples", "Friendlier tone"],
  };
  if (!text || VAGUE.test(text)) return coach;

  // Answering "send me your story": anything that isn't a recognisable command is the story itself, word for word.
  // A story naturally mentions "grandma" or "my words", so the author pattern doesn't count as a command here.
  const isCommand = Object.entries(RX).some(([key, rx]) => key !== "author" && rx.test(text));
  if (ctx.awaitingStory && !isCommand && text.split(/\s+/).length >= 4 && !blocks.some((b) => b.type === "author")) {
    const next = blocks.map((b) => ({ ...b })) as Block[];
    next.splice(Math.max(1, firstParagraphIndex(next) + 1), 0, { type: "author", text });
    return {
      ok: true,
      blocks: next,
      reply: "Done — your story is in, word for word, as a “From the author” note.",
      kinds: ["author", "story-added"],
    };
  }

  let next = blocks.map((b) => ({ ...b })) as Block[];
  const done: string[] = [];
  const kinds: string[] = [];

  const removeMatch = text.match(RX.remove);
  if (removeMatch) {
    const word = removeMatch[2].toLowerCase().replace(/s$/, "");
    if (word.length > 2) {
      const before = next.length;
      next = next.filter(
        (b) => !(b.type === "p" && b.text.toLowerCase().includes(word)) || next.filter((x) => x.type === "p").length <= 2,
      );
      if (next.length < before) {
        done.push(`the bit about ${removeMatch[2]} is gone`);
        kinds.push("remove");
      } else {
        done.push(`I couldn't find anything about ${removeMatch[2]}, so nothing was removed`);
      }
    }
  }

  // No story yet: do the rest of the request, then ask for it (a combined request must not lose its other half).
  let needStory = false;
  if (RX.author.test(text)) {
    if (ctx.touch && !next.some((b) => b.type === "author")) {
      const at = Math.max(1, firstParagraphIndex(next) + 1);
      next.splice(at, 0, { type: "author", text: ctx.touch });
      done.push("your story is in as a “From the author” note");
      kinds.push("author");
    } else if (!ctx.touch) {
      needStory = true;
    }
  }

  if (RX.shorter.test(text)) {
    let pCount = 0;
    next = next.filter((b) => {
      if (b.type === "quote") return false;
      if (b.type !== "p") return true;
      pCount += 1;
      return pCount === 1 || pCount % 2 === 0;
    });
    done.push("it's shorter now, down to the essentials");
    kinds.push("shorter");
  }

  if (RX.simpler.test(text)) {
    const i = firstParagraphIndex(next);
    if (i >= 0) next[i] = { type: "p", text: ctx.source.simplerOpening };
    done.push("the opening is simpler, with shorter sentences");
    kinds.push("simpler");
  }

  // A warmer tone is its own change, not the "simpler" rewrite: a direct, encouraging word to the reader after the opening.
  if (RX.tone.test(text) && ctx.kind !== "story" && !next.some((b) => b.type === "p" && b.text.startsWith(WARM_NOTE))) {
    const i = firstParagraphIndex(next);
    next.splice(i + 1, 0, {
      type: "p",
      text: `${WARM_NOTE} Start with one small step tonight; the rest gets easier from there.`,
    });
    done.push("I added a warmer, encouraging word to the reader after the opening");
    kinds.push("tone");
  }

  const hasExample = next.some(
    (b) =>
      b.type === ctx.source.extraExample.type &&
      "text" in b &&
      "text" in ctx.source.extraExample &&
      b.text === ctx.source.extraExample.text,
  );
  if (RX.examples.test(text) && !hasExample) {
    const lastP = next.map((b) => b.type).lastIndexOf("p");
    next.splice(lastP >= 0 ? lastP : next.length, 0, ctx.source.extraExample);
    done.push("I added a concrete example");
    kinds.push("examples");
  }

  if (RX.illustration.test(text) && !next.some((b) => b.type === "image")) {
    const at = Math.max(1, firstParagraphIndex(next) + 1);
    next.splice(at, 0, { type: "image", src: ctx.illustration, alt: "Illustration for this chapter" });
    done.push("there's an illustration after the opening");
    kinds.push("illustration");
  }

  if (RX.list.test(text) && !kinds.includes("list")) {
    const existing = next.find((b): b is Extract<Block, { type: "list" }> => b.type === "list");
    if (existing) {
      next.push({ type: "h", text: "Quick checklist" }, { type: "list", items: existing.items });
      done.push("a short checklist closes the chapter");
      kinds.push("list");
    }
  }

  if (!kinds.length) {
    if (needStory) return { ok: false, coach: ASK_STORY, suggestions: ["Shorter", "More examples"] };
    if (done.length) return { ok: false, coach: capitalize(done.join("; ")) + ".", suggestions: ["Shorter", "More examples"] };
    const asked = text.length > 60 ? text.slice(0, 57).trimEnd() + "…" : text;
    return {
      ok: false,
      coach: `I can't do “${asked}” in this prototype yet. Closest options: make it shorter or simpler, add an example or a checklist, add your own story or an illustration.`,
      suggestions: ["Shorter", "Simpler", "More examples"],
    };
  }

  const tail = needStory ? " Send me your story and I'll add it too." : "";
  return { ok: true, blocks: next, reply: `Done — ${done.join(", and ")}.${tail}`, kinds };
}

// ---------------------------------------------------------------- cover editor

export interface CoverSettings {
  variant: number;
  brightness: number;
  titleScale: number;
  seed: number;
}

export type CoverEdit = { ok: true; next: CoverSettings; reply: string } | { ok: false; coach: string };

export function applyCoverEdit(c: CoverSettings, request: string, variantCount: number): CoverEdit {
  const t = request.toLowerCase();
  const next = { ...c };
  const done: string[] = [];
  if (/\b(bright|lighter|light|sunn)/.test(t)) {
    next.brightness = Math.min(2, c.brightness + 1);
    done.push("brighter light");
  }
  if (/\b(dark|moodier|night)/.test(t)) {
    next.brightness = Math.max(-2, c.brightness - 1);
    done.push("a darker mood");
  }
  if (/\b(bigger|larger|bold(er)?)\b.*\btitle|\btitle\b.*\b(bigger|larger)/.test(t) || /bigger title/.test(t)) {
    next.titleScale = Math.min(1.36, +(c.titleScale + 0.12).toFixed(2));
    done.push("a larger title");
  }
  if (/\b(smaller|subtle)\b/.test(t)) {
    next.titleScale = Math.max(0.76, +(c.titleScale - 0.12).toFixed(2));
    done.push("a smaller title");
  }
  if (/\b(different|another|other|new|change)\b.*\b(picture|image|cover|design|look)\b|different picture/.test(t)) {
    next.variant = (c.variant + 1) % variantCount;
    done.push("a different design");
  }
  if (!done.length) {
    return {
      ok: false,
      coach: "I can make it brighter or darker, change the title size, or try a different design. What would you like?",
    };
  }
  return { ok: true, next, reply: `Done — ${done.join(" and ")}. It's selected on the left.` };
}
