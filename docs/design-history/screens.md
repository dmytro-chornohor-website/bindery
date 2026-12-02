# Screens

> **Design-stage draft.** Kept to show how the product evolved. The final product is the live prototype, described in the [README](../../README.md); where this page disagrees with it, the README and the code win.

Figma page "04 Screens". Desktop 1440 × 900. Built from design-system components, variables and text styles. v2 followed the owner's critique of v1 (monotone and colourless); **v3** (below) is the last Figma version, and the coded prototype went further (new home page, interview polish). v1 is on the "Archive" page and in [`screens/v1/`](screens/v1/). The Figma file is a private working file and is not part of the submission; the PNG exports here are the record.

| # | Screen | Figma node | Local export |
|---|---|---|---|
| 01 | Start | `33:923` | `screens/v2-01-start.png` |
| 01b | Start — Replace draft dialog | `33:1673` | — |
| 02 | Studio — Idea | `37:952` | `screens/v2-02a-studio-idea.png` |
| 03 | Studio — Details | `31:647` | `screens/v2-02-studio-details.png` |
| 03b | Studio — Your touch (optional) | `49:2318` | `screens/v2-02b-studio-your-touch.png` |
| 04 | Studio — Title | `38:1097` | `screens/v2-02c-studio-title.png` |
| 05 | Studio — Outline | `38:1354` | `screens/v2-02d-studio-outline.png` |
| 06 | Book — Writing | `33:1089` | `screens/v2-03-book-writing.png` |
| 06b | Book — Compare | `33:1229` | `screens/v2-04-book-compare.png` |
| 06c | Book — Cover view | `33:1368` | `screens/v2-05-cover-view.png` |
| 06d | Book — Errors (failed chapter, offline) | `40:1588` | `screens/v2-03d-book-errors.png` |
| 06e | Book — Finish confirmation | `40:1830` | `screens/v2-03e-book-finish.png` |
| 07 | Done | `33:1540` | `screens/v2-06-done.png` |
| 08 | Shared reader — desktop | `41:2025` | `screens/v2-07-reader-desktop.png` |
| 09 | Shared reader — mobile 375 | `41:2133` | `screens/v2-08-reader-mobile.png` |
| — | Covers — example books (page 03) | `23:193` | — |
| — | Cover system — own topic (page 03) | `27:896` | — |

