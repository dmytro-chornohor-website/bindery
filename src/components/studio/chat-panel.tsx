"use client";

import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Chip } from "@/components/ui/chip";
import { IconButton } from "@/components/ui/icon-button";
import { LogoMark } from "@/components/ui/logo";
import { MicButton } from "@/components/ui/mic-button";
import type { IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/design/motion";
import type { ChatMessage } from "@/lib/draft";
import { formatTime, useSpeech } from "@/lib/use-speech";

export interface QuickReply {
  label: string;
  icon?: IconName;
}

interface ChatPanelProps {
  /** Shown in the empty log instead of the default hint (e.g. what is being written right now). */
  emptyState?: ReactNode;
  /** What a simulated dictation "says" when the browser has no voice typing (prototype demo). */
  demoVoice?: string;
  messages: ChatMessage[];
  onSend: (text: string, meta: string) => void;
  quickReplies: QuickReply[];
  placeholder: string;
  busy?: boolean;
  busyText?: string;
  /** Shown instead of the input when the chat can't be used yet (e.g. chapter still being written). */
  lockedReason?: string;
  footer?: ReactNode;
  className?: string;
  label: string;
}

/** A chat scoped to one thing (the cover, or one chapter). Type or dictate; quick replies for common asks. */
export function ChatPanel({
  messages,
  onSend,
  quickReplies,
  placeholder,
  busy,
  busyText = "Writing it now…",
  lockedReason,
  footer,
  className,
  label,
  demoVoice,
  emptyState,
}: ChatPanelProps) {
  const [text, setText] = useState("");
  /** True once this message was (partly) dictated — its meta then shows "Voice · 0:06". */
  const [voiceUsed, setVoiceUsed] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const speech = useSpeech((phrase) => setText((t) => (t.trim() ? `${t.trim()} ${phrase}` : phrase)), demoVoice);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, busy]);

  const send = (value: string, meta?: string) => {
    const v = value.trim();
    if (!v || busy || lockedReason) return;
    if (speech.listening) speech.stop();
    onSend(v, meta ?? (voiceUsed ? `Voice · ${formatTime(Math.max(1, speech.seconds))}` : "Typed"));
    setText("");
    setVoiceUsed(false);
  };

  const disabled = !!lockedReason || busy;

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div
        ref={listRef}
        role="log"
        aria-label={label}
        aria-live="polite"
        className="flex min-h-[10rem] flex-1 flex-col gap-4 overflow-y-auto rounded-lg bg-subtle p-3"
      >
        <div className="mt-auto" />
        {messages.length === 0 &&
          !busy &&
          (emptyState ?? (
            <p className="mb-auto self-center px-6 text-center text-body-s text-ink-3">
              {lockedReason ?? "Ask for a change — or tap a suggestion below."}
            </p>
          ))}
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
              className={cn("flex gap-3", m.from === "user" && "justify-end")}
            >
              {m.from === "ai" && (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-tint-peach text-ink">
                  <LogoMark size={14} />
                </span>
              )}
              <div
                className={cn(
                  "min-w-0 max-w-[82%] [overflow-wrap:anywhere]",
                  m.from === "user" && "rounded-lg bg-inverse px-3 py-2.5 text-ink-inverse",
                )}
              >
                <p className={cn("text-body-s", m.from === "ai" ? "pt-1 text-ink" : "text-ink-inverse")}>{m.text}</p>
                <p className={cn("mt-1 text-caption", m.from === "ai" ? "text-ink-3" : "text-white/60")}>
                  {m.from === "ai" ? "Editor" : (m.meta ?? "Typed")}
                </p>
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestions.map((s) => (
                      <Chip key={s} tone="white" onClick={() => send(s, "Quick reply")} disabled={disabled}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {busy && (
            <motion.div key="busy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-tint-peach text-ink">
                <LogoMark size={14} />
              </span>
              <ShimmeringText
                text={busyText}
                className="pt-1 text-body-s"
                color="var(--text-tertiary)"
                shimmeringColor="var(--text-primary)"
                duration={1.2}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {quickReplies.map((q) => (
          <Chip
            key={q.label}
            icon={q.icon}
            disabled={disabled}
            onClick={() => send(q.label, "Quick reply")}
            className="disabled:opacity-50"
          >
            {q.label}
          </Chip>
        ))}
      </div>

      {lockedReason ? (
        <p className="mt-3 rounded-lg border border-line bg-subtle px-4 py-3 text-body-s text-ink-3">{lockedReason}</p>
      ) : (
        <form
          className={cn(
            "mt-3 flex items-center gap-2 rounded-full border bg-surface py-1.5 pl-4 pr-1.5 transition-[border-color,box-shadow] duration-[var(--dur-base)]",
            speech.listening
              ? "border-line-focus shadow-[0_0_0_0.25rem_var(--sky-50)]"
              : "border-line focus-within:border-line-focus",
          )}
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
          }}
        >
          <label htmlFor={inputId} className="sr-only">
            {placeholder}
          </label>
          <input
            id={inputId}
            value={speech.listening && speech.interim ? `${text} ${speech.interim}`.trim() : text}
            onChange={(e) => {
              setText(e.target.value);
              if (!e.target.value) setVoiceUsed(false);
            }}
            placeholder={speech.listening ? "Listening…" : placeholder}
            maxLength={400}
            disabled={busy}
            className="h-10 min-w-0 flex-1 bg-transparent text-body text-ink placeholder:text-ink-3 focus:outline-none"
          />
          {speech.supported && (
            <MicButton
              compact
              listening={speech.listening}
              onClick={() => {
                if (speech.listening) speech.stop();
                else {
                  setVoiceUsed(true);
                  speech.start();
                }
              }}
              disabled={busy}
            />
          )}
          <IconButton type="submit" icon="send-2" label="Send" tone="dark" disabled={!text.trim() || busy} />
        </form>
      )}
      {speech.error && (
        <p role="alert" className="mt-2 text-caption text-ink-danger">
          {speech.error}
          {speech.canDemo && (
            <button
              type="button"
              onClick={speech.startDemo}
              className="ml-2 font-medium text-ink-sky underline-offset-4 hover:underline"
            >
              Show a demo instead
            </button>
          )}
        </p>
      )}
      {footer}
    </div>
  );
}
