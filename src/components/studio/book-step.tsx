"use client";

import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTimeout } from "@/lib/use-timeout";
import { ChapterView, BlockView } from "@/components/book/chapter-view";
import { Cover } from "@/components/book/cover";
import { coverPick } from "@/lib/covers";
import { EditDetailsButton } from "./edit-details";
import { secondsLeft } from "./writer";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { MOODS } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT, SPRING } from "@/design/motion";
import { applyEdit, ASK_STORY, chapterImage, getBook, type OutlineChapter } from "@/lib/sim";
import { kickerOf, uid, useDraft, useEdit, useOnline, useStore, type Draft } from "@/lib/store";
import type { Block, BookStyle } from "@/lib/types";
import { useMediaQuery, WIDE } from "@/lib/use-media";
import { ChatPanel } from "./chat-panel";
import { StyleToggle } from "./style-picker";

const ILLUSTRATIONS: Record<string, string> = {
  dinner: "/images/mood-warm.jpg",
  freelance: "/images/mood-fresh.jpg",
  lighthouse: "/images/mood-dark.jpg",
  kite: "/images/mood-playful.jpg",
};

export function bookProgress(d: Draft) {
  const states = d.outline.map((c) => d.chapters[c.id]?.status ?? "waiting");
  return {
    total: states.length,
    ready: states.filter((s) => s === "ready").length,
    failed: states.filter((s) => s === "failed").length,
    busy: states.some((s) => s === "writing" || s === "waiting"),
    writingIndex: states.findIndex((s) => s === "writing"),
  };
}

// ------------------------------------------------------------------ chapter pills

/** "about 18 s left" / "about 1 min left": rounded so it doesn't tick distractingly. */
function timeLeft(seconds: number) {
  if (seconds < 50) return `about ${Math.max(5, Math.ceil(seconds / 5) * 5)} s left`;
  return `about ${Math.round(seconds / 60) || 1} min left`;
}

function ChapterPills({ draft, view, onView }: { draft: Draft; view: string; onView: (id: string) => void }) {
  const p = bookProgress(draft);
  const online = useOnline();
  return (
    <nav aria-label="Chapters" className="flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5">
      <button
        type="button"
        onClick={() => onView("cover")}
        aria-current={view === "cover" ? "true" : undefined}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-label-s font-medium transition-colors duration-[var(--dur-fast)]",
          view === "cover" ? "bg-inverse text-ink-inverse" : "bg-tint-mint text-ink-success hover:bg-[var(--mint-100)]",
        )}
      >
        <Icon
          name="tick-circle"
          size={16}
          soft={view === "cover" ? "dark" : "light"}
          className={view === "cover" ? "" : "text-icon-success"}
        />
        Cover
      </button>
      {draft.outline.map((ch, i) => {
        const s = draft.chapters[ch.id]?.status ?? "waiting";
        const on = view === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => onView(ch.id)}
            aria-current={on ? "true" : undefined}
            aria-label={`Chapter ${i + 1}: ${ch.title} — ${s}`}
            title={ch.title}
            className={cn(
              "relative grid size-9 shrink-0 place-items-center rounded-full border text-label-s font-medium transition-[background-color,border-color,color] duration-[var(--dur-fast)]",
              on && "border-transparent text-ink-inverse",
              !on && s === "ready" && "border-line-mint bg-tint-mint text-ink-success",
              !on && s === "writing" && "border-line-peach bg-tint-peach text-ink-accent",
              !on && s === "waiting" && "border-line bg-surface text-ink-3",
              !on && s === "failed" && "border-line-danger bg-tint-danger text-ink-danger",
            )}
          >
            {on && (
              <motion.span layoutId="chapter-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-inverse" />
            )}
            {s === "writing" && !on && (
              <svg className="absolute inset-0 size-9 -rotate-90" viewBox="0 0 36 36" aria-hidden>
                <circle
                  cx="18"
                  cy="18"
                  r="17"
                  fill="none"
                  stroke="var(--orange-500)"
                  strokeWidth="2"
                  strokeDasharray={`${(draft.chapters[ch.id]?.progress ?? 0) * 106.8} 106.8`}
                  strokeLinecap="round"
                />
              </svg>
            )}
            <span className="relative">{s === "failed" && !on ? "!" : i + 1}</span>
          </button>
        );
      })}
      {p.busy && !online && (
        <span className="ml-1 hidden shrink-0 text-label-s font-medium text-ink-warning xl:inline">
          Paused — waiting for a connection
        </span>
      )}
      {p.writingIndex >= 0 && online && (
        <ShimmeringText
          text={`Writing chapter ${p.writingIndex + 1}… · ${timeLeft(secondsLeft(draft))}`}
          className="ml-1 hidden shrink-0 text-label-s font-medium xl:inline"
          color="var(--text-accent)"
          shimmeringColor="var(--orange-500)"
          duration={1.4}
        />
      )}
    </nav>
  );
}

