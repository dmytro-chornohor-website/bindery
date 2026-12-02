"use client";

import { motion } from "motion/react";
import { RadioGroup } from "radix-ui";
import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { SPRING } from "@/design/motion";
import { cn } from "@/lib/cn";

/**
 * A single choice shown as cards or a segmented control. Radix RadioGroup supplies the radio semantics:
 * one Tab stop (the checked card, else the first), arrow keys move the choice, Space picks.
 * Cards keep their own look; the selected one gets a highlight that slides between cards (`layoutId`).
 *
 *   <RadioCards label="Book style" value={style} onValueChange={setStyle} className="grid gap-3">
 *     {STYLES.map((s) => <RadioCard key={s.id} value={s.id} layoutId="style-ring">{s.label}</RadioCard>)}
 *   </RadioCards>
 */

/** The selection ring most cards use. */
export const RING = "-inset-px rounded-lg border-2 border-line-selected";

const Selected = createContext<string | null>(null);

interface RadioCardsProps<T extends string> extends Omit<
  ComponentProps<typeof RadioGroup.Root>,
  "value" | "defaultValue" | "onValueChange" | "aria-label"
> {
  /** The picked value; null when nothing is picked yet (the first card is then the Tab stop). */
  value: T | null;
  onValueChange: (value: T) => void;
  /** The group's accessible name. */
  label: string;
}

export function RadioCards<T extends string>({ value, onValueChange, label, children, ...props }: RadioCardsProps<T>) {
  return (
    <RadioGroup.Root
      value={value}
      // Every card inside carries one of this group's values, so what Radix hands back is a T.
      onValueChange={(v) => onValueChange(v as T)}
      aria-label={label}
      {...props}
    >
      <Selected value={value}>{children}</Selected>
    </RadioGroup.Root>
  );
}

const MotionRadio = motion.create(RadioGroup.Item);

type RadioCardProps = Omit<ComponentProps<typeof MotionRadio>, "value" | "children"> & {
  value: string;
  /** Shared-layout id of the selection highlight, unique per group: it slides from the old pick to the new one. */
  layoutId?: string;
  /** Classes of that highlight (positioned absolutely inside the card); the selection ring by default. */
  highlight?: string;
  /** Content, or a function of whether this card is the picked one. */
  children: ReactNode | ((checked: boolean) => ReactNode);
};

/** One option. It is a Motion component, so it takes `initial`, `animate` and `exit` for enter and leave animations. */
export function RadioCard({ value, layoutId, highlight = RING, className, children, ...props }: RadioCardProps) {
  const checked = use(Selected) === value;
  return (
    <MotionRadio value={value} className={cn("relative", className)} {...props}>
      {checked && layoutId && (
        <motion.span aria-hidden layoutId={layoutId} transition={SPRING} className={cn("absolute", highlight)} />
      )}
      {typeof children === "function" ? children(checked) : children}
    </MotionRadio>
  );
}

const SEGMENT_TONES = {
  /** A white pill on a grey track (toolbars). */
  light: {
    track: "border-line bg-subtle",
    item: "transition-colors duration-fast",
    on: "text-ink",
    pill: "inset-0 rounded-full bg-surface shadow-card",
  },
  /** A black pill on a white track (a strong either/or, like Before / After). */
  dark: { track: "border-line bg-surface", item: "", on: "text-ink-inverse", pill: "inset-0 rounded-full bg-inverse" },
};

interface SegmentedControlProps<T extends string> {
  label: string;
  options: readonly { value: T; label: string; hint?: string }[];
  value: T;
  onValueChange: (value: T) => void;
  /** Shared-layout id of the sliding pill, unique on the page. */
  layoutId: string;
  tone?: keyof typeof SEGMENT_TONES;
  className?: string;
}

/** A compact either/or: pill-shaped RadioCards. `hint` becomes the option's tooltip. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onValueChange,
  layoutId,
  tone = "light",
  className,
}: SegmentedControlProps<T>) {
  const t = SEGMENT_TONES[tone];
  return (
    <RadioCards
      label={label}
      value={value}
      onValueChange={onValueChange}
      className={cn("flex rounded-full border p-0.5", t.track, className)}
    >
      {options.map((o) => (
        <RadioCard
          key={o.value}
          value={o.value}
          title={o.hint}
          layoutId={layoutId}
          highlight={t.pill}
          className={cn(
            "h-8 rounded-full px-3.5 text-label-s font-medium",
            t.item,
            value === o.value ? t.on : "text-ink-2 hover:text-ink",
          )}
        >
          <span className="relative">{o.label}</span>
        </RadioCard>
      ))}
    </RadioCards>
  );
}
