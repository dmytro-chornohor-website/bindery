# Product decisions — main scenario, priorities, cuts

> **Design-stage draft.** Kept to show how the product evolved. The final product is the live prototype, described in the [README](../../README.md); where this page disagrees with it, the README and the code win.

Decision format: **what** → **why** → Fact / Assumption → how to check.
Inputs: `brief/assignment.md`, `research.md`, `personas.md`.

## Goal

Take a first-time author from a rough idea to a finished eBook they are proud to share — in one sitting, without writing or design skills.

## Three different approaches (choose one)

| | A. Step-by-step wizard | B. Interview + live book | C. One line → instant draft |
|---|---|---|---|
| **How it works** | Separate screens: type → topic and audience → length → title → outline → generate → review → finalize | A short guided interview on the left; on the right the book (cover, title, contents) builds live from the first answer | The user types one sentence; the AI immediately drafts title, cover and outline; everything else is refined by clicking parts of the book |
| **Strengths** | Familiar, easy to follow, each step does one thing | Value is visible from the first answer; the wait becomes part of the experience; matches "stay confident and engaged" | Fastest start; feels magical |
| **Weaknesses** | The book appears late; more clicks; feels like a form | More complex layout to design and build | Thin input → generic result, which is the #1 complaint in research; harder for novices to know what to change |
| **Research fit** | Partial | Strong: visible build, examples, control by section | Weak on "generic" risk |

**Recommendation: B**, with A's clarity — one question at a time, always with examples, and the live book preview on the right. *Assumption*; check with a 5-person walkthrough of the prototype.

## Main scenario (draft, for approach B)

1. **Start** — one line on what the tool does, "Start your book", four example books.
2. **What kind of book** — Guide (teach / share expertise) or Story (fiction). Branches the questions.
3. **Describe** — Guide: topic, who it's for, what the reader should be able to do after. Story: idea, genre, main character. Both: mood / theme. Example chips everywhere.
4. **Length** — Short / Medium / Long (novel) with page count and estimated time.
5. **Title** — 3–5 AI suggestions based on the answers, or type your own; author name.
6. **Outline check** — editable contents (rename, reorder, remove, add) before the long run. *Fact:* deep research, Lovable and Gamma gate long jobs with a plan.
7. **Generation** — the book builds visibly: cover directions first (pick one while waiting), then chapters with named steps and time left. One failed chapter never stops the rest.
8. **Review** — cover, contents, read chapters. Adjust: per-section presets (Shorter, Simpler, More examples, Change tone) with before/after; switch cover direction; edit the title.
9. **Finalize** — quick check ("AI can make mistakes — review facts"), then **Download PDF** and **Share link**. "Publishing on Kindle / Apple Books?" reveals EPUB plus the KDP AI-disclosure note.
10. **Shared page** — a web reader: cover → contents → chapters, PDF one click away.

## How the simulated AI reflects the user's input

*Decision 2026-11-30, mine (closes review finding #2).*
- Four books are written in full (2 guides, 2 stories), matched to the example chips — picking an example gives a perfect book.
- With a free topic, the user's words go into everything visible first: title, cover, chapter names and the introduction. Chapter bodies come from a template for the book's kind (guide or story).
- No API: the brief says content can be simulated. The video states this limitation plainly: "in the prototype chapter text is pre-written; in the product an AI writes it."
- Rejected: a real AI call through a server function — stronger as a bonus, but needs a key, spending limits and abuse protection, and risks the 3–4 day timeline.

## Making every book personal (added 2026-11-30)

*Problem (my observation):* the flow felt like a constructor — pick, pick, generate — so every book would come out alike. Research shows "generic" is the #1 complaint about AI eBook tools.

*Decision (mine):*
- **Your touch** — an optional step for the author's own stories, tips and examples, plus *Must include* / *Leave out* lists; typed or dictated. The stories are placed verbatim in the chapters as "From the author" notes — genuinely personal even with simulated AI.
- **Chapter editor** — a chat scoped to one chapter (text or voice, quick replies, thumbs up / down) that replaces the preset panel; every change still ends in before / after.
- **Voice** uses the browser's built-in speech recognition (no server, no key). Chrome sends audio to Google for recognition — a one-line note next to the mic. Firefox has no support — the mic simply isn't shown.
- **Not doing:** one big chat for the whole book — a ChatGPT clone that a simulation can't make credible.

## Scope decisions

| Decision | Why | Type |
|---|---|---|
| User chooses length, up to a novel | People want different books; the tool shouldn't decide | Owner decision |
| PDF is the main download; EPUB hidden behind "Publishing on Kindle / Apple Books?" | First-timers know PDF; publishers need EPUB (KDP) | Owner decision, research-informed |
| Share = link to a hosted web reader | PDFs read poorly on screen (Fact, NN/g); Gamma and Visme do the same (Observation) | Recommendation |
| Experienced users get shortcuts, not a separate mode | Progressive disclosure keeps one simple flow | Assumption |
| Control at section level with before/after | Avoids "accordion editing" (Fact, NN/g) and "it said it changed it" distrust (Fact, Gamma reviews) | Research |
| Failure is per section; autosave | Graceful failure (Fact, PAIR / Apple HIG) | Research |
| Cover = typographic system from genre and mood, real text | AI images garble text; genre cues matter (Fact, Reedsy / Apple Books) | Research |

## Deliberately not doing (cuts)

- Accounts, login, payments — not needed to prove the experience.
- A full text editor — the brief asks for "at least one meaningful adjustment".
- Real AI calls — the brief allows simulation; simulation keeps the demo reliable.
- Collaboration, comments, multiple languages, print formats, image generation inside chapters.
- Mobile layout beyond "doesn't break" — the brief asks for a desktop tool.
