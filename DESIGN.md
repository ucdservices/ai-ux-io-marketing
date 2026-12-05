# ai-ux.io — design.md

Source of truth for the **marketing surface** of [ai-ux.io](https://ai-ux.io). Visual
language, layout rhythm, and component patterns are taken from the live
[Need for Velocity](https://www.needforvelocity.com/) site (NFV), captured from
production CSS and page structure (October 2026).

When implementation and this document disagree, **this document wins** — then fix
the CSS.

**Related:** [DESIGN.md](./DESIGN.md) remains the contract for **NVIDIA Elements**
(`nve-*` components, `--nve-sys-*` tokens). Use Elements for controls and dense UI;
use this file for page layout, marketing typography, and NFV-style bands on top of
Elements.

## Principles

- **Vijay.ai materials:** paper, glass, stone, graphite, and carbon. Ink and inverse
  fills carry emphasis. No blue or green accent. Hairline borders, not gradient marketing.
- **Satoshi everywhere** for reading and UI. Display type is heavy (900), tight
  tracking, short line lengths.
- **One column, 1120px max** (`--vc-maxw`), fullscreen sections for hero and key
  story beats.
- **Glass sticky nav** with backdrop blur; border appears on scroll.
- **Motion is optional and short** (`--vc-dur`, `--vc-dur-fast`); honour
  `prefers-reduced-motion`.
- **Accessible by default:** visible focus, sr-only duplicates for split hero lines,
  sr-only pipeline narrative, semantic sections with labels.

## Brand (ai-ux.io)

- **Wordmark:** `ai-ux.io` text lockup in header/footer (not NFV’s NEED/FOR/VELOCITY
  stack or New Transport).
- **Mark:** `app/icon.svg` monogram (also `public/icon.svg`), 32×32,
  `object-fit: cover`, 6px radius.
- **Wordmark:** **AI** (700) **& UX** (300), not the domain string in the nav lockup.
- **Do not** reuse NFV’s two-line NEEDFORVELOCITY wordmark or NFS sizing tokens
  (`--nfs-size`).

## Colour — CSS custom properties

Themes are the five vijay.ai materials, set with `data-theme` on `html`.
`localStorage` key `ai-ux-theme`. With no stored choice, dark system preference
selects Graphite and light selects Paper. `--vc-*` aliases the active `--color-*`
tokens. The footer theme selector matches vijay.ai (radio, swatch, label).

| Token                   | Paper     | Glass     | Stone     | Graphite  | Carbon    |
| ----------------------- | --------- | --------- | --------- | --------- | --------- |
| `--color-bg`            | `#F2F0EB` | `#CDD8D6` | `#9A958A` | `#1E2022` | `#121314` |
| `--color-surface`       | `#F8F7F4` | `#D7E0DE` | `#B4B0A7` | `#3D3D3C` | `#1E2022` |
| `--color-border`        | `#D3D0C9` | `#AAB3B2` | `#7B7870` | `#3D3D3C` | `#3D3D3C` |
| `--color-border-strong` | `#7B7870` | `#6D7373` | `#3D3D3C` | `#7B7870` | `#7B7870` |
| `--color-text`          | `#1E2022` | `#1E2022` | `#121314` | `#F2F0EB` | `#F2F0EB` |
| `--color-text-muted`    | `#5C5B56` | `#3E4142` | `#1E2022` | `#B4B0A7` | `#9A958A` |
| `--color-inverse-bg`    | `#1E2022` | `#1E2022` | `#121314` | `#F2F0EB` | `#F2F0EB` |
| `--color-inverse-text`  | `#F2F0EB` | `#CDD8D6` | `#9A958A` | `#1E2022` | `#121314` |

Paper, Glass, and Stone are light. Graphite and Carbon are dark.
Primary buttons use inverse fill and inverse text with a strong border.
Links are the text colour, underlined in the border colour.
`theme-color`: light `#F2F0EB`, dark `#1E2022`. Swatches in the footer use the
background of each theme.

## Typography

**Font:** self-hosted **Satoshi** (`public/fonts/satoshi/`, `styles/satoshi.css`,
token `--font-sans` / `lib/fonts.ts`) with system fallbacks. Elements
`--nve-ref-font-family` is overridden to Satoshi so `nve-*` UI matches marketing
type.

| Role              | Class / token                  | Size                             | Weight | Notes                                             |
| ----------------- | ------------------------------ | -------------------------------- | ------ | ------------------------------------------------- |
| Hero display      | `.vc-display` / `--vc-display` | `clamp(2.75rem, 7vw, 6rem)`      | 900    | letter-spacing `-0.03em`, line-height `1.02`      |
| Section title     | `.vc-h2` / `--vc-h2`           | `clamp(1.75rem, 3.5vw, 2.75rem)` | 700    | line-height `1.1`, max ~16–18ch for punchy titles |
| Card / step title | `.vc-h3` / `--vc-h3`           | `clamp(1.25rem, 2vw, 1.5rem)`    | 700    | letter-spacing `-0.02em`                          |
| Lead              | `.vc-lead` / `--vc-lead`       | `clamp(1.125rem, 1.6vw, 1.5rem)` | 400    | line-height `1.5`, max ~36–38rem                  |
| Body              | `--vc-body`                    | `1.0625rem`                      | 400    | line-height `1.6`, antialiased                    |
| Small / eyebrow   | `.vc-eyebrow` / `--vc-small`   | `0.875rem`                       | 500    | uppercase, letter-spacing `0.08em`, `--vc-muted`  |
| Button label      | `.btn`                         | `0.9375rem`                      | 500    | pill, min-width ~11.5rem on primary               |
| Chip / timing     | `.chip`, `.pipeline-timing`    | `0.75rem`                        | 500    | pill on `--vc-bg-2`                               |

Body copy max width ~60ch where long reading is expected (`.vc-body`).

## Layout

| Token                  | Value                      | Use                                              |
| ---------------------- | -------------------------- | ------------------------------------------------ |
| `--vc-maxw`            | `1120px`                   | `.vc-container`                                  |
| `--vc-gutter`          | `max(1rem, 4.5vw)`         | horizontal inset                                 |
| `--vc-section`         | `clamp(6rem, 14vw, 12rem)` | vertical section padding                         |
| `--vc-viewport-height` | `100dvh`                   | fullscreen sections                              |
| `--vc-nav-height`      | set by JS                  | hero below nav: `min-height: calc(100dvh - nav)` |
| `--vc-gap`             | `1.5rem`                   | grid gaps                                        |
| `--vc-radius-sm`       | `2px`                      | small surfaces                                   |
| `--vc-radius`          | `2px`                      | cards                                            |
| `--vc-radius-lg`       | `2px`                      | large panels                                     |
| `--vc-radius-pill`     | `2px`                      | buttons, chips                                   |

### Section rhythm (NFV page)

1. **Hero** — fullscreen below nav, soft accent aurora (`.hero-aurora`), display +
   lead + primary CTA + muted cred line.
2. **Start from anywhere** — band on `--vc-bg-2`; input `.card` list → accent
   outcome card (`.start-outcome-card` with gradient surface and optional animated
   border stroke).
3. **How it works** — `.pipeline` fullscreen; header grid (copy + `.pipeline-meter`);
   five `.pipeline-node` columns on large screens with `.pipeline-rail` progress line.
4. **Why this way** — three-up articles on `--vc-bg-2`.
5. **Final CTA** — centered lockup (`.final-cta`), aurora, oversized headline.
6. **Footer** — `--vc-bg-2`, top border, wordmark + links.

Alternate bands with `bg-[var(--vc-bg-2)]` vs default `--vc-bg`.

## Components

### Nav (`.glass-nav`)

- Sticky top, `z-index: 50`, padding `py-3` / `md:py-4`.
- Background `--vc-glass`, `backdrop-filter: blur(20px)`.
- Bottom border transparent until `.is-scrolled`, then `--vc-glass-border`.
- Primary links: `text-sm`, `--vc-ink-2`, hover `--vc-ink`.
- Utility cluster: LinkedIn. Theme lives in the footer, as on vijay.ai.

### Buttons (`.btn`)

- **Primary** (`.btn-primary`): inverse fill and inverse text, strong border, 2px radius.
- **Secondary** (`.btn-secondary`): white/`--vc-surface`, `--vc-line` border.
- **Text** (`.btn-text`): accent colour, no fill; arrow nudges on hover
  (`.btn-text-arrow`).
- Shared: pill radius, `--vc-dur-fast` transitions.

### Cards (`.card`)

- Surface white, `--vc-radius`, 1px `--vc-line`, `--vc-shadow-sm`.
- Hover: `--vc-shadow`, `translateY(-2px)`.
- Used for “start anywhere” inputs (label + accent →).

### Pipeline (`.pipeline-*`)

- **Head:** two-column grid at `md+` — story left, progress meter right.
- **Meter:** stage fraction label, track + fill width, current stage name.
- **Board:** horizontal 5-column grid; each **node** min-height ~13.5rem, step index
  - timing **chip**, title, description.
- Active step: accent colour on index, pulsing dot (`pipeline-pulse` animation).
- **sr-only** block repeats full pipeline text for screen readers.

### Outcome card (`.start-outcome-card`)

- Large radius (~2rem), blue-tinted gradient surface, bold outcome copy.
- Optional SVG animated border (accent stroke); disable motion when reduced-motion.

### Footer

- Page background, top border `--color-border`.
- Wordmark, related links, then the material theme selector, then copyright and attribution.

## Motion

| Token             | Value                            |
| ----------------- | -------------------------------- |
| `--vc-ease`       | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--vc-ease-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--vc-dur`        | `0.6s`                           |
| `--vc-dur-fast`   | `0.25s`                          |

- **Reveal:** sections use `.reveal` → `.is-visible` (opacity + translateY); keep
  static fallbacks for no-JS and reduced motion.
- **Parallax:** optional `.parallax-layer` on aurora only; pointer-events none.
- **Hero:** flat theme background. No accent glow.

## Icons & PWA

Copied from uxdesigner.london (black circle, white play mark):

- `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png`
- `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable.png`
- Regenerate app copies after asset changes: `node scripts/generate-icons.mjs`

## Page mapping (ai-ux.io content)

Apply NFV **layout and components** to existing ai-ux.io sections without changing
substance:

| NFV pattern            | ai-ux.io section                          |
| ---------------------- | ----------------------------------------- |
| Hero + pipeline teaser | Hero + run-status strip                   |
| Start anywhere         | Optional future “brief → prototype” strip |
| Pipeline               | “The team” workflow / agent roster flow   |
| Why three-up           | Agentic UX principles grid                |
| Proof cards            | Proof / engineering bands                 |
| Final CTA              | Contact / LinkedIn                        |

Keep in-page anchors: The team, Agentic UX, Proof.

## Out of scope (NFV-only)

- NEEDFORVELOCITY wordmark and New Transport stack
- Multilingual switcher and locale routes
- NFV-specific copy, pricing numerals, count-up hero effects
- Replacing Elements components with bespoke HTML controls inside operational UI

## Reference

- Live site: [needforvelocity.com](https://www.needforvelocity.com/)
- Sibling doc pattern: `interaction-dev/design.md`, `uxengineer/design.md`
