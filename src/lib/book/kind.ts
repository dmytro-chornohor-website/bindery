/** Which kind of book an idea asks for, and which written book it starts from. */
import { EXAMPLE_BOOKS, TEMPLATES } from "@/content/books";
import { MOODS_BY_KIND } from "@/content/catalog";
import type { BookKind, KindGuess, MoodId, SourceBook } from "./model";

const STORY_WORDS =
  /\b(story|stories|novel|novella|tale|fairy|bedtime|fable|mystery|romance|thriller|fantasy|adventure|sci-?fi|saga|poem|poems|plot|character|detective|dragon|princess|wizard|ghost|once upon)\b/i;
const GUIDE_WORDS =
  /\b(how|guide|tips|basics|learn|learning|beginners?|recipes?|plan|planning|start|starting|manual|handbook|course|steps|ways|money|budget|habits?|workout|garden|gardening|cook|cooking|business|career|skills?|lessons|explained)\b/i;

export function detectKind(idea: string): KindGuess {
  const text = idea.trim();
  if (!text) return { kind: "guide", confident: false };
  const story = STORY_WORDS.test(text);
  const guide = GUIDE_WORDS.test(text);
  if (story && !guide) return { kind: "story", confident: true };
  if (guide && !story) return { kind: "guide", confident: true };
  if (story && guide) {
    // "a story about learning to cook" — the noun that comes first usually wins.
    const s = text.search(STORY_WORDS);
    const g = text.search(GUIDE_WORDS);
    return { kind: s <= g ? "story" : "guide", confident: false };
  }
  return { kind: "guide", confident: false };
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
export function moodForIdea(idea: string, kind: BookKind): MoodId | null {
  const allowed = MOODS_BY_KIND[kind];
  const hit = MOOD_HINTS.find(([rx, mood]) => rx.test(idea) && allowed.includes(mood));
  return hit ? hit[1] : null;
}

export function findBaseBook(idea: string, kind: BookKind): SourceBook {
  const text = idea.trim().toLowerCase();
  const exact = EXAMPLE_BOOKS.find((b) => b.idea.toLowerCase() === text);
  if (exact) return exact;
  const hinted = EXAMPLE_BOOKS.find((b) => b.kind === kind && EXAMPLE_HINTS[b.id]?.test(text));
  return hinted ?? TEMPLATES[kind];
}

export function getBook(id: string): SourceBook {
  return EXAMPLE_BOOKS.find((b) => b.id === id) ?? (id === "story-template" ? TEMPLATES.story : TEMPLATES.guide);
}
