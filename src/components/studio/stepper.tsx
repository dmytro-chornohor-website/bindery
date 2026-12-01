"use client";

import { motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { SPRING } from "@/design/motion";

export interface StepDef {
  id: string;
  label: string;
  icon: IconName;
  state: "done" | "active" | "todo" | "locked";
  onSelect?: () => void;
}

/** Pill stepper. The black "active" pill slides between steps (shared layout animation). */
export function Stepper({ steps, label }: { steps: StepDef[]; label: string }) {
  return (
    <nav aria-label={label} className="rounded-full border border-line-subtle bg-surface/90 p-1 shadow-soft backdrop-blur">
      <ol className="flex items-center gap-1">
        {steps.map((s, i) => {
          const clickable = !!s.onSelect && s.state !== "active" && s.state !== "locked";
          return (
            <li key={s.id}>
              <button
                type="button"
                disabled={!clickable}
                onClick={s.onSelect}
                aria-current={s.state === "active" ? "step" : undefined}
                className={cn(
                  "relative inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-label-s font-medium sm:px-3.5",
                  "transition-[color,background-color] duration-[var(--dur-fast)]",
                  s.state === "active" && "text-ink-inverse",
                  s.state === "done" && "bg-tint-mint text-ink-success hover:bg-[var(--mint-100)]",
                  s.state === "todo" && "text-ink-2",
                  s.state === "locked" && "text-ink-disabled",
                  clickable && s.state === "todo" && "hover:bg-muted",
                  !clickable && "cursor-default",
                )}
              >
                {s.state === "active" && (
                  <motion.span
                    layoutId={`${label}-pill`}
                    transition={SPRING}
                    className="absolute inset-0 -z-0 rounded-full bg-inverse"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon
                    name={s.state === "done" ? "tick-circle" : s.icon}
                    size={16}
                    soft={s.state === "active" ? "dark" : "light"}
                    className={s.state === "done" ? "text-icon-success" : undefined}
                  />
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sr-only">{` — step ${i + 1} of ${steps.length}${s.state === "done" ? ", done" : ""}`}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
