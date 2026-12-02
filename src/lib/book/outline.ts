/** The chapter list, and the text each chapter of the book as outlined gets. */
import type { IconName } from "@/design/icons";
import { cycle } from "@/lib/invariant";
import { fill, fillBlock } from "./fill";
import { CHAPTER_SUMMARY_MAX, CHAPTER_TITLE_MAX, MAX_CHAPTERS } from "./limits";
import type { Answers, Block, LengthId, OutlineChapter, SourceBook } from "./model";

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
  const middle = current.slice(1, -1).reverse();
  const swapIn = unused[0];
  if (swapIn) middle.splice(Math.min(1, middle.length), 1, swapIn);
  return [current.at(0), ...middle, current.at(-1)].filter((c) => c !== undefined);
}

/** Paste my own outline: one chapter per non-empty line ("1. Title — summary" works too). */
export function parseOutline(text: string, book: SourceBook): OutlineChapter[] {
  const icons = book.chapters.map((c) => c.icon);
  return text
    .split("\n")
    .map((l) => l.replace(/^\s*(\d+[.)]|[-*•])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, MAX_CHAPTERS)
    .map((line, i) => {
      const [title = "", ...rest] = line.split(/\s+[—–-]\s+/);
      return {
        id: `own-${i}-${Math.random().toString(36).slice(2, 7)}`,
        // Same limits as renaming a chapter by hand.
        title: title.trim().slice(0, CHAPTER_TITLE_MAX),
        summary: rest.join(" — ").trim().slice(0, CHAPTER_SUMMARY_MAX),
        icon: cycle(icons, i),
        sourceId: book.chapters[i % book.chapters.length]?.id ?? null,
      };
    });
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

/** A chapter read together with a two-to-four-year-old: a few short paragraphs, then sleep. */
const TODDLER_PARAGRAPHS = 4;

export function chapterBlocks(
  book: SourceBook,
  ch: OutlineChapter,
  index: number,
  a: Answers,
  outline: OutlineChapter[],
): Block[] {
  const source = book.chapters.find((c) => c.id === ch.sourceId) ?? cycle(book.chapters, index);
  // Children's books: the reader's age sets the chapter length (read together, read aloud, first chapter books).
  const age = book.genre === "children" ? a.readerAge : null;
  let paragraphs = 0;
  const blocks = source.blocks
    .filter((b) => age !== "toddlers" || b.type !== "p" || ++paragraphs <= TODDLER_PARAGRAPHS)
    .map((b) => fillBlock(b, a));
  // Longer books go deeper: every chapter gets its worked example.
  if ((a.length !== "short" || age === "older") && age !== "toddlers" && source.extraExample) {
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
