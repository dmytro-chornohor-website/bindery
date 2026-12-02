"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Cover } from "@/components/book/cover";
import { COVER_ARTS, genreLabel, MOODS } from "@/content/catalog";
import { DUR, EASE_OUT } from "@/design/motion";
import { coverPick, getBook, LENGTHS } from "@/lib/book";
import { kickerOf, type Draft } from "@/lib/draft";

/** The calm left column on wide screens: an illustration and the book so far — its cover, title and kind. */
export function OutlineSummary({ draft }: { draft: Draft }) {
  const a = draft.answers;
  const book = getBook(draft.baseId);
  // The cover the book will start with, so the summary card already looks like the book.
  const preview = coverPick(book, { seed: 0, variant: 0 }, a);
  // A portrait illustration of this book fits the tall column; templates keep the generic one.
  const asideArt = COVER_ARTS[book.id]?.[1] ?? "/images/step-outline.jpg";
  const meta = [
    genreLabel(a.genre, a.subgenre),
    a.genre === "guide" || a.genre === "reference" ? a.audience && `for ${a.audience.toLowerCase()}` : a.hero,
    MOODS[a.mood].label.toLowerCase(),
    LENGTHS[a.length].label.toLowerCase(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <aside className="relative hidden h-panel overflow-hidden rounded-xl xl:sticky xl:top-[5.5rem] xl:block">
      <Image src={asideArt} alt="" fill sizes="32rem" priority className="object-cover object-top" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT, delay: 0.1 }}
        className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-lg bg-surface p-4 shadow-raised"
      >
        <Cover
          className="w-14 shrink-0 shadow-card"
          compact
          title={a.title}
          kicker={kickerOf(draft)}
          author={a.author}
          mood={a.mood}
          layout={preview.layout}
          art={preview.art}
          sizes="56px"
        />
        <div className="min-w-0">
          <p className="truncate font-serif text-book-title-s font-semibold text-ink">{a.title}</p>
          <p className="truncate text-body-s text-ink-2">{meta}</p>
        </div>
      </motion.div>
    </aside>
  );
}
