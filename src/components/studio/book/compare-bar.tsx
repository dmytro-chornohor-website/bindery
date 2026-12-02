"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SegmentedControl } from "@/components/ui/radio-cards";
import type { pendingDiff } from "@/lib/draft";

export type CompareView = "before" | "after";

const COMPARE_OPTIONS = [
  { value: "before", label: "Before" },
  { value: "after", label: "After" },
] as const;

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
      <div className="ml-auto flex flex-wrap items-center gap-3">
        <SegmentedControl
          label="Compare versions"
          options={COMPARE_OPTIONS}
          value={view}
          onValueChange={onViewChange}
          layoutId="compare-pill"
          tone="dark"
        />
        <Button size="sm" variant="secondary" onClick={() => onResolve(false)}>
          Keep original
        </Button>
        <Button size="sm" icon="tick-circle" onClick={() => onResolve(true)}>
          Keep new
        </Button>
      </div>
    </div>
  );
}
