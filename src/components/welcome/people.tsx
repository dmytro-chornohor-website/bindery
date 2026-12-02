"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Icon } from "@/components/ui/icon";
import { PEOPLE, type Person } from "@/content/home";
import { cn } from "@/lib/cn";
import { useScene, useSlice } from "./use-scene";

const PLATE: Record<Person["plate"], string> = {
  lilac: "repeating-linear-gradient(35deg, var(--tint-lilac) 0 9px, var(--border-lilac) 9px 11px)",
  peach: "var(--border-peach)",
  butter: "repeating-linear-gradient(-35deg, var(--tint-butter) 0 9px, var(--border-butter) 9px 11px)",
  mint: "var(--border-mint)",
};

const WIDE_WAVE = "C 60 190 66 134 140 134 S 300 234 420 234 S 582 114 700 114 S 864 214 980 214 S 1080 170 1140 170";
const PHONE_WAVE =
  "M -16 150 C 35 150 45 110 100 110 S 245 175 300 175 C 425 175 420 390 300 390 S 155 335 100 335 C 10 335 -5 470 50 520";

/**
 * How far (in the wave's 1120-wide units) the thread must run past the field on each side to reach the
 * screen edges. The field keeps its own coordinates, so the curve still meets the cards.
 */
function useBleed(field: RefObject<HTMLDivElement | null>) {
  const [ext, setExt] = useState<number | null>(null);
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const measure = () => {
      const f = el.offsetWidth;
      const vw = document.documentElement.clientWidth;
      setExt(f ? Math.max(0, ((vw - f) / 2) * (1120 / f)) : 0);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [field]);
  return ext;
}

const DOTS = [
  { cls: "left-[3%] top-[56%] max-md:left-[52%] max-md:top-[4%]", dot: "size-2.5 bg-icon-sky" },
  { cls: "left-[29%] top-[9%] max-md:left-[10%] max-md:top-[44%]", dot: "size-[0.9375rem] bg-accent" },
  { cls: "left-[50%] top-[94%] max-md:left-[87%] max-md:top-[51%]", dot: "size-1.5 bg-inverse" },
  { cls: "left-[91%] top-[8%]", dot: "size-[0.5625rem] bg-accent" },
];

function Dot({ p, i, dot }: { p: MotionValue<number>; i: number; dot: (typeof DOTS)[number] }) {
  const dir = i % 2 ? -1 : 1;
  // Three points read as an arc rather than a straight slide.
  const x = useTransform(p, [i * 0.03, 0.4, 0.85], [`${-dir * 9}vw`, `${-dir * 1.8}vw`, "0vw"]);
  const y = useTransform(p, [i * 0.03, 0.4, 0.85], [62, -48 - i * 7, 0]);
  const opacity = useSlice(p, i * 0.03, 0.3, [0, 1]);
  return (
    <motion.span aria-hidden style={{ x, y, opacity }} className={cn("pointer-events-none absolute", dot.cls)}>
      <i className={cn("block rounded-full", dot.dot)} />
    </motion.span>
  );
}

function PersonCard({ person, i, p }: { person: Person; i: number; p: MotionValue<number> }) {
  const inner = i === 1 || i === 2;
  const side = i < 2 ? -1 : 1;
  const at = inner ? 0.12 + (i - 1) * 0.06 : 0.55 + (i === 3 ? 0.05 : 0);

  const innerY = useSlice(p, 0, 0.45, [110, 0]);
  const outerX = useTransform(p, [0.25, 0.5, 0.75], [`${side * 100}%`, `${side * 43}%`, "0%"]);
  const outerY = useTransform(p, [0.25, 0.5, 0.75], [56, -28, 0]);
  const scale = useSlice(p, inner ? 0 : 0.25, inner ? 0.45 : 0.75, [0.72, 1]);
  const plateO = useSlice(p, inner ? 0 : 0.15, inner ? 0.4 : 0.5, [0, 1]);
  const plateR = useSlice(p, inner ? 0 : 0.15, inner ? 0.45 : 0.6, [person.tilt + side * 16, person.tilt]);
  const avatarS = useSlice(p, at, at + 0.2, [0.1, 1]);
  const avatarO = useSlice(p, at, at + 0.12, [0, 1]);
  const bodyS = useSlice(p, at + 0.08, at + 0.28, [0.3, 1]);
  const bodyO = useSlice(p, at + 0.08, at + 0.2, [0, 1]);
  const capY = useSlice(p, at + 0.2, at + 0.32, [8, 0]);
  const capO = useSlice(p, at + 0.2, at + 0.32, [0, 1]);

  return (
    <motion.li
      style={inner ? { y: innerY, scale } : { x: outerX, y: outerY, scale }}
      className={cn("flex justify-center", ["pt-6 md:pt-10", "pt-20 md:pt-[8.75rem]", "pt-3 md:pt-5", "pt-16 md:pt-[7.5rem]"][i])}
    >
      <a
        href={`/b#example=${person.example}`}
        aria-label={`${person.who}: ${person.book}. Open the example book`}
        className="group inline-grid justify-items-center rounded-xl"
      >
        <span className="relative block aspect-square w-[clamp(8.125rem,35vw,9.6875rem)] md:w-[clamp(9.25rem,15vw,11.75rem)]">
          <motion.span
            aria-hidden
            style={{ opacity: plateO, rotate: plateR, background: PLATE[person.plate] }}
            className="absolute inset-0 rounded-[28%]"
          />
          <motion.span
            aria-hidden
            style={{ scale: bodyS, opacity: bodyO }}
            className="absolute inset-x-[10%] inset-y-[9%] origin-[50%_27%] rounded-[1.0625rem] bg-surface shadow-soft"
          />
          <motion.span
            style={{ scale: avatarS, opacity: avatarO }}
            className="absolute left-[31%] top-[17%] aspect-square w-[38%] overflow-hidden rounded-full"
          >
            <Image src={person.portrait} alt="" fill sizes="80px" className="object-cover object-[center_25%]" />
          </motion.span>
          <motion.span
            style={{ y: capY, opacity: capO }}
            className="absolute inset-x-[11%] top-[59%] grid justify-items-center gap-1.5 text-center"
          >
            <strong className="text-[clamp(0.6875rem,0.95vw,0.8125rem)] font-bold leading-tight tracking-[-0.015em] text-ink group-hover:text-ink-sky">
              {person.who}
            </strong>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-micro font-semibold text-ink-2">
              Example
              <Icon name="arrow-right" size={10} className="-rotate-45" />
            </span>
          </motion.span>
        </span>
        <span className="mt-4 max-w-[20ch] text-center text-caption text-ink-2 md:mt-5 md:text-body-s">{person.book}</span>
      </a>
    </motion.li>
  );
}

