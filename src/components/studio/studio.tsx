"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";
import { DUR, EASE_OUT } from "@/design/motion";
import { bookProgress, finishBook, INTERVIEW_STEPS } from "@/lib/draft";
import { useDispatch, useDraft, useHydrateStore, useStore } from "@/lib/store";
import { BookStep } from "./book-step";
import { CoverStep } from "./cover-step";
import { DemoPanel } from "./demo-panel";
import { DoneStep } from "./done-step";
import { EditDetailsDialog } from "./edit-details";
import { FinishCheck } from "./finish";
import { ExamplesDialog, HelpDialog } from "./info-dialogs";
import { Rail } from "./rail";
import { DetailsStep } from "./steps/details";
import { IdeaStep } from "./steps/idea";
import { OutlineStep } from "./steps/outline";
import { TitleStep } from "./steps/title";
import { TouchStep } from "./steps/touch";
import { StudioHeader } from "./studio-header";
import { Writer } from "./writer";

export function Studio() {
  const hydrated = useHydrateStore();
  const draft = useDraft();
  const dispatch = useDispatch();
  const [help, setHelp] = useState(false);
  const [examples, setExamples] = useState(false);
  const [finishCheck, setFinishCheck] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  // An example picked while a draft has work in it waits here for "Start a new book".
  const [replaceWith, setReplaceWith] = useState<string | null>(null);
  const stepIndex = !draft
    ? 0
    : draft.phase === "interview"
      ? INTERVIEW_STEPS.indexOf(draft.step)
      : 10 + ["cover", "book", "done"].indexOf(draft.phase);
  // Slide direction follows the flow: forward slides left, back slides right.
  const [nav, setNav] = useState({ index: stepIndex, dir: 1 });
  if (nav.index !== stepIndex) setNav({ index: stepIndex, dir: stepIndex > nav.index ? 1 : -1 });
  const dir = nav.dir;

  useEffect(() => {
    if (hydrated && !useStore.getState().draft) useStore.getState().newDraft();
  }, [hydrated]);

  if (!hydrated || !draft) {
    return <div className="min-h-dvh" aria-busy="true" />;
  }

  const finish = () => {
    const p = bookProgress(draft);
    if (p.failed > 0) {
      setFinishCheck(true);
      return;
    }
    track("book_finished", { chapters: p.total, style: draft.style });
    dispatch(finishBook);
  };

  const viewKey = draft.phase === "interview" ? draft.step : draft.phase;

  return (
    <div className="min-h-dvh lg:pl-[5.5rem]">
      <Rail onHelp={() => setHelp(true)} onExamples={() => setExamples(true)} />
      <StudioHeader draft={draft} onEditDetails={() => setDetailsOpen(true)} onFinish={finish} />

      <main className="px-3 pb-6 sm:px-4 lg:pr-6 lg:pl-0">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={viewKey}
            custom={dir}
            initial={{ opacity: 0, x: dir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -16 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
          >
            {draft.phase === "interview" && draft.step === "idea" && <IdeaStep />}
            {draft.phase === "interview" && draft.step === "details" && <DetailsStep />}
            {draft.phase === "interview" && draft.step === "touch" && <TouchStep />}
            {draft.phase === "interview" && draft.step === "title" && <TitleStep />}
            {draft.phase === "interview" && draft.step === "outline" && <OutlineStep />}
            {draft.phase === "cover" && <CoverStep />}
            {draft.phase === "book" && <BookStep />}
            {draft.phase === "done" && <DoneStep />}
          </motion.div>
        </AnimatePresence>
      </main>

      <EditDetailsDialog open={detailsOpen} onOpenChange={setDetailsOpen} />
      <Writer />
      <DemoPanel />
      <HelpDialog open={help} onOpenChange={setHelp} />
      <ExamplesDialog
        open={examples}
        onOpenChange={setExamples}
        onStart={(idea) => {
          setExamples(false);
          const d = useStore.getState().draft;
          const hasWork = d && (d.phase !== "interview" || d.reached > 0);
          if (hasWork) setReplaceWith(idea);
          else useStore.getState().newDraft(idea);
        }}
      />
      <Dialog
        open={replaceWith !== null}
        onOpenChange={(open) => !open && setReplaceWith(null)}
        title="Start a new book from this idea?"
        description="Your current draft will be replaced."
        footer={
          <>
            <Button variant="secondary" onClick={() => setReplaceWith(null)}>
              Keep this book
            </Button>
            <Button
              onClick={() => {
                if (replaceWith !== null) useStore.getState().newDraft(replaceWith);
                setReplaceWith(null);
              }}
            >
              Start a new book
            </Button>
          </>
        }
      />
      {draft.phase === "book" && <FinishCheck open={finishCheck} onOpenChange={setFinishCheck} draft={draft} />}
    </div>
  );
}
