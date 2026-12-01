"use client";

import { useState } from "react";
import { BlockView } from "@/components/book/chapter-view";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import type { Block } from "@/lib/book";
import { cn } from "@/lib/cn";

const fieldCls =
  "w-full resize-none rounded-md border border-line bg-subtle px-3 py-2 text-ink focus:border-line-focus focus:bg-surface focus:outline-none";

/** A textarea that grows with its text. */
function GrowArea({
  label,
  value,
  onChange,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <textarea
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      ref={(el) => {
        if (el) {
          el.style.height = "auto";
          el.style.height = `${el.scrollHeight + 2}px`;
        }
      }}
      className={cn(fieldCls, className)}
    />
  );
}

/** Every piece of text in the chapter is editable by hand: paragraphs, headings, lists, tips and quotes. */
export function TextEditor({
  blocks,
  onSave,
  onCancel,
}: {
  blocks: Block[];
  onSave: (b: Block[]) => void;
  onCancel: () => void;
}) {
  const [local, setLocal] = useState(blocks);
  const set = (i: number, b: Block) => setLocal(local.map((x, j) => (j === i ? b : x)));
  return (
    <div className="mx-auto flex w-full max-w-[38.75rem] flex-col gap-4">
      <Banner tone="info" icon="edit-2">
        Editing the chapter by hand. Changes save when you press Save.
      </Banner>
      {local.map((b, i) => {
        const n = i + 1;
        switch (b.type) {
          case "p":
          case "author":
            return (
              <GrowArea
                key={i}
                label={b.type === "author" ? `Your story (block ${n})` : `Paragraph ${n}`}
                value={b.text}
                onChange={(text) => set(i, { ...b, text })}
                className="font-serif text-book-body"
              />
            );
          case "h":
            return (
              <input
                key={i}
                aria-label={`Heading ${n}`}
                value={b.text}
                onChange={(e) => set(i, { ...b, text: e.target.value })}
                className={cn(fieldCls, "font-sans text-h3 font-semibold")}
              />
            );
          case "quote":
            return (
              <GrowArea
                key={i}
                label={`Quote ${n}`}
                value={b.text}
                onChange={(text) => set(i, { ...b, text })}
                className="font-serif text-[1.25rem] italic"
              />
            );
          case "tip":
            return (
              <div key={i} className="flex flex-col gap-2 rounded-lg border border-line-mint bg-tint-mint p-3">
                <input
                  aria-label={`Tip title ${n}`}
                  value={b.title}
                  onChange={(e) => set(i, { ...b, title: e.target.value })}
                  className={cn(fieldCls, "bg-surface text-label font-semibold")}
                />
                <GrowArea
                  label={`Tip text ${n}`}
                  value={b.text}
                  onChange={(text) => set(i, { ...b, text })}
                  className="bg-surface text-body"
                />
              </div>
            );
          case "list":
            return (
              <div key={i}>
                <GrowArea
                  label={`List ${n}, one item per line`}
                  value={b.items.join("\n")}
                  onChange={(v) => set(i, { ...b, items: v.split("\n") })}
                  className="font-serif text-book-body"
                />
                <p className="mt-1 text-caption text-ink-3">One item per line</p>
              </div>
            );
          default:
            return (
              <div key={i} className="opacity-60">
                <BlockView block={b} />
              </div>
            );
        }
      })}
      <div className="sticky bottom-0 flex justify-end gap-2 bg-surface/95 py-3 backdrop-blur">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() =>
            onSave(local.map((b) => (b.type === "list" ? { ...b, items: b.items.map((x) => x.trim()).filter(Boolean) } : b)))
          }
        >
          Save text
        </Button>
      </div>
    </div>
  );
}
