import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our custom theme (globals.css → @theme inline). Unknown type sizes are taken
 * for colours, so `text-label` and `text-ink` would knock each other out; unknown spacing, widths and
 * durations are never merged, so an override like `p-panel` over `p-5` would leave both in place.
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
        "title-s",
        "lead",
        "body-l",
        "body",
        "body-s",
        "label-l",
        "label",
        "label-s",
        "caption",
        "overline",
        "micro",
        "book-title",
        "book-chapter",
        "book-title-s",
        "book-quote",
        "book-heading",
        "book-subtitle",
        "book-body",
      ],
      spacing: ["gutter", "panel"],
      container: ["reading", "column", "studio"],
    },
    classGroups: {
      duration: [{ duration: ["fast", "base", "slow"] }],
      h: [{ h: ["panel"] }],
      "min-h": [{ "min-h": ["panel"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
