import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our custom type scale (globals.css → --text-*), otherwise it treats
 * `text-label` as a colour and drops it when `text-ink` is also present (or the other way round).
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "hero",
        "section",
        "display",
        "h1",
        "h2",
        "h3",
        "body-l",
        "body",
        "body-s",
        "label",
        "label-s",
        "caption",
        "overline",
        "book-title",
        "book-chapter",
        "book-body",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
