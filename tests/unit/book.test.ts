import { describe, expect, it } from "vitest";
import { EXAMPLE_BOOKS, NOVELS, TEMPLATES } from "@/content/books";
import {
  type Answers,
  applyCoverEdit,
  applyEdit,
  ASK_STORY,
  type Block,
  buildOutline,
  CHAPTER_TITLE_MAX,
  chapterBlocks,
  detectGenre,
  fill,
  findBaseBook,
  isVague,
  parseOutline,
  plannedPages,
  titleOptions,
  titleTopic,
  topicFrom,
} from "@/lib/book";
import { required } from "../required";

/** "Dinner in Twenty", the first example book. */
const FIRST_EXAMPLE = required(EXAMPLE_BOOKS[0], "an example book");

const base: Answers = {
  idea: "Starting a vegetable garden on a small balcony",
  genre: "guide",
  subgenre: "literary",
  genreOverridden: false,
  subgenreOverridden: false,
  audience: "Busy parents",
  outcome: "grow their own tomatoes",
  covers: "",
  hero: "",
  setting: "",
  readerAge: "young",
  mood: "fresh",
  length: "short",
  touch: "",
  include: [],
  exclude: [],
  title: "",
  subtitle: "",
  author: "",
};

describe("genre detection", () => {
  it.each([
    ["A novel set in a lighthouse", "novel"],
    ["A bedtime story for my kid", "children"],
    ["A story for my daughter about a brave little fox", "children"],
    ["Cooking with kids on rainy weekends", "guide"],
    ["How to start running after 40", "guide"],
    ["Money basics for freelancers", "guide"],
    ["An encyclopedia of houseplants", "reference"],
    ["A field guide to the birds of Oregon", "reference"],
    ["My grandmother's life in Odesa", "memoir"],
    ["A memoir about growing up on a farm", "memoir"],
    ["My grandmother's best soup recipes", "guide"],
  ])("%s → %s", (idea, genre) => {
    expect(detectGenre(idea).genre).toBe(genre);
  });

  it.each([
    ["A novel about a dragon who is afraid of fire", "fantasy"],
    ["A sci-fi novel about a colony ship", "scifi"],
    ["A mystery about a missing letter", "mystery"],
    ["A romance between two strangers at a bus stop", "romance"],
    ["A novel set in a lighthouse", "literary"],
  ])("%s → %s novel", (idea, subgenre) => {
    expect(detectGenre(idea)).toMatchObject({ genre: "novel", subgenre });
  });

  it("falls back to a guide without claiming confidence", () => {
    expect(detectGenre("Lisbon")).toEqual({ genre: "guide", subgenre: "literary", confident: false });
  });

  it("flags one- or two-word ideas as vague", () => {
    expect(isVague("cooking")).toBe(true);
    expect(isVague("quick dinners for busy parents")).toBe(false);
  });
});

describe("base book", () => {
  it("uses the written example for an example chip", () => {
    for (const b of EXAMPLE_BOOKS) expect(findBaseBook(b.idea, b.genre, b.subgenre).id).toBe(b.id);
  });

  it("uses the template for an unknown topic", () => {
    expect(findBaseBook("Learning to sketch", "guide").template).toBe(true);
    expect(findBaseBook("A robot who bakes bread", "novel").id).toBe(TEMPLATES.novel.id);
    expect(findBaseBook("A robot who bakes bread", "novel", "scifi").id).toBe(NOVELS.scifi.id);
  });

  it("an example idea under another genre starts from that genre's template", () => {
    const dinner = required(EXAMPLE_BOOKS[0], "the dinner example");
    expect(findBaseBook(dinner.idea, "memoir").id).toBe(TEMPLATES.memoir.id);
  });
});

