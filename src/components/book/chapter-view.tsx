"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { shows, type Block, type BookStyle, type ChapterPageSpan } from "@/lib/book";

interface ChapterViewProps {
  number: number;
  title: string;
  summary?: string;
  icon?: IconName;
  image?: string;
  blocks: Block[];
  style: BookStyle;
  /** While writing: how many blocks are on the page. Undefined = all. */
  visible?: number;
  /** Animate blocks in as they appear (writing). */
  live?: boolean;
  /** Before/After: the earlier version's blocks (as JSON); anything not among them is marked as changed. */
  changedAgainst?: Set<string>;
  /** Where the chapter falls in the PDF: a page range in the header and a marker where each new page begins. */
  pages?: ChapterPageSpan;
  /** Read aloud: the chapter's index for `data-say` targets, and the target being read now (highlighted). */
  say?: { chapter: number; current?: string };
  className?: string;
}

/** The paragraph being read aloud: a soft butter mark, like a finger following the line. */
const SAYING = "-mx-3 rounded-md bg-tint-butter px-3 transition-colors duration-base";

export function ChapterView({
  number,
  title,
  summary,
  icon,
  image,
  blocks,
  style,
  visible,
  live,
  changedAgainst,
  pages,
  say,
  className,
}: ChapterViewProps) {
  const shown = blocks
    .slice(0, visible ?? blocks.length)
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => shows(block, style));
  const titleTarget = say ? `${say.chapter}-t` : undefined;
  return (
    <article className={cn("mx-auto w-full max-w-reading", className)}>
      <header className="mb-6">
        <ChapterHeaderArt style={style} image={image} icon={icon} />
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-overline font-semibold uppercase text-ink-accent">Chapter {number}</p>
          {pages && (
            <p className="text-caption text-ink-3">
              {pages.start === pages.end ? `Page ${pages.start}` : `Pages ${pages.start}–${pages.end}`}
              <span className="sr-only"> in the PDF</span>
            </p>
          )}
        </div>
        <h2
          data-say={titleTarget}
          className={cn(
            "mt-2 font-serif text-book-chapter font-semibold tracking-[-0.01em] text-ink",
            titleTarget && say?.current === titleTarget && SAYING,
          )}
        >
          {title}
        </h2>
        {summary && <p className="mt-2 font-serif text-book-body italic leading-6 text-ink-2">{summary}.</p>}
      </header>
      <div className="flex flex-col gap-5">
        {shown.map(({ block, index }, i) => {
          const changed = !!changedAgainst && !changedAgainst.has(JSON.stringify(block));
          const target = say ? `${say.chapter}-${i}` : undefined;
          const newPage = pages?.breaks.get(index);
          return (
            <Fragment key={`${index}-${block.type}`}>
              {newPage && <PageBreak page={newPage} />}
              <motion.div
                initial={live ? { opacity: 0, y: 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DUR.slow, ease: EASE_OUT }}
                data-changed={changed || undefined}
                data-say={target}
                className={cn(
                  changed && "-mx-3 rounded-md border-l-[3px] border-accent bg-tint-butter px-3 py-2",
                  target && say?.current === target && SAYING,
                )}
              >
                <BlockView block={block} />
              </motion.div>
            </Fragment>
          );
        })}
      </div>
    </article>
  );
}

/** Where a new PDF page begins: a hairline with the page number, so the reader sees how the book will print. */
export function PageBreak({ page }: { page: number }) {
  return (
    <div aria-hidden className="flex items-center gap-3 text-caption font-medium tabular-nums text-ink-3">
      <span className="h-px flex-1 bg-line-subtle" />
      Page {page}
      <span className="h-px flex-1 bg-line-subtle" />
    </div>
  );
}

/**
 * The art over a chapter title: Rich shows the picture full width; otherwise the Classic vignette,
 * or the chapter's icon, sits between two rules. Plain has none.
 */
export function ChapterHeaderArt({
  style,
  image,
  icon,
  ruleClassName = "mb-5",
}: {
  style: BookStyle;
  image?: string;
  icon?: IconName;
  ruleClassName?: string;
}) {
  if (style === "plain") return null;
  if (style === "rich" && image) return <ChapterArt src={image} variant="hero" />;
  const mark =
    style === "classic" && image ? (
      <ChapterArt src={image} variant="vignette" />
    ) : icon ? (
      <span className="grid size-10 place-items-center rounded-full bg-tint-peach text-icon-accent">
        <Icon name={icon} size={20} />
      </span>
    ) : null;
  if (!mark) return null;
  return (
    <div className={cn("flex items-center gap-3", ruleClassName)} aria-hidden>
      <span className="h-px flex-1 bg-line" />
      {mark}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

/** Rich: a full-width picture over the chapter. Classic: a small round vignette. */
function ChapterArt({ src, variant }: { src: string; variant: "hero" | "vignette" }) {
  if (variant === "vignette")
    return (
      <span className="relative block size-20 shrink-0 overflow-hidden rounded-full shadow-soft ring-4 ring-surface">
        <Image src={src} alt="" fill sizes="5rem" className="object-cover" />
      </span>
    );
  return (
    <div className="relative mb-7 aspect-[3/2] overflow-hidden rounded-lg bg-muted shadow-soft">
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
    </div>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="font-serif text-book-body text-ink">{block.text}</p>;
    case "h":
      return <h3 className="pt-2 font-sans text-h3 font-semibold text-ink">{block.text}</h3>;
    case "list":
      return (
        <ul className="flex flex-col gap-2 pl-1 font-serif text-book-body text-ink">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-[0.6875rem] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <aside className="flex gap-3 rounded-lg border border-line-mint bg-tint-mint p-4">
          <Icon name="lamp-on" size={20} className="mt-0.5 text-icon-success" />
          <div>
            <p className="text-label-s font-semibold text-ink-success">{block.title}</p>
            <p className="mt-1 text-body text-ink">{block.text}</p>
          </div>
        </aside>
      );
    case "quote":
      return (
        <blockquote className="border-y border-line py-4 text-center font-serif text-book-quote italic text-ink">
          {block.text}
        </blockquote>
      );
    case "author":
      return (
        <aside className="rounded-lg border border-line-peach bg-tint-peach px-6 py-4">
          <div className="border-l-2 border-accent pl-4">
            <p className="text-overline font-semibold uppercase text-ink-accent">From the author</p>
            <p className="mt-2 font-serif text-book-body italic text-ink">{block.text}</p>
          </div>
        </aside>
      );
    case "image":
      return (
        <figure className="relative aspect-[16/7] overflow-hidden rounded-lg bg-muted">
          <Image src={block.src} alt={block.alt} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
        </figure>
      );
  }
}
