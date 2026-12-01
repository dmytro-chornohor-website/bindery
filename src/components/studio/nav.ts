"use client";

import { track } from "@/lib/analytics";
import { goToStep, nextStep, previousStep, type InterviewStep } from "@/lib/draft";
import { useDispatch, useStore } from "@/lib/store";

/** Moving between interview steps. Leaving a step applies what it decided. */
export function useStepNav() {
  const dispatch = useDispatch();

  const go = (step: InterviewStep) => dispatch(goToStep, step);

  const next = () => {
    const d = useStore.getState().draft;
    if (!d) return;
    track("step_completed", { step: d.step });
    dispatch(nextStep);
  };

  const back = () => dispatch(previousStep);

  return { go, next, back };
}
