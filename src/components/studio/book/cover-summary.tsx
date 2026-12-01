"use client";

import { kickerOf, type Draft } from "@/lib/draft";
import { DraftCover } from "../draft-cover";
import { EditDetailsButton } from "../edit-details";

/** The "Cover" pill: the book's cover, title and contents, each chapter one click away. */
export function CoverSummary({ draft, onView }: { draft: Draft; onView: (id: string) => void }) {
  const a = draft.answers;
  return (
    <div className="mx-auto flex max-w-[38.75rem] flex-col items-center gap-8 py-4 text-center md:flex-row md:text-left">
      <DraftCover draft={draft} className="w-[15rem] shrink-0 shadow-cover" sizes="240px" />
      <div>
        <p className="text-overline font-semibold uppercase text-ink-accent">{kickerOf(draft)}</p>
        <h2 className="mt-2 font-serif text-book-title font-semibold text-ink">{a.title}</h2>
        {a.subtitle && <p className="mt-2 font-serif text-[1.1875rem] italic text-ink-2">{a.subtitle}</p>}
        <EditDetailsButton className="mt-4" />
        <ol className="mt-6 flex flex-col gap-1.5 text-left text-body text-ink-2">
          {draft.outline.map((c, i) => (
            <li key={c.id}>
              <button type="button" className="hover:text-ink hover:underline" onClick={() => onView(c.id)}>
                {i + 1}. {c.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
