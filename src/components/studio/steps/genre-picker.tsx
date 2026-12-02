"use client";

import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { RadioCard, RadioCards } from "@/components/ui/radio-cards";
import { GENRES, NOVEL_SUBGENRES } from "@/content/catalog";
import { DUR, EASE_OUT } from "@/design/motion";
import { cn } from "@/lib/cn";
import type { GenreId, NovelSubgenre } from "@/lib/book";
import { FieldLabel } from "../step-card";

interface GenrePickerProps {
  /** Null until the person picks one or types an idea it can be read from. */
  value: GenreId | null;
  subgenre: NovelSubgenre;
  /** The shown pick came from the idea, not from the person. */
  detected: boolean;
  onGenre: (genre: GenreId) => void;
  onSubgenre: (subgenre: NovelSubgenre) => void;
}

/**
 * "What kind of book?": five genre cards (one Tab stop, arrow keys move the pick), and for a novel its sub-genre.
 * Cards stack as rows on phones and stand side by side from tablet width; the pick turns black, like the other option cards.
 */
export function GenrePicker({ value, subgenre, detected, onGenre, onSubgenre }: GenrePickerProps) {
  const subHint = NOVEL_SUBGENRES.find((s) => s.value === subgenre)?.hint;
  return (
    <div>
      <FieldLabel id="genre-label" hint={detected ? "Picked from your idea" : undefined}>
        What kind of book?
      </FieldLabel>
      <RadioCards
        label="What kind of book?"
        value={value}
        onValueChange={onGenre}
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-5 md:gap-3"
      >
        {GENRES.map((g) => (
          <RadioCard
            key={g.id}
            value={g.id}
            layoutId="genre-bg"
            highlight="inset-0 rounded-lg bg-inverse"
            className={cn(
              "flex items-center gap-3 rounded-lg border p-3 text-left md:flex-col md:items-start md:gap-2",
              "transition-[border-color,color,box-shadow,translate] duration-base ease-out",
              value === g.id
                ? "border-transparent text-ink-inverse"
                : "border-line bg-surface text-ink hover:-translate-y-px hover:border-line-strong hover:shadow-card",
            )}
          >
            {(on) => (
              <>
                <span
                  className={cn(
                    "relative grid size-9 shrink-0 place-items-center rounded-md transition-colors duration-fast",
                    on ? "bg-ink-inverse/12 text-ink-inverse" : "bg-tint-sky text-icon-sky",
                  )}
                >
                  <Icon name={g.icon} size={20} soft={on ? "dark" : "light"} />
                </span>
                <span className="relative">
                  <span className="block text-balance text-label font-medium">{g.label}</span>
                  <span className={cn("block text-balance text-body-s", on ? "text-ink-inverse/70" : "text-ink-3")}>
                    {g.hint}
                  </span>
                </span>
              </>
            )}
          </RadioCard>
        ))}
      </RadioCards>

      <AnimatePresence initial={false}>
        {value === "novel" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              <FieldLabel id="subgenre-label" hint={subHint}>
                Which kind of novel?
              </FieldLabel>
              <SubgenreChips value={subgenre} onChange={onSubgenre} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** A novel's sub-genre as a row of pill radios that wraps on narrow screens. */
export function SubgenreChips({ value, onChange }: { value: NovelSubgenre; onChange: (subgenre: NovelSubgenre) => void }) {
  return (
    <RadioCards label="Which kind of novel?" value={value} onValueChange={onChange} className="flex flex-wrap gap-2">
      {NOVEL_SUBGENRES.map((s) => (
        <RadioCard
          key={s.value}
          value={s.value}
          title={s.hint}
          layoutId="subgenre-bg"
          highlight="inset-0 rounded-full bg-inverse"
          className={cn(
            "h-8 rounded-full px-3.5 text-label-s font-medium transition-colors duration-fast",
            value === s.value ? "text-ink-inverse" : "bg-tint-sky text-ink hover:bg-muted-hover",
          )}
        >
          <span className="relative">{s.label}</span>
        </RadioCard>
      ))}
    </RadioCards>
  );
}
