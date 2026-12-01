import { coverLayouts, type CoverLayout } from "@/components/book/cover";
import { COVER_ARTS } from "@/content/catalog";
import type { SourceBook } from "./types";

export interface CoverPick {
  layout: CoverLayout;
  art?: string;
}

/**
 * The three covers offered for a book. Books with drawn covers offer three different illustrations,
 * and each "3 new covers" (seed + 1) moves on to the next three; other books get the three typographic layouts.
 */
export function coverOptions(book: SourceBook, seed: number): CoverPick[] {
  const arts = COVER_ARTS[book.id];
  if (arts?.length) return [0, 1, 2].map((i) => ({ layout: "art" as const, art: arts[(seed * 3 + i) % arts.length] }));
  return coverLayouts(!!book.coverArt).map((layout) => ({ layout, art: book.coverArt }));
}

export function coverPick(book: SourceBook, cover: { seed: number; variant: number }): CoverPick {
  const options = coverOptions(book, cover.seed);
  return options[cover.variant % options.length];
}
