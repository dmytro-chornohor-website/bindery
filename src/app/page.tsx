import Link from "next/link";
import { Lockup } from "@/components/ui/logo";
import { CoverStrip } from "@/components/welcome/cover-strip";
import { EditShowcase } from "@/components/welcome/edit-showcase";
import { Features } from "@/components/welcome/features";
import { Hero } from "@/components/welcome/hero";
import { wrap } from "@/components/welcome/layout";
import { People } from "@/components/welcome/people";
import { stripLanes, wallColumns } from "@/content/home";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "#features", label: "How it works" },
  { href: "#covers", label: "Covers" },
  { href: "#people", label: "Who it's for" },
];

export default function Welcome() {
  return (
    <div
      id="top"
      className="mx-auto my-2 w-[calc(100%-1rem)] overflow-x-clip rounded-xl bg-surface shadow-raised md:my-4 md:w-[calc(100%-2rem)] lg:my-7 lg:w-[min(100rem,calc(100%-3.5rem))] lg:rounded-2xl"
    >
      <a
        href="#main"
        className="fixed left-2 top-2 z-50 -translate-y-[150%] rounded-md bg-surface px-4 py-3 text-label font-medium shadow-raised focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className={cn(wrap, "relative z-20 flex h-[4.75rem] items-center justify-between gap-6 bg-surface")}>
        <Link href="/" aria-label="Bindery home">
          <Lockup />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-label-s font-semibold text-ink md:gap-8">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              className={cn("grid min-h-11 items-center hover:text-ink-sky", i > 0 && "max-sm:hidden")}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <Hero columns={wallColumns()} />
        <Features />
        <CoverStrip lanes={stripLanes()} />
        <EditShowcase />
        <People />
      </main>

      <footer className={cn(wrap, "flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-line pb-6 pt-7")}>
        <div>
          <Link href="/" aria-label="Bindery home">
            <Lockup />
          </Link>
          <p className="mt-2 text-body-s text-ink-3">Bring an idea. Leave with a book.</p>
        </div>
        <nav aria-label="Footer" className="flex gap-6 text-body-s text-ink-2">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="grid min-h-11 items-center hover:text-ink-sky">
              {n.label}
            </a>
          ))}
        </nav>
        <p className="basis-full text-caption text-ink-3">
          Bindery is a design prototype. Books are simulated: no real AI runs here. Your draft stays in this browser.
        </p>
      </footer>
    </div>
  );
}
