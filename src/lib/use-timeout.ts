"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * One pending timeout per component: scheduling again replaces it, and it is cleared when the component
 * unmounts, so a simulated "AI reply" never lands on a screen (or a draft) that is already gone.
 */
export function useTimeout() {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return useCallback((fn: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  }, []);
}
