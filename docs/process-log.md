# Process log — how I worked with AI

A running log, kept from day one, of how this project moved from brief to working product. Every entry separates four things:

- **My decisions** — what I chose, and why.
- **What Claude did** — the work I delegated to AI (Claude Code, with my own rule plugin `studio`).
- **Corrections** — where I pushed back, changed or rejected AI output.
- **Learned** — what the step taught us and what it changed.

Tools: Claude Code (Opus) as a design/engineering partner · `studio` — my own Claude Code plugin that encodes how I work: stages (research → strategy → design → build → QA), design and quality checklists, and independent review agents (product designer, product critic, QA) · Figma for research boards and UI · Next.js + TypeScript on Vercel.

A note on Figma: the day-1 drafts (research boards, variables, components, screens) lived in a private Figma working file that is not part of the submission. Exported screens are in [`design-history/screens/`](design-history/screens/); from day 2 the code is the source of truth, including the design system.

---

## Day 1 — 2026-11-30

### Kickoff and setup

**My decisions**
- Treat the brief as a real client project: the hiring contact is the stakeholder, so questions go to them early, not at the end.
- Rule set for this project: base workflow, web interface, product thinking, client delivery, licences only. No backend/security or marketing rules — the prototype has no server, login or public SEO pages.
- Stack: Next.js + TypeScript on Vercel — native to the required host, one URL per step so the browser Back button works.
- Research and design are done in Figma first; every finding is mirrored into Markdown in this repo so the reasoning is reviewable.

**What Claude did**
- Read the brief, set up the project folder and the Figma file structure.
- Proposed the rule set and stack with pros and cons; I picked from the options.

### Scope decisions (answered myself instead of asking the stakeholder)

**My decisions**
- **User:** someone who wants to write a book but isn't a writer — I'm that user myself, so I used my own expectations as the first test.
- **Length is the user's choice:** a step in the flow asks how long the book should be — from a short guide to a full novel. I might want to write a novel; the tool shouldn't assume a lead-magnet PDF.
- **PDF only:** as a non-technical user I'd only know PDF. EPUB would be a choice most people can't make, so I cut it.
- **Own brand:** the product is fictional, so we name it and design its identity ourselves.
- **Public repo:** reviewers get read access with no friction.

**What Claude did**
- Drafted six clarifying questions for the stakeholder; I turned them into decisions instead ([`design-history/questions-for-stakeholder.md`](design-history/questions-for-stakeholder.md)).

**Corrections**
- Claude assumed a typical lead-magnet length; I widened it to any length, including fiction — this means the flow must handle both a novel (characters, plot) and a practical guide (chapters, how-to).

**Learned**
- Letting users pick length makes generation time vary a lot — the waiting experience must scale from seconds to "this will take a while".

### Research — started

**My decisions**
- Research scope: competitors, waiting-for-AI patterns, control over AI output, error recovery, cover design, target users, export/share.

**What Claude did**
- Ran desk research in a background agent: 9 tools, review sites, NN/g, Google PAIR, Microsoft HAX, Apple HIG, CHI papers (`docs/research.md`, every claim linked, facts separated from inferences).
- Built a research board in Figma (page "01 Research") from a reusable card component.

**Corrections**
- Research pointed to short lead-magnet guides and EPUB as a second format. Both conflict with my scope decisions (any length; PDF only). I kept my decisions and logged the conflict openly on the board instead of hiding it.

**Learned**
- Where AI fell short: it cannot test tools hands-on (no accounts), and G2 / Canva blocked fetches — those claims are marked second-hand.
- Biggest takeaway: no verified tool combines AI writing and real design in one guided flow — that is our opening.

### EPUB — research changed my mind (partly)

**My decisions**
- I had cut EPUB. Research showed that people who want to publish on Kindle need it. I kept PDF as the main download and agreed to hide EPUB behind "Publishing on Kindle / Apple Books?" — beginners never see a format choice, publishers don't hit a wall.

**What Claude did**
- Flagged that the research contradicted my decision and proposed the hidden-option compromise.

### Personas, job stories and three approaches

**My decisions**
- The primary user is the beginner the brief describes. I asked whether we still serve people who've done this before — yes, through shortcuts in the same flow (progressive disclosure), not a separate expert mode.

**What Claude did**
- Wrote proto-personas (two primary archetypes: non-fiction "I know something worth sharing" and fiction "I've always wanted to write a story", plus a secondary experienced creator), 7 job stories, and three different flow approaches with a recommendation ([`personas.md`](personas.md), [`design-history/product.md`](design-history/product.md), Figma page "02 Flow & IA").

**Corrections**
- Two primary archetypes instead of one: my "any length, up to a novel" decision means a guide and a novel need different questions, so the flow branches early.

**Learned**
- Proto-personas are assumptions until tested; every claim is marked fact or assumption so reviewers can see what is evidence and what is a bet.

### Flow — approach B chosen

**My decisions**
- Picked approach B, "interview + live book": one question at a time on the left, the book building live on the right. It turns the wait into part of the experience and shows value from the first answer.
- Asked a basic scoping question — is this a website, web app or mobile app? Answer from the brief: a desktop web app; only the shared book page must work on phones.

**What Claude did**
- Mapped the full flow: 13 steps, branches, shortcuts, and an error table where every failure has a way forward ([`design-history/flow.md`](design-history/flow.md), Figma "02 Flow & IA").
- Proposed a clearly labelled demo panel so reviewers can trigger failures on demand.
- Sent the flow to an independent product-designer review agent (fresh context, no access to my reasoning).

### Independent review → flow v2

**What Claude did**
- An independent `product-designer` agent reviewed the flow with fresh context: 1 Critical, 2 High, 6 Medium, 3 Low findings (full list in [`design-history/flow.md`](design-history/flow.md), "Review log").

