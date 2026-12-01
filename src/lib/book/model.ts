import type { IconName } from "@/design/icons";

export type BookKind = "guide" | "story";
export type MoodId = "warm" | "fresh" | "bold" | "calm" | "playful" | "dark";
export type LengthId = "short" | "medium" | "long";
export type BookStyle = "rich" | "classic" | "plain";
export type ReaderAge = "adults" | "teens" | "kids";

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
 * placeholders ({topic}, {audience}, {outcome}, {hero}, {setting}, {Topic}) that are
 * filled from the user's answers.
 */
export interface SourceBook {
  id: string;
  kind: BookKind;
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
    genre?: string;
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
  kind: BookKind;
  kindOverridden: boolean;
  audience: string;
  outcome: string;
  genre: string;
  hero: string;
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

export interface KindGuess {
  kind: BookKind;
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
