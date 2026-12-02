# Product v3 — owner's review of the full flow (2026-11-30)

I walked through every v2 screen as a first-time user and found product holes. This file records what I saw, what we change, and what we move away from. Status: all changes agreed by me (15 my own, 3 accepted from Claude's proposals).

## What I saw (owner's walkthrough)

- Opening on "Start" explains nothing — there is no welcome.
- Start asks "Write a guide or a story?" before I've said anything — unclear why I must choose.
- "Continue *Dinner in Twenty*" on a first visit is impossible: no book exists yet.
- "About 5 minutes" is not honest (it can be 5–20 minutes); "No sign-up" is a weak benefit; benefits need a visual treatment.
- "Saved · just now" means nothing on a screen where nothing was entered.
- Example books take too much room; the screen should first let me *start*.
- The live "Your book" panel during the interview pulls attention from the questions, shows a cover long before covers are chosen, and claims "~5 min to finish / steps left" — but a person may think for an hour.
- Theme & mood as colour palettes is abstract — pictures of the mood would say more.
- Dictated text in *Your touch* is hard to reread; there is no expanded view and no clear state while dictating.
- The title selector looks weak; the author could leave a personal mark — a signature and a photo.
- Outline chapters need a little more visual care.
- On the Book screen the cover block repeats a choice already made; the chapter list and "3 of 6 · ~40 s" tiles duplicate the stepper; "Finish book" makes no sense before all chapters are written; the chat must be big and comfortable, because almost all editing happens there (voice or text); there's no way to choose how rich the book is — illustrations, call-outs, or a plain wall of text.

## Changes

| # | Change | Status |
|---|---|---|
| 1 | **No sign-up / login.** A deliberate cut for a prototype: accounts don't prove the experience the brief asks about. The draft is kept on the device; with accounts, "My books" would live there. Explained in the README and the video. | agreed |
| 2 | **New Welcome screen** before the interview: what Bindery does, three visual benefits, one "Start your book" button, a small strip of example books (secondary). | agreed |
| 3 | **"Continue your book"** only appears for a returning visitor with a saved draft (a separate state of Welcome). | agreed |
| 4 | **Benefits rewritten and shown as visual cards:** "From idea to finished book in 5–20 minutes", "Your words and stories inside", "PDF + a link to share". "No sign-up" removed. | agreed |
| 5 | **"Saved" indicator** only appears once something has been entered. | agreed |
| 6 | **No live book panel during the interview.** Steps: Idea → Details → Your touch → Title → Outline, with the stepper on top and all attention on the question. The book "opens up" from Outline on. | agreed |
| 7 | **Theme & mood as mood pictures** (generated illustrations per mood), not colour swatches. | agreed |
| 8 | **Length options get icons.** | agreed |
| 9 | **Your touch:** a clear "Listening…" state with live transcript, and an expanded view to reread and edit what was dictated. | agreed |
| 10 | **Title selector redesigned** (stronger cards). **Author's mark:** optional signature (draw or upload) and author photo — used on the title page / "About the author". | agreed |
| 11 | **Outline chapters** get better visual treatment (icons, clean highlight). | agreed |
| 12 | **Writing starts with the cover:** variants, a chat to describe the cover you want, regenerate — then chapters. The cover block disappears from the Book screen afterwards. | agreed |
| 13 | **Book screen = book + chat**, both large; chapter list collapsed by default into a slim chapter stepper (Cover ✓ · 1 · 2 · 3 …); no "3 of 6 / ~40 s" tiles; "Edit text" stays secondary — the chat (voice or text) is the main way to edit. | agreed |
| 14 | **Finish book** is available only when every chapter is ready; pressing it earlier explains why. The finish check still lets you finish without a failed chapter. | agreed |
| 15 | **Book style:** choose how rich the book is — Rich (illustrations, tips, call-outs) / Classic (text with chapter art) / Plain (just text). | agreed — on the Outline step, changeable later (toggle or chat) |
| 16 | **Guide / Story choice removed from the start.** The book type is detected from the idea ("Looks like a guide · change") and the Details questions adapt. | agreed |
| 17 | **Interview layout:** one focused column with the step illustration (no right panel); Outline switches to two columns — calm visual on the left, the work on the right. | agreed |

## What we move away from (and why)

- **Live book panel from the first answer** (approach B's signature) → it distracted more than it engaged. Engagement now comes during writing, where it matters (brief: "stay confident and engaged" *during generation*).
- **Stat tiles with time estimates** → estimates of thinking time were false precision.
- **Guide / Story as the first decision** → asked before the user had said anything (proposed).
- **Colour-swatch moods** → abstract for a non-designer.