**My decisions**
- **Critical — share link:** with no server, a link to browser-only data would open as "not available" for anyone else — exactly when an author shares the book with someone. I chose to encode the book in the link itself; the shared page rebuilds it on any device.
- **High — too many screens:** cut 7 screens before the book to 5 (book type moves to the Start screen; theme, mood and length go into one Details step, Short by default).
- Approved the rest: "Theme & mood" named in the UI (the brief asks for theme), Writing and Review merged into one Book screen, Finish became a confirmation panel, one rollback mechanism, simulation timing, memoir hint, small contradictions removed.

**Learned**
- A self-review would have missed the share-link problem: it only shows up when you imagine someone *else* opening the link. Fresh-eyes review earns its place.

### How the "AI" answers any topic without an API

**My decisions**
- I asked the key question myself: if someone types their own topic, does the tool simulate *that* book — and doesn't that require an API? Yes: either pre-written text (no API) or a real AI (API). I chose simulation: 4 fully written books for the example chips, and the user's own words in the title, cover, chapter names and introduction for any other topic. We say so honestly in the video.

**What Claude did**
- Explained the trade-off (real AI = key, costs, abuse protection, timeline risk) and recommended simulation.

### Name, direction and references

**My decisions**
- Name: **Bindery**. I rejected the metaphor concept Claude proposed (a "bindery workshop" with a spine that grows per chapter) — it didn't add anything for the user. The visual language follows my reference directly.
- References: a dashboard shot for its spacing and clarity; Linear for product craft (though its look is too plain — no colour, no visual elements); Animate UI as the component base.

**What Claude did**
- Proposed three directions built from product facts ([`design-history/direction.md`](design-history/direction.md)), analysed my references into "take / don't take" ([`design-history/references.md`](design-history/references.md)), checked the component library's licence and requirements on npm and GitHub, and checked the name.

**Corrections**
- Claude called my dashboard reference a generic "Dribbble" look; I disagreed — its spacing and clarity are exactly what I want, and we follow it. My Linear critique set the rule: the interface stays calm, colour lives in the book (covers, spine, chapter openers).

**Learned**
- "Bindery" is already used by several products, including a paid EPUB/PDF tool for writers — acceptable for a fictional test, worth knowing for a real launch.

### Design system — foundations

**What Claude did**
- Created 78 Figma variables: primitives (warm neutrals, one orange accent, status colours), semantic colour tokens aliased to them, spacing scale with relationship tokens taken from my reference's rhythm (panel gap 16, panel padding 24), and radii. Every variable has a scope and a CSS name for code.
- Built a specimen with two type pairings (UI sans + book serif) on real content for me to choose (`docs/design-system.md`).
- Checked text contrast: lighter greys are reserved for disabled states so body text passes WCAG AA.

### Type, spacing rule and core components

**My decisions**
- Type: Plus Jakarta Sans + Newsreader (option 2).
- The spacing rule is the most important one: things that belong together must sit *visibly* closer than things from the next block. A tiny technical difference (12 vs 16) doesn't count — the eye won't see it.

**What Claude did**
- Turned my rule into tokens: a 4 → 8 → 16 → 32 ladder (each step about ×2), plus panel padding 24, and a demo board in Figma that shows the ladder on a real interview panel.
- Created 16 text styles and 6 components with states, all bound to variables: Button (15 variants), Icon button, Chip, Text field, Chapter status, Banner.

**Corrections**
- First pass of the demo panel showed the field label duplicating the question ("Who is this book for?" twice) — added a "Show label" switch and hid it there.
- "Writing" and "Failed" chapter rows were both tinted and looked alike — Writing now stays white with an orange icon.

### Icons and the first key screen

**My decisions**
- Icon set: Vuesax / Iconsax "Bulk" (two-tone). Claude swapped every icon in the components to it.

**What Claude did**
- Built the main Studio screen (Step 2 — Details) entirely from components and tokens: interview panel on the left, live book on the right with the cover reacting to the chosen mood ([`design-history/screens.md`](design-history/screens.md)).
- Checked the icon licence (free for commercial use, no resale).

**Corrections**
- The Bulk set has no plain arrow — the button arrow uses the in-circle arrow from the same set.
- First render overflowed the interview panel and collapsed the summary column; widened the panel to 580 px so chips and length options fit on one line.

### Key screens and covers

**What Claude did**
- Built Start, Book (writing + review as one screen), Book — compare before/after, and Done, all from components; four cover components, one per mood, used on Start and Done ([`design-history/screens.md`](design-history/screens.md), PNG exports in [`design-history/screens/`](design-history/screens/)).
- Sent the screens to an independent product-designer review.

