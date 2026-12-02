# Research: AI eBook creation for first-time creators

Desk research for the Contrast UX home assignment. Compiled 2026-11-30, hands-on section added 2026-12-01.

**How to read this document**
- **Fact** means I read it on the linked page. Every fact has a link next to it.
- **Inference** means it is my interpretation. These are labelled, and so is every "Implications" list.
- **Not verified** means I looked and could not confirm it. I left it out rather than guess.
- Vendor marketing pages describe *claimed* features. Hands-on, I took three tools through their first run up to the sign-up wall (§1.3); no accounts were created. Review-site scores are self-selected and unverified by the platforms themselves.

---

## 1. Competitive scan

### 1.1 Tools at a glance (facts)

| Tool | Input / onboarding | How generation is shown | Edit / regenerate | Cover | Export / share |
|---|---|---|---|---|---|
| **Designrr** (designrr.io) | Imports Google Docs, Word, blog URL, audio/video/YouTube (transcribed), PDF, or uses its built-in AI writer "Wordgenie" ([designrr.io](https://designrr.io/)) | Not described on the site | Template editor: fonts, headers, footers, call to action ([designrr.io](https://designrr.io/)) | Pick a template, change the cover, make a "3D cover image" ([designrr.io](https://designrr.io/)) | PDF, Kindle (MOBI), EPUB, HTML, flipbook, website embed ([designrr.io](https://designrr.io/)) |
| **Visme AI ebook generator** | Chat window: describe topic, audience and visuals, optionally upload links or files ([visme.co](https://www.visme.co/ai-ebook-generator/)) | Chatbot suggests visual styles to pick first; claims a design "in less than a minute" ([visme.co](https://www.visme.co/ai-ebook-generator/)) | Preview, edit, or regenerate; change colour theme, fonts, images, brand kit ([visme.co](https://www.visme.co/ai-ebook-generator/)) | Inside the same design; separate AI book cover generator exists ([visme.co](https://www.visme.co/ai-book-cover-generator/)) | PDF (digital or print), HTML5, PNG/JPG; live link with optional password, flipbook view by default, embed ([visme.co](https://www.visme.co/ai-ebook-generator/)) |
| **Squibler** | One text box; choose book/screenplay/short story; description must be at least 20 words ([Reedsy review, Sep 2025](https://reedsy.com/studio/resources/squibler-review)) | "Generate Book" draft first, then "Generate Full-Length Book" ([squibler.io](https://www.squibler.io/ai-book-generator)) | Each generation offers two options ([Reedsy](https://reedsy.com/studio/resources/squibler-review)); alternate versions of chapters, openings, endings ([squibler.io](https://www.squibler.io/ai-book-generator)) | Not mentioned on the generator page | Free plan exports PDF only ([Reedsy](https://reedsy.com/studio/resources/squibler-review)) |
| **Gamma** | Prompt, pasted notes or an outline; Gamma splits it into cards ([gamma.app guide](https://gamma.app/explore/content/guides/turn-your-text-outline-into-a-fully-structured-presentation-ready-deck-in-minutes-with-gamma)) | Outline (one entry per card) is shown for editing before the full build. Source: third-party guide, not Gamma docs ([MindStudio](https://www.mindstudio.ai/blog/how-to-use-gamma-ai-business-presentations)) | Two modes: manual editing, or an Agent per slide/element. "Restore the previous version" to go back. AI does not respond while content is generating ([Gamma help](https://help.gamma.app/en/articles/8033284-how-to-edit-content-using-ai)) | Theme sets colours, fonts, card styles, accent images (same help article) | PDF, PNG, PPTX; no DOCX. Free exports carry a watermark ([Gamma help](https://help.gamma.app/en/articles/8022861-how-do-i-export-my-gamma)). Persistent live web link ([gamma.app guide](https://gamma.app/explore/content/guides/best-ai-presentation-tools-export-beyond-live-link)) |
| **Sudowrite** (fiction) | "Story Bible" fields (genre, style, synopsis, characters, outline) feed the generators ([docs](https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/what-is-story-bible/jmWepHcQdJetNrE991fjJC)) | Prose written two beats at a time ("Strides"). You can pause after a stride, edit, then resume ([docs](https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/beats--chapter-prose/v7UCtPmdHTU9mkwFKCutw2)) | Highlight up to 6,000 words and press Rewrite ([changelog, Feb 2025](https://feedback.sudowrite.com/changelog/long-rewrite-and-bug-fixes)) | Not part of the product | Not verified |
| **Automateed** | Book type, topic, intended reader ([automateed.com](https://www.automateed.com/)) | Outline step with chapter structure before the draft (same page) | Rewrite with instructions, **compare revisions and keep the preferred one**, regenerate single passages (same page) | Generates cover candidates from simple prompts; user picks and edits (same page) | PDF, EPUB, DOCX (same page) |
| **Sqribble** | Templates; import from blog, Word, or built-in "content engine" ([Trustpilot profile](https://www.trustpilot.com/review/sqribble.com)) | Not verified | Template editor | 3D cover creator is an upsell ([Trustpilot](https://www.trustpilot.com/review/sqribble.com)) | Flipbook (upsell) |
| **Canva** | Thousands of ebook templates; Magic Write is a short-form assistant ([MakeUseOf](https://www.makeuseof.com/how-to-create-ebook-canva/); [Inkfluence comparison, competitor-authored](https://www.inkfluenceai.com/blog/inkfluence-ai-vs-canva-ebook-creation-2025)) | n/a (no long-form book generator found) | Full manual design editor | AI book cover generator produces "cover concepts to inspire your design" (Canva page, quoted via search; canva.com blocked my fetch) | PDF, PNG, PPTX, share link; no native EPUB (third-party, partly verified) |
| **Kindle Create** (Amazon, non-AI baseline) | Import a manuscript | n/a | Four built-in themes, which users cannot edit; previewer for tablet, e-reader and phone ([KDP help](https://kdp.amazon.com/help/topic/GHU4YEWXQGNLU94T)) | n/a | KPF for KDP; EPUB possible, but KPF recommended (same page) |

Not included: **Jasper** is a marketing-copy platform, and I found no dedicated ebook flow to verify. **Beacons** has a lead-magnet *page* builder that repackages a product you already have; it does not write the ebook ([Beacons guide](https://home.beacons.ai/creator-university/guide/unlocking-success-your-guide-to-crafting-powerful-lead-magnets)).

### 1.2 Weaknesses from real reviews (facts, small samples)

| Tool | Score | What reviewers complain about |
|---|---|---|
| Designrr | Trustpilot 4.5, 1,729 reviews ([Trustpilot](https://www.trustpilot.com/review/designrr.io)) | "There is very little AI, no prompts so it just produces garbage, generic content" (1★, 22 Nov 2026). "The text was riddled with mistakes and inconsistencies" (3★, 1 Nov 2026). "I haven't gotten anywhere in 3 minutes" (2★, 28 Nov 2026) |
| Gamma | Trustpilot 1.6, 133 reviews; profile unclaimed ([Trustpilot](https://www.trustpilot.com/review/gamma.app)) | "The AI blatantly ignores instructions and will make zero changes to the slide but say that it made the changes" (25 Oct 2026). "Formatting is a nightmare" (20 Oct 2026). Billing complaints. A G2 reviewer, quoted second-hand: "every Gamma deck looks like a Gamma deck" ([Cognitive Future](https://cognitivefuture.ai/?p=5515); G2 blocked my fetch) |
| Squibler | Expert review | Output is "quite overwrought and robotic". "Expect to spend a lot of time editing". The free plan's 6,000-word AI limit counts text "regardless of whether you end up rewriting or deleting it" ([Reedsy, Sep 2025](https://reedsy.com/studio/resources/squibler-review)) |
| Sudowrite | Trustpilot 2/5, 17 reviews ([Trustpilot](https://au.trustpilot.com/review/www.sudowrite.com)) | A feedback post says Rewrite makes "incorrect changes that don't exist in my story bible" ([feedback board](https://feedback.sudowrite.com/p/better-editing-rewriting-drafts-scenes-and-chapter-splitting-following-manuscript)) |
| Sqribble | Trustpilot 4.5, 344 reviews, **none in the last 12 months** ([Trustpilot](https://www.trustpilot.com/review/sqribble.com)) | Flipbooks did not display on mobile (2★, Jun 2025). Upsells needed "to take full advantage". **Inference:** the product looks stagnant |
| Automateed | Trustpilot 4.8, 399 reviews ([Trustpilot](https://www.trustpilot.com/review/automateed.com)) | Only mild complaints are visible (no free trial). Treat the score with caution |

**Implications for our design** *(inference)*
- The tools fall into two groups. "Template + import" tools (Designrr, Sqribble, Canva) have weak AI. "AI text" tools (Squibler, Sudowrite) have weak design and covers. **None of the verified tools combines theme-driven design and AI writing in one guided flow.** That combination is our opening.
- The most common complaint is generic, error-filled text. Our simulated content must read as specific to the user's topic and audience, and the inputs must collect enough context to justify that.
- "The AI said it changed it but didn't" (Gamma) is a trust killer. Every adjustment must show a visible before/after.
- Showing an outline before the full build (Gamma, Automateed, Lovable's plan mode in §3) is the cheapest place to fix structure. Adopt it.
- Upsells and paywalls on export or covers are a common source of resentment. Download and share should feel included, not gated.

### 1.3 Hands-on first run (December 1, 2026)

I gave three tools the same idea I use to test Bindery, *"A beginner's guide to sourdough baking at home"*, and went as far as each allows without creating an account. Screenshots are in [`research-teardown/`](research-teardown).

| Tool | What happens after you type the idea | Value before sign-up |
|---|---|---|
| **Squibler** | A warm one-line reply about sourdough, then "Create your Squibler account" (Google, or email + password twice). The form mixed languages: an English heading over Russian-localised fields ([screenshot](research-teardown/squibler-signup-wall.jpg)) | One sentence |
| **Automateed** | Straight to a registration page: first and last name, email, password, optional phone, reCAPTCHA. **"I agree to the Terms of Service" was already ticked** ([screenshot](research-teardown/automateed-signup-wall.jpg)) | None |
| **Designrr** | "Get Started" opens the pricing page, with a "Limited time offer" countdown pop-up, a chat bubble and a cookie banner on top. There is no way to try it ([screenshot](research-teardown/designrr-pricing-first.jpg)) | None |

Not reached: Visme and Gamma (my browser setup didn't allow those sites during this session).

**Implications for our design** *(inference)*
- Every tool I could reach asks for an account or payment **before showing anything**. Bindery shows the outline, the cover and the first chapter with no account. That is our clearest difference, so the "no sign-up" decision stays and is worth protecting if accounts are added later (ask at save or share, not at the start).
- A pre-ticked consent box and a countdown are pressure, not help. Bindery has no consent step to pre-tick, and it uses no countdowns or other urgency to sell.
- The mixed-language form is a small version of what our usability sessions showed: language has to be handled as a whole, not field by field.

---

## 2. Long waits that keep users confident

**Research (facts)**
- **Response-time limits** ([Nielsen, 1993](https://www.nngroup.com/articles/response-times-3-important-limits/)):
  - At 0.1 s the system feels instant, and at 1 s the user's flow is kept.
  - At 10 s the user's attention is lost. Anything longer needs a percent-done indicator and an expected finish time.
- **Progress indicators** ([NN/g, Sherwin 2014](https://www.nngroup.com/articles/progress-indicators/)):
  - Use looped spinners only for waits of about 2–10 s, and percent-done for 10 s or more.
  - Step counts ("3 of 50") help users estimate duration. Avoid static "Loading…".
  - A cited Nebraska study found people were willing to wait about 3× longer with a progress indicator than without one.
- **Skeleton screens** ([NN/g 2023, reviewed Sep 2026](https://www.nngroup.com/articles/skeleton-screens/)): only for full-page loads under 10 s. Not for processes like conversions, where a progress bar fits better.
- **Apple HIG, Generative AI** (updated 8 Jun 2026, [Apple](https://developer.apple.com/design/human-interface-guidelines/generative-ai)):
  - "Design a loading experience or generate in the background while a person uses another part of the app."
  - Prefer specific status text over "Processing…", for example "Summarizing key themes from your notes".
- **Do users even notice the cues?** In an interview study (11 people) on AI image tools, users were tolerant of waiting but "rarely notice generation cues" ([Lee et al., CHI EA 2025](https://pure.psu.edu/en/publications/while-we-wait-how-users-perceive-waiting-times-and-generation-cue/)).
- **A pause can look like effort.** In a CHI '26 study (240 participants), the same answers delivered after about 2 s were rated less thoughtful than those delivered after about 9 or 20 s ([NYU Tandon, Apr 2026](https://engineering.nyu.edu/news/why-faster-ai-isnt-always-better)). The effect beyond 20 s was not reported.
- **Ease in, finish fast.** Progress bars that start slow and speed up near the end are recommended ([NN/g](https://www.nngroup.com/articles/progress-indicators/)). Harrison et al. ([UIST 2007](https://kilthub.cmu.edu/articles/journal_contribution/Rethinking_the_Progress_Bar/6470396/1)) classified which progress behaviours feel faster. I did not read the full paper, so I am not quoting its ranking.

**Products (facts)**
- **ChatGPT deep research** ([OpenAI](https://openai.com/index/introducing-deep-research/); [OpenAI help](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt)):
  - Takes 5–30 minutes. A sidebar shows "a summary of the steps taken and sources used", and a notification arrives when it is done.
  - It may ask clarifying questions and show a plan the user can edit before it starts.
- **Perplexity Pro Search** shows "the step-by-step process behind its findings" ([Perplexity blog, Jul 2024](https://hub-prod.perplexity.ai/hub/blog/pro-search-upgraded-for-more-advanced-problem-solving)).
- **Sudowrite** generates in two-beat "strides" that the user can pause and edit between ([docs](https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/beats--chapter-prose/v7UCtPmdHTU9mkwFKCutw2)).
- **Gamma** blocks AI edits while content is generating ([help](https://help.gamma.app/en/articles/8033284-how-to-edit-content-using-ai)).
- **Not verified:** whether Gamma, v0 or Midjourney show partial results while generating. I found no first-party documentation, so these products are left out.

**Implications for our design** *(inference)*
- Show named, real steps with a count, for example "Outlining 6 chapters" or "Writing chapter 2 of 6", plus a rough time estimate. Avoid a spinner. This follows NN/g and Apple's guidance on specific status text.
- Show the book as it forms. The cover appears first, then the table of contents fills in, then section text arrives. The wait becomes a preview, which addresses the CHI EA finding that abstract cues go unnoticed.
- Let users do something useful while waiting, such as reviewing the outline as it lands or picking a cover variant. Apple recommends this ("generate in the background"), and Sudowrite's pause-between-strides shows it working.
- Order the steps quick first, slow later (title, then outline, then chapters). Progress then feels fast early on, in line with NN/g's ease-in advice.
- Don't fake speed. A brief, honest "thinking" pause is acceptable (CHI '26), but the simulated timing should feel credible: a few seconds per stage, not minutes.

---

## 3. Controlling output without starting over

**Research (facts)**
- **NN/g "Accordion editing and apple picking"** ([Gibbons, Mugunthan, Nielsen, Sep 2023](https://www.nngroup.com/articles/accordion-editing-apple-picking/); 8 participants):
  - Users repeatedly ask the AI to make output shorter or longer ("accordion editing"). They also go back and paste earlier output into new prompts ("apple picking"), which takes effort.
  - Recommendations: let users edit or expand **only part** of a response, edit directly, select by pointing, and use persistent length controls.
- **Microsoft HAX guidelines** ([library](https://www.microsoft.com/en-us/haxtoolkit/library/)): G9 "Support efficient correction", G15 "Encourage granular feedback", G16 "Convey the consequences of user actions".
- **Google PAIR guidebook** ([Feedback + Control](https://pair.withgoogle.com/chapter/feedback-controls/)):
  - Let users "adapt the output to their needs, edit it, or turn it off", and undo earlier choices.
  - People prefer to stay in control when they "feel personally responsible for the outcome". A book with their name on it is exactly that case.
- **Apple HIG:**
  - Put Edit, Undo, Retry or Adjust controls next to the generated content, and "acknowledge when their corrections take effect".
  - Consider offering alternate versions to choose from ([Apple](https://developer.apple.com/design/human-interface-guidelines/generative-ai)).
- **NN/g on prompt controls** ([Liu, Aug 2024](https://www.nngroup.com/articles/prompt-controls-genai/)): Gemini's one-click "Shorter" and "More casual" options speed up follow-ups. Label icons; vague branded labels confused users.

**Products (facts)**
- **ChatGPT Canvas** ([OpenAI, Oct 2024](https://openai.com/index/introducing-canvas/)): highlight a section for targeted edits; shortcuts for length and reading level; a back button restores earlier versions.
- **Google Docs (Gemini):** highlight text, then Rephrase, Shorten, Elaborate, More formal or More casual ([Google support](https://support.google.com/docs/answer/13951448?hl=en)).
- **Gamma:** "Edit with Agent" on a single slide; a change request is applied as one unit; restore the previous version ([help](https://help.gamma.app/en/articles/8033284-how-to-edit-content-using-ai)).
- **Lovable plan mode:** shows a plan you "review, edit, and approve" before building; you can select part of the plan to change ([docs](https://docs.lovable.dev/features/plan-mode)).
- **Automateed:** compare revisions and keep the preferred one ([automateed.com](https://www.automateed.com/)).

**Implications for our design** *(inference)*
- The unit of control should be the **section**: regenerate this chapter, or make it shorter, longer, simpler, or warmer. A whole-book "redo" should never be the only option (NN/g compartmentalization, HAX G9).
- Use one-click labelled presets (Shorter, Simpler, More examples, Change tone) plus an optional free-text "what should change?". Novices then don't have to write prompts.
- After every change, show the previous and new version side by side with "Keep new / Keep original". This answers the Gamma "it said it changed" complaint and matches Apple's "acknowledge corrections".
- Make the outline editable (rename, reorder, remove) before the long generation. Lovable and Gamma use the same review-before-build gate.
- Keep a lightweight version history per section. Undo is the safety net that makes experimenting feel safe (PAIR, Canvas back button).

---

## 4. Errors and unclear input

**Guidelines (facts)**
- **PAIR, Errors + Graceful Failure** ([PAIR](https://pair.withgoogle.com/chapter/errors-failing/)):
  - "Explain why a certain result couldn't be given and provide alternative paths forward."
  - "When an AI system fails, often the easiest path forward is to let the user take over." Aim to "make failure safe, boring, and a natural part of the product."
- **Apple HIG** ([Apple](https://developer.apple.com/design/human-interface-guidelines/generative-ai)):
  - For open-ended prompts, "consider offering curated suggestions" and "diverse, predefined example inputs".
  - When results are blocked or poor, "coach people how to be more successful next time".
  - If generation fails, "describe what happened in plain language and offer a clear next step".
  - Warn that content "may contain errors", and test with "poorly phrased, vague, or ambiguous" requests.
- **HAX:** G1 "Make clear what the system can do", G2 "Make clear how well…", G10 "Scope services when in doubt" ([library](https://www.microsoft.com/en-us/haxtoolkit/library/)).
- **NN/g, prompt suggestions** ([Moran & Neusesser, Apr 2025](https://www.nngroup.com/articles/prompt-suggestions/)):
  - Use-case examples help novices learn what the tool can do.
  - Suggestions must be "contextually relevant… specific to the task", or users ignore them.
- **In practice:**
  - ChatGPT deep research asks clarifying questions before starting a long job ([OpenAI help](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt)).
  - Squibler enforces a minimum of 20 words of input ([Reedsy](https://reedsy.com/studio/resources/squibler-review)).
  - Vague one-line prompts produce filler. This comes from a vendor blog citing Reddit, so it is second-hand ([eesel.ai](https://www.eesel.ai/blog/ai-ebook-writer)).

**Implications for our design** *(inference)*
- Prevent vague input instead of rejecting it. Use example chips for topic, audience and theme, and offer AI-suggested titles. Ask one or two clarifying questions only when the input is too thin, for example a one-word topic. Avoid a hard word minimum like Squibler's.
- Treat failure as a normal state. If one section fails, keep everything else, mark only that section "Couldn't write this one", and offer Retry or "Write it myself". Never discard the whole book.
- Use plain-language error copy that says what happened and gives one next step (Apple, PAIR).
- Add a quiet "AI can make mistakes — review facts before sharing" note at review and finalize. This reflects Apple's disclosure guidance and the "mistakes and inconsistencies" reviews.
- Autosave the draft so a refresh or crash never loses work. **Inference** from PAIR's "safe, boring" failure principle.

---

## 5. Cover design: designed vs templated

**Design sources (facts)**
- **Reedsy, "How to design a book cover"** (updated 26 May 2026, [Reedsy](https://reedsy.com/blog/guide/book-cover-design/how-to-design/)):
  - A cover must "share certain visual cues with similar (successful) books" in its genre.
  - Use one focal point. Typography can itself be the focal point.
  - Use "2-3 fonts maximum", or one family in several weights. Order the text by size.
  - Avoid ornamental fonts and crowding. Don't promise "an atmosphere or theme that your book never delivers".
  - Stock imagery risks "dozens of other covers using the same image".
- **Apple Books for Authors** ([Apple](https://authors.apple.com/support/3983-designing-digital-book-cover)):
  - The cover must stay legible when "only 100 pixels high".
  - Use high contrast, a clear text hierarchy, and fonts whose personality fits the mood and genre.
- **KDP spec** ([KDP help](https://kdp.amazon.com/help/topic/G6GTK3T3NUHKLEFX)): ideal cover size is 2,560 × 1,600 px (height × width), a 1.6:1 ratio.
- **Authors value covers** (Written Word Media 2025, 1,346 respondents, [WWM](https://www.writtenwordmedia.com/2025-indie-author-survey-results-insights-into-self-publishing-for-authors/)):
  - Authors rate the cover "the #1 factor in selling a book".
  - Low earners mostly spend $0–100 and DIY with Canva or templates.

**How AI cover tools handle it (facts)**
- **Canva** frames its AI cover output as "cover concepts to inspire your design". Text is added afterwards in the editor (search snippet of [canva.com](https://www.canva.com/ai-book-cover-generator/); direct fetch blocked).
- **Automateed** generates cover candidates from a short prompt; the user picks one and edits it ([automateed.com](https://www.automateed.com/)).
- **Designrr and Sqribble** are template-based, with 3D mockups as an add-on ([designrr.io](https://designrr.io/); [Trustpilot](https://www.trustpilot.com/review/sqribble.com)).
- **Garbled text:** AI image models often garble text. The common professional workaround is to generate the art text-free and set the type separately ([UX Collective](https://uxdesign.cc/lost-for-words-why-text-in-ai-images-still-goes-wrong-b5232c39bd11); fetch blocked, summary via search).

**Implications for our design** *(inference)*
- Derive the cover from the brief: theme, genre and audience map to a typographic system (a type pairing, colour palette and layout archetype), not to "swap the title into template #7".
- Always render the type as real text, never inside the image. That keeps it crisp, spelled correctly, and editable.
- Offer two or three meaningfully different cover directions to pick from (Apple's "alternate versions"), each still on-genre.
- Check at thumbnail size: preview the cover at about 100 px tall in the review step (Apple's test). Use one focal element and two fonts at most.
- Carry the cover's palette and type into the interior (chapter openers, accents), so the book feels designed as a whole.

---

## 6. Who the users are

| Segment | Evidence (facts) | What they likely need *(inference)* |
|---|---|---|
| **Lead-magnet marketers and solopreneurs** | Reports and ebooks are the 2nd most popular lead-magnet category, after newsletters. Conversion is 23.22% for ebooks and 24.61% for reports, against a 22.16% average (41,000+ forms, [MailerLite, Mar 2026](https://www.mailerlite.com/blog/best-lead-magnet-statistics)). In a 2020 survey of 790 marketers, 60% were solopreneurs ([GetResponse](https://www.getresponse.com/blog/best-lead-magnets-study)). Generic AI ebooks reportedly convert poorly (Reddit, quoted second-hand by [eesel.ai](https://www.eesel.ai/blog/ai-ebook-writer)) | A short, specific, branded guide, fast. A PDF to gate plus a link to share |
| **Educators** | 6 in 10 US K-12 teachers used AI for work in 2024–25. Weekly users self-report saving 5.9 h/week. 33% use it at least monthly to make worksheets or activities (2,232 teachers, Mar–Apr 2025, [Gallup/Walton](https://news.gallup.com/poll/691967/three-teachers-weekly-saving-six-weeks-year.aspx)) | Structured, accurate, audience-level-appropriate content; clear sections |
| **First-time indie authors / hobbyists** | Over 80% name marketing as their hardest task. Low earners DIY covers on $0–100 ([Written Word Media 2025](https://www.writtenwordmedia.com/2025-indie-author-survey-results-insights-into-self-publishing-for-authors/)). The 2026 mid-year survey's main theme is "confusion and overwhelm" ([WWM 2026](https://www.writtenwordmedia.com/2026-mid-year-indie-author-survey/)) | A cover that looks professional at no cost; low overwhelm; a file KDP accepts |
| **Coaches and small businesses** | **No primary data found.** This is an inference from their overlap with the solopreneur lead-magnet audience above | Brand colours and logo, authority-building tone |

Common thread *(inference)*: none of these groups wants to "write a book". They want an artifact that makes them look credible to an audience. Speed matters, but so does not looking AI-generic. One Designrr reviewer gave up after "3 minutes" ([Trustpilot](https://www.trustpilot.com/review/designrr.io)).

**Implications for our design** *(inference)*
- Design for the lead-magnet use case first: short books (5–8 sections), a practical tone, and a clear purpose field ("what should the reader be able to do after?").
- Ask about the audience in plain words ("Who is this for?") with examples. Audience drives tone and depth for every segment.
- Get to visible value in under a minute: title suggestions and a cover preview early.
- Remove decisions that cause overwhelm: sensible defaults, with everything changeable later.

---

## 7. Export and share

**Facts**
- **KDP formats** ([KDP help](https://kdp.amazon.com/en_US/help/topic/G200634390)):
  - KDP accepts DOCX, KPF, EPUB, PDF and others.
  - "Effective March 2025, we will no longer accept MOBI files for fixed-layout eBooks."
- **EPUB 3.3** is the W3C standard, with a current Recommendation dated 2026-01-13. It supports reflowable and fixed-layout content ([W3C](https://www.w3.org/TR/epub/)).
- **What competitors offer:**
  - Visme: PDF, HTML5 and images, plus a live link with optional password, flipbook view and embed ([visme.co](https://www.visme.co/ai-ebook-generator/)).
  - Gamma: PDF, PNG and PPTX, plus a persistent live link that always shows the latest version ([help](https://help.gamma.app/en/articles/8022861-how-do-i-export-my-gamma); [guide](https://gamma.app/explore/content/guides/best-ai-presentation-tools-export-beyond-live-link)).
  - Designrr: PDF, EPUB, MOBI, HTML and flipbook ([designrr.io](https://designrr.io/)).
- **NN/g on PDFs** ([Nielsen & Kaley, 2020](https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/)): PDFs are "unfit for human consumption in the digital space". Recommended pattern: an HTML gateway page with the PDF as an optional download.
- **KDP AI disclosure:** KDP requires authors to disclose AI-generated text and images, covers included, "even if you applied substantial edits afterwards" ([KDP content guidelines](https://kdp.amazon.com/en_US/help/topic/G200672390)).

**Implications for our design** *(inference)*
- Primary outputs: PDF (what first-timers recognise and what lead-magnet funnels use) and a share link to a web reader view. EPUB is a secondary download for people who want to publish.
- The share link should open a polished web reader (cover, then table of contents, then chapters). It is the NN/g "gateway page" with the PDF one click away.
- Give a share page an OG preview image of the cover, so the link looks good in messaging apps and social posts.
- At finalize, mention the KDP AI-disclosure requirement in one line if the user picks EPUB "for publishing".
- No watermark or paywall surprise at the last step. That is a known source of resentment (Gamma watermark, Sqribble and Designrr upsells).

---

## Usability tests

After the build, five people who had never seen Bindery went through it (some moderated, some remote). All of them found their way through the flow without difficulty; the main friction was that they didn't speak English, so I translated as they went. Details and takeaway: [`usability-test-plan.md`](usability-test-plan.md#results--december-1-2026).

## Key insights

1. **The gap is design and writing together.** Template tools (Designrr, Sqribble, Canva) have weak or no long-form AI. AI writers (Squibler, Sudowrite) have no real cover or design layer. A guided flow that does both, coherently, is the differentiator (§1; [designrr.io](https://designrr.io/), [Reedsy on Squibler](https://reedsy.com/studio/resources/squibler-review)).
2. **"Generic" is the main complaint about AI-written ebooks.** It shows up in reviews of Designrr and Squibler, and in second-hand reports from lead-magnet marketers. Inputs must capture purpose and audience, and outputs must visibly reflect them ([Trustpilot](https://www.trustpilot.com/review/designrr.io); [eesel.ai](https://www.eesel.ai/blog/ai-ebook-writer)).
3. **Replace the spinner with a visible build.** Use named steps with counts and a time estimate, and let the cover, outline and sections appear as they form. Pure progress cues tend to go unnoticed ([NN/g progress](https://www.nngroup.com/articles/progress-indicators/); [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/generative-ai); [CHI EA 2025](https://pure.psu.edu/en/publications/while-we-wait-how-users-perceive-waiting-times-and-generation-cue/)).
4. **Gate the long run with a reviewable outline.** Deep research, Lovable and Gamma all show the plan first. Structure is the cheapest thing to fix before generation ([OpenAI help](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt); [Lovable](https://docs.lovable.dev/features/plan-mode)).
5. **Control at section level with before/after.** Section regenerate, labelled presets (shorter, simpler, tone), visible comparison and undo. This avoids accordion editing and the "it said it changed" distrust ([NN/g](https://www.nngroup.com/articles/accordion-editing-apple-picking/); [HAX G9](https://www.microsoft.com/en-us/haxtoolkit/library/); [Gamma Trustpilot](https://www.trustpilot.com/review/gamma.app)).
6. **Failure is a section state, not a book state.** Keep partial results, give a plain-language reason, and offer Retry or "write it myself". Prevent vague input with examples and suggestions rather than errors ([PAIR](https://pair.withgoogle.com/chapter/errors-failing/); [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/generative-ai)).
7. **Covers: real type over AI art, and genre-true.** Generated images garble text. Professional practice is a single focal point, 2–3 fonts and thumbnail legibility. Build the cover as a typographic system driven by the theme ([Reedsy](https://reedsy.com/blog/guide/book-cover-design/how-to-design/); [Apple Books](https://authors.apple.com/support/3983-designing-digital-book-cover)).
8. **Share a web reader, attach the PDF.** PDFs read poorly online, and first-timers mainly need a link plus a file. Make EPUB available for publishing ([NN/g PDF](https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/); [KDP formats](https://kdp.amazon.com/en_US/help/topic/G200634390)).

**Where research disagrees with our scope decisions** (see `process-log.md`):
- Length: research suggests starting with short guides; we let the user choose any length, up to a novel. So the waiting experience must scale from about a minute to "come back later", and the flow must handle fiction and non-fiction.
- Format: research suggests EPUB as a secondary download; we ship PDF first, because first-time users know PDF. A "Publishing on Kindle or Apple Books?" panel explains EPUB and carries KDP's AI-disclosure note; EPUB export itself is not built.

**Known gaps:**
- Hands-on testing stopped at each tool's sign-up wall (no accounts were created); Visme and Gamma were not reached.
- G2, Canva and UX Collective blocked direct fetches, so their claims are marked second-hand.
- No primary data was found on coaches or small businesses specifically.
- No first-party documentation was found on whether Gamma, v0 or Midjourney stream partial output.

---

## Sources

**Products**
- Designrr — https://designrr.io/
- Visme AI ebook generator — https://www.visme.co/ai-ebook-generator/ · cover generator https://www.visme.co/ai-book-cover-generator/
- Squibler — https://www.squibler.io/ai-book-generator · Reedsy review https://reedsy.com/studio/resources/squibler-review
- Gamma help: AI editing https://help.gamma.app/en/articles/8033284-how-to-edit-content-using-ai · export https://help.gamma.app/en/articles/8022861-how-do-i-export-my-gamma · guides https://gamma.app/explore/content/guides/turn-your-text-outline-into-a-fully-structured-presentation-ready-deck-in-minutes-with-gamma , https://gamma.app/explore/content/guides/best-ai-presentation-tools-export-beyond-live-link · MindStudio https://www.mindstudio.ai/blog/how-to-use-gamma-ai-business-presentations · Cognitive Future https://cognitivefuture.ai/?p=5515
- Sudowrite docs — https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/what-is-story-bible/jmWepHcQdJetNrE991fjJC · https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/beats--chapter-prose/v7UCtPmdHTU9mkwFKCutw2 · https://feedback.sudowrite.com/changelog/long-rewrite-and-bug-fixes · https://feedback.sudowrite.com/p/better-editing-rewriting-drafts-scenes-and-chapter-splitting-following-manuscript
- Automateed — https://www.automateed.com/
- Canva — https://www.canva.com/ai-book-cover-generator/ · MakeUseOf https://www.makeuseof.com/how-to-create-ebook-canva/ · Inkfluence (competitor) https://www.inkfluenceai.com/blog/inkfluence-ai-vs-canva-ebook-creation-2025
- Kindle Create — https://kdp.amazon.com/help/topic/GHU4YEWXQGNLU94T
- Beacons — https://home.beacons.ai/creator-university/guide/unlocking-success-your-guide-to-crafting-powerful-lead-magnets
- ChatGPT deep research — https://openai.com/index/introducing-deep-research/ · https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt
- ChatGPT Canvas — https://openai.com/index/introducing-canvas/
- Perplexity Pro Search — https://hub-prod.perplexity.ai/hub/blog/pro-search-upgraded-for-more-advanced-problem-solving
- Lovable plan mode — https://docs.lovable.dev/features/plan-mode
- Google Docs Gemini — https://support.google.com/docs/answer/13951448?hl=en

**Reviews**
- Trustpilot: Designrr https://www.trustpilot.com/review/designrr.io · Gamma https://www.trustpilot.com/review/gamma.app · Sqribble https://www.trustpilot.com/review/sqribble.com · Sudowrite https://au.trustpilot.com/review/www.sudowrite.com · Automateed https://www.trustpilot.com/review/automateed.com

**UX research and guidelines**
- Nielsen, Response times — https://www.nngroup.com/articles/response-times-3-important-limits/
- NN/g, Progress indicators — https://www.nngroup.com/articles/progress-indicators/
- NN/g, Skeleton screens — https://www.nngroup.com/articles/skeleton-screens/
- NN/g, Accordion editing & apple picking — https://www.nngroup.com/articles/accordion-editing-apple-picking/
- NN/g, Prompt suggestions — https://www.nngroup.com/articles/prompt-suggestions/
- NN/g, Prompt controls — https://www.nngroup.com/articles/prompt-controls-genai/
- NN/g, PDF unfit — https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/
- Apple HIG, Generative AI — https://developer.apple.com/design/human-interface-guidelines/generative-ai
- Google PAIR — https://pair.withgoogle.com/chapter/errors-failing/ · https://pair.withgoogle.com/chapter/feedback-controls/
- Microsoft HAX — https://www.microsoft.com/en-us/haxtoolkit/library/
- Lee et al., CHI EA 2025 — https://pure.psu.edu/en/publications/while-we-wait-how-users-perceive-waiting-times-and-generation-cue/
- Tan & Nov, CHI '26 (NYU) — https://engineering.nyu.edu/news/why-faster-ai-isnt-always-better
- Harrison et al., UIST 2007 — https://kilthub.cmu.edu/articles/journal_contribution/Rethinking_the_Progress_Bar/6470396/1

**Covers, formats, users**
- Reedsy cover guide — https://reedsy.com/blog/guide/book-cover-design/how-to-design/
- Apple Books cover guidance — https://authors.apple.com/support/3983-designing-digital-book-cover
- KDP cover — https://kdp.amazon.com/help/topic/G6GTK3T3NUHKLEFX · formats https://kdp.amazon.com/en_US/help/topic/G200634390 · AI content https://kdp.amazon.com/en_US/help/topic/G200672390
- W3C EPUB 3.3 — https://www.w3.org/TR/epub/
- UX Collective, text in AI images — https://uxdesign.cc/lost-for-words-why-text-in-ai-images-still-goes-wrong-b5232c39bd11
- MailerLite lead magnets — https://www.mailerlite.com/blog/best-lead-magnet-statistics
- GetResponse lead magnets — https://www.getresponse.com/blog/best-lead-magnets-study
- Gallup/Walton teachers & AI — https://news.gallup.com/poll/691967/three-teachers-weekly-saving-six-weeks-year.aspx
- Written Word Media 2025 — https://www.writtenwordmedia.com/2025-indie-author-survey-results-insights-into-self-publishing-for-authors/ · 2026 mid-year https://www.writtenwordmedia.com/2026-mid-year-indie-author-survey/
- eesel.ai (vendor blog citing Reddit) — https://www.eesel.ai/blog/ai-ebook-writer
