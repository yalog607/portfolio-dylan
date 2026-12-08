# Architectural Ivory — Cross-Stack Design System & Brand Identity Spec

**Date:** 2026-12-08  
**System Name:** Architectural Ivory  
**Positioning:** Brand-neutral, cross-stack Design System, Brand Identity Manual, and AI-Agent Design Contract extracted directly from the live Editorial Light web UI.  
**Deliverable Language:** English (all documentation, tokens, comments, and recipes)  
**Theme Scope:** Editorial Light only (faithful to source UI; no invented dark mode)  
**Location:** `design-system/` (standalone portable folder; existing portfolio runtime code in `src/` remains untouched)

---

## 1. Shared Understanding & Success Criteria

### Intent & Target Consumers
- **Purpose:** Distill the visual language of the existing web interface into a clean, self-contained, brand-neutral Design System & Brand Identity kit so it can be reused across future web/product projects and serve as a consistent visual brand standard.
- **Consumers:**
  1. **Developers across any stack** (Plain HTML/CSS, Tailwind CSS v4, React, Next.js, Vue, Astro) importing portable tokens and editorial base styles.
  2. **Designers & stakeholders** referencing a clear Brand Guidelines manual and W3C DTCG JSON tokens (compatible with Figma Tokens Studio / Style Dictionary).
  3. **AI Coding Agents** consuming a strict, high-signal `DESIGN.md` contract to generate on-brand interfaces without stylistic drift.

### Constraints
- **Completely brand-neutral:** Zero personal identifiers (no personal names, initials tied to an individual, personal emails, specific organizations, or portfolio project titles) anywhere inside `design-system/`. Monogram and wordmark specifications use generic placeholders (`XX.`, `BRAND NAME`).
- **No React component library or HTML preview overhead:** Lean deliverables focused strictly on documentation + multi-format tokens (no `.tsx` UI library, no `preview.html`, no standalone SVG asset files, no token build scripts).
- **Non-invasive to existing app:** Do not alter existing portfolio components or runtime styles in `src/`. Only add an automated verification test (`src/__tests__/designSystem.test.ts`) to guarantee token parity and brand neutrality.

### Success Criteria
1. Dropping the `design-system/` folder into a fresh project provides everything needed to reproduce the Architectural Ivory aesthetic in Plain CSS, Tailwind CSS v4, Figma/Style Dictionary, or an AI-assisted workflow.
2. Every color, font family, fluid type scale, border, radius, elevation shadow, layout geometry, and motion primitive in `design-system/tokens/` matches the live UI (`src/styles/tokens.css`, `src/styles/global.css`, and components) with 100% fidelity.
3. All automated checks pass: valid W3C DTCG JSON, cross-format token parity (`tokens.json` ↔ `tokens.css` ↔ `tailwind-theme.css` ↔ `src/styles/tokens.css`), zero personal-identifier leaks, and existing portfolio tests + production build remain green.

---

## 2. Directory Architecture & Module Boundaries

```text
design-system/
├── README.md                 # Multi-stack adoption & quickstart guide
├── BRAND_GUIDELINES.md       # Complete Brand Identity & Visual System Manual
├── DESIGN.md                 # Concise, strict AI-Agent Design Contract
└── tokens/
    ├── tokens.json           # W3C DTCG Design Tokens (structured cross-platform reference)
    ├── tokens.css            # Framework-agnostic CSS Custom Properties + Google Fonts URL
    ├── tailwind-theme.css    # Drop-in Tailwind CSS v4 `@theme` mapping
    └── base.css              # Editorial base rules, typography helpers, hairlines, atmosphere & motion utilities
```

