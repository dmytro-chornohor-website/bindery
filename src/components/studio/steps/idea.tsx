"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { Chip } from "@/components/ui/chip";
import { EXAMPLE_CHIPS, genreLabel } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR } from "@/design/motion";
import { Button } from "@/components/ui/button";
import { detectGenre, isVague, kindOf, type GenreId, type NovelSubgenre } from "@/lib/book";
import { pickExampleIdea, pickGenre, pickSubgenre, setIdea as setIdeaAction } from "@/lib/draft";
import { useDispatch, useRequiredDraft } from "@/lib/store";
import { useStepNav } from "../nav";
import { StepCard } from "../step-card";
import { GenrePicker } from "./genre-picker";

/** The guided path: this idea leads to the fully illustrated example book. */
const DEMO_IDEA = "Dinner in 20 minutes for busy parents";

export function IdeaStep() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const { next } = useStepNav();
  const ref = useRef<HTMLTextAreaElement>(null);
  const a = draft.answers;
  const idea = a.idea;
  // The genre follows the idea as it's typed (see setIdea) until the person picks one; nothing is picked for an empty idea.
  const genre: GenreId | null = a.genreOverridden || idea.trim() ? a.genre : null;
  const detected = genre !== null && !a.genreOverridden;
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

  const setIdea = (idea: string) => dispatch(setIdeaAction, idea);

  const choose = (to: GenreId) => {
    const from = detectGenre(idea);
    if (idea.trim() && from.genre !== to) track("genre_overridden", { from: from.genre, to });
    dispatch(pickGenre, to);
  };

  const chooseSubgenre = (to: NovelSubgenre) => dispatch(pickSubgenre, to);

  return (
    <StepCard
      art="/images/step-idea.jpg"
      artPosition="50% 25%"
      title={genre && kindOf(genre) === "story" ? "What's your story about?" : "What's your book about?"}
      lead="A sentence is plenty. You can change it later."
      onNext={next}
      nextDisabled={!idea.trim()}
      footerNote={
        !idea.trim() ? <span className="hidden text-body-s text-ink-3 sm:inline">Type an idea or pick an example</span> : null
      }
    >
      {/* The kind of book comes first: it shapes every chapter. Typing first still works; the genre follows the idea. */}
      <div className="mb-8">
        <GenrePicker value={genre} subgenre={a.subgenre} detected={detected} onGenre={choose} onSubgenre={chooseSubgenre} />
        <p className="sr-only" aria-live="polite">
          {detected && genre ? `Looks like a ${genreLabel(genre, a.subgenre).toLowerCase()}.` : ""}
        </p>
      </div>

      <div
        className={cn(
          "rounded-lg border-2 bg-surface p-[1.125rem] transition-[border-color,box-shadow] duration-base",
          "border-line focus-within:border-line-focus focus-within:shadow-focus",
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
          className="block w-full resize-none bg-transparent text-lead text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-none"
        />
        {!idea.trim() && !typing && (
          <div className="mt-3 flex justify-end">
            <Button variant="tool" size="sm" icon="magicpen" onClick={typeForMe}>
              Type it for me
            </Button>
          </div>
        )}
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
                dispatch(pickExampleIdea, c.idea);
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
