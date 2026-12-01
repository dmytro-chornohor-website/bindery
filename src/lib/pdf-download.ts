"use client";

import { useState } from "react";
import type { SharedBook } from "./share";

/** "Dinner in Twenty!" → "dinner-in-twenty.pdf"; a title with no letters or digits becomes "my-book.pdf". */
export function pdfFileName(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "my-book"}.pdf`;
}

/** Renders the book to a PDF in the browser (the renderer loads only now) and saves it as a download. */
export async function downloadPdf(book: SharedBook) {
  const { renderPdf } = await import("./pdf");
  const blob = await renderPdf(book, window.location.origin);
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = pdfFileName(book.title);
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 4000);
}

export type PdfState = "idle" | "building" | "error";

/**
 * The Download PDF button's state. `simulateFailure` is the demo panel's "PDF fails" switch;
 * `onDone` / `onFail` are for analytics.
 */
export function usePdfDownload(
  book: SharedBook,
  { simulateFailure, onDone, onFail }: { simulateFailure?: () => boolean; onDone?: () => void; onFail?: () => void } = {},
) {
  const [state, setState] = useState<PdfState>("idle");
  const download = async () => {
    setState("building");
    try {
      if (simulateFailure?.()) {
        await new Promise((r) => setTimeout(r, 900));
        throw new Error("demo");
      }
      await downloadPdf(book);
      onDone?.();
      setState("idle");
    } catch {
      onFail?.();
      setState("error");
    }
  };
  return { state, download };
}
