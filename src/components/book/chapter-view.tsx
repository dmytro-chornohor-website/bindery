"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import type { Block, BookStyle } from "@/lib/types";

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
  className?: string;
}

/** Rich = everything; Classic = text with chapter art; Plain = just the text (the author's own words always stay). */
export function shows(block: Block, style: BookStyle) {
  if (style === "rich") return true;
  if (style === "classic") return block.type !== "tip" && block.type !== "quote";
  return block.type === "p" || block.type === "h" || block.type === "list" || block.type === "author";
}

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
  className,
}: ChapterViewProps) {
  const shown = blocks.slice(0, visible ?? blocks.length).filter((b) => shows(b, style));
  return (
    <article className={cn("mx-auto w-full max-w-[38.75rem]", className)}>
      <header className="mb-6">
        {style === "rich" && image && <ChapterArt src={image} variant="hero" />}
        {style === "classic" && (image || icon) && (
          <div className="mb-5 flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-line" />
            {image ? (
              <ChapterArt src={image} variant="vignette" />
            ) : (
              <span className="grid size-10 place-items-center rounded-full bg-tint-peach text-icon-accent">
                <Icon name={icon!} size={20} />
              </span>
            )}
            <span className="h-px flex-1 bg-line" />
          </div>
        )}
        {style === "rich" && !image && icon && (
          <div className="mb-5 flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-line" />
            <span className="grid size-10 place-items-center rounded-full bg-tint-peach text-icon-accent">
              <Icon name={icon} size={20} />
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>
        )}
        <p className="text-overline font-semibold uppercase text-ink-accent">Chapter {number}</p>
        <h2 className="mt-2 font-serif text-book-chapter font-semibold tracking-[-0.01em] text-ink">{title}</h2>
        {summary && <p className="mt-2 font-serif text-[1.0625rem] italic leading-6 text-ink-2">{summary}.</p>}
      </header>
      <div className="flex flex-col gap-5">
        {shown.map((block, i) => {
          const changed = !!changedAgainst && !changedAgainst.has(JSON.stringify(block));
          return (
            <motion.div
              key={`${i}-${block.type}`}
              initial={live ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.slow, ease: EASE_OUT }}
              data-changed={changed || undefined}
              className={cn(changed && "-mx-3 rounded-md border-l-[3px] border-accent bg-tint-butter px-3 py-2")}
            >
              <BlockView block={block} />
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}

/** Rich: a full-width picture over the chapter. Classic: a small round vignette between two rules. */
export function ChapterArt({ src, variant }: { src: string; variant: "hero" | "vignette" }) {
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
        <blockquote className="border-y border-line py-4 text-center font-serif text-[1.375rem] italic leading-8 text-ink">
          {block.text}
        </blockquote>
      );
    case "author":
      return (
        <aside className="rounded-lg border border-line-peach bg-tint-peach px-6 py-4">
          <div className="border-l-2 border-accent pl-4">
            <p className="text-overline font-semibold uppercase text-ink-accent">From the author</p>
            <p className="mt-2 font-serif text-[1.0625rem] italic leading-7 text-ink">{block.text}</p>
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
