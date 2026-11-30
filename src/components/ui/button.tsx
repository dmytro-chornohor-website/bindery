"use client";

import { Button as MotionButton } from "@animate-ui/react/primitives/buttons/button";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

/**
 * Five button roles from the design system:
 * primary (black), secondary (white + border), ghost, tool (sky pill), danger-ghost.
 * Icon buttons live in icon-button.tsx.
 */
type Variant = "primary" | "secondary" | "ghost" | "tool" | "accent";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-inverse text-ink-inverse hover:bg-inverse-hover disabled:bg-muted disabled:text-ink-disabled",
  secondary: "bg-surface text-ink border border-line hover:border-line-strong hover:bg-subtle disabled:text-ink-disabled",
  ghost: "text-ink hover:bg-muted disabled:text-ink-disabled",
  tool: "bg-tint-sky text-ink-sky border border-line-sky hover:bg-muted-hover disabled:text-ink-disabled",
  accent: "bg-accent text-ink-inverse hover:bg-[var(--orange-600)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 gap-1.5 text-label-s rounded-full",
  md: "h-11 px-5 gap-2 text-label rounded-full",
  lg: "h-12 px-6 gap-2.5 text-[16px] leading-5 rounded-full",
};

export interface ButtonProps extends Omit<ComponentProps<typeof MotionButton>, "children" | "asChild"> {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  children?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const dark = variant === "primary" || variant === "accent";
  const iconSize = size === "sm" ? 16 : 20;
  return (
    <MotionButton
      hoverScale={1}
      tapScale={disabled ? 1 : 0.97}
      disabled={disabled}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-medium",
        "transition-[background-color,border-color,color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)]",
        "disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {icon && <Icon name={icon} size={iconSize} soft={dark ? "dark" : "light"} />}
      {children}
      {iconRight && <Icon name={iconRight} size={iconSize} soft={dark ? "dark" : "light"} />}
    </MotionButton>
  );
}
