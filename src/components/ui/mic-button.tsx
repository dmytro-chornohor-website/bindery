"use client";

import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { Icon } from "./icon";

/** Sound bars that move while listening (decorative, frozen under reduced motion via CSS). */
export function Wave({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex h-4 items-center gap-[0.1875rem]", className)}>
      {[0.5, 0.9, 0.6, 1, 0.7, 0.4].map((h, i) => (
        <span
          key={i}
          className="w-[0.1875rem] origin-center rounded-full bg-current motion-safe:animate-[wave_900ms_ease-in-out_infinite]"
          style={{ height: `${h * 100}%`, animationDelay: `${i * 110}ms` }}
        />
      ))}
    </span>
  );
}

export function MicButton({
  listening,
  onClick,
  compact,
  disabled,
}: {
  listening: boolean;
  onClick: () => void;
  compact?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      // The name matches the visible word (WCAG "label in name"); icon-only chat buttons say the same.
      aria-label={listening ? "Stop" : "Dictate"}
      className={cn(
        "relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-full text-label-s font-medium",
        "transition-[background-color,color,width] duration-[var(--dur-base)] ease-[var(--ease-out)] active:scale-[0.97]",
        listening ? "bg-accent px-4 text-ink-inverse" : "bg-tint-peach text-icon-accent hover:bg-[var(--orange-100)]",
        compact && !listening ? "w-10" : !listening && "px-4",
        disabled && "opacity-50",
      )}
    >
      <Icon name="microphone-2" size={18} soft={listening ? "dark" : "light"} />
      <AnimatePresence initial={false} mode="popLayout">
        {listening ? (
          <motion.span
            key="on"
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="flex items-center gap-2"
          >
            <Wave />
            <span>Stop</span>
          </motion.span>
        ) : (
          !compact && (
            <motion.span key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Dictate
            </motion.span>
          )
        )}
      </AnimatePresence>
    </button>
  );
}