### File Responsibilities
| File | Single Responsibility | Consumers |
|---|---|---|
| `design-system/tokens/tokens.json` | Canonical structured token catalog using W3C Design Tokens Community Group (DTCG) format (`$value`, `$type`, `$description`). | Figma Tokens Studio, Style Dictionary, tooling, cross-platform apps |
| `design-system/tokens/tokens.css` | Zero-dependency `:root` CSS Custom Properties for all colors, fonts, fluid & fixed type sizes, spacing/layout geometry, radii, shadows, and motion timings. | Plain HTML/CSS, React, Vue, Astro, Svelte, any web stack |
| `design-system/tokens/tailwind-theme.css` | Tailwind CSS v4 `@theme` block mapping Architectural Ivory tokens onto semantic utility namespaces (`bg-paper`, `bg-surface`, `text-ink-primary`, `border-hairline`, `font-editorial`, `shadow-card`, etc.). | Tailwind CSS v4 projects |
| `design-system/tokens/base.css` | Reusable editorial CSS primitives: base canvas defaults, `::selection`, `:focus-visible`, `.font-editorial` / `.font-ui` / `.font-tech`, `.editorial-shell`, `.paper-grain`, `.hairline-*`, `.mask-line`, signal/wave keyframes, and `@media (prefers-reduced-motion: reduce)` guards. | Any CSS/Tailwind web project |
| `design-system/BRAND_GUIDELINES.md` | Authoritative Brand Identity Manual covering visual philosophy, neutral logo/monogram construction, color proportions & WCAG contrast, typography pairing & Vietnamese diacritics, surface craft, UI pattern specifications, motion choreography, accessibility, and editorial voice/tone. | Humans (founders, designers, frontend engineers) |
| `design-system/DESIGN.md` | High-density, prescriptive design contract tailored for AI coding agents: quick token cheat sheet, visual hierarchy rules, layout skeletons, HTML/Tailwind component recipes, explicit "Never Do" guardrails, and pre-flight verification checklist. | AI coding agents & LLM prompts |
| `design-system/README.md` | Entry point explaining the kit structure and copy-paste integration steps for Plain HTML/CSS, Tailwind CSS v4, JS frameworks, Figma, and AI workflows. | All users adopting the kit |

---

## 3. Canonical Token Taxonomy (Extracted from Live UI)

All values below are extracted directly from the live application (`src/styles/tokens.css`, `src/styles/global.css`, `index.html`, and `src/components/**`) and must stay strictly synchronized across `tokens.json`, `tokens.css`, and `tailwind-theme.css`.

### 3.1 Color System (*Editorial Light / Architectural Ivory*)

#### Surfaces
| CSS Variable | Hex / Value | Role |
|---|---|---|
| `--bg-paper` | `#F6F3EC` | Primary page canvas (warm alabaster ivory) |
| `--bg-surface` | `#FDFBF7` | Elevated cards, drawers, sticky header controls, visual chips |
| `--bg-muted` | `#EDE8DE` | Recessed linen bands, domain marquee, tag pill backgrounds |
| `--bg-inset` | `#F3EFE6` | Recessed visual/media stage backdrop inside framed plates |
| `--bg-glass` | `rgba(246, 243, 236, 0.86)` | Translucent sticky navigation bar (paired with `backdrop-filter: blur(12px)`) |

#### Borders & Hairlines
| CSS Variable | Hex / Value | Role |
|---|---|---|
| `--border-hairline` | `#D8D1C4` | 1px editorial rules, section dividers, card borders, conduit track |
| `--border-strong` | `#BFB6A6` | Secondary button borders, hover emphasis borders, slash dividers |

#### Inks
| CSS Variable | Hex / Value | Contrast on `#F6F3EC` | Role |
|---|---|---|---|
| `--ink-primary` | `#12141A` | ~16.5:1 (AAA) | Display headlines, primary copy emphasis, solid CTA fills, dark brand mark ground |
| `--ink-secondary` | `#4A4E59` | ~7.4:1 (AAA) | Body copy, descriptions, inactive navigation links |
| `--ink-muted` | `#7A7E8A` | ~3.7:1 (Large/UI meta) | Technical metadata, dates, colophon notes, secondary labels |
| `--ink-ghost` | `#C4BDB0` | Decorative/Pre-reveal | Unrevealed state for scroll-scrubbed editorial ink text fills |

