# Architectural Ivory — Brand Identity & Design System Manual

**Version:** 1.0  
**Aesthetic:** Editorial Light / Architectural Ivory  
**Mode:** Light-only (warm alabaster paper, carbon ink, precision signal accents)  
**Scope:** Brand-neutral visual identity & cross-stack UI system for web applications, technical publications, product sites, and digital brand properties.

---

## 1. Brand Essence & Design Principles

**Architectural Ivory** marries the calm authority of fine-press editorial print with the disciplined precision of engineering blueprints. Rather than competing for attention through dark neon gradients or heavy elevation shadows, the system creates presence through tactile ivory surfaces, crisp 1px hairlines, optical serif typography, and tightly rationed chromatic signals.

### Four Core Principles

1. **Editorial Authority** — Lead with high-contrast serif headlines (`Newsreader`) paired with measured reading rhythm. Typography carries hierarchy before color or decoration enters the frame.
2. **Architectural Hairline Discipline** — Structure space with 1px `#D8D1C4` rules, numbered indices (`01`, `02`, `03`), and clean grid geometry rather than heavy box shadows or visual clutter.
3. **Quiet Surface Craft** — Layer warm alabaster paper (`#F6F3EC`), elevated ivory plates (`#FDFBF7`), recessed linen bands (`#EDE8DE`), and ultra-subtle paper grain (`0.028` opacity) so screens feel physical and calm.
4. **Restrained Chromatic Signaling** — Reserve Cobalt (`#2554FF`), Vermilion (`#D94E28`), and Emerald (`#137A55`) strictly for interactive state, directional signals, and verification semantics. Color always means something.

---

## 2. Neutral Identity & Mark Anatomy

Architectural Ivory is intentionally brand-neutral. Adopt the structural anatomy below and substitute your own two-letter monogram (`XX`) and brand descriptor (`BRAND NAME`) without altering proportion, surface contrast, or the cobalt beacon dot.

### 2.1 Monogram Squircle Construction

- **Canvas:** `64×64` square viewBox, rounded corner radius `rx="14"` (`21.875%` of side length).
- **Ground:** Carbon Ink `#12141A`.
- **Monogram:** Two uppercase initials (`XX`) set in `Newsreader` Semibold (`600`), size `28px`, centered visually at `(50%, 54%)`, filled with Alabaster Paper `#F6F3EC`.
- **Signature Beacon:** Precision circle at `cx="50"`, `cy="46"`, radius `r="4"`, filled with Signal Cobalt `#2554FF`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#12141A" />
  <text
    x="50%"
    y="54%"
    text-anchor="middle"
    dominant-baseline="middle"
    fill="#F6F3EC"
    font-family="'Newsreader', Georgia, serif"
    font-size="28"
    font-weight="600"
  >XX</text>
  <circle cx="50" cy="46" r="4" fill="#2554FF" />
</svg>
```

### 2.2 Editorial Wordmark Lockup

Use the typographic lockup in navigation bars, mastheads, and colophons:

- **Primary Mark:** `XX.` — `Newsreader`, `24px` (`1.5rem`), weight `600`, tracking `-0.025em`, `#12141A` (transitions to `#2554FF` on hover).
- **Descriptor (optional on desktop `>= 640px`):** `BRAND NAME` — `JetBrains Mono`, `11px`, uppercase, tracking `0.16em`, `#7A7E8A`, aligned to baseline with `8px` (`0.5rem`) horizontal gap.

### 2.3 Clear Space, Minimum Sizes & Misuse

- **Minimum Clear Space:** Maintain at least `0.5×` the squircle height around all four edges of the mark.
- **Minimum Rendered Size:** `24×24px` for favicons and app icons; `32×32px` for UI headers.
- **Misuse Rules:**
  - Never apply gradients, drop shadows, or neon glows to the squircle or beacon dot.
  - Never change the beacon dot color away from `#2554FF`.
  - Never stretch, rotate, or set the monogram in a sans-serif or condensed typeface.

---

## 3. Color System

### 3.1 The 80 / 15 / 5 Proportion Rule

