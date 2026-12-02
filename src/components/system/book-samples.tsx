"use client";

import { useState } from "react";
import { ChapterView } from "@/components/book/chapter-view";
import { Cover, LAYOUT_NAMES } from "@/components/book/cover";
import { StyleToggle } from "@/components/studio/style-picker";
import { dinner } from "@/content/books/dinner";
import { MOOD_ARTS, MOODS } from "@/content/catalog";
import type { Block, BookStyle, CoverLayout, MoodId } from "@/lib/book";
import { cycle, must } from "@/lib/invariant";
import { Group, Section } from "./section";

const COVERS: { layout: CoverLayout; mood: MoodId; art?: string }[] = [
  { layout: "art", mood: "warm", art: dinner.coverArt },
  { layout: "orbit", mood: "warm" },
  { layout: "bands", mood: "warm" },
  { layout: "type", mood: "warm" },
  { layout: "orbit", mood: "fresh" },
  { layout: "bands", mood: "dark" },
  { layout: "art", mood: "playful", art: MOOD_ARTS.playful[0] },
];

// One of every block type, taken from the "Dinner in Twenty" example so the sample reads like a real book.
const blocks = dinner.chapters.flatMap((c) => c.blocks);
const first = <T extends Block["type"]>(type: T) => blocks.find((b) => b.type === type);
const SAMPLE: Block[] = [
  first("p"),
  first("h"),
  first("list"),
  first("tip"),
  first("quote"),
  { type: "author", text: "Every Sunday my grandma made a huge pot of lentil soup." },
  first("image"),
].filter((b): b is Block => !!b);
const chapter = must(dinner.chapters[0], "the Dinner example has chapters");
const TITLES = dinner.titleOptions;

export function BookSection() {
  const [style, setStyle] = useState<BookStyle>("rich");
  return (
    <Section
      id="book"
      kicker="Components"
      title="The book"
      lead="Covers are drawn with real type over art or shapes, in container units, so one component serves a 64 px thumbnail and a full page. Chapters render the same blocks in three styles."
    >
      <Group title="Cover" hint="Each layout, a few moods, and drawn covers (layout art)">
        {/*
          Covers are pictures (role="img", with the title and author as their text alternative), so like the home
          page's cover wall they skip axe's text-contrast check. Mood palettes are content: Big type on Warm is 3.8:1.
        */}
        <ul data-decorative className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 xl:grid-cols-7">
          {COVERS.map((c, i) => (
            <li key={i} className="flex flex-col gap-2">
              <Cover
                title={cycle(TITLES, i).title}
                subtitle={cycle(TITLES, i).subtitle}
                kicker={dinner.kicker}
                author="Maya Ortiz"
                mood={c.mood}
                layout={c.layout}
                art={c.art}
                seed={i}
                sizes="12rem"
                className="shadow-cover"
              />
              <p className="flex flex-col text-caption text-ink-3">
                <span className="font-semibold text-ink-2">{LAYOUT_NAMES[c.layout].name}</span>
                {MOODS[c.mood].label}
              </p>
            </li>
          ))}
        </ul>
      </Group>

      <Group
        title="Chapter"
        hint="p, h, list, tip, quote, author and image blocks. Classic drops tips and quotes; Plain keeps text only"
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <StyleToggle value={style} onChange={setStyle} />
        </div>
        <div className="rounded-lg border border-line-subtle px-4 py-8 sm:px-8">
          <ChapterView
            number={1}
            title={chapter.title}
            summary={chapter.summary}
            icon={chapter.icon}
            image={chapter.image}
            blocks={SAMPLE}
            style={style}
          />
        </div>
      </Group>
    </Section>
  );
}
