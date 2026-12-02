"use client";

import { AnimatePresence, Reorder, useDragControls } from "motion/react";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { DUR, EASE_OUT } from "@/design/motion";
import { CHAPTER_TITLE_MAX, MIN_CHAPTERS, type OutlineChapter } from "@/lib/book";
import { deleteOutlineChapter, moveOutlineChapter, renameOutlineChapter, setOutline } from "@/lib/draft";
import { useDispatch } from "@/lib/store";

/** The chapter list: drag or arrow keys to reorder, rename in place, delete down to the minimum. */
export function OutlineList({ chapters }: { chapters: { chapter: OutlineChapter; pages: number }[] }) {
  const dispatch = useDispatch();
  const outline = chapters.map((c) => c.chapter);
  return (
    <Reorder.Group
      axis="y"
      values={outline}
      onReorder={(next) => dispatch(setOutline, next)}
      className="mt-5 flex flex-col gap-2"
    >
      <AnimatePresence initial={false}>
        {chapters.map(({ chapter: ch, pages }, i) => (
          <OutlineRow
            key={ch.id}
            ch={ch}
            index={i}
            pages={pages}
            canDelete={outline.length > MIN_CHAPTERS}
            onRename={(title) => dispatch(renameOutlineChapter, ch.id, title)}
            onDelete={() => dispatch(deleteOutlineChapter, ch.id)}
            onMove={(delta) => {
              if (!dispatch(moveOutlineChapter, i, delta)) return;
              const to = i + delta;
              // Keep focus on the moved chapter's handle so the next arrow press moves it again.
              requestAnimationFrame(() =>
                document.querySelector<HTMLButtonElement>(`[aria-label^="Move chapter ${to + 1}:"]`)?.focus(),
              );
            }}
          />
        ))}
      </AnimatePresence>
    </Reorder.Group>
  );
}

function OutlineRow({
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
      <div className="flex opacity-60 transition-opacity duration-fast group-hover:opacity-100 group-focus-within:opacity-100">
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
