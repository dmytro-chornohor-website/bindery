import { coverPick } from "./covers";
import { chapterImage, chapterPages, getBook, wordsIn } from "./sim";
import { kickerOf, type Draft } from "./store";
import type { SharedBook } from "./share";

/** Pages as they come out in the A5 PDF: cover, title page, contents, ~170 words a page, each chapter on a new page. */
export function bookStats(book: SharedBook) {
  const words = book.chapters.reduce((n, c) => n + wordsIn(c.blocks), 0);
  const pages =
    3 +
    book.chapters.reduce((n, c) => n + chapterPages(c.blocks, book.style, !!c.image), 0) +
    (book.author || book.photo ? 1 : 0);
  return { words, pages };
}

/** The finished book as one plain object: used by the share link, the PDF and the reader page. */
export function toShared(d: Draft): SharedBook {
  const book = getBook(d.baseId);
  const pick = coverPick(book, d.cover, d.answers.mood);
  const layout = pick.layout;
  return {
    v: 1,
    title: d.answers.title,
    subtitle: d.answers.subtitle,
    author: d.answers.author.trim(),
    kicker: kickerOf(d),
    mood: d.answers.mood,
    coverArt: layout === "art" ? pick.art : undefined,
    layout,
    cover: d.cover,
    style: d.style,
    signature: d.signature,
    photo: d.photo,
    chapters: d.outline
      .filter((c) => d.chapters[c.id]?.status === "ready")
      .map((c) => ({ title: c.title, blocks: d.chapters[c.id].blocks, image: chapterImage(book, c) })),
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
    chapters: book.chapters
      .filter((c) => !c.optional && !c.longOnly)
      .map((c) => ({ title: c.title, blocks: c.blocks, image: c.image })),
  };
}
