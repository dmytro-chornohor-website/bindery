"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { looksLikeDraft, throttledLocalStorage } from "./draft/persist";
import type { Block, BookStyle } from "./types";
import {
  buildOutline,
  detectKind,
  findBaseBook,
  getBook,
  kickerFor,
  moodForIdea,
  titleOptions,
  type Answers,
  type CoverSettings,
  type OutlineChapter,
} from "./sim";

export type InterviewStep = "idea" | "details" | "touch" | "title" | "outline";
export type Phase = "interview" | "cover" | "book" | "done";
export const INTERVIEW_STEPS: InterviewStep[] = ["idea", "details", "touch", "title", "outline"];

export type ChapterStatus = "waiting" | "writing" | "ready" | "failed";

export interface ChatMessage {
  id: string;
  from: "ai" | "user";
  text: string;
  meta?: string;
  suggestions?: string[];
}

export interface ChapterState {
  status: ChapterStatus;
  /** 0..1 while writing — how much of the chapter is already on the page. */
  progress: number;
  blocks: Block[];
  /** A proposed change waiting for Keep new / Keep original. */
  pending?: { blocks: Block[]; request: string };
  rating?: "up" | "down";
  chat: ChatMessage[];
}

export interface Draft {
  id: string;
  createdAt: number;
  savedAt: number;
  phase: Phase;
  step: InterviewStep;
  /** Furthest interview step reached — completed steps stay clickable in the stepper. */
  reached: number;
  baseId: string;
  answers: Answers;
  titleOffset: number;
  signature?: string;
  photo?: string;
  outline: OutlineChapter[];
  outlineDirty: boolean;
  style: BookStyle;
  cover: CoverSettings;
  coverChat: ChatMessage[];
  chapters: Record<string, ChapterState>;
  activeChapter: string | null;
  /** The reader follows the chapter being written until the user picks another one. */
  follow: boolean;
  finishedAt?: number;
}

export interface DemoFlags {
  failNextChapter: boolean;
  offline: boolean;
  failPdf: boolean;
  failNextEdit: boolean;
  /** Multiplier for writing speed; Skip wait finishes everything at once. */
  skip: number;
}

interface StoreState {
  draft: Draft | null;
  demo: DemoFlags;
  hydrated: boolean;
  newDraft: (exampleIdea?: string) => void;
  discard: () => void;
  /**
   * Applies a change to a copy of the draft. `touch: false` is for background progress (the writer's ticks):
   * it isn't the person's work, so it doesn't move "Saved".
   */
  edit: (recipe: (d: Draft) => void, opts?: { touch?: boolean }) => void;
  setDemo: (patch: Partial<DemoFlags>) => void;
}

export const uid = () => Math.random().toString(36).slice(2, 10);

const EMPTY_ANSWERS: Answers = {
  idea: "",
  kind: "guide",
  kindOverridden: false,
  audience: "",
  outcome: "",
  genre: "",
  hero: "",
  readerAge: "adults",
  mood: "warm",
  length: "short",
  touch: "",
  include: [],
  exclude: [],
  title: "",
  subtitle: "",
  author: "",
};

export function createDraft(): Draft {
  const now = Date.now();
  return {
    id: uid(),
    createdAt: now,
    savedAt: 0,
    phase: "interview",
    step: "idea",
    reached: 0,
    baseId: "guide-template",
    answers: { ...EMPTY_ANSWERS },
    titleOffset: 0,
    outline: [],
    outlineDirty: false,
    style: "rich",
    cover: { variant: 0, brightness: 0, titleScale: 1, seed: 0 },
    coverChat: [],
    chapters: {},
    activeChapter: null,
    follow: true,
  };
}

/**
 * Applies the idea to the draft: book type (unless the user overrode it), base book and
 * the example's defaults. Called when leaving the Idea step.
 */
export function applyIdea(d: Draft) {
  const a = d.answers;
  if (!a.kindOverridden) a.kind = detectKind(a.idea).kind;
  const base = findBaseBook(a.idea, a.kind);
  if (base.id !== d.baseId) {
    const fromExample = !getBook(d.baseId).template;
    d.baseId = base.id;
    d.outline = [];
    d.outlineDirty = false;
    d.titleOffset = 0;
    a.title = "";
    a.subtitle = "";
    if (!base.template) {
      a.audience = base.defaults.audience ?? a.audience;
      a.outcome = base.defaults.outcome ?? a.outcome;
      a.genre = base.defaults.genre ?? a.genre;
      a.hero = base.defaults.hero ?? a.hero;
      a.readerAge = base.defaults.readerAge ?? a.readerAge;
      a.mood = base.defaultMood;
    } else {
      // Coming from an example book: its answers ("Busy parents…") don't belong to a new topic.
      if (fromExample) {
        a.audience = "";
        a.outcome = "";
        a.genre = "";
        a.hero = "";
      }
      a.mood = moodForIdea(a.idea, a.kind) ?? base.defaultMood;
    }
  }
}

/** First suggestion is pre-selected so the user can just continue (design: "one is pre-selected"). */
export function ensureTitle(d: Draft) {
  if (d.answers.title.trim()) return;
  const opts = titleOptions(getBook(d.baseId), d.answers);
  d.answers.title = opts[0]?.title ?? "Untitled";
  d.answers.subtitle = opts[0]?.subtitle ?? "";
}

export function ensureOutline(d: Draft) {
  if (d.outline.length && d.outlineDirty) return;
  d.outline = buildOutline(getBook(d.baseId), d.answers);
}

export function kickerOf(d: Draft) {
  return kickerFor(getBook(d.baseId), d.answers);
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
      version: 1,
      storage: createJSONStorage(() => throttledLocalStorage()),
      partialize: (s) => ({ draft: s.draft }),
      // A saved draft that doesn't have the expected shape is dropped rather than crashing a screen.
      merge: (persisted, current) => {
        const draft = (persisted as { draft?: unknown } | undefined)?.draft;
        return { ...current, draft: looksLikeDraft(draft) ? (draft as Draft) : null };
      },
      migrate: (persisted) => persisted as { draft: Draft | null },
      skipHydration: true,
      onRehydrateStorage: () => () => useStore.setState({ hydrated: true }),
    },
  ),
);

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

export function useEdit() {
  return useStore((s) => s.edit);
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
