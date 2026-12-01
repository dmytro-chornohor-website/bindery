"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion, type Variants } from "motion/react";
import { useState, type ReactNode } from "react";
import { INTERVIEW_STEPS, type InterviewStep } from "@/lib/store";

/** Interview steps shown as a stack of cards; Outline has its own wide layout and only peeks from the back. */
export const STACK_STEPS: InterviewStep[] = ["idea", "details", "touch", "title"];

const NAMES: Record<InterviewStep, string> = {
  idea: "Your idea",
  details: "Details",
  touch: "Your touch",
  title: "Title",
  outline: "Outline",
};

/** Room above the front card for the peeking cards; StepCard subtracts it from its full height. */
const GAP = "2.5rem";
/** Where the cards behind sit: smaller and higher, so their top edges show. Index 2 is the hidden slot they come from. */
const SLOTS = [
  { scale: 0.95, y: "-1.25rem", opacity: 1 },
  { scale: 0.9, y: "-2.5rem", opacity: 1 },
  { scale: 0.85, y: "-3.5rem", opacity: 0 },
];
/** A spring with no bounce, about a second long: weighty, calm, never wobbly. */
const SPRING = { type: "spring", duration: 0.8, bounce: 0 } as const;

const front: Variants = {
  // Forward: the next card was waiting in slot 0 and moves up to the front. Back: the previous card rises back into place.
  enter: (dir: number) => (dir > 0 ? { y: SLOTS[0].y, scale: SLOTS[0].scale, opacity: 1 } : { y: "8rem", scale: 1, opacity: 0 }),
  // Opacity settles fast so a returning card never leaves the empty stack showing for long.
  center: { y: 0, scale: 1, opacity: 1, transition: { ...SPRING, opacity: { duration: 0.2 } } },
  // Forward: the finished card drops away. Back: it slides back into the stack.
  exit: (dir: number) =>
    dir > 0
      ? { y: "100%", scale: 1, opacity: 1, zIndex: 20 }
      : { y: SLOTS[0].y, scale: SLOTS[0].scale, opacity: 0, zIndex: 0, transition: { duration: 0.25 } },
};

const fade: Variants = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } };

export function StepStack({ step, children }: { step: InterviewStep; children: ReactNode }) {
  const reduce = useReducedMotion();
  const index = INTERVIEW_STEPS.indexOf(step);
  const [nav, setNav] = useState({ index, dir: 1 });
  if (nav.index !== index) setNav({ index, dir: index > nav.index ? 1 : -1 });
  const upcoming = INTERVIEW_STEPS.slice(index + 1, index + 3);

  return (
    <div
      className="relative mx-auto w-full max-w-[50rem] overflow-y-clip"
      style={{ paddingTop: GAP, ["--stack-gap" as string]: GAP }}
    >
      <AnimatePresence initial={false}>
        {upcoming.map((s, i) => (
          <motion.div
            key={s}
            aria-hidden
            initial={reduce ? false : SLOTS[i + 1]}
            animate={reduce ? { ...SLOTS[i], transition: { duration: 0 } } : SLOTS[i]}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={SPRING}
            style={{ top: GAP, zIndex: 2 - i }}
            className="absolute inset-x-0 bottom-0 origin-top rounded-xl border border-line-subtle bg-surface shadow-card"
          >
            <span className="flex h-5 items-center gap-2 px-5 text-caption font-medium text-ink-3">
              <span className="tabular-nums">{INTERVIEW_STEPS.indexOf(s) + 1}</span>
              {NAMES[s]}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence initial={false} mode="popLayout" custom={nav.dir}>
        <FrontCard key={step} dir={nav.dir} reduce={!!reduce}>
          {children}
        </FrontCard>
      </AnimatePresence>
    </div>
  );
}

/** The card in front. While it animates away it is inert: its buttons can't be pressed twice or reached by screen readers. */
function FrontCard({ dir, reduce, children }: { dir: number; reduce: boolean; children: ReactNode }) {
  const present = useIsPresent();
  return (
    <motion.div
      custom={dir}
      variants={reduce ? fade : front}
      initial="enter"
      animate="center"
      exit="exit"
      transition={reduce ? { duration: 0.2 } : SPRING}
      inert={!present}
      aria-hidden={present ? undefined : true}
      className="relative z-10 origin-top will-change-transform"
    >
      {children}
    </motion.div>
  );
}
