"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { Icon } from "./icon";

/** Editable list of short tags (Must include / Leave out). Same-hue stroke + icon per the tint rule. */
export function TagList({
  label,
  items,
  onChange,
  tone,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  tone: "mint" | "danger";
  placeholder: string;
}) {
  const [adding, setAdding] = useState(false);
  const [value, setValue] = useState("");
  const commit = () => {
    const v = value.trim();
    if (v && !items.includes(v)) onChange([...items, v]);
    setValue("");
    setAdding(false);
  };
  const toneCls =
    tone === "mint" ? "bg-tint-mint border-line-mint text-ink-success" : "bg-tint-danger border-line-danger text-ink-danger";
  return (
    <ul aria-label={label} className="flex flex-wrap items-center gap-2">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.li
            key={item}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border pl-3 pr-1.5 text-label-s font-medium",
              toneCls,
            )}
          >
            {item}
            <button
              type="button"
              aria-label={`Remove ${item}`}
              onClick={() => onChange(items.filter((i) => i !== item))}
              className="grid size-5 place-items-center rounded-full opacity-80 hover:opacity-100"
            >
              <Icon name="close-circle" size={16} />
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
      <li>
        {adding ? (
          <input
            autoFocus
            value={value}
            maxLength={60}
            aria-label={`Add to ${label}`}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commit();
              }
              if (e.key === "Escape") {
                setValue("");
                setAdding(false);
              }
            }}
            className="h-8 w-56 rounded-full border border-line-focus bg-surface px-3 text-label-s text-ink focus:outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-dashed border-line-strong px-3 text-label-s font-medium text-ink-2 hover:border-ink-3 hover:text-ink"
          >
            <Icon name="add-circle" size={16} />
            Add
          </button>
        )}
      </li>
    </ul>
  );
}