**Corrections (Claude's own checks)**
- Scaled covers broke their type (text boxes scaled, fonts didn't) — switched to proportional rescale.
- Two covers had art overlapping titles (lighthouse tower, kite) — moved the art.
- Cover thumbnails overflowed their card — tightened the gap and sized them to fit.

### Screen review → fixes

**What Claude did**
- Independent product-designer review of the screens: 2 High, 7 Medium, 2 Low findings.
- Fixed without needing my call: the cover can now be seen large while writing (new "Cover view" state); "Finish book" is secondary until the last chapter is ready; the Adjust panel dims during compare; a "replace your draft?" dialog when starting a new book over a saved one; example chips under the hardest question ("After reading, they'll be able to…"); spacing fixes on Start (caption 8 / grid 32) and Done (share group 8, aligned left); EPUB became a real button; the share field shows a long encoded link truncated, as it really will be; removed the duplicate step counter.

**My decisions (after the review)**
- Own-topic covers are abstract, built from the mood (palette, typeface, three layouts); story art stays only on the four example books — a dragon story must never get a lighthouse.
- Trimmed the "Taking shape" column to what the tool derived (length, chapters) plus answers from earlier steps — no repeating the fields on the left.
- Start screen: mini covers instead of generic icon circles on the Guide / Story cards; a more concrete headline: "Bring an idea. Leave with a book."

### Visual v2 — my critique

**My decisions**
- I rejected the v1 look: apart from the Start screen it was monotone and colourless, like generic AI output. My reference has much more visual: a soft gradient background, sub-blocks tinted light blue rather than grey, accent colours, illustrations and images breaking up the text. More visuals, less text.
- I allowed Claude to spend Figma AI credits on generated illustrations.

**What Claude did**
- Archived v1 screens (Figma "Archive" page + PNGs in [`design-history/screens/v1/`](design-history/screens/v1/)).
- System: canvas gradient style, grey surfaces repointed to light sky tones, five accent tint families, new components — Mood card (palette swatches instead of text chips) and Stat tile (big number on a tinted tile, like my reference).
- Generated 8 illustrations in one consistent style (editorial, risograph grain, warm peach + sky palette): Start hero, four example-cover artworks, a "your reader" step banner, a Done illustration, a chapter opener. Originals saved in `assets/generated/`.
- Rebuilt the Studio screen as a v2 sample: icon rail, illustrated step header, mood swatches, tinted stat tiles next to an illustrated cover — before redoing the rest.

**Learned**
- Where AI fell short: its first pass followed "calm interface, colour only in the book" too literally and produced a sterile UI. My eye caught it; the reference showed the fix.

### Visual v2 — rolled out to every screen

**My decisions**
- Approved the Studio v2 direction and asked for perfection down to the smallest details.

**What Claude did**
- Detail pass on Studio: one left edge for illustration and text (they were 8 px apart), a single "selected" language (black — outline + check on mood swatches, fill on options, chips and steps), equal group-label sizes, example chips tinted sky so they never look like inputs, rail cleaned (Settings removed — nothing to set) and icons recoloured.
- Rebuilt Start, Book (writing, compare, cover view), Done and the replace-draft dialog in the v2 shell: gradient, icon rail, illustrations (hero, chapter opener, celebration), tinted stat tiles for progress, tinted share and publishing blocks.
- Added a research-backed detail to Cover view: "How it looks in a store" at 100 and 64 px (Apple Books' thumbnail guidance).

**Corrections (Claude's own checks)**
- Reader text column overflowed the narrower reader after the rail was added → fills the column now.
- Compare: the long "Before" text pushed "Keep original" off-screen → trimmed the sample.
- Done: the footer was cut off → shorter illustration banner, tighter rhythm.
- Re-scaled cover instances compounded their font scaling → recreated them cleanly.

### Completeness pass — missing steps and details

**My decisions**
- Asked Claude to find what was still missing — steps, icons, small details — and build it.

**What Claude did**
- Listed the gaps by priority and built them: the three missing interview steps (Idea, Title, Outline), an errors state (failed chapter + offline), the finish confirmation, the shared reader page (desktop and mobile), keyboard hints, icons on step tabs, example chips and adjust presets, and a link preview on Done. Two new components (Outline row, Title option), plus Chip with an optional icon and a Kbd hint. Three more illustrations for the step banners.

**Corrections (Claude's own checks)**
- Outline and Done overflowed their panels → shorter copy and tighter rows.
- The offline banner pushed the panels down and hid "Stop writing" → moved into the top bar.
- A chapter row lost its label when its component was swapped → read the label before swapping.

### Senior detail pass + logo

**My decisions**
- Asked for even more attention to detail on every screen — as a senior designer would — a logo generated in Figma, and more thought about usability.
- (Claude's pick, open to my veto) Logo option A — a B with a ribbon bookmark.

**What Claude did**
- Generated two logo marks in Figma, rejected the sparkle option as an AI cliché, built Mark + Lockup components and placed them on all 14 screens.
- Usability details grounded in the research: honest status ("Saved · just now", "Edited 2 hours ago"), an anxiety-reducing line on Start, a time expectation right before the long run, "Edit text" so the user can always take over, share targets, hover and tooltip affordances, keyboard hints.

**Corrections (Claude's own checks)**
- New elements pushed Outline and Done actions off-screen → removed a redundant hint line; merged the link field into the preview card (one block, one Copy button).

### Product: from constructor to *my* book

**My decisions**
- I noticed the flow felt like a constructor — every book would look alike, with nowhere to add what makes it mine. I wanted to talk to the tool, dictate my thoughts, say which chapter I like or don't, what to add and what to leave out. I asked whether we should add a chat.
- Agreed with Claude's narrower version: an optional "Your touch" step and a per-chapter editor chat, both with voice — not a general chat.

**What Claude did**
- Argued against a whole-book chat (a ChatGPT clone the simulation can't sustain) and found the honest trick: the author's own stories go into the chapters verbatim as "From the author" notes, so personalisation is real even with simulated AI. Checked that voice input works natively in the browser with no backend.

**Learned**
- My product instinct caught what the research had already named: "generic" is the top complaint. The fix wasn't more AI — it was giving the author's own words a place in the book.

### The last 5% + personal touch, built

**My decisions**
- Asked for the last 5%: soft shadows and hairline strokes on blocks, a nicer "Your book, live" panel without empty space, a soft background on completed steps, icons back on the Guide / Story cards (I preferred them to mini covers), and a way to read the book from the live panel.

**What Claude did**
- Three shadow styles (soft / card / raised) and hairline strokes applied across all 15 screens; mint completed steps.
- Rebuilt the live panel: cover with stat tiles and an idea card, plus a full-width first-page preview with "Read sample".
- Designed and built the new step "Your touch" (dictation, include / leave-out lists, live "From the author" preview) and the Chapter editor chat on all Book screens, with new components (Chat bubble, Mic button, Tag). One more generated illustration for the new step.

**Corrections (Claude's own checks)**
- The editor's thumbs were clipped in the narrow tools column → column widened to 372 px, shorter placeholder.
- The live panel overflowed its stage on first try → stacked layout (cover + spec on top, first page below).
- A text node named "Idea" was matched instead of the card frame → lookups now filter by frame type.

### Tinted blocks: stroke in the same hue + icons

**My decisions**
- Pointed at the stat tiles: tinted blocks need a stroke in the right colour, and probably icons.

**What Claude did**
- Turned it into a system rule: six tint-border tokens (one step darker per hue), applied to every tinted block on all screens (37 blocks), Tag variants and Stat tiles; Stat tiles got an icon slot coloured in their hue and icons chosen by meaning on all 28 tile instances.

**Corrections (Claude's own checks)**
- Icon next to the value squeezed narrow tiles ("Gui-de") → icon moved above the value.
- Taller tiles pushed "Stop writing" off the Book contents panel → tighter chapter rows.

### Buttons and icon colours — one system

**My decisions**
- Pointed at two top-bar buttons: different colours, and the chat (help) icon's colours didn't work.

**What Claude did**
- Found the root cause: the Bulk icon library had a hard-coded grey (#919EAB), and every icon swap fell back to it. Bound all 3,418 icon fills to the `icon/primary` token (old value logged), compared five tone options side by side and picked "black glyph on an 18 % back layer" for buttons (30 % on dark).
- Re-toned 76 icon buttons and 18 button arrows on every screen; unified in-context tools into one sky "tool pill" family; documented the five button roles.

### Stakeholder reply and a product-thinking audit

**Context**
- The stakeholder confirmed: treat the submission as the final product — design quality, micro-interactions and animations included; priorities are ours. (The stakeholder's message is summarised here rather than published, to keep a private conversation private.)

**My decisions**
- I wasn't sure our research and product thinking were strong enough and asked Claude for an honest check.
- Primary user stays as the brief defines it (anyone without writing or design skills); guide and story stay equal.
- No user interviews within the timeline — stated openly as a limitation.

**What Claude did**
- Named three gaps: research was desk-only with no visible line from insight to decision; the focus on a primary user looked blurry; no problem statement, success metrics, assumptions or explicit prioritisation.
- Wrote [`product-strategy.md`](product-strategy.md) (problem statement, user, six success metrics with events the prototype will log, seven assumptions with cheap tests, prioritisation table, ethics) and [`insights-to-decisions.md`](insights-to-decisions.md) (insight → decision → screen, plus research limitations; 18 rows at the time, 19 after the hands-on teardown on day 2). Russian board in Figma.

**Corrections**
- Claude recommended making the guide the primary scenario; I kept the brief's definition of the user — the product serves anyone without the skills, whatever they write.

**Learned**
- Where AI fell short: it couldn't do a hands-on competitor teardown in this session (the browser extension wasn't connected), so on day 1 that evidence was second-hand. The hands-on run came on day 2 (see "Hands-on competitor teardown" below).

### Product v3 — my walkthrough found the holes

**My decisions**
- I walked through every screen as a first-time user and dictated what didn't work ([`design-history/product-v3.md`](design-history/product-v3.md)): no welcome; a Guide/Story choice before I'd said anything; "Continue" a book that doesn't exist; dishonest "5 minutes" and a weak "No sign-up"; the live book panel stealing attention and showing a cover long before it's chosen; abstract colour moods; dictated text hard to reread; a weak title selector; the cover repeated on the Book screen; duplicated progress; "Finish" before anything is finished; a chat that must be the main editing tool; no control over how rich the book is.
- New ideas of mine: the author's signature and photo, a cover step with a chat to describe the cover, and a "book style" choice (rich / classic / plain).
- Accepted three of Claude's proposals: detect guide vs story from the idea, one focused column for the interview, book style on the Outline step.

**What Claude did**
- Turned the dictation into 17 numbered changes and a "what we move away from" list, flagged the three open points as questions with a recommendation each.

**Learned**
- The approach B signature — a live book from the first answer — looked great on paper and distracted in practice. Walking the flow as a user beat reviewing screens one by one.

### v3 screens built

**What Claude did**
- Built the v3 flow on a new Figma page (v2 kept as history): Welcome (+ returning state), the interview as one focused column with no live book panel, book type detected from the idea, six generated mood pictures instead of colour swatches, length with icons, a dictation state with live transcript plus an expanded transcript editor that flags low-confidence words, title cards with the author's mark (signature + photo), Outline as calm visual + work with a Book style choice, a new Cover step (variants, describe-in-chat, regenerate), and the Book screen as reader + large chapter chat with a collapsed chapter stepper and a locked Finish that explains itself.

**Corrections (Claude's own checks)**
- A cloned step tab rendered black because its bound colour hadn't resolved in the copy → paints are now created with the token's resolved value as the base colour.
- Details overflowed with mood pictures → smaller banners on all interview steps.

### Code — the prototype, end to end

**My decisions**
- Stop designing and go straight to code: v3 in Figma was enough to build from.
- Build on Animate UI primitives (or other libraries where they serve better) so the micro-interactions the stakeholder asked for come from a solid base, not hand-rolled effects.

**What Claude did**
- Mirrored the Figma tokens into CSS (colours, the 4/8/16/32 spacing ladder, radii, shadows, type scale, three durations and two curves) and built the components on top: buttons in the five design-system roles, Bulk icons exported from our Figma library, chips, option and mood cards, tag lists, dialogs (Animate UI on Radix), a mic button, a chat panel shared by the cover and the chapter editor.
- Built every v3 screen as one app: Welcome with a returning-visitor state, the five-step interview, cover choice with chat, the Book screen (reader + chapter editor, chapter pills with live progress, Rich / Classic / Plain toggle, Before / After compare, editing text by hand), the finish check, Done (PDF built in the browser, share link with the whole book inside it), and the reader page friends open.
- Wrote the simulation as plain, tested functions: book type detection, filling the user's words into template books, outlines, chapter edits and cover edits. A separate agent wrote the six books (four examples, two templates checked against three very different topics each).
- Added demo controls for reviewers and console analytics events for the metrics in `product-strategy.md`.
- Tests: 24 unit tests (simulation, share link) and 12 browser tests (happy path, chapter editor, failed chapter, offline, failed PDF, autosave, axe accessibility on four screens, the reader on a phone). CI from my studio plugin's template, adapted.

**Corrections (found by Claude's own screenshots and tests)**
- Text on black buttons vanished and chips had the wrong size: the class-merging library didn't know our custom type scale and dropped classes → taught it the scale.
- Double focus rings: base styles sat outside a CSS layer and beat the utilities → moved into the base layer.
- “Finish book” explained nothing when clicked — tooltips close on click → replaced with a hint that also shows on click.
- A title built from a long idea (“Starting a Vegetable Garden on a Small Balcony, Made Simple”) was too long for a cover → titles use the core of the topic.
- The Done screen said “~7 pages” after promising “~20 pages” → pages are now counted the way the A5 PDF comes out (≈21 for a short book).
- The PDF cover ignored the chosen design and hyphenated the title → the book now carries its cover layout; no hyphenation.
- Grey helper text failed contrast on tinted backgrounds (axe) → tertiary and success text tokens darkened slightly.

**Learned**
- Screenshots after every screen caught what type-checks never will (invisible text, wrong numbers). Machine checks plus a look at the result, every time.

### Responsive pass

**My decisions**
- I opened the prototype and said it simply: there is no responsiveness. The brief asks for desktop, but people will open the link on a laptop or a phone.

**What Claude did**
- Measured first: every screen at 375, 390, 834 and 1024 px. Found sideways scrolling on three phone screens, a header that content slid under, the chapter chat stranded below a long chapter, full-screen-height blocks leaving empty space, and two-column layouts squeezed at 1024 (truncated chapter names, style cards breaking letter by letter, a thin hero picture).
- Fixed it with rules, not per-width patches: full-height cards only from tablet up; two-column work screens only where both columns fit (book and cover from 1024, outline's picture column and the Welcome split from 1280); single-column grids that can shrink; a blurred backing behind the sticky header; on phones the step actions stick to the bottom, "Back" becomes an arrow, and the chapter editor becomes a bottom sheet.
- Added browser tests: no sideways scroll at 375 / 768 / 1024 / 1280 px, and the bottom sheet opening on a phone.

**Learned**
- The root cause of most overflow was one CSS default (a grid column won't shrink below its content). Finding the cause fixed three screens at once.

### New home page

**My decisions**
- I gave Claude a reference landing page (an editorial photo site built on GSAP) and asked for a home page like it.
- Approved the plan: a 3D wall of covers that unfurls on scroll, three features, a gliding strip of covers, an "edit by asking" scene, a "who it's for" block. No dark theme (the app has none), no GSAP (Motion is already in the project).
- Chose four kinds of people for "who it's for" instead of the reference's invented creators.

**What Claude did**
- Built every visual from what the app really produces: the wall and strip are the app's own covers for each title Bindery suggests in the example books; the editing scene shows the real "simpler" edit from *Dinner in Twenty*.
- Replaced the reference's made-up counter ("322,572") with a true figure: 5–20 minutes from idea to book.
- Generated four portraits in the project's illustration style for the people block; each links to the matching example book.
- One scroll-progress hook drives every scene; with reduced motion it jumps to the finished state. The strip can be paused and still scrolls by hand.
- Tests: a cover opens its example book; with reduced motion every scene is fully visible.

**Corrections**
- The new heading sizes didn't show up until the dev server was restarted (stale CSS).
- axe found the "Big type" cover in the calm mood at 3.97:1 contrast — a real issue in the app too → that palette colour darkened.

**Learned**
- A reference is a direction, not a source of facts: keep its motion and composition, replace every number and name with real ones.

### Large screens

**My decisions**
- I flagged it again: on large desktop monitors everything lived in a narrow container.

**What Claude did**
- Admitted the first "responsive pass" had misread me: it fixed phones and tablets, not large screens.
- Fixed it at the root instead of per width: every size in the app (type, spacing, radii, icons, containers) moved from fixed pixels to rem, and the root size grows smoothly from the 1440×900 reference up to 1.375×. It follows the smaller of width and height, so an ultrawide gets room for layout rather than giant type.
- Gave the wide layouts more room (book, cover, finish and outline screens; the home page sheet and its content column). Reading and interview columns stay focused on purpose — they just grow with everything else.
- Test: at 3440×1300 the interface is 1.375× and nothing scrolls sideways (home and book screens).

**Corrections**
- The dev server kept serving stale global CSS after edits → restarted; checked the computed size in the browser instead of trusting the edit.

**Learned**
- Check on the screen the person actually uses. A note about responsiveness meant large desktop monitors, not phones.

### Animated background

**My decisions**
- Gave Claude a WebGL shader ("Mesh drift", from the 21st.dev Shader Builder) and asked for an animated background like it, everywhere.

**What Claude did**
- One canvas behind every page, recoloured from the reference's dark magenta to the Bindery canvas palette (cream, peach, sky, lilac, butter), so the light design and the white panels stay as they are.
- Kept it light on the machine: rendered at reduced resolution and 30 fps (a soft blur doesn't need more), paused when the tab is hidden; phones, tablets and reduced-motion get one still frame; without WebGL the old CSS gradient shows.

**Corrections**
- The first version showed plain white: React's development double-mount released the WebGL context and the second mount drew on a dead one. Restored the reference's deferred release.

### Home without the white sheet + smooth scroll

**My decisions**
- The home page must not sit in a white container: content lies directly on the animated background and is laid out to the width of my screen.
- Connect Lenis for soft, inertial scrolling across the whole site, since the home animations are driven by scroll.

**What Claude did**
- Removed the sheet; the header floats over the first screen, which now pins at full screen height. The content column spans the screen with side margins that grow with its width (no fixed maximum); the editing scene caps its height to the window so it never outgrows the screen.
- Small grey text on the coloured background moved one step darker to keep contrast.
- Lenis 1.3.29 (checked on npm, Nov 27 release): native window scroll, so sticky scenes keep working; nested scrollers (chat, dialogs) scroll natively; reduced motion turns smoothing off. The scenes' own extra smoothing was removed — Lenis gives the inertia now.
- Tests: the wheel scrolls gradually with inertia; an open dialog stops the page scrolling behind it.

**Learned**
- A test that passes even with the fix removed proves the fix wasn't needed: Lenis already respects the dialogs' scroll lock, so that code went.

### Breathing room, bigger covers, softer scroll

**My decisions**
- More space between sections; every section at least one screen tall. The cover section must not be cut off — fewer covers, but bigger.
- No page scrollbar anywhere on the site. Scroll twice as smooth. Keep the navbar as it is.
- New, beautiful covers for every example book — the old ones looked weak.

**What Claude did**
- Generated 12 illustrated covers (three per example book) in one painterly style, with a calm top area for the title. They replace the old art in the app, the reader and the PDF; the home wall and strip now show only illustrated covers.
- The cover strip is one row of large covers sized by the screen height, so the section always fits one screen. Every home section is at least a screen tall with generous padding.
- Page scrollbar hidden (inner scrollers like the chat keep theirs); Lenis smoothing halved (lerp 0.09 → 0.045).
- Test: each home section is at least one screen; the cover section fits in one (1440×860 and 3440×1300).

### Draft card, hovers, centred features, strip start, full-width thread

**My decisions**
- The unfinished book on the home page needs a cross to delete it (with confirmation), and clicking it should continue the book.
- Buttons had no hover and no hand cursor — they must.
- The three-steps section: fully centred, not a full screen tall.
- The cover row was still cut off at the start.
- The last section didn't feel responsive: run the thread to the screen edges; the button sat too close to the content.

**What Claude did**
- Draft card is now one big button (resume) with a delete cross in its corner; deleting asks first ("can't be undone; shared links keep working").
- Root cause of the missing hand cursor: Tailwind 4 resets buttons to the arrow cursor → one global rule for everything clickable. Main buttons got a visible hover (lift, shadow, arrow nudge).
- The cover row now waits until it is almost fully on screen, holds for a second, then glides; it rewinds when out of view, so the first cover is always seen whole.
- The thread is drawn in the field's own coordinates and extended to both screen edges, so it still meets the cards at any width. "Start yours now" became a spaced pill button.
- Tests: card resumes, delete with cancel/confirm survives reload, hand cursor.

**Corrections**
- I had removed the Lenis pause for open dialogs because one test passed without it. Repeating the test exposed it as flaky (~1 in 9 runs the page behind moved ~40 px) → the pause is back; 59 of 60 repeat runs pass, the one miss was a timeout under load.

**Learned**
- One green run proves little for timing-sensitive behaviour; repeat it before deleting a safeguard.

### Studio walkthrough: three phases

**My decisions**
- Walked through the studio and listed what was wrong: cropped faces in the step art, error-looking orange focus, a stray tip, a Mac-only ⌘↵ hint, no progress near the button, an unreadable mic icon, an unexplained "Leave out", titles that could overflow the cover, no pages per chapter, Rich and Classic looking the same, no pictures in the book, a share link invisible until clicked, chat text spilling out, dictation that should work as a demo.
- Starting has to be effortless, especially in a demo, so my first idea was to turn whatever is typed into "Dinner in 20 minutes…". Claude pointed out the cost: anyone typing their own idea would think the field was broken, and it breaks paste and screen readers. Together we landed on a better answer: a ghost hint that shows the example, plus a "Type it for me" button that fills it in on request.
- Mood stays visual; length changes the chapters and the honest page count. All three phases first, then deploy.

**What Claude did**
- Phase 1: focal points for every step illustration; blue focus; tip moved by the button; five-step progress by Continue on every step; "Type it for me"; a redrawn, fully opaque mic icon; hints and limits (title 60, name 40, chapter titles 80) with smaller cover type for long titles; per-chapter and total pages computed from the text the book will really get; numbered preview when pasting an outline; chat text wraps; the share link shown as text (a truncated read-only input can stay blank in Safari).
- Phase 2: illustrations for every dinner chapter (hero in Rich, vignette in Classic, none in Plain) in the studio, reader and PDF; the cover step offers three drawn covers and "3 new covers" moves to the next three; two long-only chapters so Long is really longer (21 / 28 / 34 pages).
- Phase 3: dictation works for real where the browser can, explains how to allow a blocked mic, and plays a demo dictation otherwise — with a visible Stop; the chapter and cover chats dictate the same way; Edit text now edits every piece of text (headings, lists, tips, quotes).

**Corrections**
- Real page counts showed Medium and Long were identical — labels now show what each length produces instead of "~60" and "~200".
- The mic button's hidden label didn't match its visible word — fixed (label in name).

### Published: GitHub and Vercel

**My decisions**
- Go ahead with a public repository and a Vercel deploy. Keep the git history as it is; remove the stakeholder's contact details from the current files.

**What Claude did**
- Checked the repository for secrets and personal data before the first push; translated the internal notes; created `github.com/dmytro-chornohor-website/bindery` and deployed to Vercel (https://bindery-flax.vercel.app), with every push to `main` deploying automatically.
- Measured the live site in Chrome: largest content painted in 1.3 s on desktop and 0.8 s on a throttled phone profile, no layout shift, about 1 MB per visit. (Google PageSpeed's free daily quota was exhausted, so the numbers come from the browser's own performance API.)
- Ran the whole flow on the live site, down to the PDF (3 MB with illustrations) and the share link opening in the reader — no errors.

**Corrections**
- CI failed three times on a clean, slower machine while everything passed locally: Next's generated types didn't exist yet; the inertia test timed milliseconds; Chromium ships an unprefixed `SpeechRecognition` the mock didn't cover; smooth scrolling made clicks wait for moving targets. Fixed the causes (generate types first, measure scroll duration instead of time between commands, stub both names, reduced motion by default in tests). CI is green: 29 of 29.

**Learned**
- "Passes on my machine" isn't the bar. The first CI run is where timing assumptions show up.

### Card-stack steps

**My decisions**
- Animate the first steps like a card stack I found (a 21st.dev component): the next cards peek from behind, the front one drops away, the rest move forward.

**What Claude did**
- Built it for the first four steps: the next one or two steps peek from behind with their names, so you see how many are left; Continue drops the card and pulls the next one forward with a no-bounce spring; Back slides it back into the stack; reduced motion becomes a plain fade.
- Tuned it from screenshots taken mid-animation: smaller peeks so Continue still fits on a 900 px screen, and a short, quick return so going Back never shows the empty stack.

**Corrections**
- During the animation the leaving card was still clickable — a second Continue could be pressed. The leaving card is now inert and hidden from screen readers; a test checks there is only one Continue mid-animation.

### Confetti on a finished book

**My decisions**
- When the book is done, confetti should fly in beautifully from every side (example: a canvas-confetti component).

**What Claude did**
- canvas-confetti 1.9.4 (checked on npm, ISC licence), loaded only when needed: bursts from the left and right edges, the bottom and its corners, and a light rain from the top, in Bindery's accent colours.
- Fires once, right after Finish — not on a reload or when you come back to a book finished earlier — and never with reduced motion. Tests cover all three.

**Learned**
- canvas-confetti reads the reduced-motion setting once when it loads; the test sets the preference before the page runs.

### Independent reviews from four points of view

**My decisions**
- Get independent checks from four points of view (fit to the brief, UX, code, QA), including the role of someone evaluating this assignment, with an honest overall rating.
- Order of work after the reviews (about 7/10 overall): bugs and docs first, then the path for a topic of your own, because that is where a first-time user with their own idea lands. Smooth scroll and the hidden scrollbar stay on the home page only; the studio scrolls normally. Step pictures lose their caption and get shorter.

**What Claude did**
- Four reviews: fit to the brief, UX, code and QA. The weakest areas: a custom topic felt like a template, the docs promised more than the product did, and a few real bugs.
- Bugs: the PDF cover lost its title and non-Latin names printed as boxes (fonts now embedded in full); the author's story landed in the wrong chapter; page counts ignored pictures; a share link could carry a broken book; two tabs could overwrite each other.
- Docs: every claim checked against the running product and corrected where it overpromised.
- A topic of your own: the topic now appears in chapter summaries; an honest note says the text follows a template; title and author can be fixed after writing; the editor asks for your story and adds it word for word; changed paragraphs are highlighted when comparing; the wait shows seconds left; the cover mood follows the idea; "3 new covers" shows the designs in other moods, and the one you pick sets the book's colours.

**Corrections**
- The first version of "3 new covers" for a custom topic reshuffled the same three designs in the same mood — nothing visibly changed. Now each press brings three other moods; the lead text and the chat message were rewritten so they don't promise "same mood" any more.
- A story beginning "My grandma…" was read as a command, because "grandma" is also a trigger word for adding the author's story. While the editor waits for a story, that word no longer counts as a command; a test covers it.

**Learned**
- A first-time user with an idea of their own doesn't pick the example; they type their idea. The path with no prepared content is what most people see first, so it has to hold up on its own.

### Usability sessions

**My decisions**
- Test with five people who had never seen Bindery. Some sessions I moderated in person; others got the link, went through it alone and told me about it afterwards.

**What happened**
- None of the five knew the subject or was planning to write a book. All of them found their way through the flow, and none found it hard.
- The friction was language: they didn't speak English, so I translated the interface as they went. The sessions therefore checked the flow, not the English copy.

**What it changed**
- Interface and books in the user's own language went into the product strategy as the first thing to build after launch, and into the README's known limitations.

**Learned**
- People with no reason to write a book still got through it, which is the brief's "effortless for beginners" in practice. The barrier I hadn't planned for was the language, not the flow.

### Card stack removed

**My decisions**
- Take the card-stack animation out of the first interview steps and go back to the plain step change. In use it felt like decoration, and Continue sometimes needed a second press.

**What Claude did**
- Restored the earlier fade between steps and deleted the stack component.
- Looked for the double press. The step logic advances on one press, and a test confirms it. Measured the Continue button after a press: with the stack it kept moving for about 0.55 s and slid down as the new card rose; without it, it settles in about 0.35 s. Test robots wait for a still button, so they never saw the problem, while a person clicking right away can miss a moving one.

**Learned**
- An animation that moves the main button is a usability cost, not just a visual choice. Automated clicks wait for stillness, so this kind of problem needs a person, or a measurement.

### Drawn covers for any topic, and Listen

**My decisions**
- Two things for people who bring their own idea: drawn covers for a topic of your own, so someone typing their own idea gets a picture, not circles and stripes; and a way to listen to the finished book. I allowed spending Figma credits on the pictures.

**What Claude did**
- 18 cover illustrations, three per mood, in the same gouache style as the example covers. None shows a subject, so they suit any topic: a kitchen table at golden hour, seedlings on a window sill, a summit flag, a misty lake, kites over a hill, a lantern in a night forest. A topic of your own now opens with the three pictures for its mood; "3 new covers" brings pictures from other moods, and the one you pick sets the book's colours.
- The title colour on each picture comes from measuring the brightness of its top third, where the title sits; the two mid-tone pictures were checked on screen.
- Listen on the reader page: the browser's own voice reads the book from the chapter on screen, highlights the paragraph, and keeps it in view; a small player gives pause, next chapter, speed and stop. Text is spoken a few sentences at a time, because Chrome stops long phrases after about 15 seconds. Hidden where the browser can't speak.
- Hardened the share link on the way: a link can only point the cover at our own pictures.

**Learned**
- Cancelling speech in Chrome fires the "phrase ended" event, which would jump one paragraph ahead after every pause or skip. Each reading run has its own id, and a test with a stand-in voice that behaves like Chrome checks it.

### Hands-on competitor teardown (December 1, late evening)

**My decisions**
- Connected my browser to Claude and asked for hands-on research: the competitor evidence so far came from public pages and reviews, and I wanted to see the first run myself.

**What Claude did**
- Ran Squibler, Automateed and Designrr with the same test idea, *"A beginner's guide to sourdough baking at home"*, as far as each goes without an account, and saved screenshots ([`research.md` §1.3](research.md#13-hands-on-first-run-december-1-2026), [`research-teardown/`](research-teardown/)).
- Visme and Gamma could not be reached: the browser's site permissions blocked them in this session.
- Added the findings to `research.md` and a row to `insights-to-decisions.md`.

**Learned**
- All three tools ask for an account or payment before showing anything. That confirmed the no-sign-up decision I had made on November 30 during the v3 walkthrough; the teardown didn't create the decision, it checked it.

### Senior-level code review and four phases of fixes

**My decisions**
- The most important criteria are product thinking, usability, development architecture and code quality, so the code has to read like a senior engineer wrote it. Figma isn't part of the submission: the design system lives in the code.
- After an independent review scored architecture 6/10 and code quality 6.5/10, I approved all four phases: bugs, architecture, design system in code, quality.

**What Claude did**
- **Bugs.** Autosave wrote the whole draft, photo included, five times a second; it now writes at most once a second and flushes when the tab hides. A damaged saved draft starts a fresh book instead of breaking the page. Screen readers no longer hear "Saved" every 1.5 s. A reply timer that outlived its screen could crash a new book.
- **Architecture.** Three layers: `src/design` (icons, motion, tokens) ← `src/lib/book` and `src/lib/draft` (pure domain) ← components. The simulated AI is split into ten modules; every change to a draft is a named, pure, tested action that components only dispatch. The 843-line Book screen became eight focused parts; duplicated page maths, PDF download and cover wiring now live in one place each.
- **Design system in code.** Every off-scale size, duration and repeated width is a named token; the PDF and the app read colours from one source, with a test that stops them drifting. A living style guide at `/system` renders the real tokens and components in every state.
- **Quality.** Strict index checks (213 places fixed without `!`), one accessible radio-group primitive on Radix (arrow keys, single tab stop) for all five choice groups, axe on every screen, and no fixed waits left in the browser tests.
- Before and after each phase: all checks, unit and browser tests, CI, and screenshots compared screen by screen.

**Corrections**
- CI caught `/system` scrolling sideways by 1 px on Linux fonts: grid items default to their content width, so long token names pushed out. One-column grids now use `minmax(0, 1fr)`.
- A screenshot diff caught `cn()` dropping the text colour next to the new type-size classes, which blanked large button labels; `cn()` now knows every size token and a test checks it.

**Learned**
- A senior reviewer reads the shape of the code first: where logic lives, what depends on what, and how big things are. That is worth a day even when every screen already works.

### Private things stay private

**My decisions**
- Private correspondence and working conversations don't belong in a public repository. This reverses my earlier "keep the history as it is".

**What Claude did**
- Removed the stakeholder's message and the assignment text from the repository, stopped naming private individuals, and paraphrased quotes from working conversations. Then rewrote the git history so none of it remains in old commits either, and set commit authorship to a GitHub no-reply address.
- Checked the result by searching every commit for the removed strings, and kept a local backup of the old history.

### Genre first, page numbers, Listen where you review, and the ChatGPT bar

**My decisions**
- A non-writer who wants a book will open ChatGPT first. Bindery has to be clearly better for a book-shaped job, and the docs should say how.
- The kind of book comes first. I want to write a specific book (a novel, a reference, a memoir), not just drop in a topic, because the genre shapes everything in it.
- Number the pages while I review chapters, so I see where each part will land.
- Read-aloud belongs where I review the book, not only on the shared reader.

**What Claude did**
- Flagged a conflict with my own day-1 finding ("choosing guide or story before I've said anything is unclear") and proposed putting the genre with the idea: genre cards first, auto-picked from the idea if I type first. I agreed.
- Five genres with their own templates: practical guide, reference (entries by topic), novel with five sub-genres (each with its own opening, titles and cover line), children's story (short read-aloud chapters, adjusted to the child's age) and memoir (first person). The genre also sets the moods, cover art and the questions in Details. Old saved drafts migrate.
- Page numbers computed the same way as the PDF: each chapter shows its page range, with a marker where each new page begins, in the studio and the reader.
- Listen on the Book screen (it follows the chapter being read) and on the Done screen.
- The ChatGPT comparison in the product strategy, a new assumption (A8) with a cheap test, and a short section in the README.

**Corrections**
- I couldn't find the read-aloud: it existed, but only on the page a shared link opens. A good feature in the wrong place is a missing feature.
- My first phrasing of the positioning said many books had already been made with Bindery. Claude flagged that as invented (there are no real users yet); we wrote what is true: the home page shows a wall of finished books before you start.

**Learned**
- New decisions can contradict old findings; the fix was a design that keeps both (genre first, without forcing a choice before the idea).

### Fixes from my own walkthrough

**My decisions**
- Remove "I like it" and "Not quite" from the chapter editor: "I like it" did nothing, and "Not quite" only repeated the chat's own suggestions. No buttons whose purpose isn't clear.
- The reading voice must not change mid-book; dictation must be stoppable; the step pictures must scale with the screen.

**What Claude did**
- Removed the thumbs, their action and their analytics event; chapter quality is now read from edits kept versus reverted.
- Listen picks one voice for the whole session (the system's default English voice first) and loads the voice list early, so the first phrase and every phrase after a skip or a speed change use the same voice.
- Dictation checks for a microphone before listening and says so if there is none; an error (for example Safari with dictation switched off) ends listening even when the browser never reports the end, with a hint where to turn dictation on; Stop always stops. Each case has a browser test.
- Step pictures keep their banner proportion as the card grows instead of hitting a height cap and cropping to a sliver, and load a file large enough for big monitors.

**Learned**
- A test double that stubs only the prefixed `webkitSpeechRecognition` lets Chromium's real one run; stub both names (we had met this once before).
