import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** One chapter of the style guide: a surface panel with an overline, a title and a short rule. */
export function Section({
  id,
  kicker,
  title,
  lead,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-6 rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-panel md:p-10"
    >
      <header className="max-w-[40rem]">
        <p className="text-overline font-semibold uppercase text-ink-accent">{kicker}</p>
        <h2 id={`${id}-title`} className="mt-2 text-h1 font-semibold text-ink">
          {title}
        </h2>
        <p className="mt-2 text-body text-ink-2">{lead}</p>
      </header>
      <div className="mt-8 flex flex-col gap-10">{children}</div>
    </section>
  );
}

/** A group inside a section: a small heading, an optional hint, then the specimens. */
export function Group({
  title,
  hint,
  children,
  className,
}: {
  title: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-h3 font-semibold text-ink">{title}</h3>
        {hint && <p className="text-body-s text-ink-3">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

/** A token or class name, set in mono so it reads as code. */
export function Code({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn("font-mono text-caption text-ink-2", className)}>{children}</code>;
}

/** A labelled specimen: the thing itself on a quiet stage, its name underneath. */
export function Specimen({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className={cn("m-0 flex flex-col gap-2", className)}>
      <div className="flex min-h-20 flex-wrap items-center gap-3 rounded-lg bg-subtle p-4">{children}</div>
      <figcaption className="text-caption text-ink-3">{label}</figcaption>
    </figure>
  );
}
