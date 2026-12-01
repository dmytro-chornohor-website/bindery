"use client";

import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import {
  Root as Tooltip,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipTrigger,
} from "@animate-ui/react/primitives/radix-ui/tooltip";

interface RailItem {
  icon: IconName;
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
}

function RailButton({ item }: { item: RailItem }) {
  const cls = cn(
    "grid size-12 place-items-center rounded-full transition-[background-color,color,border-color] duration-[var(--dur-fast)]",
    item.active
      ? "bg-inverse text-ink-inverse"
      : "border border-line-subtle bg-surface text-icon-2 shadow-soft hover:text-icon hover:border-line",
  );
  const inner = <Icon name={item.icon} size={22} soft={item.active ? "dark" : "light"} />;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {item.href ? (
          <Link href={item.href} aria-label={item.label} className={cls} aria-current={item.active ? "page" : undefined}>
            {inner}
          </Link>
        ) : (
          <button type="button" aria-label={item.label} className={cls} onClick={item.onClick}>
            {inner}
          </button>
        )}
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          side="right"
          sideOffset={10}
          className="z-50 rounded-md bg-inverse px-2.5 py-1.5 text-caption font-medium text-ink-inverse shadow-raised"
        >
          {item.label}
        </TooltipContent>
      </TooltipPortal>
    </Tooltip>
  );
}

export function Rail({ onHelp, onExamples }: { onHelp: () => void; onExamples: () => void }) {
  return (
    <TooltipProvider delayDuration={250}>
      <nav
        aria-label="Studio"
        className="fixed inset-y-0 left-0 z-30 hidden w-[5.5rem] flex-col items-center justify-between py-4 lg:flex"
      >
        <Link
          href="/"
          aria-label="Bindery home"
          className="grid size-12 place-items-center rounded-full bg-surface text-ink shadow-soft"
        >
          <LogoMark size={24} />
        </Link>
        <div className="flex flex-col gap-3">
          <RailButton item={{ icon: "book", label: "Your book", active: true }} />
          <RailButton item={{ icon: "home", label: "Home", href: "/" }} />
          <RailButton item={{ icon: "gallery", label: "Example books", onClick: onExamples }} />
        </div>
        <RailButton item={{ icon: "message-question", label: "How it works", onClick: onHelp }} />
      </nav>
    </TooltipProvider>
  );
}
