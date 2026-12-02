# Design system — Bindery

The code is the design system. There is no separate design file to keep in sync.

- **Live reference:** [`/system`](https://bindery-flax.vercel.app/system) renders every token and primitive from the code (it reads `globals.css` at build time, so it can't go stale).
- **Tokens:** [`src/app/globals.css`](../src/app/globals.css).
- **Values for non-CSS code** (PDF, canvas, `<meta theme-color>`): [`src/design/tokens.ts`](../src/design/tokens.ts). `tests/unit/tokens.test.ts` fails if it and the CSS disagree.
- **Primitives:** [`src/components/ui`](../src/components/ui).

## Layers

```
src/design/      icons.ts, motion.ts, tokens.ts   — design values, imports nothing from the app
src/lib/         book/, draft/ …                  — domain; may import design/
src/components/  ui/ (primitives) → studio/, book/, reader/, welcome/, system/
```

A component imports design values from `src/design/`, never the other way round.

## Token tiers

1. **Primitives** (`:root`, top): the raw palette — `neutral-*`, `sky-*`, `orange-*`, tints (`peach`, `mint`, `lilac`, `butter`, `paper`, `sand`), status `green`, `amber`, `red`. Components never use them.
2. **Semantic tokens** (`:root`): named for a role — `--bg-*`, `--tint-*`, `--text-*`, `--border-*`, `--icon-*`, `--focus-halo`, plus spacing, layout, radius, shadow and motion.
3. **Theme** (`@theme inline`): turns semantic tokens into Tailwind utilities. Components write utilities; where a utility can't reach (SVG `stroke`, inline gradients), they use the semantic variable, e.g. `var(--bg-accent)`.

### Naming

| Role | CSS token | Utility |
|---|---|---|
| Background | `--bg-surface`, `--bg-inverse-hover` | `bg-surface`, `bg-inverse-hover` |
| Tint (soft hue fill) | `--tint-mint`, `--tint-mint-hover` | `bg-tint-mint`, `hover:bg-tint-mint-hover` |
| Text | `--text-primary`, `--text-secondary` | `text-ink`, `text-ink-2` |
| Border | `--border-default`, `--border-focus` | `border-line`, `border-line-focus` |
| Icon | `--icon-secondary`, `--icon-sky` | `text-icon-2`, `text-icon-sky` |

Text is `ink`, borders are `line`, so a colour utility never reads like a type size (`text-ink` vs `text-body`).

## Colour rules

- The interface is calm: neutrals, black for the one main action. Colour lives in the book (covers, chapter art).
- Orange is the single accent (progress, small highlights). It is never a background for body-size white text (contrast too low); accent text is `text-ink-accent` (orange-700).
- Every text token passes WCAG AA on white (ratios on `/system`); `text-ink-disabled` is for disabled states only.
- **Tinted blocks** (owner's rule): a tint fill always has a 1 px border one step darker in the same hue (`border-line-mint` with `bg-tint-mint`) and an icon in that hue — never grey.
- Light mode only: a desktop creation tool; dark mode is a deliberate cut.
- Mood palettes for covers (`src/content/catalog.ts`) and cover-art ink (`coverArt` in tokens.ts) are content, not interface colour.

## Type

Plus Jakarta Sans for the interface, Newsreader for the book. Every size carries its line height and tracking, so components write one class (`text-h2`). Sizes are in rem: `html` font-size grows from the 1440×900 reference up to 1.375× on large screens, scaling everything at once.

| Group | Tokens |
|---|---|
| Marketing (fluid) | `hero`, `section` |
| Interface headings | `display` 56, `h1` 32, `h2` 24, `title-s` 19 (bold), `h3` 18 |
| Interface text | `lead` 18, `body-l` 17, `body` 15, `body-s` 13 |
| Labels | `label-l` 16 (large buttons), `label` 15, `label-s` 13, `caption` 12, `overline` 11 caps, `micro` 10 |
| Book (serif) | `book-title` 40, `book-chapter` 28, `book-title-s` 22, `book-quote` 22/32, `book-heading` 20, `book-subtitle` 19, `book-body` 17/28 |

No arbitrary `text-[…rem]` sizes. The exception is the landing page's mock-up (`welcome/edit-showcase.tsx`) and covers, which use container units (`cqw`) so they scale as one picture. A new size goes into `@theme` **and** `src/lib/cn.ts` (tailwind-merge must know it; a unit test checks).

## Spacing, radius, layout

**The spacing rule (owner's rule, the most important one):** things that belong together sit visibly closer than the next unit, and each level is about twice the previous — neighbouring values (12 vs 16) are never used for different relationships. The ladder is Tailwind's 0.25rem scale:

| Level | Step | Value | Between |
|---|---|---|---|
| Tight | `1` | 4 | icon and its label, step and question |
| Close | `2` | 8 | title and its line, label and field, chip and chip |
| Related | `4` | 16 | items of one group, a field and its example chips |
| Panel edge | `p-panel` | 24 | content and a studio panel's edge (from `sm`) |
| Group | `8` | 32 | separate groups inside a panel |

Named values: `gap-gutter` (16, between studio panels), `p-panel` (24), `h-panel` / `min-h-panel` (a studio panel fills the screen under the header), `max-w-reading` (38.75rem, one column of book text), `max-w-column` (55rem), `max-w-studio` (96rem).

Radius: `rounded-sm` 8, `md` 12, `lg` 16 (fields, cards), `xl` 24 (panels), `2xl` 32, `full` (pills, chips, icon buttons).
Shadow: `shadow-soft`, `shadow-card` (panels), `shadow-raised` (popovers, hover), `shadow-cover` (books), `shadow-focus` (the halo around a focused field).

## Motion

`duration-fast` 140 ms (colour, small state changes), `duration-base` 220 ms (most transitions), `duration-slow` 420 ms (content entering). Curve: `ease-out` — in this theme it is our `cubic-bezier(0.22, 1, 0.36, 1)`, not Tailwind's default. Motion (the library) uses the same values from `src/design/motion.ts` (`DUR`, `EASE_OUT`, `SPRING`); a unit test keeps them equal to the CSS.
Rules: animate transform and opacity; with `prefers-reduced-motion` every transition is cut to ~0 (globals.css) and scroll scenes start finished.

## Components

| Component | Use it for | Notes |
|---|---|---|
| `Button` | Actions with a label | `primary` — the one main action per view (black pill); `secondary` — alternatives; `ghost` — quiet actions (Skip); `tool` — in-context editing tools (sky pill). No orange button: white on orange is 2.8:1. Sizes `sm` (toolbars), `md` (default), `lg` (landing CTA). `icon` / `iconRight` |
| `IconButton` | Actions without a label | `label` is required (accessible name + tooltip). Tones `default`, `plain`, `dark`, `accent`; `selected` turns it black |
| `Chip` | Suggestions that fill a field | `sky` (default) or `white`; `selected` is black |
| `Banner` | Status and guidance inline | Tones `info`, `tip`, `success`, `warning`, `danger`; say what happened and what to do; optional `action` |
| `Dialog` | One question that blocks the flow | Focus trap, Esc closes; safe choice secondary, main action primary on the right |
| `TagList` | Short editable lists (Must include / Leave out) | Tones `mint`, `danger` |
| `inputCls`, `FieldLabel` (`studio/step-card`) | Text fields | Label above, quiet hint beside it; focus = sky border + halo |
| `Icon` | Vuesax Bulk icons | Colour from `currentColor`; `soft` lightens the back layer inside buttons (18 % on light, 30 % on dark) |
| `Cover` (`book/`) | Every book cover | Real type over art or shapes; layouts `art`, `orbit`, `bands`, `type`; one component from thumbnail to full page |
| `ChapterView` (`book/`) | Chapter text | Blocks `p`, `h`, `list`, `tip`, `quote`, `author`, `image`; styles `rich` (all), `classic` (no tips or quotes), `plain` (text only) |

## Rules for changes

1. Use a semantic utility; if none fits, add a semantic token (and a theme entry) rather than an arbitrary value or a primitive.
2. A colour that code outside CSS needs goes into `tokens.ts` too; the unit test tells you if you forget.
3. A new type size or named spacing/width goes into `@theme` and `src/lib/cn.ts`.
4. Check `/system` after a token change, and keep it passing axe and fitting at 375 px (both are in the e2e suite).
