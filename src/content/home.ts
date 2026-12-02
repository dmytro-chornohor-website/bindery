import type { IconName } from "@/design/icons";
import { EXAMPLE_BOOKS } from "@/content/books";
import { COVER_ARTS } from "@/content/catalog";
import type { CoverLayout, GenreId, MoodId } from "@/lib/book";
import { cycle, must } from "@/lib/invariant";

export interface HomeCover {
  key: string;
  bookId: string;
  genre: GenreId;
  title: string;
  kicker: string;
  mood: MoodId;
  layout: CoverLayout;
  art?: string;
  seed: number;
}

/**
 * Covers for the example books: each title Bindery suggests, on one of the illustrations drawn for that book.
 * Built on the server so book text never ships to the client.
 */
export function homeCovers(): HomeCover[] {
  return EXAMPLE_BOOKS.flatMap((book) => {
    const arts = must(COVER_ARTS[book.id], `example book "${book.id}" has no cover art`);
    return book.titleOptions.map((t, j) => ({
      key: `${book.id}-${j}`,
      bookId: book.id,
      genre: book.genre,
      title: t.title,
      kicker: book.kicker,
      mood: book.defaultMood,
      layout: "art" as const,
      art: cycle(arts, j),
      seed: j,
    }));
  });
}

/** Interleave books so neighbours never share a picture. */
function mix(covers: HomeCover[]) {
  const byBook = EXAMPLE_BOOKS.map((b) => covers.filter((c) => c.bookId === b.id));
  const out: HomeCover[] = [];
  for (let i = 0; out.length < covers.length; i++) {
    for (const list of byBook) {
      const cover = list[i];
      if (cover) out.push(cover);
    }
  }
  return out;
}

/** Twelve covers, each on a different illustration. */
export function wallColumns(): HomeCover[][] {
  const all = mix(homeCovers());
  return [all.slice(0, 3), all.slice(3, 6), all.slice(6, 9), all.slice(9, 12)];
}

/** One row of large covers: new titles on all twelve illustrations. */
export function stripCovers(): HomeCover[] {
  return mix(homeCovers()).slice(12, 24);
}

export const FEATURES: { icon: IconName; title: string; text: string; tone: "sky" | "lilac" | "accent" }[] = [
  {
    icon: "microphone-2",
    title: "Talk it through. No typing needed.",
    text: "Answer five friendly questions by voice or keyboard. Your own stories go into the book in your own words.",
    tone: "sky",
  },
  {
    icon: "magicpen",
    title: "Change anything by asking.",
    text: "Ask for “shorter”, “simpler” or “another example”, or a brighter cover, in plain words. You always see before and after.",
    tone: "lilac",
  },
  {
    icon: "send-2",
    title: "Ready to share the same day.",
    text: "Download a PDF or send a link that opens on any phone. No app and no account for you or your readers.",
    tone: "accent",
  },
];

/** The "simpler" edit, exactly as the dinner example produces it (chapter 1, simplerOpening). */
export const SHOWCASE = {
  chapter: "Why twenty minutes is enough",
  before:
    "Ask a tired parent why dinner takes so long and they will rarely blame the cooking. Pasta boils in ten minutes. Eggs scramble in three.",
  request: "Make the opening simpler",
  after: "Dinner rarely takes long because of the cooking. Pasta takes ten minutes. Eggs take three.",
};

export interface Person {
  id: string;
  who: string;
  book: string;
  portrait: string;
  plate: "lilac" | "peach" | "butter" | "mint";
  tilt: number;
  example: string;
}

export const PEOPLE: Person[] = [
  {
    id: "parent",
    who: "Parents",
    book: "A bedtime story starring their kid",
    portrait: "/images/person-parent.jpg",
    plate: "lilac",
    tilt: -8,
    example: "kite",
  },
  {
    id: "freelancer",
    who: "Freelancers",
    book: "A guide from what they know",
    portrait: "/images/person-freelancer.jpg",
    plate: "peach",
    tilt: 6,
    example: "freelance",
  },
  {
    id: "novelist",
    who: "Storytellers",
    book: "The novel they keep putting off",
    portrait: "/images/person-novelist.jpg",
    plate: "butter",
    tilt: -5,
    example: "lighthouse",
  },
  {
    id: "grandma",
    who: "Family cooks",
    book: "Dinners the whole family eats",
    portrait: "/images/person-grandma.jpg",
    plate: "mint",
    tilt: 8,
    example: "dinner",
  },
];