/** Fills the editor while a chapter is still being written: what it covers, how long, and what to do meanwhile. */
function UpNext({
  chapter,
  index,
  writing,
  seconds,
}: {
  chapter: OutlineChapter;
  index: number;
  writing: boolean;
  seconds: number;
}) {
  return (
    <div className="mb-auto flex flex-col gap-3 rounded-lg border border-line-subtle bg-surface p-4 shadow-soft">
      <p className="text-overline font-semibold uppercase text-ink-accent">
        Chapter {index + 1} · {writing ? "being written" : "up next"}
      </p>
      <p className="font-serif text-[1.25rem] font-semibold leading-tight text-ink">{chapter.title}</p>
      {chapter.summary && <p className="text-body-s text-ink-2">{chapter.summary}.</p>}
      <p className="text-caption text-ink-3">Whole book: {timeLeft(seconds)}.</p>
      <p className="border-t border-line-subtle pt-3 text-body-s text-ink-2">
        Meanwhile, read the chapters that are ready, or try another book style above. You can edit this chapter as soon as
        it&apos;s written.
      </p>
    </div>
  );
}

// ------------------------------------------------------------------ reader states

function Skeleton({ chapter, index }: { chapter: OutlineChapter; index: number }) {
  return (
    <div className="mx-auto w-full max-w-[38.75rem]">
      <p className="text-overline font-semibold uppercase text-ink-3">Chapter {index + 1}</p>
      <h2 className="mt-2 font-serif text-book-chapter font-semibold text-ink-3">{chapter.title}</h2>
      <p className="mt-4 text-body text-ink-2">Next in line. You can read the chapters that are ready meanwhile.</p>
      <div className="mt-8 flex flex-col gap-3" aria-hidden>
        {[100, 94, 97, 60, 0, 98, 91, 76].map((w, i) =>
          w ? (
            <span
              key={i}
              className="h-3.5 rounded-full bg-[linear-gradient(90deg,var(--sky-50),var(--sky-100),var(--sky-50))] bg-[length:200%_100%] motion-safe:animate-[shimmer_1.8s_linear_infinite]"
              style={{ width: `${w}%` }}
            />
          ) : (
            <span key={i} className="h-3" />
          ),
        )}
      </div>
    </div>
  );
}

