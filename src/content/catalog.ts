import type { IconName } from "@/design/icons";
import type { GenreId, MoodId, NovelSubgenre, ReaderAge } from "@/lib/book";

export interface Mood {
  id: MoodId;
  label: string;
  image: string;
  /** Cover palette for the abstract layouts. */
  palette: { bg: string; paper: string; ink: string; a: string; b: string; c: string };
}

export const MOODS: Record<MoodId, Mood> = {
  warm: {
    id: "warm",
    label: "Warm & homely",
    image: "/images/mood-warm.jpg",
    palette: { bg: "#3b2418", paper: "#f6ecdf", ink: "#2a1a12", a: "#d9692f", b: "#eaa53c", c: "#c4553b" },
  },
  fresh: {
    id: "fresh",
    label: "Fresh & bright",
    image: "/images/mood-fresh.jpg",
    palette: { bg: "#1d4a37", paper: "#eef6ec", ink: "#163527", a: "#52b07c", b: "#f2c94c", c: "#2e8b5a" },
  },
  bold: {
    id: "bold",
    label: "Bold & punchy",
    image: "/images/mood-bold.jpg",
    palette: { bg: "#141413", paper: "#fff4ec", ink: "#141413", a: "#ff3b1f", b: "#ffd23f", c: "#e5341c" },
  },
  calm: {
    id: "calm",
    label: "Calm & minimal",
    image: "/images/mood-calm.jpg",
    // c darkened from #5f7f7a: paper text on the "Big type" cover now passes 4.5:1, kicker included (axe, 2026-12-01)
    palette: { bg: "#e8e5de", paper: "#f6f4ef", ink: "#2c3133", a: "#8aa29e", b: "#cdb99a", c: "#3f5a56" },
  },
  playful: {
    id: "playful",
    label: "Playful",
    image: "/images/mood-playful.jpg",
    palette: { bg: "#27378a", paper: "#fdf6e3", ink: "#1c255e", a: "#ff8fab", b: "#ffd166", c: "#4cc9f0" },
  },
  dark: {
    id: "dark",
    label: "Dark & moody",
    image: "/images/mood-dark.jpg",
    palette: { bg: "#0f1b2d", paper: "#e9eef4", ink: "#0f1b2d", a: "#e9b44c", b: "#5b7aa6", c: "#c9d6e6" },
  },
};

/** The moods offered for each genre: a children's book is never "dark", a reference never "playful". */
export const MOODS_BY_GENRE: Record<GenreId, MoodId[]> = {
  guide: ["warm", "fresh", "bold", "calm"],
  reference: ["calm", "fresh", "bold"],
  novel: ["warm", "playful", "dark", "calm"],
  children: ["playful", "warm", "calm"],
  memoir: ["warm", "calm", "dark"],
};

export interface Genre {
  id: GenreId;
  label: string;
  /** One line under the name on the Idea step. */
  hint: string;
  icon: IconName;
}

/** The five kinds of book, in the order the Idea step offers them. */
export const GENRES: Genre[] = [
  { id: "guide", label: "Practical guide", hint: "How-to, step by step", icon: "lamp-on" },
  { id: "reference", label: "Reference", hint: "Terms and entries by topic", icon: "document-text" },
  { id: "novel", label: "Novel", hint: "A plot and characters", icon: "book" },
  { id: "children", label: "Children's story", hint: "Short chapters to read aloud", icon: "star" },
  { id: "memoir", label: "Memoir", hint: "Your life or your family's", icon: "home" },
];

export const GENRE_BY_ID = Object.fromEntries(GENRES.map((g) => [g.id, g])) as Record<GenreId, Genre>;

export const NOVEL_SUBGENRES: { value: NovelSubgenre; label: string; hint: string }[] = [
  { value: "literary", label: "Literary", hint: "Quiet, everyday realism" },
  { value: "fantasy", label: "Fantasy", hint: "Maps, doors and old magic" },
  { value: "scifi", label: "Science fiction", hint: "A near-future city" },
  { value: "mystery", label: "Mystery", hint: "A missing letter, a locked room" },
  { value: "romance", label: "Romance", hint: "A chance meeting" },
];

/** "Fantasy novel", "Children's story": how the book is named in summaries. */
export function genreLabel(genre: GenreId, subgenre: NovelSubgenre) {
  if (genre !== "novel" || subgenre === "literary") return GENRE_BY_ID[genre].label;
  return `${NOVEL_SUBGENRES.find((s) => s.value === subgenre)?.label ?? ""} novel`;
}

