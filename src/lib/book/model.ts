import type { IconName } from "@/design/icons";

/**
 * What kind of book it is: chosen on the first step with the idea, because it shapes every word of the content.
 * The single source of truth; `kindOf` derives the coarser narrative-or-not split some logic needs.
 */
export type GenreId = "guide" | "reference" | "novel" | "children" | "memoir";
export type NovelSubgenre = "literary" | "fantasy" | "scifi" | "mystery" | "romance";
/** Derived from the genre, never stored: "story" for narrative prose (novel, children's, memoir), "guide" otherwise. */
export type BookKind = "guide" | "story";
export type MoodId = "warm" | "fresh" | "bold" | "calm" | "playful" | "dark";
export type LengthId = "short" | "medium" | "long";
export type BookStyle = "rich" | "classic" | "plain";
/** How old the children are (children's books only). */
export type ReaderAge = "toddlers" | "young" | "older";

/** One piece of chapter content. `tip` and `quote` only render in the Rich style. */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "quote"; text: string }
  /** The author's own words from "Your touch", inserted verbatim. */
  | { type: "author"; text: string }
  | { type: "image"; src: string; alt: string };

export interface SourceChapter {
  id: string;
  title: string;
  /** One short line under the title in the outline. */
  summary: string;
  icon: IconName;
  /** Only part of the book for Medium and Long lengths. */
  optional?: boolean;
  /** Only part of the book for the Long length. */
  longOnly?: boolean;
  /** Chapter illustration: a large picture in the Rich style, a small vignette in Classic. */
  image?: string;
  blocks: Block[];
  /** Used by the "More examples" edit: one extra block that fits the chapter. */
  extraExample: Block;
  /** Used by the "Simpler" edit: a plainer rewrite of the first paragraph. */
  simplerOpening: string;
}

export interface TitleOption {
  title: string;
  subtitle: string;
}

/**
 * A fully written book. Example books are used as-is; template books contain
 * placeholders ({topic}, {short}, {audience}, {outcome}, {covers}, {hero}, {setting}, {Topic}) that are
 * filled from the user's answers.
 */
export interface SourceBook {
  id: string;
  genre: GenreId;
  /** Novels only: the written opening, titles and kicker belong to this sub-genre. */
  subgenre?: NovelSubgenre;
  template?: boolean;
  /** The idea text of the matching example chip. */
  idea: string;
  kicker: string;
  titleOptions: TitleOption[];
  defaultMood: MoodId;
  /** Answers pre-filled when the example is chosen. */
  defaults: {
    audience?: string;
    outcome?: string;
    hero?: string;
    readerAge?: ReaderAge;
  };
  /** Cover illustration in /public/images, examples only. */
  coverArt?: string;
  chapters: SourceChapter[];
}

/** Everything the interview collects. */
export interface Answers {
  idea: string;
  genre: GenreId;
  subgenre: NovelSubgenre;
  /** The person picked the genre (or sub-genre) themselves: the idea no longer re-detects it. */
  genreOverridden: boolean;
  subgenreOverridden: boolean;
  /** Guide and reference: who reads it. */
  audience: string;
  /** Guide: what readers will be able to do. */
  outcome: string;
  /** Reference: what it covers. */
  covers: string;
  /** Novel and children's: the main character. Memoir: whose story it is. */
  hero: string;
  /** Memoir: the era and place. */
  setting: string;
  readerAge: ReaderAge;
  mood: MoodId;
  length: LengthId;
  touch: string;
  include: string[];
  exclude: string[];
  title: string;
  subtitle: string;
  author: string;
}

export interface GenreGuess {
  genre: GenreId;
  subgenre: NovelSubgenre;
  /** True when the idea gives a clear signal; otherwise we still guess "guide" but don't claim it loudly. */
  confident: boolean;
}

export interface OutlineChapter {
  id: string;
  title: string;
  summary: string;
  icon: IconName;
  /** Source chapter the text comes from; null for a chapter the user added. */
  sourceId: string | null;
}

export type EditResult =
  { ok: true; blocks: Block[]; reply: string; kinds: string[] } | { ok: false; coach: string; suggestions: string[] };

export type CoverLayout = "art" | "orbit" | "bands" | "type";

export interface CoverSettings {
  variant: number;
  brightness: number;
  titleScale: number;
  seed: number;
}

export type CoverEdit = { ok: true; next: CoverSettings; reply: string } | { ok: false; coach: string };
