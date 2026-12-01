"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { MicButton } from "@/components/ui/mic-button";
import { TagList } from "@/components/ui/tag-list";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/lib/motion";
import { useDraft, useEdit } from "@/lib/store";
import { formatTime, useSpeech } from "@/lib/use-speech";
import { useStepNav } from "../nav";
import { FieldLabel, StepCard } from "../step-card";

const join = (a: string, b: string) => (a.trim() ? `${a.trim()} ${b}` : b);

export function TouchStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const { next, back } = useStepNav();
  const a = draft.answers;
  const [expanded, setExpanded] = useState(false);
  const boxRef = useRef<HTMLTextAreaElement>(null);

  const setTouch = (v: string) =>
    edit((d) => {
      d.answers.touch = v;
    });
  const speech = useSpeech(
    (phrase) =>
      edit((d) => {
        d.answers.touch = join(d.answers.touch, phrase);
      }),
    a.kind === "guide"
      ? "Every Sunday my grandma made a huge pot of lentil soup and froze it in jars. On busy weeknights we thawed one, added a handful of pasta, and dinner was ready in fifteen minutes."
      : "My grandfather kept a lamp in the window every night, even after the boats stopped coming. He said someone out there might still be finding their way home.",
  );

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [a.touch, speech.interim]);

  const toggleMic = () => {
    if (speech.listening) speech.stop();
    else {
      track("touch_dictation_started");
      speech.start();
    }
  };

  const hasText = !!a.touch.trim();

  return (
    <StepCard
      art="/images/step-your-touch.jpg"
      artPosition="50% 30%"
      artLabel="Step 3 of 5 · Your touch · optional"
      title="Make it yours"
      lead={
        a.kind === "guide"
          ? "Tell a story, tip or example only you know. Type it or just talk — we'll keep your words."
          : "A memory, a line of dialogue, a place you know well. Type it or just talk — we'll keep your words."
      }
      onBack={back}
      onNext={next}
      onSkip={hasText || a.include.length || a.exclude.length ? undefined : next}
    >
      <div
        className={cn(
          "rounded-lg border-2 bg-surface p-[1.125rem] transition-[border-color,box-shadow] duration-[var(--dur-base)]",
          speech.listening
            ? "border-line-focus shadow-[0_0_0_0.25rem_var(--sky-50)]"
            : "border-line focus-within:border-line-focus focus-within:shadow-[0_0_0_0.25rem_var(--sky-50)]",
        )}
      >
        <div className="mb-2 flex h-6 items-center justify-between">
          <AnimatePresence mode="popLayout" initial={false}>
            {speech.listening ? (
              <motion.span
                key="listening"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 text-label-s font-medium text-ink-accent"
                role="status"
              >
                <span className="size-2 rounded-full bg-accent motion-safe:animate-pulse" aria-hidden />
                {speech.demo ? "Demo dictation" : "Listening"} · {formatTime(speech.seconds)}
              </motion.span>
            ) : (
              <motion.label
                key="label"
                htmlFor="touch"
                className="text-label-s font-medium text-ink-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Your story, in your words
              </motion.label>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-1.5 rounded-sm text-label-s font-medium text-ink-sky hover:underline"
          >
            <Icon name="maximize-4" size={16} className="text-icon-sky" />
            Expand
          </button>
        </div>
        <div className="relative">
          <textarea
            id="touch"
            ref={boxRef}
            rows={3}
            maxLength={2000}
            value={a.touch}
            onChange={(e) => setTouch(e.target.value)}
            placeholder={
              a.kind === "guide"
                ? "e.g. Every Sunday my grandma made a huge pot of lentil soup and froze it in jars…"
                : "e.g. My grandfather kept a lamp in the window every night, even after the boats stopped coming…"
            }
            className="block w-full resize-none bg-transparent text-[1.0625rem] leading-[1.625rem] text-ink placeholder:text-ink-3 focus:outline-none"
          />
          {speech.interim && (
            <p aria-hidden className="mt-1 text-[1.0625rem] leading-[1.625rem] text-ink-3">
              {speech.interim}
            </p>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-caption text-ink-3">
            {speech.listening ? "Grey words are still being heard" : hasText ? `${a.touch.trim().split(/\s+/).length} words` : ""}
          </p>
          {speech.supported && <MicButton listening={speech.listening} onClick={toggleMic} />}
        </div>
      </div>
      <AnimatePresence>
        {speech.error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            role="alert"
            className="mt-2 text-body-s text-ink-danger"
          >
            {speech.error}
            {speech.canDemo && (
              <button
                type="button"
                onClick={speech.startDemo}
                className="ml-2 font-medium text-ink-sky underline-offset-4 hover:underline"
              >
                Show a demo instead
              </button>
            )}
          </motion.p>
        )}
      </AnimatePresence>
      <p className="mt-2 flex items-start gap-1.5 text-caption text-ink-3">
        <Icon name="info-circle" size={14} className="mt-px text-icon-2" />
        {speech.live
          ? "Speech becomes text in your browser (Chrome uses Google for this). Nothing is recorded or stored as audio."
          : "This browser can't do voice typing, so Dictate plays a short demo of how it works. Chrome, Edge and Safari do the real thing."}
      </p>

      <div className="mt-8 flex flex-col gap-6">
        <div>
          <FieldLabel hint="topics, stories or ideas">Must include</FieldLabel>
          <TagList
            label="Must include"
            tone="mint"
            items={a.include}
            placeholder="e.g. Grandma's lentil soup"
            onChange={(items) =>
              edit((d) => {
                d.answers.include = items;
              })
            }
          />
        </div>
        <div>
          <FieldLabel hint="topics the book should never bring up">Leave out</FieldLabel>
          <TagList
            label="Leave out"
            tone="danger"
            items={a.exclude}
            placeholder="e.g. Calorie counting"
            onChange={(items) =>
              edit((d) => {
                d.answers.exclude = items;
              })
            }
          />
        </div>
      </div>

      <Dialog
        open={expanded}
        onOpenChange={(o) => {
          setExpanded(o);
          if (!o && speech.listening) speech.stop();
        }}
        title="Your story"
        description="Reread and fix anything voice typing got wrong. This goes into your book word for word."
        className="max-w-[47.5rem]"
        footer={
          <>
            {speech.supported && <MicButton listening={speech.listening} onClick={toggleMic} />}
            <Button onClick={() => setExpanded(false)}>Done</Button>
          </>
        }
      >
        <label htmlFor="touch-expanded" className="sr-only">
          Your story
        </label>
        <textarea
          id="touch-expanded"
          autoFocus
          value={a.touch}
          maxLength={2000}
          onChange={(e) => setTouch(e.target.value)}
          className="block min-h-[20rem] w-full resize-y rounded-lg border border-line bg-subtle p-5 font-serif text-[1.1875rem] leading-8 text-ink focus:border-line-focus focus:outline-none"
        />
        {speech.interim && <p className="mt-2 font-serif text-[1.1875rem] leading-8 text-ink-3">{speech.interim}</p>}
      </Dialog>
    </StepCard>
  );
}
