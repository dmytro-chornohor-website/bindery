"use client";

import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChapterView, BlockView } from "@/components/book/chapter-view";
import { Cover, coverLayouts } from "@/components/book/cover";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { MOODS } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT, SPRING } from "@/lib/motion";
import { applyEdit, getBook, type OutlineChapter } from "@/lib/sim";
import { kickerOf, uid, useDraft, useEdit, useOnline, useStore, type Draft } from "@/lib/store";
import type { Block, BookStyle } from "@/lib/types";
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

function ChapterPills({ draft, view, onView }: { draft: Draft; view: string; onView: (id: string) => void }) {
  const p = bookProgress(draft);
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
      {p.writingIndex >= 0 && (
        <ShimmeringText
          text={`Writing chapter ${p.writingIndex + 1}…`}
          className="ml-1 hidden shrink-0 text-label-s font-medium xl:inline"
          color="var(--text-accent)"
          shimmeringColor="var(--orange-500)"
          duration={1.4}
        />
      )}
    </nav>
  );
}

// ------------------------------------------------------------------ reader states

function Skeleton({ chapter, index }: { chapter: OutlineChapter; index: number }) {
  return (
    <div className="mx-auto w-full max-w-[620px]">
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
    <div className="mx-auto w-full max-w-[620px]">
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

function TextEditor({ blocks, onSave, onCancel }: { blocks: Block[]; onSave: (b: Block[]) => void; onCancel: () => void }) {
  const [local, setLocal] = useState(blocks);
  return (
    <div className="mx-auto flex w-full max-w-[620px] flex-col gap-4">
      <Banner tone="info" icon="edit-2">
        Editing text by hand. Paragraphs save when you press Save.
      </Banner>
      {local.map((b, i) =>
        b.type === "p" || b.type === "author" ? (
          <textarea
            key={i}
            aria-label={`Paragraph ${i + 1}`}
            value={b.text}
            onChange={(e) => setLocal(local.map((x, j) => (j === i ? { ...b, text: e.target.value } : x)))}
            ref={(el) => {
              if (el) {
                el.style.height = "auto";
                el.style.height = `${el.scrollHeight + 2}px`;
              }
            }}
            className="w-full resize-none rounded-md border border-line bg-subtle px-3 py-2 font-serif text-book-body text-ink focus:border-line-focus focus:bg-surface focus:outline-none"
          />
        ) : (
          <div key={i} className="opacity-60">
            <BlockView block={b} />
          </div>
        ),
      )}
      <div className="sticky bottom-0 flex justify-end gap-2 bg-surface/95 py-3 backdrop-blur">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={() => onSave(local)}>Save text</Button>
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
  // Both reset when another chapter is opened: they belong to one chapter.
  const [editingFor, setEditingFor] = useState<string | null>(null);
  const [compare, setCompare] = useState<{ id: string; v: "after" | "before" } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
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
    scrollRef.current?.scrollTo({ top: 0 });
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
    window.setTimeout(() => {
      setBusy(false);
      const { demo, setDemo } = useStore.getState();
      const source = book.chapters.find((c) => c.id === chapter.sourceId) ?? book.chapters[index % book.chapters.length];
      edit((d) => {
        const s = d.chapters[chapter.id];
        if (demo.failNextEdit) {
          s.chat.push({
            id: uid(),
            from: "ai",
            text: "That change didn't work. Your chapter is unchanged — try again or ask for something else.",
          });
          return;
        }
        const res = applyEdit(s.blocks, text, {
          source,
          touch: d.answers.touch.trim(),
          illustration: ILLUSTRATIONS[d.baseId] ?? MOODS[d.answers.mood].image,
        });
        if (res.ok) {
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
    <div className="mx-auto grid w-full max-w-[1296px] gap-4 lg:grid-cols-[minmax(0,1fr)_440px]">
      <section className="flex min-h-[calc(100dvh-112px)] flex-col overflow-hidden rounded-xl border border-line-subtle bg-surface shadow-card lg:h-[calc(100dvh-112px)]">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-subtle px-6 py-4">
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
              className="overflow-hidden px-6"
            >
              <Banner tone="warning" icon="cloud-cross" role="status" className="mt-4">
                You&apos;re offline. We paused writing and saved everything. It picks up again when you&apos;re back.
              </Banner>
            </motion.div>
          )}
        </AnimatePresence>

        {comparing && (
          <div className="flex flex-wrap items-center gap-3 border-b border-line-subtle bg-tint-sky px-6 py-3">
            <Icon name="refresh-2" size={20} className="text-icon-sky" />
            <p className="text-body-s text-ink">
              <span className="font-medium">Your change:</span> “{state!.pending!.request}”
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

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-10 md:px-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${view}-${comparing ? compareView : "x"}-${editingText}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
            >
              {view === "cover" || !chapter || !state ? (
                <div className="mx-auto flex max-w-[620px] flex-col items-center gap-8 py-4 text-center md:flex-row md:text-left">
                  <Cover
                    className="w-[240px] shrink-0 shadow-cover"
                    title={a.title}
                    subtitle={a.subtitle}
                    kicker={kickerOf(draft)}
                    author={a.author}
                    mood={a.mood}
                    art={book.coverArt}
                    layout={coverLayouts(!!book.coverArt)[draft.cover.variant]}
                    brightness={draft.cover.brightness}
                    titleScale={draft.cover.titleScale}
                    seed={draft.cover.seed}
                    sizes="240px"
                  />
                  <div>
                    <p className="text-overline font-semibold uppercase text-ink-accent">{kickerOf(draft)}</p>
                    <h2 className="mt-2 font-serif text-book-title font-semibold text-ink">{a.title}</h2>
                    {a.subtitle && <p className="mt-2 font-serif text-[19px] italic text-ink-2">{a.subtitle}</p>}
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
                    blocks={shownBlocks}
                    style={draft.style}
                    live={state.status === "writing"}
                    visible={
                      state.status === "writing" ? Math.max(1, Math.ceil(state.progress * state.blocks.length)) : undefined
                    }
                  />
                  {state.status === "writing" && (
                    <div className="mx-auto mt-6 flex max-w-[620px] items-center gap-2" aria-live="polite">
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

      <aside className="flex min-h-[560px] flex-col rounded-xl border border-line-subtle bg-surface p-6 shadow-card lg:h-[calc(100dvh-112px)]">
        <h2 className="text-h2 font-semibold text-ink">{chapter ? `Chapter ${index + 1} editor` : "Chapter editor"}</h2>
        <p className="mt-1 text-body-s text-ink-2">Talk or type — changes only this chapter. Thumbs tell us what you like.</p>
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
          className="mt-4 flex-1"
          messages={state?.chat ?? []}
          onSend={sendEdit}
          busy={busy}
          lockedReason={lockedReason}
          placeholder="Ask for a change…"
          quickReplies={[
            { label: "Shorter", icon: "minus" },
            { label: "Simpler", icon: "magicpen" },
            { label: "More examples", icon: "lamp-on" },
            { label: "Add an illustration", icon: "gallery" },
          ]}
          footer={<p className="mt-3 text-caption text-ink-3">AI can make mistakes — check facts before you share.</p>}
        />
      </aside>
    </div>
  );
}
