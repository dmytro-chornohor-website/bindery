"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { finishAll } from "@/lib/draft";
import { useDispatch, useStore } from "@/lib/store";

function Toggle({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-white/8"
    >
      <span className="flex-1">
        <span className="block text-label-s font-medium text-ink-inverse">{label}</span>
        <span className="block text-caption text-white/55">{hint}</span>
      </span>
      <span
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-[var(--dur-fast)]",
          on ? "bg-accent" : "bg-white/20",
        )}
      >
        <motion.span
          layout
          transition={{ duration: DUR.fast, ease: EASE_OUT }}
          className={cn("absolute top-0.5 size-4 rounded-full bg-white", on ? "right-0.5" : "left-0.5")}
        />
      </span>
    </button>
  );
}

/**
 * Clearly labelled demo controls for reviewers: trigger the error states on demand and skip the wait.
 * Not part of the product a real user would see.
 */
export function DemoPanel() {
  const [open, setOpen] = useState(false);
  const demo = useStore((s) => s.demo);
  const setDemo = useStore((s) => s.setDemo);
  const dispatch = useDispatch();
  const phase = useStore((s) => s.draft?.phase);
  const root = useRef<HTMLDivElement>(null);

  // Closes like any popover: Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    // Wide screens: bottom-left, beside the rail, so it never covers the chat's Send button on the right.
    <div
      ref={root}
      className="fixed bottom-[5.5rem] right-3 z-40 flex flex-col items-end gap-2 lg:bottom-4 lg:left-[6.25rem] lg:right-auto lg:items-start"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="demo-panel"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="w-[18.125rem] origin-bottom-right rounded-lg bg-inverse lg:origin-bottom-left p-3 text-ink-inverse shadow-raised"
          >
            <p className="px-2 pb-1 pt-1 text-overline font-semibold uppercase text-white/55">Demo controls · for reviewers</p>
            <Toggle
              label="Fail the next chapter"
              hint="Shows the per-chapter error and Retry"
              on={demo.failNextChapter}
              onChange={(v) => setDemo({ failNextChapter: v })}
            />
            <Toggle
              label="Go offline"
              hint="Writing pauses, then resumes"
              on={demo.offline}
              onChange={(v) => setDemo({ offline: v })}
            />
            <Toggle
              label="Fail the next edit"
              hint="The chapter stays unchanged"
              on={demo.failNextEdit}
              onChange={(v) => setDemo({ failNextEdit: v })}
            />
            <Toggle label="PDF fails" hint="On the Done screen" on={demo.failPdf} onChange={(v) => setDemo({ failPdf: v })} />
            <button
              type="button"
              disabled={phase !== "book" && phase !== "cover"}
              onClick={() => dispatch(finishAll)}
              className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white text-label-s font-medium text-ink hover:bg-white/90 disabled:opacity-40"
            >
              <Icon name="timer" size={16} soft="light" />
              Skip wait — finish all chapters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="demo-panel"
        onClick={() => setOpen((v) => !v)}
        aria-label="Demo"
        className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-surface/90 text-label-s font-medium text-ink-2 shadow-soft backdrop-blur hover:text-ink max-sm:w-9 sm:px-3.5"
      >
        <span
          className={cn("size-2 rounded-full", Object.values(demo).some((v) => v === true) ? "bg-accent" : "bg-line-strong")}
        />
        {/* Phones: just the dot, so the control doesn't cover content. */}
        <span className="max-sm:hidden">Demo</span>
      </button>
    </div>
  );
}
