"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SPRING } from "@/design/motion";
import { cn } from "@/lib/cn";
import type { pendingDiff } from "@/lib/draft";

export type CompareView = "before" | "after";

/** Before / After for a proposed change, with what it did and the two ways out: keep new or keep original. */
export function CompareBar({
  request,
  diff,
  view,
  onViewChange,
  onResolve,
}: {
  request: string;
  diff: ReturnType<typeof pendingDiff>;
  view: CompareView;
  onViewChange: (v: CompareView) => void;
  onResolve: (keep: boolean) => void;
}) {
  return (
    <div className="z-10 flex flex-wrap items-center gap-3 border-b border-line-subtle bg-tint-sky px-4 py-3 max-lg:sticky max-lg:top-[3.75rem] sm:px-6">
      <Icon name="refresh-2" size={20} className="text-icon-sky" />
      <p className="text-body-s text-ink">
        <span className="font-medium">Your change:</span> “{request}”
        {diff && (diff.added || diff.removed) ? (
          <span className="ml-2 text-ink-2">
            ·{" "}
            {[diff.added && `${diff.added} new or rewritten`, diff.removed && `${diff.removed} removed`]
              .filter(Boolean)
              .join(" · ")}
          </span>
        ) : null}
      </p>
      <div
        role="radiogroup"
        aria-label="Compare versions"
        className="ml-auto flex rounded-full border border-line bg-surface p-0.5"
      >
        {(["before", "after"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={view === v}
            onClick={() => onViewChange(v)}
            className={cn(
              "relative h-8 rounded-full px-3.5 text-label-s font-medium",
              view === v ? "text-ink-inverse" : "text-ink-2 hover:text-ink",
            )}
          >
            {view === v && (
              <motion.span layoutId="compare-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-inverse" />
            )}
            <span className="relative">{v === "before" ? "Before" : "After"}</span>
          </button>
        ))}
      </div>
      <Button size="sm" variant="secondary" onClick={() => onResolve(false)}>
        Keep original
      </Button>
      <Button size="sm" icon="tick-circle" onClick={() => onResolve(true)}>
        Keep new
      </Button>
    </div>
  );
}
