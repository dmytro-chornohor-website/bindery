# From research to design — traceability

Every major design decision, the evidence behind it, and where it lives. "Owner" marks decisions that came from the owner's judgement rather than research.

| # | Insight (source) | Decision | Where |
|---|---|---|---|
| 1 | No verified tool combines AI writing and real design in one guided flow (`research.md` §1) | One flow that writes *and* designs; the book appears as soon as writing starts *(v3: the live panel during the interview was cut for one focused column)* | Studio (all steps), Book |
| 2 | "Generic" is the #1 complaint about AI eBooks (Trustpilot, Reedsy) | Collect purpose and audience; *Your touch* puts the author's own stories in verbatim as "From the author"; chapter editor | Details, Your touch, Book |
| 3 | Waits over ~10 s lose attention; specific status beats "Processing…" (Nielsen, NN/g, Apple HIG) | Named steps with counts and seconds left; book builds visibly; read chapters while the rest is written | Book — Writing |
| 4 | Abstract progress cues go unnoticed (CHI EA 2025) | Progress *is* the content: cover, then contents, then chapters appearing | Cover, Book |
| 5 | Long AI jobs are gated by a plan the user can edit (ChatGPT deep research, Lovable, Gamma) | Outline check before writing; "Fixing structure now is free" | Outline |
| 6 | Users "accordion-edit" whole answers; partial editing is better (NN/g) | Changes are scoped to one chapter; quick replies for common asks | Chapter editor |
| 7 | "The AI said it changed it but didn't" destroys trust (Gamma reviews) | Every change ends in a visible before / after with Keep new / Keep original | Book — Compare |
| 8 | Let the user take over when AI fails (Google PAIR) | "Edit text" in the reader; "Write my own title"; "Paste my own outline" | Book, Title, Outline |
| 9 | Failure should be "safe, boring, and natural"; explain + one next step (PAIR, Apple HIG) | Failure is per chapter with Retry; offline pauses and resumes; autosave; plain-language copy | Book — Errors, Finish |
| 10 | Vague input produces filler; suggestions help novices if specific (NN/g, eesel) | Example chips on every question; gentle coaching instead of errors; "Specific beats general" tip | Idea, Details |
| 11 | Covers need genre cues, one focal point, ≤ 3 fonts, legibility at 100 px (Reedsy, Apple Books) | Cover system by mood with real typography; three layouts; drawn covers for the examples *(the 100 / 64 px store check was cut)* | Cover step, cover system |
| 12 | AI images garble text (UX Collective) | Title, kicker and author are always real text over art | All covers |
| 13 | PDFs read poorly on screen; a web page with the PDF one click away works better (NN/g) | Share = link to a responsive reader page + PDF | Done, Shared reader |
| 14 | Upsells and watermarks at the last step cause resentment (Gamma, Sqribble, Designrr reviews) | Download and share are included, no surprises | Done |
| 15 | KDP requires disclosing AI text and covers (KDP guidelines) | Disclosure note in the "Publishing on Kindle or Apple Books?" panel (EPUB itself isn't built in the prototype) | Done |
| 16 | *Owner:* the flow felt like a constructor — "every book would look the same" | *Your touch* step and the chapter editor, with voice | Your touch, Book |
| 17 | *Owner:* a first-timer knows PDF, not EPUB | PDF is the main download; "Publishing on Kindle?" explains EPUB, which the prototype doesn't build | Done |
| 18 | *Owner:* the user chooses length, up to a novel | Length options with honest page counts from the text each length produces | Details, Outline |
| 19 | Hands-on (Dec 1): Squibler, Automateed and Designrr all ask for an account or payment before showing anything ([research §1.3](research.md#13-hands-on-first-run-december-1-2026)) | *Confirmed* an earlier decision: no sign-up was decided on Nov 30 in the v3 walkthrough. Outline, cover and first chapter with no account, and no pressure tactics such as countdowns | Whole flow |
| 20 | *Owner:* a non-writer who wants a book will open ChatGPT first | Positioning against a chat: an interview that knows what to ask, an outline that holds the book together, per-chapter Before / After, a finished book with pages, PDF, link and read-aloud ([strategy](product-strategy.md#the-real-alternative-a-chat-window)) | Whole product |
| 21 | *Owner:* the genre shapes the whole book | The kind of book is the first choice; each genre has its own template, chapters, titles, cover and questions; picked from the idea if typed first | Idea, Details, Outline |

## Research limitations (stated openly)

- **No interviews** were possible within the timeline. The decisions rest on desk research (reviews, published studies, platform guidelines) and independent expert reviews (two product-design reviews of the flow and screens). After the build, **five usability sessions** checked the flow with real people: [results](usability-test-plan.md#results--december-1-2026).
- **Competitors were reviewed from public pages and reviews**, plus a hands-on first run of three tools up to their sign-up walls (no accounts or paid plans).
- The owner is a member of the target audience (not a writer) and walked through the design as a first-time user; his critiques are logged in `process-log.md`.
- What we would do next with real users: the five sessions were informal and qualitative, so the next step is a structured round that records task success and time for each task and re-scores the assumptions in `product-strategy.md`, ideally with the interface in the participants' own language.