## v2 visual language
- App background: the `Canvas/Gradient` style (peach → cream → light sky).
- Left icon rail (My book · Start · Examples · Help), active item black — from the owner's reference.
- Light sky tint for wells, fields and stages instead of grey; tinted Stat tiles (peach, sky, mint, lilac, butter) carry key numbers.
- Generated illustrations in one style: Start hero, step banner, chapter opener, Done celebration, example-cover art (`assets/generated/`).
- Mood picked by palette swatches; selected state everywhere = black (outline + check on swatches, fill on chips / options / steps).
- Cover view adds a "How it looks in a store" check at 100 and 64 px (Apple Books' thumbnail guidance from research).

## Studio — Step 2 Details

- **Layout:** top bar (brand · step pill · saved status, help, menu) → two panels with a 16 px gap: interview (580 px) and live book (fills).
- **Interview panel** follows the spacing ladder: question group (4 / 8) → audience group (field ↔ example chips 16) → outcome → theme & mood → length → actions pinned to the bottom (32 between groups).
- **Live book:** the cover reacts to "Theme & mood" (Warm & homely shown). "Taking shape" lists what the tool understood — the user's answers turned into the book's spec — and a placeholder for the outline that arrives after the title.
- **Cover (Warm & homely):** cream paper, Newsreader title, a geometric "plate" motif in terracotta and saffron; real text, never inside an image.

Icons: Vuesax / Iconsax "Bulk" set (owner's choice, Figma node `17:277`). Licence: free icons may be used commercially without attribution; reselling or redistributing the icons themselves is not allowed ([Iconsax usage rules](https://docs.iconsax.io/license-and-terms/license)). The terms have changed over time — check again before a real launch.

## Start
Two ways in — **Write a guide** / **Write a story** (with examples under each, so memoirs and recipes have an obvious home). "Continue your book" appears only when a draft is saved on this device. Right panel: the four example books (the four fully written simulated books) with their moods — "see what you'll get" before committing.

## Book — writing and review (one screen)
Three columns, like the owner's reference: **contents** with progress ("Chapter 3 of 6 · about 40 seconds left") and a status per chapter; **reader** in book typography; **tools** — cover variants (three takes on the chosen mood) and "Adjust chapter" (Shorter, Simpler, More examples, Change tone, or free text), plus the AI disclaimer. "Finish book" sits in the top bar; "Stop writing" keeps what's written.

## Book — compare
After an adjustment the reader splits into **Before** and **After**; the new version is outlined in the accent colour. "Keep new" / "Keep original" — the only rollback mechanism.

## Done
Big cover on the left. Right: Download PDF (main action), share link with Copy, open the reader page, the hidden "Publishing on Kindle or Apple Books?" → EPUB with the KDP AI-disclosure note, then Edit book / Start a new book.

## Covers
Four moods, four different systems — not one template with swapped text: Warm & homely (cream, plate motif, serif), Calm & minimal (sage ruled lines, light serif), Dark & mysterious (navy night, lighthouse beam, italic serif), Playful (sunny yellow, kite, heavy rounded sans). Author names on the example books are sample content.

## Cover system for the user's own topic
Decision (owner, after review): a free topic never borrows an example book's art. The cover is built from the chosen mood — palette, typeface and one of three abstract layouts: **Orbit** (concentric circles), **Bands** (stripes in the lower third), **Type** (large title with a rule). The three cover variants on the Book screen are these three layouts. Title, kicker and author are real text and fit by shrinking the title size, never by breaking words.

## Added in the completeness pass
- **Idea / Title / Outline** steps, each with its own illustrated banner; step tabs carry icons (idea, reader, title, outline) and a check when done.
- **Keyboard hint** (⌘ ↵) next to every main Continue / Write button.
- **Example chips with icons** (Idea) and **adjust presets with icons** (Shorter, Simpler, More examples, Change tone).
- **Outline row** component: drag handle, numbered peach dot, summary, edit / delete; tools: Add chapter, Another outline, Paste my own.
- **Title options** set in the book serif, so titles are judged as they'll look on the cover; "Write my own title"; author name.
- **Errors**: one failed chapter (Retry inline), offline banner in the top bar, progress tile switches to "Paused".
- **Finish confirmation**: checklist (cover, chapters ready, the failed chapter with Retry), AI disclaimer, "Finish without chapter 4".
- **Done**: link preview card (how the link looks in a chat).
- **Shared reader** desktop + mobile: cover, title, meta tiles, Start reading, contents, "Make your own book".

## Senior detail pass
- **Logo:** generated in Figma (two options). Chosen: a **B whose lower bowl ends in a ribbon bookmark** — readable at 24 px, about books, not about "AI". Rejected: a book with a sparkle (the sparkle is the standard AI cliché). Components `Logo / Mark` (`43:264`) and `Logo / Lockup` (`43:270`), used on every screen.
- **Status you can trust:** "Saved · just now" instead of "Saved"; the resume card says when you last edited ("Edited 2 hours ago · Step 2 of 4").
- **Lower anxiety before starting:** Start shows "About 5 minutes · No sign-up · PDF + share link".
- **Affordances:** hover "Read" pill on example covers; rail tooltip with its shortcut (demonstrated on Details); keyboard hint next to every main action.
- **Expectations before the wait:** Outline says "Writing takes about a minute. Read each chapter as soon as it's ready." right above "Write my book".
- **Let people take over (Google PAIR):** "Edit text" in the reader header — the user can always fix a sentence by hand.
- **Fewer clicks to share:** link preview card now holds Copy link; quick targets Email · Message · QR code.
- **Title step:** "3 more ideas" as a tinted action with a refresh icon (was a plain text button).

## Personal touch + 5% polish
- **Your touch** (step 3 of 5, optional): a story box with live dictation (Mic button — Listening state with level bars), privacy note, *Must include* and *Leave out* tag lists, "Skip for now". The first-page preview shows the story as a **From the author** note in real time.
- **Chapter editor** replaces the preset panel on every Book screen: a chat scoped to the chapter (editor vs. user bubbles, voice messages marked "Voice · 0:06"), quick replies with icons, thumbs up / down, composer with mic and send, AI disclaimer. Compare state dims the composer until a version is chosen.
- **From the author** note appears inside the chapter text.
- **Live book panel:** cover + three stat tiles + "Your idea / Next" card on top, a full-width **First page** preview with "Read sample" below — no dead space.
- **Depth:** `Shadow/Soft` on panels, `Shadow/Card` on inner cards, `Shadow/Raised` on floating elements, 1 px sky hairline on panels.
- **Steps:** done steps get a mint background and green label; 5 steps with icons.
- **Start:** icon tiles back on Guide / Story (owner's preference) on white cards with a card shadow.
- New components: Chat bubble, Mic button, Tag, plus three effect styles.

## v3 (current) — after the owner's product walkthrough
Figma page "🖥️ 04 Screens v3" (the v2 page is kept as history). Changes and reasons: [`product-v3.md`](product-v3.md). Local exports: [`screens/v3/`](screens/v3/).

| # | Screen | Figma node |
|---|---|---|
| 00 | Welcome — first visit | `61:3` |
| 00b | Welcome — returning visitor (Continue draft) | `61:114` |
| 01 | Idea — book type detected from the idea | `62:138` |
| 02 | Details — mood pictures, length with icons | `64:290` |
| 03 | Your touch — listening, live transcript | `65:406` |
| 03b | Your touch — expanded transcript | `65:745` |
| 04 | Title + author's mark (name, signature, photo) | `66:749` |
| 05 | Outline + book style (Rich / Classic / Plain) | `67:851` |
| 06 | Cover — choose, describe in chat, regenerate | `68:1110` |
| 07 | Book — reader + chapter editor chat, chapter stepper, locked Finish | `69:1252` |
| 07b | Book — compare before / after | `70:1434` |
| 07c | Book — finish check | `70:1742` |
| 08–10 | Done, shared reader desktop / mobile (carried from v2) | `70:2085`, `70:2143`, `70:2194` |
