import { describe, expect, it } from "vitest";
import { NOVELS, TEMPLATES } from "@/content/books";
import { COVER_ARTS, MOOD_ARTS, MOODS_BY_GENRE } from "@/content/catalog";
import {
  type Answers,
  buildOutline,
  chapterBlocks,
  coverOptions,
  getBook,
  type GenreId,
  kickerFor,
  kindOf,
  moodForIdea,
  type NovelSubgenre,
  titleOptions,
} from "@/lib/book";
import {
  EMPTY_ANSWERS,
  applyIdea,
  createDraft,
  kickerOf,
  pickExampleIdea,
  pickGenre,
  pickSubgenre,
  setIdea,
  type Draft,
} from "@/lib/draft";
import { looksLikeDraft, migrateDraft } from "@/lib/draft/persist";
import { required } from "../required";

const GENRES: GenreId[] = ["guide", "reference", "novel", "children", "memoir"];
const SUBGENRES: NovelSubgenre[] = ["literary", "fantasy", "scifi", "mystery", "romance"];
const IDEA = "A lantern that only lights for honest people";

/** A custom idea taken through the Idea step as one genre. */
function draftAs(genre: GenreId, subgenre?: NovelSubgenre): Draft {
  const d = createDraft();
  setIdea(d, IDEA);
  if (subgenre) pickSubgenre(d, subgenre);
  else pickGenre(d, genre);
  applyIdea(d);
  return d;
}

const answers = (patch: Partial<Answers> = {}): Answers => ({ ...EMPTY_ANSWERS, idea: IDEA, ...patch });
const firstText = (genre: GenreId, subgenre?: NovelSubgenre) => {
  const d = draftAs(genre, subgenre);
  const book = getBook(d.baseId);
  const outline = buildOutline(book, d.answers);
  return JSON.stringify(chapterBlocks(book, required(outline[0], "a first chapter"), 0, d.answers, outline));
};

describe("each genre writes a different book", () => {
  const drafts = GENRES.map((g) => draftAs(g));

  it("starts each genre from its own template", () => {
    expect(drafts.map((d) => d.baseId)).toEqual(GENRES.map((g) => TEMPLATES[g].id));
  });

  it("outlines share no chapter titles across genres", () => {
    const outlines = drafts.map((d) => buildOutline(getBook(d.baseId), d.answers).map((c) => c.title));
    const all = outlines.flat();
    expect(new Set(all).size).toBe(all.length);
  });

  it("first chapters, titles and kickers differ by genre", () => {
    expect(new Set(GENRES.map((g) => firstText(g))).size).toBe(GENRES.length);
    const titles = drafts.map((d) => titleOptions(getBook(d.baseId), d.answers)[0]?.title);
    expect(new Set(titles).size).toBe(GENRES.length);
    expect(drafts.map(kickerOf)).toEqual(["A practical guide", "A reference", "A novel", "A children's story", "A memoir"]);
  });

  it("the reference is made of definition entries; the memoir is told in the first person", () => {
    const ref = TEMPLATES.reference.chapters[0];
    expect(ref?.blocks.filter((b) => b.type === "h").length).toBeGreaterThanOrEqual(3);
    expect(firstText("memoir")).toMatch(/\bI\b/);
  });

  it("only novels, children's stories and memoirs count as narrative", () => {
    expect(GENRES.map(kindOf)).toEqual(["guide", "guide", "story", "story", "story"]);
  });
});

describe("novel sub-genres", () => {
  it("each has its own opening chapter, titles and kicker", () => {
    expect(new Set(SUBGENRES.map((s) => firstText("novel", s))).size).toBe(SUBGENRES.length);
    expect(new Set(SUBGENRES.map((s) => NOVELS[s].titleOptions[0]?.title)).size).toBe(SUBGENRES.length);
    expect(SUBGENRES.map((s) => kickerFor(NOVELS[s]))).toEqual([
      "A novel",
      "A fantasy novel",
      "A science fiction novel",
      "A mystery novel",
      "A romance novel",
    ]);
  });

  it("keeps chapter ids and the middle chapters, so an outline survives a change of sub-genre", () => {
    for (const s of SUBGENRES) {
      expect(NOVELS[s].chapters.map((c) => c.id)).toEqual(TEMPLATES.novel.chapters.map((c) => c.id));
      expect(NOVELS[s].chapters.slice(1)).toEqual(TEMPLATES.novel.chapters.slice(1));
    }
  });

  it("changing the sub-genre on the Details step swaps the book and its titles", () => {
    const d = draftAs("novel", "literary");
    d.step = "details";
    pickSubgenre(d, "fantasy");
    expect(d.baseId).toBe(NOVELS.fantasy.id);
    expect(d.answers).toMatchObject({ genre: "novel", subgenre: "fantasy", title: "" });
  });
});

describe("picking and detecting the genre on the Idea step", () => {
  it("the genre follows the idea until the person picks one, then never changes", () => {
    const d = createDraft();
    setIdea(d, "A memoir about growing up on a farm");
    expect(d.answers.genre).toBe("memoir");
    pickGenre(d, "reference");
    setIdea(d, "A bedtime story about a fox");
    expect(d.answers.genre).toBe("reference");
    applyIdea(d);
    expect(d.baseId).toBe(TEMPLATES.reference.id);
  });

  it("a genre can be picked before any idea is typed", () => {
    const d = createDraft();
    pickGenre(d, "children");
    setIdea(d, "How to fix a bicycle");
    expect(d.answers.genre).toBe("children");
  });

  it("an example chip sets its book's genre", () => {
    const d = createDraft();
    pickGenre(d, "memoir");
    for (const [id, genre] of [
      ["dinner", "guide"],
      ["freelance", "guide"],
      ["lighthouse", "novel"],
      ["kite", "children"],
    ] as const) {
      pickExampleIdea(d, getBook(id).idea);
      expect(d.answers.genre, id).toBe(genre);
      applyIdea(d);
      expect(d.baseId).toBe(id);
    }
    expect(d.answers.subgenre).toBe("literary");
  });
});

