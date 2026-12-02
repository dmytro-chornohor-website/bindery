"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getBook, TEXT_LIMITS, titleOptions } from "@/lib/book";
import { moreTitleIdeas, TITLES_PER_PAGE, updateAnswers } from "@/lib/draft";
import { cycle } from "@/lib/invariant";
import { useDispatch, useRequiredDraft } from "@/lib/store";
import { useStepNav } from "../nav";
import { StepCard } from "../step-card";
import { AuthorMark } from "./author-mark";
import { OwnTitle, TitleOptions } from "./title-options";

export function TitleStep() {
  const draft = useRequiredDraft();
  const dispatch = useDispatch();
  const { next, back } = useStepNav();
  const a = draft.answers;
  const all = titleOptions(getBook(draft.baseId), a);
  const shown = Array.from({ length: Math.min(TITLES_PER_PAGE, all.length) }, (_, i) => cycle(all, draft.titleOffset + i));
  const [own, setOwn] = useState(() => !all.some((o) => o.title === a.title));

  const titleTooLong = a.title.length > TEXT_LIMITS.title;
  const titleEmpty = !a.title.trim();

  return (
    <StepCard
      art="/images/step-title.jpg"
      artPosition="50% 25%"
      title="Pick a title"
      aside={
        <Button variant="tool" size="sm" icon="refresh-2" onClick={() => dispatch(moreTitleIdeas)}>
          {all.length > TITLES_PER_PAGE ? `${Math.min(3, all.length - TITLES_PER_PAGE)} more ideas` : "More ideas"}
        </Button>
      }
      onBack={back}
      onNext={next}
      nextDisabled={titleEmpty || titleTooLong}
    >
      <TitleOptions
        options={shown}
        selected={own ? null : a.title}
        onPick={({ title, subtitle }) => {
          setOwn(false);
          dispatch(updateAnswers, { title, subtitle });
        }}
      />
      <div className="mt-4">
        <OwnTitle
          open={own}
          title={a.title}
          subtitle={a.subtitle}
          onOpen={() => {
            setOwn(true);
            dispatch(updateAnswers, { title: "", subtitle: "" });
          }}
          onChange={(patch) => dispatch(updateAnswers, patch)}
        />
      </div>
      <AuthorMark />
    </StepCard>
  );
}