#### Signal Accents (Triad — <= 5% of viewport surface)
| CSS Variable | Hex / Value | Role |
|---|---|---|
| `--accent-cobalt` | `#2554FF` | Primary interactive signal: eyebrows, active underlines, active conduit stroke, CTA hover fill, primary brand beacon dot |
| `--accent-cobalt-deep` | `#1A3FD1` | Pressed / deep interactive cobalt state |
| `--accent-cobalt-soft` | `rgba(37, 84, 255, 0.10)` | Soft highlight pills, active waypoint halo, tinted badges |
| `--accent-vermilion` | `#D94E28` | Live/alert signal: traveling conduit bead, timeline beacon, problem/trace highlights, marquee spark |
| `--accent-vermilion-soft` | `rgba(217, 78, 40, 0.11)` | Vermilion halo ring (`0 0 0 4px`) and subtle ambient accent wash |
| `--accent-emerald` | `#137A55` | Verification/success signal: verified badges, backend/sandbox status glyphs, confirmation states |
| `--accent-emerald-soft` | `rgba(19, 122, 85, 0.11)` | Soft confirmation tint |

### 3.2 Typography System (Latin + Full Vietnamese Diacritic Support)

- **Google Fonts Import:** `Newsreader` (optical size `6..72`, normal & italic, weights `400;500;600`), `Plus Jakarta Sans` (normal & italic, weights `400;500;600;700`), `JetBrains Mono` (normal & italic, weights `400;500;600`).
- **Font Families:**
  - `--font-serif`: `'Newsreader', Georgia, 'Times New Roman', serif` (`font-optical-sizing: auto`)
  - `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- **Fluid Display & Reading Scale:**
  - `--text-hero`: `clamp(3rem, 7.6vw, 6.75rem)` · line-height `0.98` · tracking `-0.032em`
  - `--text-display-cta`: `clamp(2.5rem, 6vw, 5.25rem)` · line-height `1.02` · tracking `-0.03em`
  - `--text-section`: `clamp(2.1rem, 4.4vw, 3.85rem)` · line-height `1.06` · tracking `-0.025em`
  - `--text-subhead`: `clamp(1.35rem, 2.3vw, 2rem)` · line-height `1.2` · tracking `-0.015em`
  - `--text-body-lg`: `clamp(1.0625rem, 1.4vw, 1.25rem)` · line-height `1.65`
- **Fixed UI & Technical Meta Scale:**
  - `--text-body`: `1rem` (`16px`) · line-height `1.65`
  - `--text-ui`: `0.875rem` (`14px`) · line-height `1.5`
  - `--text-meta`: `0.75rem` (`12px`) · line-height `1.5`
  - `--text-eyebrow`: `0.6875rem` (`11px`) · uppercase · tracking `0.16em` · weight `600` (Mono)
  - `--text-micro`: `0.625rem` (`10px`) · uppercase · tracking `0.12em`–`0.14em` (Mono)

### 3.3 Layout Geometry, Radii & Paper Elevation

- **Layout:**
  - `--container-max`: `1200px` (editorial content shell)
  - `--container-nav`: `1320px` (sticky header chrome)
  - `--rail-offset-mobile`: `2.25rem`
  - `--rail-offset-desktop`: `4.5rem`
  - Grid: 12-column editorial split (`5 / 7` or `7 / 5` on desktop, single-column stacked on mobile), generous vertical section rhythm (`6rem` → `9rem`).
- **Radii Hierarchy:**
  - `--radius-chip`: `0.5rem` (`8px`) — telemetry chips, interactive skill rows
  - `--radius-inset`: `0.75rem` (`12px`) — recessed media frames inside visual stages
  - `--radius-card`: `1rem` (`16px`) — pillar cards, impact cards, telemetry plates, visual stage wrappers
  - `--radius-plate`: `1.5rem` (`24px`) — featured stacking case-study plates
  - `--radius-pill`: `9999px` — primary/secondary CTA buttons, segmented toggles, status badges, icon circles
- **Elevation & Rings:**
  - `--shadow-card`: `0 1px 2px rgba(18, 20, 26, 0.04), 0 18px 40px -24px rgba(18, 20, 26, 0.14)`
  - `--shadow-drawer`: `-18px 0 48px -16px rgba(18, 20, 26, 0.16)`
  - `--shadow-inset-plate`: `0 12px 28px -16px rgba(18, 20, 26, 0.22)`
  - `--shadow-chip`: `0 4px 12px -6px rgba(18, 20, 26, 0.22)`
  - `--shadow-row-hover`: `0 4px 14px -10px rgba(18, 20, 26, 0.28)`
  - `--ring-cobalt-halo`: `0 0 0 4px var(--accent-cobalt-soft)`
  - `--ring-vermilion-halo`: `0 0 0 4px var(--accent-vermilion-soft)`

### 3.4 Motion Language & Accessibility

- **Durations:**
  - `--duration-fast`: `200ms` (tactile hover shifts, magnetic return, glyph scale)
  - `--duration-base`: `300ms` (color/border transitions, nav underline, segmented toggle)
  - `--duration-media`: `500ms` (editorial image scale `1.0 -> 1.025`)
  - `--duration-reveal`: `750ms`–`900ms` (hairline draws, editorial clip-mask unmasking)
  - Ambient wave loops: `22s` (fast), `30s` (slow), `38s` (medium counter-drift)
- **Easing Curves:**
  - `--ease-out-ui`: `cubic-bezier(0.22, 1, 0.36, 1)` (CSS equivalent of GSAP `power3.out`)
  - `--ease-out-editorial`: `cubic-bezier(0.16, 1, 0.3, 1)` (CSS equivalent of GSAP `power4.out`)
  - `--ease-pulse`: `cubic-bezier(0.4, 0, 0.6, 1)`
- **Signature Choreography Patterns (documented for implementation in any animation engine):**
  1. **Editorial Clip-Mask Reveal (`.mask-line`):** Headline lines rise from `yPercent: 105–108` to `0` inside overflow-hidden containers.
  2. **Architectural Hairline Draw:** 1px rules unfurl `scaleX: 0 -> 1` from `left center`.
  3. **Scroll-Scrubbed Ink Fill:** Long editorial statements transition word-by-word from `--ink-ghost` (`#C4BDB0`) to `--ink-primary` (`#12141A`).
  4. **Architectural Signal Conduit:** Left-gutter hairline track + scrubbed cobalt progress stroke + vermilion traveling bead + numbered waypoint nodes (`01`..`N`).
  5. **Tactile Magnetic Controls:** Subtle pointer pull (`strength: 0.22`) on primary/secondary pill buttons, automatically disabled under reduced motion.
  6. **Zero-JS GPU Ambient Waves + Paper Grain:** Fixed `16px` dot-matrix grain (`opacity: 0.028`) and slow counter-drifting sinusoidal SVG bands (`translate3d` only).
