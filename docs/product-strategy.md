# Product strategy — Bindery

How we framed the problem, who it is for, how we would know it works, what we bet on, and what we cut. Inputs: the brief, `research.md`, `personas.md`, `design-history/product.md`, `design-history/flow.md`.

## Problem

People with something worth sharing — know-how, a family story, an idea for a novel — rarely turn it into a book, because writing a whole book and making it look professional feel out of reach. AI tools promise to do it for them, but users say the results come out generic and impersonal (the #1 complaint in reviews, `research.md` §1), and the tools either write without designing or design without writing.

**Problem statement:** *A first-time author with no writing or design skills needs a way to turn a rough idea into a book that is clearly theirs and looks professionally made, without getting stuck on a blank page or a long, opaque wait.*

## Who it is for

As the brief defines it: **anyone who wants to create a complete eBook without writing or design skills.** We do not narrow it to a genre or a profession. Every kind of book is a first-class path — **a practical guide**, **a reference**, **a novel** (literary, fantasy, science fiction, mystery, romance), **a children's story** and **a memoir** — because the brief's user is defined by missing skills, not by what they want to write. The genre is the first choice, because it shapes every chapter. *Decisions: owner, 2026-11-30 (guide and story) and 2026-12-02 (five genres, chosen first).* Archetypes and evidence: `personas.md`.

## The real alternative: a chat window

Most people who are not writers already know ChatGPT. When one of them decides to write a book, their first move is not to look for a book tool; it is to open a chat and type "write me a book about…". So Bindery's real competitor is not another eBook builder, it is **using a chat for a book-shaped job**. We don't compete with the model (a real Bindery would use one); we compete with the experience around it.

Where a chat breaks down for a book, and what Bindery does instead:

| In a chat | In Bindery |
|---|---|
| **A blank box.** You have to know what to ask, and the answer is only as good as the prompt. | **An interview that knows what a book needs:** the kind of book first, then one question at a time with examples to tap. The genre shapes everything that follows: a guide gets steps, a reference gets entries, a novel gets a hero and a plot. |
| **A book is longer than a conversation.** Long answers get cut off, and later chapters drift from earlier ones. | **The book is a structured thing:** an outline you approve first, then every chapter written against that outline and your answers. |
| **Changing one part rewrites everything,** and it's hard to see what actually changed. | **One chapter at a time,** with *Before / After*, the changed paragraphs marked, and a choice to keep or revert. Vague requests get coaching, not a fake "done". |
| **The voice is the model's.** | **Your own stories go in word for word,** as "From the author". |
| **Text is not a book.** Copy into a document, find a cover, lay it out, number the pages, export. | **A finished book:** a designed cover, chapters laid out as they will print, page numbers that match the PDF, a PDF and a link that opens on any phone. |
| **One long scroll.** | **A workspace shaped like a book:** edit on one side, read the book on the other; listen to it read aloud; nothing to save, nothing lost. |
| **Nothing to look at before you start.** | **The outcome first:** the home page shows a wall of finished books before you type a word. |

Where a chat still wins: a quick paragraph, or a power user who enjoys prompting. Bindery's bet is the person who wants **a finished book they're proud to share**, not a pile of text. That bet is assumption **A8** below, with a cheap way to test it.

## What success looks like (if this shipped)

| Metric | What it tells us | Target for a first release *(assumption)* |
|---|---|---|
| **Time to first value** — start → reading the first chapter of your own book | Do people get a payoff before they lose interest? Research: attention drops after ~10 s of waiting, one reviewer gave up after "3 minutes" | < 3 min (median) |
| **Activation** — started → outline approved ("Write my book") | Is the interview effortless enough? | > 60 % |
| **Completion** — started → PDF downloaded or link copied | The brief's end goal: "a finished eBook they're proud to share" | > 40 % |
| **Personal touch rate** — books with at least one *Your touch* story or editor change | Are books becoming *theirs*, not generic? | > 50 % |
| **Recovery** — failed chapters that end Ready after Retry | Does failure stay "safe and boring" (Google PAIR)? | > 90 % |
| **Share rate** — finished books with a link opened by someone else | Is the result good enough to show? | > 25 % |

The prototype sends these as real events (`src/lib/analytics.ts`, to the console and `window.dataLayer`); how each metric is computed from them is in **Measuring success after launch** below.

## Measuring success after launch

**North star: books finished and shared per week.** A book only counts once its author was proud enough to download it or send it (`pdf_downloaded` or `link_copied`). It moves only when the whole experience works: starting, writing, editing and the result itself.

### The funnel, from the events the prototype already sends

| Step | Event | Metric | Target *(assumption)* |
|---|---|---|---|
| Arrives | `welcome_viewed` | Visitors; share of returning visitors (`returning: true`) | — |
| Starts | `start_clicked`, `draft_resumed` | Start rate = starts ÷ visitors | > 35 % |
| Answers the interview | `step_completed` (per step) | Drop-off per step: which question loses people | No step loses > 15 % |
| Approves the outline | `outline_edited` (fires on "Write my book"; `dirty` = they changed it) | **Activation** = outline approved ÷ starts | > 60 % |
| Sees their book | `cover_selected`, first `chapter_ready` | **Time to first value** = `start_clicked` → first `chapter_ready` | < 3 min (median) |
| Finishes | `book_finished` | **Completion** = finished ÷ starts | > 40 % |
| Keeps or shares | `pdf_downloaded`, `link_copied` | Share-out = (PDF or link) ÷ finished | > 80 % |
| Someone reads it | `shared_book_opened` | **Share rate** = books whose link was opened ÷ links copied (needs a short book ID in the link; the prototype's links carry the book itself) | > 25 % |

### Quality signals: is the book good, and is it *theirs*?

- **Personal touch rate:** books with a typed or dictated *Your touch* story (`touch_dictation_started`, or `step_completed` on *touch* with text) or at least one kept edit (`edit_kept`). Target > 50 %.
- **Edit acceptance:** `edit_kept` ÷ (`edit_kept` + `edit_reverted`). Low acceptance means the rewrite misses what people ask for.
- **Chapter quality:** share of chapters finished without an edit, and of edits kept (`edit_kept`) versus reverted (`edit_reverted`); every week, read the edit requests (`edit_requested`) to see what the writing gets wrong.
- **Style and cover choices:** `style_changed`, `cover_selected` (layout, brightness): which looks people actually pick.

### Guardrails: things that must not get worse

- **Failure recovery:** `chapter_retried` ending in `chapter_ready` ÷ `chapter_failed`, target > 90 %. `pdf_failed` ÷ (`pdf_downloaded` + `pdf_failed`) < 1 %.
- **Blocked finishes:** `finish_blocked` per finished book. If people keep hitting "chapters still writing", the wait is too long or unclear.
- **Mis-detected genre:** `genre_overridden` rate. Above 15 %, the genre guess from the idea needs work.
- **Speed:** Core Web Vitals in the green on real devices (LCP < 2.5 s, INP < 200 ms, CLS < 0.1).

### How we would read it

- One funnel dashboard by week and by device (phone vs desktop), split by book kind (guide or story) and length.
- A weekly 30-minute review: the biggest drop in the funnel, the five worst-rated chapters, five free-text edit requests.
- Five usability sessions a month (`usability-test-plan.md`). Numbers show where people leave; sessions show why.

### Decisions the numbers would trigger

| If we see… | We would… |
|---|---|
| A step loses > 15 % | Make it optional or prefill it from the idea, as *Your touch* already is |
| Time to first value > 3 min | Show the first chapter sooner: write chapter 1 before the cover step |
| Edit acceptance < 60 % | Offer two rewrites to choose from instead of one |
| Share rate < 25 % | Test a better link preview and a "send to a friend" step on Done |
| `genre_overridden` > 15 % | Stop pre-selecting; leave the genre cards unselected until the person picks |

### First experiments after launch

1. **"Type it for me" vs an empty field** on the idea step: does a worked example raise activation, or do people accept it and then finish less often?
2. **Outline before or after the cover:** which order gives a shorter time to first value and higher completion?
3. **Dictation first vs typing first** on *Your touch*: does leading with voice raise the personal touch rate?

### Privacy

Events carry no book text, names or photos: only counts, step names and settings. A real launch would ask for consent before any analytics leaves the browser.

## Assumptions and how to test them cheaply

| # | We assume… | Risk if wrong | Cheapest test |
|---|---|---|---|
| A1 | One question at a time with examples feels faster than a single form | Drop-off before the outline | 5-person walkthrough; time to outline |
| A2 | ~~Seeing the cover form live keeps people engaged during the interview~~ *Retired in v3: the live panel was removed for one focused column.* | — | — |
| A3 | Approving an outline before writing is welcome, not a chore | People skip it and regret the structure later | Count edits on the Outline step; ask "did this step help?" |
| A4 | People will share a personal story if asked gently and optionally | *Your touch* is skipped, books stay generic | Personal touch rate (above) |
| A5 | A chapter-scoped editor is enough control; nobody needs a whole-book chat | Users ask for global changes we can't express | Log free-text requests that mention "all chapters" |
| A6 | Voice dictation helps more than it confuses | Mic is ignored or privacy-worrying | Mic use rate; note any privacy questions |
| A7 | PDF + a link covers what first-timers need; EPUB is for a few | People look for other formats | EPUB isn't built in the prototype: count opens of "Publishing on Kindle or Apple Books?" vs PDF downloads |
| A8 | People who would otherwise use a chat get to a finished, shareable book faster and like it more in Bindery | They stay in the chat, or rate the chat result as good | Give the same idea to two small groups (chat vs Bindery); measure time to a shareable PDF, and ask who would send their book to someone |

## Prioritisation

Scored on how directly an item serves the brief's requirements and our problem statement, against build effort in a 3–4 day solo build.

| Item | Brief requirement it serves | Value | Effort | Decision |
|---|---|---|---|---|
| Interview, one question at a time (live book panel cut in v3) | Describe, title, understand, effortless | High | Medium | **Build** |
| Outline check before writing | Control without starting over | High | Low | **Build** |
| Visible build (chapter statuses, counts and seconds left; read while writing) | Stay engaged, not a spinner | High | Medium | **Build** |
| Per-chapter editor with before / after | Meaningful adjustment, control | High | Medium | **Build** |
| Errors: failed chapter, offline, PDF, vague input + demo panel | Recover gracefully | High | Medium | **Build** |
| Cover system by mood + 3 variants; drawn covers for the example books | Cover feels designed | High | Medium | **Build** (the 100 px thumbnail check was cut) |
| PDF + share link with reader page | Download and share | High | Medium | **Build** |
| *Your touch* + voice | Not generic (research #1 complaint) — innovation | High | Medium | **Build** |
| Motion and micro-interactions | Stakeholder: "as if it were the final product" | High | Medium | **Build** |
| EPUB behind "Publishing on Kindle?" | Download (publishers) | Medium | Low | **Cut for the prototype** — the panel says so and carries the KDP note |
| Interface and books in the user's language | Effortless for anyone (usability sessions: participants needed a translation) | High | High | **Next**, first after launch |
| Accounts, payments, collaboration | — | Low for the brief | High | **Cut** |
| Full rich-text editor | Brief: "full editing not needed" | Low | High | **Cut** ("Edit text" for small fixes only) |
| Whole-book chat | — | Medium | High, hard to simulate | **Cut** |
| Real AI calls | Brief allows simulation | Medium | High, risky | **Cut** |
| Mobile layout of the tool | Brief: desktop tool | Low | Medium | First cut, then **built** after the owner's review: responsive from 375 to 3440 px |

## Ethics and trust

- AI involvement is visible: "AI can make mistakes — check facts before you share" in the chapter editor (review) and on the Done screen (finish); KDP's AI-disclosure rule shown in the "Publishing on Kindle or Apple Books?" panel.
- Nothing is recorded: dictation uses the browser's speech recognition; the note says Chrome uses Google's servers.
- The author's own words are never rewritten without a before / after and "Keep original".
