"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { SHOWCASE } from "@/content/home";
import { cn } from "@/lib/cn";
import { wrap } from "./layout";
import { useScene, useSlice } from "./use-scene";

const WAVE = [5, 11, 18, 9, 22, 15, 8, 24, 30, 16, 23, 11, 20, 28, 16, 9, 21, 32, 19, 25, 14, 7, 15, 23, 12, 29, 18, 8, 20, 13];
const TOOLS: IconName[] = ["magicpen", "microphone-2", "refresh-2", "like"];
const TRUST: { icon: IconName; text: string }[] = [
  { icon: "lock", text: "Your stories kept word for word" },
  { icon: "tick-circle", text: "Draft saved in your browser" },
  { icon: "profile-2user", text: "No account needed" },
];

/** A chapter page assembles as you scroll: the spoken request, then the rewritten opening. */
export function EditShowcase() {
  const section = useRef<HTMLElement>(null);
  const p = useScene(section, ["start 88%", "center 50%"]);

  const mediaScale = useSlice(p, 0, 0.6, [0.68, 1]);
  const mediaY = useSlice(p, 0, 0.6, ["10%", "0%"]);
  const toolX = useSlice(p, 0.35, 0.65, [-60, 0]);
  const toolO = useSlice(p, 0.35, 0.6, [0, 1]);
  const audioY = useSlice(p, 0.42, 0.72, [50, 0]);
  const audioO = useSlice(p, 0.42, 0.66, [0, 1]);
  const askX = useSlice(p, 0.48, 0.78, [36, 0]);
  const askY = useSlice(p, 0.48, 0.78, [24, 0]);
  const askS = useSlice(p, 0.48, 0.78, [0.75, 1]);
  const askO = useSlice(p, 0.48, 0.7, [0, 1]);
  const line = useSlice(p, 0.72, 0.9, [0, 1]);
  const doneS = useSlice(p, 0.86, 1, [0.85, 1]);
  const doneO = useSlice(p, 0.86, 0.96, [0, 1]);
  const actX = useSlice(p, 0.45, 0.75, [32, 0]);
  const actO = useSlice(p, 0.45, 0.7, [0, 1]);
  const trust = [useSlice(p, 0.6, 0.8, [0, 1]), useSlice(p, 0.66, 0.86, [0, 1]), useSlice(p, 0.72, 0.92, [0, 1])];
  const trustX = [useSlice(p, 0.6, 0.8, [20, 0]), useSlice(p, 0.66, 0.86, [20, 0]), useSlice(p, 0.72, 0.92, [20, 0])];

  return (
    <section
      id="editing"
      ref={section}
      aria-labelledby="editing-title"
      className={cn(
        wrap,
        "relative grid min-h-svh scroll-mt-6 content-center items-center gap-9 py-[clamp(4rem,12vh,9rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-x-[clamp(2rem,5.5vw,5.3125rem)]",
        "before:pointer-events-none before:absolute before:inset-x-[-0.5rem] before:bottom-3 before:top-[20%] before:rounded-lg before:bg-surface/55",
        "md:before:inset-auto md:before:bottom-[clamp(2rem,9vh,7rem)] md:before:left-[20%] md:before:right-[-5%] md:before:top-[clamp(2rem,9vh,7rem)] md:before:rounded-xl",
      )}
    >
      <figure className="relative z-10 m-0 w-full max-w-[27.5rem] justify-self-center md:max-w-[min(100%,calc((76svh-3rem)/1.08))]">
        {/* Sizes inside the mock-up are in cqw (container units) on purpose: it scales as one picture, off the type scale. */}
        <div className="@container relative isolate aspect-[1/1.08]">
          <motion.div style={{ scale: mediaScale, y: mediaY }} className="absolute left-[7%] top-0 h-[97%] w-[76%] origin-bottom">
            <div className="flex h-full flex-col overflow-hidden rounded-[6cqw] border border-line-subtle bg-surface shadow-raised">
              <div className="relative h-[40%] shrink-0">
                <Image
                  src="/images/chapter-pantry.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 36vw, 76vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-[2.2cqw] p-[6cqw] pt-[5cqw]">
                <p className="text-[2.6cqw] font-semibold uppercase tracking-[0.14em] text-ink-3">Chapter 1</p>
                <p className="font-serif text-[5.6cqw] font-semibold leading-[1.08] tracking-[-0.015em] text-ink">
                  {SHOWCASE.chapter}
                </p>
                <p className="rounded-[1.4cqw] bg-tint-butter px-[1.6cqw] py-[1cqw] font-serif text-[3.2cqw] leading-[1.45] text-ink-2">
                  {SHOWCASE.before}
                </p>
                <span aria-hidden className="mt-[1cqw] h-[1.5cqw] w-full rounded-full bg-muted" />
                <span aria-hidden className="h-[1.5cqw] w-[86%] rounded-full bg-muted" />
                <span aria-hidden className="h-[1.5cqw] w-[64%] rounded-full bg-muted" />
              </div>
            </div>
            <span
              aria-hidden
              className="absolute -right-[4.5cqw] top-[3.5cqw] grid size-[13cqw] max-h-14 max-w-14 place-items-center rounded-full bg-accent text-ink-inverse shadow-raised"
            >
              <Icon name="microphone-2" size={22} className="icon-soft-dark" />
            </span>
          </motion.div>

          <motion.div
            aria-hidden
            style={{ x: toolX, opacity: toolO }}
            className="absolute left-0 top-[24%] grid w-[10.5cqw] max-w-11 rounded-full bg-surface/75 py-[1.2cqw] shadow-raised backdrop-blur-md"
          >
            {TOOLS.map((t, i) => (
              <span key={t} className={cn("grid aspect-[1/0.9] place-items-center", i === 0 ? "text-icon-sky" : "text-icon-2")}>
                <Icon name={t} size={16} />
              </span>
            ))}
          </motion.div>

          <motion.div
            aria-hidden
            style={{ y: audioY, opacity: audioO }}
            className="absolute bottom-[9%] left-0 z-10 w-[48%] overflow-hidden rounded-[2.8cqw] bg-surface px-[3cqw] py-[2.4cqw] text-ink-success shadow-raised"
          >
            <div className="flex h-[7.5cqw] items-center justify-between gap-[0.5cqw]">
              {WAVE.map((h, i) => (
                <i
                  key={i}
                  className={cn("block max-w-[0.1875rem] flex-1 rounded-full", i < 18 ? "bg-icon-success" : "bg-line-mint")}
                  style={{ height: `${(h / 32) * 100}%` }}
                />
              ))}
            </div>
            <div className="mt-[1.2cqw] flex items-center justify-between text-[2.4cqw] font-bold">
              <span className="flex items-center gap-[1cqw]">
                <Icon name="microphone-2" size={11} />
                Spoken request
              </span>
              <Icon name="tick-circle" size={11} />
            </div>
            <span className="absolute bottom-0 left-0 h-[0.1875rem] w-[62%] bg-icon-success" />
          </motion.div>

          <motion.svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <motion.path
              d="M 93 46 V 78 Q 93 82 89 82 H 86 M 88.5 80 L 86 82 L 88.5 84"
              fill="none"
              stroke="var(--icon-sky)"
              strokeWidth={0.35}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: line }}
            />
          </motion.svg>

          <motion.div
            style={{ x: askX, y: askY, scale: askS, opacity: askO }}
            className="absolute left-[64%] top-[30%] z-10 w-[34%] rounded-[2.8cqw] bg-surface p-[2.4cqw] shadow-raised"
          >
            <span className="flex items-center gap-[1.4cqw] text-[2.3cqw] font-semibold uppercase tracking-[0.1em] text-ink-3">
              <span className="grid size-[5cqw] place-items-center rounded-full bg-tint-sky text-icon-sky">
                <Icon name="microphone-2" size={10} />
              </span>
              You said
            </span>
            <p className="mt-[1.4cqw] text-[3.3cqw] font-semibold leading-[1.25] text-ink">“{SHOWCASE.request}”</p>
          </motion.div>

          <motion.div
            style={{ scale: doneS, opacity: doneO }}
            className="absolute left-[46%] top-[73%] z-10 w-[39%] rounded-[2.8cqw] bg-surface p-[2.4cqw] shadow-raised"
          >
            <span className="inline-flex items-center gap-[1cqw] rounded-full bg-tint-mint px-[1.6cqw] py-[0.6cqw] text-[2.3cqw] font-semibold text-ink-success">
              <Icon name="tick-circle" size={10} />
              After
            </span>
            <p className="mt-[1.4cqw] font-serif text-[2.9cqw] leading-[1.4] text-ink">{SHOWCASE.after}</p>
          </motion.div>
        </div>
        <figcaption className="mx-[7%] mt-3 text-caption text-ink-2">
          A real edit from the example book <i>Dinner in Twenty</i>.
        </figcaption>
      </figure>

      <div className="relative z-10 px-2 md:px-0">
        <h2 id="editing-title" className="text-section font-bold text-ink">
          Change it by <span className="text-ink-sky">just asking.</span>
        </h2>
        <p className="mt-5 max-w-[38ch] text-body text-ink-2 md:text-body-l">
          Don&apos;t like a paragraph? Say so. Bindery rewrites the chapter and shows you before and after. The stories you told
          stay exactly as you told them.
        </p>
        <motion.div style={{ x: actX, opacity: actO }} className="mt-7 flex flex-wrap items-center gap-5">
          <a
            href="/b#example=dinner"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-inverse px-6 text-label-l font-medium text-ink-inverse transition-colors duration-fast hover:bg-inverse-hover"
          >
            Read an example book
            <Icon name="arrow-right" size={20} />
          </a>
          <a href="#top" className="inline-flex min-h-12 items-center gap-2.5 text-label font-medium text-ink hover:text-ink-sky">
            <span className="grid size-10 place-items-center rounded-full border border-line">
              <Icon name="magic-star" size={16} className="text-icon-sky" />
            </span>
            Start your own
          </a>
        </motion.div>
        <ul className="mt-9 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3">
          {TRUST.map((t, i) => (
            <motion.li
              key={t.text}
              style={{ opacity: trust[i], x: trustX[i] }}
              className="flex items-center gap-2 text-body-s text-ink-2"
            >
              <Icon
                name={t.icon}
                size={18}
                className={cn("shrink-0", ["text-icon-sky", "text-icon-accent", "text-icon-lilac"][i])}
              />
              {t.text}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
