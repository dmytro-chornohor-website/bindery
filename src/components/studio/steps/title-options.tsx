"use client";

import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { RadioCard, RadioCards } from "@/components/ui/radio-cards";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { TEXT_LIMITS, type TitleOption } from "@/lib/book";
import { inputCls } from "../step-card";

/** The suggested titles as cards; a new page of ideas fades in. `selected` is null while writing your own. */
export function TitleOptions({
  options,
  selected,
  onPick,
}: {
  options: TitleOption[];
  selected: string | null;
  onPick: (option: TitleOption) => void;
}) {
  return (
    <RadioCards
      label="Title suggestions"
      value={selected}
      onValueChange={(title) => {
        const option = options.find((o) => o.title === title);
        if (option) onPick(option);
      }}
      className="grid gap-3 md:grid-cols-2"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {options.map((o, i) => (
          <RadioCard
            key={o.title}
            value={o.title}
            layoutId="title-ring"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: DUR.base, ease: EASE_OUT, delay: i * 0.04 }}
            className={cn(
              "flex items-start gap-3 rounded-lg border p-4 pl-[1.125rem] text-left transition-[border-color,background-color] duration-fast",
              selected === o.title
                ? "border-transparent bg-surface"
                : "border-line-sky bg-subtle hover:border-line-strong hover:bg-surface",
            )}
          >
            {(on) => (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-book-title-s font-semibold tracking-[-0.01em] text-ink">{o.title}</span>
                  <span className="mt-1.5 block text-body-s text-ink-2">{o.subtitle}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-fast",
                    on ? "border-inverse bg-inverse text-ink-inverse" : "border-line-strong bg-surface",
                  )}
                >
                  {on && <Icon name="tick-circle" size={16} soft="dark" />}
                </span>
              </>
            )}
          </RadioCard>
        ))}
      </AnimatePresence>
    </RadioCards>
  );
}

/** "Write my own title": a link until chosen, then the title and subtitle fields. */
export function OwnTitle({
  open,
  title,
  subtitle,
  onOpen,
  onChange,
}: {
  open: boolean;
  title: string;
  subtitle: string;
  onOpen: () => void;
  onChange: (patch: { title?: string; subtitle?: string }) => void;
}) {
  const tooLong = title.length > TEXT_LIMITS.title;
  if (!open) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="inline-flex items-center gap-2 rounded-sm text-label-s font-medium text-ink-sky hover:underline"
      >
        <Icon name="edit-2" size={16} className="text-icon-sky" />
        Write my own title
      </button>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.base, ease: EASE_OUT }}
      className="grid gap-3 md:grid-cols-[1.4fr_1fr]"
    >
      <div>
        <label htmlFor="own-title" className="sr-only">
          Your title
        </label>
        <input
          id="own-title"
          autoFocus
          value={title}
          maxLength={TEXT_LIMITS.title}
          placeholder="Your title"
          aria-invalid={tooLong}
          aria-describedby="title-hint"
          onChange={(e) => onChange({ title: e.target.value })}
          className={cn(inputCls, "h-12 font-serif text-book-heading")}
        />
        <p id="title-hint" className={cn("mt-1.5 text-caption", tooLong ? "text-ink-danger" : "text-ink-3")}>
          {title.length}/{TEXT_LIMITS.title} ·{" "}
          {title.length > 40 ? "Long titles get smaller type on the cover." : "Short titles read best on a cover."}
        </p>
      </div>
      <div>
        <label htmlFor="own-subtitle" className="sr-only">
          Subtitle (optional)
        </label>
        <input
          id="own-subtitle"
          value={subtitle}
          maxLength={TEXT_LIMITS.subtitle}
          placeholder="Subtitle (optional)"
          onChange={(e) => onChange({ subtitle: e.target.value })}
          className={cn(inputCls, "h-12")}
        />
      </div>
    </motion.div>
  );
}
