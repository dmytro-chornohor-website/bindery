import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import type { CoverSettings } from "./sim";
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
    if (data?.v !== 1 || typeof data.title !== "string" || !Array.isArray(data.chapters)) return null;
    if (!["art", "orbit", "bands", "type"].includes(data.layout)) data.layout = data.coverArt ? "art" : "bands";
    return data;
  } catch {
    return null;
  }
}

export function shareUrl(book: SharedBook, origin: string) {
  return `${origin}/b#${encodeBook(book)}`;
}
