"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName;
  selected?: boolean;
  tone?: "sky" | "white";
}

/** Suggestion chip: fills a field or applies a quick reply. */
export function Chip({ icon, selected, tone = "sky", className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full px-3 text-label-s font-medium",
        "transition-[background-color,border-color,color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] active:scale-[0.97]",
        tone === "sky" && "bg-tint-sky text-ink hover:bg-muted-hover",
        tone === "white" && "border border-line bg-surface text-ink hover:border-line-strong",
        selected && "bg-inverse text-ink-inverse hover:bg-inverse-hover",
        className,
      )}
      {...props}
    >
      {icon && <Icon name={icon} size={16} soft={selected ? "dark" : "light"} className={selected ? "" : "text-icon-sky"} />}
      {children}
    </button>
  );
}
