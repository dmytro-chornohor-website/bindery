import type { GenreId, NovelSubgenre, SourceBook } from "@/lib/book";
import { dinner } from "./dinner";
import { freelance } from "./freelance";
import { lighthouse } from "./lighthouse";
import { kite } from "./kite";
import { guideTemplate } from "./guide-template";
import { referenceTemplate } from "./reference-template";
import { storyTemplate } from "./story-template";
import { childrenTemplate } from "./children-template";
import { memoirTemplate } from "./memoir-template";
import { NOVEL_VARIANTS } from "./novel-variants";

export const EXAMPLE_BOOKS = [dinner, freelance, lighthouse, kite];

/** The book a topic of your own starts from, one per genre (a novel's is the literary one; see NOVELS). */
export const TEMPLATES: Record<GenreId, SourceBook> = {
  guide: guideTemplate,
  reference: referenceTemplate,
  novel: storyTemplate,
  children: childrenTemplate,
  memoir: memoirTemplate,
};

/** A novel in one sub-genre: its own opening chapter, titles and kicker; the middle chapters are shared. */
function novel(sub: Exclude<NovelSubgenre, "literary">): SourceBook {
  const v = NOVEL_VARIANTS[sub];
  return {
    ...storyTemplate,
    id: `${storyTemplate.id}-${sub}`,
    subgenre: sub,
    kicker: v.kicker,
    defaultMood: v.defaultMood,
    titleOptions: v.titleOptions,
    chapters: storyTemplate.chapters.map((c) => (c.id === v.opening.id ? v.opening : c)),
  };
}

/** The novel template per sub-genre; literary is the story template as written. */
export const NOVELS: Record<NovelSubgenre, SourceBook> = {
  literary: storyTemplate,
  fantasy: novel("fantasy"),
  scifi: novel("scifi"),
  mystery: novel("mystery"),
  romance: novel("romance"),
};