- **80% Surfaces:** Warm ivory tones (`#F6F3EC`, `#FDFBF7`, `#EDE8DE`, `#F3EFE6`) dominate every viewport to maximize reading comfort and editorial poise.
- **15% Inks & Hairlines:** Carbon/graphite typography (`#12141A`, `#4A4E59`, `#7A7E8A`) and architectural rules (`#D8D1C4`, `#BFB6A6`) define hierarchy and structure.
- **5% Signal Accents:** Cobalt (`#2554FF`), Vermilion (`#D94E28`), and Emerald (`#137A55`) act exclusively as high-precision visual indicators.

### 3.2 Surfaces & Borders

| Token | Value | Role |
|---|---|---|
| `--bg-paper` | `#F6F3EC` | Primary page canvas (warm alabaster ivory) |
| `--bg-surface` | `#FDFBF7` | Elevated cards, drawers, sticky header buttons, telemetry chips |
| `--bg-muted` | `#EDE8DE` | Recessed architectural bands, kinetic marquee, neutral pill tags |
| `--bg-inset` | `#F3EFE6` | Recessed visual stage canvas behind framed media |
| `--bg-glass` | `rgba(246, 243, 236, 0.86)` | Translucent sticky navbar (paired with `backdrop-filter: blur(12px)`) |
| `--border-hairline` | `#D8D1C4` | 1px section dividers, card borders, rail tracks, table rules |
| `--border-strong` | `#BFB6A6` | Secondary button borders, hover borders, masthead slash dividers |

### 3.3 Inks & WCAG Contrast Compliance

| Token | Hex | Contrast on `#F6F3EC` | Contrast on `#FDFBF7` | WCAG Rating | Role |
|---|---|---|---|---|---|
| `--ink-primary` | `#12141A` | `16.4:1` | `17.5:1` | AAA (All text) | Headlines, active text, solid primary button ground |
| `--ink-secondary` | `#4A4E59` | `7.3:1` | `7.8:1` | AAA (Normal text) | Body paragraphs, descriptions, default nav links |
| `--ink-muted` | `#7A7E8A` | `3.7:1` | `3.9:1` | Large / UI Meta | Indices, timestamps, colophon, secondary metadata (never long body prose) |
| `--ink-ghost` | `#C4BDB0` | `1.6:1` | `1.7:1` | Decorative only | Pre-reveal state of scroll-scrubbed editorial ink animations only |

### 3.4 Signal Accent Triad

| Token | Value | Contrast on `#F6F3EC` | Semantic Role |
|---|---|---|---|
| `--accent-cobalt` | `#2554FF` | `4.6:1` (AA) | Primary interactive signal: section eyebrows, active nav underline, active conduit stroke, primary CTA hover fill, brand beacon |
| `--accent-cobalt-deep` | `#1A3FD1` | `6.7:1` (AA+) | Pressed / deepened interactive cobalt state |
| `--accent-cobalt-soft` | `rgba(37, 84, 255, 0.10)` | Surface tint | Tinted role badges, active waypoint halo (`0 0 0 4px`) |
| `--accent-vermilion` | `#D94E28` | `3.8:1` (Large / UI) | Live/alert signal: traveling conduit bead, timeline beacon, problem callouts, trace markers, marquee sparks |
| `--accent-vermilion-soft` | `rgba(217, 78, 40, 0.11)` | Surface tint | Beacon pulse halo (`0 0 0 4px`) and subtle lower ambient wash |
| `--accent-emerald` | `#137A55` | `4.9:1` (AA) | Verification/success signal: verified verdicts, sandbox/system status glyphs, confirmation icons |
| `--accent-emerald-soft` | `rgba(19, 122, 85, 0.11)` | Surface tint | Soft verification badge fill |

---

## 4. Typography

### 4.1 The Type Triad

Every text element belongs to one of three distinct typographic voices — all selected for crisp Latin geometry and complete **Vietnamese** diacritic support:

| Role | Family | CSS Token | Utility Class | Weights & Styles | Usage |
|---|---|---|---|---|---|
| **Editorial Serif** | `Newsreader` | `--font-serif` | `.font-editorial` | `400`, `500`, `600` (normal + italic, optical size `6..72`) | Hero display, section headings, pull quotes, card titles, italic subtitles, monogram |
| **UI Sans** | `Plus Jakarta Sans` | `--font-sans` | `.font-ui` | `400`, `500`, `600`, `700` (normal + italic) | Body copy, navigation links, buttons, descriptions, drawer prose |
| **Technical Mono** | `JetBrains Mono` | `--font-mono` | `.font-tech` | `400`, `500`, `600` (normal + italic) | Eyebrows, indices (`01 — 06`), tags, telemetry labels, timestamps, code |

