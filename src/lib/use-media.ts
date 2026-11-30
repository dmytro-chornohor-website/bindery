"use client";

import { useSyncExternalStore } from "react";

/** Live `matchMedia` result. Used where layout changes behaviour, not just looks (e.g. a panel becomes a bottom sheet). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Two-column work screens (book + editor side by side) start here — the `lg` breakpoint. */
export const WIDE = "(min-width: 1024px)";
