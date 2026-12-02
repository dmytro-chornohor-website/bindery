import { bookPages, chapterImage, coverPick, getBook, wordsIn } from "@/lib/book";
import { kickerOf, type Draft } from "./draft";
import { must } from "./invariant";
import type { SharedBook } from "./share";

/** Words and pages of the finished book, as they come out in the A5 PDF. */
export function bookStats(book: SharedBook) {
  const words = book.chapters.reduce((n, c) => n + wordsIn(c.blocks), 0);
  const chapters = book.chapters.map((c) => ({ blocks: c.blocks, hasImage: !!c.image }));
  const pages = bookPages(chapters, book.style, !!(book.author || book.photo));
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
    chapters: d.outline.flatMap((c) => {
      const s = d.chapters[c.id];
      return s?.status === "ready" ? [{ title: c.title, blocks: s.blocks, image: chapterImage(book, c) }] : [];
    }),
  };
}

/** An example book, as a reader would see it (Welcome → "See what you'll get"). */
export function exampleShared(id: string): SharedBook {
  const book = getBook(id);
  const t = must(book.titleOptions[0], `example book "${id}" has no title`);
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
