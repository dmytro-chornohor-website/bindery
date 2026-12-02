/** Which genre an idea asks for, and which written book it starts from. */
import { EXAMPLE_BOOKS, NOVELS, TEMPLATES } from "@/content/books";
import { MOODS_BY_GENRE } from "@/content/catalog";
import type { BookKind, GenreGuess, GenreId, MoodId, NovelSubgenre, SourceBook } from "./model";

/** Narrative prose or not: the one coarse split some logic needs (the editor's encouraging word, the Touch step copy). */
export function kindOf(genre: GenreId): BookKind {
  return genre === "novel" || genre === "children" || genre === "memoir" ? "story" : "guide";
}

const STORY_WORDS =
  /\b(story|stories|novel|novella|tale|fairy|bedtime|fable|mystery|romance|thriller|fantasy|adventure|sci-?fi|science fiction|saga|poem|poems|plot|character|detective|dragon|princess|wizard|ghost|once upon)\b/i;
const GUIDE_WORDS =
  /\b(how|guide|tips|basics|learn|learning|beginners?|recipes?|plan|planning|start|starting|manual|handbook|course|steps|ways|money|budget|habits?|workout|garden|gardening|cook|cooking|business|career|skills?|lessons|explained)\b/i;
/** A children's book whatever else the idea says. */
const CHILDREN_STRONG =
  /\b(bedtime|picture book|storybook|nursery|fairy ?tales?|read[- ]aloud|children'?s (story|book)|kids'? (story|book))\b/i;
/** Children, but only as the readers of a story ("a story for my daughter"), not "cooking with kids". */
const CHILDREN_WEAK = /\b(kids?|child|children|toddlers?|my (son|daughter|little one)|preschool\w*)\b/i;
const MEMOIR_STRONG =
  /\b(memoirs?|autobiograph\w*|life story|family history|family tree|my life|my childhood|growing up (in|on|with|during)|our family|ancestors?)\b/i;
/** A relative of the author's: a memoir unless the idea is clearly a how-to ("my grandmother's recipes"). */
const MEMOIR_WEAK = /\bmy (grand(mother|father|ma|pa|parents)|mother|father|mom|mum|dad|parents|family)('s)?\b/i;
const REFERENCE_WORDS =
  /\b(encyclop(a)?edi(a|as|c)|reference|glossary|dictionary|lexicon|compendium|almanac|a(-| to )z|field guide|who'?s who|key terms|terms and definitions|directory|atlas)\b/i;

const SUBGENRE_HINTS: [RegExp, NovelSubgenre][] = [
  [
    /\b(sci-?fi|science fiction|space\w*|starship|colony|planet\w*|robots?|androids?|future|cyber\w*|alien\w*|orbit\w*)\b/i,
    "scifi",
  ],
  [/\b(fantasy|dragons?|wizards?|witch\w*|magic\w*|spells?|elves|elf|quest|kingdoms?|enchant\w*|sorcer\w*)\b/i, "fantasy"],
  [/\b(myster\w*|detective|murder\w*|crime|thriller|whodunit|clues?|missing|disappear\w*|locked room|secret)\b/i, "mystery"],
  [/\b(romance|romantic|love|lovers|falls? in love|wedding|sweethearts?|first date)\b/i, "romance"],
];

/** The sub-genre a novel idea hints at; literary when nothing stands out. */
export function detectSubgenre(idea: string): NovelSubgenre {
  return SUBGENRE_HINTS.find(([rx]) => rx.test(idea))?.[1] ?? "literary";
}

/** The genre an idea reads as. Specific signals (children's, memoir, reference) win over the story-or-guide split. */
export function detectGenre(idea: string): GenreGuess {
  const text = idea.trim();
  const subgenre = detectSubgenre(text);
  const guess = (genre: GenreId, confident: boolean): GenreGuess => ({ genre, subgenre, confident });
  if (!text) return guess("guide", false);
  const story = STORY_WORDS.test(text);
  const guide = GUIDE_WORDS.test(text);
  if (CHILDREN_STRONG.test(text) || (story && CHILDREN_WEAK.test(text))) return guess("children", true);
  if (MEMOIR_STRONG.test(text) || (MEMOIR_WEAK.test(text) && !guide && subgenre === "literary")) return guess("memoir", true);
  if (REFERENCE_WORDS.test(text)) return guess("reference", true);
  if (story && !guide) return guess("novel", true);
  if (guide && !story) return guess("guide", true);
  if (story && guide) {
    // "a story about learning to cook" — the noun that comes first usually wins.
    return guess(text.search(STORY_WORDS) <= text.search(GUIDE_WORDS) ? "novel" : "guide", false);
  }
  return guess("guide", false);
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
export function moodForIdea(idea: string, genre: GenreId): MoodId | null {
  const allowed = MOODS_BY_GENRE[genre];
  const hit = MOOD_HINTS.find(([rx, mood]) => rx.test(idea) && allowed.includes(mood));
  return hit ? hit[1] : null;
}

/** The written example the idea names (same genre, and same sub-genre for a novel), else the genre's template. */
export function findBaseBook(idea: string, genre: GenreId, subgenre: NovelSubgenre = "literary"): SourceBook {
  const text = idea.trim().toLowerCase();
  const fits = (b: SourceBook) => b.genre === genre && (genre !== "novel" || b.subgenre === subgenre);
  const exact = EXAMPLE_BOOKS.find((b) => fits(b) && b.idea.toLowerCase() === text);
  if (exact) return exact;
  const hinted = EXAMPLE_BOOKS.find((b) => fits(b) && EXAMPLE_HINTS[b.id]?.test(text));
  return hinted ?? (genre === "novel" ? NOVELS[subgenre] : TEMPLATES[genre]);
}

const ALL_BOOKS: SourceBook[] = [...EXAMPLE_BOOKS, ...Object.values(TEMPLATES), ...Object.values(NOVELS)];

export function getBook(id: string): SourceBook {
  return ALL_BOOKS.find((b) => b.id === id) ?? TEMPLATES.guide;
}

/** The example book whose chip idea this is, if any. */
export function exampleFor(idea: string): SourceBook | undefined {
  return EXAMPLE_BOOKS.find((b) => b.idea === idea);
}