export interface ExampleChip {
  label: string;
  idea: string;
  icon: IconName;
}

/** Each chip leads to a fully written example book; any other idea uses a template. */
export const EXAMPLE_CHIPS: ExampleChip[] = [
  {
    label: "Quick family dinners",
    idea: "Healthy weeknight dinners for busy families — quick, cheap and kid-approved",
    icon: "cake",
  },
  {
    label: "Money basics for freelancers",
    idea: "Money basics for freelancers — taxes, savings and getting paid on time",
    icon: "wallet-money",
  },
  {
    label: "A novel set in a lighthouse",
    idea: "A novel set in a lighthouse — a keeper, a storm and a letter that arrives forty years late",
    icon: "moon",
  },
  { label: "A bedtime story for my kid", idea: "A bedtime story for my kid — a small girl, a kite and the moon", icon: "star" },
];

export const AUDIENCE_CHIPS = ["Complete beginners", "Busy parents", "Students on a budget", "People over 60"];
export const OUTCOME_CHIPS = ["get started this week", "avoid the common mistakes", "do it on a small budget"];
export const COVERS_CHIPS = ["key terms and definitions", "tools and materials", "common problems and fixes"];
export const HERO_CHIPS = ["A retired sailor", "A shy ten-year-old", "A baker who can't sleep"];
export const CHILD_HERO_CHIPS = ["A little fox", "A girl who collects pebbles", "A brave small tugboat"];
export const MEMOIR_HERO_CHIPS = ["my grandmother", "my parents", "my own childhood"];
export const SETTING_CHIPS = ["a small town in the 1960s", "a city flat in the 1980s", "a farm after the war"];

/** Children's books: the reader's age sets how long each chapter is. */
export const READER_AGES: { id: ReaderAge; label: string; hint: string; icon: IconName }[] = [
  { id: "toddlers", label: "2–4 years", hint: "Read together, very short", icon: "moon" },
  { id: "young", label: "5–7 years", hint: "Read aloud", icon: "star" },
  { id: "older", label: "8–10 years", hint: "First chapter books", icon: "book" },
];

/** Cover illustrations: which text colour reads on top of each picture. */
export const ART_TONE: Record<string, "light" | "dark"> = {
  "/images/art-dinner-1.jpg": "dark",
  "/images/art-dinner-2.jpg": "dark",
  "/images/art-dinner-3.jpg": "dark",
  "/images/art-dinner-4.jpg": "dark",
  "/images/art-dinner-5.jpg": "dark",
  "/images/art-dinner-6.jpg": "dark",
  "/images/art-freelance-1.jpg": "dark",
  "/images/art-freelance-2.jpg": "dark",
  "/images/art-freelance-3.jpg": "dark",
  "/images/art-lighthouse-1.jpg": "light",
  "/images/art-lighthouse-2.jpg": "light",
  "/images/art-lighthouse-3.jpg": "light",
  "/images/art-kite-1.jpg": "light",
  "/images/art-kite-2.jpg": "light",
  "/images/art-kite-3.jpg": "light",
  "/images/art-warm-1.jpg": "dark",
  "/images/art-warm-2.jpg": "dark",
  "/images/art-warm-3.jpg": "dark",
  "/images/art-fresh-1.jpg": "dark",
  "/images/art-fresh-2.jpg": "dark",
  "/images/art-fresh-3.jpg": "dark",
  "/images/art-bold-1.jpg": "dark",
  "/images/art-bold-2.jpg": "light",
  "/images/art-bold-3.jpg": "dark",
  "/images/art-calm-1.jpg": "dark",
  "/images/art-calm-2.jpg": "dark",
  "/images/art-calm-3.jpg": "dark",
  "/images/art-playful-1.jpg": "light",
  "/images/art-playful-2.jpg": "dark",
  "/images/art-playful-3.jpg": "dark",
  "/images/art-dark-1.jpg": "light",
  "/images/art-dark-2.jpg": "light",
  "/images/art-dark-3.jpg": "light",
};

/** Every illustrated cover drawn for an example book; the first is the book's own. */
export const COVER_ARTS: Record<string, string[]> = {
  dinner: [
    "/images/art-dinner-1.jpg",
    "/images/art-dinner-2.jpg",
    "/images/art-dinner-3.jpg",
    "/images/art-dinner-4.jpg",
    "/images/art-dinner-5.jpg",
    "/images/art-dinner-6.jpg",
  ],
  freelance: ["/images/art-freelance-1.jpg", "/images/art-freelance-2.jpg", "/images/art-freelance-3.jpg"],
  lighthouse: ["/images/art-lighthouse-1.jpg", "/images/art-lighthouse-2.jpg", "/images/art-lighthouse-3.jpg"],
  kite: ["/images/art-kite-1.jpg", "/images/art-kite-2.jpg", "/images/art-kite-3.jpg"],
};

