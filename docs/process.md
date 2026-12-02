# How Bindery was made — working with AI

Built over three days (November 30 – December 2, 2026) by one product designer (me) working with Claude Code as a design and engineering partner. This page is the short version; every step, with the exact decisions and corrections, is in [`process-log.md`](process-log.md).

## My method

1. **Rules before work.** Before any research, the AI got my own written rules (my `studio` plugin, see `CLAUDE.md`): never invent data, plan before changing architecture, ask before anything outward-facing, and prove every check with a real run. The project's facts and a dated decision log live in [`08_PROJECT_CONTEXT.md`](08_PROJECT_CONTEXT.md), which the AI reads at the start of every session.
2. **Research → insight → decision → screen.** Every decision had to point back to evidence. The [insight map](insights-to-decisions.md) traces 19 insights to the screens they shaped.
3. **Diverge, then converge.** Three flow options and three visual directions on day 1; I chose, then iterated the screens three times on my own critique ([design history](design-history/)).
4. **Move into code early.** From day 2 the code is the source of truth, including the design system, so every review is of the real thing, at real screen sizes.
5. **Independent reviewers, scored honestly.** When the work looked done, I had separate AI reviewers judge it in the role of the people who would: a hiring reviewer, a UX critic, a QA engineer, a staff engineer. Their scores were lower than the AI's own estimate, and I acted on them.
6. **Real people, real products.** Five usability sessions, and a hands-on run through competitors with the same test idea.
7. **Verify with a machine, not a promise.** Every change ends with checks, unit and browser tests, CI, and screenshots compared before and after.

## Roles

- **I decided:** who the product is for, the flow, every visual direction, what to keep and what to cut. I walked through every screen myself and sent back concrete feedback, then ran the usability sessions.
- **Claude researched, built and checked:** desk research with sources, early design drafts, all of the code, the tests and screenshot checks after every change, plus the independent reviews I commissioned.

## Timeline

| When | What happened |
|---|---|
| Day 1 · Nov 30 | Brief → desk research ([`research.md`](research.md)) → product strategy and the insight map → three flow options (I picked "interview + live book") → design drafts v1–v3 after my reviews |
| Day 2 · Dec 1 | Straight to code: the full flow from idea to PDF and share link; a new home page from my reference; scaling up to large desktop monitors; my walkthrough of every studio step → three rounds of fixes |
| Day 2 · Dec 1 | Four reviews in a hiring reviewer's shoes → bug fixes, docs made to match the product, a stronger path for a topic of your own; five usability sessions; drawn covers for any topic; *Listen* |
| Day 3 · Dec 2 | Hands-on competitor teardown; a senior-level code review, then four phases: bugs, architecture, the design system in code (`/system`), quality and accessibility |

## Where AI accelerated the work

- **From decision to working screen in hours.** A direction I chose in the morning was a tested, working screen the same day: the home page, the large-screen scaling and the studio fixes each took hours, not days.
- **Breadth I couldn't cover alone.** Accessibility checks on every main screen, 44 browser tests, a PDF generator, a share link that carries the whole book with no server.
- **Assets in one consistent style.** 33 cover illustrations (15 for the examples, 18 by mood for any topic), 10 chapter illustrations and 4 portraits, sized and checked for stray text.
- **Reviews on demand.** An independent review of the whole repository took minutes, so I could ask for one at every milestone instead of once at the end.

## Where AI fell short, and how I caught it

- **It overrated its own work.** Its readiness estimate said 88%. Four independent reviews said about 70%: it had tested mostly the guided example it built, while a reviewer types their own topic first. That gap set the next day's priorities.
- **It misread my feedback.** My note about responsiveness meant large desktop monitors; it fixed phones first. I repeated it; the real fix was making the whole interface scale with the screen.
- **It trusted one green test.** It removed a safeguard because one run passed. Repeating the test 60 times showed a failure about 1 run in 9, so the safeguard went back.
- **Claims that weren't true.** The length picker promised "~60" and "~200" pages; measuring the real text showed 21 / 28 / 28. The labels now show real counts.
- **Invisible failures.** A white page instead of the animated background, a share link blank in Safari, CI red for three commits on a slower machine. Each was caught by looking and measuring, not by type checks, and each fix got a test.

## Where my judgment took over

- **Holding the visual bar.** I rejected the first design as monotone and generic and drove it to its current look from my own reference.
- **Choosing honesty over a good-looking number.** When the reviews came back at 70%, I chose to fix the bugs and the overclaiming docs before adding anything new.
- **Following the reviewer's path.** Of the improvements on the table, I chose drawn covers for a topic of your own first, because that is the first thing a reviewer tries.
- **Cutting my own idea.** I had asked for a card-stack animation between steps. When it made *Continue* harder to press, I took it out.
- **Turning findings into decisions.** My usability participants didn't speak English and I had to translate. That made the interface in the user's own language the first post-launch priority.
- **Raising the engineering bar.** Working screens weren't enough: I asked for a senior-level code review and approved a day of restructuring based on it.

## Where we disagreed

- **I asked** for whatever a visitor types to turn into the demo idea. **Claude pushed back:** reviewers would think the field was broken, and it breaks paste and screen readers. We shipped a ghost hint plus a *Type it for me* button instead.
- **My reference** for the home page had a made-up counter ("322,572 frames") and invented creators. We kept its motion and composition and replaced every number and name with real ones from the product.
- **Claude proposed** writing a separate book for every mood and length (18 versions). I agreed it was the wrong cost: mood is visual, length changes the chapters.

## What is simulated, honestly

- There is no AI model and no backend. Four example books are written in full; for a topic of your own, your words go into the title, cover, chapter titles, summaries and your own story, while the chapter text comes from a guide or story template, and the covers are drawn per mood, not per topic.
- *Dinner in Twenty* is the fully illustrated guided path (chapter art, six covers, a longer Long).
- Dictation is the browser's real speech recognition where available; where it isn't, or the microphone is blocked, a clearly labelled demo dictation plays.

## Quality

TypeScript strict (including unchecked index access), ESLint with zero warnings and Prettier; 145 unit tests and 44 browser tests (happy path, every error path, autosave, accessibility on every main screen, responsive from 375 to 3440 px, dictation, PDF output, a custom topic end to end); reduced motion respected everywhere; CI on every push. Success metrics and the events behind them: [`product-strategy.md`](product-strategy.md#measuring-success-after-launch). Usability results: [`usability-test-plan.md`](usability-test-plan.md#results--december-1-2026).