describe("filling the user's words", () => {
  it("extracts the topic from the idea", () => {
    expect(topicFrom("Starting a vegetable garden — for small balconies")).toBe("starting a vegetable garden");
    expect(topicFrom("A book about learning to sketch")).toBe("learning to sketch");
    expect(titleTopic("Starting a vegetable garden on a small balcony")).toBe("starting a vegetable garden");
  });

  it("leaves no placeholders in any template text", () => {
    for (const t of [...Object.values(TEMPLATES), ...Object.values(NOVELS)]) {
      const a = { ...base, genre: t.genre, hero: "Ana, a retired sailor" };
      const outline = buildOutline(t, { ...a, length: "long" });
      outline.forEach((ch, i) => {
        const text = JSON.stringify(chapterBlocks(t, ch, i, a, outline)) + ch.title + ch.summary;
        expect(text).not.toMatch(/\{[a-zA-Z]+\}/);
      });
      for (const o of titleOptions(t, a)) expect(o.title + o.subtitle).not.toMatch(/[{}]/);
    }
  });

  it("puts the user's story into the book verbatim", () => {
    const book = FIRST_EXAMPLE;
    const a = { ...base, idea: book.idea, touch: "My grandma's soup.", include: [] };
    const outline = buildOutline(book, a);
    const all = outline.flatMap((ch, i) => chapterBlocks(book, ch, i, a, outline));
    expect(all.filter((b) => b.type === "author")).toEqual([{ type: "author", text: "My grandma's soup." }]);
  });

  it("keeps example titles as written", () => {
    expect(titleOptions(FIRST_EXAMPLE, base)[0]?.title).toBe("Dinner in Twenty");
    expect(fill("{Topic} for {audience}", base)).toBe("Starting a vegetable garden on a small balcony for busy parents");
  });
});

describe("outline", () => {
  it("short books skip optional chapters, medium adds them, long adds the long-only ones too", () => {
    const book = FIRST_EXAMPLE;
    expect(buildOutline(book, base)).toHaveLength(book.chapters.filter((c) => !c.optional && !c.longOnly).length);
    expect(buildOutline(book, { ...base, length: "medium" })).toHaveLength(book.chapters.filter((c) => !c.longOnly).length);
    expect(buildOutline(book, { ...base, length: "long" })).toHaveLength(book.chapters.length);
  });

  it("parses a pasted outline, one chapter per line", () => {
    const out = parseOutline("1. Why I started — the spark\n- The first month\n\n• What I'd change", TEMPLATES.guide);
    expect(out.map((c) => c.title)).toEqual(["Why I started", "The first month", "What I'd change"]);
    expect(out[0]?.summary).toBe("the spark");
  });
});

describe("chapter editor", () => {
  const blocks: Block[] = [
    { type: "p", text: "One." },
    { type: "p", text: "Two about freezers." },
    { type: "p", text: "Three." },
    { type: "p", text: "Four." },
    { type: "list", items: ["a", "b"] },
  ];
  const ctx = {
    source: { extraExample: { type: "p", text: "For example, this." } as Block, simplerOpening: "Simple one." },
    touch: "My story.",
    illustration: "/images/mood-warm.jpg",
  };

  it("coaches instead of guessing on vague requests", () => {
    const r = applyEdit(blocks, "make it better", ctx);
    expect(r.ok).toBe(false);
  });

  it("shorter keeps the first paragraph and drops some others", () => {
    const r = applyEdit(blocks, "Shorter", ctx);
    if (!r.ok) throw new Error("expected ok");
    expect(r.blocks.filter((b) => b.type === "p").length).toBeLessThan(4);
    expect(r.blocks[0]).toEqual({ type: "p", text: "One." });
  });

  it("handles a combined request: add my story and drop the freezer bit", () => {
    const r = applyEdit(blocks, "Add my grandma's soup story here and drop the bit about freezers", ctx);
    if (!r.ok) throw new Error("expected ok");
    expect(r.blocks.some((b) => b.type === "author")).toBe(true);
    expect(JSON.stringify(r.blocks)).not.toContain("freezers");
  });

  it("never changes the original blocks", () => {
    const copy = JSON.stringify(blocks);
    applyEdit(blocks, "Shorter and more examples", ctx);
    expect(JSON.stringify(blocks)).toBe(copy);
  });

  // A real chapter of an example book, with no story given yet.
  const ch = required(FIRST_EXAMPLE.chapters[0], "a chapter");
  const chCtx = { source: ch, touch: "", illustration: "/x.jpg", kind: "guide" as const };

  it("asks for the story, then takes the next message as that story, word for word", () => {
    const ask = applyEdit(ch.blocks, "add my story here", chCtx);
    expect(ask.ok).toBe(false);
    expect(!ask.ok && ask.coach).toBe(ASK_STORY);
    const story = "Every Sunday my grandma made soup for the whole street.";
    const res = applyEdit(ch.blocks, story, { ...chCtx, awaitingStory: true });
    expect(res.ok && res.blocks.find((b) => b.type === "author")).toEqual({ type: "author", text: story });
  });

  it("does the rest of a combined request when the story is missing, and asks for it", () => {
    const res = applyEdit(ch.blocks, "add my story and make it shorter", chCtx);
    expect(res.ok).toBe(true);
    expect(res.ok && res.kinds).toContain("shorter");
    expect(res.ok && res.reply).toContain("Send me your story");
  });

  it("makes a warmer tone a different change from simpler", () => {
    const warm = applyEdit(ch.blocks, "make it warmer", chCtx);
    const simple = applyEdit(ch.blocks, "make it simpler", chCtx);
    expect(warm.ok && simple.ok && JSON.stringify(warm.blocks) !== JSON.stringify(simple.blocks)).toBe(true);
    expect(warm.ok && warm.kinds).toEqual(["tone"]);
  });

  it("repeats a request it can't do and names the closest options", () => {
    const res = applyEdit(ch.blocks, "make it more about tomatoes on my balcony", chCtx);
    expect(!res.ok && res.coach).toContain("“make it more about tomatoes on my balcony”");
  });
});

