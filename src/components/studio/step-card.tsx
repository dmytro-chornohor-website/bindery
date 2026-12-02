"use client";

import Image from "next/image";
import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { INTERVIEW_STEPS } from "@/lib/draft";
import { useDraft } from "@/lib/store";

interface StepCardProps {
  art: string;
  /** Focal point of the illustration (CSS object-position), so faces never get cropped. */
  artPosition?: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  onSkip?: () => void;
  footerNote?: ReactNode;
  className?: string;
}

/**
 * One interview question per screen: illustration strip, question, answer, footer actions.
 * Ctrl/⌘ + Enter still continues (announced on the button), but no Mac-only hint is shown.
 */
export function StepCard({
  art,
  artPosition = "50% 35%",
  title,
  lead,
  aside,
  children,
  onBack,
  onNext,
  nextLabel = "Continue",
  nextDisabled,
  onSkip,
  footerNote,
  className,
}: StepCardProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !nextDisabled) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, nextDisabled]);

  return (
    <section
      className={cn(
        "mx-auto flex w-full max-w-[50rem] flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-panel md:p-10 md:pt-6",
        // A full-height card only where the screen is tall enough to hold it; phones scroll naturally.
        "md:min-h-panel",
        className,
      )}
    >
      {/* A short, calm strip that scales with the card (no height cap, so it never turns into a cropped sliver
          on wide screens). `sizes` is in px because the root font grows on large monitors and rem in `sizes`
          would not: the card is at most 50rem × 1.375. */}
      <div className="relative aspect-[16/4] overflow-hidden rounded-lg bg-muted">
        <Image
          src={art}
          alt=""
          fill
          sizes="(min-width: 768px) 1100px, 100vw"
          priority
          className="object-cover"
          style={{ objectPosition: artPosition }}
        />
      </div>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4 sm:mt-8">
        <div>
          <h1 className="text-h1 font-semibold text-ink">{title}</h1>
          {lead && <p className="mt-2 text-body text-ink-2">{lead}</p>}
        </div>
        {aside}
      </div>
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
      <footer className={cn("mt-10 flex items-center gap-3", stickyActions)}>
        {onBack && <BackButton onClick={onBack} />}
        <StepProgress />
        {footerNote}
        <div className="ml-auto flex min-w-0 items-center gap-3 max-sm:flex-1 max-sm:justify-end max-sm:gap-2">
          {onSkip && (
            <Button variant="ghost" onClick={onSkip} aria-label="Skip for now" className="max-sm:px-3">
              <span className="sm:hidden">Skip</span>
              <span className="max-sm:hidden">Skip for now</span>
            </Button>
          )}
          <Button
            onClick={onNext}
            disabled={nextDisabled}
            iconRight="arrow-right"
            aria-keyshortcuts="Control+Enter Meta+Enter"
            className="max-sm:flex-1"
          >
            {nextLabel}
          </Button>
        </div>
      </footer>
    </section>
  );
}

/** Five small segments by the main action: how many steps are done and left, where the eye lands last. */
export function StepProgress() {
  const draft = useDraft();
  if (!draft) return null;
  const current = INTERVIEW_STEPS.indexOf(draft.step);
  return (
    <div className="flex items-center gap-2.5">
      <ol className="flex gap-1" aria-label={`Step ${current + 1} of ${INTERVIEW_STEPS.length}`}>
        {INTERVIEW_STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === current ? "step" : undefined}
            className={cn(
              "h-1.5 rounded-full transition-colors duration-base",
              i === current ? "w-6 bg-inverse" : "w-3",
              i < current && "bg-icon-sky",
              i > current && "bg-line-strong",
            )}
          />
        ))}
      </ol>
      <span className="hidden text-caption text-ink-3 lg:inline" aria-hidden>
        {current + 1} of {INTERVIEW_STEPS.length}
      </span>
    </div>
  );
}

/**
 * Phones: the step's actions stick to the bottom of the screen, so "Continue" is always one tap away.
 * The negative margins match the card padding (p-5 / sm:p-panel) so the bar spans the card edge to edge.
 */
export const stickyActions =
  "max-md:sticky max-md:bottom-0 max-md:z-10 max-md:-mx-5 max-md:-mb-5 max-md:rounded-b-xl max-md:border-t max-md:border-line-subtle max-md:bg-surface/95 max-md:px-5 max-md:py-3 max-md:backdrop-blur sm:max-md:-mx-panel sm:max-md:-mb-panel sm:max-md:px-panel";

/** "Back" — an arrow on phones to leave room for the main action. */
export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" onClick={onClick} aria-label="Back" className="max-sm:w-11 max-sm:px-0">
      <Icon name="arrow-left" size={20} soft="light" className="sm:hidden" />
      <span className="max-sm:hidden">Back</span>
    </Button>
  );
}

/** Label above a group of controls, with an optional quiet hint. */
export function FieldLabel({
  children,
  hint,
  htmlFor,
  id,
}: {
  children: ReactNode;
  hint?: string;
  htmlFor?: string;
  id?: string;
}) {
  return (
    <div className="mb-2 flex items-baseline gap-2">
      {htmlFor ? (
        <label htmlFor={htmlFor} id={id} className="text-label font-medium text-ink">
          {children}
        </label>
      ) : (
        <p id={id} className="text-label font-medium text-ink">
          {children}
        </p>
      )}
      {hint && <span className="text-body-s text-ink-3">{hint}</span>}
    </div>
  );
}

export const inputCls =
  "w-full rounded-lg border border-line bg-surface px-4 text-body-l text-ink placeholder:text-ink-3 transition-[border-color,box-shadow] duration-fast hover:border-line-strong focus:border-line-focus focus:outline-none focus:ring-4 focus:ring-focus-halo";
