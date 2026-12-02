import { describe, expect, it } from "vitest";
import { exampleShared } from "@/lib/export";
import { decodeBook, encodeBook, shareUrl, type SharedBook } from "@/lib/share";
import { required } from "../required";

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

  it("keeps the photo and signature out of the link", () => {
    const book = {
      ...exampleShared("dinner"),
      photo: "data:image/jpeg;base64," + "A".repeat(40000),
      signature: "data:image/png;base64,QQ==",
    };
    const url = shareUrl(book, "https://x.test");
    expect(url.length).toBeLessThan(12000);
    const back = required(decodeBook(url.split("#")[1] ?? ""), "the decoded book");
    expect(back.photo).toBeUndefined();
    expect(back.signature).toBeUndefined();
    expect(back.title).toBe(book.title);
  });

  it("returns null for a link that decodes but is missing pieces", () => {
    const good = exampleShared("kite");
    const broken: Partial<Record<keyof SharedBook, unknown>>[] = [
      { ...good, cover: undefined },
      { ...good, mood: "neon" },
      { ...good, chapters: [{ title: "One" }] },
      { ...good, style: "fancy" },
    ];
    for (const b of broken) expect(decodeBook(encodeBook(b as SharedBook))).toBeNull();
  });
});
