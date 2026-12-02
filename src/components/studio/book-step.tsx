"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChapterView } from "@/components/book/chapter-view";
import { ListenBar, ListenButton, useReadAloud } from "@/components/reader/read-aloud";
import { Button } from "@/components/ui/button";
import { DUR, EASE_OUT } from "@/design/motion";
import { track } from "@/lib/analytics";
import { chapterImage, getBook, MIN_CHAPTERS, type BookStyle } from "@/lib/book";
import { pendingDiff, removeChapter, retryChapter, saveChapterText, selectChapter, setStyle } from "@/lib/draft";
import { draftPageLayout } from "@/lib/draft/page-map";
import { toShared } from "@/lib/export";
import { useDispatch, useOnline, useRequiredDraft } from "@/lib/store";
import { useMediaQuery, WIDE } from "@/lib/use-media";
import { ChapterChat } from "./book/chapter-chat";
import { ChapterPills, FailedChapterLink } from "./book/chapter-pills";
import { FailedChapter, OfflineNotice, Skeleton, WritingIndicator } from "./book/chapter-states";
import { CompareBar, type CompareView } from "./book/compare-bar";
import { CoverSummary } from "./book/cover-summary";
import { EditorSheet } from "./book/editor-sheet";
import { TextEditor } from "./book/text-editor";
import { useChapterEdit } from "./book/use-chapter-edit";
import { StyleToggle } from "./style-picker";

/** The Book screen: chapters appear as they are written; read, compare and edit each one. */
export function BookStep() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const online = useOnline();
  // Both reset when another chapter is opened: they belong to one chapter.
  const [editingFor, setEditingFor] = useState<string | null>(null);
  const [compare, setCompare] = useState<{ id: string; v: CompareView } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery(WIDE);
  const [sheet, setSheet] = useState(false);
  const book = getBook(draft.baseId);
  const view = draft.activeChapter ?? draft.outline[0]?.id ?? "cover";
  const index = draft.outline.findIndex((c) => c.id === view);
  const chapter = draft.outline[index];
  const state = chapter ? draft.chapters[chapter.id] : undefined;
  const editingText = editingFor === view;
  const setEditingText = (on: boolean) => setEditingFor(on ? view : null);
  const compareView = compare?.id === view ? compare.v : "after";
  const setCompareView = (v: CompareView) => setCompare({ id: view, v });
  // Page numbers as the PDF will print them, shown while reviewing each chapter.
  const pageMap = useMemo(() => draftPageLayout(draft), [draft]);
  // Listen to the whole book once every chapter is written; the screen follows the chapter being read.
  const complete = draft.outline.length > 0 && draft.outline.every((c) => draft.chapters[c.id]?.status === "ready");
  const shared = useMemo(() => toShared(draft), [draft]);
  const ra = useReadAloud(shared, {
    startChapter: () => Math.max(0, index),
    onChapter: (i) => {
      const next = draft.outline[i];
      if (next && next.id !== view) dispatch(selectChapter, next.id);
    },
  });

  const chapterEdit = useChapterEdit({
    draftId: draft.id,
    chapter: state ? chapter : undefined,
    index,
    onReply: (proposed) => {
      // On small screens close the sheet so Before / After is in view.
      if (proposed) setSheet(false);
      setCompareView("after");
    },
  });

  useEffect(() => {
    // Wide screens scroll inside the reader; narrow screens scroll the page.
    if (window.matchMedia(WIDE).matches) scrollRef.current?.scrollTo({ top: 0 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const onView = (id: string) => dispatch(selectChapter, id);

  const changeStyle = (style: BookStyle) => {
    track("style_changed", { style });
    dispatch(setStyle, style);
  };

  const retry = () => {
    if (!chapter) return;
    track("chapter_retried", { chapter: index + 1 });
    dispatch(retryChapter, chapter.id);
  };

  const pending = state?.pending;
  const comparing = !!pending;
  const showAfter = comparing && compareView === "after";
  const diff = state ? pendingDiff(state) : null;

  // Bring the first change into view when "After" is shown.
  useEffect(() => {
    if (!showAfter) return;
    const id = requestAnimationFrame(() =>
      scrollRef.current?.querySelector("[data-changed]")?.scrollIntoView({ block: "center", behavior: "smooth" }),
    );
    return () => cancelAnimationFrame(id);
  }, [showAfter, pending]);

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
  const editorTitle = chapter ? `Chapter ${index + 1} editor` : "Chapter editor";
  const span = chapter ? pageMap.get(chapter.id) : undefined;
  // "After" shows other blocks than the page breaks were counted for: keep the range, drop the in-text markers.
  const chapterPages = span && showAfter ? { ...span, breaks: new Map<number, number>() } : span;

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-studio gap-gutter lg:grid-cols-[minmax(0,1fr)_minmax(21.25rem,27.5rem)]">
      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface shadow-card max-lg:mb-16 lg:h-panel lg:overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-subtle px-4 py-3 sm:px-6 sm:py-4">
          <ChapterPills draft={draft} view={view} onView={onView} />
          <FailedChapterLink draft={draft} view={view} onView={onView} />
          <div className="ml-auto flex items-center gap-2">
            {complete && !comparing && !editingText && <ListenButton ra={ra} />}
            <StyleToggle value={draft.style} onChange={changeStyle} />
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

        <OfflineNotice offline={!online} />

        {pending && (
          <CompareBar
            request={pending.request}
            diff={diff}
            view={compareView}
            onViewChange={setCompareView}
            onResolve={chapterEdit.resolve}
          />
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
                <CoverSummary draft={draft} onView={onView} />
              ) : state.status === "waiting" ? (
                <Skeleton chapter={chapter} index={index} />
              ) : state.status === "failed" ? (
                <FailedChapter
                  index={index}
                  title={chapter.title}
                  onRetry={retry}
                  onRemove={() => dispatch(removeChapter, chapter.id)}
                  canRemove={draft.outline.length > MIN_CHAPTERS}
                />
              ) : editingText ? (
                <TextEditor
                  blocks={state.blocks}
                  onCancel={() => setEditingText(false)}
                  onSave={(blocks) => {
                    dispatch(saveChapterText, chapter.id, blocks);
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
                    blocks={showAfter && pending ? pending.blocks : state.blocks}
                    changedAgainst={showAfter ? diff?.before : undefined}
                    pages={chapterPages}
                    say={complete ? { chapter: index, current: ra.current?.target } : undefined}
                    style={draft.style}
                    live={state.status === "writing"}
                    visible={
                      state.status === "writing" ? Math.max(1, Math.ceil(state.progress * state.blocks.length)) : undefined
                    }
                  />
                  {state.status === "writing" && <WritingIndicator />}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <EditorSheet wide={wide} open={sheet} onOpenChange={setSheet} label={`Chapter ${index + 1} editor`} title={editorTitle}>
        <ChapterChat
          draft={draft}
          chapter={chapter}
          index={index}
          state={state}
          title={editorTitle}
          busy={chapterEdit.busy}
          lockedReason={lockedReason}
          onSend={chapterEdit.send}
          onRate={chapterEdit.rate}
        />
      </EditorSheet>
      <ListenBar ra={ra} book={shared} />
    </div>
  );
}
