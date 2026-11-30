/**
 * Motion tokens: the only durations and curves used in the app (mirrors --dur-* / --ease-* in globals.css).
 * Rule: animate transform and opacity only.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const DUR = { fast: 0.14, base: 0.22, slow: 0.42 } as const;
export const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;

export const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: DUR.base, ease: EASE_OUT },
} as const;
