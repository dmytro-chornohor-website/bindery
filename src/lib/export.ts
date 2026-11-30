import { coverLayouts } from "@/components/book/cover";
import { getBook } from "./sim";
import { kickerOf, type Draft } from "./store";
import type { SharedBook } from "./share";

const wordsIn = (blocks: SharedBook["chapters"][number]["blocks"]) =>
  blocks.reduce(
    (n, b) => n + ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "").split(/\s+/).filter(Boolean).length,
    0,
  );

/** Pages as they come out in the A5 PDF: cover, title page, contents, ~170 words a page, each chapter on a new page. */
export function bookStats(book: SharedBook) {
  const words = book.chapters.reduce((n, c) => n + wordsIn(c.blocks), 0);
  const pages =
    3 +
    book.chapters.reduce((n, c) => n + Math.max(1, Math.ceil(wordsIn(c.blocks) / 170)), 0) +
    (book.author || book.photo ? 1 : 0);
  return { words, pages };
}

/** The finished book as one plain object: used by the share link, the PDF and the reader page. */
export function toShared(d: Draft): SharedBook {
  const book = getBook(d.baseId);
  const layout = coverLayouts(!!book.coverArt)[d.cover.variant];
  return {
    v: 1,
    title: d.answers.title,
    subtitle: d.answers.subtitle,
    author: d.answers.author.trim(),
    kicker: kickerOf(d),
    mood: d.answers.mood,
    coverArt: layout === "art" ? book.coverArt : undefined,
    layout,
    cover: d.cover,
    style: d.style,
    signature: d.signature,
    photo: d.photo,
    chapters: d.outline
      .filter((c) => d.chapters[c.id]?.status === "ready")
      .map((c) => ({ title: c.title, blocks: d.chapters[c.id].blocks })),
  };
}

/** An example book, as a reader would see it (Welcome → "See what you'll get"). */
export function exampleShared(id: string): SharedBook {
  const book = getBook(id);
  const t = book.titleOptions[0];
  return {
    v: 1,
    title: t.title,
    subtitle: t.subtitle,
    author: "Made with Bindery",
    kicker: book.kicker,
    mood: book.defaultMood,
    coverArt: book.coverArt,
    layout: book.coverArt ? "art" : "orbit",
    cover: { variant: 0, brightness: 0, titleScale: 1, seed: 0 },
    style: "rich",
    chapters: book.chapters.filter((c) => !c.optional).map((c) => ({ title: c.title, blocks: c.blocks })),
  };
}
