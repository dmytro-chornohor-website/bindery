"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { BlockView, ChapterHeaderArt, PageBreak } from "@/components/book/chapter-view";
import { pageLayout, shows } from "@/lib/book";
import { Cover } from "@/components/book/cover";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { track } from "@/lib/analytics";
import { exampleShared } from "@/lib/export";
import { DUR, EASE_OUT } from "@/design/motion";
import { cn } from "@/lib/cn";
import { usePdfDownload } from "@/lib/pdf-download";
import { decodeBook, type SharedBook } from "@/lib/share";
import { ListenBar, ListenButton, useReadAloud } from "./read-aloud";

/** The paragraph being read aloud: a soft butter mark, like a finger following the line. */
const SAYING = "-mx-3 rounded-md bg-tint-butter px-3 transition-colors duration-base";

type State = { kind: "loading" } | { kind: "broken" } | { kind: "ok"; book: SharedBook };

function readHash(): State {
  const hash = window.location.hash.slice(1);
  if (!hash) return { kind: "broken" };
  const exampleId = hash.match(/^example=(dinner|freelance|lighthouse|kite)$/)?.[1];
  if (exampleId) return { kind: "ok", book: exampleShared(exampleId) };
  const book = decodeBook(hash);
  return book ? { kind: "ok", book } : { kind: "broken" };
}

/** The page a friend opens from a shared link: cover → contents → chapters. Works on phones. */
export function Reader() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    const load = () => {
      const s = readHash();
      setState(s);
      if (s.kind === "ok") {
        document.title = `${s.book.title} · Bindery`;
        track("shared_book_opened", { chapters: s.book.chapters.length });
      }
    };
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);

  if (state.kind === "loading") return <div className="min-h-dvh" aria-busy="true" />;

  if (state.kind === "broken") {
    return (
      <main className="grid min-h-dvh place-items-center px-6">
        <div className="max-w-[27.5rem] rounded-xl border border-line-subtle bg-surface p-10 text-center shadow-card">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-tint-butter text-icon-butter">
            <Icon name="book" size={24} />
          </span>
          <h1 className="mt-5 text-h2 font-semibold text-ink">This book isn&apos;t available</h1>
          <p className="mt-2 text-body text-ink-2">
            The link may be incomplete — ask the author to send it again, and make sure it was copied in full.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-inverse px-5 text-label font-medium text-ink-inverse hover:bg-inverse-hover"
          >
            Make your own book
          </Link>
        </div>
      </main>
    );
  }

  return <BookPage book={state.book} />;
}

