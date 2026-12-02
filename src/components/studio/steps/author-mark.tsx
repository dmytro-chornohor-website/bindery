"use client";

import { useRef, useState, type ReactNode } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { shrinkImage, shrinkSignature } from "@/lib/images";
import { TEXT_LIMITS } from "@/lib/book";
import { setPhoto, setSignature, updateAnswers } from "@/lib/draft";
import { useDispatch, useRequiredDraft } from "@/lib/store";
import { SignaturePad } from "../signature-pad";
import { FieldLabel, inputCls } from "../step-card";

/** "Your mark on the book": the author's name, a signature and a photo, all optional. */
export function AuthorMark() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const [fileError, setFileError] = useState<string | null>(null);

  return (
    <div className="mt-10">
      <FieldLabel hint="optional">Your mark on the book</FieldLabel>
      <div className="grid gap-3 md:grid-cols-[1fr_1.15fr_1.15fr]">
        <div>
          <label htmlFor="author" className="sr-only">
            Your name
          </label>
          <input
            id="author"
            value={draft.answers.author}
            maxLength={TEXT_LIMITS.author}
            placeholder="Your name"
            autoComplete="name"
            onChange={(e) => dispatch(updateAnswers, { author: e.target.value })}
            className={cn(inputCls, "h-[3.25rem]")}
          />
        </div>
        <SignatureField onError={setFileError} />
        <PhotoField onError={setFileError} />
      </div>
      <p className={cn("mt-3 text-caption", fileError ? "text-ink-danger" : "text-ink-3")} role={fileError ? "alert" : undefined}>
        {fileError ?? "Your name goes on the cover. The signature and photo appear on the title page and in “About the author”."}
      </p>
    </div>
  );
}

/** An upload error to show, or null once a new file is on its way. */
type OnError = (message: string | null) => void;

/** A hidden file picker for images; the visible control opens it through the returned `open`. */
function useImagePicker(onFile: (file: File) => Promise<void>, onError: OnError) {
  const input = useRef<HTMLInputElement>(null);
  const element = (
    <input
      ref={input}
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
          onError(null);
          await onFile(f);
        } catch (err) {
          onError((err as Error).message);
        }
      }}
    />
  );
  return { element, open: () => input.current?.click() };
}

/** Signature: drawn in a dialog, or uploaded as an image. */
function SignatureField({ onError }: { onError: OnError }) {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const save = (sig: string | undefined) => {
    dispatch(setSignature, sig);
    setOpen(false);
  };
  const upload = useImagePicker(async (f) => save(await shrinkSignature(f)), onError);

  return (
    <>
      <MarkCard
        tone="lilac"
        title="Signature"
        hint={draft.signature ? "Change or remove" : "Draw or upload"}
        onClick={() => setOpen(true)}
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
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Your signature"
        description="It appears on the title page, like a signed copy."
      >
        <SignaturePad onCancel={() => setOpen(false)} onSave={save} />
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line-subtle pt-4 text-label-s">
          <button type="button" className="font-medium text-ink-sky hover:underline" onClick={upload.open}>
            Upload an image instead
          </button>
          {draft.signature && (
            <button type="button" className="font-medium text-ink-danger hover:underline" onClick={() => save(undefined)}>
              Remove signature
            </button>
          )}
          {upload.element}
        </div>
      </Dialog>
    </>
  );
}

/** Author photo: one tap uploads, the next removes it. */
function PhotoField({ onError }: { onError: OnError }) {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const upload = useImagePicker(async (f) => dispatch(setPhoto, await shrinkImage(f)), onError);

  return (
    <>
      <MarkCard
        tone="peach"
        title="Author photo"
        hint={draft.photo ? "Change or remove" : "For “About the author”"}
        onClick={() => (draft.photo ? dispatch(setPhoto, undefined) : upload.open())}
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
      {upload.element}
    </>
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
  preview: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-[3.25rem] items-center gap-3 rounded-lg border px-3.5 text-left transition-[border-color,box-shadow] duration-fast hover:shadow-card",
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
