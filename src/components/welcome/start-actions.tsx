"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Cover, coverLayouts } from "@/components/book/cover";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";
import { DUR, EASE_OUT } from "@/lib/motion";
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
  const [confirm, setConfirm] = useState(false);
  const hasDraft = !!draft && (draft.answers.idea.trim().length > 0 || draft.phase !== "interview");

  useEffect(() => track("welcome_viewed", { returning: hasDraft }), [hasDraft]);
  useEffect(() => router.prefetch("/create"), [router]);

  const start = () => {
    track("start_clicked");
    useStore.getState().newDraft();
    router.push("/create");
  };

  return (
    <div className="min-h-[52px]">
      <AnimatePresence mode="wait" initial={false}>
        {!hydrated ? (
          <motion.div key="wait" className="h-[52px]" />
        ) : hasDraft && draft ? (
          <motion.div
            key="continue"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 rounded-lg border border-line bg-subtle p-2 pr-4">
              <Cover
                compact
                className="w-10 shrink-0"
                title={draft.answers.title || draft.answers.idea.slice(0, 24) || "Your book"}
                kicker={kickerOf(draft)}
                author={draft.answers.author}
                mood={draft.answers.mood}
                art={getBook(draft.baseId).coverArt}
                layout={coverLayouts(!!getBook(draft.baseId).coverArt)[draft.cover.variant]}
                sizes="40px"
              />
              <div className="min-w-0">
                <p className="max-w-[240px] truncate text-label font-medium text-ink">
                  {draft.answers.title || draft.answers.idea}
                </p>
                <p className="text-body-s text-ink-3">{where(draft)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                size="lg"
                iconRight="arrow-right"
                onClick={() => {
                  track("draft_resumed", { phase: draft.phase });
                  router.push("/create");
                }}
              >
                Continue your book
              </Button>
              <Button size="lg" variant="ghost" onClick={() => setConfirm(true)}>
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
        open={confirm}
        onOpenChange={setConfirm}
        title="Start a new book?"
        description="You can only keep one draft on this device for now. Starting a new book replaces the one you have."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Continue my draft
            </Button>
            <Button onClick={start}>Replace and start</Button>
          </>
        }
      />
    </div>
  );
}
