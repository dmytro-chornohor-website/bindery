# Design system — Bindery

Source of truth: the code. Tokens live in `src/app/globals.css` (primitives → semantic tokens → Tailwind theme); UI primitives in `src/components/ui`. Built from the owner's reference (calm canvas, large rounded panels, generous consistent spacing, black pill for the main action).

## Colour (variables, Light mode)

Primitives (hidden from pickers): warm neutral scale `neutral/0–900`, a cool `sky` scale for surfaces, borders and focus, one accent `orange/50–700`, tints (`peach`, `mint`, `lilac`, `butter`), status `red`, `green`, `amber`.
Semantic tokens alias primitives: `color/bg/*` (canvas, surface, subtle, muted, inverse, accent, accent-subtle, status-subtle), `color/text/*` (primary, secondary, tertiary, disabled, inverse, accent, danger, success, warning), `color/border/*`, `color/icon/*`. Web names: `var(--color-bg-canvas)` etc.

Rules:
- The interface is calm: neutrals plus black for the main action. Colour lives in the book (covers, chapter openers).
- Orange is the single accent: progress and small highlights. Focus rings are sky blue (`border/focus`). It is never a background for white text (contrast too low); accent text uses `orange/700`.
- Text tokens meet WCAG AA on white: tertiary is `#65655F` (darker than `neutral/500`, so it also passes 4.5:1 on sky tints); `neutral/400` is for disabled only.
- Light mode only — a desktop creation tool; dark mode is a deliberate cut.

## Spacing and radius

Scale: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
Relationship tokens (from the reference's rhythm): `layout/panel-gap` 16 (panel ↔ panel), `layout/panel-padding` 24 (inside a panel), `layout/block-gap` 32 (blocks inside a screen area), `layout/section-gap` 48.
Radius: sm 8, md 12, lg 16 (fields), xl 24 (panels), 2xl 32, full (pills, chips, icon buttons).

### The spacing rule (owner's rule — the most important one)

Elements that belong to one unit sit visibly closer than elements of the next unit. Each level is about **twice** the previous one, because a small difference (12 vs 16) exists technically but the eye doesn't see it — so different relationships never use neighbouring values.

| Level | Token | Value | Relationship |
|---|---|---|---|
| Tight | `gap/tight` | 4 | Parts of one phrase: step ↔ question, chapter name ↔ status |
| Close | `gap/close` | 8 | One text block: question ↔ description; label ↔ field ↔ hint; chip ↔ chip |
| Related | `gap/related` | 16 | An element and its helpers: field ↔ example chips |
| Panel edge | `layout/panel-padding` | 24 | Content ↔ panel edge |
| Group | `gap/group` | 32 | Separate groups inside a panel: question ↔ answer ↔ action |

Every group is its own flex/grid wrapper with its own gap token — no one-off margins.

## Type

Chosen: **Plus Jakarta Sans** (interface) + **Newsreader** (the book). Owner's pick, 2026-11-30 — closer to the reference's rounded sans, warmer for beginners.

| Style | Font | Size / line | Use |
|---|---|---|---|
| UI/Display | Plus Jakarta Sans SemiBold | 40/48, −2% | Start screen headline |
| UI/H1 | SemiBold | 32/40, −1.5% | Screen titles |
| UI/H2 | SemiBold | 24/30, −1.5% | Interview question |
| UI/H3 | SemiBold | 18/24, −1% | Panel titles |
| UI/Body L / M / S | Regular | 17/26 · 15/22 · 13/18 | Text |
| UI/Label M / S | Medium | 15/20 · 13/16 | Buttons, chips, field labels |
| UI/Caption | Medium | 12/16 | Statuses, meta |
| UI/Overline | SemiBold, caps +10% | 11/14 | Small section labels |
| Book/Title | Newsreader SemiBold | 40/46 | Cover / title page |
| Book/Chapter | SemiBold | 28/34 | Chapter heading |
| Book/Subtitle | Italic | 17/26 | Subtitles, standfirst |
| Book/Body | Regular | 17/28 | Chapter text (~65 characters per line) |
| Book/Small | Regular | 14/22 | Notes, captions |

## Components

The coded components keep these roles with the colours above.

| Component | Variants | Notes |
|---|---|---|
| Button | Style (Primary, Secondary, Ghost) × State (Default, Hover, Focus, Disabled, Loading) | One Primary per view (black pill). Label + "Show icon" properties |
| Icon button | Default, Hover, Selected, Disabled | 40 px round; Selected = active nav (black); needs `aria-label` |
| Chip | Default, Hover, Selected | Examples and choices (audience, theme & mood) |
| Text field | Default, Focus, Filled, Error, Disabled | Label / hint toggles; error copy coaches, never blames |
| Chapter status | Waiting, Writing, Ready, Failed | Icon + word, never colour alone; Failed has inline Retry |
| Banner | Offline, Error, Success, Info | What happened + what to do; Info = AI disclaimer |

Icons: Vuesax / Iconsax "Bulk" (owner's choice), 16 / 20 / 24 px, recoloured with semantic icon tokens.

## Tinted blocks: matching stroke + icon (owner's rule, 2026-11-30)
Every tinted block (stat tiles, tags, tips, expectation notes, From-the-author notes, share / publishing blocks, step tabs that are done) has a **1 px stroke one step darker in the same hue** — `color/border/tint-peach | sky | mint | lilac | butter | danger` — never grey. Stat tiles carry an **icon in the same hue above the value** (pages → book, chapters → checklist, time → timer, offline → cloud), so narrow tiles never break words.

## Buttons — one family per role (2026-11-30)
| Role | Look | Used for |
|---|---|---|
| Primary | Black pill, white label, arrow icon | The one main action per view (Continue, Write my book, Download PDF) |
| Secondary | White pill, 1 px border | Alternatives (Back, Copy link, Keep original, Download EPUB) |
| Ghost | No fill | Low emphasis (Skip for now, Start a new book) |
| Tool pill | Sky tint, sky border, sky icon + label | In-context tools (Edit text, Add chapter, Another outline, 3 more ideas, Copy link, Email) |
| Icon button | 40 px white circle, 1 px border; Selected = black | Rail, help, menu, chapter navigation, copy |

**Icons inside buttons:** colour from tokens only — `color/icon/primary` on light, `color/icon/inverse` on black; the Bulk back layer at **18 % on light, 30 % on dark** (the library's 40 % made the icons look muddy). The whole Bulk library now binds its fills to `color/icon/primary` (old value `#919EAB`), so a swapped icon never falls back to an off-system grey.
