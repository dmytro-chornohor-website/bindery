"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/icon";
import { MOODS, MOODS_BY_KIND } from "@/content/catalog";
import { cn } from "@/lib/cn";
import { SPRING } from "@/design/motion";
import type { BookKind, MoodId } from "@/lib/types";

/** Mood as pictures, not colour swatches (v3 change #7). The selection ring slides between cards. */
export function MoodPicker({ kind, value, onChange }: { kind: BookKind; value: MoodId; onChange: (m: MoodId) => void }) {
  return (
    <div role="radiogroup" aria-label="Theme and mood" className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {MOODS_BY_KIND[kind].map((id) => {
        const m = MOODS[id];
        const on = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(id)}
            className={cn(
              "group relative rounded-lg border border-line bg-surface p-1.5 pb-2.5 text-left",
              "transition-[border-color,box-shadow,translate] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-px hover:border-line-strong hover:shadow-card",
            )}
          >
            {on && (
              <motion.span
                layoutId="mood-ring"
                transition={SPRING}
                className="absolute -inset-px rounded-lg border-2 border-line-selected"
              />
            )}
            <span className="relative block aspect-[158/68] overflow-hidden rounded-md bg-muted">
              <Image
                src={m.image}
                alt=""
                fill
                sizes="180px"
                className="object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.04]"
              />
              {on && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING}
                  className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-inverse text-ink-inverse"
                >
                  <Icon name="tick-circle" size={16} soft="dark" />
                </motion.span>
              )}
            </span>
            <span className="mt-2 block px-1 text-label-s font-medium text-ink">{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface OptionDef<T extends string> {
  id: T;
  label: string;
  hint: string;
  icon: IconName;
}

/** Row of option cards; the selected one turns black (sliding background). */
export function OptionCards<T extends string>({
  options,
  value,
  onChange,
  label,
  group,
}: {
  options: OptionDef<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  group: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {options.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative flex items-center gap-3 rounded-lg border p-3 text-left transition-[border-color,color,box-shadow,translate] duration-[var(--dur-base)] ease-[var(--ease-out)]",
              on
                ? "border-transparent text-ink-inverse"
                : "border-line bg-surface text-ink hover:-translate-y-px hover:border-line-strong hover:shadow-card",
            )}
          >
            {on && (
              <motion.span layoutId={`${group}-bg`} transition={SPRING} className="absolute inset-0 rounded-lg bg-inverse" />
            )}
            <span
              className={cn(
                "relative grid size-9 shrink-0 place-items-center rounded-md transition-colors duration-[var(--dur-fast)]",
                on ? "bg-white/12 text-ink-inverse" : "bg-tint-sky text-icon-sky",
              )}
            >
              <Icon name={o.icon} size={20} soft={on ? "dark" : "light"} />
            </span>
            <span className="relative">
              <span className="block text-label font-medium">{o.label}</span>
              <span className={cn("block text-body-s", on ? "text-white/70" : "text-ink-3")}>{o.hint}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