export function People() {
  const section = useRef<HTMLElement>(null);
  const p = useScene(section, ["start 72%", "center 55%"]);
  const lineY = useSlice(p, 0, 0.8, [40, 0]);
  const trace = useSlice(p, 0.05, 0.85, [0, 1]);
  const field = useRef<HTMLDivElement>(null);
  const ext = useBleed(field);
  const e = ext ?? 0;

  return (
    <section
      id="people"
      ref={section}
      aria-labelledby="people-title"
      className="flex min-h-svh scroll-mt-6 flex-col items-center justify-center overflow-clip py-[clamp(4rem,12vh,9rem)] text-center"
    >
      <h2 id="people-title" className="mx-auto max-w-[16ch] px-5 text-section font-bold text-ink">
        A book for everyone <span className="text-ink-sky">in your life.</span>
      </h2>
      <p className="mt-4 px-5 text-body text-ink-2 md:text-body-l">Everyone has one book only they can write.</p>
      <div
        ref={field}
        className="relative isolate mx-auto mt-5 h-[33.125rem] w-[min(26.25rem,100%)] md:h-[24.375rem] md:w-[min(80rem,100%)]"
      >
        {/* Wide screens: the thread runs from screen edge to screen edge. */}
        <motion.svg
          aria-hidden
          viewBox={`${-e} 0 ${1120 + 2 * e} 390`}
          preserveAspectRatio="none"
          style={{ y: lineY }}
          className={cn(
            "pointer-events-none absolute inset-y-0 -z-10 hidden h-full md:block",
            ext === null ? "inset-x-0 w-full" : "left-[calc(50%-50vw)] w-screen",
          )}
        >
          <motion.path
            d={`M ${-e} 190 H -20 ${WIDE_WAVE} H ${1120 + e}`}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth={1.5}
            style={{ pathLength: trace }}
          />
        </motion.svg>
        <motion.svg
          aria-hidden
          viewBox="0 0 400 560"
          preserveAspectRatio="none"
          style={{ y: lineY }}
          className="pointer-events-none absolute inset-0 -z-10 size-full md:hidden"
        >
          <motion.path d={PHONE_WAVE} fill="none" stroke="var(--border-strong)" strokeWidth={1.5} style={{ pathLength: trace }} />
        </motion.svg>
        {DOTS.map((dot, i) => (
          <Dot key={i} p={p} i={i} dot={dot} />
        ))}
        <ul className="grid grid-cols-2 grid-rows-[15rem_15rem] md:grid-cols-4 md:grid-rows-1">
          {PEOPLE.map((person, i) => (
            <PersonCard key={person.id} person={person} i={i} p={p} />
          ))}
        </ul>
      </div>
      <a
        href="#top"
        className="group mt-[clamp(2.5rem,7vh,5rem)] inline-flex h-12 items-center gap-2.5 rounded-full border border-line bg-surface/80 px-6 text-label font-semibold text-ink shadow-soft transition-[background-color,border-color,box-shadow,translate] duration-base ease-out hover:-translate-y-px hover:border-line-strong hover:bg-surface hover:shadow-raised"
      >
        Start yours now
        <Icon
          name="arrow-right"
          size={18}
          className="-rotate-45 text-icon-sky transition-transform duration-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </section>
  );
}