### 4.2 Google Fonts Loading Snippet

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
  rel="stylesheet"
/>
```

### 4.3 Fluid & Fixed Type Scale

| Level | Token | Size | Line Height | Tracking | Font Role |
|---|---|---|---|---|---|
| Hero Display | `--text-hero` | `clamp(3rem, 7.6vw, 6.75rem)` | `0.98` | `-0.032em` | Editorial Serif `500` |
| Closing CTA Display | `--text-display-cta` | `clamp(2.5rem, 6vw, 5.25rem)` | `1.02` | `-0.03em` | Editorial Serif `500` |
| Section Heading | `--text-section` | `clamp(2.1rem, 4.4vw, 3.85rem)` | `1.06` | `-0.025em` | Editorial Serif `500` |
| Subhead / Editorial Statement | `--text-subhead` | `clamp(1.35rem, 2.3vw, 2rem)` | `1.2`–`1.48` | `-0.015em` | Editorial Serif `400–500` |
| Body Large | `--text-body-lg` | `clamp(1.0625rem, 1.4vw, 1.25rem)` | `1.65` | `0` | UI Sans `400` |
| Body Base | `--text-body` | `1rem` (`16px`) | `1.65` | `0` | UI Sans `400` |
| UI Control / Nav | `--text-ui` | `0.875rem` (`14px`) | `1.5` | `0` | UI Sans `500` |
| Meta / Skill Row | `--text-meta` | `0.75rem` (`12px`) | `1.5` | `0` | UI Sans `500` / Mono `400` |
| Eyebrow / Index | `--text-eyebrow` | `0.6875rem` (`11px`) | `1.3` | `0.16em` | Mono `600`, uppercase |
| Micro Telemetry | `--text-micro` | `0.625rem` (`10px`) | `1.2` | `0.12em`–`0.14em` | Mono `500–600`, uppercase |

### 4.4 Pairing Conventions & Vietnamese Diacritic Guidelines

- **Italic Serif Emphasis:** Pair upright `Newsreader` display lines with a single italic phrase or cobalt `×` connector (`font-editorial italic`) to introduce editorial warmth without adding a fourth font.
- **Tabular Telemetry:** Apply `tabular-nums` (`font-variant-numeric: tabular-nums`) to live clocks, metrics, and coordinates in `JetBrains Mono` so digits never jitter.
- **Vietnamese Diacritic Checklist:**
  - Always load Google Fonts with standard UTF-8 `<meta charset="UTF-8" />` so the native `vietnamese` subset serves automatically.
  - Keep `.mask-line` clip containers padded (`padding-bottom: 0.08em; margin-bottom: -0.08em`) so descending hooks (`ệ`, `ợ`, `ự`) and stacked accents (`ế`, `ồ`, `ử`) are never clipped during slide-up reveals.
  - Maintain `line-height >= 1.06` on multi-line uppercase or accented Vietnamese headings to prevent diacritic collision between lines.

---

## 5. Layout, Grid & Architectural Framing

### 5.1 Container & Rail Geometry

- **Content Shell (`.editorial-shell`):** Max width `--container-max` (`1200px`), centered horizontally with asymmetric left padding reserving space for the vertical Signal Conduit rail:
  - Mobile (`< 768px`): `padding-left: calc(2.25rem + 0.75rem)`, `padding-right: 1.25rem`.
  - Tablet (`768px–1023px`): `padding-left: calc(2.25rem + 2rem)`, `padding-right: 2.5rem`.
  - Desktop (`>= 1024px`): `padding-left: calc(4.5rem + 2.5rem)`, `padding-right: 3.5rem`.
- **Sticky Header Container:** Max width `--container-nav` (`1320px`), height `64px` (`h-16`) on mobile and `80px` (`h-20`) on desktop.
- **Standalone Mode (without left rail):** Replace asymmetric left padding with balanced horizontal gutters (`1.25rem` mobile / `2.5rem` tablet / `3.5rem` desktop) while retaining `--container-max: 1200px`.

### 5.2 12-Column Editorial Grids & Vertical Rhythm

- **Section Rhythm:** Generous breathing room between bands — `6rem` (`96px`) mobile, `7rem` (`112px`) tablet, `9rem` (`144px`) desktop vertical padding.
- **Asymmetric Splits:** Prefer `7 / 5` (heading + intro, hero tagline + blueprint telemetry plate) or `5 / 7` (left sticky heading + right long-form editorial statement) and `4 / 8` (timeline meta column + impact card).
- **Editorial Masthead Bar:** Full-width top metadata bar anchored to a 1px `--border-hairline` bottom border (`pb-3.5`), separating left document index (`EDITION 2026 / 01 — 06`) from right live telemetry (`LOCATION · HH:MM UTC`) and italic availability/status note.
- **Numbered Section Headers:** Every major section opens with a 1px `--border-hairline` top rule, followed by a `11px` uppercase Cobalt mono eyebrow (`02 / SECTION LABEL`) and a `Newsreader` `--text-section` heading.

---

## 6. Surface Craft & Atmosphere

### 6.1 Architectural Paper Grain (`.paper-grain`)

A subtle fixed full-viewport dot matrix gives `#F6F3EC` tactile print materiality without raster noise overhead:
- `position: fixed; inset: 0; pointer-events: none; z-index: 1;`
- `opacity: 0.028;`
- `background-image: radial-gradient(rgba(18, 20, 26, 0.55) 0.5px, transparent 0.5px);`
- `background-size: 16px 16px;`

