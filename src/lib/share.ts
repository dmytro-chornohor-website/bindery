import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import type { CoverSettings } from "./sim";
import { MOODS } from "@/content/catalog";
import type { Block, BookStyle, MoodId } from "./types";

/**
 * The whole finished book travels inside the link (after #), so a friend can open it on any
 * device with no server and no account. The part after # is never sent to a server.
 */
export interface SharedBook {
  v: 1;
  title: string;
  subtitle: string;
  author: string;
  kicker: string;
  mood: MoodId;
  coverArt?: string;
  layout: "art" | "orbit" | "bands" | "type";
  cover: CoverSettings;
  style: BookStyle;
  signature?: string;
  photo?: string;
  chapters: { title: string; blocks: Block[]; image?: string }[];
}

export function encodeBook(book: SharedBook) {
  return compressToEncodedURIComponent(JSON.stringify(book));
}

export function decodeBook(hash: string): SharedBook | null {
  try {
    const raw = decompressFromEncodedURIComponent(hash.replace(/^#/, ""));
    if (!raw) return null;
    const data = JSON.parse(raw) as SharedBook;
    if (!isBook(data)) return null;
    // Only our own cover pictures: a link can't point the cover at some other file.
    if (data.coverArt && !/^\/images\/art-[a-z]+-\d\.jpg$/.test(data.coverArt)) data.coverArt = undefined;
    if (!["art", "orbit", "bands", "type"].includes(data.layout) || (data.layout === "art" && !data.coverArt))
      data.layout = data.coverArt ? "art" : "bands";
    data.chapters = data.chapters.map((c) => ({ ...c, blocks: c.blocks.filter(isBlock) }));
    return data;
  } catch {
    return null;
  }
}

const BLOCK_TYPES = new Set(["p", "h", "list", "tip", "quote", "author", "image"]);
const isBlock = (b: unknown): b is Block =>
  !!b && typeof b === "object" && BLOCK_TYPES.has((b as Block).type) && ("text" in b || "items" in b || "src" in b);

/** A link that decodes but is missing pieces (an edited or truncated link) gets the friendly "not available" page, not a crash. */
function isBook(d: SharedBook | null): d is SharedBook {
  return (
    !!d &&
    d.v === 1 &&
    typeof d.title === "string" &&
    typeof d.author === "string" &&
    typeof d.kicker === "string" &&
    d.mood in MOODS &&
    ["rich", "classic", "plain"].includes(d.style) &&
    !!d.cover &&
    typeof d.cover.brightness === "number" &&
    typeof d.cover.titleScale === "number" &&
    Array.isArray(d.chapters) &&
    d.chapters.every((c) => c && typeof c.title === "string" && Array.isArray(c.blocks))
  );
}

/**
 * The photo and signature stay out of the link: as images they would make it tens or hundreds of thousands of
 * characters long, too long for email. They are in the PDF.
 */
export function shareUrl(book: SharedBook, origin: string) {
  const light: SharedBook = { ...book, photo: undefined, signature: undefined }; // undefined is dropped by JSON
  return `${origin}/b#${encodeBook(light)}`;
}
