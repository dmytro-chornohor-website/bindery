# References

Format: link → principle we take → what we don't take → where we use it. Chosen by me (owner), analysed with Claude, 2026-11-30.

| Reference | Take | Don't take | Use in |
|---|---|---|---|
| Mail dashboard shot — Figma file, node `8:257` (owner's pick) | Spacing rhythm: clear, generous gaps between blocks, one consistent padding inside panels; calm off-white canvas; panels as large rounded surfaces; round icon buttons; one dark pill for the main action; obvious single active state in the nav | Generic "Dribbble dashboard" look: cards everywhere, avatars and stock imagery, faint gradient background as decoration, lorem-ipsum density | Studio layout (interview panel + book panel), buttons, nav, spacing scale |
| [Linear — Inbox docs](https://linear.app/docs/inbox) | Product craft: precise states, keyboard shortcuts, fast transitions, nothing decorative, every element earns its place | The near-colourless, flat look — too plain for a creative product | Interaction quality, states, keyboard shortcuts, motion timing |
| [Animate UI — primitives](https://animate-ui.com/docs/primitives) | Component base: animated layer over shadcn/ui primitives (Radix / Base UI) with Motion. `@animate-ui/react` 2.4.6 needs React 19 and Motion 14 (npm, checked 2026-11-30). Licence: MIT + Commons Clause — free to use inside an app, not to resell the components themselves | Default shadcn styling as our visual voice | Code: buttons, dialogs, tabs, tooltips, accordions, toggles |

**Where the colour comes from** (my note on the Linear critique): the interface stays calm; colour and texture live in the book itself — covers, the spine that grows with each chapter, chapter openers. That's the "bindery" direction (`direction.md`, A). The spine idea was dropped later; colour lives in the covers and chapter art.
