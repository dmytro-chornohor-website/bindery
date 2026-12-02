"use client";

import { bookProgress, INTERVIEW_STEPS, setPhase, type Draft } from "@/lib/draft";
import { useDispatch } from "@/lib/store";
import { useStepNav } from "./nav";
import { Stepper, type StepDef } from "./stepper";

/** The stepper in the studio header: the five interview steps, then Your book → Cover → Chapters → Finish. */
export function StudioStepper({ draft, onEditDetails }: { draft: Draft; onEditDetails: () => void }) {
  return draft.phase === "interview" ? (
    <InterviewStepper draft={draft} />
  ) : (
    <WritingStepper draft={draft} onEditDetails={onEditDetails} />
  );
}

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

function WritingStepper({ draft, onEditDetails }: { draft: Draft; onEditDetails: () => void }) {
  const dispatch = useDispatch();
  const p = bookProgress(draft);
  const phase = draft.phase;
  const started = p.ready + p.failed > 0 || p.writingIndex >= 0;
  const steps: StepDef[] = [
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
  return <Stepper label="Writing progress" steps={steps} />;
}

function InterviewStepper({ draft }: { draft: Draft }) {
  return <Stepper label="Interview steps" steps={useInterviewSteps(draft)} />;
}
