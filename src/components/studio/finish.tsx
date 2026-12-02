"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { bookProgress, failedChapters, finishBook, retryChapters, type Draft } from "@/lib/draft";
import { useDispatch } from "@/lib/store";

/** "Finish book" in the header: locked, with a hint saying why, until every chapter is written. */
export function FinishButton({ draft, onFinish }: { draft: Draft; onFinish: () => void }) {
  const p = bookProgress(draft);
  const blocked = p.busy;
  const [shown, setShown] = useState(false);
  // Own hint instead of a tooltip: it must also appear on click, which tooltips close on.
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setShown(false), 2800);
    return () => window.clearTimeout(t);
  }, [shown]);
  return (
    <div className="group relative">
      <Button
        size="sm"
        variant={blocked ? "secondary" : "primary"}
        iconRight={blocked ? "lock" : "arrow-right"}
        aria-disabled={blocked}
        aria-label="Finish book"
        aria-describedby={blocked ? "finish-hint" : undefined}
        className={blocked ? "cursor-not-allowed text-ink-3" : undefined}
        onClick={() => {
          if (blocked) {
            track("finish_blocked", { ready: p.ready, total: p.total });
            setShown(true);
            return;
          }
          onFinish();
        }}
      >
        <span className="max-sm:hidden">Finish book</span>
        <span className="sm:hidden">Finish</span>
      </Button>
      {blocked && (
        <p
          id="finish-hint"
          role="status"
          className={cn(
            "pointer-events-none absolute right-0 top-[calc(100%+0.5rem)] z-50 w-max max-w-[17.5rem] rounded-md bg-inverse px-3 py-2 text-body-s text-ink-inverse shadow-raised",
            "opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-within:opacity-100",
            shown && "opacity-100",
          )}
        >
          Available when all {p.total} chapters are ready ({p.ready} of {p.total} so far)
        </p>
      )}
    </div>
  );
}

/** Finishing with a failed chapter: try it again, or finish without it. */
export function FinishCheck({ open, onOpenChange, draft }: { open: boolean; onOpenChange: (o: boolean) => void; draft: Draft }) {
  const dispatch = useDispatch();
  const failed = failedChapters(draft);
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="One chapter isn't written"
      description={`${failed.map((c) => `“${c.title}”`).join(", ")} couldn't be written. Try again, or finish without it — you can add it later from Edit book.`}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={() => {
              dispatch(
                retryChapters,
                failed.map((c) => c.id),
              );
              onOpenChange(false);
            }}
          >
            Try again
          </Button>
          <Button
            onClick={() => {
              track("book_finished", { chapters: draft.outline.length - failed.length, skipped: failed.length });
              dispatch(finishBook);
              onOpenChange(false);
            }}
          >
            Finish without it
          </Button>
        </>
      }
    />
  );
}
