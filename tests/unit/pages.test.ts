import { describe, expect, it } from "vitest";
import { bookPages, chapterPages, FRONT_MATTER_PAGES, pageLayout } from "@/lib/book";
import { exampleShared } from "@/lib/export";

describe("page numbers", () => {
  const book = exampleShared("dinner");
  const chapters = book.chapters.map((c) => ({ blocks: c.blocks, hasImage: !!c.image }));

  it("chapters follow the front matter and each other with no gaps", () => {
    const spans = pageLayout(chapters, book.style);
    expect(spans[0]?.start).toBe(FRONT_MATTER_PAGES + 1);
    spans.forEach((span, i) => {
      const prev = spans[i - 1];
      if (prev) expect(span.start).toBe(prev.end + 1);
      expect(span.end - span.start + 1).toBe(chapterPages(chapters[i]?.blocks ?? [], book.style, chapters[i]?.hasImage));
    });
  });

  it("agree with the book's page count", () => {
    const spans = pageLayout(chapters, book.style);
    expect(spans.at(-1)?.end).toBe(bookPages(chapters, book.style, false));
  });

  it("mark each new page inside a chapter, in order and within the chapter's range", () => {
    for (const span of pageLayout(chapters, "plain")) {
      const pages = [...span.breaks.values()];
      expect(pages).toEqual([...pages].sort((a, b) => a - b));
      for (const p of pages) expect(p > span.start && p <= span.end).toBe(true);
    }
  });
});
