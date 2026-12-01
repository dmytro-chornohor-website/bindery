"use client";

import { Chip } from "@/components/ui/chip";
import { AUDIENCE_CHIPS, GENRE_CHIPS, HERO_CHIPS, OUTCOME_CHIPS, READER_AGES } from "@/content/catalog";
import { cn } from "@/lib/cn";
import { getBook, LENGTHS, plannedPages, titleTopic } from "@/lib/sim";
import { useDraft, useEdit } from "@/lib/store";
import type { LengthId, ReaderAge } from "@/lib/types";
import { useStepNav } from "../nav";
import { MoodPicker, OptionCards } from "../pickers";
import { FieldLabel, inputCls, StepCard } from "../step-card";

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  chips,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  chips: string[];
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={120}
        className={cn(inputCls, "h-12 placeholder-shown:bg-subtle")}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Chip key={c} selected={value === c} onClick={() => onChange(c)}>
            {c}
          </Chip>
        ))}
      </div>
    </div>
  );
}

export function DetailsStep() {
  const draft = useDraft()!;
  const edit = useEdit();
  const { next, back } = useStepNav();
  const a = draft.answers;
  // Page counts come from the text this book would really get at each length.
  const book = getBook(draft.baseId);
  const lengthOptions = (Object.keys(LENGTHS) as LengthId[]).map((id) => ({
    id,
    label: LENGTHS[id].label,
    hint: `~${plannedPages(book, a, id, draft.style)} pages`,
    icon: LENGTHS[id].icon,
  }));
  const set = <K extends keyof typeof a>(key: K, value: (typeof a)[K]) =>
    edit((d) => {
      d.answers[key] = value;
      // Changing answers after the outline exists rebuilds it (unless the user edited it by hand).
      if (!d.outlineDirty) d.outline = [];
    });

  return (
    <StepCard
      art="/images/step-readers.jpg"
      artPosition="50% 40%"
      title={a.kind === "guide" ? "Who is this book for?" : "Tell me about your story"}
      onBack={back}
      onNext={next}
    >
      <div className="flex flex-col gap-8">
        {a.kind === "guide" ? (
          <>
            <TextField
              id="audience"
              label="Readers"
              value={a.audience}
              onChange={(v) => set("audience", v)}
              placeholder={book.template ? "e.g. complete beginners" : "e.g. busy parents with young kids"}
              chips={AUDIENCE_CHIPS}
            />
            <TextField
              id="outcome"
              label="After reading, they'll be able to…"
              value={a.outcome}
              onChange={(v) => set("outcome", v)}
              placeholder={
                book.template
                  ? `e.g. get started with ${titleTopic(a.idea)} this month`
                  : "e.g. cook a healthy dinner in 20 minutes"
              }
              chips={OUTCOME_CHIPS}
            />
          </>
        ) : (
          <>
            <div className="grid gap-8 md:grid-cols-2">
              <TextField
                id="genre"
                label="Kind of story"
                value={a.genre}
                onChange={(v) => set("genre", v)}
                placeholder="e.g. mystery"
                chips={GENRE_CHIPS.slice(0, 3)}
              />
              <TextField
                id="hero"
                label="Main character"
                value={a.hero}
                onChange={(v) => set("hero", v)}
                placeholder="e.g. Edith, a lighthouse keeper"
                chips={HERO_CHIPS.slice(0, 2)}
              />
            </div>
            <div>
              <FieldLabel id="age-label">Who will read it?</FieldLabel>
              <OptionCards<ReaderAge>
                group="age"
                label="Reader age"
                options={READER_AGES.map((r) => ({ id: r.id, label: r.label, hint: r.hint, icon: r.icon }))}
                value={a.readerAge}
                onChange={(v) => set("readerAge", v)}
              />
            </div>
          </>
        )}
        <div>
          <FieldLabel id="mood-label">Theme & mood</FieldLabel>
          <MoodPicker kind={a.kind} value={a.mood} onChange={(m) => set("mood", m)} />
        </div>
        <div>
          <FieldLabel id="length-label" hint="Short is quickest to try">
            Length
          </FieldLabel>
          <OptionCards<LengthId>
            group="length"
            label="Length"
            options={lengthOptions}
            value={a.length}
            onChange={(v) => set("length", v)}
          />
        </div>
      </div>
    </StepCard>
  );
}
