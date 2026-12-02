"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/cn";
import { CHAPTER_TITLE_MAX, getBook, MAX_CHAPTERS, MIN_CHAPTERS, parseOutline } from "@/lib/book";
import { setOutline } from "@/lib/draft";
import { useDispatch } from "@/lib/store";

/** "Paste my own": one chapter per line, previewed as numbered chapters before it replaces the outline. */
export function PasteOutlineDialog({
  open,
  onOpenChange,
  baseId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The book the pasted chapters borrow their icons and text from. */
  baseId: string;
}) {
  const dispatch = useDispatch();
  const [pasted, setPasted] = useState("");
  // Parsed once per edit of the pasted text, so the preview, the count and "Use this outline" share the same ids.
  const parsed = useMemo(() => parseOutline(pasted, getBook(baseId)), [pasted, baseId]);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Paste your own outline"
      description="One chapter per line. Add a short note after a dash if you like: “Pantry basics — what to buy once”."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={parsed.length < MIN_CHAPTERS}
            onClick={() => {
              dispatch(setOutline, parsed);
              onOpenChange(false);
              setPasted("");
            }}
          >
            Use this outline
          </Button>
        </>
      }
    >
      <label htmlFor="paste-outline" className="sr-only">
        Your outline
      </label>
      <textarea
        id="paste-outline"
        autoFocus
        value={pasted}
        onChange={(e) => setPasted(e.target.value)}
        placeholder={"1. Why I started\n2. The first month\n3. What I'd do differently"}
        className="block min-h-[13.75rem] w-full resize-y rounded-lg border border-line bg-subtle p-4 text-body-l text-ink focus:border-line-focus focus:outline-none"
      />
      <p className={cn("mt-2 text-caption", pasted && parsed.length < MIN_CHAPTERS ? "text-ink-danger" : "text-ink-3")}>
        {parsed.length} of {MAX_CHAPTERS} chapters · at least {MIN_CHAPTERS} needed · titles up to {CHAPTER_TITLE_MAX} characters
        {pasted.split("\n").filter((l) => l.trim()).length > MAX_CHAPTERS && ` · only the first ${MAX_CHAPTERS} lines are used`}
      </p>
      {/* Numbers are added for you: whatever the pasted lines start with, the chapters come out 1, 2, 3… */}
      {parsed.length > 0 && (
        <ol className="mt-3 max-h-48 overflow-y-auto rounded-lg border border-line-subtle bg-surface p-3 text-body-s text-ink">
          {parsed.map((c, i) => (
            <li key={c.id} className="flex gap-2 py-0.5">
              <span className="w-6 shrink-0 text-right tabular-nums text-ink-3">{i + 1}.</span>
              <span className="min-w-0 truncate">
                {c.title}
                {c.summary && <span className="text-ink-3"> — {c.summary}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Dialog>
  );
}
