import type { Answers } from "@/lib/book";
import type { Draft } from "./model";

export const uid = () => Math.random().toString(36).slice(2, 10);

export const EMPTY_ANSWERS: Answers = {
  idea: "",
  genre: "guide",
  subgenre: "literary",
  genreOverridden: false,
  subgenreOverridden: false,
  audience: "",
  outcome: "",
  covers: "",
  hero: "",
  setting: "",
  readerAge: "young",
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
