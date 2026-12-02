import { Icon } from "@/components/ui/icon";
import { ICON_PATHS, type IconName } from "@/design/icons";
import { color, type ColorToken } from "@/design/tokens";
import { cn } from "@/lib/cn";
import { contrast, wcagLevel } from "./contrast";
import { rootTokens, rootValue, typeScale, utilityColor } from "./css-tokens";
import { MotionDemo } from "./motion-demo";
import { Code, Group, Section } from "./section";

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()) as ColorToken;
/** The final colour of a token: from tokens.ts (kept equal to the CSS by a unit test), else the raw CSS value. */
const valueOf = (name: string) => color[camel(name)] ?? rootValue(name);

const COLOR_GROUPS: { title: string; prefix: string; utility: string; hint: string }[] = [
  { title: "Background", prefix: "bg-", utility: "bg", hint: "Page, panels and buttons" },
  { title: "Tint", prefix: "tint-", utility: "bg", hint: "Soft hue fills — always with the same-hue border and icon" },
  { title: "Border", prefix: "border-", utility: "border", hint: "Lines and outlines" },
  { title: "Icon", prefix: "icon-", utility: "text", hint: "Icons take colour from currentColor" },
];

export function ColourSection() {
  return (
    <Section
      id="colour"
      kicker="Foundations"
      title="Colour"
      lead="Components use semantic tokens named for their role, never the raw palette underneath. The swatches below are the live CSS variables."
    >
      <Group title="Text" hint="Contrast is measured on the white surface (inverse: on the black fill)">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {rootTokens("text-").map(({ name }) => {
            const value = valueOf(name);
            const inverse = name === "text-inverse";
            const ratio = contrast(value, inverse ? color.bgInverse : color.bgSurface);
            const exempt = name === "text-disabled";
            return (
              <li key={name} className="flex items-center gap-3 rounded-lg border border-line-subtle p-2 pr-3">
                {/* A colour specimen, not content: the disabled grey is meant to sit below 4.5:1 (axe skips data-decorative). */}
                <span
                  aria-hidden
                  data-decorative
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-md font-serif text-h2 font-semibold",
                    inverse ? "bg-inverse" : "border border-line-subtle bg-surface",
                  )}
                  style={{ color: `var(--${name})` }}
                >
                  Aa
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-label-s font-semibold text-ink">text-{utilityColor(name)}</p>
                  <Code className="block truncate">
                    --{name} · {value}
                  </Code>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-caption font-semibold",
                    exempt
                      ? "bg-muted text-ink-2"
                      : ratio >= 4.5
                        ? "bg-tint-mint text-ink-success"
                        : "bg-tint-butter text-ink-warning",
                  )}
                >
                  {exempt ? "Disabled" : `${ratio.toFixed(1)} ${wcagLevel(ratio)}`}
                </span>
              </li>
            );
          })}
        </ul>
      </Group>

      {COLOR_GROUPS.map((g) => (
        <Group key={g.prefix} title={g.title} hint={g.hint}>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {rootTokens(g.prefix)
              .concat(g.prefix === "border-" ? rootTokens("focus-") : [])
              .map(({ name }) => {
                const utility = utilityColor(name);
                const value = valueOf(name);
                return (
                  <li key={name} className="flex items-center gap-3 rounded-lg border border-line-subtle p-2 pr-3">
                    <span
                      aria-hidden
                      className="size-12 shrink-0 rounded-md ring-1 ring-inset ring-ink/10"
                      style={{ background: `var(--${name})` }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-label-s font-semibold text-ink">
                        {utility ? `${g.utility}-${utility}` : `var(--${name})`}
                      </p>
                      <Code className="block truncate">
                        --{name}
                        {value.startsWith("#") && ` · ${value}`}
                      </Code>
                    </div>
                  </li>
                );
              })}
          </ul>
        </Group>
      ))}
    </Section>
  );
}

const px = (rem?: string) => {
  if (!rem) return "";
  if (rem.endsWith("rem")) return `${Math.round(parseFloat(rem) * 16 * 100) / 100}`;
  if (rem.startsWith("clamp")) return "fluid";
  return `×${rem}`;
};

const SAMPLE: Record<string, string> = {
  hero: "Bring an idea",
  section: "Leave with a book",
  display: "Dinner in Twenty",
};

/** How the app sets each size: headings bold-ish, running text regular, overlines in capitals. */
const WEIGHT: Record<string, string> = {
  hero: "font-bold",
  section: "font-bold",
  display: "font-semibold",
  h1: "font-semibold",
  h2: "font-semibold",
  h3: "font-semibold",
  "title-s": "font-bold",
  "label-l": "font-medium",
  label: "font-medium",
  "label-s": "font-medium",
  overline: "font-semibold uppercase",
  micro: "font-semibold",
  "book-title": "font-semibold",
  "book-chapter": "font-semibold",
  "book-title-s": "font-semibold",
  "book-quote": "italic",
  "book-subtitle": "italic",
};