- **Accessibility Baseline:**
  - Visible 2px `--accent-cobalt` focus ring with `3px` offset (`:focus-visible`).
  - Selection highlight: `--accent-cobalt` background with `#FDFBF7` ink.
  - Mandatory `@media (prefers-reduced-motion: reduce)` fallback disabling continuous animations and scroll-driven displacement.

---

## 4. Documentation Specifications

### 4.1 `BRAND_GUIDELINES.md` Structure
1. **Brand Essence & Design Principles** — Editorial authority, architectural hairline discipline, quiet surface craft, restrained chromatic signaling.
2. **Neutral Identity & Mark Anatomy** — Monogram squircle (`64×64`, `rx=14`, `#12141A` fill, `#F6F3EC` 2-letter Newsreader Semibold monogram, `#2554FF` beacon dot at `(50, 46)`, `r=4`), Wordmark Lockup (`XX.` + tracked uppercase mono descriptor), clear space (`>= 0.5x` mark height), minimum sizes, and misuse rules.
3. **Color System** — Surface / Border / Ink / Signal tables, 80 / 15 / 5 visual ratio rule, semantic usage rules for Cobalt / Vermilion / Emerald, WCAG contrast compliance table.
4. **Typography** — Triad roles, Google Fonts loading snippet, fluid & fixed scale table, italic serif pairing convention (`×` / subtitle italic emphasis), `tabular-nums` for telemetry/clocks, Vietnamese diacritic rendering checklist.
5. **Layout, Grid & Architectural Framing** — Container bounds, editorial rail shell, masthead bar anatomy, numbered section headers (`01 / EYEBROW`), vertical rhythm.
6. **Surface Craft & Atmosphere** — Paper grain spec, hairline dividers, recessed bands, zero-JS wave field color/opacity formula.
7. **Core UI Patterns** — Sticky translucent navbar + pill segmented switcher, primary/secondary/utility pill buttons, editorial & stacking cards, recessed visual stage + telemetry chips, slide-over case-study drawer, blueprint matrix rows, iconography (`1.5px` stroke + geometric 12px/16px micro-glyphs).
8. **Motion & Accessibility** — Motion cadence, easing tokens, signature interactions, reduced-motion & keyboard focus requirements.
9. **Voice, Tone & Editorial Copywriting** — Concise technical precision, active verbs, metric-grounded statements, bilingual parity guidance.

