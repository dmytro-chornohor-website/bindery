"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createDraft, type DemoFlags, type Draft } from "./draft";
import { looksLikeDraft, migrateDraft, throttledLocalStorage } from "./draft/persist";

interface StoreState {
  draft: Draft | null;
  demo: DemoFlags;
  hydrated: boolean;
  newDraft: (exampleIdea?: string) => void;
  discard: () => void;
  /**
   * Applies a change to a copy of the draft. `touch: false` is for background progress (the writer's ticks):
   * it isn't the person's work, so it doesn't move "Saved". Components go through `dispatch` instead.
   */
  edit: (recipe: (d: Draft) => void, opts?: { touch?: boolean }) => void;
  setDemo: (patch: Partial<DemoFlags>) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      draft: null,
      hydrated: false,
      demo: { failNextChapter: false, offline: false, failPdf: false, failNextEdit: false, skip: 1 },
      newDraft: (exampleIdea) => {
        const d = createDraft();
        if (exampleIdea) d.answers.idea = exampleIdea;
        set({ draft: d });
      },
      discard: () => set({ draft: null }),
      edit: (recipe, opts) => {
        const current = get().draft;
        if (!current) return;
        const next = structuredClone(current);
        recipe(next);
        if (opts?.touch !== false) next.savedAt = Date.now();
        set({ draft: next });
      },
      setDemo: (patch) => set({ demo: { ...get().demo, ...patch } }),
    }),
    {
      // The key's "v1" is the storage format; `version` below counts draft-shape changes inside it.
      name: "bindery-draft-v1",
      // 2: books have a genre (guide, reference, novel, children's, memoir) instead of guide-or-story.
      version: 2,
      storage: createJSONStorage(() => throttledLocalStorage()),
      partialize: (s) => ({ draft: s.draft }),
      // A saved draft that doesn't have the expected shape is dropped rather than crashing a screen.
      merge: (persisted, current) => {
        const draft = (persisted as { draft?: unknown } | undefined)?.draft;
        return { ...current, draft: looksLikeDraft(draft) ? (draft as Draft) : null };
      },
      migrate: (persisted) => {
        const draft = (persisted as { draft?: unknown } | undefined)?.draft;
        return { draft: migrateDraft(draft) as Draft | null };
      },
      skipHydration: true,
      onRehydrateStorage: () => () => useStore.setState({ hydrated: true }),
    },
  ),
);

/** A named draft transition from src/lib/draft/actions; extra arguments follow the draft. */
export type DraftAction<A extends unknown[], R> = (d: Draft, ...args: A) => R;

/** Runs an action on the saved draft and returns its result (undefined when there is no draft). */
export function dispatch<A extends unknown[], R>(action: DraftAction<A, R>, ...args: A): R | undefined {
  let result: R | undefined;
  useStore.getState().edit((d) => {
    result = action(d, ...args);
  });
  return result;
}

/** Same as `dispatch`, for progress that isn't the person's own work: it doesn't move "Saved". */
export function dispatchBackground<A extends unknown[], R>(action: DraftAction<A, R>, ...args: A): R | undefined {
  let result: R | undefined;
  useStore.getState().edit(
    (d) => {
      result = action(d, ...args);
    },
    { touch: false },
  );
  return result;
}

/** The way components change the draft: `const dispatch = useDispatch(); dispatch(retryChapter, id)`. */
export function useDispatch() {
  return dispatch;
}

/** Reads the saved draft after mount, so the server HTML and the first client render match. */
export function useHydrateStore() {
  const hydrated = useStore((s) => s.hydrated);
  useEffect(() => {
    if (!useStore.getState().hydrated) void useStore.persist.rehydrate();
    // Another tab saved the draft: load it here too, so this tab never writes an older copy back over it.
    const onStorage = (e: StorageEvent) => {
      if (e.key === useStore.persist.getOptions().name) void useStore.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return hydrated;
}

export function useDraft() {
  return useStore((s) => s.draft);
}

/** For screens the studio only renders once a draft exists. */
export function useRequiredDraft() {
  const draft = useDraft();
  if (!draft) throw new Error("useRequiredDraft: no draft — this screen renders only inside the studio, after it loads.");
  return draft;
}

/** True when the browser says it's offline, or the demo panel simulates it. */
export function useOnline() {
  const demoOffline = useStore((s) => s.demo.offline);
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return online && !demoOffline;
}
