/** Filling the user's own words into template text. */
import type { Answers, Block, SourceBook, TitleOption } from "./model";

/** "Starting a vegetable garden — for small balconies" → "starting a vegetable garden" */
export function topicFrom(idea: string) {
  let t = idea.trim().split(/\s+[—–-]\s+|[:;.!?\n]/)[0] ?? "";
  t = t.replace(
    /^(a |an |my )?(book|guide|novel|story|tale|memoir|reference|encyclopa?edia|glossary|dictionary|field guide|handbook|bedtime story|children's (story|book)|picture book|family history)\s+(about|on|of|to)\s+/i,
    "",
  );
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
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** For titles only: "starting a vegetable garden on a small balcony" → "starting a vegetable garden". */
export function titleTopic(idea: string) {
  const topic = topicFrom(idea);
  const cut = topic.split(/\s+(?:on|for|in|with|at|when|while|without|using)\s+/i)[0] ?? topic;
  return cut.split(/\s+/).length >= 2 ? cut : topic;
}

/** "A little fox" reads "a little fox" mid-sentence, "My grandmother" "my grandmother"; names stay as typed. */
const lowerArticle = (s: string) => s.replace(/^(A|An|The|My|Our)\s(?=[a-z])/, (m) => m.toLowerCase());

type FillAnswers = Pick<Answers, "idea" | "audience" | "outcome" | "hero"> &
  Partial<Pick<Answers, "genre" | "covers" | "setting">>;

export function fill(text: string, a: FillAnswers) {
  const topic = topicFrom(a.idea);
  // {short}: the core of the topic, for chapter lines ("starting a vegetable garden", not "... on a small balcony").
  const short = titleTopic(a.idea);
  const audience = a.audience.trim() ? lowerFirst(a.audience.trim()) : "beginners";
  const outcome = a.outcome.trim() ? lowerFirst(a.outcome.trim()) : "get started with confidence";
  const covers = a.covers?.trim() ? lowerFirst(a.covers.trim()) : "the words, tools and techniques beginners meet first";
  const setting = a.setting?.trim() ? lowerArticle(a.setting.trim()) : "a house I can still walk through with my eyes closed";
  const hero = lowerArticle(a.hero.trim()) || (a.genre === "memoir" ? "my family" : "Nora");
  return text
    .replaceAll("{Short}", capitalize(short))
    .replaceAll("{short}", short)
    .replaceAll("{Topic}", capitalize(topic))
    .replaceAll("{topic}", topic)
    .replaceAll("{audience}", audience)
    .replaceAll("{outcome}", outcome)
    .replaceAll("{covers}", covers)
    .replaceAll("{setting}", setting)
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

/** The line above the title on the cover: each genre's template (and each novel sub-genre) carries its own. */
export function kickerFor(book: SourceBook) {
  return book.kicker;
}
