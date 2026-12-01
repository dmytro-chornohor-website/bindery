"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Cover } from "@/components/book/cover";
import { coverPick } from "@/lib/covers";
import { EditDetailsButton } from "./edit-details";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon, type IconName } from "@/components/ui/icon";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { bookStats, toShared } from "@/lib/export";
import { DUR, EASE_OUT } from "@/design/motion";
import { shareUrl } from "@/lib/share";
import { getBook } from "@/lib/sim";
import { kickerOf, useDraft, useEdit, useStore } from "@/lib/store";

type PdfState = "idle" | "building" | "error";

function slug(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "my-book"
  );
}

export function DoneStep() {
  const draft = useDraft()!;

  // Confetti once, right after Finish — not when someone comes back to a book finished earlier.
  useEffect(() => {
    const at = draft.finishedAt;
    // Remembered per tab, so a re-render, a reload or React's dev double-mount doesn't fire it twice.
    const key = `bindery-celebrated-${at}`;
    if (!at || Date.now() - at > 15_000 || sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    void import("@/lib/celebrate").then((m) => m.celebrate());
  }, [draft.finishedAt]);
  const edit = useEdit();
  const book = getBook(draft.baseId);
  const shared = useMemo(() => toShared(draft), [draft]);
  // The studio renders only in the browser (after the saved draft loads), so window is available.
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const [pdfState, setPdfState] = useState<PdfState>("idle");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [kindle, setKindle] = useState(false);
  const [confirmNew, setConfirmNew] = useState(false);
  const linkRef = useRef<HTMLInputElement>(null);

  const url = origin ? shareUrl(shared, origin) : "";
  const { words, pages } = bookStats(shared);

  const downloadPdf = async () => {
    setPdfState("building");
    try {
      if (useStore.getState().demo.failPdf) {
        await new Promise((r) => setTimeout(r, 900));
        throw new Error("demo");
      }
      const { renderPdf } = await import("@/lib/pdf");
      const blob = await renderPdf(shared, window.location.origin);
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `${slug(shared.title)}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 4000);
      track("pdf_downloaded", { chapters: shared.chapters.length });
      setPdfState("idle");
    } catch {
      track("pdf_failed");
      setPdfState("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      track("link_copied");
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked: show the link as a field and select it so it can be copied by hand.
      setCopyFailed(true);
      requestAnimationFrame(() => linkRef.current?.select());
    }
  };

  const sendOptions: { icon: IconName; label: string; href: string }[] = [
    {
      icon: "sms",
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(`My book: ${shared.title}`)}&body=${encodeURIComponent(`I wrote a book! Read it here:\n${url}`)}`,
    },
    // No SMS button: the whole book lives in the link, and SMS apps cut long links.
  ];

  return (
    <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)] max-w-[55rem] gap-4 lg:max-w-[96rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-[#fbf3e8] px-6 py-10 lg:min-h-[calc(100dvh-7rem)] lg:p-10">
        <Image src="/images/done-book.jpg" alt="" fill sizes="640px" className="object-cover opacity-50" />
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: DUR.slow * 1.5, ease: EASE_OUT }}
          className="relative w-[min(18.75rem,56%)] lg:w-[min(18.75rem,70%)]"
        >
          <Cover
            className="shadow-cover"
            title={shared.title}
            subtitle={shared.subtitle}
            kicker={kickerOf(draft)}
            author={shared.author}
            mood={shared.mood}
            art={coverPick(book, draft.cover, draft.answers.mood).art}
            layout={coverPick(book, draft.cover, draft.answers.mood).layout}
            brightness={draft.cover.brightness}
            titleScale={draft.cover.titleScale}
            seed={draft.cover.seed}
            sizes="300px"
            priority
          />
        </motion.div>
        <div className="relative mt-8 flex flex-wrap justify-center gap-2 whitespace-nowrap text-label-s">
          <span className="rounded-full bg-surface/90 px-3 py-1.5 font-medium text-ink shadow-soft">
            {shared.chapters.length} chapters
          </span>
          <span className="rounded-full bg-surface/90 px-3 py-1.5 font-medium text-ink shadow-soft">{pages} pages</span>
          <span className="rounded-full bg-surface/90 px-3 py-1.5 font-medium text-ink shadow-soft">
            {words.toLocaleString("en-US")} words
          </span>
        </div>
      </section>

      <section className="flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-6 md:p-10 lg:min-h-[calc(100dvh-7rem)]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.slow, ease: EASE_OUT, delay: 0.15 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line-mint bg-tint-mint px-3 py-1 text-label-s font-medium text-ink-success">
            <Icon name="tick-circle" size={16} className="text-icon-success" />
            Your book is ready
          </p>
          <h1 className="mt-4 text-[clamp(1.875rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            {shared.title}
          </h1>
          <p className="mt-2 text-body-l text-ink-2">
            Download it, or send a link that opens on any phone — no app or account needed.
          </p>
          <EditDetailsButton className="mt-4" />
        </motion.div>

        <div className="mt-8 flex flex-col gap-3">
          <Button
            size="lg"
            icon="document-download"
            onClick={downloadPdf}
            disabled={pdfState === "building"}
            className="w-full sm:w-auto sm:self-start"
          >
            {pdfState === "building" ? "Making your PDF…" : "Download PDF"}
          </Button>
          <AnimatePresence>
            {pdfState === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DUR.base }}
              >
                <Banner
                  tone="danger"
                  role="alert"
                  action={
                    <Button size="sm" variant="secondary" onClick={downloadPdf}>
                      Try again
                    </Button>
                  }
                >
                  We couldn&apos;t create the PDF. Your book is safe, and the share link below still works.
                </Banner>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8">
          <p id="share-link-label" className="text-label font-medium text-ink">
            Share link
          </p>
          <div className="mt-2 flex items-center gap-2 rounded-full border border-line bg-subtle py-1.5 pl-4 pr-1.5">
            <Icon name="link" size={18} className="text-icon-2" />
            {/* Plain text, not an input: Safari can leave a truncated read-only input blank until it is focused.
                The input appears only when copying is blocked and the link has to be selected by hand. */}
            {copyFailed ? (
              <input
                ref={linkRef}
                readOnly
                value={url}
                aria-labelledby="share-link-label"
                onFocus={(e) => e.currentTarget.select()}
                className="h-9 min-w-0 flex-1 bg-transparent text-body-s text-ink-2 focus:outline-none"
              />
            ) : (
              <span
                id="share-link"
                aria-labelledby="share-link-label"
                className="flex h-9 min-w-0 flex-1 items-center overflow-hidden whitespace-nowrap text-body-s text-ink-2 [mask-image:linear-gradient(90deg,#000_85%,transparent)]"
              >
                {url}
              </span>
            )}
            <Button
              size="sm"
              variant={copied ? "secondary" : "primary"}
              icon={copied ? "tick-circle" : "copy"}
              onClick={copy}
              disabled={!url}
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <p
            className={cn("mt-2 text-caption", copyFailed ? "text-ink-danger" : "text-ink-3")}
            role={copyFailed ? "alert" : undefined}
          >
            {copyFailed
              ? "Your browser blocked copying. The link is selected — press ⌘C / Ctrl+C."
              : `The whole book lives inside the link, so it works without an account. Edit the book and you'll get a new link.${shared.photo || shared.signature ? " Your photo and signature are in the PDF." : ""}`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {sendOptions.map((o) => (
              <a
                key={o.label}
                href={o.href}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-label-s font-medium text-ink hover:border-line-strong"
              >
                <Icon name={o.icon} size={18} className="text-icon-sky" />
                {o.label}
              </a>
            ))}
            <a
              href={url || undefined}
              target="_blank"
              rel="noopener"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-label-s font-medium text-ink hover:border-line-strong"
            >
              <Icon name="book" size={18} className="text-icon-sky" />
              Open the reader
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-line-subtle bg-subtle">
          <button
            type="button"
            aria-expanded={kindle}
            onClick={() => setKindle((v) => !v)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-label-s font-medium text-ink"
          >
            <Icon name="book-saved" size={18} className="text-icon-lilac" />
            Publishing on Kindle or Apple Books?
            <motion.span animate={{ rotate: kindle ? 90 : 0 }} transition={{ duration: DUR.fast }} className="ml-auto text-ink-3">
              ›
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {kindle && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: DUR.base, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 text-body-s text-ink-2">
                  <p>
                    Stores want an EPUB file. EPUB export isn&apos;t part of this prototype yet; the PDF works for reading and
                    printing.
                  </p>
                  <p className="mt-2 rounded-md border border-line-butter bg-tint-butter p-3 text-ink">
                    Amazon KDP asks you to say when text or images were made with AI. Bindery wrote this book with you, so tick
                    “AI-generated” when you upload.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <Button variant="secondary" icon="edit-2" onClick={() => edit((d) => void (d.phase = "book"))}>
            Edit book
          </Button>
          <Button variant="ghost" icon="add-circle" onClick={() => setConfirmNew(true)}>
            Start a new book
          </Button>
        </div>
      </section>

      <Dialog
        open={confirmNew}
        onOpenChange={setConfirmNew}
        title="Start a new book?"
        description={`Download the PDF or copy the link first — “${shared.title}” will be replaced on this device. Links you already shared keep working.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmNew(false)}>
              Keep this book
            </Button>
            <Button
              onClick={() => {
                setConfirmNew(false);
                useStore.getState().newDraft();
              }}
            >
              Start a new book
            </Button>
          </>
        }
      />
    </div>
  );
}
