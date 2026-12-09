# DEVA — Design System

An original identity for DEVA, an independent creative developer & systems
engineer. Direction (v9, the clean redesign): restraint. One quiet
navigation bar, very large typography, generous space, hairline rules, and
a single accent. Nothing floats over the content, nothing performs, and
every element has to earn its place. Earlier experimental directions
(immersive 3D heroes, design-tool chrome) were built, judged, and retired;
the history lives in [CHANGELOG.md](./CHANGELOG.md).

## Color tokens

| Token | Value | Role |
|---|---|---|
| `--void` | `#0A0A0B` | Page background, deep black-charcoal |
| `--carbon` | `#121214` | Raised surface |
| `--panel` | `#17171A` | Cards, lab cells |
| `--bone` | `#F2F0EA` | Primary text, off-white |
| `--fog` | `#A7A49A` | Secondary text (≥ 7:1 on void) |
| `--smoke` | `#8A877E` | Tertiary text, metadata (≥ 4.5:1 on void) |
| `--signal` | `#FF5310` | THE accent — international orange, used sparingly |
| `--line` | `rgba(242,240,234,.14)` | Hairline borders |
| `--line-strong` | `rgba(242,240,234,.32)` | Emphasised borders, focus |

One accent only. Everything else is light on dark.

## Typography

- **Display:** Archivo (variable, width axis set condensed around 70) 700–900 —
  the only display voice: the hero name, page titles, section heads, card titles.
  Scale (fluid): hero `clamp(4.2rem, 14.5vw, 13rem)`, page titles
  `clamp(3.4rem, 10vw, 9rem)`, section heads up to `3.75rem`.
- **Body:** the iOS system stack (-apple-system, SF Pro Text, Segoe UI, Roboto)
  400–600 — base 16–17px, line-height 1.6.
- **Mono:** the SF Mono system stack 400–500 — small labels and metadata only.
  10.5–12px, uppercase, letter-spacing .14–.2em.

## Spacing & layout

- 8px base scale: 4 · 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Page gutter: `clamp(20px, 4vw, 64px)`. Content max 1600px, deliberately
  asymmetric: headlines break the grid, metadata hugs the corners.
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536 (Tailwind defaults).

## Borders & surfaces

- 1px hairlines (`--line`) everywhere; corners are square — no border radius
  except the cursor and pills. No shadows; depth comes from the 3D scene and
  tonal steps (void → carbon → panel).

## Buttons & links

- **Primary:** bone background, void text, square, mono uppercase label;
  hover inverts to signal. Magnetic on desktop.
- **Ghost:** transparent, 1px `--line-strong` border, bone text.
- **Text links:** mono, underline offset 6px, signal on hover.
- Every interactive element has a visible focus state
  (`2px solid var(--line-strong)`, offset 3px) — keyboard users are
  first-class.

## Motion principles

- One easing family: `cubic-bezier(.22, 1, .36, 1)` ("expo-out").
- Durations: hover 200ms · UI 350ms · reveals 900ms · page transitions 600ms.
- Motion conveys state, never decoration for its own sake: staggered type
  reveals, masked image reveals, a cursor that answers the pointer.
- `prefers-reduced-motion` disables smooth scroll, reveals, cursor physics
  and freezes the 3D scene — content is never hidden behind animation.

## Voice of the interface

Technical labels read like instrument panels: `SYS.01 — ONLINE`,
`EXP.03 — LIVE`, coordinates, indices. Copy is short, factual, and never
invents metrics.
