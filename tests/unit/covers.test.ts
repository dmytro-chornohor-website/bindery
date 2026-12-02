import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/content/books";
import { ART_TONE, MOOD_ARTS, MOODS_BY_KIND } from "@/content/catalog";
import { coverOptions, coverPick, getBook } from "@/lib/book";
import { decodeBook, encodeBook } from "@/lib/share";
import { exampleShared } from "@/lib/export";
import { required } from "../required";

describe("cover options", () => {
  const custom = TEMPLATES.guide;

  it("a custom topic first shows the three pictures drawn for its mood", () => {
    const first = coverOptions(custom, 0, "warm");
    expect(first.map((o) => o.art)).toEqual(MOOD_ARTS.warm);
    expect(first.every((o) => o.layout === "art" && o.mood === "warm")).toBe(true);
  });

  it("“3 new covers” on a custom topic shows pictures from three different moods", () => {
    const next = coverOptions(custom, 1, "warm");
    expect(new Set(next.map((o) => o.mood)).size).toBe(3);
    expect(coverOptions(custom, 2, "warm").map((o) => o.art)).not.toEqual(next.map((o) => o.art));
  });

  it("a pick stays the same after its mood becomes the book's mood", () => {
    const picked = required(coverOptions(custom, 1, "warm")[2], "a third cover");
    expect(coverPick(custom, { seed: 1, variant: 2 }, picked.mood)).toEqual(picked);
  });

  it("every mood a book kind offers has drawn covers, each with a title colour", () => {
    for (const moods of Object.values(MOODS_BY_KIND))
      for (const m of moods) for (const art of MOOD_ARTS[m]) expect(ART_TONE[art], art).toBeDefined();
  });

  it("drawn example covers keep the book's mood and move on to new art", () => {
    const dinner = getBook("dinner");
    expect(coverOptions(dinner, 0, "warm").every((o) => o.mood === undefined)).toBe(true);
    expect(coverOptions(dinner, 1).map((o) => o.art)).not.toEqual(coverOptions(dinner, 0).map((o) => o.art));
  });

  it("a share link can only point the cover at our own pictures", () => {
    const book = { ...exampleShared("dinner"), coverArt: "https://evil.example/x.jpg" };
    const back = required(decodeBook(encodeBook(book)), "the decoded book");
    expect(back.coverArt).toBeUndefined();
    expect(back.layout).not.toBe("art");
  });
});
