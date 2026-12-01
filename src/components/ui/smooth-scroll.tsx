"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Smooth, inertial page scroll (Lenis). It moves the real window scroll, so sticky elements and
 * motion's useScroll keep working. Nested scrollers (chat, dialogs) scroll natively; touch keeps
 * native momentum; reduced motion turns smoothing off (Lenis default).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.045, wheelMultiplier: 0.9, anchors: true, allowNestedScroll: true }}>
      {children}
    </ReactLenis>
  );
}
