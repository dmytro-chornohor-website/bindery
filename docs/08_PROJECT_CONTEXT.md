# Project context — Bindery (Contrast UX home assignment)

Internal working notes kept for the AI assistant and the owner: project facts, rules and a decision log. Published as part of the process — this is how the work was steered.

## Project

- **Name:** Bindery (working name was "eBook Builder"; final name chosen at the strategy stage).
- **What we're building:** a desktop web tool that guides someone with no writing or design skills from an idea to a finished eBook with AI. Design plus a fully working prototype; the AI is simulated.
- **Type:** web application (prototype), home assignment for the Product Design Builder role.
- **Stage:** built from scratch.
- **Stack (approved at gate 0.2, 2026-11-30):** Next.js + TypeScript. Versions taken from current documentation when the scaffold was created.
- **CMS:** not needed.
- **Repository:** public on GitHub (the brief asks for read access).
- **Hosting and deploy:** Vercel (as the brief requires).
- **Checks:** `npm run check:all` (Prettier, ESLint, TypeScript), `npm run test:unit` (Vitest), `npm run test:e2e` (Playwright + axe).

## Studio profile (the owner's rules plugin)

- **Packs:** base, web interface, product, client work, legal (partly).
- **Skills:** workflow, testing, design, responsive, system-and-code, quality-gates, product-thinking, client-delivery, legal.
- **Where partial packs apply:** legal covers only licences for fonts, images and cover illustrations (no personal data, no payments).
- **Added by the owner beyond the proposal:** —
- **Not applied:** marketing (seo-and-ai-search, content-and-conversion) and backend (security): there is no backend, login or stored data.
- **Review agents before submission:** product-designer (after each key screen or flow), product-critic, qa-engineer.
- **Client work:** The Contrast UX hiring contact is the stakeholder, treated as a client; questions are welcome. The owner sends all messages; Claude drafts them.
- **Chosen on and why:** 2026-11-30 — product thinking, visual quality and build quality are graded separately; the stakeholder asked to be handled as a client.

## Brief and criteria

- Every requirement is mapped to the screen that meets it in the README (section "Every requirement in the brief").
- Deliverables: a working prototype on Vercel plus read access to the repository, a process document (how AI was used), research, and a video of up to 5 minutes in English.
- Criteria: visual craft, usability, product thinking, process and AI use, research, build quality (end to end, errors), completeness, innovation (bonus).

## Sources of truth

- **Research and design:** early drafts were made outside the code; from day 2 the code is the source of truth for the interface and the design system, and `docs/` for research and decisions.
- **Process of working with AI:** `docs/process-log.md`, kept from day one; it is part of the submission.
- **What wins in a conflict:** the brief → the stakeholder's words → the owner's decisions in the log.

## Rules for this project

