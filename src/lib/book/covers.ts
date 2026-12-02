import { COVER_ARTS, MOOD_ARTS, MOODS_BY_GENRE } from "@/content/catalog";
import { cycle } from "@/lib/invariant";
import type { Answers, CoverLayout, GenreId, MoodId, SourceBook } from "./model";

export interface CoverPick {
  layout: CoverLayout;
  art?: string;
  /** A topic of your own: the mood this cover belongs to; picking it makes it the book's mood. */
  mood?: MoodId;
}

/**
 * Drawn cover sets that suit a topic of your own when its subject is recognisable: a baking guide gets food
 * art, a money guide the desk-and-savings art. Checked in order; the first match wins.
 */
const THEMED_ARTS: [RegExp, string][] = [
  [
    /\b(cook\w*|recipes?|bak(e|es|ing|er)|bread|sourdough|meals?|food|kitchen|dinners?|lunch|breakfast|soups?|vegan|nutrition|eat(ing)?)\b/i,
    "dinner",
  ],
  [/\b(money|budget\w*|financ\w*|invest\w*|savings?|freelanc\w*|business|income|tax(es)?|side hustle)\b/i, "freelance"],
  [/\b(sea|ocean|sail\w*|island|lighthouse|coast\w*|harbou?r|storm)\b/i, "lighthouse"],
  [/\b(bedtime|kids?|child(ren)?|moon|dreams?|sleep\w*|fairy|toddlers?)\b/i, "kite"],
];

/**
 * The drawn set for a recognisable topic, or null. The genre comes first where it has a look of its own:
 * a children's story always gets the moon-and-kite pictures; a memoir its subject's art, else the warm ones.
 */
export function themedArts(idea: string, genre?: GenreId): string[] | null {
  if (genre === "children") return COVER_ARTS.kite ?? null;
  const hit = THEMED_ARTS.find(([rx]) => rx.test(idea));
  if (hit) return COVER_ARTS[hit[1]] ?? null;
  return genre === "memoir" ? MOOD_ARTS.warm : null;
}

/**
 * The three covers offered for a book. Books with drawn covers offer three different illustrations,
 * and each "3 new covers" (seed + 1) moves on to the next three. A topic of your own first gets pictures of its
 * subject when it is recognisable (otherwise the three drawn for its mood); each "3 new covers" then shows
 * pictures from three other moods.
 * Options after the first set depend only on the seed, so a pick stays the same after its mood is saved.
 */
export function coverOptions(book: SourceBook, seed: number, answers: Partial<Pick<Answers, "mood" | "idea">> = {}): CoverPick[] {
  const { mood, idea = "" } = answers;
  const arts = COVER_ARTS[book.id];
  if (arts?.length) return [0, 1, 2].map((i) => ({ layout: "art" as const, art: cycle(arts, seed * 3 + i) }));
  const moods = MOODS_BY_GENRE[book.genre];
  const themed = themedArts(idea, book.genre);
  if (seed === 0 && themed) return [0, 1, 2].map((i) => ({ layout: "art" as const, art: cycle(themed, i) }));
  if (seed === 0) {
    const own = mood && moods.includes(mood) ? mood : cycle(moods, 0);
    return MOOD_ARTS[own].map((art) => ({ layout: "art" as const, art, mood: own }));
  }
  return [0, 1, 2].map((i) => {
    const m = cycle(moods, seed + i);
    return { layout: "art" as const, art: cycle(MOOD_ARTS[m], seed + i), mood: m };
  });
}

export function coverPick(
  book: SourceBook,
  cover: { seed: number; variant: number },
  answers: Partial<Pick<Answers, "mood" | "idea">> = {},
): CoverPick {
  const options = coverOptions(book, cover.seed, answers);
  return cycle(options, cover.variant);
}
