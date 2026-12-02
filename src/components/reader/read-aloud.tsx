"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { type Block, shows } from "@/lib/book";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { track } from "@/lib/analytics";
import { cycle } from "@/lib/invariant";
import { DUR, EASE_OUT } from "@/design/motion";
import type { SharedBook } from "@/lib/share";

/** One thing the voice says, tied to the element on the page it comes from (`data-say`). */
interface Segment {
  chapter: number;
  target: string;
  text: string;
}

/** What a block sounds like read aloud; pictures are skipped. */
function spoken(b: Block): string {
  switch (b.type) {
    case "list":
      return b.items.join(". ");
    case "tip":
      return `${b.title}. ${b.text}`;
    case "image":
      return "";
    default:
      return b.text;
  }
}

/** Chrome stops a long utterance after about 15 seconds, so text is said a few sentences at a time. */
function chunks(text: string, max = 220): string[] {
  const sentences = text.match(/[^.!?…]+[.!?…]+["”’)]*\s*|[^.!?…]+$/g) ?? [text];
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if (cur && (cur + s).length > max) {
      out.push(cur.trim());
      cur = "";
    }
    cur += s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function segmentsOf(book: SharedBook): Segment[] {
  const out: Segment[] = [];
  book.chapters.forEach((c, i) => {
    out.push({ chapter: i, target: `${i}-t`, text: `Chapter ${i + 1}. ${c.title}.` });
    c.blocks
      .filter((b) => shows(b, book.style))
      .forEach((b, j) => {
        for (const text of chunks(spoken(b))) out.push({ chapter: i, target: `${i}-${j}`, text });
      });
  });
  return out;
}

/**
 * The voice for a whole listening session: the system's own default voice when it speaks English (what people
 * expect to hear), otherwise a natural or enhanced English voice. Chosen once, so it never changes mid-book.
 */
function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  const rank = (v: SpeechSynthesisVoice) =>
    (v.default ? 8 : 0) + (/natural|enhanced|premium|neural/i.test(v.name) ? 4 : 0) + (v.localService ? 1 : 0);
  return voices.sort((a, b) => rank(b) - rank(a))[0];
}

/** The chapter at the top of the screen: listening starts where the person is reading. */
function chapterInView(count: number): number {
  for (let i = 0; i < count; i++) {
    const el = document.getElementById(`ch-${i + 1}`);
    if (el && el.getBoundingClientRect().bottom > 120) return i;
  }
  return 0;
}

const noop = () => () => {};
const canSpeak = () => "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

type Status = "idle" | "playing" | "paused";
const RATES = [1, 1.25, 0.85] as const;

interface ReadAloudOptions {
  /** The chapter to start from; the reader page uses the one at the top of the screen. */
  startChapter?: () => number;
  /** Called when reading moves on to another chapter, so a screen that shows one chapter at a time can follow. */
  onChapter?: (index: number) => void;
}

/**
 * "Listen": the browser's own speech synthesis reads the book aloud, chapter by chapter, highlighting the
 * paragraph being read. Used on the reader page and on the studio's Book and Done screens. No server, no account.
 * Hidden where the browser can't speak.
 */
export function useReadAloud(book: SharedBook, { startChapter, onChapter }: ReadAloudOptions = {}) {
  const segments = useMemo(() => segmentsOf(book), [book]);
  const supported = useSyncExternalStore(noop, canSpeak, () => false);
  const [status, setStatus] = useState<Status>("idle");
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState<(typeof RATES)[number]>(1);
  // Each start gets a new run id; Chrome fires `end` on cancelled utterances, and old runs must not move on.
  const run = useRef(0);
  // undefined: not chosen yet; null: the browser's default voice for this session.
  const voice = useRef<SpeechSynthesisVoice | null | undefined>(undefined);

  // Voices load asynchronously in most browsers; ask early so the first phrase already has the session's voice.
  useEffect(() => {
    if (!canSpeak()) return;
    const synth = window.speechSynthesis;
    const load = () => {
      if (voice.current === undefined && synth.getVoices().length) voice.current = pickVoice() ?? null;
    };
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => synth.removeEventListener?.("voiceschanged", load);
  }, []);

  // Leaving the page stops the voice; the bumped run id keeps a cancelled utterance from starting the next one.
  useEffect(() => {
    const runs = run;
    return () => {
      runs.current++;
      if (canSpeak()) window.speechSynthesis.cancel();
    };
  }, []);

  const speakFrom = useCallback(
    (start: number, speed: number = rate) => {
      const synth = window.speechSynthesis;
      const id = ++run.current;
      synth.cancel();
      // Fixed for the whole session: pausing, skipping or changing speed must not switch to another voice.
      if (voice.current === undefined) voice.current = pickVoice() ?? null;
      const chosen = voice.current;
      const say = (i: number) => {
        if (id !== run.current) return;
        const segment = segments[i];
        if (!segment) {
          setStatus("idle");
          setIndex(0);
          return;
        }
        setIndex(i);
        const u = new SpeechSynthesisUtterance(segment.text);
        u.lang = chosen?.lang ?? "en-US";
        if (chosen) u.voice = chosen;
        u.rate = speed;
        u.onend = () => say(i + 1);
        u.onerror = (e) => {
          // "interrupted" / "canceled" come from our own pause or stop; anything else ends the session quietly.
          if (e.error !== "interrupted" && e.error !== "canceled" && id === run.current) setStatus("idle");
        };
        synth.speak(u);
      };
      setStatus("playing");
      say(start);
    },
    [segments, rate],
  );

  const start = () => {
    const chapter = startChapter ? startChapter() : chapterInView(book.chapters.length);
    const from = Math.max(
      0,
      segments.findIndex((s) => s.chapter === chapter),
    );
    track("book_listened", { chapter: chapter + 1 });
    speakFrom(from);
  };

  // Pause keeps the place and restarts that paragraph on resume: reliable everywhere, unlike speechSynthesis.pause().
  const pause = () => {
    run.current++;
    window.speechSynthesis.cancel();
    setStatus("paused");
  };
  const resume = () => speakFrom(index);
  const stop = () => {
    run.current++;
    window.speechSynthesis.cancel();
    setStatus("idle");
    setIndex(0);
  };
  const nextChapter = () => {
    const cur = segments[index]?.chapter ?? 0;
    const to = segments.findIndex((s) => s.chapter === cur + 1);
    if (to < 0) return stop();
    if (status === "playing") speakFrom(to);
    else setIndex(to);
  };
  const cycleRate = () => {
    const next = cycle(RATES, RATES.indexOf(rate) + 1);
    setRate(next);
    if (status === "playing") speakFrom(index, next);
  };

  const current = status === "idle" ? null : segments[index];

  // Follow along on screens that show one chapter at a time.
  const followChapter = useEffectEvent((i: number) => onChapter?.(i));
  const currentChapter = current?.chapter;
  useEffect(() => {
    if (currentChapter !== undefined) followChapter(currentChapter);
  }, [currentChapter]);

  // Keep the paragraph being read on screen (instantly for people who prefer less motion).
  // After a chapter switch the paragraph may mount a moment later, so look for it for a few frames.
  useEffect(() => {
    if (!current || status !== "playing") return;
    let frame = 0;
    let tries = 0;
    const find = () => {
      const el = document.querySelector<HTMLElement>(`[data-say="${current.target}"]`);
      if (!el) {
        if (++tries < 30) frame = requestAnimationFrame(find);
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 120) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      }
    };
    find();
    return () => cancelAnimationFrame(frame);
  }, [current, status]);

  return { supported, status, current, rate, start, pause, resume, stop, nextChapter, cycleRate };
}

export type ReadAloud = ReturnType<typeof useReadAloud>;

export function ListenButton({
  ra,
  size = "sm",
  label = "Listen",
}: {
  ra: ReadAloud;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  if (!ra.supported) return null;
  const on = ra.status !== "idle";
  return (
    <Button size={size} variant="secondary" icon="headphone" onClick={on ? ra.stop : ra.start} aria-pressed={on}>
      <span className="hidden sm:inline">{on ? "Stop listening" : label}</span>
      <span className="sm:hidden">{on ? "Stop" : "Listen"}</span>
    </Button>
  );
}

/** The small player that stays at the bottom while the book is being read. */
export function ListenBar({ ra, book }: { ra: ReadAloud; book: SharedBook }) {
  const chapter = ra.current ? book.chapters[ra.current.chapter] : null;
  return (
    <AnimatePresence>
      {ra.current && chapter && (
        <motion.div
          role="region"
          aria-label="Read aloud"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: DUR.base, ease: EASE_OUT }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[34rem] items-center gap-2 rounded-full bg-inverse py-2 pl-2 pr-3 text-ink-inverse shadow-raised"
        >
          <IconButton
            icon={ra.status === "playing" ? "pause-circle" : "play-circle"}
            label={ra.status === "playing" ? "Pause" : "Resume"}
            tone="dark"
            onClick={ra.status === "playing" ? ra.pause : ra.resume}
          />
          <p className="min-w-0 flex-1 truncate text-label-s" aria-live="polite">
            <span className="text-ink-inverse/70">Chapter {ra.current.chapter + 1} · </span>
            {chapter.title}
          </p>
          <IconButton icon="next" label="Next chapter" tone="dark" onClick={ra.nextChapter} />
          <button
            type="button"
            onClick={ra.cycleRate}
            aria-label={`Reading speed ${ra.rate}×, change`}
            className="h-9 min-w-12 rounded-full px-2 text-label-s font-semibold tabular-nums hover:bg-inverse-hover"
          >
            {ra.rate}×
          </button>
          <IconButton icon="close-circle" label="Stop listening" tone="dark" onClick={ra.stop} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