- Research and decisions live in `docs/`; the interface and design system live in the code.
- Language: Everything reviewers see — `docs/*.md` including this file and `CLAUDE.md`, the prototype interface, the video — is in English (this file and `CLAUDE.md` were translated on 2026-12-01 at the owner's request). 
- `docs/process-log.md` is written in the owner's first person, and every entry separates what I (the owner) decided, what Claude did, what was corrected and what we learned. The goal: reviewers see how the owner thinks.
- Nothing is invented in research: real sources with links only.

## Owner's open questions

- Questions for the stakeholder were drafted on day 1 (`docs/design-history/questions-for-stakeholder.md`); the decisions later taken are in the log below.

## Decision log

- 2026-11-30 — brief received; target submission December 3–4, from the brief's "3–4 days".
- 2026-11-30 — studio profile: base, web interface, product, client work, legal (licences only) — see "Studio profile".
- 2026-11-30 — stack Next.js + TypeScript — native to Vercel, ready CI templates in the plugin, a URL for every step.
- 2026-11-30 — Early research notes in Russian (internal), Markdown and everything for submission in English; the process log separates the owner's decisions from Claude's work — owner's decision.
- 2026-11-30 — user: someone who wants to write a book but is not a writer (like the owner) — owner's decision; the question was not sent to the stakeholder.
- 2026-11-30 — the user chooses the book length on one of the steps (up to a novel) — the owner wants anything up to a novel to be possible; so the flow supports both fiction and practical books.
- 2026-11-30 — download as PDF only, no EPUB — owner: an ordinary person knows PDF and has never heard of EPUB.
- 2026-11-30 — we invent the brand and product name ourselves — the brief is fictional.
- 2026-11-30 — the GitHub repository is public — owner's decision.
- 2026-11-30 — PDF is the main format, EPUB hidden behind "Publishing on Kindle or Apple Books?" — the owner accepted the compromise after research argued against "PDF only".
- 2026-11-30 — the main user is a beginner; experienced users get shortcuts through progressive disclosure, no separate mode — the owner asked, Claude confirmed with a caveat.
- 2026-11-30 — flow: approach B, "interview + live book" — owner's choice out of three; details in `docs/design-history/flow.md`.
- 2026-11-30 — the share link encodes the whole book in the link, no server — owner's decision on a review finding (critical).
- 2026-11-30 — flow v2: 5 screens before "Write my book", "Writing" and "Review" merged, "Finish" is a confirmation panel, "Theme & mood" in the interface, the rest as the review suggested — the owner approved all of the product-designer agent's changes.
- 2026-11-30 — simulation without an API: 4 fully written books (2 guides, 2 stories) behind the example chips; with a custom topic the person's words go into the title, cover, chapter titles and introduction, and the chapter text comes from the closest book (later: from a guide or story template); named honestly as a limitation in the video — owner's decision.
- 2026-11-30 — name Bindery; the owner rejected the "workshop" concept and the spine motif — the visuals are built directly from his reference (a dashboard shot), colour lives in the book — owner's decision. The name is used by several products (including a paid EPUB/PDF tool for writers called "Bindery"); kept for a fictional brief.
- 2026-11-30 — references: the dashboard shot for spacing rhythm and clarity; Linear for interaction quality; Animate UI as the component base (MIT + Commons Clause, fine inside an application). Recorded in `docs/design-history/references.md`.
- 2026-11-30 — icons: Vuesax/Iconsax Bulk — owner's decision; the free set may be used in a commercial product but not resold.
- 2026-11-30 — cover for a custom topic: abstract, by mood (palette, typeface, composition; 3 layouts Orbit / Bands / Type); illustrated covers only for the 4 examples — owner's decision after review.
- 2026-11-30 — the studio's "Coming together" panel cut down to what can be inferred (length, chapters) and earlier answers; the start screen uses mini covers instead of icons and the headline "Bring an idea. Leave with a book." — owner's decisions after review.
- 2026-11-30 — visuals v2 after the owner's critique: gradient background (Canvas/Gradient style), bluish surfaces instead of grey (bg/subtle, bg/muted, border/* moved to sky — old values neutral/25, neutral/100, neutral/100/200/300), coloured tiles (tint sky/peach/mint/lilac/butter), an icon rail on the left, generated illustrations (originals in `assets/generated/`), illustrated example covers; the owner approved the image-generation cost. Screens v1 are in Archive and `docs/design-history/screens/*.png`.
- 2026-11-30 — the personal in the book: (1) an optional "Your touch" step — your own stories and tips, "must include", "leave out", voice input; stories go into chapters word for word as a "From the author" block; (2) a "Chapter editor" — a chat tied to one chapter (text or voice, quick replies, thumbs up/down, AI reply → before/after) instead of an edit panel. No whole-book chat. Voice uses the browser's built-in speech recognition (Web Speech API), no server; Firefox has no voice typing; a note that Chrome recognises speech on Google's servers — owner's decision on Claude's proposal.
- 2026-11-30 — visuals +5 %: soft shadows and thin borders on blocks, a soft background on completed steps, icons on the "Guide / Story" cards, a denser and more useful "Your book, live" panel (first-page preview) — at the owner's request.
- 2026-11-30 — the stakeholder confirmed: treat the submission as the final product, including design quality, micro-interactions and animation; we choose priorities ourselves.
- 2026-11-30 — the main user is as in the brief (anyone without writing or design skills); "Guide" and "Story" are equal paths; no user interviews — the limitation is stated openly in `docs/insights-to-decisions.md` — owner's decisions.
- 2026-11-30 — added `docs/product-strategy.md` (problem, metrics, assumptions, priorities, ethics) and `docs/insights-to-decisions.md` (18 links insight → decision → screen); Hands-on competitor review not done: the Chrome extension was not connected.
- 2026-11-30 — product v3 after the owner went through every screen (`docs/design-history/product-v3.md`): no sign-up (a deliberate choice); a new Welcome; "Continue" only for returning visitors; honest benefits ("5–20 minutes", no "No sign-up" claim); no live book panel during the interview — one focused column; Guide/Story choice removed — the kind is detected from the idea; moods shown as pictures; signature and author photo; writing starts with choosing a cover (options + chat); the book screen is the book plus a large chat, chapters collapsed into a stepper, no time tiles; Finish only when all chapters are ready; "Book style" (Rich / Classic / Plain) on the Outline step — owner's decisions.
- 2026-11-30 — straight to code, no further design; interaction base: Animate UI primitives (Radix + Motion) — owner's decision.
- 2026-11-30 — code: Next.js 16 + Tailwind 4 (token-based design system) + Animate UI + Zustand (autosave) + @react-pdf (PDF in the browser) + lz-string (book in the link); routes `/`, `/create`, `/b`; simulation as pure functions in `src/lib/sim.ts` (since Dec 1 split into `src/lib/book`, with draft changes as pure actions in `src/lib/draft`), books in `src/content/books` (4 examples + 2 templates for any topic).
- 2026-11-30 — tokens: `text-tertiary` #73736d → #65655f, `text-success` #1a7a43 → #176b3b — 4.5:1 contrast on blue surfaces (axe check).
- 2026-11-30 — checks: 24 unit tests, 12 browser tests (happy path, errors, autosave, axe, reader on a phone); CI from the plugin template, without a database or Lighthouse.
- 2026-12-01 — new home page from the owner's reference (the "Daytake" landing page): 3D wall of covers, features, cover strip, the "Change it by just asking" scene, a "Who it's for" block (4 kinds of people → examples) — owner's decisions. No dark theme and no GSAP (Motion is already in the project). The reference's made-up counter replaced with "5–20 minutes".
- 2026-12-01 — calm mood palette: `c` #5f7f7a → #3f5a56 — 4.5:1 contrast for text on the "Big type" cover (axe). New tokens: `text-hero`, `text-section`, the `pin` variant.
- 2026-12-01 — large screens: every size in rem; the root font size grows from the 1440×900 reference up to 1.375× by the smaller of width and height (`html { font-size: clamp(100%, min(1.1111vw, 1.7778vh), 137.5%) }`); wide studio screens up to 96rem, the home sheet up to 100rem — after the owner's feedback (large desktop monitors).
- 2026-12-01 — home page without the white sheet (content on the animated background, column follows the screen width); Lenis 1.3.29 across the site — owner's decisions (later limited to the home page, see below).
- 2026-12-01 — 12 new covers (3 per example, `art-*-N.jpg`), old `cover-*.jpg` removed; home sections at least one screen tall; page scrollbar hidden; Lenis lerp 0.045 — owner's decisions.
- 2026-12-01 — studio, phases 1–3 (framing, blue focus, progress by the button, "Type it for me", honest page counts, chapter art by style, 3 drawn covers, long-only chapters, demo dictation, full Edit text) — owner's decisions; replacing whatever is typed with the demo idea was swapped for a hint plus "Type it for me" after Claude's objection.
- 2026-12-01 — `docs/08_PROJECT_CONTEXT.md` and `CLAUDE.md` translated to English before publishing — owner's decision.
- 2026-12-01 — no QR code on the Done screen: it was never in the final design — owner. Added "Measuring success after launch" to `docs/product-strategy.md` and `docs/usability-test-plan.md` (plan for 5 sessions run by the owner) — at the owner's request.
- 2026-12-01 — published: public repo github.com/dmytro-chornohor-website/bindery, Vercel https://bindery-flax.vercel.app with auto-deploy on push to main; CI green (29/29).
- 2026-12-01 — four reviews in a hiring reviewer's role; fixed: PDF cover title and embedded fonts, story placement, phone layout, share-link size and validation, tab sync; docs aligned with the product; a topic of your own strengthened (editable title and author, story follow-up, change highlight, seconds left, covers in other moods). Smooth scroll and the hidden scrollbar limited to the home page — owner's decisions.
- 2026-12-01 — five usability sessions run by the owner (moderated and remote): everyone found their way; participants didn't speak English and needed a translation → localisation is the first post-launch priority (`docs/usability-test-plan.md`).
- 2026-12-01 — checks at that point: 43 unit tests, 36 browser tests; CI green.
- 2026-12-01 — custom-topic covers: 18 drawn pictures by mood (AI-generated, owner approved the cost) replace the typographic layouts for a topic of your own; "Listen" (browser speech synthesis) on the reader page; card-stack animation removed — owner's decisions.
- 2026-12-01 (late evening) — hands-on competitor teardown: Squibler, Automateed and Designrr taken through their first run with the same test idea, up to their sign-up walls; Visme and Gamma blocked by the browser's site permissions. It confirmed the no-sign-up decision from November 30. Added to `docs/research.md` §1.3 and as row 19 of `docs/insights-to-decisions.md` (19 rows now).
- 2026-12-02 — current checks: 183 unit tests (111 behavioural, plus 72 generated checks — 48 that keep the colour tokens in `src/design/tokens.ts` in sync with `globals.css` and 24 for the type scale) and 57 browser tests; CI green.
- 2026-12-02 — private correspondence and working-conversation quotes removed from the repository and its git history; commits authored with a GitHub no-reply address — owner's decision (reverses "keep the history").
- 2026-12-02 — genre chosen first, on the Idea step with the idea: practical guide, reference, novel (literary, fantasy, science fiction, mystery, romance), children's story, memoir — each with its own template; page numbers matching the PDF while reviewing; Listen on the Book and Done screens; positioning against ChatGPT in the product strategy (assumption A8) — owner's decisions.
- 2026-12-02 — chapter-editor thumbs removed (owner: no unclear buttons); one voice per listening session; dictation: microphone check, errors end listening, Stop always works; step art scales with the card — from the owner's walkthrough.
