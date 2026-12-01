"use client";

import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { AnimatePresence, motion } from "motion/react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DUR, EASE_OUT } from "@/design/motion";
import type { OutlineChapter } from "@/lib/book";
import { timeLeft } from "./chapter-pills";

/** Fills the editor while a chapter is still being written: what it covers, how long, and what to do meanwhile. */
export function UpNext({
  chapter,
  index,
  writing,
  seconds,
}: {
  chapter: OutlineChapter;
  index: number;
  writing: boolean;
  seconds: number;
}) {
  return (
    <div className="mb-auto flex flex-col gap-3 rounded-lg border border-line-subtle bg-surface p-4 shadow-soft">
      <p className="text-overline font-semibold uppercase text-ink-accent">
        Chapter {index + 1} · {writing ? "being written" : "up next"}
      </p>
      <p className="font-serif text-book-heading font-semibold leading-tight text-ink">{chapter.title}</p>
      {chapter.summary && <p className="text-body-s text-ink-2">{chapter.summary}.</p>}
      <p className="text-caption text-ink-3">Whole book: {timeLeft(seconds)}.</p>
      <p className="border-t border-line-subtle pt-3 text-body-s text-ink-2">
        Meanwhile, read the chapters that are ready, or try another book style above. You can edit this chapter as soon as
        it&apos;s written.
      </p>
    </div>
  );
}

/** A chapter still waiting to be written. */
export function Skeleton({ chapter, index }: { chapter: OutlineChapter; index: number }) {
  return (
    <div className="mx-auto w-full max-w-reading">
      <p className="text-overline font-semibold uppercase text-ink-3">Chapter {index + 1}</p>
      <h2 className="mt-2 font-serif text-book-chapter font-semibold text-ink-3">{chapter.title}</h2>
      <p className="mt-4 text-body text-ink-2">Next in line. You can read the chapters that are ready meanwhile.</p>
      <div className="mt-8 flex flex-col gap-3" aria-hidden>
        {[100, 94, 97, 60, 0, 98, 91, 76].map((w, i) =>
          w ? (
            <span
              key={i}
              className="h-3.5 rounded-full bg-[linear-gradient(90deg,var(--bg-muted),var(--bg-muted-hover),var(--bg-muted))] bg-[length:200%_100%] motion-safe:animate-[shimmer_1.8s_linear_infinite]"
              style={{ width: `${w}%` }}
            />
          ) : (
            <span key={i} className="h-3" />
          ),
        )}
      </div>
    </div>
  );
}

export function FailedChapter({
  index,
  title,
  onRetry,
  onRemove,
  canRemove,
}: {
  index: number;
  title: string;
  onRetry: () => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <div className="mx-auto w-full max-w-reading">
      <p className="text-overline font-semibold uppercase text-ink-3">Chapter {index + 1}</p>
      <h2 className="mt-2 font-serif text-book-chapter font-semibold text-ink">{title}</h2>
      <div role="alert" className="mt-6 rounded-lg border border-line-danger bg-tint-danger p-5">
        <div className="flex items-start gap-3">
          <Icon name="danger" size={22} className="text-icon-danger" />
          <div>
            <p className="text-label font-semibold text-ink">Couldn&apos;t write this chapter</p>
            <p className="mt-1 text-body text-ink-2">
              The rest of your book keeps going. Try again — it usually works the second time.
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-2 pl-9">
          <Button size="sm" icon="refresh-2" onClick={onRetry}>
            Try again
          </Button>
          {canRemove && (
            <Button size="sm" variant="secondary" icon="trash" onClick={onRemove}>
              Remove chapter
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Under the chapter while it is being written. */
export function WritingIndicator() {
  return (
    <div className="mx-auto mt-6 flex max-w-reading items-center gap-2" aria-live="polite">
      <span className="h-5 w-0.5 bg-accent motion-safe:animate-pulse" aria-hidden />
      <ShimmeringText
        text="Writing…"
        className="text-body-s"
        color="var(--text-tertiary)"
        shimmeringColor="var(--text-primary)"
        duration={1.2}
      />
    </div>
  );
}

export function OfflineNotice({ offline }: { offline: boolean }) {
  return (
    <AnimatePresence>
      {offline && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: DUR.base, ease: EASE_OUT }}
          className="overflow-hidden px-4 sm:px-6"
        >
          <Banner tone="warning" icon="cloud-cross" role="status" className="mt-4">
            You&apos;re offline. We paused writing and saved everything. It picks up again when you&apos;re back.
          </Banner>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
