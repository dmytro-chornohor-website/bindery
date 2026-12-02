# Usability test plan — Bindery

Five short sessions with people who have never seen Bindery. Goal: find where a first-time author gets stuck, confused or unconvinced, and check our riskiest assumptions (`product-strategy.md`, A1–A7) with real behaviour instead of opinion.

## Results — December 1, 2026

These were **informal sessions**, not a formal study: a mix of moderated and remote, and I translated the interface live because the participants didn't speak English. No task success rates, times or ease scores are reported, so the findings below are qualitative.

- **Five people** took part. Some sessions were moderated (I sat next to them); others were remote: they got the link, went through Bindery on their own and told me about it afterwards.
- None of them knew the subject or was planning to write a book. All of them found their way through the flow, and none found it hard.
- **The main friction was language.** The participants didn't speak English, so I translated the interface for them as they went. This means the sessions tested the flow, not the English copy.
- **Takeaway:** a real product needs the interface, and the books, in the user's own language. It is the first thing I would build after launch (`product-strategy.md`, priorities).
- **Not re-scored:** the assumptions table in `product-strategy.md` (A1–A7) was not updated from these sessions, because they were qualitative and didn't measure what each assumption needs.

The plan below is what the sessions were based on.

## Who

- **5 people**, none of them designers or developers. Five sessions surface most of the serious problems in a flow this size (Nielsen Norman Group).
- Mix on purpose: at least one parent, one person who has a hobby or skill they could teach, one person over 50, one who mostly uses a phone.
- Friends, family or colleagues are fine, as long as they have not seen the project.

## Setup (15 minutes each)

- The live Vercel link on the participant's own laptop (and their phone for task 5).
- Screen recording with sound (QuickTime, Zoom or Google Meet) — ask permission first.
- The moderator only reads tasks and watches. Do not help, explain or defend the design. If they ask "what do I do?", answer "What would you try?".
- Ask them to **think aloud**: say what they look at, expect and feel.

**Opening script:** "We're testing the product, not you — there are no wrong moves. Please say out loud what you're thinking. This is a prototype: the AI is simulated, so don't worry about the quality of the writing."

## Tasks

Read each task exactly as written. After each one, ask the ease question: **"How easy was that, from 1 (very hard) to 7 (very easy)?"**

| # | Task (read aloud) | What we watch | Assumption |
|---|---|---|---|
| 1 | "Look at this page for 10 seconds. Then tell me what this site does and what you'd get." | Do they understand "idea → finished book" without scrolling? | — |
| 2 | "You want to make a short book about something you know well. Start it and get as far as the list of chapters." | Hesitation on the idea step, use of examples or "Type it for me", whether the 5-step progress is noticed | A1, A3 |
| 3 | "Add a short personal story to the book — by voice if you like." | Do they find *Your touch* / Dictate; any privacy worry about the mic | A4, A6 |
| 4 | "The first chapter is too long for you. Change it." | Do they find the chapter chat; do they understand Before / After and keep the change | A5 |
| 5 | "Finish the book, download it, and send it to your phone." | Finish check, PDF, share link; does the link open well on the phone | A7 |

## Closing questions (2 minutes)

1. "What was the most confusing moment?"
2. "Would you trust this to make a book for someone you care about? Why or why not?"
3. "If you could change one thing, what would it be?"

## Notes template (one row per problem)

| Participant | Task | What happened (facts, quotes) | Severity | Idea for a fix |
|---|---|---|---|---|
| P1 | 2 | *(example of the format)* Read "Type it for me" as an ad; typed their own idea | Low | Make the button read as a helper |

**Severity:** *Critical* — could not finish the task. *High* — finished, but with a long stop or a wrong turn. *Low* — friction or a negative comment.

Also record per task: success (yes / with help / no), time in minutes, ease score 1–7.

## After the sessions

1. Put every problem in one table; merge duplicates; count how many people hit each one.
2. Fix everything Critical, and any High seen by 2 or more people.
3. Write the results into `research.md` (§ Usability tests) and the process log: what we found, what we changed, before/after screenshots.
4. Update the assumptions table in `product-strategy.md`: confirmed, refuted or still open.
