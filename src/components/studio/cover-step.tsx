"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Cover, LAYOUT_NAMES } from "@/components/book/cover";
import { coverOptions } from "@/lib/covers";
import { Button } from "@/components/ui/button";
import { MOODS } from "@/content/catalog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT, SPRING } from "@/lib/motion";
import { applyCoverEdit, getBook } from "@/lib/sim";
import { kickerOf, uid, useDraft, useEdit } from "@/lib/store";
import { ChatPanel } from "./chat-panel";

export function CoverStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const a = draft.answers;
  const book = getBook(draft.baseId);
  const c = draft.cover;
  const options = coverOptions(book, c.seed, a.mood);
  const drawn = options.every((o) => o.layout === "art");
  // A topic of your own: pictures drawn for a mood, not for this book; another mood changes the book's colours.
  const byMood = options.some((o) => o.mood);
  const coverProps = {
    title: a.title,
    subtitle: a.subtitle,
    kicker: kickerOf(draft),
    author: a.author,
    mood: a.mood,
  };

  const reply = (userText: string, meta: string) => {
    edit((d) => {
      d.coverChat.push({ id: uid(), from: "user", text: userText, meta });
    });
    setBusy(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      edit((d) => {
        const res = applyCoverEdit(d.cover, userText, options.length);
        if (res.ok) d.cover = res.next;
        d.coverChat.push({ id: uid(), from: "ai", text: res.ok ? res.reply : res.coach });
      });
    }, 900);
  };

  const useCover = () => {
    track("cover_selected", {
      layout: options[c.variant].layout,
      art: options[c.variant].art,
      brightness: c.brightness,
      titleScale: c.titleScale,
    });
    track("writing_started", { chapters: draft.outline.length, length: a.length, style: draft.style });
    edit((d) => {
      // A typographic cover picked in another mood makes that mood the book's palette everywhere.
      d.answers.mood = options[d.cover.variant]?.mood ?? d.answers.mood;
      d.phase = "book";
    });
  };

  const settingsKey = `${c.variant}-${c.brightness}-${c.titleScale}-${c.seed}`;

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-[55rem] gap-4 lg:max-w-[96rem] lg:grid-cols-[minmax(0,1fr)_minmax(21.25rem,26.25rem)]">
      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-6 md:p-8 lg:min-h-[calc(100dvh-7rem)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-h1 font-semibold text-ink">Choose your cover</h1>
            <p className="mt-1 text-body text-ink-2">
              {byMood
                ? c.seed === 0
                  ? `Three covers drawn for the ${MOODS[a.mood].label.toLowerCase()} mood.`
                  : "Three covers from other moods — the one you pick sets the colours of your book."
                : drawn
                  ? "Three covers drawn for your book."
                  : c.seed === 0
                    ? `Three takes on ${MOODS[a.mood].label}.`
                    : "Three takes in other moods — the one you pick sets the colours of your book."}{" "}
              Pick one, or describe what you want in the chat.
            </p>
          </div>
          <Button
            variant="tool"
            size="sm"
            icon="refresh-2"
            onClick={() =>
              edit((d) => {
                d.cover.seed += 1;
                d.coverChat.push({
                  id: uid(),
                  from: "ai",
                  text: byMood
                    ? "Here are three pictures from other moods. Pick one and its colours become your book's."
                    : drawn
                      ? "Here are three new pictures for your cover."
                      : "Here are the same three designs in other moods. Pick one and its colours become your book's.",
                });
              })
            }
          >
            3 new covers
          </Button>
        </div>

        <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-8 rounded-lg bg-muted p-6 md:flex-row md:gap-12 md:p-10">
          <div className="w-full max-w-[21.25rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={settingsKey}
                initial={{ opacity: 0, scale: 0.97, rotate: -0.6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: DUR.base, ease: EASE_OUT }}
              >
                <Cover
                  {...coverProps}
                  mood={options[c.variant].mood ?? a.mood}
                  layout={options[c.variant].layout}
                  art={options[c.variant].art}
                  brightness={c.brightness}
                  titleScale={c.titleScale}
                  seed={c.seed}
                  priority
                  sizes="340px"
                  className="shadow-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div role="radiogroup" aria-label="Cover designs" className="flex w-full max-w-[13.75rem] flex-col gap-3">
            {options.map(({ layout, art, mood }, i) => {
              const on = c.variant === i;
              return (
                <button
                  key={`${layout}-${art ?? i}`}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() =>
                    edit((d) => {
                      d.cover.variant = i;
                    })
                  }
                  className={cn(
                    "relative flex items-center gap-3 rounded-lg border bg-surface p-2 text-left transition-[border-color,box-shadow,translate] duration-[var(--dur-base)] ease-[var(--ease-out)]",
                    on ? "border-transparent" : "border-line hover:-translate-y-px hover:border-line-strong hover:shadow-card",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="cover-ring"
                      transition={SPRING}
                      className="absolute -inset-px rounded-lg border-2 border-line-selected"
                    />
                  )}
                  <Cover
                    {...coverProps}
                    mood={mood ?? a.mood}
                    layout={layout}
                    art={art}
                    seed={c.seed}
                    compact
                    className="w-14 shrink-0"
                    sizes="56px"
                  />
                  <span>
                    <span className="block text-label font-medium text-ink">
                      {drawn ? `Picture ${i + 1}` : LAYOUT_NAMES[layout].name}
                    </span>
                    <span className={cn("block text-body-s", on ? "text-ink-success" : "text-ink-3")}>
                      {on ? "Selected" : mood ? MOODS[mood].label : drawn ? "Illustrated" : LAYOUT_NAMES[layout].hint}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <aside className="flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-6 lg:h-[calc(100dvh-7rem)]">
        <h2 className="text-h2 font-semibold text-ink">Describe your cover</h2>
        <p className="mt-1 text-body-s text-ink-2">Type or talk — “brighter”, “darker”, “bigger title”.</p>
        <ChatPanel
          label="Cover chat"
          demoVoice="Make it a little brighter, and the title bigger."
          className="mt-4 flex-1"
          messages={draft.coverChat}
          onSend={reply}
          busy={busy}
          busyText="Redrawing the cover…"
          placeholder="Describe a change…"
          quickReplies={[{ label: "Brighter" }, { label: "Darker" }, { label: "Bigger title" }, { label: "Different picture" }]}
          footer={
            <Button size="lg" className="mt-4 w-full" iconRight="arrow-right" onClick={useCover} disabled={busy}>
              Use this cover
            </Button>
          }
        />
      </aside>
    </div>
  );
}
