import type { Metadata } from "next";
import Link from "next/link";
import { BookSection } from "@/components/system/book-samples";
import { ColourSection, IconSection, MotionSection, SpaceSection, TypeSection } from "@/components/system/foundations";
import { PrimitivesSection } from "@/components/system/primitives";
import { Code } from "@/components/system/section";
import { Lockup } from "@/components/ui/logo";

export const metadata: Metadata = { title: "Design system" };

const NAV = [
  { href: "#colour", label: "Colour" },
  { href: "#type", label: "Type scale" },
  { href: "#space", label: "Spacing, radius, shadow" },
  { href: "#motion", label: "Motion" },
  { href: "#icons", label: "Icons" },
  { href: "#components", label: "Primitives" },
  { href: "#book", label: "The book" },
];

/** The living style guide: every token and primitive rendered from the code itself, so it can't go stale. */
export default function DesignSystemPage() {
  return (
    <div className="mx-auto w-full max-w-studio px-3 pb-16 pt-4 sm:px-4 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-gutter lg:px-6 lg:pt-6">
      <aside className="lg:sticky lg:top-6 lg:h-max">
        <Link
          href="/"
          aria-label="Bindery home"
          className="inline-flex h-11 items-center rounded-full bg-surface px-4 shadow-soft"
        >
          <Lockup />
        </Link>
        <nav
          aria-label="Design system"
          className="mt-4 max-lg:mb-4 lg:rounded-xl lg:bg-surface/70 lg:p-2 lg:shadow-soft lg:backdrop-blur"
        >
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="flex h-9 items-center rounded-full px-3 text-label-s font-medium text-ink-2 transition-colors duration-fast hover:bg-muted hover:text-ink max-lg:bg-surface/70"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="flex min-w-0 flex-col gap-6">
        <header className="rounded-xl border border-line-subtle bg-surface p-5 shadow-card sm:p-panel md:p-10">
          <p className="text-overline font-semibold uppercase text-ink-accent">Bindery</p>
          <h1 className="mt-2 text-h1 font-semibold text-ink md:text-display">Design system</h1>
          <p className="mt-3 max-w-[40rem] text-body-l text-ink-2">
            The code is the design system. This page renders the tokens and components straight from it, so what you see here is
            what ships.
          </p>
          <dl className="mt-6 grid gap-3 text-body-s sm:grid-cols-3">
            <div className="rounded-lg bg-subtle p-4">
              <dt className="font-semibold text-ink">Tokens</dt>
              <dd className="mt-1 text-ink-2">
                <Code>src/app/globals.css</Code>
              </dd>
            </div>
            <div className="rounded-lg bg-subtle p-4">
              <dt className="font-semibold text-ink">Values for PDF and canvas</dt>
              <dd className="mt-1 text-ink-2">
                <Code>src/design/tokens.ts</Code>
              </dd>
            </div>
            <div className="rounded-lg bg-subtle p-4">
              <dt className="font-semibold text-ink">Components</dt>
              <dd className="mt-1 text-ink-2">
                <Code>src/components/ui</Code>
              </dd>
            </div>
          </dl>
        </header>
        <ColourSection />
        <TypeSection />
        <SpaceSection />
        <MotionSection />
        <IconSection />
        <PrimitivesSection />
        <BookSection />
      </main>
    </div>
  );
}
