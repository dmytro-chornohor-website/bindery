import { coverLayouts, type CoverLayout } from "@/components/book/cover";
import { COVER_ARTS, MOODS_BY_KIND } from "@/content/catalog";
import type { MoodId, SourceBook } from "./types";

export interface CoverPick {
  layout: CoverLayout;
  art?: string;
  /** Typographic covers: the mood (palette) this option is drawn in. */
  mood?: MoodId;
}

/**
 * The three covers offered for a book. Books with drawn covers offer three different illustrations,
 * and each "3 new covers" (seed + 1) moves on to the next three. Other books get the three typographic layouts:
 * first in the book's mood, then each "3 new covers" shows them in three other moods, so the options really change.
 */
export function coverOptions(book: SourceBook, seed: number, mood?: MoodId): CoverPick[] {
  const arts = COVER_ARTS[book.id];
  if (arts?.length) return [0, 1, 2].map((i) => ({ layout: "art" as const, art: arts[(seed * 3 + i) % arts.length] }));
  const moods = MOODS_BY_KIND[book.kind];
  return coverLayouts(!!book.coverArt).map((layout, i) => ({
    layout,
    art: book.coverArt,
    mood: seed === 0 || !mood ? mood : moods[(seed + i) % moods.length],
  }));
}

export function coverPick(book: SourceBook, cover: { seed: number; variant: number }): CoverPick {
  const options = coverOptions(book, cover.seed);
  return options[cover.variant % options.length];
}
