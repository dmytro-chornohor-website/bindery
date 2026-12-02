"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/* Minimal typings for the Web Speech API (not in lib.dom for all browsers). */
interface SpeechAlternative {
  transcript: string;
}
interface SpeechResult {
  isFinal: boolean;
  0: SpeechAlternative;
}
interface SpeechEvent {
  resultIndex: number;
  results: ArrayLike<SpeechResult>;
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionCtor = new () => Recognition;

const noop = () => () => {};

function getCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const ERRORS: Record<string, string> = {
  "not-allowed": "The microphone is blocked. Allow it from the address bar (the camera or mic icon), then try again.",
  "service-not-allowed": "Voice typing isn't available here. You can type instead.",
  "no-speech": "I didn't hear anything. Try again a little closer to the mic.",
  network: "Voice typing needs a connection. You can type instead.",
  "audio-capture": "No microphone found. You can type instead.",
};

/** Errors where a demo is the useful next step: the browser or the user has no working microphone. */
const DEMO_HELPS = new Set(["not-allowed", "service-not-allowed", "audio-capture", "network"]);

/**
 * Voice typing with the browser's built-in speech recognition. Nothing is recorded or stored as audio.
 * Final phrases go to `onFinal`; words still being recognised are in `interim` (shown in grey).
 * `demoText` powers a simulated dictation when the browser can't do it, or when the mic is blocked and the
 * person asks for a demo: the same grey-then-final rhythm, so the prototype can be tried end to end.
 */
export function useSpeech(onFinal: (text: string) => void, demoText?: string) {
  const live = useSyncExternalStore(
    noop,
    () => !!getCtor(),
    () => false,
  );
  const supported = live || !!demoText;
  const [demo, setDemo] = useState(false);
  const [canDemo, setCanDemo] = useState(false);
  const demoTimer = useRef<number | undefined>(undefined);
  const demoPending = useRef("");
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const finalRef = useRef(onFinal);
  useEffect(() => {
    finalRef.current = onFinal;
  }, [onFinal]);

  useEffect(() => {
    if (!listening) return;
    const started = Date.now();
    const t = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 250);
    return () => window.clearInterval(t);
  }, [listening]);

  const stopDemo = useCallback(() => {
    window.clearInterval(demoTimer.current);
    if (demoPending.current.trim()) finalRef.current(demoPending.current.trim());
    demoPending.current = "";
    setInterim("");
    setListening(false);
    setDemo(false);
  }, []);

  /** Simulated dictation: words arrive one by one in grey and settle into text at each phrase end. */
  const startDemo = useCallback(() => {
    if (!demoText) return;
    setError(null);
    setCanDemo(false);
    setSeconds(0);
    setDemo(true);
    setListening(true);
    const words = demoText.split(/\s+/);
    let i = 0;
    demoPending.current = "";
    window.clearInterval(demoTimer.current);
    demoTimer.current = window.setInterval(() => {
      const w = words[i++];
      if (w === undefined) return stopDemo();
      demoPending.current = demoPending.current ? `${demoPending.current} ${w}` : w;
      if (/[.!?,;]$/.test(w)) {
        finalRef.current(demoPending.current.trim());
        demoPending.current = "";
        setInterim("");
      } else setInterim(demoPending.current);
    }, 230);
  }, [demoText, stopDemo]);

  const stop = useCallback(() => {
    if (demo) stopDemo();
    else rec.current?.stop();
  }, [demo, stopDemo]);

  const start = useCallback(() => {
    const Ctor = getCtor();
    if (!Ctor) return startDemo();
    setError(null);
    setCanDemo(false);
    setInterim("");
    setSeconds(0);
    const r = new Ctor();
    r.lang = navigator.language || "en-US";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let pending = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        const transcript = res?.[0]?.transcript;
        if (!res || transcript === undefined) continue;
        if (res.isFinal) finalRef.current(transcript.trim());
        else pending += transcript;
      }
      setInterim(pending.trim());
    };
    r.onerror = (e) => {
      if (e.error === "aborted") return;
      setError(ERRORS[e.error] ?? "Voice typing stopped. You can try again or type.");
      if (demoText && DEMO_HELPS.has(e.error)) setCanDemo(true);
    };
    r.onend = () => {
      setListening(false);
      setInterim("");
    };
    rec.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setError("Voice typing couldn't start. You can type instead.");
    }
  }, [demoText, startDemo]);

  useEffect(
    () => () => {
      rec.current?.abort();
      window.clearInterval(demoTimer.current);
    },
    [],
  );

  return { supported, live, demo, canDemo, listening, interim, seconds, error, start, stop, startDemo };
}

export const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
