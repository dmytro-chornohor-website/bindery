"use client";

import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import { FEATURES } from "@/content/home";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media";
import { wrap } from "./layout";

const TONE = { sky: "bg-icon-sky", lilac: "bg-icon-lilac", accent: "bg-icon-accent" } as const;

export function Features() {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className={cn(wrap, "flex min-h-svh scroll-mt-6 flex-col justify-center py-[clamp(4rem,12vh,9rem)]")}
    >
      <h2 id="features-title" className="sr-only">
        How Bindery works
      </h2>
      <motion.ul
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -18% 0px" }}
        transition={{ staggerChildren: 0.13 }}
        className="grid gap-8 md:grid-cols-3 md:gap-[clamp(1.5rem,5.8vw,5.625rem)]"
      >
        {FEATURES.map((f) => (
          <motion.li
            key={f.title}
            variants={{ hidden: { opacity: 0, x: wide ? 28 : 12 }, shown: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
            className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-1 md:block"
          >
            <motion.span
              variants={{ hidden: { scale: 0.55 }, shown: { scale: 1 } }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className={cn(
                "row-span-2 grid size-12 place-items-center rounded-full text-ink-inverse shadow-card md:mb-6 md:size-[3.625rem]",
                TONE[f.tone],
              )}
            >
              <Icon name={f.icon} size={28} className="icon-soft-dark" />
            </motion.span>
            <h3 className="text-h3 font-bold tracking-[-0.025em] text-ink md:max-w-[18ch] md:text-[1.1875rem] md:leading-6">
              {f.title}
            </h3>
            <p className="text-body-s text-ink-2 md:mt-3 md:max-w-[32ch] md:text-body">{f.text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
