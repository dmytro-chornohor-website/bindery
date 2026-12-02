# Bindery — bring an idea, leave with a book

A desktop web prototype of an AI eBook builder for people with no writing or design skills. Answer five short questions, pick a cover, watch the book being written chapter by chapter, change anything by talking or typing, then download a PDF or share a link that opens on any phone.

Built for the Contrast UX *Product Design Builder* home assignment.

- **Live prototype:** https://bindery-flax.vercel.app
- **Process — how the work used AI:** [`docs/process.md`](docs/process.md) (the short version) · full log in [`docs/process-log.md`](docs/process-log.md)
- **Usability tests:** five people went through the prototype; results and plan in [`docs/usability-test-plan.md`](docs/usability-test-plan.md)
- **Research:** [`docs/research.md`](docs/research.md) · [`docs/insights-to-decisions.md`](docs/insights-to-decisions.md) · [`docs/product-strategy.md`](docs/product-strategy.md)
- **Design system:** live at [`/system`](https://bindery-flax.vercel.app/system) (every token and component rendered from the code). Tokens in [`src/app/globals.css`](src/app/globals.css) (values for the PDF and canvas in [`src/design/tokens.ts`](src/design/tokens.ts), kept equal by a unit test), primitives in [`src/components/ui`](src/components/ui); rules in [`docs/design-system.md`](docs/design-system.md)

## Try it in two minutes

1. **Start your book** → pick an example chip (or type your own idea) → **Continue** through Details, Your touch (optional — try the mic in Chrome), Title and Outline.
2. **Write my book** → choose a cover, or ask the cover chat for “brighter” or “bigger title”.
3. Chapters are written one by one; read any finished chapter right away. In the chapter editor, try **Shorter** or type *“make it simpler and add an example”*: you always get **Before / After** and choose what to keep.
4. **Finish book** unlocks when every chapter is ready → **Download PDF** or **Copy** the share link.
5. Open the link: the reader page has **Listen**, which reads the book aloud in the browser's own voice and highlights the paragraph being read.

**Demo controls** (the “Demo” button in the bottom corner, clearly labelled) let reviewers trigger every error state on demand: a failed chapter, going offline, a failed edit, a failed PDF, and **Skip wait**.

## What is real and what is simulated

There is no AI model behind the prototype, by design — the brief asks for a simulated experience.

- Four example books (two guides, two stories) are fully written. Picking an example gives you that book, with your own answers, title, name and story inside it.
- Any other idea uses a template book written to read naturally for any topic: your topic, readers, goal or main character are filled into the title, chapters and text. Book type (guide or story) is detected from the idea and can be changed with one click.
- Edits are rule-based (shorter, simpler, more examples, add an illustration, add your story, remove a part, cover brightness and title size). Vague requests get coaching instead of a fake “done”.
- Everything else is real: autosave, voice typing (the browser's own speech recognition), the PDF (built in the browser), the share link, the reader page and reading aloud (the browser's own speech synthesis).

## Known limitations

- **Your own topic gets template text.** The words you give go into the title, cover, chapter titles, summaries and your own story; the chapter body comes from a guide or story template. Its covers are drawn for the book's mood (18 pictures, three per mood), not for the topic itself.
- **Illustration depth varies.** "Dinner in Twenty" is fully illustrated (chapter art, six covers, a long version); the other examples have drawn covers but no chapter art, and their Long equals Medium.
- **English only.** The usability participants needed a translation; the interface in the user's language is the first thing to build after launch.
- **No EPUB.** PDF and a share link; the Kindle panel explains what stores need.
- **Research:** desk research, a hands-on first-run check of three competitors (up to their sign-up walls) and five usability sessions; no interviews.

## Product decisions worth knowing

- **No sign-up.** Accounts don't prove the experience the brief is about. The draft is saved on the device; with accounts, “My books” would live there.
- **The whole book lives inside the share link** (after `#`, never sent to a server), so a friend can open it on any device without a backend.
- **PDF first** — first-time authors know PDF. A “Publishing on Kindle or Apple Books?” panel explains that stores want EPUB (not built in this prototype) and carries KDP's AI-disclosure note.
- **Finish only when every chapter is ready**; a failed chapter never blocks the rest and can be retried or left out.

Full reasoning, with what we moved away from: [`docs/product-v3.md`](docs/product-v3.md), [`docs/flow.md`](docs/flow.md).

## Stack

Next.js 16 (App Router, static pages) · React 19 · TypeScript (strict) · Tailwind CSS 4 on a token-based design system · [Animate UI](https://animate-ui.com) primitives on Radix + Motion for interactions · Zustand (autosave) · @react-pdf/renderer · lz-string · Vitest + Playwright + axe-core.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:all    # format, lint, types
npm run test:unit    # simulation engine, share link
npm run test:e2e     # happy path, error paths, autosave, accessibility (axe), mobile reader
```

## Where things are

| Path | What |
|---|---|
| `src/app` | Routes: `/` welcome, `/create` studio, `/b` shared reader |
| `src/components/studio` | Interview steps, cover, book screen (`studio/book/`), chapter editor, done |
| `src/components/book` | Cover system (4 layouts) and chapter renderer (Rich / Classic / Plain) |
| `src/design` | Design-system tokens in code: icons and motion |
| `src/lib/book` | The book domain and simulated “AI”: type detection, filling your words, outline, pages, edits |
| `src/lib/draft` | The book being made: its shape, every change as a pure named action, and selectors |
| `src/lib/store.ts` | Zustand store with autosave; components change the draft with `dispatch(action, …args)` |
| `src/content/books` | The written books and templates |
| `docs/` | Brief, research, strategy, flow, design system, process log |

Illustrations were generated with AI image models for this prototype; icons are Vuesax Bulk (free set).
