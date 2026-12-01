"use client";

import { motion, type MotionValue } from "motion/react";
import { useRef, type RefObject } from "react";
import { Cover } from "@/components/book/cover";
import { Icon } from "@/components/ui/icon";
import type { HomeCover } from "@/content/home";
import { cn } from "@/lib/cn";
import { DUR, EASE_OUT } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media";
import { PIN, wrap } from "./layout";
import { StartActions } from "./start-actions";
import { useScene, useSlice } from "./use-scene";

const MASK = {
  maskImage:
    "linear-gradient(90deg, transparent, #000 15%, #000 90%, transparent), linear-gradient(180deg, transparent, #000 18%, #000 80%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

function Track({ covers, y, eager }: { covers: HomeCover[]; y: MotionValue<string>; eager: boolean }) {
  return (
    <motion.div style={{ y }} className="will-change-transform">
      {[0, 1].map((copy) => (
        <div key={copy} className="grid gap-[var(--wall-gap)] pb-[var(--wall-gap)]">
          {covers.map((c, i) => (
            <Cover
              key={c.key}
              title={c.title}
              kicker={c.kicker}
              author="Bindery"
              mood={c.mood}
              layout={c.layout}
              art={c.art}
              seed={c.seed}
              className="w-full shadow-card"
              sizes="(min-width: 768px) 18vw, 34vw"
              priority={eager && copy === 0 && i < 2}
            />
          ))}
        </div>
      ))}
    </motion.div>
  );
}

/** The 3D wall unfurls flat as you scroll; the middle column travels against the outer two. */
function Wall({ columns, stage, pinned }: { columns: HomeCover[][]; stage: RefObject<HTMLDivElement | null>; pinned: boolean }) {
  const p = useScene(stage, pinned ? ["start 52px", "end end"] : ["start start", "end start"]);
  const rotateX = useSlice(p, 0, 1, [18, 3]);
  const rotateY = useSlice(p, 0, 1, [-24, -3]);
  const rotateZ = useSlice(p, 0, 1, [-12, -5]);
  const z = useSlice(p, 0, 1, [-150, 0]);
  const outer = useSlice(p, 0, 1, ["-3%", "-25%"]);
  const middle = useSlice(p, 0, 1, ["-24%", "-4%"]);

  return (
    <motion.div
      aria-hidden
      data-decorative
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DUR.slow * 2, ease: EASE_OUT }}
      style={MASK}
      className={cn(
        "pointer-events-none relative -ml-[8%] -mr-[14%] -mt-2 flex h-[21.25rem] items-center [--wall-gap:10px] [perspective:1000px]",
        "md:absolute md:inset-y-0 md:left-[43%] md:-right-[9%] md:m-0 md:h-auto md:[--wall-gap:clamp(0.625rem,1.35vw,1.25rem)]",
      )}
    >
      <motion.div
        style={{ rotateX, rotateY, rotateZ, z }}
        className="grid h-[40.625rem] w-full flex-none grid-cols-4 gap-[var(--wall-gap)] [transform-style:preserve-3d] md:h-[53.75rem] md:w-[110%]"
      >
        {columns.map((col, i) => (
          <div key={i} className="min-w-0">
            <Track covers={col} y={i % 2 ? middle : outer} eager={i === 1} />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function Hero({ columns }: { columns: HomeCover[][] }) {
  const stage = useRef<HTMLDivElement>(null);
  const pinned = useMediaQuery(PIN);

  return (
    <div ref={stage} className="relative pin:h-[calc(100dvh-6.5rem+60vh)]">
      <section
        aria-labelledby="hero-title"
        className={cn(
          "relative isolate grid overflow-clip pb-10",
          "md:flex md:min-h-[clamp(33.75rem,46vw,43.75rem)] md:items-center md:pb-0",
          "pin:sticky pin:top-[3.25rem] pin:h-[calc(100dvh-6.5rem)] pin:min-h-[35rem]",
        )}
      >
        <Wall key={pinned ? "pin" : "free"} columns={columns} stage={stage} pinned={pinned} />
        <div className={cn(wrap, "relative z-10 row-start-1 pt-8 md:pb-24 md:pt-6")}>
          <h1 id="hero-title" className="max-w-[11ch] text-hero font-bold text-ink">
            Bring an idea. <span className="text-ink-sky">Leave with a book.</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-body-l text-ink-2 md:text-[1.125rem] md:leading-7">
            Answer a few questions. Bindery writes the chapters, designs the cover and hands you a PDF and a link to share.
          </p>
          <div className="mt-8">
            <StartActions />
          </div>
          <div className="mt-8 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-line">
              <Icon name="timer" size={18} className="text-icon-2" />
            </span>
            <span>
              <span className="block text-caption text-ink-3">From idea to finished book</span>
              <span className="block text-[1.125rem] font-bold leading-6 tracking-[-0.02em] text-ink">5–20 minutes</span>
            </span>
          </div>
        </div>
        <div className={cn(wrap, "absolute inset-x-0 bottom-5 z-10 hidden items-center gap-6 text-caption text-ink-3 md:flex")}>
          <span>No writing or design skills needed.</span>
          <a href="#features" className="flex min-h-11 items-center gap-2 hover:text-ink">
            See how it works <Icon name="arrow-right" size={14} className="rotate-90" />
          </a>
        </div>
      </section>
    </div>
  );
}
