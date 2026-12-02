import { chapterBlocks, chapterImage, getBook, pageLayout, type ChapterPageSpan } from "@/lib/book";
import type { Draft } from "./model";

/**
 * Page numbers for every chapter of the draft, as the PDF will print them. Chapters not written yet count
 * with the text they will get, so a chapter's numbers don't jump when the ones before it finish.
 */
export function draftPageLayout(d: Draft): Map<string, ChapterPageSpan> {
  const book = getBook(d.baseId);
  const chapters = d.outline.map((ch, i) => {
    const written = d.chapters[ch.id]?.blocks;
    return {
      blocks: written?.length ? written : chapterBlocks(book, ch, i, d.answers, d.outline),
      hasImage: !!chapterImage(book, ch),
    };
  });
  const spans = pageLayout(chapters, d.style);
  return new Map(d.outline.flatMap((ch, i) => (spans[i] ? [[ch.id, spans[i]] as const] : [])));
}