### 6.2 1px Hairline Architecture

Use `.hairline-t`, `.hairline-b`, and `.hairline-box` (`1px solid var(--border-hairline)`) to organize card headers, metric footers, drawer sections, and recessed bands. Hairlines replace heavy drop shadows as the primary structural separator.

### 6.3 Zero-JS GPU Ambient Wave Field

For landing pages and hero experiences, layer three wide (`200%` width) seamless SVG harmonic sine ribbons behind content (`z-index: 0`, `contain: strict`, animated strictly via `translate3d(-50%, 0, 0)`):

1. **Static Ambient Wash:** `radial-gradient(60% 50% at 76% 20%, rgba(37, 84, 255, 0.06), transparent 72%)` + `radial-gradient(50% 45% at 20% 78%, rgba(217, 78, 40, 0.04), transparent 70%)`.
2. **Upper Cobalt Silk Band (`30s` drift left):** Vertical linear wash `#2554FF` (`0.065 -> 0.015 -> 0` into `#F6F3EC`), paired with 3 `non-scaling-stroke` contour strands (`#2554FF` at `0.18` & `0.10`, `#12141A` at `0.065`).
3. **Mid Graphite Counter-Drift (`38s` drift right):** Vertical wash `#12141A` (`0.032 -> 0.008 -> 0`), paired with strands (`#12141A` at `0.09`, `#2554FF` at `0.11`).
4. **Lower Vermilion Swell (`22s` drift left):** Vertical wash `#D94E28` (`0.05 -> 0.012 -> 0`), paired with strands (`#D94E28` at `0.16` & `0.085`).

### 6.4 Paper Elevation & Radius Hierarchy

| Surface Tier | Radius Token | Value | Elevation Token |
|---|---|---|---|
| Telemetry Chips & Skill Rows | `--radius-chip` | `8px` (`0.5rem`) | `--shadow-chip` / `--shadow-row-hover` |
| Inset Media Frame | `--radius-inset` | `12px` (`0.75rem`) | `--shadow-inset-plate` + `inset 0 0 0 1px rgba(255,255,255,0.5)` |
| Pillar / Impact / Telemetry Cards | `--radius-card` | `16px` (`1rem`) | `--shadow-card` |
| Featured Stacking Plates | `--radius-plate` | `24px` (`1.5rem`) | `--shadow-card` |
| Slide-Over Case-Study Drawer | `0` (flush edge) | `0px` | `--shadow-drawer` + `1px solid --border-hairline` left border |
| Buttons, Badges, Switches, Waypoints | `--radius-pill` | `9999px` | Flat or `1px` border |

---

## 7. Core UI Patterns

### 7.1 Sticky Translucent Navigation & Segmented Pill Switcher