function BookPage({ book }: { book: SharedBook }) {
  const { state: pdf, download: downloadPdf } = usePdfDownload(book);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const ra = useReadAloud(book);
  const saying = ra.current?.target;
  // The same page numbers the PDF prints, so a shared book reads like the printed one.
  const pages = useMemo(
    () =>
      pageLayout(
        book.chapters.map((c) => ({ blocks: c.blocks, hasImage: !!c.image })),
        book.style,
      ),
    [book],
  );

  return (
    <div className="min-h-dvh bg-surface">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-40 h-[0.1875rem] origin-left bg-accent"
      />
      <header className="sticky top-0 z-30 border-b border-line-subtle bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[55rem] items-center gap-3 px-4">
          <Link href="/" aria-label="Made with Bindery" className="text-ink">
            <LogoMark size={22} />
          </Link>
          <p className="min-w-0 flex-1 truncate font-serif text-book-body font-semibold text-ink">{book.title}</p>
          <ListenButton ra={ra} />
          <Button size="sm" variant="secondary" icon="document-download" onClick={downloadPdf} disabled={pdf === "building"}>
            <span className="hidden sm:inline">
              {pdf === "building" ? "Making PDF…" : pdf === "error" ? "Try PDF again" : "Download PDF"}
            </span>
            <span className="sm:hidden">PDF</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-[42.5rem] px-5 pb-24">
        <section className="flex flex-col items-center py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.slow, ease: EASE_OUT }}
            className="w-[min(17.5rem,72vw)]"
          >
            <Cover
              title={book.title}
              subtitle={book.subtitle}
              kicker={book.kicker}
              author={book.author}
              mood={book.mood}
              layout={book.layout}
              art={book.coverArt}
              brightness={book.cover.brightness}
              titleScale={book.cover.titleScale}
              seed={book.cover.seed}
              priority
              sizes="280px"
              className="shadow-cover"
            />
          </motion.div>
          <h1 className="mt-10 font-serif text-book-title font-semibold text-ink">{book.title}</h1>
          {book.subtitle && <p className="mt-2 font-serif text-book-subtitle italic text-ink-2">{book.subtitle}</p>}
          {book.author && <p className="mt-4 text-label-s font-semibold uppercase tracking-[0.14em] text-ink-3">{book.author}</p>}
          {book.signature && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={book.signature} alt={`Signed by ${book.author || "the author"}`} className="mt-3 h-12 w-auto" />
          )}
        </section>

        <nav aria-labelledby="contents" className="border-y border-line py-8">
          <h2 id="contents" className="text-overline font-semibold uppercase text-ink-accent">
            Contents
          </h2>
          <ol className="mt-4 flex flex-col gap-2">
            {book.chapters.map((c, i) => (
              <li key={i}>
                <a
                  href={`#ch-${i + 1}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`ch-${i + 1}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex gap-3 font-serif text-lead leading-normal text-ink hover:text-ink-accent"
                >
                  <span className="w-6 text-ink-3">{i + 1}</span>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {book.chapters.map((c, i) => (
          <article key={i} id={`ch-${i + 1}`} className="scroll-mt-20 border-b border-line-subtle py-14">
            <ChapterHeaderArt style={book.style} image={c.image} ruleClassName="mb-6" />
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-overline font-semibold uppercase text-ink-accent">Chapter {i + 1}</p>
              {pages[i] && (
                <p className="text-caption text-ink-3">
                  {pages[i].start === pages[i].end ? `Page ${pages[i].start}` : `Pages ${pages[i].start}–${pages[i].end}`}
                </p>
              )}
            </div>
            <h2
              data-say={`${i}-t`}
              className={cn("mt-2 font-serif text-book-chapter font-semibold text-ink", saying === `${i}-t` && SAYING)}
            >
              {c.title}
            </h2>
            <div className="mt-8 flex flex-col gap-5">
              {c.blocks
                .map((block, index) => ({ block, index }))
                .filter(({ block }) => shows(block, book.style))
                .map(({ block, index }, j) => {
                  const newPage = pages[i]?.breaks.get(index);
                  return (
                    <Fragment key={j}>
                      {newPage && <PageBreak page={newPage} />}
                      <div data-say={`${i}-${j}`} className={cn(saying === `${i}-${j}` && SAYING)}>
                        <BlockView block={block} />
                      </div>
                    </Fragment>
                  );
                })}
            </div>
          </article>
        ))}

        {(book.author || book.photo) && book.author !== "Made with Bindery" && (
          <section className="flex flex-col items-center py-14 text-center">
            {book.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={book.photo} alt={book.author || "The author"} className="size-24 rounded-full object-cover shadow-card" />
            )}
            <p className="mt-5 text-overline font-semibold uppercase text-ink-accent">About the author</p>
            <p className="mt-2 font-serif text-h2 font-semibold tracking-normal text-ink">{book.author || "The author"}</p>
          </section>
        )}

        <section className="mt-10 rounded-xl border border-line-peach bg-tint-peach p-8 text-center">
          <p className="text-h2 font-semibold text-ink">Have a book in you?</p>
          <p className="mt-2 text-body text-ink-2">
            Bindery turns an idea into a finished book in minutes. No writing skills needed.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-inverse px-5 text-label font-medium text-ink-inverse hover:bg-inverse-hover"
          >
            Make your own book
            <Icon name="arrow-right" size={20} soft="dark" />
          </Link>
        </section>
      </main>
      <ListenBar ra={ra} book={book} />
    </div>
  );
}
