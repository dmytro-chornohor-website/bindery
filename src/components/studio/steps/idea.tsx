"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { EXAMPLE_CHIPS } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { detectKind, isVague } from "@/lib/sim";
import { useDraft, useEdit } from "@/lib/store";
import { useStepNav } from "../nav";
import { StepCard } from "../step-card";

/** The guided path: this idea leads to the fully illustrated example book. */
const DEMO_IDEA = "Dinner in 20 minutes for busy parents";

export function IdeaStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const { next } = useStepNav();
  const ref = useRef<HTMLTextAreaElement>(null);
  const a = draft.answers;
  const idea = a.idea;
  const guess = detectKind(idea);
  const kind = a.kindOverridden ? a.kind : guess.kind;
  const showKind = idea.trim().split(/\s+/).length >= 3;
  const vague = isVague(idea);
  const [typing, setTyping] = useState(false);
  const typer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(typer.current), []);

  // Types the demo idea letter by letter, as if someone were writing it; instant with reduced motion.
  const typeForMe = () => {
    track("demo_idea_typed");
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant) {
      setIdea(DEMO_IDEA);
      return;
    }
    setTyping(true);
    let i = 0;
    window.clearInterval(typer.current);
    typer.current = window.setInterval(() => {
      i += 1;
      setIdea(DEMO_IDEA.slice(0, i));
      if (i >= DEMO_IDEA.length) {
        window.clearInterval(typer.current);
        setTyping(false);
        ref.current?.focus({ preventScroll: true });
      }
    }, 38);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [idea]);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  const setIdea = (value: string) =>
    edit((d) => {
      d.answers.idea = value;
    });

  const flipKind = () => {
    const to = kind === "guide" ? "story" : "guide";
    track("kind_overridden", { from: kind, to });
    edit((d) => {
      d.answers.kind = to;
      d.answers.kindOverridden = true;
    });
  };

  return (
    <StepCard
      art="/images/step-idea.jpg"
      artPosition="50% 25%"
      artLabel="Step 1 of 5 · Your idea"
      title={kind === "story" && showKind ? "What's your story about?" : "What's your book about?"}
      lead="A sentence is plenty. You can change it later."
      onNext={next}
      nextDisabled={!idea.trim()}
      footerNote={
        !idea.trim() ? <span className="hidden text-body-s text-ink-3 sm:inline">Type an idea or pick an example</span> : null
      }
    >
      <div
        className={cn(
          "rounded-lg border-2 bg-surface p-[1.125rem] transition-[border-color,box-shadow] duration-[var(--dur-base)]",
          "border-line focus-within:border-line-focus focus-within:shadow-[0_0_0_0.25rem_var(--sky-50)]",
        )}
      >
        <label htmlFor="idea" className="sr-only">
          Your book idea
        </label>
        <textarea
          id="idea"
          ref={ref}
          rows={1}
          value={idea}
          maxLength={280}
          readOnly={typing}
          onChange={(e) => setIdea(e.target.value)}
          placeholder={`e.g. ${DEMO_IDEA}`}
          className="block w-full resize-none bg-transparent text-[1.125rem] leading-7 text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-none"
        />
        {!idea.trim() && !typing && (
          <div className="mt-3 flex justify-end">
            <Button variant="tool" size="sm" icon="magicpen" onClick={typeForMe}>
              Type it for me
            </Button>
          </div>
        )}
        <AnimatePresence initial={false}>
          {showKind && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
              className="mt-3"
            >
              <div
                className="flex items-center gap-3 rounded-md border border-line-sky bg-tint-sky px-3 py-2 text-body-s text-ink"
                aria-live="polite"
              >
                <Icon name={kind === "guide" ? "book" : "moon"} size={18} className="text-icon-sky" />
                <span className="flex-1">
                  {kind === "guide"
                    ? "Looks like a guide — we'll ask who it's for and what they'll learn."
                    : "Looks like a story — we'll ask about the genre and your main character."}
                </span>
                <button
                  type="button"
                  onClick={flipKind}
                  className="shrink-0 rounded-sm font-medium text-ink-sky underline-offset-4 hover:underline"
                >
                  {kind === "guide" ? "It's a story" : "It's a guide"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {vague && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base }}
            className="mt-3 text-body-s text-ink-2"
            role="status"
          >
            Tell me a bit more — for example: <em>quick weeknight dinners for busy parents</em>. You can still continue.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-8">
        <p className="mb-2 text-body-s text-ink-3">Or start from an example</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_CHIPS.map((c) => (
            <Chip
              key={c.label}
              icon={c.icon}
              selected={idea === c.idea}
              onClick={() => {
                edit((d) => {
                  d.answers.idea = c.idea;
                  d.answers.kindOverridden = false;
                });
                ref.current?.focus({ preventScroll: true });
              }}
            >
              {c.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-8">
        <Banner tone="tip">
          Specific beats general: “dinners in 20 minutes for busy parents” makes a far better book than “cooking”.
        </Banner>
      </div>
    </StepCard>
  );
}