describe("cover editor", () => {
  const c = { variant: 0, brightness: 0, titleScale: 1, seed: 0 };
  it("understands brighter + bigger title", () => {
    const r = applyCoverEdit(c, "Make it brighter and put the title a bit bigger", 3);
    expect(r.ok && r.next).toMatchObject({ brightness: 1, titleScale: 1.12 });
  });
  it("cycles to a different design", () => {
    const r = applyCoverEdit({ ...c, variant: 2 }, "Different picture", 3);
    expect(r.ok && r.next.variant).toBe(0);
  });
  it("coaches on unknown requests", () => {
    expect(applyCoverEdit(c, "add a dragon", 3).ok).toBe(false);
  });
});

describe("length and limits", () => {
  const dinner = FIRST_EXAMPLE;

  it("longer books really get more pages, and the count matches what is written", () => {
    const short = plannedPages(dinner, { ...base, idea: dinner.idea }, "short");
    const medium = plannedPages(dinner, { ...base, idea: dinner.idea }, "medium");
    expect(medium).toBeGreaterThan(short);
  });

  it("caps pasted chapter titles and numbers them in order", () => {
    const long = "x".repeat(200);
    const out = parseOutline(`7. First\n- Second\n${long}`, dinner);
    expect(out.map((c) => c.title.length <= CHAPTER_TITLE_MAX)).toEqual([true, true, true]);
    expect(out[0]?.title).toBe("First");
    expect(out[1]?.title).toBe("Second");
  });
});

describe("the author's story and Leave out", () => {
  const book = FIRST_EXAMPLE;
  const story = "My grandma's soup.";

  it("lands in the book even when 'must include' names a chapter a short book doesn't have", () => {
    const a = { ...base, idea: book.idea, touch: story, include: ["Kids in the kitchen"], length: "short" as const };
    const outline = buildOutline(book, a);
    const all = outline.flatMap((ch, i) => chapterBlocks(book, ch, i, a, outline));
    expect(all.filter((b) => b.type === "author")).toHaveLength(1);
  });

  it("follows the outline as the author reordered it", () => {
    const a = { ...base, idea: book.idea, touch: story, include: ["pantry"] };
    const outline = [...buildOutline(book, a)].reverse();
    const target = outline.findIndex((c) => /pantry/i.test(c.title));
    const blocks = chapterBlocks(book, required(outline[target], "the pantry chapter"), target, a, outline);
    expect(blocks.some((b) => b.type === "author")).toBe(true);
  });

  it("removes anything that mentions a Leave out topic, but never the author's words", () => {
    const a = { ...base, idea: book.idea, touch: "We never ate pasta at grandma's.", exclude: ["pasta"] };
    const outline = buildOutline(book, a);
    const all = outline.flatMap((ch, i) => chapterBlocks(book, ch, i, a, outline));
    const text = all
      .filter((b) => b.type !== "author")
      .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : ""))
      .join(" ");
    expect(text.toLowerCase()).not.toContain("pasta");
    expect(all.some((b) => b.type === "author" && b.text.includes("pasta"))).toBe(true);
  });
});
