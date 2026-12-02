import Link from "next/link";
import { Lockup } from "@/components/ui/logo";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { CoverStrip } from "@/components/welcome/cover-strip";
import { EditShowcase } from "@/components/welcome/edit-showcase";
import { Features } from "@/components/welcome/features";
import { Hero } from "@/components/welcome/hero";
import { wrap } from "@/components/welcome/layout";
import { People } from "@/components/welcome/people";
import { stripCovers, wallColumns } from "@/content/home";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "#features", label: "How it works" },
  { href: "#covers", label: "Covers" },
  { href: "#people", label: "Who it's for" },
];

export default function Welcome() {
  return (
    // Smooth scrolling and the hidden page scrollbar belong to the landing page only; the studio and reader scroll normally.
    <SmoothScroll>
      <div id="top" data-home className="relative overflow-x-clip">
        <a
          href="#main"
          className="fixed left-2 top-2 z-50 -translate-y-[150%] rounded-md bg-surface px-4 py-3 text-label font-medium shadow-raised focus:translate-y-0"
        >
          Skip to content
        </a>
        <header className={cn(wrap, "absolute inset-x-0 top-0 z-20 flex h-[4.75rem] items-center justify-between gap-6")}>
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
          <CoverStrip covers={stripCovers()} />
          <EditShowcase />
          <People />
        </main>

        <footer
          className={cn(wrap, "flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-ink/10 pb-6 pt-7")}
        >
          <div>
            <Link href="/" aria-label="Bindery home">
              <Lockup />
            </Link>
            <p className="mt-2 text-body-s text-ink-2">Bring an idea. Leave with a book.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 text-body-s text-ink-2">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="grid min-h-11 items-center hover:text-ink-sky">
                {n.label}
              </a>
            ))}
            <Link href="/system" className="grid min-h-11 items-center hover:text-ink-sky">
              Design system
            </Link>
          </nav>
          <p className="basis-full text-caption text-ink-2">
            Bindery is a design prototype. Books are simulated: no real AI runs here. Your draft stays in this browser.
          </p>
        </footer>
      </div>
    </SmoothScroll>
  );
}
