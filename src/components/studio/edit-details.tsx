"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useDraft, useEdit } from "@/lib/store";
import { FieldLabel, inputCls } from "./step-card";

/** Same limits as the Title step, so the cover can always fit what's typed. */
const LIMITS = { title: 60, subtitle: 80, author: 40 } as const;

function Fields({ onDone }: { onDone: () => void }) {
  const draft = useDraft()!;
  const edit = useEdit();
  const [title, setTitle] = useState(draft.answers.title);
  const [subtitle, setSubtitle] = useState(draft.answers.subtitle);
  const [author, setAuthor] = useState(draft.answers.author);
  const valid = title.trim().length > 0;

  const save = () => {
    if (!valid) return;
    track("book_details_edited", { titleChanged: title.trim() !== draft.answers.title });
    edit((d) => {
      d.answers.title = title.trim();
      d.answers.subtitle = subtitle.trim();
      d.answers.author = author.trim();
    });
    onDone();
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="flex flex-col gap-5"
    >
      <div>
        <FieldLabel htmlFor="edit-title" hint={`${title.length}/${LIMITS.title}`}>
          Title
        </FieldLabel>
        <input
          id="edit-title"
          autoFocus
          value={title}
          maxLength={LIMITS.title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!valid}
          className={cn(inputCls, "h-12 font-serif text-[1.25rem]")}
        />
        {!valid && <p className="mt-1.5 text-caption text-ink-danger">A book needs a title.</p>}
      </div>
      <div>
        <FieldLabel htmlFor="edit-subtitle" hint="optional">
          Subtitle
        </FieldLabel>
        <input
          id="edit-subtitle"
          value={subtitle}
          maxLength={LIMITS.subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className={cn(inputCls, "h-12")}
        />
      </div>
      <div>
        <FieldLabel htmlFor="edit-author" hint="optional">
          Your name
        </FieldLabel>
        <input
          id="edit-author"
          value={author}
          maxLength={LIMITS.author}
          autoComplete="name"
          onChange={(e) => setAuthor(e.target.value)}
          className={cn(inputCls, "h-12")}
        />
      </div>
      <div className="flex justify-end gap-3 pt-1">
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={!valid}>
          Save
        </Button>
      </div>
    </form>
  );
}

/** Fix a typo in the title or name after the book is written — without starting over. */
export function EditDetailsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Title & author"
      description="Changes show on the cover, in the PDF and in new share links. The chapters stay as they are."
    >
      {/* Remounts on each open, so the fields always start from the saved book. */}
      {open && <Fields onDone={() => onOpenChange(false)} />}
    </Dialog>
  );
}

export function EditDetailsButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tool" size="sm" icon="edit-2" onClick={() => setOpen(true)} className={className}>
        Edit title &amp; author
      </Button>
      <EditDetailsDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
