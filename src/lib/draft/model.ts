import type { Answers, Block, BookStyle, CoverSettings, OutlineChapter } from "@/lib/book";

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

/** A book being made: everything the studio saves, from the first idea to the finished chapters. */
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

/** Switches in the demo panel that simulate failures, so reviewers can see every error state. */
export interface DemoFlags {
  failNextChapter: boolean;
  offline: boolean;
  failPdf: boolean;
  failNextEdit: boolean;
  /** Multiplier for writing speed; Skip wait finishes everything at once. */
  skip: number;
}
