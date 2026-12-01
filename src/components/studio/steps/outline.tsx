"use client";

import { AnimatePresence, motion, Reorder, useDragControls } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Cover } from "@/components/book/cover";
import { coverOptions } from "@/lib/covers";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { MOODS } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import { COVER_ARTS } from "@/content/catalog";
import {
  alternativeOutline,
  CHAPTER_TITLE_MAX,
  chapterBlocks,
  chapterImage,
  chapterPages,
  getBook,
  LENGTHS,
  parseOutline,
  type OutlineChapter,
} from "@/lib/sim";
import { kickerOf, uid, useDraft, useEdit, type Draft } from "@/lib/store";
import type { BookStyle } from "@/lib/types";
import { useStepNav } from "../nav";
import { BackButton, StepProgress, stickyActions } from "../step-card";
import { StylePicker } from "../style-picker";

export function startWriting(d: Draft) {
  d.phase = "cover";
  d.chapters = Object.fromEntries(
    d.outline.map((c) => [
      c.id,
      d.chapters[c.id] && d.chapters[c.id].status === "ready"
        ? d.chapters[c.id]
        : { status: "waiting" as const, progress: 0, blocks: [], chat: [] },
    ]),
  );
  d.activeChapter = d.outline[0]?.id ?? null;
  if (!d.coverChat.length) {
    d.coverChat = [
      {
        id: uid(),
        from: "ai",
        text: `Here are three covers for “${d.answers.title}”. Want anything different?`,
      },
    ];
  }
}

function ChapterRow({
  ch,
  index,
  pages,
  onRename,
  onDelete,
  canDelete,
  onMove,
}: {
  ch: OutlineChapter;
  index: number;
  pages: number;
  onRename: (title: string) => void;
  onDelete: () => void;
  canDelete: boolean;
  /** Keyboard reordering: arrow keys on the handle move the chapter up or down. */
  onMove: (delta: -1 | 1) => void;
}) {
  const controls = useDragControls();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(ch.title);
  const save = () => {
    const v = value.trim();
    if (v) onRename(v);
    else setValue(ch.title);
    setEditing(false);
  };
  return (
    <Reorder.Item
      value={ch}
      dragListener={false}
      dragControls={controls}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: DUR.base, ease: EASE_OUT }}
      whileDrag={{ scale: 1.01, boxShadow: "var(--shadow-raised)" }}
      className="group flex items-center gap-3 rounded-lg border border-line-sky bg-subtle py-2 pl-2 pr-2.5 hover:border-line-strong hover:bg-surface focus-within:bg-surface"
    >
      <button
        type="button"
        aria-label={`Move chapter ${index + 1}: drag, or use the up and down arrow keys`}
        onPointerDown={(e) => controls.start(e)}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            onMove(e.key === "ArrowUp" ? -1 : 1);
          }
        }}
        className="grid h-9 w-6 cursor-grab touch-none place-items-center text-icon-2 active:cursor-grabbing"
      >
        <svg viewBox="0 0 10 16" aria-hidden className="h-4 w-2.5">
          {[3, 8, 13].flatMap((y) => [2, 8].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />))}
        </svg>
      </button>
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-tint-peach text-icon-accent">
        <Icon name={ch.icon} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={value}
            maxLength={CHAPTER_TITLE_MAX}
            aria-label={`Rename chapter ${index + 1}`}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") {
                setValue(ch.title);
                setEditing(false);
              }
            }}
            className="w-full rounded-sm border border-line-focus bg-surface px-2 py-0.5 text-label font-medium text-ink focus:outline-none"
          />
        ) : (
          <p className="truncate text-label font-medium text-ink">
            {index + 1}. {ch.title}
          </p>
        )}
        {ch.summary && <p className="truncate text-body-s text-ink-2">{ch.summary}</p>}
      </div>
      <span className="shrink-0 whitespace-nowrap rounded-full bg-surface px-2.5 py-1 text-caption font-medium text-ink-2 shadow-soft">
        ~{pages} {pages === 1 ? "page" : "pages"}
      </span>
      <div className="flex opacity-60 transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100 group-focus-within:opacity-100">
        <IconButton
          icon="edit-2"
          label={`Rename “${ch.title}”`}
          tone="plain"
          size="sm"
          onClick={() => {
            setValue(ch.title);
            setEditing(true);
          }}
        />
        <IconButton icon="trash" label={`Delete “${ch.title}”`} tone="plain" size="sm" disabled={!canDelete} onClick={onDelete} />
      </div>
    </Reorder.Item>
  );
}

