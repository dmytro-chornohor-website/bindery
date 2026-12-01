import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/content/books";
import { getBook } from "@/lib/sim";
import { coverOptions } from "@/lib/covers";

describe("cover options", () => {
  const custom = TEMPLATES.guide;

  it("a custom topic first shows its three layouts in the chosen mood", () => {
    const first = coverOptions(custom, 0, "warm");
    expect(new Set(first.map((o) => o.layout)).size).toBe(3);
    expect(first.every((o) => o.mood === "warm")).toBe(true);
  });

  it("“3 new covers” on a custom topic really changes them: three different moods", () => {
    const next = coverOptions(custom, 1, "warm");
    expect(new Set(next.map((o) => o.mood)).size).toBe(3);
    expect(coverOptions(custom, 2, "warm").map((o) => o.mood)).not.toEqual(next.map((o) => o.mood));
  });

  it("drawn covers keep the book's mood and move on to new art", () => {
    const dinner = getBook("dinner");
    expect(coverOptions(dinner, 0, "warm").every((o) => o.mood === undefined)).toBe(true);
    expect(coverOptions(dinner, 1).map((o) => o.art)).not.toEqual(coverOptions(dinner, 0).map((o) => o.art));
  });
});
