import { describe, expect, it } from "vitest";
import { segmentsOf } from "@/components/reader/read-aloud";
import { exampleShared } from "@/lib/export";
import { required } from "../required";

describe("read aloud", () => {
  it("says every chapter title and text in short phrases, skipping pictures", () => {
    const book = exampleShared("dinner");
    const segs = segmentsOf(book);
    expect(segs[0]?.text).toBe(`Chapter 1. ${required(book.chapters[0], "a chapter").title}.`);
    expect(new Set(segs.map((s) => s.chapter)).size).toBe(book.chapters.length);
    expect(segs.every((s) => s.text.length > 0 && s.text.length <= 400)).toBe(true);
  });
});
