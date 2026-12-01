"use client";

import {
  Root,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@animate-ui/react/primitives/radix-ui/dialog";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "./icon-button";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  hideTitle?: boolean;
}

/** Modal built on the Animate UI Radix dialog: focus trap, Esc to close, animated in and out. */
export function Dialog({ open, onOpenChange, title, description, children, footer, className, hideTitle }: DialogProps) {
  return (
    <Root open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-[rgb(20_20_19/0.32)] backdrop-blur-[0.125rem]" />
        <DialogContent
          from="bottom"
          className={cn(
            "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-3rem)] w-[calc(100vw-2rem)] max-w-[35rem] -translate-x-1/2 -translate-y-1/2 flex-col",
            "rounded-xl border border-line-subtle bg-surface p-6 shadow-raised focus:outline-none md:p-8",
            className,
          )}
        >
          <div className="flex items-start gap-4">
            <div className={cn("flex-1", hideTitle && "sr-only")}>
              <DialogTitle className="text-h2 font-semibold text-ink">{title}</DialogTitle>
              {description && <DialogDescription className="mt-2 text-body text-ink-2">{description}</DialogDescription>}
            </div>
            <DialogClose asChild>
              <IconButton icon="close-circle" label="Close" tone="plain" size="sm" className="ml-auto" />
            </DialogClose>
          </div>
          {children && <div className="mt-6 min-h-0 flex-1 overflow-y-auto">{children}</div>}
          {footer && <div className="mt-6 flex flex-wrap items-center justify-end gap-3">{footer}</div>}
        </DialogContent>
      </DialogPortal>
    </Root>
  );
}
