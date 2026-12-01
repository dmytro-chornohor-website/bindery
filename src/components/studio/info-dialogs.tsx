"use client";

import Image from "next/image";
import { Dialog } from "@/components/ui/dialog";
import { Icon, type IconName } from "@/components/ui/icon";
import { EXAMPLE_CHIPS, SAMPLE_COVERS } from "@/content/catalog";

const HOW: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "message-question",
    title: "A short interview",
    text: "Five quick steps: your idea, readers, your own story, a title and the chapters.",
  },
  {
    icon: "gallery",
    title: "Cover first, then chapters",
    text: "Pick a cover, then chapters are written one by one. Read each as soon as it's ready.",
  },
  {
    icon: "magic-star",
    title: "Change anything by asking",
    text: "Each chapter has its own chat. Type or talk; you always see before and after.",
  },
  {
    icon: "document-download",
    title: "PDF and a link",
    text: "Download a PDF or share a link that opens on any phone. No account needed.",
  },
];

export function HelpDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="How Bindery works" className="max-w-[38.75rem]">
      <ul className="flex flex-col gap-4">
        {HOW.map((h) => (
          <li key={h.title} className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint-sky text-icon-sky">
              <Icon name={h.icon} size={20} />
            </span>
            <span>
              <span className="block text-label font-medium text-ink">{h.title}</span>
              <span className="block text-body-s text-ink-2">{h.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-lg border border-line-butter bg-tint-butter p-4 text-body-s text-ink">
        <p className="font-medium">About this prototype</p>
        <p className="mt-1 text-ink-2">
          There&apos;s no real AI behind it. Books come from fully written examples, with your own words filled in — your title,
          readers, chapter names and your story. Your draft is saved only in this browser.
        </p>
      </div>
      <p className="mt-4 text-caption text-ink-3">Shortcut: ⌘/Ctrl + Enter continues to the next step.</p>
    </Dialog>
  );
}

export function ExamplesDialog({
  open,
  onOpenChange,
  onStart,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onStart: (idea: string) => void;
}) {
  const ids = ["dinner", "lighthouse", "kite"];
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Example books"
      description="Read a finished book, or start your own from one of these ideas."
      className="max-w-[42.5rem]"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {SAMPLE_COVERS.map((c, i) => (
          <a
            key={c.title}
            href={`/b#example=${ids[i]}`}
            target="_blank"
            rel="noopener"
            className="group flex flex-col gap-2 rounded-lg p-1 hover:bg-subtle"
          >
            <span className="relative block aspect-[2/3] overflow-hidden rounded-md shadow-card">
              <Image
                src={c.src}
                alt=""
                fill
                sizes="200px"
                className="object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-[1.03]"
              />
            </span>
            <span className="text-label-s font-medium text-ink">{c.title}</span>
            <span className="-mt-1.5 text-caption text-ink-sky">Read it ↗</span>
          </a>
        ))}
      </div>
      <p className="mt-6 text-label font-medium text-ink">Start from an idea</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLE_CHIPS.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => onStart(c.idea)}
            className="inline-flex h-8 items-center gap-2 rounded-full bg-tint-sky px-3 text-label-s font-medium text-ink hover:bg-muted-hover"
          >
            <Icon name={c.icon} size={16} className="text-icon-sky" />
            {c.label}
          </button>
        ))}
      </div>
    </Dialog>
  );
}
