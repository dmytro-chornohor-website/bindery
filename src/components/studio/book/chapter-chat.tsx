"use client";

import { AI_NOTE } from "@/content/catalog";
import { QUICK_EDITS, type OutlineChapter } from "@/lib/book";
import { secondsLeft, type ChapterState, type Draft } from "@/lib/draft";
import { ChatPanel } from "../chat-panel";
import { UpNext } from "./chapter-states";

/** The editor panel's content: thumbs for the chapter, and its own chat. */
export function ChapterChat({
  draft,
  chapter,
  index,
  state,
  title,
  busy,
  lockedReason,
  onSend,
}: {
  draft: Draft;
  chapter?: OutlineChapter;
  index: number;
  state?: ChapterState;
  title: string;
  busy: boolean;
  lockedReason?: string;
  onSend: (text: string, meta: string) => void;
}) {
  return (
    <>
      <h2 className="text-h2 font-semibold text-ink max-lg:hidden">{title}</h2>
      <p className="mt-1 text-body-s text-ink-2 max-lg:hidden">Talk or type — changes only this chapter.</p>
      <ChatPanel
        key={chapter?.id ?? "none"}
        label={`Chapter ${index + 1} chat`}
        demoVoice="Make it shorter, and add one more example."
        className="mt-4 flex-1"
        messages={state?.chat ?? []}
        onSend={onSend}
        busy={busy}
        lockedReason={lockedReason}
        emptyState={
          chapter && state && (state.status === "waiting" || state.status === "writing") ? (
            <UpNext chapter={chapter} index={index} writing={state.status === "writing"} seconds={secondsLeft(draft)} />
          ) : undefined
        }
        placeholder="Ask for a change…"
        quickReplies={QUICK_EDITS}
        footer={<p className="mt-3 text-caption text-ink-3">{AI_NOTE}</p>}
      />
    </>
  );
}