- Starts transparent at `scrollY <= 24px`; transitions smoothly (`300ms`) to `--bg-glass` + `backdrop-filter: blur(12px)` + `1px solid --border-hairline` bottom border.
- Navigation links pair a `10px` muted mono index (`02`) with a `14px` UI sans label and a `1.5px` Cobalt bottom underline scaling from `left`.
- Compact segmented switchers (e.g., locale or view toggle) sit inside a `36px` (`h-9`) pill container (`--bg-surface`, `1px solid --border-hairline`) with a sliding `--ink-primary` indicator capsule (`300ms ease-out`).

### 7.2 Buttons & Magnetic Tactility

- **Primary Pill CTA:** Full-pill (`--radius-pill`), solid `--ink-primary` (`#12141A`) fill, `--bg-surface` (`#FDFBF7`) `14px` medium text, padding `14px 24px`. Hover transitions smoothly to `--accent-cobalt` (`#2554FF`).
- **Secondary Pill CTA:** Full-pill, `--bg-surface` or `--bg-paper` ground, `1px solid --border-strong` (`#BFB6A6`), `--ink-primary` label, optional Cobalt icon. Hover sharpens border to `--ink-primary`.
- **Utility Pill Action:** Compact mono pill (`11px` uppercase, tracking `0.1em`, `px-3.5 py-2`, `1px solid --border-hairline`), hover shifts border and text to `--accent-cobalt`.
- **Magnetic Tactility (optional desktop enhancement):** Cursor offset pull at `strength = 0.22`, returning smoothly via `200ms ease-out`, disabled when `prefers-reduced-motion: reduce` is active.

### 7.3 Editorial Cards, Stacking Plates & Blueprint Matrix

- **Standard Editorial Card:** `--bg-surface` (`92%–100%` opacity), `1px solid --border-hairline`, `--radius-card` (`16px`), `--shadow-card`, `24px–28px` padding. Hover subtly tints border toward Cobalt (`50%–55%` opacity).
- **Featured Stacking Plate:** `--radius-plate` (`24px`), `24px–40px` padding, top header row with solid dark index pill (`01`) + Cobalt uppercase mono category + hairline bottom divider. On desktop (`>= 1024px`), plates can stack with sticky depth scaling (`1 -> 0.955`).
- **Blueprint Matrix Columns:** 4-column card grid containing recessed `--bg-paper` interactive rows (`--radius-chip`), each shifting `translateX(4px)` on hover with a crisp `--border-hairline` outline and `--shadow-row-hover`.

### 7.4 Recessed Media Stage & Telemetry Chips

- Outer wrapper: `--bg-paper`, `1px solid --border-hairline`, `--radius-card`, `14px–16px` padding, topped with a two-sided `10px` uppercase mono telemetry bar (Cobalt eyebrow left, Muted meta right).
- Inset visual plate: `--bg-inset` (`#F3EFE6`), `16:10` aspect ratio, `--radius-inset` (`12px`), `1px solid --border-hairline`, subtle bottom dark scrim (`rgba(18, 20, 26, 0.16) -> transparent`).
- **Telemetry Chips:** Solid high-contrast `--bg-surface` (`95%` opacity, no heavy backdrop blur for 60fps scroll), `1px solid --border-hairline`, `--radius-chip`, combining a `11px` semantic micro-glyph + `9.5px` uppercase mono code + `1px` vertical hairline divider + `10.5px` medium UI label.

### 7.5 Slide-Over Case Study Drawer

- Full-height right-aligned sheet (`max-width: 42rem / 672px`), `--bg-surface` ground, `1px solid --border-hairline` left border, `--shadow-drawer`, over an `--ink-primary` (`35%` opacity) lightly blurred backdrop.
- Sticky translucent header (`px-6/8 py-4`, `1px` hairline bottom border) with index badge, category eyebrow, and `36×36px` circular close button.
- Structured hairline-separated sections using semantic uppercase mono headings: Vermilion for Problem/Context, Cobalt for Architecture/Approach, Primary Ink for Highlights, Muted Ink for Stack & Links.

### 7.6 Iconography

