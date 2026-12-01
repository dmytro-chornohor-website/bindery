"use client";

import { useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, type RefObject } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Scroll progress of a scene (0 → 1). Lenis already gives the scroll its inertia, so no extra smoothing here.
 * With reduced motion it sits at 1, so every scene shows its finished state.
 */
export function useScene(target: RefObject<HTMLElement | null>, offset: Offset): MotionValue<number> {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  const progress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!reduce) progress.set(v);
  });
  useEffect(() => {
    progress.set(reduce ? 1 : scrollYProgress.get());
  }, [reduce, progress, scrollYProgress]);
  return progress;
}

/** Map a slice of scene progress to a value; clamped outside the slice. */
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [number, number]): MotionValue<number>;
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [string, string]): MotionValue<string>;
export function useSlice(p: MotionValue<number>, from: number, to: number, values: [number, number] | [string, string]) {
  // motion's typings can't express "numbers or strings, but not mixed"; the overloads above do.
  return useTransform(p, [from, to], values as number[]) as MotionValue<number> | MotionValue<string>;
}