describe("genre-specific answers", () => {
  it("a children's story for two-to-four-year-olds has shorter chapters", () => {
    const book = TEMPLATES.children;
    const words = (a: Answers) => {
      const outline = buildOutline(book, a);
      return JSON.stringify(outline.map((c, i) => chapterBlocks(book, c, i, a, outline))).length;
    };
    const kids = answers({ genre: "children" });
    expect(words({ ...kids, readerAge: "toddlers" })).toBeLessThan(words({ ...kids, readerAge: "young" }));
    expect(words({ ...kids, readerAge: "older" })).toBeGreaterThan(words({ ...kids, readerAge: "young" }));
  });

  it("the memoir fills in whose story it is and when it begins", () => {
    const a = answers({ genre: "memoir", hero: "My grandmother", setting: "A fishing town in the 1960s" });
    const outline = buildOutline(TEMPLATES.memoir, a);
    const filled = JSON.stringify(chapterBlocks(TEMPLATES.memoir, required(outline[0], "chapter"), 0, a, outline));
    expect(filled).toContain("a book about my grandmother");
    expect(filled).toContain("It begins in a fishing town in the 1960s");
  });

  it("the reference says what it covers", () => {
    const a = answers({ genre: "reference", covers: "Tools and materials" });
    const outline = buildOutline(TEMPLATES.reference, a);
    const filled = JSON.stringify(chapterBlocks(TEMPLATES.reference, required(outline[0], "chapter"), 0, a, outline));
    expect(filled).toContain("it covers tools and materials");
  });
});

describe("moods and covers by genre", () => {
  it("offers the moods that suit each genre", () => {
    expect(MOODS_BY_GENRE).toEqual({
      guide: ["warm", "fresh", "bold", "calm"],
      reference: ["calm", "fresh", "bold"],
      novel: ["warm", "playful", "dark", "calm"],
      children: ["playful", "warm", "calm"],
      memoir: ["warm", "calm", "dark"],
    });
    // A children's book about a ghost is still not "dark".
    expect(moodForIdea("A friendly ghost who lives in a teapot", "children")).toBeNull();
    expect(moodForIdea("A friendly ghost who lives in a teapot", "novel")).toBe("dark");
  });

  it("a children's story opens with the kite pictures, a memoir with warm ones", () => {
    expect(coverOptions(TEMPLATES.children, 0, { mood: "calm", idea: IDEA }).map((o) => o.art)).toEqual(COVER_ARTS.kite);
    expect(coverOptions(TEMPLATES.memoir, 0, { mood: "calm", idea: IDEA }).map((o) => o.art)).toEqual(MOOD_ARTS.warm);
    // A recognisable subject still wins for a memoir.
    expect(coverOptions(TEMPLATES.memoir, 0, { idea: "My grandmother's kitchen and her soups" })[0]?.art).toContain("dinner");
  });

  it("“3 new covers” only brings moods the genre offers", () => {
    for (const g of GENRES)
      for (const seed of [1, 2, 3])
        for (const o of coverOptions(TEMPLATES[g], seed, { idea: IDEA }))
          expect(MOODS_BY_GENRE[g]).toContain(required(o.mood, "a mood"));
  });
});

describe("drafts saved before genres", () => {
  const old = (answers: Record<string, unknown>, baseId: string) => {
    const NEW = ["genre", "subgenre", "genreOverridden", "subgenreOverridden", "covers", "setting"];
    const rest = Object.fromEntries(Object.entries(EMPTY_ANSWERS).filter(([k]) => !NEW.includes(k)));
    return { ...createDraft(), baseId, answers: { ...rest, ...answers } };
  };

  it("derive the genre from the book they were built on, the sub-genre from the old free text", () => {
    const story = migrateDraft(
      old({ kind: "story", kindOverridden: true, genre: "Mystery", readerAge: "adults" }, "story-template"),
    );
    expect(looksLikeDraft(story)).toBe(true);
    expect(story).toMatchObject({
      baseId: NOVELS.mystery.id,
      answers: { genre: "novel", subgenre: "mystery", genreOverridden: true, readerAge: "young", covers: "", setting: "" },
    });
    expect((story as Draft).answers).not.toHaveProperty("kind");

    expect(migrateDraft(old({ kind: "story", genre: "Bedtime story", readerAge: "kids" }, "kite"))).toMatchObject({
      baseId: "kite",
      answers: { genre: "children", readerAge: "young" },
    });
    expect(migrateDraft(old({ kind: "guide", genre: "" }, "guide-template"))).toMatchObject({
      answers: { genre: "guide", subgenre: "literary", genreOverridden: false },
    });
  });

  it("leave a current draft, or anything that isn't a draft, as it is", () => {
    const d = createDraft();
    expect(migrateDraft(d)).toBe(d);
    expect(migrateDraft(null)).toBeNull();
  });
});

describe("novel sub-genre moods", () => {
  it("a fantasy about a dragon opens dark, not with a children's-book palette", () => {
    const d = createDraft();
    d.answers.idea = "A dragon who is afraid of fire";
    pickSubgenre(d, "fantasy");
    applyIdea(d);
    expect(d.answers.mood).toBe("dark");
  });
});
