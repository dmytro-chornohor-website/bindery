import Image from "next/image";
import Link from "next/link";
import { Cover } from "@/components/book/cover";
import { Icon, type IconName } from "@/components/ui/icon";
import { Lockup } from "@/components/ui/logo";
import { StartActions } from "@/components/welcome/start-actions";

const BENEFITS: { icon: IconName; title: string; text: string; box: string; iconCls: string }[] = [
  {
    icon: "timer",
    title: "5–20 minutes",
    text: "from idea to finished book",
    box: "bg-tint-peach border-line-peach",
    iconCls: "text-icon-accent",
  },
  {
    icon: "lamp-on",
    title: "Your words inside",
    text: "your stories, typed or spoken",
    box: "bg-tint-lilac border-line-lilac",
    iconCls: "text-icon-lilac",
  },
  {
    icon: "document-download",
    title: "PDF + share link",
    text: "download, send, publish",
    box: "bg-tint-mint border-line-mint",
    iconCls: "text-icon-success",
  },
];

const EXAMPLES = [
  {
    id: "dinner",
    title: "Dinner in Twenty",
    kicker: "A weeknight guide",
    art: "/images/cover-dinner.jpg",
    mood: "warm" as const,
    what: "A 6-chapter cooking guide for busy parents",
  },
  {
    id: "lighthouse",
    title: "The Last Lighthouse",
    kicker: "A novel",
    art: "/images/cover-lighthouse.jpg",
    mood: "dark" as const,
    what: "A short literary novel about a letter that came forty years late",
  },
  {
    id: "kite",
    title: "Pip and the Moon Kite",
    kicker: "A bedtime story",
    art: "/images/cover-kite.jpg",
    mood: "playful" as const,
    what: "A read-aloud story for ages 4–8",
  },
];

const HOW: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "message-question",
    title: "Answer five questions",
    text: "Your idea, who it's for, a story only you can tell, a title, the chapters.",
  },
  { icon: "gallery", title: "Pick a cover", text: "Three designs in your mood. Ask for changes in plain words." },
  {
    icon: "book",
    title: "Watch it being written",
    text: "Read each chapter as soon as it's ready, and change it by talking or typing.",
  },
  { icon: "send-2", title: "Share it", text: "Download a PDF or send a link that opens on any phone." },
];

export default function Welcome() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1440px] flex-col px-4 pb-10 md:px-12">
      <header className="flex h-[76px] items-center justify-between">
        <Link href="/" aria-label="Bindery home">
          <Lockup />
        </Link>
        <nav aria-label="Main" className="flex gap-6 text-body text-ink-2">
          <a href="#examples" className="hover:text-ink">
            Example books
          </a>
          <a href="#how" className="hover:text-ink">
            How it works
          </a>
        </nav>
      </header>

      <main>
        <section className="grid gap-4 md:gap-6 xl:min-h-[calc(100dvh-108px)] xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center rounded-xl border border-line-subtle bg-surface p-6 shadow-card sm:p-8 md:p-14">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-line-peach bg-tint-peach px-3 py-1 text-label-s font-medium text-ink-accent">
              <Icon name="magic-star" size={16} className="text-icon-accent" />
              Your AI book studio
            </p>
            <h1 className="mt-6 text-[clamp(40px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              Bring an idea.
              <br />
              Leave with a book.
            </h1>
            <p className="mt-6 max-w-[600px] text-body-l text-ink-2">
              Answer a few questions and Bindery writes your book, designs the cover and hands you a PDF and a link to share. No
              writing or design skills needed.
            </p>
            <div className="mt-10">
              <StartActions />
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {BENEFITS.map((b) => (
                <li key={b.title} className={`rounded-lg border p-4 ${b.box}`}>
                  <span className="grid size-10 place-items-center rounded-md bg-surface shadow-soft">
                    <Icon name={b.icon} size={20} className={b.iconCls} />
                  </span>
                  <p className="mt-4 text-label font-medium text-ink">{b.title}</p>
                  <p className="text-body-s text-ink-2">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[440px] overflow-hidden rounded-xl md:min-h-[520px]">
            <Image
              src="/images/hero-writer.jpg"
              alt="Illustration: a woman writing in a notebook at a sunny desk"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <a
              href="#examples"
              className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-lg bg-surface p-4 shadow-raised"
            >
              <span>
                <span className="block text-label font-medium text-ink">Made with Bindery</span>
                <span className="block text-body-s text-ink-sky group-hover:underline">See what you&apos;ll get →</span>
              </span>
              <span className="flex gap-3">
                {EXAMPLES.map((e) => (
                  <Cover
                    key={e.id}
                    compact
                    title={e.title}
                    kicker={e.kicker}
                    author="Bindery"
                    mood={e.mood}
                    layout="art"
                    art={e.art}
                    className="w-14 shadow-card transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:-translate-y-0.5"
                    sizes="56px"
                  />
                ))}
              </span>
            </a>
          </div>
        </section>

        <section id="how" aria-labelledby="how-title" className="mt-16 scroll-mt-6">
          <h2 id="how-title" className="text-h1 font-semibold text-ink">
            How it works
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {HOW.map((h, i) => (
              <li key={h.title} className="rounded-xl border border-line-subtle bg-surface p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-md bg-tint-sky text-icon-sky">
                    <Icon name={h.icon} size={20} />
                  </span>
                  <span className="text-overline font-semibold text-ink-3">STEP {i + 1}</span>
                </div>
                <p className="mt-5 text-h3 font-semibold text-ink">{h.title}</p>
                <p className="mt-1 text-body text-ink-2">{h.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="examples" aria-labelledby="examples-title" className="mt-16 scroll-mt-6">
          <h2 id="examples-title" className="text-h1 font-semibold text-ink">
            Example books
          </h2>
          <p className="mt-2 text-body-l text-ink-2">Finished books, exactly as a friend would open them from a shared link.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {EXAMPLES.map((e) => (
              <li key={e.id}>
                <a
                  href={`/b#example=${e.id}`}
                  className="group flex items-center gap-5 rounded-xl border border-line-subtle bg-surface p-5 shadow-soft transition-shadow duration-[var(--dur-base)] hover:shadow-card"
                >
                  <Cover
                    title={e.title}
                    kicker={e.kicker}
                    author="Bindery"
                    mood={e.mood}
                    layout="art"
                    art={e.art}
                    className="w-24 shrink-0 shadow-card"
                    sizes="96px"
                  />
                  <span>
                    <span className="block font-serif text-[22px] font-semibold leading-7 text-ink">{e.title}</span>
                    <span className="mt-1 block text-body-s text-ink-2">{e.what}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-label-s font-medium text-ink-sky group-hover:underline">
                      Read it <Icon name="arrow-right" size={16} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-body-s text-ink-3">
        <p>Bindery is a design prototype. Books are simulated — no real AI runs here.</p>
        <p>Your draft stays in this browser.</p>
      </footer>
    </div>
  );
}
