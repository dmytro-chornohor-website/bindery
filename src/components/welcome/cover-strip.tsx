"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Cover } from "@/components/book/cover";
import { Icon } from "@/components/ui/icon";
import type { HomeCover } from "@/content/home";
import { cn } from "@/lib/cn";
import { wrap } from "./layout";
import { useScene, useSlice } from "./use-scene";

const SPEED = 0.032; // px per ms

function Card({ c, copy }: { c: HomeCover; copy: boolean }) {
  return (
    <a
      href={`/b#example=${c.bookId}`}
      tabIndex={copy ? -1 : undefined}
      aria-label={copy ? undefined : `${c.title}: open the example book`}
      onMouseDown={copy ? (e) => e.preventDefault() : undefined}
      className="group relative block w-[var(--card)] flex-none rounded-[3%_6%_6%_3%/2%_4%_4%_2%] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-0.5"
    >
      <Cover
        title={c.title}
        kicker={c.kicker}
        author="Bindery"
        mood={c.mood}
        layout={c.layout}
        art={c.art}
        seed={c.seed}
        className="w-full shadow-card transition-shadow duration-[var(--dur-base)] group-hover:shadow-raised"
        sizes="(min-width: 768px) 40vh, 72vw"
      />
      <motion.span
        aria-hidden
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.25 }}
        className="absolute bottom-2.5 right-2.5 z-30 grid size-8 place-items-center rounded-full bg-accent text-ink-inverse shadow-card"
      >
        <Icon name="book" size={15} />
      </motion.span>
    </a>
  );
}

/** A tilted row of large covers glides on its own. It is a real scroller, so swiping and the keyboard still work. */
export function CoverStrip({ covers }: { covers: HomeCover[] }) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const p = useScene(section, ["start end", "start 40%"]);
  const x = useSlice(p, 0, 1, ["45%", "0%"]);
  const opacity = useSlice(p, 0, 0.6, [0, 1]);

  useEffect(() => {
    const el = strip.current;
    if (!el || reduce || paused) return;
    const tracks = Array.from(el.querySelectorAll<HTMLElement>("[data-lane]")).map((lane) => ({
      lane,
      group: lane.firstElementChild as HTMLElement,
      dir: 1,
      period: 0,
      pos: lane.scrollLeft,
      rendered: lane.scrollLeft,
      resumeAt: 0,
    }));
    const measure = () =>
      tracks.forEach((t) => {
        const period = t.group.offsetWidth;
        if (period === t.period) return;
        t.pos = t.period ? (t.pos / t.period) * period : t.dir === 1 ? 0 : period;
        t.period = period;
        t.lane.scrollLeft = t.pos;
        t.rendered = t.lane.scrollLeft;
      });
    let raf = 0;
    let last = 0;
    const tick = (time: number) => {
      raf = requestAnimationFrame(tick);
      const elapsed = last ? Math.min(time - last, 48) : 0;
      last = time;
      if (document.hidden || el.querySelector(":focus-visible")) return;
      for (const t of tracks) {
        // The visitor scrolled this lane by hand: let it rest a moment before gliding again.
        if (t.lane.scrollLeft !== t.rendered) {
          t.pos = t.lane.scrollLeft;
          t.rendered = t.lane.scrollLeft;
          t.resumeAt = time + 800;
        }
        if (time < t.resumeAt || !t.period) continue;
        t.pos = (((t.pos + t.dir * elapsed * SPEED) % t.period) + t.period) % t.period;
        t.lane.scrollLeft = t.pos;
        t.rendered = t.lane.scrollLeft;
      }
    };
    measure();
    const resize = new ResizeObserver(measure);
    tracks.forEach((t) => resize.observe(t.group));
    // Hold still until the row is almost fully on screen, so the first cover is seen whole; rewind once it's gone.
    const view = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        if (entry.intersectionRatio >= 0.75) {
          const startAt = performance.now() + 1000;
          tracks.forEach((t) => (t.resumeAt = Math.max(t.resumeAt, startAt)));
          raf = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          tracks.forEach((t) => {
            t.pos = 0;
            t.lane.scrollLeft = 0;
            t.rendered = t.lane.scrollLeft;
          });
        }
      },
      { threshold: [0, 0.75] },
    );
    view.observe(el);
    return () => {
      resize.disconnect();
      view.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce, paused]);

  return (
    <section
      id="covers"
      ref={section}
      aria-labelledby="covers-title"
      className="relative flex min-h-svh scroll-mt-6 flex-col justify-center overflow-clip py-[clamp(3rem,8vh,6rem)]"
    >
      <div className={cn(wrap, "text-center")}>
        <h2 id="covers-title" className="text-section font-bold text-ink">
          Every idea deserves <span className="text-ink-sky">a cover.</span>
        </h2>
        <p className="mt-3 text-body text-ink-2 md:text-body-l">Drawn for the example books. Open any one to read it.</p>
      </div>
      {/* Cover size follows the screen height, so the row always fits one screen. */}
      <div ref={strip} className="py-8 [--card:min(34svh,72vw)] [--gap:clamp(1rem,1.8vw,2rem)]">
        <div className="-mx-[1.875rem] rotate-[1.5deg]">
          <motion.div
            data-lane
            role="group"
            aria-label="Example book covers"
            style={{ x, opacity }}
            className="flex overflow-x-auto overflow-y-hidden overscroll-x-contain py-4 pl-[calc(clamp(1.25rem,5vw,10rem)+1.875rem)] [overflow-anchor:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[0, 1, 2].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy ? true : undefined}
                className={cn("flex flex-none gap-[var(--gap)] pr-[var(--gap)]", copy && reduce && "hidden")}
              >
                {covers.map((c) => (
                  <Card key={c.key} c={c} copy={!!copy} />
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className={cn(wrap, "mt-4 flex items-center justify-between gap-4 text-caption text-ink-2")}>
        <span>Every title here is one Bindery suggested for an example book.</span>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="inline-flex min-h-11 min-w-16 items-center justify-end gap-1.5 hover:text-ink"
          >
            <PauseIcon paused={paused} />
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </section>
  );
}

function PauseIcon({ paused }: { paused: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden fill="currentColor" className="size-3">
      {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
    </svg>
  );
}
