"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { LogoMark } from "@/components/ui/logo";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { bookProgress, failedChapters, finishBook, INTERVIEW_STEPS, retryChapters, setPhase, type Draft } from "@/lib/draft";
import { useDispatch, useDraft, useHydrateStore, useStore } from "@/lib/store";
import { BookStep } from "./book-step";
import { CoverStep } from "./cover-step";
import { DemoPanel } from "./demo-panel";
import { DoneStep } from "./done-step";
import { ExamplesDialog, HelpDialog } from "./info-dialogs";
import { useStepNav } from "./nav";
import { Rail } from "./rail";
import { SavedIndicator } from "./saved";
import { Stepper, type StepDef } from "./stepper";
import { DetailsStep } from "./steps/details";
import { IdeaStep } from "./steps/idea";
import { OutlineStep } from "./steps/outline";
import { EditDetailsDialog } from "./edit-details";
import { TitleStep } from "./steps/title";
import { TouchStep } from "./steps/touch";
import { Writer } from "./writer";

const STEP_META = {
  idea: { label: "Idea", icon: "lamp-on" },
  details: { label: "Details", icon: "profile-2user" },
  touch: { label: "Your touch", icon: "microphone-2" },
  title: { label: "Title", icon: "text" },
  outline: { label: "Outline", icon: "task-square" },
} as const;

function useInterviewSteps(draft: Draft): StepDef[] {
  const { go } = useStepNav();
  const current = INTERVIEW_STEPS.indexOf(draft.step);
  return INTERVIEW_STEPS.map((id, i) => ({
    id,
    label: STEP_META[id].label,
    icon: STEP_META[id].icon,
    state: i === current ? "active" : i < current || i <= draft.reached ? (i < current ? "done" : "todo") : "locked",
    // Steps already reached stay reachable; later ones need the earlier answers first.
    onSelect: i <= draft.reached && draft.answers.idea.trim() ? () => go(id) : undefined,
  }));
}

function writingSteps(draft: Draft, dispatch: ReturnType<typeof useDispatch>, onEditDetails: () => void): StepDef[] {
  const p = bookProgress(draft);
  const phase = draft.phase;
  const started = p.ready + p.failed > 0 || p.writingIndex >= 0;
  return [
    // "Your book" opens the title and author for small fixes; the answers that shaped the chapters stay settled.
    { id: "book", label: "Your book", icon: "book-saved", state: "done", onSelect: onEditDetails },
    {
      id: "cover",
      label: "Cover",
      icon: "gallery",
      state: phase === "cover" ? "active" : "done",
      onSelect: phase === "book" ? () => dispatch(setPhase, "cover") : undefined,
    },
    {
      id: "chapters",
      label: "Chapters",
      icon: "book",
      state: phase === "book" ? "active" : phase === "done" ? "done" : started ? "todo" : "locked",
      onSelect: phase !== "book" && started ? () => dispatch(setPhase, "book") : undefined,
    },
    {
      id: "finish",
      label: "Finish",
      icon: "document-download",
      state: phase === "done" ? "active" : p.busy || p.total === 0 ? "locked" : "todo",
    },
  ];
}

function FinishButton({ draft, onFinish }: { draft: Draft; onFinish: () => void }) {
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
            "opacity-0 transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100 group-focus-within:opacity-100",
            shown && "opacity-100",
          )}
        >
          Available when all {p.total} chapters are ready ({p.ready} of {p.total} so far)
        </p>
      )}
    </div>
  );
}

function FinishCheck({ open, onOpenChange, draft }: { open: boolean; onOpenChange: (o: boolean) => void; draft: Draft }) {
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
      <header className="sticky top-0 z-20 grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:grid-cols-[1fr_auto_1fr] sm:py-4 lg:px-6">
        {/* Content scrolls under the header: a blurred backing that fades out keeps the stepper readable. */}
        <span
          aria-hidden
          className="absolute inset-0 -z-10 bg-[rgb(246_243_239/0.55)] backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
        />
        <div>
          <Link
            href="/"
            aria-label="Bindery home"
            className="grid size-10 place-items-center rounded-full bg-surface shadow-soft lg:hidden"
          >
            <LogoMark size={20} />
          </Link>
        </div>
        <div className="justify-self-center">
          {draft.phase === "interview" ? (
            <InterviewStepper draft={draft} />
          ) : (
            <Stepper label="Writing progress" steps={writingSteps(draft, dispatch, () => setDetailsOpen(true))} />
          )}
        </div>
        <div className="flex items-center justify-end gap-3 sm:gap-4">
          <SavedIndicator savedAt={draft.savedAt} visible={!!draft.answers.idea.trim() && draft.savedAt > 0} />
          {draft.phase === "book" && <FinishButton draft={draft} onFinish={finish} />}
        </div>
      </header>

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

function InterviewStepper({ draft }: { draft: Draft }) {
  return <Stepper label="Interview steps" steps={useInterviewSteps(draft)} />;
}
