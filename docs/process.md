# How Bindery was made — working with AI

Built over two days (November 30 – December 1, 2026) by one product designer (me) working with Claude Code as a design and engineering partner. This page is the short version; every step, with the exact decisions and corrections, is in [`process-log.md`](process-log.md).

## Roles

- **I decided:** who the product is for, the flow, every visual direction, what to keep and what to cut. I reviewed every screen myself and sent back concrete feedback.
- **Claude researched, built and checked:** desk research with sources, early design drafts, all of the code, the tests, and screenshot checks after every change.
- **Rules in writing.** Claude worked under my own rules plugin (`CLAUDE.md` → `studio`): ask before anything outward-facing, never invent data, plan before architecture, prove every check with a real run. The project's facts and decision log live in [`08_PROJECT_CONTEXT.md`](08_PROJECT_CONTEXT.md).

## Timeline

| When | What happened |
|---|---|
| Day 1 · Nov 30 | Brief → desk research ([`research.md`](research.md)) → product strategy and insight-to-decision map → flow options (I picked "interview + live book") → design drafts v1–v3 after my reviews (the code became the source of truth from day 2) |
| Day 2 · Dec 1 | Straight to code: the full flow from idea to PDF and share link; a responsive pass; a new home page built from my reference; large-screen scaling for large desktop monitors; an animated background; smooth scrolling |
| Day 2 · Dec 1 | My walkthrough of every studio step → three rounds of fixes: interface, illustrations and content, live interactions (dictation, chat, editing) |
| Day 2 · Dec 1 | Four reviews in a hiring reviewer's shoes (brief fit, UX, code, QA) → bug fixes, docs made to match the product, and a stronger path for a topic of your own |
| Day 3 · Dec 2 | A senior-level code review, then four phases: bugs, architecture (domain layer with named actions, split engine and screens), the design system in code with a live `/system` page, and quality (strict types, accessible radio groups, axe on every screen, no fixed waits in tests) |
| Day 2 · Dec 1 | Five usability sessions with people new to Bindery: everyone found their way; the main friction was English, so localisation became the first post-launch priority |

## Where AI made the biggest difference

- **Speed from decision to working screen.** A direction I chose in the morning was a tested, working screen the same day: the home page, the large-screen scaling and the studio fixes each took hours, not days.
- **Breadth I couldn't cover alone.** Accessibility checks (axe), 44 browser tests, a PDF generator, a share link that carries the whole book with no server.
- **Assets.** 33 cover illustrations (15 for the examples, 18 by mood for any topic), 10 chapter illustrations and 4 portraits generated in one consistent style, sized and checked for stray text.

## Where AI got it wrong, and how we caught it

- **It misread my feedback.** My note about responsiveness meant large desktop monitors; Claude fixed phones first. I repeated it; the real fix was making the whole interface scale with the screen (rem + a fluid root size).
- **It trusted one green test.** Claude removed a safeguard because one run passed without it. Repeating the test 60 times showed the page behind a dialog still moved about 1 run in 9 — the safeguard went back.
- **Claims that weren't true.** The length picker promised "~60" and "~200" pages. Measuring the real text showed 21 / 28 / 28 — the labels now show real counts, and two long-only chapters make Long really longer for the guided Dinner book (the other examples honestly show Long = Medium).
- **Invisible failures.** A white page instead of the animated background (a React double-mount killed the WebGL context); a share link blank in Safari; stale CSS from the dev server. Each was caught by looking at screenshots and measuring in the browser, not by type checks.

## Where we disagreed

- **I asked** for whatever a visitor types to turn into the demo idea. **Claude pushed back:** reviewers would think the field was broken, and it breaks paste and screen readers. We shipped a ghost hint plus a "Type it for me" button instead.
- **My reference** for the home page had a made-up counter ("322,572 frames") and invented creators. We kept its motion and composition and replaced every number and name with real ones from the product.
- **Claude proposed** writing a separate book for every mood and length (18 versions). I agreed it was the wrong cost: mood is visual, length changes the chapters.

## What is simulated, honestly

- There is no AI model and no backend. Four example books are written in full; for a custom topic the person's own words go into the title, cover, chapter titles and their own story, while chapter text comes from the closest template; its covers are drawn per mood, not per topic.
- "Dinner in Twenty" is the fully illustrated guided path (chapter art, six covers, a long version). The other examples have drawn covers but no chapter art.
- Dictation is the browser's real speech recognition where available; where it isn't, or the microphone is blocked, a clearly labelled demo dictation plays.

## Quality

TypeScript strict (including unchecked index access), ESLint with zero warnings and Prettier; 145 unit tests and 44 browser tests (happy path, errors, autosave, accessibility, responsive from 375 to 3440 px, smooth scroll, dictation, PDF output, a custom topic end to end); reduced motion respected everywhere. Success metrics and the events behind them: [`product-strategy.md`](product-strategy.md#measuring-success-after-launch). Usability sessions with five people: [`usability-test-plan.md`](usability-test-plan.md#results--december-1-2026).