- **UI Icons:** Crisp `1.5px` stroke icons (such as `lucide-react`), sized `14px`–`16px` (`h-3.5 w-3.5` / `h-4 w-4`) with rounded caps and joins to match 1px architectural hairlines.
- **Architectural Micro-Glyphs:** `11px`–`14px` custom geometric SVG marks (`strokeWidth: 1.3–1.65`) representing functional domains:
  - Code brackets (`Cobalt`) — Interface / Frontend
  - Terminal prompt (`Emerald`) — Systems / Execution
  - Four-point spark (`Vermilion`) — Research / Signal / AI
  - Diagonal north-east arrow (`Ink -> Cobalt`) — Direction / Leadership

---

## 8. Motion & Accessibility

### 8.1 Motion Cadence

Motion in Architectural Ivory feels mechanical, calm, and deliberate — inspired by architectural drafting instruments and turning print plates rather than bouncy cartoon physics.

| Token | Value | Purpose |
|---|---|---|
| `--duration-fast` | `200ms` | Hover lift, horizontal micro-shift, magnetic spring return |
| `--duration-base` | `300ms` | Color/border transitions, nav underline reveal, pill toggle slide |
| `--duration-media` | `500ms` | Editorial image scale (`1.0 -> 1.025`) |
| `--duration-reveal` | `850ms` | 1px hairline unfurls and clip-mask headline entrances |
| `--ease-out-ui` | `cubic-bezier(0.22, 1, 0.36, 1)` | Decisive architectural ease-out (`power3.out` equivalent) |
| `--ease-out-editorial` | `cubic-bezier(0.16, 1, 0.3, 1)` | Deep headline unmask deceleration (`power4.out` equivalent) |
| `--ease-pulse` | `cubic-bezier(0.4, 0, 0.6, 1)` | Breathing signal dots (`2.2s` infinite) |

### 8.2 Signature Motion Primitives

1. **Clip-Mask Unmask (`.mask-line`):** Display lines rise from `translateY(105%)` to `0%` inside overflow-hidden containers (`stagger: 0.08–0.1s`).
2. **Hairline Unfurl:** Horizontal rules draw `scaleX(0 -> 1)` from `left center`; vertical timeline spines scrub `scaleY(0 -> 1)` from `top center`.
3. **Scroll-Scrubbed Ink Fill:** Featured editorial statements transition word-by-word from `--ink-ghost` (`#C4BDB0`) to `--ink-primary` (`#12141A`) in sync with scroll progress.
4. **Signal Conduit Spine:** Fixed left-gutter SVG track (`1.5px` `--border-hairline`) overlaid with a live `2px` Cobalt progress stroke, a Vermilion traveling bead (`--ring-vermilion-halo`), and interactive waypoint nodes (`01..N`).

### 8.3 Non-Negotiable Accessibility Standards

- **Keyboard Focus:** Every interactive element inherits `:focus-visible { outline: 2px solid var(--accent-cobalt); outline-offset: 3px; }`. Never remove focus outlines without an equally visible replacement.
- **Selection State:** `::selection { background-color: var(--accent-cobalt); color: var(--bg-surface); }`.
- **Reduced Motion:** Wrap all continuous keyframes and ambient wave animations inside `@media (prefers-reduced-motion: reduce) { animation: none !important; }`, and bypass JS scroll-driven transforms when the user prefers reduced motion.
- **Dialog & Menu Semantics:** Drawers and mobile overlays must expose `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, backdrop click dismissal, and `Escape` key closure.

---

## 9. Voice, Tone & Editorial Copywriting

Architectural Ivory interfaces read like a well-edited technical monograph: calm, specific, and free of marketing hyperbole.

- **Direct & Concrete:** Lead with measurable outcomes, system boundaries, and real artifacts rather than vague superlatives.
- **Editorial Pairing:** Use short, evocative `Newsreader` headlines (3–7 words) paired with crisp, scannable `Plus Jakarta Sans` explanations (1–2 sentences) and structured `JetBrains Mono` metadata tags (`01 / ARCHITECTURE`).
- **Active Verbs & Parallel Lists:** Numbered impact items (`01`, `02`, `03`) start with strong verbs and keep comparable length for rapid scanning.
- **Bilingual Parity (when supporting EN + VI):** Write natural, idiomatic copy in each language rather than literal word-for-word translation, and ensure layouts tolerate ~15–20% text expansion in Vietnamese without breaking pill widths or card alignment.