function FailedChapter({
  index,
  title,
  onRetry,
  onRemove,
  canRemove,
}: {
  index: number;
  title: string;
  onRetry: () => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <div className="mx-auto w-full max-w-[38.75rem]">
      <p className="text-overline font-semibold uppercase text-ink-3">Chapter {index + 1}</p>
      <h2 className="mt-2 font-serif text-book-chapter font-semibold text-ink">{title}</h2>
      <div role="alert" className="mt-6 rounded-lg border border-line-danger bg-tint-danger p-5">
        <div className="flex items-start gap-3">
          <Icon name="danger" size={22} className="text-icon-danger" />
          <div>
            <p className="text-label font-semibold text-ink">Couldn&apos;t write this chapter</p>
            <p className="mt-1 text-body text-ink-2">
              The rest of your book keeps going. Try again — it usually works the second time.
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-2 pl-9">
          <Button size="sm" icon="refresh-2" onClick={onRetry}>
            Try again
          </Button>
          {canRemove && (
            <Button size="sm" variant="secondary" icon="trash" onClick={onRemove}>
              Remove chapter
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const fieldCls =
  "w-full resize-none rounded-md border border-line bg-subtle px-3 py-2 text-ink focus:border-line-focus focus:bg-surface focus:outline-none";

/** A textarea that grows with its text. */
function GrowArea({
  label,
  value,
  onChange,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <textarea
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      ref={(el) => {
        if (el) {
          el.style.height = "auto";
          el.style.height = `${el.scrollHeight + 2}px`;
        }
      }}
      className={cn(fieldCls, className)}
    />
  );
}

/** Every piece of text in the chapter is editable by hand: paragraphs, headings, lists, tips and quotes. */
function TextEditor({ blocks, onSave, onCancel }: { blocks: Block[]; onSave: (b: Block[]) => void; onCancel: () => void }) {
  const [local, setLocal] = useState(blocks);
  const set = (i: number, b: Block) => setLocal(local.map((x, j) => (j === i ? b : x)));
  return (
    <div className="mx-auto flex w-full max-w-[38.75rem] flex-col gap-4">
      <Banner tone="info" icon="edit-2">
        Editing the chapter by hand. Changes save when you press Save.
      </Banner>
      {local.map((b, i) => {
        const n = i + 1;
        switch (b.type) {
          case "p":
          case "author":
            return (
              <GrowArea
                key={i}
                label={b.type === "author" ? `Your story (block ${n})` : `Paragraph ${n}`}
                value={b.text}
                onChange={(text) => set(i, { ...b, text })}
                className="font-serif text-book-body"
              />
            );
          case "h":
            return (
              <input
                key={i}
                aria-label={`Heading ${n}`}
                value={b.text}
                onChange={(e) => set(i, { ...b, text: e.target.value })}
                className={cn(fieldCls, "font-sans text-h3 font-semibold")}
              />
            );
          case "quote":
            return (
              <GrowArea
                key={i}
                label={`Quote ${n}`}
                value={b.text}
                onChange={(text) => set(i, { ...b, text })}
                className="font-serif text-[1.25rem] italic"
              />
            );
          case "tip":
            return (
              <div key={i} className="flex flex-col gap-2 rounded-lg border border-line-mint bg-tint-mint p-3">
                <input
                  aria-label={`Tip title ${n}`}
                  value={b.title}
                  onChange={(e) => set(i, { ...b, title: e.target.value })}
                  className={cn(fieldCls, "bg-surface text-label font-semibold")}
                />
                <GrowArea
                  label={`Tip text ${n}`}
                  value={b.text}
                  onChange={(text) => set(i, { ...b, text })}
                  className="bg-surface text-body"
                />
              </div>
            );
          case "list":
            return (
              <div key={i}>
                <GrowArea
                  label={`List ${n}, one item per line`}
                  value={b.items.join("\n")}
                  onChange={(v) => set(i, { ...b, items: v.split("\n") })}
                  className="font-serif text-book-body"
                />
                <p className="mt-1 text-caption text-ink-3">One item per line</p>
              </div>
            );
          default:
            return (
              <div key={i} className="opacity-60">
                <BlockView block={b} />
              </div>
            );
        }
      })}
      <div className="sticky bottom-0 flex justify-end gap-2 bg-surface/95 py-3 backdrop-blur">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() =>
            onSave(local.map((b) => (b.type === "list" ? { ...b, items: b.items.map((x) => x.trim()).filter(Boolean) } : b)))
          }
        >
          Save text
        </Button>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ book screen

export function BookStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const online = useOnline();
  const [busy, setBusy] = useState(false);
  const later = useTimeout();
  // Both reset when another chapter is opened: they belong to one chapter.
  const [editingFor, setEditingFor] = useState<string | null>(null);
  const [compare, setCompare] = useState<{ id: string; v: "after" | "before" } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery(WIDE);
  const [sheet, setSheet] = useState(false);
  const a = draft.answers;
  const book = getBook(draft.baseId);
  const view = draft.activeChapter ?? draft.outline[0]?.id ?? "cover";
  const index = draft.outline.findIndex((c) => c.id === view);
  const chapter = draft.outline[index];
  const state = chapter ? draft.chapters[chapter.id] : undefined;
  const editingText = editingFor === view;
  const setEditingText = (on: boolean) => setEditingFor(on ? view : null);
  const compareView = compare?.id === view ? compare.v : "after";
  const setCompareView = (v: "after" | "before") => setCompare({ id: view, v });

  useEffect(() => {
    // Wide screens scroll inside the reader; narrow screens scroll the page.
    if (window.matchMedia(WIDE).matches) scrollRef.current?.scrollTo({ top: 0 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const onView = (id: string) =>
    edit((d) => {
      d.activeChapter = id;
      // Following the writing resumes only when the user opens the chapter being written.
      d.follow = d.chapters[id]?.status === "writing";
    });

  const setStyle = (style: BookStyle) => {
    track("style_changed", { style });
    edit((d) => {
      d.style = style;
    });
  };

  const sendEdit = (text: string, meta: string) => {
    if (!chapter || !state) return;
    track("edit_requested", { chapter: index + 1, via: meta.split(" ")[0].toLowerCase() });
    edit((d) => {
      d.chapters[chapter.id].chat.push({ id: uid(), from: "user", text, meta });
    });
    setBusy(true);
    const draftId = draft.id;
    later(() => {
      setBusy(false);
      const { demo, setDemo } = useStore.getState();
      const source = book.chapters.find((c) => c.id === chapter.sourceId) ?? book.chapters[index % book.chapters.length];
      edit((d) => {
        const s = d.chapters[chapter.id];
        // The book was replaced or the chapter removed while the reply was "being written".
        if (!s || d.id !== draftId) return;
        if (demo.failNextEdit) {
          s.chat.push({
            id: uid(),
            from: "ai",
            text: "That change didn't work. Your chapter is unchanged — try again or ask for something else.",
          });
          return;
        }
        const lastAi = [...s.chat].reverse().find((m) => m.from === "ai");
        const res = applyEdit(s.blocks, text, {
          source,
          touch: d.answers.touch.trim(),
          illustration: ILLUSTRATIONS[d.baseId] ?? MOODS[d.answers.mood].image,
          kind: d.answers.kind,
          awaitingStory: lastAi?.text === ASK_STORY,
        });
        // A story sent in the chat becomes the book's "Your touch" too, so it isn't asked for again.
        if (res.ok && res.kinds.includes("story-added") && !d.answers.touch.trim()) d.answers.touch = text;
        if (res.ok) {
          // On small screens close the sheet so Before / After is in view.
          setSheet(false);
          s.pending = { blocks: res.blocks, request: text };
          s.chat.push({ id: uid(), from: "ai", text: `${res.reply} Compare on the left and keep the version you like.` });
        } else {
          s.chat.push({ id: uid(), from: "ai", text: res.coach, suggestions: res.suggestions });
        }
      });
      if (demo.failNextEdit) setDemo({ failNextEdit: false });
      setCompareView("after");
    }, 1400);
  };

  const resolve = (keep: boolean) => {
    if (!chapter) return;
    track(keep ? "edit_kept" : "edit_reverted", { chapter: index + 1 });
    edit((d) => {
      const s = d.chapters[chapter.id];
      if (!s.pending) return;
      if (keep) s.blocks = s.pending.blocks;
      s.pending = undefined;
      s.chat.push({ id: uid(), from: "ai", text: keep ? "Kept the new version." : "Kept your original. Nothing changed." });
    });
  };

  const rate = (rating: "up" | "down") => {
    if (!chapter) return;
    track("chapter_rated", { chapter: index + 1, rating });
    edit((d) => {
      const s = d.chapters[chapter.id];
      s.rating = s.rating === rating ? undefined : rating;
      if (s.rating === "down" && !s.chat.some((m) => m.text.startsWith("Sorry it missed"))) {
        s.chat.push({
          id: uid(),
          from: "ai",
          text: "Sorry it missed. What should change?",
          suggestions: ["Simpler", "More examples", "Shorter"],
        });
      }
    });
  };

  const retry = () => {
    if (!chapter) return;
    track("chapter_retried", { chapter: index + 1 });
    edit((d) => {
      d.chapters[chapter.id] = { ...d.chapters[chapter.id], status: "waiting", progress: 0 };
      d.follow = true;
    });
  };

  const remove = () => {
    if (!chapter) return;
    edit((d) => {
      d.outline = d.outline.filter((c) => c.id !== chapter.id);
      delete d.chapters[chapter.id];
      d.activeChapter = d.outline[Math.max(0, index - 1)]?.id ?? "cover";
    });
  };

  const comparing = !!state?.pending;
  const shownBlocks = comparing && compareView === "after" ? state!.pending!.blocks : (state?.blocks ?? []);
  // What the change actually did, so "After" is never a guess: changed blocks are marked, and counted in the bar.
  const pending = state?.pending;
  const diff = pending
    ? (() => {
        const before = new Set(state!.blocks.map((b) => JSON.stringify(b)));
        const after = new Set(pending.blocks.map((b) => JSON.stringify(b)));
        return {
          before,
          added: pending.blocks.filter((b) => !before.has(JSON.stringify(b))).length,
          removed: state!.blocks.filter((b) => !after.has(JSON.stringify(b))).length,
        };
      })()
    : null;

  // Bring the first change into view when "After" is shown.
  useEffect(() => {
    if (!comparing || compareView !== "after") return;
    const id = requestAnimationFrame(() =>
      scrollRef.current?.querySelector("[data-changed]")?.scrollIntoView({ block: "center", behavior: "smooth" }),
    );
    return () => cancelAnimationFrame(id);
  }, [comparing, compareView, pending]);
  const lockedReason = !state
    ? "Pick a chapter to edit it."
    : state.status === "waiting" || state.status === "writing"
      ? "You can edit this chapter as soon as it's written."
      : state.status === "failed"
        ? "This chapter needs to be written first."
        : comparing
          ? "Choose a version first: keep the new one or your original."
          : editingText
            ? "Finish editing the text first."
            : undefined;

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-[96rem] gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(21.25rem,27.5rem)]">
      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface shadow-card max-lg:mb-16 lg:h-[calc(100dvh-7rem)] lg:overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-subtle px-4 py-3 sm:px-6 sm:py-4">
          <ChapterPills draft={draft} view={view} onView={onView} />
          {(() => {
            const failedIdx = draft.outline.findIndex((c) => draft.chapters[c.id]?.status === "failed");
            if (failedIdx < 0 || draft.outline[failedIdx].id === view) return null;
            return (
              <button
                type="button"
                onClick={() => onView(draft.outline[failedIdx].id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-danger bg-tint-danger px-3 py-1.5 text-label-s font-medium text-ink-danger"
              >
                <Icon name="danger" size={16} className="text-icon-danger" />
                Chapter {failedIdx + 1} needs a retry
              </button>
            );
          })()}
          <div className="ml-auto flex items-center gap-2">
            <StyleToggle value={draft.style} onChange={setStyle} />
            <Button
              variant="ghost"
              size="sm"
              icon="edit-2"
              disabled={state?.status !== "ready" || comparing}
              onClick={() => setEditingText(!editingText)}
            >
              Edit text
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {!online && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
              className="overflow-hidden px-4 sm:px-6"
            >
              <Banner tone="warning" icon="cloud-cross" role="status" className="mt-4">
                You&apos;re offline. We paused writing and saved everything. It picks up again when you&apos;re back.
              </Banner>
            </motion.div>
          )}
        </AnimatePresence>

        {comparing && (
          <div className="z-10 flex flex-wrap items-center gap-3 border-b border-line-subtle bg-tint-sky px-4 py-3 max-lg:sticky max-lg:top-[3.75rem] sm:px-6">
            <Icon name="refresh-2" size={20} className="text-icon-sky" />
            <p className="text-body-s text-ink">
              <span className="font-medium">Your change:</span> “{state!.pending!.request}”
              {diff && (diff.added || diff.removed) ? (
                <span className="ml-2 text-ink-2">
                  ·{" "}
                  {[diff.added && `${diff.added} new or rewritten`, diff.removed && `${diff.removed} removed`]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              ) : null}
            </p>
            <div
              role="radiogroup"
              aria-label="Compare versions"
              className="ml-auto flex rounded-full border border-line bg-surface p-0.5"
            >
              {(["before", "after"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={compareView === v}
                  onClick={() => setCompareView(v)}
                  className={cn(
                    "relative h-8 rounded-full px-3.5 text-label-s font-medium",
                    compareView === v ? "text-ink-inverse" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {compareView === v && (
                    <motion.span
                      layoutId="compare-pill"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full bg-inverse"
                    />
                  )}
                  <span className="relative">{v === "before" ? "Before" : "After"}</span>
                </button>
              ))}
            </div>
            <Button size="sm" variant="secondary" onClick={() => resolve(false)}>
              Keep original
            </Button>
            <Button size="sm" icon="tick-circle" onClick={() => resolve(true)}>
              Keep new
            </Button>
          </div>
        )}

        {/* Scrolls on its own on wide screens, so it takes focus and arrow keys like any scroller. */}
        <div
          ref={scrollRef}
          tabIndex={0}
          role="region"
          aria-label="Chapter text"
          className="flex-1 px-5 py-8 focus-visible:outline-offset-[-2px] sm:px-8 md:px-12 md:py-10 lg:overflow-y-auto"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${view}-${comparing ? compareView : "x"}-${editingText}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
            >
              {view === "cover" || !chapter || !state ? (
                <div className="mx-auto flex max-w-[38.75rem] flex-col items-center gap-8 py-4 text-center md:flex-row md:text-left">
                  <Cover
                    className="w-[15rem] shrink-0 shadow-cover"
                    title={a.title}
                    subtitle={a.subtitle}
                    kicker={kickerOf(draft)}
                    author={a.author}
                    mood={a.mood}
                    art={coverPick(book, draft.cover, draft.answers.mood).art}
                    layout={coverPick(book, draft.cover, draft.answers.mood).layout}
                    brightness={draft.cover.brightness}
                    titleScale={draft.cover.titleScale}
                    seed={draft.cover.seed}
                    sizes="240px"
                  />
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
              ) : state.status === "waiting" ? (
                <Skeleton chapter={chapter} index={index} />
              ) : state.status === "failed" ? (
                <FailedChapter
                  index={index}
                  title={chapter.title}
                  onRetry={retry}
                  onRemove={remove}
                  canRemove={draft.outline.length > 3}
                />
              ) : editingText ? (
                <TextEditor
                  blocks={state.blocks}
                  onCancel={() => setEditingText(false)}
                  onSave={(blocks) => {
                    edit((d) => {
                      d.chapters[chapter.id].blocks = blocks;
                    });
                    setEditingText(false);
                  }}
                />
              ) : (
                <>
                  <ChapterView
                    number={index + 1}
                    title={chapter.title}
                    summary={chapter.summary}
                    icon={chapter.icon}
                    image={chapterImage(book, chapter)}
                    blocks={shownBlocks}
                    changedAgainst={comparing && compareView === "after" ? diff?.before : undefined}
                    style={draft.style}
                    live={state.status === "writing"}
                    visible={
                      state.status === "writing" ? Math.max(1, Math.ceil(state.progress * state.blocks.length)) : undefined
                    }
                  />
                  {state.status === "writing" && (
                    <div className="mx-auto mt-6 flex max-w-[38.75rem] items-center gap-2" aria-live="polite">
                      <span className="h-5 w-0.5 bg-accent motion-safe:animate-pulse" aria-hidden />
                      <ShimmeringText
                        text="Writing…"
                        className="text-body-s"
                        color="var(--text-tertiary)"
                        shimmeringColor="var(--text-primary)"
                        duration={1.2}
                      />
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Below 1024px the editor is a bottom sheet: the chat stays one tap away however long the chapter is. */}
      <AnimatePresence>
        {!wide && sheet && (
          <motion.button
            type="button"
            aria-label="Close the chapter editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.base }}
            onClick={() => setSheet(false)}
            className="fixed inset-0 z-30 bg-[rgb(20_20_19/0.28)]"
          />
        )}
      </AnimatePresence>
      <motion.aside
        aria-label={`Chapter ${index + 1} editor`}
        initial={false}
        animate={{ y: wide || sheet ? 0 : "calc(100% - 64px)" }}
        transition={{ duration: DUR.slow, ease: EASE_OUT }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !wide) setSheet(false);
        }}
        className={cn(
          "flex flex-col border border-line-subtle bg-surface shadow-card",
          "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:h-[min(82dvh,42.5rem)] max-lg:rounded-t-2xl max-lg:px-5 max-lg:pb-5 max-lg:shadow-raised",
          "lg:h-[calc(100dvh-7rem)] lg:rounded-xl lg:p-6",
        )}
      >
        <button
          type="button"
          aria-expanded={sheet}
          onClick={() => setSheet((v) => !v)}
          className="flex h-16 shrink-0 items-center gap-3 text-left lg:hidden"
        >
          <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-line-strong" />
          <span className="grid size-9 place-items-center rounded-full bg-tint-peach text-icon-accent">
            <Icon name="magic-star" size={18} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-label font-medium text-ink">
              {chapter ? `Chapter ${index + 1} editor` : "Chapter editor"}
            </span>
            <span className="block truncate text-body-s text-ink-3">
              {sheet ? "Talk or type — changes only this chapter" : "Ask for a change"}
            </span>
          </span>
          <motion.span
            animate={{ rotate: sheet ? 180 : 0 }}
            transition={{ duration: DUR.base }}
            className="text-ink-3"
            aria-hidden
          >
            ▴
          </motion.span>
        </button>
        <div className="flex min-h-0 flex-1 flex-col" inert={!wide && !sheet ? true : undefined}>
          <h2 className="text-h2 font-semibold text-ink max-lg:hidden">
            {chapter ? `Chapter ${index + 1} editor` : "Chapter editor"}
          </h2>
          <p className="mt-1 text-body-s text-ink-2 max-lg:hidden">
            Talk or type — changes only this chapter. Thumbs tell us what you like.
          </p>
          <div className="mt-3 flex gap-2">
            <Chip
              icon="like"
              tone="white"
              selected={state?.rating === "up"}
              disabled={state?.status !== "ready"}
              onClick={() => rate("up")}
              className="disabled:opacity-50"
            >
              I like it
            </Chip>
            <Chip
              icon="dislike"
              tone="white"
              selected={state?.rating === "down"}
              disabled={state?.status !== "ready"}
              onClick={() => rate("down")}
              className="disabled:opacity-50"
            >
              Not quite
            </Chip>
          </div>
          <ChatPanel
            key={chapter?.id ?? "none"}
            label={`Chapter ${index + 1} chat`}
            demoVoice="Make it shorter, and add one more example."
            className="mt-4 flex-1"
            messages={state?.chat ?? []}
            onSend={sendEdit}
            busy={busy}
            lockedReason={lockedReason}
            emptyState={
              chapter && state && (state.status === "waiting" || state.status === "writing") ? (
                <UpNext chapter={chapter} index={index} writing={state.status === "writing"} seconds={secondsLeft(draft)} />
              ) : undefined
            }
            placeholder="Ask for a change…"
            quickReplies={[
              { label: "Shorter", icon: "minus" },
              { label: "Simpler", icon: "magicpen" },
              { label: "More examples", icon: "lamp-on" },
              { label: "Add an illustration", icon: "gallery" },
            ]}
            footer={<p className="mt-3 text-caption text-ink-3">AI can make mistakes — check facts before you share.</p>}
          />
        </div>
      </motion.aside>
    </div>
  );
}