### 4.2 `DESIGN.md` Structure (AI-Agent Contract)
1. **System Identity (1-paragraph summary)** — Immediate mental model for any LLM.
2. **Quick Token Reference** — Compact, scannable CSS variable & hex table.
3. **Hard Visual Rules (Do / Never Do)** — Explicit guardrails preventing generic "AI slop" (no dark neon gradients, no heavy blurred drop shadows, no random accent colors outside Cobalt/Vermilion/Emerald, no generic sans-only hero headings, no accent overuse >5%, no unstyled focus states, no skipping `prefers-reduced-motion`).
4. **Layout & Page Skeletons** — Standard masthead, editorial shell, 12-col split, section header with animated hairline, recessed marquee band, architectural footer colophon.
5. **Copy-Paste Component Recipes** — Framework-agnostic HTML + Tailwind/CSS blueprints for: Primary Pill Button, Secondary Pill Button, Segmented Pill Toggle, Section Eyebrow + Display Heading, Editorial Pillar Card, Stacking Feature Plate, Recessed Media Stage with Telemetry Chips, Slide-Over Drawer, Blueprint Skill Row.
6. **Pre-Ship Verification Checklist** — 10-point audit an AI agent runs before marking any UI task done.

### 4.3 `README.md` Structure
- What is inside `design-system/`
- 5-minute integration recipes:
  1. Plain HTML / CSS
  2. Tailwind CSS v4 (`@import`)
  3. React / Next.js / Vue / Astro
  4. Figma (Tokens Studio) / Style Dictionary (`tokens.json`)
  5. AI Coding Agents (`DESIGN.md` prompt/rule setup)
- Customizing Brand Mark & Domain Content while preserving system integrity.

---

## 5. Verification Strategy

Create a dedicated Vitest suite at `src/__tests__/designSystem.test.ts` (outside `design-system/` so the portable folder stays completely clean) verifying:
1. **File completeness:** All 7 specified files exist and are non-empty.
2. **W3C DTCG JSON validity:** `design-system/tokens/tokens.json` parses cleanly and all leaf tokens declare `$value` and `$type`.
3. **Cross-format token parity:** Every canonical color, font family, fluid type size, container/rail geometry, and shadow value in `src/styles/tokens.css` exists with the exact matching value in `design-system/tokens/tokens.css`, `design-system/tokens/tokens.json`, and `design-system/tokens/tailwind-theme.css`.
4. **Brand neutrality gate:** Case-insensitive scan across all files inside `design-system/` confirms zero occurrences of personal/portfolio-specific identifiers (`dylan`, `kmin`, `itoj`, `vihallu`, `phobert`, `dylan.nguyen`).
5. **Regression safety:** Full `npm test` and `npm run build` pass cleanly with zero regressions.
