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

/** Where a chapter falls in the PDF: its first and last page, and the page each block that starts a new one begins. */
export interface ChapterPageSpan {
  start: number;
  end: number;
  /** Block index (in the chapter's blocks) → the page that block starts. Only blocks that begin a new page. */
  breaks: Map<number, number>;
}

/**
 * Page numbers as they will print: chapters start on a new page after the front matter, and words fill pages
 * at the same rate `chapterPages` uses, so the numbers shown while reviewing agree with the page counts and the PDF.
 */
export function pageLayout(chapters: PageChapter[], style: BookStyle): ChapterPageSpan[] {
  let next = FRONT_MATTER_PAGES + 1;
  return chapters.map(({ blocks, hasImage }) => {
    const start = next;
    const breaks = new Map<number, number>();
    let used = hasImage ? ART_PAGES[style] * WORDS_PER_PAGE : 0;
    let lastPage = 0;
    blocks.forEach((block, i) => {
      const page = Math.floor(used / WORDS_PER_PAGE);
      if (i > 0 && page > lastPage) breaks.set(i, start + page);
      lastPage = page;
      used += wordsIn([block]);
    });
    const end = start + chapterPages(blocks, style, hasImage) - 1;
    next = end + 1;
    return { start, end, breaks };
  });
}
