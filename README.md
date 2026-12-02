# Bindery — bring an idea, leave with a book

A desktop web tool that takes someone with no writing or design skills from a rough idea to a finished, illustrated eBook they are proud to share. Designed and built by Dmytro Chornohor for the Contrast UX *Product Design Builder* home assignment, with AI as a design and engineering partner.

**[Open the live prototype →](https://bindery-flax.vercel.app)** · [How I worked with AI](docs/process.md) · [Research](docs/research.md) · [Design system, live](https://bindery-flax.vercel.app/system) · [All docs](docs/README.md)

![Bindery home page: "Bring an idea. Leave with a book." next to a wall of illustrated covers](docs/readme/home.jpg)

## Reviewing this? Start here

**10 minutes**

1. **Try it with your own idea (4 min).** [Open the prototype](https://bindery-flax.vercel.app), press *Start your book*, pick the kind of book (or let it be picked from your idea) and type any topic of your own rather than picking an example. Then: *Continue* through four short steps → *Write my book* → pick a cover → in the chapter editor type *"make it simpler and add an example"* → keep or revert the change → *Finish book* → open the share link and press *Listen*.
   The **Demo** button in the bottom corner triggers every failure on demand (a failed chapter, going offline, a failed edit, a failed PDF) and *Skip wait*.
2. **Read how I worked (4 min):** [`docs/process.md`](docs/process.md), my method, where AI sped me up, where it fell short, and where my own judgment took over.
3. **Skim the decisions (2 min):** [Key decisions](#key-decisions-and-the-evidence-behind-them) below, each with the evidence that drove it.

**30 minutes:** the research trail, [`research.md`](docs/research.md) → [`insights-to-decisions.md`](docs/insights-to-decisions.md) (21 insights traced to the screens they shaped) → [`product-strategy.md`](docs/product-strategy.md) (problem, bets, cuts, how we'd measure success) → [usability results](docs/usability-test-plan.md#results--december-1-2026). Then the system: [`/system`](https://bindery-flax.vercel.app/system) and the [architecture](#under-the-hood). The full, step-by-step log is [`process-log.md`](docs/process-log.md).

## Why not just ask ChatGPT?

That is what a non-writer will try first, so it is the bar. A chat gives you text; Bindery gives you a book:

- **It knows what to ask.** You pick the kind of book first (guide, reference, novel, children's story, memoir) and the genre shapes every chapter; then one question at a time, with examples.
- **The book holds together.** An outline you approve, then chapters written against it, instead of a long conversation that drifts and gets cut off.
- **You change one thing, and see it.** Per-chapter edits as *Before / After*, never a silent rewrite of everything.
- **It ends as a book, not a document.** A designed cover, chapters laid out with the page numbers they will print on, a PDF, a link, and the book read aloud.

The full comparison, and how we would test the bet: [product strategy](docs/product-strategy.md#the-real-alternative-a-chat-window).

## The experience

<table>
  <tr>
    <td width="50%"><img src="docs/readme/interview.jpg" alt="Idea step: five genre cards (guide, reference, novel, children's story, memoir) with novel sub-genres, above the idea field"><br><br><b>The kind of book comes first.</b> Five genres, and sub-genres for a novel; the genre shapes every chapter. Pick it first, or type the idea and it is picked for you. Then one question at a time, with examples.</td>
    <td width="50%"><img src="docs/readme/cover.jpg" alt="Cover step with three illustrated food covers for a baking guide"><br><br><b>A cover that feels designed.</b> Illustrated covers that match a recognisable topic, or the book's mood; <i>3 new covers</i> brings other moods, and a chat takes "brighter" or "bigger title".</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/compare.jpg" alt="Chapter editor showing Before / After with the changed paragraph highlighted"><br><br><b>Control without starting over.</b> Every change arrives as <i>Before / After</i>, the changed paragraphs are marked, and you choose what to keep. Each chapter shows the pages it will print on.</td>
    <td width="50%"><img src="docs/readme/done.jpg" alt="Done screen: the finished cover, Download PDF and a share link"><br><br><b>Finish, download, share.</b> A PDF built in the browser and a link that carries the whole book; no account needed.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/reader.jpg" alt="Shared reader page reading the book aloud with a small player at the bottom"><br><br><b>A reader for the people you share with.</b> It works on any phone and can read the book aloud, following along paragraph by paragraph.</td>
    <td width="50%"><img src="docs/readme/system.jpg" alt="The /system page rendering colour tokens and type scale from the code"><br><br><b>The design system lives in the code.</b> <code>/system</code> renders every token and component from the same source the app uses.</td>
  </tr>
</table>

## How this maps to your criteria

| Criterion | Where to see it |
|---|---|
| **Visual design & craft** | The prototype itself; 33 cover illustrations in one style, each with a title colour fitted to the picture; fluid scaling from 375 px phones to 3440 px monitors; [`/system`](https://bindery-flax.vercel.app/system) |
| **Usability** | One question per screen, examples everywhere, an outline check before writing, *Before / After* on every change. [Five usability sessions](docs/usability-test-plan.md#results--december-1-2026); axe accessibility checks on every main screen; full keyboard support, including arrow keys in choice groups |
| **Product thinking** | [Key decisions](#key-decisions-and-the-evidence-behind-them) and [deliberate cuts](docs/product-strategy.md); success metrics wired to real events in the code ([measuring success](docs/product-strategy.md#measuring-success-after-launch)) |
| **Process & AI fluency** | [`docs/process.md`](docs/process.md): my method, written rules for the AI, independent AI reviewers in the role of a hiring reviewer, QA and a staff engineer, and what I changed because of them |
| **Research** | Desk research with sources, a [hands-on first-run teardown](docs/research.md#13-hands-on-first-run-december-1-2026) of three competitors, five usability sessions, and an [insight → decision map](docs/insights-to-decisions.md) |
| **Build quality** | End to end on [Vercel](https://bindery-flax.vercel.app); every failure is recoverable and can be triggered from the Demo panel; 184 unit tests (112 behavioural, 72 generated token checks) and 57 browser tests run in CI on every push |
| **Completeness** | Every requirement in the brief, mapped to a screen [below](#every-requirement-in-the-brief) |
| **Innovation** | The whole book lives inside the share link (no server); the author's own stories go into the book word for word; *Listen*; voice typing with an honest fallback; coaching instead of a fake "done" for vague requests |

## Key decisions, and the evidence behind them

1. **The kind of book first.** A guide needs steps, a reference needs entries, a novel needs a hero and a plot, a memoir needs your own life. So the first step asks for the genre (with sub-genres for a novel), and the genre decides the template, chapters, titles, cover and the questions that follow. To keep the start effortless, the genre is picked from the idea if you type first.
2. **An interview that builds the book, not a blank editor or a single prompt.** I chose it from three flow options. Overwhelm is the most common complaint from first-time authors, and generic text is the most common complaint about AI book tools. One question at a time collects enough context without feeling like a form ([flow options](docs/design-history/flow.md)).
3. **No sign-up.** I decided this on day 1, during my walkthrough of every screen: accounts don't prove the experience the brief asks about ([v3 decisions](docs/design-history/product-v3.md)). Bindery shows the outline, the cover and the first chapter with no account. A hands-on run through three competitors later confirmed the bet: all three ask for an account or payment before showing anything ([teardown](docs/research.md#13-hands-on-first-run-december-1-2026)). If accounts come later, they should be asked for at save or share, not at the door, and with no pressure tactics such as countdowns.
4. **Check the outline before writing.** Structure is the cheapest thing to fix before a long generation; the best AI tools show the plan first.
5. **Every AI change is shown, never claimed.** "It said it changed it but didn't" is a trust killer in competitor reviews. Every edit is a *Before / After* with the changed paragraphs marked, and vague requests ("make it better") get coaching instead of a fake "done".
6. **A failure is a chapter state, not a book state.** A failed chapter can be retried or left out while the rest keeps writing; offline pauses and resumes by itself; nothing is lost on a reload.
7. **The cover reflects the book.** Drawn illustrations, not text swapped into a template. For a topic of your own, the covers match a recognisable subject (food, money, the sea, bedtime) or else the book's mood, and a cover from another mood sets the book's colours.
8. **The author's own words stay theirs.** A story from *Your touch* goes into the right chapter word for word, as "From the author".
9. **Cut on purpose.** EPUB, accounts, whole-book chat, a rich-text editor and real AI calls were cut and the reasons written down ([priorities](docs/product-strategy.md)). I also removed an animation I had asked for once it made the main button harder to press.

## Every requirement in the brief

| The brief asks that users can… | In Bindery |
|---|---|
| Understand the tool and start quickly | Home page with one action and "5–20 minutes"; a half-finished book can be continued or deleted |
| Describe the book: topic, theme, audience | *Idea* and *Details* steps: the kind of book (five genres), topic, readers or main character, outcome, mood (as pictures), length with real page counts |
| Give the book a title | Suggested titles, or your own; title, subtitle and author can be fixed after writing too |
| Understand what's happening during generation | Chapters are written one by one with a status and seconds left; finished chapters can be read right away |
| Review the cover, the structure and a full section | Cover choice, an outline with pages per chapter, every chapter in full with the page numbers it will print on, in three book styles, and read aloud |
| Make a meaningful adjustment | Chapter editor by text or voice, quick edits, *Before / After*, hand edits of the text, outline reordering |
| Finalize, download and share | A finish check, a PDF with the brand fonts and art, a share link, a reader page |
| Feel effortless for first-timers | One question per screen, examples, a progress line, autosave |
| Stay confident during generation | The book assembles in view, with something to read and do while it writes |
| Control the result without starting over | Outline edits, per-chapter edits, a book style switch, title fixes |
| Recover from errors and unclear input | Failed chapter, offline, failed PDF, blocked microphone, broken link, vague request: each has its own recovery |
| A cover that feels designed | Drawn covers for every book; title colour fitted to each picture |
| A small design system, applied consistently | Three tiers of tokens, shared primitives, one colour source for the app and the PDF ([docs](docs/design-system.md), [live](https://bindery-flax.vercel.app/system)) |

## What is real and what is simulated

There is no AI model behind the prototype, by design: the brief asks for a simulated experience.

- **Real:** autosave, voice typing (the browser's own speech recognition), the PDF (built in the browser), the share link, the reader and reading aloud (the browser's own speech synthesis).
- **Simulated:** four example books (two guides, two stories) are written in full. Any other idea uses a guide or story template that fills in your topic, readers, goal or hero. Edits are rule-based (shorter, simpler, more examples, add an illustration, add your story, remove a part, cover brightness and title size).

**Known limitations.** A topic of your own gets chapter text from its genre's template (with its own opening for each novel sub-genre), and its covers match only broad subjects (food, money, the sea, bedtime) or the mood, not the exact topic. Only *Dinner in Twenty* has chapter illustrations and a longer Long. English only: the usability participants needed a translation, so the interface in the user's language is the first thing to build after launch. No EPUB: PDF and a link, with a panel that explains what stores need.

## Under the hood

```mermaid
flowchart TB
  design["Design system<br/>src/design"] --> book["Book domain<br/>src/lib/book"] --> draft["Draft actions<br/>src/lib/draft"] --> store["Store<br/>dispatch"] --> ui["Screens<br/>src/components"]
  design --> ui
```

- **Layers point one way:** design system → pure domain → interface. Every change to a book is a named, pure, unit-tested action that components only dispatch; no screen holds business logic.
- **Design system in code:** primitives → semantic tokens → Tailwind theme in [`globals.css`](src/app/globals.css). The PDF and canvas read the same values from [`src/design/tokens.ts`](src/design/tokens.ts), and a test stops the two from drifting.
- **Quality:** TypeScript strict, including unchecked index access; ESLint with zero warnings; 184 unit tests (112 behavioural, plus 72 generated checks that keep colour tokens and type sizes in sync) and 57 Playwright tests (happy path, every error path, autosave, a custom topic end to end, PDF output, axe on every main screen, 375–3440 px layouts), also passing on Safari's engine (`npm run test:e2e:safari`); reduced motion respected; CI on every push.

**Stack:** Next.js 16 (App Router, static pages) · React 19 · TypeScript · Tailwind CSS 4 · Radix + Motion · Zustand · @react-pdf/renderer · lz-string · Vitest · Playwright · axe-core.

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:all    # format, lint, types
npm run test:unit    # domain, persistence, tokens, share link
npm run test:e2e     # flows, error paths, accessibility, responsive
npm run test:e2e:safari  # the same suite on WebKit (Safari's engine)
```

| Path | What |
|---|---|
| `src/app` | Routes: `/` home, `/create` studio, `/b` shared reader, `/system` design system |
| `src/components` | `ui` primitives · `studio` (interview, cover, book, done) · `book` (cover and chapter renderers) · `reader` · `system` |
| `src/lib/book` | The book domain and simulated AI |
| `src/lib/draft` | The book being made: model, actions, selectors, persistence |
| `src/design` | Tokens, icons and motion for code that can't read CSS |
| `src/content` | The written books, templates and catalogues |
| `docs/` | Process, research, strategy, usability, design system ([reading guide](docs/README.md)) |

Illustrations were generated with AI image models for this prototype; icons are the free Vuesax Bulk set; fonts are Newsreader and Plus Jakarta Sans (OFL).
