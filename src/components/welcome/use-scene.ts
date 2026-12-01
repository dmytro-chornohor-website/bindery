"use client";

import {
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, type RefObject } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Scroll progress of a scene (0 → 1), lightly smoothed so scrubbing feels weighted.
 * With reduced motion it sits at 1, so every scene shows its finished state.
 */
export function useScene(target: RefObject<HTMLElement | null>, offset: Offset): MotionValue<number> {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 32, mass: 0.35 });
  const progress = useMotionValue(0);
  useMotionValueEvent(smooth, "change", (v) => {
    if (!reduce) progress.set(v);
  });
  useEffect(() => {
    progress.set(reduce ? 1 : smooth.get());
  }, [reduce, progress, smooth]);
  return progress;
}

/** Map a slice of scene progress to a value; clamped outside the slice. */
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [number, number]): MotionValue<number>;
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [string, string]): MotionValue<string>;
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [number, number] | [string, string]) {
  // motion's typings can't express "numbers or strings, but not mixed"; the overloads above do.
  return useTransform(p, [from, to], values as number[]) as MotionValue<number> | MotionValue<string>;
}
