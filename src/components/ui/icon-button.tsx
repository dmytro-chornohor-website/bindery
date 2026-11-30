"use client";

import { Button as MotionButton } from "@animate-ui/react/primitives/buttons/button";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

interface IconButtonProps extends Omit<ComponentProps<typeof MotionButton>, "children" | "asChild"> {
  icon: IconName;
  /** Accessible name, required: icon buttons have no visible text. */
  label: string;
  selected?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "plain" | "dark" | "accent";
}

const sizeMap = { sm: "size-8", md: "size-10", lg: "size-12" } as const;
const iconMap = { sm: 16, md: 20, lg: 22 } as const;

/** White circle; turns black when selected (design-system rule). */
export function IconButton({ icon, label, selected, size = "md", tone = "default", className, ...props }: IconButtonProps) {
  const dark = selected || tone === "dark";
  return (
    <MotionButton
      hoverScale={1}
      tapScale={0.94}
      aria-label={label}
      title={label}
      aria-pressed={selected}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        "transition-[background-color,border-color,color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeMap[size],
        dark && "bg-inverse text-ink-inverse hover:bg-inverse-hover",
        !dark && tone === "default" && "bg-surface text-icon border border-line-subtle shadow-soft hover:border-line",
        !dark && tone === "plain" && "text-icon-2 hover:bg-muted hover:text-icon",
        !dark && tone === "accent" && "bg-tint-peach text-icon-accent hover:bg-[var(--orange-100)]",
        className,
      )}
      {...props}
    >
      <Icon name={icon} size={iconMap[size]} soft={dark ? "dark" : "light"} />
    </MotionButton>
  );
}
