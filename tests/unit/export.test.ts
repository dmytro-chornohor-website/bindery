import { describe, expect, it } from "vitest";
import { bookStats, exampleShared } from "@/lib/export";
import { pdfFileName } from "@/lib/pdf-download";

/** Page counts measured from real PDF renders of the example books (Dec 1, 2026). */
const MEASURED = [
  ["dinner", "rich", 26],
  ["dinner", "classic", 22],
  ["dinner", "plain", 21],
  ["lighthouse", "rich", 22],
  ["kite", "rich", 16],
] as const;

describe("page estimate", () => {
  it.each(MEASURED)("%s in %s style is within one page of the PDF (%i)", (id, style, pdfPages) => {
    const { pages } = bookStats({ ...exampleShared(id), style });
    expect(Math.abs(pages - pdfPages)).toBeLessThanOrEqual(1);
  });
});

describe("PDF file name", () => {
  it("slugs the title, and falls back when nothing is left", () => {
    expect(pdfFileName("Dinner in Twenty!")).toBe("dinner-in-twenty.pdf");
    expect(pdfFileName("¿¡")).toBe("my-book.pdf");
  });
});
