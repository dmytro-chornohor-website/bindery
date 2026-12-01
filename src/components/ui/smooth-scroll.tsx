"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";

/** Radix dialogs lock the page (body[data-scroll-locked]); Lenis must pause too, or the wheel can still nudge the page behind. */
function PauseWhenLocked() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const sync = () => (document.body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start());
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
    sync();
    return () => observer.disconnect();
  }, [lenis]);
  return null;
}

/**
 * Smooth, inertial page scroll (Lenis). It moves the real window scroll, so sticky elements and
 * motion's useScroll keep working. Nested scrollers (chat, dialogs) scroll natively; touch keeps
 * native momentum; reduced motion turns smoothing off (Lenis default).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.045, wheelMultiplier: 0.9, anchors: true, allowNestedScroll: true }}>
      <PauseWhenLocked />
      {children}
    </ReactLenis>
  );
}
