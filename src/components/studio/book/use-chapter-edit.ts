"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import type { OutlineChapter } from "@/lib/book";
import { addUserMessage, applyChapterEdit, rateChapter, resolvePending } from "@/lib/draft";
import { useDispatch, useStore } from "@/lib/store";
import { useTimeout } from "@/lib/use-timeout";

/** How long the simulated editor "takes" to reply. */
const REPLY_MS = 1400;

/**
 * Editing one chapter from its chat: sends a request, shows "busy" while the simulated reply is written,
 * then applies it. `onReply(proposed)` tells the screen whether a version to compare arrived.
 */
export function useChapterEdit({
  draftId,
  chapter,
  index,
  onReply,
}: {
  draftId: string;
  chapter?: OutlineChapter;
  index: number;
  onReply: (proposed: boolean) => void;
}) {
  const dispatch = useDispatch();
  const [busy, setBusy] = useState(false);
  // Cleared on unmount; the draft id guards against a reply landing in a book that was replaced meanwhile.
  const later = useTimeout();

  const send = (text: string, meta: string) => {
    if (!chapter) return;
    track("edit_requested", { chapter: index + 1, via: (meta.split(" ")[0] ?? meta).toLowerCase() });
    dispatch(addUserMessage, chapter.id, text, meta);
    setBusy(true);
    later(() => {
      setBusy(false);
      const { demo, setDemo } = useStore.getState();
      const proposed = dispatch(applyChapterEdit, { chapterId: chapter.id, draftId, text, fail: demo.failNextEdit });
      if (demo.failNextEdit) setDemo({ failNextEdit: false });
      onReply(!!proposed);
    }, REPLY_MS);
  };

  const resolve = (keep: boolean) => {
    if (!chapter) return;
    track(keep ? "edit_kept" : "edit_reverted", { chapter: index + 1 });
    dispatch(resolvePending, chapter.id, keep);
  };

  const rate = (rating: "up" | "down") => {
    if (!chapter) return;
    track("chapter_rated", { chapter: index + 1, rating });
    dispatch(rateChapter, chapter.id, rating);
  };

  return { busy, send, resolve, rate };
}
