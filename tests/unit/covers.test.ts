import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/content/books";
import { ART_TONE, MOOD_ARTS, MOODS_BY_KIND } from "@/content/catalog";
import { coverOptions, coverPick } from "@/lib/covers";
import { decodeBook, encodeBook } from "@/lib/share";
import { exampleShared } from "@/lib/export";
import { getBook } from "@/lib/sim";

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
    const picked = coverOptions(custom, 1, "warm")[2];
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
    const back = decodeBook(encodeBook(book))!;
    expect(back.coverArt).toBeUndefined();
    expect(back.layout).not.toBe("art");
  });
});

describe("read aloud", () => {
  it("says every chapter title and text in short phrases, skipping pictures", async () => {
    const { segmentsOf } = await import("@/components/reader/read-aloud");
    const book = exampleShared("dinner");
    const segs = segmentsOf(book);
    expect(segs[0].text).toBe(`Chapter 1. ${book.chapters[0].title}.`);
    expect(new Set(segs.map((s) => s.chapter)).size).toBe(book.chapters.length);
    expect(segs.every((s) => s.text.length > 0 && s.text.length <= 400)).toBe(true);
  });
});
