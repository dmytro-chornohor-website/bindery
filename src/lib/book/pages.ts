/** Page estimates for the A5 PDF, shared by the Details and Outline steps and the finished book. */
import { ART_PAGES, FRONT_MATTER_PAGES, WORDS_PER_PAGE } from "./limits";
import type { Answers, Block, BookStyle, LengthId, OutlineChapter, SourceBook } from "./model";
import { buildOutline, chapterBlocks, chapterImage } from "./outline";

export function wordsIn(blocks: Block[]) {
  return blocks.reduce(
    (n, b) => n + ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "").split(/\s+/).filter(Boolean).length,
    0,
  );
}

/** Pages a chapter fills in the A5 PDF (each chapter starts on a new page). */
export function chapterPages(blocks: Block[], style: BookStyle = "plain", hasImage = false) {
  return Math.max(1, Math.ceil(wordsIn(blocks) / WORDS_PER_PAGE + (hasImage ? ART_PAGES[style] : 0)));
}

export interface PageChapter {
  blocks: Block[];
  hasImage: boolean;
}

/** The whole book: front matter, every chapter, and an "About the author" page when there is one. */
export function bookPages(chapters: PageChapter[], style: BookStyle, hasAboutPage: boolean) {
  return (
    FRONT_MATTER_PAGES + chapters.reduce((n, c) => n + chapterPages(c.blocks, style, c.hasImage), 0) + (hasAboutPage ? 1 : 0)
  );
}

/** Pages for an outline as it would be written: per chapter, and for the whole book. */
export function outlinePages(book: SourceBook, a: Answers, outline: OutlineChapter[], style: BookStyle) {
  const chapters = outline.map((chapter, i) => {
    const blocks = chapterBlocks(book, chapter, i, a, outline);
    const hasImage = !!chapterImage(book, chapter);
    return { chapter, blocks, hasImage, pages: chapterPages(blocks, style, hasImage) };
  });
  return {
    /** The outline's chapters, in order, each with its page count. */
    perChapter: chapters.map(({ chapter, pages }) => ({ chapter, pages })),
    total: bookPages(chapters, style, !!a.author.trim()),
  };
}

/** What a book of this length would really come to, from the text it would get. */
export function plannedPages(book: SourceBook, a: Answers, length: LengthId, style: BookStyle = "rich") {
  const answers = { ...a, length };
  return outlinePages(book, answers, buildOutline(book, answers), style).total;
}
