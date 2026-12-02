import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/content/books";
import { ART_TITLES, ART_TONE, COVER_ARTS, MOOD_ARTS, MOODS_BY_KIND } from "@/content/catalog";
import { coverOptions, coverPick, getBook, themedArts } from "@/lib/book";
import { decodeBook, encodeBook } from "@/lib/share";
import { exampleShared } from "@/lib/export";
import { required } from "../required";

describe("cover options", () => {
  const custom = TEMPLATES.guide;

  it("a custom topic first shows the three pictures drawn for its mood", () => {
    const first = coverOptions(custom, 0, { mood: "warm" });
    expect(first.map((o) => o.art)).toEqual(MOOD_ARTS.warm);
    expect(first.every((o) => o.layout === "art" && o.mood === "warm")).toBe(true);
  });

  it("“3 new covers” on a custom topic shows pictures from three different moods", () => {
    const next = coverOptions(custom, 1, { mood: "warm" });
    expect(new Set(next.map((o) => o.mood)).size).toBe(3);
    expect(coverOptions(custom, 2, { mood: "warm" }).map((o) => o.art)).not.toEqual(next.map((o) => o.art));
  });

  it("a pick stays the same after its mood becomes the book's mood", () => {
    const picked = required(coverOptions(custom, 1, { mood: "warm" })[2], "a third cover");
    expect(coverPick(custom, { seed: 1, variant: 2 }, { mood: picked.mood })).toEqual(picked);
  });

  it("every mood a book kind offers has drawn covers, each with a title colour", () => {
    for (const moods of Object.values(MOODS_BY_KIND))
      for (const m of moods) for (const art of MOOD_ARTS[m]) expect(ART_TONE[art], art).toBeDefined();
  });

  it("drawn example covers keep the book's mood and move on to new art", () => {
    const dinner = getBook("dinner");
    expect(coverOptions(dinner, 0, { mood: "warm" }).every((o) => o.mood === undefined)).toBe(true);
    expect(coverOptions(dinner, 1).map((o) => o.art)).not.toEqual(coverOptions(dinner, 0).map((o) => o.art));
  });

  it("a share link can only point the cover at our own pictures", () => {
    const book = { ...exampleShared("dinner"), coverArt: "https://evil.example/x.jpg" };
    const back = required(decodeBook(encodeBook(book)), "the decoded book");
    expect(back.coverArt).toBeUndefined();
    expect(back.layout).not.toBe("art");
  });
});

describe("covers for a recognisable topic", () => {
  it("a baking guide opens with food art, not just pictures for its mood", () => {
    const first = coverOptions(TEMPLATES.guide, 0, { mood: "warm", idea: "Beginner sourdough baking at home" });
    expect(first.every((o) => o.art?.includes("art-dinner-"))).toBe(true);
    // "3 new covers" still brings pictures from other moods
    expect(coverOptions(TEMPLATES.guide, 1, { mood: "warm", idea: "sourdough" }).every((o) => o.mood)).toBe(true);
  });

  it("a topic with no recognisable subject keeps the mood's pictures", () => {
    const first = coverOptions(TEMPLATES.guide, 0, { mood: "fresh", idea: "Learning to juggle" });
    expect(first.every((o) => o.mood === "fresh")).toBe(true);
  });

  it("a bedtime story gets the moon-and-kite art", () => {
    expect(themedArts("A bedtime story about a shy fox")?.[0]).toContain("art-kite-");
  });
});

describe("cover names", () => {
  it("every drawn cover has a short name for the cover choices", () => {
    for (const art of [...Object.values(COVER_ARTS).flat(), ...Object.values(MOOD_ARTS).flat()])
      expect(ART_TITLES[art], art).toBeTruthy();
  });
});
