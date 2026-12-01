import type { CoverLayout } from "@/components/book/cover";
import type { IconName } from "@/components/ui/icon-paths";
import { EXAMPLE_BOOKS } from "@/content/books";
import { MOODS_BY_KIND } from "@/content/catalog";
import type { BookKind, MoodId } from "@/lib/types";

export interface HomeCover {
  key: string;
  bookId: string;
  kind: BookKind;
  title: string;
  kicker: string;
  mood: MoodId;
  layout: CoverLayout;
  art?: string;
  seed: number;
}

const LAYOUT_CYCLE: CoverLayout[] = ["art", "bands", "orbit", "type"];

/**
 * Every cover Bindery would really draw for the example books: each suggested title,
 * in the app's own layouts and moods. Built on the server so book text never ships to the client.
 */
export function homeCovers(): HomeCover[] {
  return EXAMPLE_BOOKS.flatMap((book) => {
    const moods = MOODS_BY_KIND[book.kind];
    return book.titleOptions.map((t, j) => {
      const layout = LAYOUT_CYCLE[j % LAYOUT_CYCLE.length];
      return {
        key: `${book.id}-${j}`,
        bookId: book.id,
        kind: book.kind,
        title: t.title,
        kicker: book.kicker,
        mood: j === 0 || layout === "art" ? book.defaultMood : moods[j % moods.length],
        layout,
        art: layout === "art" ? book.coverArt : undefined,
        seed: j,
      };
    });
  });
}

/** Interleave books so neighbours never share a picture. */
function mix(covers: HomeCover[]) {
  const byBook = EXAMPLE_BOOKS.map((b) => covers.filter((c) => c.bookId === b.id));
  const out: HomeCover[] = [];
  for (let i = 0; out.length < covers.length; i++) byBook.forEach((list) => list[i] && out.push(list[i]));
  return out;
}

export function wallColumns(): HomeCover[][] {
  const all = mix(homeCovers());
  return [all.slice(0, 4), all.slice(4, 8), all.slice(8, 12), all.slice(12, 16)];
}

export function stripLanes(): HomeCover[][] {
  const all = mix(homeCovers());
  return [all.slice(16, 24), all.slice(24, 28).concat(all.slice(0, 4))];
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
    text: "“Shorter”, “warmer”, “add an example”. Every chapter and the cover change when you say so in plain words.",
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
