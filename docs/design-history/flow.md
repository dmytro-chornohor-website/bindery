# User flow — approach B: interview + live book (v2)

> **Design-stage draft.** Kept to show how the product evolved. The final product is the live prototype, described in the [README](../../README.md); where this page disagrees with it, the README and the code win.

Chosen 2026-11-30 (my decision, from three approaches in `product.md`). v2 applies an independent product-design review (see "Review log" below). One simple path; shortcuts for experienced users; every error has a way forward — no dead ends.

**Layout idea:** a split "studio". Left — one question at a time, always with examples. Right — the book itself (cover, title, contents, then chapters), building live from the first answer.

**5 screens before "Write my book":** Start → Idea → Details → Title → Outline.

## Main path

| # | Screen / state | What the user does | What the book preview shows |
|---|---|---|---|
| 0 | **Start** | Reads one line on what the tool does. Two buttons: **Write a guide** (how-to, lessons from your life, recipes) or **Write a story** (novel, short story, kids' story). Can open one of 3 example books. If a draft exists: "Continue your book". | — |
| 1 | **Idea** | Guide: "What's your book about?" Story: "What's your story about?" Example chips fill the field. | A working title appears. |
| 2 | **Details** | Guide: who it's for + "after reading, they'll be able to…". Story: genre + main character + reader age (adults / teens / kids). Both: **Theme & mood** chips (e.g. calm, bold, playful, elegant, dark). **Length:** Short is selected by default (~20 pages); Medium (~60) and Long, novel (~200) one click away, each with estimated time. | Cover typography and palette change live; page and chapter count. |
| 2b | **Your touch** (optional, "Skip for now") | Stories, tips or examples only the author can tell — typed or dictated with the mic. Two lists: *Must include* and *Leave out*. | The first-page preview shows a "From the author" note with the user's own words. |
| 3 | **Title** | Picks one of 3–5 suggestions, asks for more, or types their own. Optional subtitle; author name. | The final title on the cover. |
| 4 | **Outline** | Reviews the contents: rename, reorder, delete, add a chapter, "Suggest another outline", or **Paste my own outline**. Then "Write my book". | Contents page. |
| 5 | **Book** (writing → review, one screen) | While writing: named steps ("Writing chapter 2 of 6…"), time left, each chapter shows a status (waiting / writing / ready / failed). Cover: 3 variants within the chosen mood, one pre-selected — change it any time. As soon as a chapter is ready it can be read and adjusted in the **Chapter editor** — a small chat scoped to that chapter: type or dictate ("add my soup story here, cut the freezer bit"), or tap a quick reply (Shorter / Simpler / More examples / Change tone); thumbs up / down on the chapter. The editor answers what it will change, then before / after → **Keep new** or **Keep original**. Stories from *Your touch* appear verbatim as "From the author" notes. Title editable. "Finish book" opens a short confirmation panel (flags unwritten chapters) → Done. | The full book, page view. |
| 6 | **Done** | **Download PDF**, **Copy share link**, open the shared page. "Publishing on Kindle / Apple Books?" reveals EPUB + the KDP AI-disclosure note. "Edit book" returns to the Book screen; finishing again creates an updated link (the old link keeps the old version). | — |
| 7 | **Shared page** (`/b#…`) | A friend reads the book in the browser: cover → contents → chapters, PDF one click away. "Make your own book" at the end. Works on phones. | — |

## How the share link works without a server

The book's data (answers, chosen outline, cover variant, adjustments) is encoded in the link itself. The shared page rebuilds the same book from it, on any device, with no backend. *Decision 2026-11-30, mine.* Trade-off: an edited book gets a new link.

## Simulation timing

- Short book: about 30–60 seconds in total — long enough to see the book build, short enough not to lose a reviewer.
- Long book (novel): the first 2–3 chapters are written in full view; the rest continue faster in the background while the user reviews.
- Demo panel: **Skip wait**.

## Branches and shortcuts

- **Back** on any interview step keeps all answers.
- **Changing an early answer after the outline exists** (e.g. Guide → Story) warns: "This will create a new outline. Your current one will be replaced." → Replace / Keep current.
- **Experienced users:** "Paste my own outline" (Outline step). EPUB sits behind "Publishing on Kindle / Apple Books?".
- **Stop writing:** keeps everything written so far; "Continue writing" resumes.
- **Start over** (from the menu) **or "Write a guide / story" on Start while a draft exists:** one draft only — dialog "Start a new book? … will replace it" → Continue my draft / Replace and start.
- **Finish book** is a secondary button while chapters are still being written; it becomes the black primary button when the last chapter is ready.
- **Compare mode:** while Before / After waits for a choice, the Adjust panel is dimmed with "Choose a version first".
- **Cover view:** clicking "Cover" in the contents (or a cover variant) shows the cover large in the reader column.

## Errors and unclear input

| Where | What goes wrong | What the user sees | Way forward |
|---|---|---|---|
| Idea | Too short or vague ("cooking") | Gentle coaching, not an error: "Tell me a bit more — for example: quick weeknight dinners for busy parents." Plus 1–2 clarifying chips | Pick a chip or add detail; can still continue |
| Idea | Empty | Button disabled, hint under the field | Type or pick an example |
| Title | Empty or very long | Inline hint; suggestions stay visible | Pick a suggestion or shorten |
| Outline | Fewer than 3 chapters | "A book needs at least 3 chapters" | Add a chapter or "Suggest another outline" |
| Book | One chapter fails | That chapter only: "Couldn't write this chapter." The rest keeps going | Retry, or remove the chapter |
| Book | Connection lost | Banner: "You're offline. We paused and saved everything." | Resumes automatically when back online |
| Book | "Tell AI what to change" is empty, vague ("make it better") or off-topic | Same gentle coaching as Idea, with chips ("Shorter", "Add an example", "Friendlier tone") | Pick a chip or rephrase |
| Book | Adjustment fails | Original stays; "That change didn't work. Your chapter is unchanged." | Try again or try another option |
| Book | No cover variant picked | Nothing to fix — one is pre-selected | Change any time |
| Finish | A chapter is unwritten | Confirmation panel flags it | Retry, remove, or finish anyway |
| Any | Page refresh / tab closed | Nothing lost (autosave) | Start screen → "Continue your book" |
| Done | PDF build fails | "We couldn't create the PDF." | Try again; share link still works |
| Done | Clipboard blocked | The link shows selected in a field | Copy manually |
| Shared page | Link broken or incomplete | Friendly page: "This book isn't available." | "Make your own book" |

**Demo controls** (for reviewers and the video): a small, clearly labelled panel to simulate a failed chapter, going offline and a failed PDF, plus **Skip wait** — so error handling can be seen on demand.

## Review log

Independent review by the `product-designer` agent (fresh context, no access to my reasoning), 2026-11-30. 1 Critical, 2 High, 6 Medium, 3 Low.

| # | Finding | Severity | Decision |
|---|---|---|---|
| 1 | A share link to browser-only data opens as "not available" for anyone else | Critical | Encode the book in the link |
| 2 | How simulated text reflects free input is undefined | High | Closed — see `product-v3.md` and the README |
| 3 | 7 screens before the book | High | Cut to 5: kind on Start, mood + length inside Details |
| 4 | "Theme" from the brief isn't named in the UI | Medium | Step label "Theme & mood" |
| 5 | Cover look chosen in 3 places | Medium | 2 places: mood in Details, variant on Book screen (pre-selected) |
| 6 | Writing and Review as two screens | Medium | One Book screen with chapter statuses |
| 7 | Simulation timing undefined | Medium | Short 30–60 s, long = first chapters in full view, Skip wait |
| 8 | Two rollback mechanisms; vague "tell AI" request not handled | Medium | Keep new / Keep original only; coaching chips |
| 9 | Separate Finish screen | Low | Confirmation panel on the Book screen |
| 10 | Memoirs fit neither Guide nor Story | Low | Examples under each start button |
| 11 | Small contradictions (several drafts, outline paste in two places) | Low | One draft; paste only on Outline |
