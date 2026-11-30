# Product strategy — Bindery

How we framed the problem, who it is for, how we would know it works, what we bet on, and what we cut. Inputs: `brief/assignment.md`, `research.md`, `personas.md`, `product.md`, `flow.md`.

## Problem

People with something worth sharing — know-how, a family story, an idea for a novel — rarely turn it into a book, because writing a whole book and making it look professional feel out of reach. AI tools promise to do it for them, but users say the results come out generic and impersonal (the #1 complaint in reviews, `research.md` §1), and the tools either write without designing or design without writing.

**Problem statement:** *A first-time author with no writing or design skills needs a way to turn a rough idea into a book that is clearly theirs and looks professionally made, without getting stuck on a blank page or a long, opaque wait.*

## Who it is for

As the brief defines it: **anyone who wants to create a complete eBook without writing or design skills.** We do not narrow it to a genre or a profession. Both kinds of book are first-class paths from the first screen — **Write a guide** (share what you know) and **Write a story** (fiction of any length) — because the brief's user is defined by missing skills, not by what they want to write. *Decision: owner, 2026-11-30.* Archetypes and evidence: `personas.md`.

## What success looks like (if this shipped)

| Metric | What it tells us | Target for a first release *(assumption)* |
|---|---|---|
| **Time to first value** — start → seeing your own cover and working title | Do people get a payoff before they lose interest? Research: attention drops after ~10 s of waiting, one reviewer gave up after "3 minutes" | < 60 s |
| **Activation** — started → outline approved ("Write my book") | Is the interview effortless enough? | > 60 % |
| **Completion** — started → PDF downloaded or link copied | The brief's end goal: "a finished eBook they're proud to share" | > 40 % |
| **Personal touch rate** — books with at least one *Your touch* story or editor change | Are books becoming *theirs*, not generic? | > 50 % |
| **Recovery** — failed chapters that end Ready after Retry | Does failure stay "safe and boring" (Google PAIR)? | > 90 % |
| **Share rate** — finished books with a link opened by someone else | Is the result good enough to show? | > 25 % |

Instrumented as events (`start`, `first_cover_seen`, `outline_approved`, `chapter_failed`, `chapter_retried`, `touch_added`, `editor_change_kept`, `pdf_downloaded`, `link_copied`, `reader_opened`). The prototype logs them to the console so the funnel can be demonstrated.

## Assumptions and how to test them cheaply

| # | We assume… | Risk if wrong | Cheapest test |
|---|---|---|---|
| A1 | One question at a time with examples feels faster than a single form | Drop-off before the outline | 5-person walkthrough; time to outline |
| A2 | Seeing the cover form live keeps people engaged during the interview | The live panel is ignored or distracting | Watch where eyes and clicks go in the walkthrough |
| A3 | Approving an outline before writing is welcome, not a chore | People skip it and regret the structure later | Count edits on the Outline step; ask "did this step help?" |
| A4 | People will share a personal story if asked gently and optionally | *Your touch* is skipped, books stay generic | Personal touch rate (above) |
| A5 | A chapter-scoped editor is enough control; nobody needs a whole-book chat | Users ask for global changes we can't express | Log free-text requests that mention "all chapters" |
| A6 | Voice dictation helps more than it confuses | Mic is ignored or privacy-worrying | Mic use rate; note any privacy questions |
| A7 | PDF + a link covers what first-timers need; EPUB is for a few | People look for other formats | Count EPUB downloads vs PDF |

## Prioritisation

Scored on how directly an item serves the brief's requirements and our problem statement, against build effort in a 3–4 day solo build.

| Item | Brief requirement it serves | Value | Effort | Decision |
|---|---|---|---|---|
| Interview + live book | Describe, title, understand, effortless | High | Medium | **Build** |
| Outline check before writing | Control without starting over | High | Low | **Build** |
| Visible build (chapter statuses, time left, read while writing) | Stay engaged, not a spinner | High | Medium | **Build** |
| Per-chapter editor with before / after | Meaningful adjustment, control | High | Medium | **Build** |
| Errors: failed chapter, offline, PDF, vague input + demo panel | Recover gracefully | High | Medium | **Build** |
| Cover system by mood + 3 variants + thumbnail check | Cover feels designed | High | Medium | **Build** |
| PDF + share link with reader page | Download and share | High | Medium | **Build** |
| *Your touch* + voice | Not generic (research #1 complaint) — innovation | High | Medium | **Build** |
| Motion and micro-interactions | the stakeholder: "as if it were the final product" | High | Medium | **Build** |
| EPUB behind "Publishing on Kindle?" | Download (publishers) | Medium | Low | Build (simple) |
| Accounts, payments, collaboration | — | Low for the brief | High | **Cut** |
| Full rich-text editor | Brief: "full editing not needed" | Low | High | **Cut** ("Edit text" for small fixes only) |
| Whole-book chat | — | Medium | High, hard to simulate | **Cut** |
| Real AI calls | Brief allows simulation | Medium | High, risky | **Cut** |
| Mobile layout of the tool | Brief: desktop tool | Low | Medium | **Cut** (reader page is responsive) |

## Ethics and trust

- AI involvement is visible: "AI can make mistakes — check facts" at review and finish; KDP's AI-disclosure rule shown when choosing EPUB.
- Nothing is recorded: dictation uses the browser's speech recognition; the note says Chrome uses Google's servers.
- The author's own words are never rewritten without a before / after and "Keep original".
