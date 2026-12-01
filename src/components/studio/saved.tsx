"use client";

import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { DUR, EASE_OUT } from "@/design/motion";

/** Only appears once something was entered (v3 change #5). The tick re-animates on each save. */
export function SavedIndicator({ savedAt, visible }: { savedAt: number; visible: boolean }) {
  return (
    <div className="flex h-9 items-center">
      {/* Announced once when saving starts, not on every save: the tick below is visual only. */}
      <span role="status" className="sr-only">
        {visible ? "Your work is saved on this device" : ""}
      </span>
      <AnimatePresence mode="popLayout">
        {visible && (
          <motion.span
            key={Math.floor(savedAt / 1500)}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            aria-hidden
            className="inline-flex items-center gap-1.5 text-body-s text-ink-2"
          >
            <Icon name="tick-circle" size={16} className="text-icon-success" />
            <span className="max-sm:sr-only">Saved</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
