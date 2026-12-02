"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { getBook, MAX_CHAPTERS, MIN_CHAPTERS, outlinePages } from "@/lib/book";
import { addOutlineChapter, anotherOutline, setStyle, startWriting } from "@/lib/draft";
import { useDispatch, useRequiredDraft } from "@/lib/store";
import { useStepNav } from "../nav";
import { BackButton, StepProgress, stickyActions } from "../step-card";
import { StylePicker } from "../style-picker";
import { OutlineList } from "./outline-list";
import { OutlineSummary } from "./outline-summary";
import { PasteOutlineDialog } from "./paste-outline";

export function OutlineStep() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const { back } = useStepNav();
  const [pasteOpen, setPasteOpen] = useState(false);
  const a = draft.answers;
  const book = getBook(draft.baseId);
  const tooFew = draft.outline.length < MIN_CHAPTERS;
  const { perChapter, total: totalPages } = outlinePages(book, a, draft.outline, draft.style);

  const write = () => {
    if (tooFew) return;
    track("outline_edited", { chapters: draft.outline.length, dirty: draft.outlineDirty });
    dispatch(startWriting);
  };

  // ⌘/Ctrl+Enter writes the book. Subscribed once; the event always sees the current outline.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      write();
    }
  });
  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-column gap-gutter xl:max-w-studio xl:grid-cols-[minmax(0,31.25rem)_minmax(0,1fr)]">
      {/* calm visual on the left, the work on the right (v3 change #17) */}
      <OutlineSummary draft={draft} />

      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-panel md:min-h-panel md:px-10 md:py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h1 font-semibold text-ink">Check your chapters</h1>
          <p className="text-body-s text-ink-3">≈ {totalPages} pages · fixing the structure now is free</p>
        </div>
        {book.template && (
          // Honest about the simulation: reviewers will try their own topic.
          <p className="mt-3 flex items-start gap-2 rounded-md border border-line-sky bg-tint-sky px-3 py-2 text-body-s text-ink-2">
            <Icon name="info-circle" size={16} className="mt-0.5 shrink-0 text-icon-sky" />
            <span>
              Prototype note: the four example books are written in full. For your own topic, your words go into the title,
              chapter lines and your story; the chapter text is sample text adapted to your topic.
            </span>
          </p>
        )}
        <OutlineList chapters={perChapter} />
        {tooFew && (
          <p role="alert" className="mt-2 text-body-s text-ink-danger">
            A book needs at least {MIN_CHAPTERS} chapters. Add one or try another outline.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="tool"
            size="sm"
            icon="add-circle"
            disabled={draft.outline.length >= MAX_CHAPTERS}
            onClick={() => dispatch(addOutlineChapter)}
          >
            Add chapter
          </Button>
          <Button variant="tool" size="sm" icon="refresh-2" onClick={() => dispatch(anotherOutline)}>
            Another outline
          </Button>
          <Button variant="tool" size="sm" icon="task-square" onClick={() => setPasteOpen(true)}>
            Paste my own
          </Button>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-baseline gap-2">
            <p className="text-label font-medium text-ink">Book style</p>
            <span className="text-body-s text-ink-3">change any time</span>
          </div>
          <StylePicker value={draft.style} onChange={(style) => dispatch(setStyle, style)} />
        </div>

        <div className="mt-auto pt-6">
          <Banner tone="success" icon="timer">
            Next: pick your cover, then chapters are written one by one — read each as soon as it&apos;s ready.
          </Banner>
          <footer className={cn("mt-5 flex items-center gap-3", stickyActions)}>
            <BackButton onClick={back} />
            <StepProgress />
            <div className="ml-auto flex items-center gap-3 max-sm:flex-1 max-sm:justify-end">
              <Button
                onClick={write}
                disabled={tooFew}
                iconRight="arrow-right"
                aria-keyshortcuts="Control+Enter Meta+Enter"
                className="max-sm:flex-1"
              >
                Write my book
              </Button>
            </div>
          </footer>
        </div>
      </section>

      <PasteOutlineDialog open={pasteOpen} onOpenChange={setPasteOpen} baseId={draft.baseId} />
    </div>
  );
}
