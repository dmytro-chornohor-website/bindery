import type { CoverLayout } from "@/components/book/cover";
import { COVER_ARTS, MOOD_ARTS, MOODS_BY_KIND } from "@/content/catalog";
import type { MoodId, SourceBook } from "./types";

export interface CoverPick {
  layout: CoverLayout;
  art?: string;
  /** A topic of your own: the mood this cover belongs to; picking it makes it the book's mood. */
  mood?: MoodId;
}

/**
 * The three covers offered for a book. Books with drawn covers offer three different illustrations,
 * and each "3 new covers" (seed + 1) moves on to the next three. A topic of your own first gets the three
 * pictures drawn for its mood; each "3 new covers" then shows pictures from three other moods.
 * Options after the first set depend only on the seed, so a pick stays the same after its mood is saved.
 */
export function coverOptions(book: SourceBook, seed: number, mood?: MoodId): CoverPick[] {
  const arts = COVER_ARTS[book.id];
  if (arts?.length) return [0, 1, 2].map((i) => ({ layout: "art" as const, art: arts[(seed * 3 + i) % arts.length] }));
  const moods = MOODS_BY_KIND[book.kind];
  if (seed === 0) {
    const own = mood && moods.includes(mood) ? mood : moods[0];
    return MOOD_ARTS[own].map((art) => ({ layout: "art" as const, art, mood: own }));
  }
  return [0, 1, 2].map((i) => {
    const m = moods[(seed + i) % moods.length];
    return { layout: "art" as const, art: MOOD_ARTS[m][(seed + i) % MOOD_ARTS[m].length], mood: m };
  });
}

export function coverPick(book: SourceBook, cover: { seed: number; variant: number }, mood?: MoodId): CoverPick {
  const options = coverOptions(book, cover.seed, mood);
  return options[cover.variant % options.length];
}
