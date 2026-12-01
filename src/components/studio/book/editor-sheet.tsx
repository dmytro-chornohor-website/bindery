"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { DUR, EASE_OUT } from "@/design/motion";
import { cn } from "@/lib/cn";

/**
 * The chapter editor's frame: a side panel on wide screens; below 1024px a bottom sheet, so the chat
 * stays one tap away however long the chapter is.
 */
export function EditorSheet({
  wide,
  open,
  onOpenChange,
  label,
  title,
  children,
}: {
  wide: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <AnimatePresence>
        {!wide && open && (
          <motion.button
            type="button"
            aria-label="Close the chapter editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 z-30 bg-[rgb(20_20_19/0.28)]"
          />
        )}
      </AnimatePresence>
      <motion.aside
        aria-label={label}
        initial={false}
        animate={{ y: wide || open ? 0 : "calc(100% - 64px)" }}
        transition={{ duration: DUR.slow, ease: EASE_OUT }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !wide) onOpenChange(false);
        }}
        className={cn(
          "flex flex-col border border-line-subtle bg-surface shadow-card",
          "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:h-[min(82dvh,42.5rem)] max-lg:rounded-t-2xl max-lg:px-5 max-lg:pb-5 max-lg:shadow-raised",
          "lg:h-[calc(100dvh-7rem)] lg:rounded-xl lg:p-6",
        )}
      >
        <button
          type="button"
          aria-expanded={open}
          onClick={() => onOpenChange(!open)}
          className="flex h-16 shrink-0 items-center gap-3 text-left lg:hidden"
        >
          <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-line-strong" />
          <span className="grid size-9 place-items-center rounded-full bg-tint-peach text-icon-accent">
            <Icon name="magic-star" size={18} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-label font-medium text-ink">{title}</span>
            <span className="block truncate text-body-s text-ink-3">
              {open ? "Talk or type — changes only this chapter" : "Ask for a change"}
            </span>
          </span>
          {/* Points up while closed (pull up), down while open. */}
          <motion.span animate={{ rotate: open ? 90 : -90 }} transition={{ duration: DUR.base }} className="text-icon-2">
            <Icon name="arrow-right" size={18} />
          </motion.span>
        </button>
        <div className="flex min-h-0 flex-1 flex-col" inert={!wide && !open ? true : undefined}>
          {children}
        </div>
      </motion.aside>
    </>
  );
}
