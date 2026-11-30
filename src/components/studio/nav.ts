"use client";

import { track } from "@/lib/analytics";
import { applyIdea, ensureOutline, ensureTitle, INTERVIEW_STEPS, useStore, type InterviewStep } from "@/lib/store";

/** Moving between interview steps. Leaving a step applies what it decided. */
export function useStepNav() {
  const edit = useStore((s) => s.edit);

  const go = (step: InterviewStep) =>
    edit((d) => {
      d.step = step;
      d.reached = Math.max(d.reached, INTERVIEW_STEPS.indexOf(step));
      if (step === "title" || step === "outline") ensureTitle(d);
      if (step === "outline") ensureOutline(d);
    });

  const next = () => {
    const d = useStore.getState().draft;
    if (!d) return;
    const i = INTERVIEW_STEPS.indexOf(d.step);
    track("step_completed", { step: d.step });
    if (d.step === "idea") edit(applyIdea);
    const to = INTERVIEW_STEPS[i + 1];
    if (to) go(to);
  };

  const back = () => {
    const d = useStore.getState().draft;
    if (!d) return;
    const i = INTERVIEW_STEPS.indexOf(d.step);
    if (i > 0) go(INTERVIEW_STEPS[i - 1]);
  };

  return { go, next, back };
}
