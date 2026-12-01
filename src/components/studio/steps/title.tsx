"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { shrinkImage, shrinkSignature } from "@/lib/images";
import { DUR, EASE_OUT, SPRING } from "@/lib/motion";
import { getBook, titleOptions } from "@/lib/sim";
import { useDraft, useEdit } from "@/lib/store";
import { useStepNav } from "../nav";
import { SignaturePad } from "../signature-pad";
import { FieldLabel, inputCls, StepCard } from "../step-card";

export function TitleStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const { next, back } = useStepNav();
  const a = draft.answers;
  const all = titleOptions(getBook(draft.baseId), a);
  const shown = Array.from({ length: Math.min(4, all.length) }, (_, i) => all[(draft.titleOffset + i) % all.length]);
  const isOwn = !all.some((o) => o.title === a.title);
  const [own, setOwn] = useState(isOwn);
  const [sigOpen, setSigOpen] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const sigInput = useRef<HTMLInputElement>(null);

  // The cover steps the type down for long titles; past this it can't stay readable.
  const TITLE_MAX = 60;
  const titleTooLong = a.title.length > TITLE_MAX;
  const titleEmpty = !a.title.trim();

  const pick = (title: string, subtitle: string) => {
    setOwn(false);
    edit((d) => {
      d.answers.title = title;
      d.answers.subtitle = subtitle;
    });
  };

  return (
    <StepCard
      art="/images/step-title.jpg"
      artPosition="50% 25%"
      artLabel="Step 4 of 5 · Title"
      title="Pick a title"
      aside={
        <Button
          variant="tool"
          size="sm"
          icon="refresh-2"
          onClick={() =>
            edit((d) => {
              d.titleOffset = (d.titleOffset + 4) % Math.max(all.length, 1);
            })
          }
        >
          {all.length > 4 ? `${Math.min(3, all.length - 4)} more ideas` : "More ideas"}
        </Button>
      }
      onBack={back}
      onNext={next}
      nextDisabled={titleEmpty || titleTooLong}
    >
      <div role="radiogroup" aria-label="Title suggestions" className="grid gap-3 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((o, i) => {
            const on = !own && a.title === o.title;
            return (
              <motion.button
                key={o.title}
                type="button"
                role="radio"
                aria-checked={on}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: DUR.base, ease: EASE_OUT, delay: i * 0.04 }}
                onClick={() => pick(o.title, o.subtitle)}
                className={cn(
                  "relative flex items-start gap-3 rounded-lg border p-4 pl-[1.125rem] text-left transition-[border-color,background-color] duration-[var(--dur-fast)]",
                  on ? "border-transparent bg-surface" : "border-line-sky bg-subtle hover:border-line-strong hover:bg-surface",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="title-ring"
                    transition={SPRING}
                    className="absolute -inset-px rounded-lg border-2 border-line-selected"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[1.375rem] font-semibold leading-7 tracking-[-0.01em] text-ink">
                    {o.title}
                  </span>
                  <span className="mt-1.5 block text-body-s text-ink-2">{o.subtitle}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-[var(--dur-fast)]",
                    on ? "border-inverse bg-inverse text-ink-inverse" : "border-line-strong bg-surface",
                  )}
                >
                  {on && <Icon name="tick-circle" size={16} soft="dark" />}
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-4">
        {!own ? (
          <button
            type="button"
            onClick={() => {
              setOwn(true);
              edit((d) => {
                d.answers.title = "";
                d.answers.subtitle = "";
              });
            }}
            className="inline-flex items-center gap-2 rounded-sm text-label-s font-medium text-ink-sky hover:underline"
          >
            <Icon name="edit-2" size={16} className="text-icon-sky" />
            Write my own title
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
            className="grid gap-3 md:grid-cols-[1.4fr_1fr]"
          >
            <div>
              <label htmlFor="own-title" className="sr-only">
                Your title
              </label>
              <input
                id="own-title"
                autoFocus
                value={a.title}
                maxLength={TITLE_MAX}
                placeholder="Your title"
                aria-invalid={titleTooLong}
                aria-describedby="title-hint"
                onChange={(e) =>
                  edit((d) => {
                    d.answers.title = e.target.value;
                  })
                }
                className={cn(inputCls, "h-12 font-serif text-[1.25rem]")}
              />
              <p id="title-hint" className={cn("mt-1.5 text-caption", titleTooLong ? "text-ink-danger" : "text-ink-3")}>
                {a.title.length}/{TITLE_MAX} ·{" "}
                {a.title.length > 40 ? "Long titles get smaller type on the cover." : "Short titles read best on a cover."}
              </p>
            </div>
            <div>
              <label htmlFor="own-subtitle" className="sr-only">
                Subtitle (optional)
              </label>
              <input
                id="own-subtitle"
                value={a.subtitle}
                maxLength={80}
                placeholder="Subtitle (optional)"
                onChange={(e) =>
                  edit((d) => {
                    d.answers.subtitle = e.target.value;
                  })
                }
                className={cn(inputCls, "h-12")}
              />
            </div>
          </motion.div>
        )}
      </div>

      <div className="mt-10">
        <FieldLabel hint="optional">Your mark on the book</FieldLabel>
        <div className="grid gap-3 md:grid-cols-[1fr_1.15fr_1.15fr]">
          <div>
            <label htmlFor="author" className="sr-only">
              Your name
            </label>
            <input
              id="author"
              value={a.author}
              maxLength={40}
              placeholder="Your name"
              autoComplete="name"
              onChange={(e) =>
                edit((d) => {
                  d.answers.author = e.target.value;
                })
              }
              className={cn(inputCls, "h-[3.25rem]")}
            />
          </div>
          <MarkCard
            tone="lilac"
            title="Signature"
            hint={draft.signature ? "Change or remove" : "Draw or upload"}
            onClick={() => setSigOpen(true)}
            preview={
              draft.signature ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={draft.signature} alt="Your signature" className="h-8 w-16 object-contain" />
              ) : (
                <svg viewBox="0 0 64 24" className="h-6 w-16 text-ink" aria-hidden>
                  <path
                    d="M2 18c6-10 9-12 10-8s-2 9 2 6 6-12 9-9-1 10 3 8 5-9 8-7 2 6 6 5 8-6 12-6 6 3 10 1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              )
            }
          />
          <MarkCard
            tone="peach"
            title="Author photo"
            hint={draft.photo ? "Change or remove" : "For “About the author”"}
            onClick={() => (draft.photo ? edit((d) => void (d.photo = undefined)) : photoInput.current?.click())}
            preview={
              draft.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={draft.photo} alt="Your photo" className="size-9 rounded-full object-cover" />
              ) : (
                <span className="grid size-9 place-items-center rounded-full bg-surface text-icon-accent">
                  <Icon name="add-circle" size={20} />
                </span>
              )
            }
          />
          <input
            ref={photoInput}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              try {
                setFileError(null);
                const photo = await shrinkImage(f);
                edit((d) => void (d.photo = photo));
              } catch (err) {
                setFileError((err as Error).message);
              }
            }}
          />
        </div>
        <p
          className={cn("mt-3 text-caption", fileError ? "text-ink-danger" : "text-ink-3")}
          role={fileError ? "alert" : undefined}
        >
          {fileError ??
            "Your name goes on the cover. The signature and photo appear on the title page and in “About the author”."}
        </p>
      </div>

      <Dialog
        open={sigOpen}
        onOpenChange={setSigOpen}
        title="Your signature"
        description="It appears on the title page, like a signed copy."
      >
        <SignaturePad
          onCancel={() => setSigOpen(false)}
          onSave={(sig) => {
            edit((d) => void (d.signature = sig));
            setSigOpen(false);
          }}
        />
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line-subtle pt-4 text-label-s">
          <button type="button" className="font-medium text-ink-sky hover:underline" onClick={() => sigInput.current?.click()}>
            Upload an image instead
          </button>
          {draft.signature && (
            <button
              type="button"
              className="font-medium text-ink-danger hover:underline"
              onClick={() => {
                edit((d) => void (d.signature = undefined));
                setSigOpen(false);
              }}
            >
              Remove signature
            </button>
          )}
          <input
            ref={sigInput}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              try {
                const sig = await shrinkSignature(f);
                edit((d) => void (d.signature = sig));
                setSigOpen(false);
              } catch (err) {
                setFileError((err as Error).message);
              }
            }}
          />
        </div>
      </Dialog>
    </StepCard>
  );
}

function MarkCard({
  tone,
  title,
  hint,
  preview,
  onClick,
}: {
  tone: "lilac" | "peach";
  title: string;
  hint: string;
  preview: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-[3.25rem] items-center gap-3 rounded-lg border px-3.5 text-left transition-[border-color,box-shadow] duration-[var(--dur-fast)] hover:shadow-card",
        tone === "lilac" ? "border-line-lilac bg-tint-lilac" : "border-line-peach bg-tint-peach",
      )}
    >
      {preview}
      <span>
        <span className="block text-label-s font-medium text-ink">{title}</span>
        <span className="block text-caption text-ink-2">{hint}</span>
      </span>
    </button>
  );
}
