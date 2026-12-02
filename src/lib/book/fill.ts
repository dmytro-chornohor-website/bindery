/** Filling the user's own words into template text. */
import type { Answers, Block, SourceBook, TitleOption } from "./model";

/** "Starting a vegetable garden — for small balconies" → "starting a vegetable garden" */
export function topicFrom(idea: string) {
  let t = idea.trim().split(/\s+[—–-]\s+|[:;.!?\n]/)[0] ?? "";
  t = t.replace(/^(a |an )?(book|guide|novel|story)\s+(about|on)\s+/i, "");
  t = t.replace(/^(i want to write |i'd like to write |write )/i, "");
  t = t.replace(/^how to\s+/i, "");
  t = t.replace(/\s+/g, " ").trim();
  if (!t) return "your idea";
  // keep acronyms and proper nouns (e.g. "AI", "Lisbon"), lowercase only the first letter of a normal word
  return /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
}

const SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "with"]);

export function titleCase(s: string) {
  return s
    .split(" ")
    .map((w, i) => (i > 0 && SMALL_WORDS.has(w.toLowerCase()) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** For titles only: "starting a vegetable garden on a small balcony" → "starting a vegetable garden". */
export function titleTopic(idea: string) {
  const topic = topicFrom(idea);
  const cut = topic.split(/\s+(?:on|for|in|with|at|when|while|without|using)\s+/i)[0] ?? topic;
  return cut.split(/\s+/).length >= 2 ? cut : topic;
}

export function fill(text: string, a: Pick<Answers, "idea" | "audience" | "outcome" | "hero">) {
  const topic = topicFrom(a.idea);
  // {short}: the core of the topic, for chapter lines ("starting a vegetable garden", not "... on a small balcony").
  const short = titleTopic(a.idea);
  const audience = a.audience.trim() ? a.audience.trim().replace(/^./, (c) => c.toLowerCase()) : "beginners";
  const outcome = a.outcome.trim() ? a.outcome.trim().replace(/^./, (c) => c.toLowerCase()) : "get started with confidence";
  const hero = a.hero.trim() || "Nora";
  return text
    .replaceAll("{Short}", capitalize(short))
    .replaceAll("{short}", short)
    .replaceAll("{Topic}", capitalize(topic))
    .replaceAll("{topic}", topic)
    .replaceAll("{audience}", audience)
    .replaceAll("{outcome}", outcome)
    .replaceAll("{hero}", hero)
    .replaceAll("{Hero}", capitalize(hero));
}

export function fillBlock(block: Block, a: Answers): Block {
  switch (block.type) {
    case "p":
    case "h":
    case "quote":
    case "author":
      return { ...block, text: fill(block.text, a) };
    case "tip":
      return { ...block, title: fill(block.title, a), text: fill(block.text, a) };
    case "list":
      return { ...block, items: block.items.map((i) => fill(i, a)) };
    default:
      return block;
  }
}

// ---------------------------------------------------------------- titles

export function titleOptions(book: SourceBook, a: Answers): TitleOption[] {
  // Titles use the short core of the topic, so they stay cover-length.
  const short = { ...a, idea: titleTopic(a.idea) };
  return book.titleOptions.map((o) => ({
    title: book.template ? titleCase(fill(o.title, short)) : o.title,
    subtitle: fill(o.subtitle, a),
  }));
}

export function kickerFor(book: SourceBook, a: Answers) {
  if (!book.template) return book.kicker;
  if (a.kind === "story" && a.readerAge === "kids") return "A bedtime story";
  if (a.kind === "story" && a.genre.trim()) return `A ${a.genre.trim().toLowerCase()} story`.replace("story story", "story");
  return book.kicker;
}