/** Drawn covers for a topic of your own: three per mood, with no subject in them, so they suit any book. */
export const MOOD_ARTS: Record<MoodId, string[]> = {
  warm: ["/images/art-warm-1.jpg", "/images/art-warm-2.jpg", "/images/art-warm-3.jpg"],
  fresh: ["/images/art-fresh-1.jpg", "/images/art-fresh-2.jpg", "/images/art-fresh-3.jpg"],
  bold: ["/images/art-bold-1.jpg", "/images/art-bold-2.jpg", "/images/art-bold-3.jpg"],
  calm: ["/images/art-calm-1.jpg", "/images/art-calm-2.jpg", "/images/art-calm-3.jpg"],
  playful: ["/images/art-playful-1.jpg", "/images/art-playful-2.jpg", "/images/art-playful-3.jpg"],
  dark: ["/images/art-dark-1.jpg", "/images/art-dark-2.jpg", "/images/art-dark-3.jpg"],
};

export const SAMPLE_COVERS = [
  { title: "Dinner in Twenty", src: "/images/art-dinner-1.jpg" },
  { title: "The Last Lighthouse", src: "/images/art-lighthouse-1.jpg" },
  { title: "Pip and the Moon Kite", src: "/images/art-kite-1.jpg" },
];

/** The picture "Add an illustration" puts into a chapter of an example book; other books use their mood's picture. */
export const EDIT_ILLUSTRATIONS: Record<string, string> = {
  dinner: "/images/mood-warm.jpg",
  freelance: "/images/mood-fresh.jpg",
  lighthouse: "/images/mood-dark.jpg",
  kite: "/images/mood-playful.jpg",
};

/** Shown wherever the person reviews or hands on the AI's text: the chapter editor and the finished book. */
export const AI_NOTE = "AI can make mistakes — check facts before you share.";

/** A short name for every drawn cover, so the cover choices read as pictures, not "Picture 1/2/3". */
export const ART_TITLES: Record<string, string> = {
  "/images/art-dinner-1.jpg": "Family table",
  "/images/art-dinner-2.jpg": "Kitchen at dusk",
  "/images/art-dinner-3.jpg": "Fresh ingredients",
  "/images/art-dinner-4.jpg": "Dinner together",
  "/images/art-dinner-5.jpg": "Straight from the oven",
  "/images/art-dinner-6.jpg": "Market bike",
  "/images/art-freelance-1.jpg": "Home office",
  "/images/art-freelance-2.jpg": "Morning ride",
  "/images/art-freelance-3.jpg": "Steady growth",
  "/images/art-lighthouse-1.jpg": "Winter storm",
  "/images/art-lighthouse-2.jpg": "The keeper's window",
  "/images/art-lighthouse-3.jpg": "Rowing at dusk",
  "/images/art-kite-1.jpg": "Kite at twilight",
  "/images/art-kite-2.jpg": "Over the village",
  "/images/art-kite-3.jpg": "Asleep on the moon",
  "/images/art-warm-1.jpg": "Kitchen table",
  "/images/art-warm-2.jpg": "Armchair by the window",
  "/images/art-warm-3.jpg": "Cottage path",
  "/images/art-fresh-1.jpg": "Seedlings",
  "/images/art-fresh-2.jpg": "Meadow path",
  "/images/art-fresh-3.jpg": "Fern and notebook",
  "/images/art-bold-1.jpg": "Summit flag",
  "/images/art-bold-2.jpg": "Paper rocket",
  "/images/art-bold-3.jpg": "Rising steps",
  "/images/art-calm-1.jpg": "Lake at dawn",
  "/images/art-calm-2.jpg": "Vase and branch",
  "/images/art-calm-3.jpg": "Lone tree",
  "/images/art-playful-1.jpg": "Kites and balloons",
  "/images/art-playful-2.jpg": "Treehouse",
  "/images/art-playful-3.jpg": "Paper boat",
  "/images/art-dark-1.jpg": "Lantern in the forest",
  "/images/art-dark-2.jpg": "House on the hill",
  "/images/art-dark-3.jpg": "Rainy alley",
};
