import { Cover, type CoverProps } from "@/components/book/cover";
import { coverOf, kickerOf, type Draft } from "@/lib/draft";

/** The draft's cover as it stands: its words, the picked design and every cover-chat adjustment. */
export function DraftCover({ draft, ...rest }: { draft: Draft } & Pick<CoverProps, "className" | "sizes" | "priority">) {
  const a = draft.answers;
  const pick = coverOf(draft);
  return (
    <Cover
      title={a.title}
      subtitle={a.subtitle}
      kicker={kickerOf(draft)}
      author={a.author}
      mood={a.mood}
      art={pick.art}
      layout={pick.layout}
      brightness={draft.cover.brightness}
      titleScale={draft.cover.titleScale}
      seed={draft.cover.seed}
      {...rest}
    />
  );
}
