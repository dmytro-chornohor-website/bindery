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
  // Safari reports this when dictation is switched off on the Mac.
  "service-not-allowed":
    "Voice typing is switched off in this browser. On a Mac, turn on Dictation in System Settings → Keyboard, or type instead.",
  "no-speech": "I didn't hear anything. Try again a little closer to the mic.",
  network: "Voice typing needs a connection. You can type instead.",
  "audio-capture": "No microphone found. Connect one and try again, or type instead.",
};

/** No microphone at all: nothing to ask permission for, so say so before listening starts. */
async function hasMicrophone(): Promise<boolean> {
  try {
    const devices = await navigator.mediaDevices?.enumerateDevices?.();
    // Without the API we can't tell; let the browser decide.
    return devices ? devices.some((d) => d.kind === "audioinput") : true;
  } catch {
    return true;
  }
}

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

  /** Leaves the listening state whatever the browser does: some end silently after an error, without `onend`. */
  const reset = useCallback(() => {
    setListening(false);
    setInterim("");
  }, []);

  const stop = useCallback(() => {
    if (demo) return stopDemo();
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onend = null;
      r.stop();
    }
    reset();
  }, [demo, stopDemo, reset]);

  const start = useCallback(async () => {
    const Ctor = getCtor();
    if (!Ctor) return startDemo();
    if (!(await hasMicrophone())) {
      setError(ERRORS["audio-capture"] ?? null);
      if (demoText) setCanDemo(true);
      return;
    }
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
      // An error ends listening; don't wait for an `onend` that some browsers never send.
      rec.current = null;
      r.abort();
      reset();
    };
    r.onend = () => {
      if (rec.current === r) rec.current = null;
      reset();
    };
    rec.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setError("Voice typing couldn't start. You can type instead.");
      reset();
    }
  }, [demoText, startDemo, reset]);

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
