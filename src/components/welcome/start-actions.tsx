"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Cover } from "@/components/book/cover";
import { coverPick } from "@/lib/covers";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { Dialog } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";
import { DUR, EASE_OUT } from "@/design/motion";
import { getBook } from "@/lib/sim";
import { kickerOf, useHydrateStore, useStore, type Draft } from "@/lib/store";

const STEP_NAMES: Record<string, string> = {
  idea: "Your idea",
  details: "Details",
  touch: "Your touch",
  title: "Title",
  outline: "Outline",
};

function where(d: Draft) {
  if (d.phase === "done") return "Finished · ready to share";
  if (d.phase === "book") return "Writing chapters";
  if (d.phase === "cover") return "Choosing the cover";
  return `Next: ${STEP_NAMES[d.step]}`;
}

/** Start or continue. "Continue your book" only appears for a returning visitor with a saved draft (v3 change #3). */
export function StartActions() {
  const router = useRouter();
  const hydrated = useHydrateStore();
  const draft = useStore((s) => s.draft);
  const [confirm, setConfirm] = useState<"new" | "delete" | null>(null);
  const hasDraft = !!draft && (draft.answers.idea.trim().length > 0 || draft.phase !== "interview");

  useEffect(() => track("welcome_viewed", { returning: hasDraft }), [hasDraft]);
  useEffect(() => router.prefetch("/create"), [router]);

  const resume = () => {
    if (!draft) return;
    track("draft_resumed", { phase: draft.phase });
    router.push("/create");
  };

  const remove = () => {
    track("draft_deleted", { phase: draft?.phase });
    setConfirm(null);
    useStore.getState().discard();
  };

  const draftTitle = draft ? draft.answers.title || draft.answers.idea || "Your book" : "";

  const start = () => {
    track("start_clicked");
    useStore.getState().newDraft();
    router.push("/create");
  };

  return (
    <div className="min-h-[3.25rem]">
      <AnimatePresence mode="wait" initial={false}>
        {!hydrated ? (
          <motion.div key="wait" className="h-[3.25rem]" />
        ) : hasDraft && draft ? (
          <motion.div
            key="continue"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="flex flex-col items-start gap-3"
          >
            <div className="group relative">
              <button
                type="button"
                onClick={resume}
                aria-label={`Continue “${draftTitle}”`}
                className="flex items-center gap-3 rounded-lg border border-line bg-surface/80 p-2 pr-4 text-left shadow-soft transition-[border-color,box-shadow,background-color] duration-[var(--dur-fast)] hover:border-line-strong hover:bg-surface hover:shadow-card"
              >
                <Cover
                  compact
                  className="w-10 shrink-0"
                  title={draft.answers.title || draft.answers.idea.slice(0, 24) || "Your book"}
                  kicker={kickerOf(draft)}
                  author={draft.answers.author}
                  mood={draft.answers.mood}
                  art={coverPick(getBook(draft.baseId), draft.cover, draft.answers.mood).art}
                  layout={coverPick(getBook(draft.baseId), draft.cover, draft.answers.mood).layout}
                  sizes="40px"
                />
                <div className="min-w-0">
                  <p className="max-w-[18rem] truncate text-label font-medium text-ink">
                    {draft.answers.title || draft.answers.idea}
                  </p>
                  <p className="text-body-s text-ink-3">{where(draft)}</p>
                </div>
                <Icon
                  name="arrow-right"
                  size={18}
                  className="ml-2 text-icon-2 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:text-icon"
                />
              </button>
              <IconButton
                icon="close-circle"
                label={`Delete “${draftTitle}”`}
                size="sm"
                onClick={() => setConfirm("delete")}
                className="absolute -right-3 -top-3"
              />
            </div>
            <div className="flex gap-3">
              <Button size="lg" iconRight="arrow-right" onClick={resume}>
                Continue your book
              </Button>
              <Button size="lg" variant="ghost" onClick={() => setConfirm("new")}>
                New book
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: DUR.base }}>
            <Button size="lg" iconRight="arrow-right" onClick={start}>
              Start your book
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      <Dialog
        open={confirm === "new"}
        onOpenChange={(open) => !open && setConfirm(null)}
        title="Start a new book?"
        description="You can only keep one draft on this device for now. Starting a new book replaces the one you have."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Continue my draft
            </Button>
            <Button onClick={start}>Replace and start</Button>
          </>
        }
      />
      <Dialog
        open={confirm === "delete"}
        onOpenChange={(open) => !open && setConfirm(null)}
        title="Delete this book?"
        description={`“${draftTitle}” and everything you wrote for it will be removed from this device. This can’t be undone. Links you already shared keep working.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Keep it
            </Button>
            <Button onClick={remove}>Delete book</Button>
          </>
        }
      />
    </div>
  );
}
