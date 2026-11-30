import { describe, expect, it } from "vitest";
import { exampleShared } from "@/lib/export";
import { decodeBook, encodeBook } from "@/lib/share";

describe("share link", () => {
  it("round-trips a whole book", () => {
    const book = exampleShared("dinner");
    expect(decodeBook(encodeBook(book))).toEqual(book);
  });

  it("stays a reasonable length for a full short book", () => {
    expect(encodeBook(exampleShared("lighthouse")).length).toBeLessThan(20000);
  });

  it("returns null for a broken or truncated link", () => {
    const code = encodeBook(exampleShared("kite"));
    expect(decodeBook("not-a-book")).toBeNull();
    expect(decodeBook(code.slice(0, code.length / 2))).toBeNull();
    expect(decodeBook("")).toBeNull();
  });
});
