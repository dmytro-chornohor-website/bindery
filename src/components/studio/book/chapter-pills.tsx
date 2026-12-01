"use client";

import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { SPRING } from "@/design/motion";
import { cn } from "@/lib/cn";
import { bookProgress, secondsLeft, type Draft } from "@/lib/draft";
import { useOnline } from "@/lib/store";

/** "about 18 s left" / "about 1 min left": rounded so it doesn't tick distractingly. */
export function timeLeft(seconds: number) {
  if (seconds < 50) return `about ${Math.max(5, Math.ceil(seconds / 5) * 5)} s left`;
  return `about ${Math.round(seconds / 60) || 1} min left`;
}

/** Cover and one pill per chapter, showing its status; the writing chapter fills a ring as it goes. */
export function ChapterPills({ draft, view, onView }: { draft: Draft; view: string; onView: (id: string) => void }) {
  const p = bookProgress(draft);
  const online = useOnline();
  return (
    <nav aria-label="Chapters" className="flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5">
      <button
        type="button"
        onClick={() => onView("cover")}
        aria-current={view === "cover" ? "true" : undefined}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-label-s font-medium transition-colors duration-[var(--dur-fast)]",
          view === "cover" ? "bg-inverse text-ink-inverse" : "bg-tint-mint text-ink-success hover:bg-[var(--mint-100)]",
        )}
      >
        <Icon
          name="tick-circle"
          size={16}
          soft={view === "cover" ? "dark" : "light"}
          className={view === "cover" ? "" : "text-icon-success"}
        />
        Cover
      </button>
      {draft.outline.map((ch, i) => {
        const s = draft.chapters[ch.id]?.status ?? "waiting";
        const on = view === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => onView(ch.id)}
            aria-current={on ? "true" : undefined}
            aria-label={`Chapter ${i + 1}: ${ch.title} — ${s}`}
            title={ch.title}
            className={cn(
              "relative grid size-9 shrink-0 place-items-center rounded-full border text-label-s font-medium transition-[background-color,border-color,color] duration-[var(--dur-fast)]",
              on && "border-transparent text-ink-inverse",
              !on && s === "ready" && "border-line-mint bg-tint-mint text-ink-success",
              !on && s === "writing" && "border-line-peach bg-tint-peach text-ink-accent",
              !on && s === "waiting" && "border-line bg-surface text-ink-3",
              !on && s === "failed" && "border-line-danger bg-tint-danger text-ink-danger",
            )}
          >
            {on && (
              <motion.span layoutId="chapter-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-inverse" />
            )}
            {s === "writing" && !on && (
              <svg className="absolute inset-0 size-9 -rotate-90" viewBox="0 0 36 36" aria-hidden>
                <circle
                  cx="18"
                  cy="18"
                  r="17"
                  fill="none"
                  stroke="var(--orange-500)"
                  strokeWidth="2"
                  strokeDasharray={`${(draft.chapters[ch.id]?.progress ?? 0) * 106.8} 106.8`}
                  strokeLinecap="round"
                />
              </svg>
            )}
            <span className="relative">{s === "failed" && !on ? "!" : i + 1}</span>
          </button>
        );
      })}
      {p.busy && !online && (
        <span className="ml-1 hidden shrink-0 text-label-s font-medium text-ink-warning xl:inline">
          Paused — waiting for a connection
        </span>
      )}
      {p.writingIndex >= 0 && online && (
        <ShimmeringText
          text={`Writing chapter ${p.writingIndex + 1}… · ${timeLeft(secondsLeft(draft))}`}
          className="ml-1 hidden shrink-0 text-label-s font-medium xl:inline"
          color="var(--text-accent)"
          shimmeringColor="var(--orange-500)"
          duration={1.4}
        />
      )}
    </nav>
  );
}

/** A failed chapter elsewhere in the book: one tap opens it to retry. */
export function FailedChapterLink({ draft, view, onView }: { draft: Draft; view: string; onView: (id: string) => void }) {
  const failedIdx = draft.outline.findIndex((c) => draft.chapters[c.id]?.status === "failed");
  if (failedIdx < 0 || draft.outline[failedIdx].id === view) return null;
  return (
    <button
      type="button"
      onClick={() => onView(draft.outline[failedIdx].id)}
      className="inline-flex items-center gap-1.5 rounded-full border border-line-danger bg-tint-danger px-3 py-1.5 text-label-s font-medium text-ink-danger"
    >
      <Icon name="danger" size={16} className="text-icon-danger" />
      Chapter {failedIdx + 1} needs a retry
    </button>
  );
}
