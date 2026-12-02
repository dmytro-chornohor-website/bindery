"use client";

import { Chip } from "@/components/ui/chip";
import {
  AUDIENCE_CHIPS,
  CHILD_HERO_CHIPS,
  COVERS_CHIPS,
  HERO_CHIPS,
  MEMOIR_HERO_CHIPS,
  OUTCOME_CHIPS,
  READER_AGES,
  SETTING_CHIPS,
} from "@/content/catalog";
import { cn } from "@/lib/cn";
import { type GenreId, getBook, type LengthId, LENGTHS, plannedPages, type ReaderAge, titleTopic } from "@/lib/book";
import { pickSubgenre, updateDetails } from "@/lib/draft";
import { useDispatch, useRequiredDraft } from "@/lib/store";
import { useStepNav } from "../nav";
import { MoodPicker, OptionCards } from "../pickers";
import { SubgenreChips } from "./genre-picker";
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

/** The question each genre asks first: about the readers for books that teach, about the story for the rest. */
const DETAILS_TITLE: Record<GenreId, string> = {
  guide: "Who is this book for?",
  reference: "Who will look things up in it?",
  novel: "Tell me about your story",
  children: "Who is the story about?",
  memoir: "Tell me about your memoir",
};

export function DetailsStep() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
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
    dispatch(updateDetails, { [key]: value } as Pick<typeof a, K>);

  return (
    <StepCard art="/images/step-readers.jpg" artPosition="50% 40%" title={DETAILS_TITLE[a.genre]} onBack={back} onNext={next}>
      <div className="flex flex-col gap-8">
        {a.genre === "guide" && (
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
        )}
        {a.genre === "reference" && (
          <>
            <TextField
              id="audience"
              label="Readers"
              value={a.audience}
              onChange={(v) => set("audience", v)}
              placeholder="e.g. complete beginners"
              chips={AUDIENCE_CHIPS}
            />
            <TextField
              id="covers"
              label="What should it cover?"
              value={a.covers}
              onChange={(v) => set("covers", v)}
              placeholder={`e.g. the tools and techniques of ${titleTopic(a.idea)}`}
              chips={COVERS_CHIPS}
            />
          </>
        )}
        {a.genre === "novel" && (
          <>
            <TextField
              id="hero"
              label="Main character"
              value={a.hero}
              onChange={(v) => set("hero", v)}
              placeholder="e.g. Edith, a lighthouse keeper"
              chips={HERO_CHIPS.slice(0, 2)}
            />
            <div>
              <FieldLabel id="subgenre-label" hint="Chosen with your idea">
                Kind of novel
              </FieldLabel>
              {/* Changing it here swaps in that sub-genre's opening and titles. */}
              <SubgenreChips value={a.subgenre} onChange={(v) => dispatch(pickSubgenre, v)} />
            </div>
          </>
        )}
        {a.genre === "children" && (
          <>
            <TextField
              id="hero"
              label="Main character"
              value={a.hero}
              onChange={(v) => set("hero", v)}
              placeholder="e.g. Pip, a small girl with a big kite"
              chips={CHILD_HERO_CHIPS}
            />
            <div>
              <FieldLabel id="age-label" hint="Sets how long each chapter is">
                How old are the readers?
              </FieldLabel>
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
        {a.genre === "memoir" && (
          <>
            <TextField
              id="hero"
              label="Whose story is it?"
              value={a.hero}
              onChange={(v) => set("hero", v)}
              placeholder="e.g. my grandmother, Rose"
              chips={MEMOIR_HERO_CHIPS}
            />
            <TextField
              id="setting"
              label="When and where does it begin?"
              value={a.setting}
              onChange={(v) => set("setting", v)}
              placeholder="e.g. a fishing town in the 1960s"
              chips={SETTING_CHIPS}
            />
          </>
        )}
        <div>
          <FieldLabel id="mood-label">Theme & mood</FieldLabel>
          <MoodPicker genre={a.genre} value={a.mood} onChange={(m) => set("mood", m)} />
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
