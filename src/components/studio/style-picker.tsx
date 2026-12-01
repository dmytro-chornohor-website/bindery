"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { SPRING } from "@/design/motion";
import type { BookStyle } from "@/lib/types";

export const STYLES: { id: BookStyle; label: string; hint: string }[] = [
  { id: "rich", label: "Rich", hint: "Illustrations, tips, call-outs" },
  { id: "classic", label: "Classic", hint: "Text with chapter art" },
  { id: "plain", label: "Plain", hint: "Just the text" },
];

function MiniPage({ style }: { style: BookStyle }) {
  const line = "h-[0.1875rem] rounded-full bg-line-strong";
  return (
    <span
      aria-hidden
      className="flex h-[4rem] w-[3rem] shrink-0 flex-col gap-[0.25rem] overflow-hidden rounded-[0.375rem] border border-line bg-surface p-1.5 shadow-soft"
    >
      {style === "rich" && <span className="h-4 rounded-[0.1875rem] bg-tint-peach" />}
      {style === "classic" && <span className="mx-auto mb-0.5 size-3 rounded-full bg-tint-sky" />}
      <span className={cn(line, "w-4/5")} />
      <span className={line} />
      <span className={cn(line, "w-11/12")} />
      {style === "rich" && <span className="h-3 rounded-[0.1875rem] bg-tint-mint" />}
      <span className={line} />
      {style !== "rich" && <span className={cn(line, "w-3/4")} />}
      {style === "plain" && <span className={line} />}
    </span>
  );
}

/** Book style with page previews (Outline step). */
export function StylePicker({ value, onChange }: { value: BookStyle; onChange: (s: BookStyle) => void }) {
  return (
    <div role="radiogroup" aria-label="Book style" className="grid grid-cols-[repeat(auto-fit,minmax(13.125rem,1fr))] gap-3">
      {STYLES.map((s) => {
        const on = value === s.id;
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(s.id)}
            className="relative flex items-center gap-3 rounded-lg border border-line bg-surface p-2.5 text-left transition-[border-color,box-shadow,translate] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-px hover:border-line-strong hover:shadow-card"
          >
            {on && (
              <motion.span
                layoutId="style-ring"
                transition={SPRING}
                className="absolute -inset-px rounded-lg border-2 border-line-selected"
              />
            )}
            <MiniPage style={s.id} />
            <span>
              <span className="block text-label font-medium text-ink">{s.label}</span>
              <span className="block text-body-s text-ink-2">{s.hint}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Compact segmented control for the Book screen toolbar. */
export function StyleToggle({ value, onChange }: { value: BookStyle; onChange: (s: BookStyle) => void }) {
  return (
    <div role="radiogroup" aria-label="Book style" className="flex rounded-full border border-line bg-subtle p-0.5">
      {STYLES.map((s) => {
        const on = value === s.id;
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={on}
            title={s.hint}
            onClick={() => onChange(s.id)}
            className={cn(
              "relative h-8 rounded-full px-3.5 text-label-s font-medium transition-colors duration-[var(--dur-fast)]",
              on ? "text-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            {on && (
              <motion.span
                layoutId="style-toggle"
                transition={SPRING}
                className="absolute inset-0 rounded-full bg-surface shadow-card"
              />
            )}
            <span className="relative">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}