export function TypeSection() {
  return (
    <Section
      id="type"
      kicker="Foundations"
      title="Type scale"
      lead={
        <>
          Plus Jakarta Sans for the interface, Newsreader for the book (<Code>book-*</Code> sizes). Each size carries its line
          height and tracking, so a component only writes <Code>text-h2</Code>. Sizes are in rem and grow with the root on large
          screens.
        </>
      }
    >
      <ul className="flex flex-col">
        {typeScale.map((t) => {
          const book = t.name.startsWith("book-");
          return (
            <li
              key={t.name}
              className="grid items-baseline gap-x-6 gap-y-1 border-b border-line-subtle py-4 last:border-0 md:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <div>
                <p className="text-label-s font-semibold text-ink">text-{t.name}</p>
                <Code>
                  {px(t.size)}
                  {t.lineHeight && ` / ${px(t.lineHeight)}`}
                  {t.letterSpacing && ` · ${t.letterSpacing}`}
                </Code>
              </div>
              <p
                className={cn("min-w-0 text-ink", book && "font-serif", WEIGHT[t.name])}
                style={{ fontSize: t.size, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing }}
              >
                {SAMPLE[t.name] ?? (book ? "Why twenty minutes is enough" : "Answer five short questions")}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** The owner's spacing ladder: Tailwind's 0.25rem steps, named by what they separate. */
const LADDER = [
  { step: "1", name: "tight", value: "0.25rem", use: "icon and its label" },
  { step: "2", name: "close", value: "0.5rem", use: "title and its line" },
  { step: "4", name: "related", value: "1rem", use: "items in one group" },
  { step: "8", name: "group", value: "2rem", use: "between groups" },
];

export function SpaceSection() {
  return (
    <Section
      id="space"
      kicker="Foundations"
      title="Spacing, radius, shadow"
      lead="Things that belong together sit visibly closer. Spacing uses Tailwind's 0.25rem steps; the studio's panels and layout widths have names."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <Group title="Spacing ladder">
          <ul className="flex flex-col gap-3">
            {LADDER.map((s) => (
              <li key={s.name} className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-center gap-4">
                <div>
                  <p className="text-label-s font-semibold text-ink">gap-{s.step}</p>
                  <Code>
                    {s.name} · {px(s.value)}px
                  </Code>
                </div>
                <div className="flex items-center gap-3">
                  <span aria-hidden className="h-3 shrink-0 rounded-xs bg-icon-sky" style={{ width: s.value }} />
                  <span className="text-body-s text-ink-3">{s.use}</span>
                </div>
              </li>
            ))}
            {rootTokens("space-").map(({ name, value }) => (
              <li key={name} className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-center gap-4">
                <div>
                  <p className="text-label-s font-semibold text-ink">{name === "space-gutter" ? "gap-gutter" : "p-panel"}</p>
                  <Code>
                    --{name} · {px(value)}px
                  </Code>
                </div>
                <div className="flex items-center gap-3">
                  <span aria-hidden className="h-3 shrink-0 rounded-xs bg-icon-accent" style={{ width: value }} />
                  <span className="text-body-s text-ink-3">
                    {name === "space-gutter" ? "between studio panels" : "inside a studio panel"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Group>

        <Group title="Layout">
          <ul className="flex flex-col gap-3">
            {rootTokens("layout-").map(({ name, value }) => {
              const utility = name === "layout-panel-height" ? "h-panel" : `max-w-${name.slice("layout-".length)}`;
              return (
                <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-label-s font-semibold text-ink">{utility}</p>
                  <Code>{value}</Code>
                </li>
              );
            })}
          </ul>
        </Group>
      </div>

      <Group title="Radius">
        <ul className="flex flex-wrap gap-4">
          {rootTokens("radius-").map(({ name, value }) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <span
                aria-hidden
                className="size-20 border border-line-strong bg-muted"
                style={{ borderRadius: `var(--${name})` }}
              />
              <p className="text-label-s font-semibold text-ink">rounded-{name.slice("radius-".length)}</p>
              <Code>{px(value)}px</Code>
            </li>
          ))}
        </ul>
      </Group>

      <Group title="Shadow" hint="Cool, low shadows: panels float a little, covers more">
        <ul className="grid grid-cols-2 gap-6 rounded-lg bg-subtle p-6 sm:grid-cols-3 lg:grid-cols-5">
          {rootTokens("shadow-").map(({ name }) => (
            <li key={name} className="grid h-24 place-items-center rounded-lg bg-surface" style={{ boxShadow: `var(--${name})` }}>
              <span className="text-label-s font-semibold text-ink">shadow-{name.slice("shadow-".length)}</span>
            </li>
          ))}
        </ul>
      </Group>
    </Section>
  );
}

export function MotionSection() {
  return (
    <Section
      id="motion"
      kicker="Foundations"
      title="Motion"
      lead={
        <>
          Three durations and one easing curve, the same in CSS (<Code>duration-base ease-out</Code>) and in Motion (
          <Code>DUR.base, EASE_OUT</Code> from src/design/motion.ts). Only transform and opacity animate. With reduced motion on,
          everything moves instantly.
        </>
      }
    >
      <MotionDemo
        durations={rootTokens("dur-").map((d) => ({ name: d.name.slice("dur-".length), value: d.value }))}
        easings={rootTokens("ease-").map((e) => ({ name: e.name, value: e.value }))}
      />
    </Section>
  );
}

export function IconSection() {
  const names = Object.keys(ICON_PATHS) as IconName[];
  return (
    <Section
      id="icons"
      kicker="Foundations"
      title="Icons"
      lead={
        <>
          {names.length} Vuesax Bulk icons. Colour comes from currentColor; inside buttons the back layer is lighter (
          <Code>soft</Code>: 18% on light, 30% on dark).
        </>
      }
    >
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
        {names.map((name) => (
          <li key={name} className="flex flex-col items-center gap-2 rounded-lg bg-subtle px-2 py-4 text-icon">
            <Icon name={name} size={24} />
            <Code className="max-w-full truncate">{name}</Code>
          </li>
        ))}
      </ul>
    </Section>
  );
}