export function OutlineStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const { back } = useStepNav();
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasted, setPasted] = useState("");
  const a = draft.answers;
  const book = getBook(draft.baseId);
  // The cover the book will start with, so the summary card already looks like the book.
  const preview = coverOptions(book, 0, a.mood)[0];
  const tooFew = draft.outline.length < 3;
  const pages = draft.outline.map((ch, i) =>
    chapterPages(chapterBlocks(book, ch, i, a, draft.outline), draft.style, !!chapterImage(book, ch)),
  );
  const totalPages = 3 + pages.reduce((n, p) => n + p, 0) + (a.author.trim() ? 1 : 0);
  // A portrait illustration of this book fits the tall column; templates keep the generic one.
  const asideArt = COVER_ARTS[book.id]?.[1] ?? "/images/step-outline.jpg";

  const setOutline = (outline: OutlineChapter[]) =>
    edit((d) => {
      d.outline = outline;
      d.outlineDirty = true;
    });

  const write = () => {
    if (tooFew) return;
    track("outline_edited", { chapters: draft.outline.length, dirty: draft.outlineDirty });
    edit(startWriting);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        write();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const meta = [
    a.kind === "guide" ? "Guide" : "Story",
    a.kind === "guide" && a.audience ? `for ${a.audience.toLowerCase()}` : a.genre,
    MOODS[a.mood].label.toLowerCase(),
    LENGTHS[a.length].label.toLowerCase(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-[55rem] gap-4 xl:max-w-[96rem] xl:grid-cols-[minmax(0,31.25rem)_minmax(0,1fr)]">
      {/* calm visual on the left, the work on the right (v3 change #17) */}
      <aside className="relative hidden h-[calc(100dvh-7rem)] overflow-hidden rounded-xl xl:sticky xl:top-[5.5rem] xl:block">
        <Image src={asideArt} alt="" fill sizes="32rem" priority className="object-cover object-top" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.slow, ease: EASE_OUT, delay: 0.1 }}
          className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-lg bg-surface p-4 shadow-raised"
        >
          <Cover
            className="w-14 shrink-0 shadow-card"
            compact
            title={a.title}
            kicker={kickerOf(draft)}
            author={a.author}
            mood={a.mood}
            layout={preview.layout}
            art={preview.art}
            sizes="56px"
          />
          <div className="min-w-0">
            <p className="truncate font-serif text-[1.375rem] font-semibold leading-7 text-ink">{a.title}</p>
            <p className="truncate text-body-s text-ink-2">{meta}</p>
          </div>
        </motion.div>
      </aside>

      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-6 md:min-h-[calc(100dvh-7rem)] md:px-10 md:py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h1 font-semibold text-ink">Check your chapters</h1>
          <p className="text-body-s text-ink-3">≈ {totalPages} pages · fixing the structure now is free</p>
        </div>
        {book.template && (
          // Honest about the simulation: reviewers will try their own topic.
          <p className="mt-3 flex items-start gap-2 rounded-md border border-line-sky bg-tint-sky px-3 py-2 text-body-s text-ink-2">
            <Icon name="info-circle" size={16} className="mt-0.5 shrink-0 text-icon-sky" />
            <span>
              Prototype note: the four example books are written in full. For your own topic, your words go into the title,
              chapter lines and your story; the chapter text is sample text adapted to your topic.
            </span>
          </p>
        )}
        <Reorder.Group axis="y" values={draft.outline} onReorder={setOutline} className="mt-5 flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {draft.outline.map((ch, i) => (
              <ChapterRow
                key={ch.id}
                ch={ch}
                index={i}
                pages={pages[i]}
                canDelete={draft.outline.length > 3}
                onRename={(title) => setOutline(draft.outline.map((c) => (c.id === ch.id ? { ...c, title } : c)))}
                onDelete={() => setOutline(draft.outline.filter((c) => c.id !== ch.id))}
                onMove={(delta) => {
                  const to = i + delta;
                  if (to < 0 || to >= draft.outline.length) return;
                  const next = [...draft.outline];
                  [next[i], next[to]] = [next[to], next[i]];
                  setOutline(next);
                  // Keep focus on the moved chapter's handle so the next arrow press moves it again.
                  requestAnimationFrame(() =>
                    document.querySelector<HTMLButtonElement>(`[aria-label^="Move chapter ${to + 1}:"]`)?.focus(),
                  );
                }}
              />
            ))}
          </AnimatePresence>
        </Reorder.Group>
        {tooFew && (
          <p role="alert" className="mt-2 text-body-s text-ink-danger">
            A book needs at least 3 chapters. Add one or try another outline.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="tool"
            size="sm"
            icon="add-circle"
            disabled={draft.outline.length >= 20}
            onClick={() =>
              setOutline([
                ...draft.outline,
                {
                  id: `own-${uid()}`,
                  title: "New chapter",
                  summary: "",
                  icon: "note-2",
                  sourceId: null,
                },
              ])
            }
          >
            Add chapter
          </Button>
          <Button
            variant="tool"
            size="sm"
            icon="refresh-2"
            onClick={() => setOutline(alternativeOutline(book, a, draft.outline))}
          >
            Another outline
          </Button>
          <Button variant="tool" size="sm" icon="task-square" onClick={() => setPasteOpen(true)}>
            Paste my own
          </Button>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-baseline gap-2">
            <p className="text-label font-medium text-ink">Book style</p>
            <span className="text-body-s text-ink-3">change any time</span>
          </div>
          <StylePicker
            value={draft.style}
            onChange={(style: BookStyle) =>
              edit((d) => {
                d.style = style;
              })
            }
          />
        </div>

        <div className="mt-auto pt-6">
          <Banner tone="success" icon="timer">
            Next: pick your cover, then chapters are written one by one — read each as soon as it&apos;s ready.
          </Banner>
          <footer className={cn("mt-5 flex items-center gap-3", stickyActions)}>
            <BackButton onClick={back} />
            <StepProgress />
            <div className="ml-auto flex items-center gap-3 max-sm:flex-1 max-sm:justify-end">
              <Button
                onClick={write}
                disabled={tooFew}
                iconRight="arrow-right"
                aria-keyshortcuts="Control+Enter Meta+Enter"
                className="max-sm:flex-1"
              >
                Write my book
              </Button>
            </div>
          </footer>
        </div>
      </section>

      <Dialog
        open={pasteOpen}
        onOpenChange={setPasteOpen}
        title="Paste your own outline"
        description="One chapter per line. Add a short note after a dash if you like: “Pantry basics — what to buy once”."
        footer={
          <>
            <Button variant="secondary" onClick={() => setPasteOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={parseOutline(pasted, book).length < 3}
              onClick={() => {
                setOutline(parseOutline(pasted, book));
                setPasteOpen(false);
                setPasted("");
              }}
            >
              Use this outline
            </Button>
          </>
        }
      >
        <label htmlFor="paste-outline" className="sr-only">
          Your outline
        </label>
        <textarea
          id="paste-outline"
          autoFocus
          value={pasted}
          onChange={(e) => setPasted(e.target.value)}
          placeholder={"1. Why I started\n2. The first month\n3. What I'd do differently"}
          className="block min-h-[13.75rem] w-full resize-y rounded-lg border border-line bg-subtle p-4 text-body-l text-ink focus:border-line-focus focus:outline-none"
        />
        <p
          className={cn("mt-2 text-caption", pasted && parseOutline(pasted, book).length < 3 ? "text-ink-danger" : "text-ink-3")}
        >
          {parseOutline(pasted, book).length} of 20 chapters · at least 3 needed · titles up to {CHAPTER_TITLE_MAX} characters
          {pasted.split("\n").filter((l) => l.trim()).length > 20 && " · only the first 20 lines are used"}
        </p>
        {/* Numbers are added for you: whatever the pasted lines start with, the chapters come out 1, 2, 3… */}
        {parseOutline(pasted, book).length > 0 && (
          <ol className="mt-3 max-h-48 overflow-y-auto rounded-lg border border-line-subtle bg-surface p-3 text-body-s text-ink">
            {parseOutline(pasted, book).map((c, i) => (
              <li key={c.id} className="flex gap-2 py-0.5">
                <span className="w-6 shrink-0 text-right tabular-nums text-ink-3">{i + 1}.</span>
                <span className="min-w-0 truncate">
                  {c.title}
                  {c.summary && <span className="text-ink-3"> — {c.summary}</span>}
                </span>
              </li>
            ))}
          </ol>
        )}
      </Dialog>
    </div>
  );
}
