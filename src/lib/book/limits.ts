import type { BookStyle } from "./model";

/** A book needs a beginning, a middle and an end. */
export const MIN_CHAPTERS = 3;
export const MAX_CHAPTERS = 20;
/** Same limit for renaming a chapter by hand and for a pasted outline. */
export const CHAPTER_TITLE_MAX = 80;
export const CHAPTER_SUMMARY_MAX = 120;

/** The cover steps the type down for long titles; past these it can't stay readable. */
export const TEXT_LIMITS = { title: 60, subtitle: 80, author: 40 } as const;

/** A5 PDF page in the book's serif. */
export const WORDS_PER_PAGE = 170;
/** Cover, title page and contents. */
export const FRONT_MATTER_PAGES = 3;
/**
 * Share of a page the chapter illustration takes in the A5 PDF, measured against real renders:
 * the Rich picture pushes most of a page of text along, the Classic vignette a little.
 */
export const ART_PAGES: Record<BookStyle, number> = { rich: 0.85, classic: 0.17, plain: 0 };
