import Image from "next/image";
import { ART_TONE, MOODS } from "@/content/catalog";
import { cn } from "@/lib/cn";
import type { MoodId } from "@/lib/types";

export type CoverLayout = "art" | "orbit" | "bands" | "type";

export const LAYOUT_NAMES: Record<CoverLayout, { name: string; hint: string }> = {
  art: { name: "Illustrated", hint: "Picture + title" },
  orbit: { name: "Orbit", hint: "Shapes" },
  bands: { name: "Stripes", hint: "Typographic" },
  type: { name: "Big type", hint: "Typographic" },
};

/** Three covers within the chosen mood. Example books lead with their illustration. */
export function coverLayouts(hasArt: boolean): CoverLayout[] {
  return hasArt ? ["art", "bands", "type"] : ["orbit", "bands", "type"];
}

export interface CoverProps {
  title: string;
  subtitle?: string;
  kicker: string;
  author: string;
  mood: MoodId;
  layout: CoverLayout;
  art?: string;
  brightness?: number;
  titleScale?: number;
  seed?: number;
  className?: string;
  /** Small covers (thumbnails) skip the subtitle and kicker for legibility at 64–100 px. */
  compact?: boolean;
  priority?: boolean;
  sizes?: string;
}

/**
 * A book cover drawn with real type over art or shapes (AI images garble text — research insight #12).
 * Sizes are in container units, so the same cover works as a 64 px thumbnail and a full page.
 */
export function Cover({
  title,
  subtitle,
  kicker,
  author,
  mood,
  layout,
  art,
  brightness = 0,
  titleScale = 1,
  seed = 0,
  className,
  compact,
  priority,
  sizes = "400px",
}: CoverProps) {
  const p = MOODS[mood].palette;
  const light = 1 + brightness * 0.1;
  const len = title.length;
  // Long titles step down so they never overflow; titleScale comes from the cover chat ("bigger title").
  const base = (len > 48 ? 8 : len > 34 ? 9.5 : len > 22 ? 11.5 : 14) * titleScale;
  const authorText = author.trim();

  const shell = cn(
    "@container relative isolate aspect-[2/3] overflow-hidden text-left rounded-[3%_6%_6%_3%/2%_4%_4%_2%] select-none",
    className,
  );
  // A thin spine shadow on the left edge makes it read as a printed book.
  const spine = (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[4%] bg-gradient-to-r from-black/25 via-black/5 to-transparent"
    />
  );

  if (layout === "art" && art) {
    const tone = ART_TONE[art] ?? "light";
    const ink = tone === "dark" ? "#2a1a12" : "#fbf7f0";
    return (
      <div className={shell} role="img" aria-label={authorText ? `Cover: ${title} by ${authorText}` : `Cover: ${title}`}>
        <Image
          src={art}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="-z-10 object-cover"
          style={{ filter: `brightness(${light}) saturate(${1 + brightness * 0.05})` }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[55%]"
          style={{
            background:
              tone === "dark"
                ? "linear-gradient(to bottom, rgb(250 243 233 / .85), rgb(250 243 233 / 0))"
                : "linear-gradient(to bottom, rgb(8 14 28 / .55), rgb(8 14 28 / 0))",
          }}
        />
        <div className="flex h-full flex-col p-[10%] pt-[11%]" style={{ color: ink }}>
          {!compact && <p className="font-sans text-[3.4cqw] font-semibold uppercase tracking-[0.18em] opacity-80">{kicker}</p>}
          <p
            className="mt-[3%] font-serif font-semibold leading-[0.95] tracking-[-0.02em] text-balance"
            style={{ fontSize: `${base}cqw` }}
          >
            {title}
          </p>
          <p
            className="mt-auto font-sans text-[3.4cqw] font-semibold uppercase tracking-[0.16em]"
            style={{ textShadow: tone === "light" ? "0 1px 8px rgb(0 0 0 / .4)" : undefined }}
          >
            {authorText}
          </p>
        </div>
        {spine}
      </div>
    );
  }

  const bg = layout === "type" ? p.c : layout === "bands" ? p.bg : p.paper;
  const ink = layout === "orbit" ? p.ink : p.paper;
  const filter = `brightness(${light})`;
  const shift = (seed % 3) * 9;

  return (
    <div className={shell} role="img" aria-label={authorText ? `Cover: ${title} by ${authorText}` : `Cover: ${title}`}>
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: bg, filter }}>
        {layout === "orbit" && (
          <>
            <span
              className="absolute aspect-square w-[72%] rounded-full"
              style={{ background: p.a, right: `${-16 + shift}%`, bottom: `${-4 + shift / 2}%` }}
            />
            <span
              className="absolute aspect-square w-[30%] rounded-full"
              style={{ background: p.b, left: `${10 + shift}%`, bottom: "8%" }}
            />
            <span
              className="absolute aspect-square w-[12%] rounded-full"
              style={{ background: p.c, right: `${20 - shift / 2}%`, top: "58%" }}
            />
          </>
        )}
        {layout === "bands" && (
          <div className="absolute inset-x-0 bottom-[16%] flex flex-col gap-[2.2cqw]">
            {[p.a, p.b, p.c]
              .slice(seed % 3)
              .concat([p.a, p.b, p.c].slice(0, seed % 3))
              .map((c, i) => (
                <span key={i} className="block h-[5.5cqw]" style={{ background: c }} />
              ))}
          </div>
        )}
        {layout === "type" && (
          <span
            className="absolute -bottom-[8%] -right-[6%] font-serif text-[78cqw] font-bold leading-none opacity-[0.14]"
            style={{ color: p.paper }}
          >
            {title.charAt(0)}
          </span>
        )}
      </div>
      <div className="flex h-full flex-col p-[10%] pt-[11%]" style={{ color: ink, filter }}>
        {!compact && <p className="font-sans text-[3.4cqw] font-semibold uppercase tracking-[0.18em] opacity-75">{kicker}</p>}
        <p
          className="mt-[3%] font-serif font-semibold leading-[0.95] tracking-[-0.02em] text-balance"
          style={{ fontSize: `${layout === "type" ? base * 1.18 : base}cqw` }}
        >
          {title}
        </p>
        {!compact && subtitle && layout !== "type" && (
          <p className="mt-[5%] font-serif text-[4.6cqw] italic leading-snug opacity-80">{subtitle}</p>
        )}
        <p className="mt-auto font-sans text-[3.4cqw] font-semibold uppercase tracking-[0.16em]">{authorText}</p>
      </div>
      {spine}
    </div>
  );
}
