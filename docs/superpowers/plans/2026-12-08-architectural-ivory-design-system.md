# Architectural Ivory Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extract the live Editorial Light web interface into a standalone, brand-neutral, cross-stack Design System & Brand Identity kit under `design-system/` with automated parity and neutrality verification.

**Architecture:** Seven focused, framework-agnostic files live inside `design-system/` (`tokens/tokens.json`, `tokens/tokens.css`, `tokens/tailwind-theme.css`, `tokens/base.css`, `BRAND_GUIDELINES.md`, `DESIGN.md`, `README.md`) so the folder can be copied into any future project without tooling overhead. A dedicated Vitest suite (`src/__tests__/designSystem.test.ts`) validates W3C DTCG compliance, exact cross-format token parity against `src/styles/tokens.css`, relative doc links, and zero personal-brand leaks while leaving existing portfolio runtime code untouched.

**Tech Stack:** W3C DTCG JSON, CSS Custom Properties, Tailwind CSS v4 (`@theme`), Markdown, Vitest (TypeScript)

**Spec:** `docs/superpowers/specs/2026-12-08-architectural-ivory-design-system-design.md`

## Global Constraints

- System name is strictly **Architectural Ivory**; completely brand-neutral across all files inside `design-system/`.
- Forbidden personal/portfolio identifiers inside `design-system/` (case-insensitive): `dylan`, `kmin`, `itoj`, `vihallu`, `phobert`, `dylan.nguyen`, `nguyen` (unless strictly unrelated, avoid completely; use neutral placeholders `XX.` and `BRAND NAME`).
- All documentation, comments, token descriptions, and recipes are written in **English**.
- **Editorial Light only** — faithful to the existing UI; do not invent dark mode tokens.
- Existing runtime portfolio source files under `src/` (everything outside `src/__tests__/designSystem.test.ts`) must remain untouched.
- Commit messages must follow the repository rule: single-line English message, no body, no `Co-authored-by`.

## Review Focus

1. **Cross-format token drift:** A hex color, font family, fluid clamp expression, container size, or shadow in `tokens.json`, `tokens.css`, or `tailwind-theme.css` diverging from `src/styles/tokens.css` — pinned by exact value parity assertions in Task 1.
2. **Invalid W3C DTCG token schema:** Malformed JSON or leaf tokens missing `$value` / `$type`, breaking Figma Tokens Studio or Style Dictionary import — pinned by recursive DTCG schema validation in Task 1.
3. **Personal identity leakage:** Personal names, initials tied to an individual, organization names, or portfolio project names slipping into docs or tokens — pinned by a recursive case-insensitive neutrality scan across `design-system/` in Tasks 1, 2, and 3.
4. **Missing reduced-motion or CSS variable references in `base.css`:** Continuous animations running without `@media (prefers-reduced-motion: reduce)` guards or `base.css` referencing undefined custom properties — pinned by `base.css` structural assertions in Task 1.
5. **Broken relative links or omitted spec sections in documentation:** `README.md`, `BRAND_GUIDELINES.md`, or `DESIGN.md` missing required sections/recipes or referencing non-existent token file paths — pinned by section-coverage and link-existence tests in Tasks 2 and 3.

---

### Task 1: Canonical Multi-Format Design Tokens & Editorial Base CSS

**Files:**
- Create: `design-system/tokens/tokens.json`
- Create: `design-system/tokens/tokens.css`
- Create: `design-system/tokens/tailwind-theme.css`
- Create: `design-system/tokens/base.css`
- Test: `src/__tests__/designSystem.test.ts`

**Interfaces:**
- Consumes: `src/styles/tokens.css` and `src/styles/global.css` (read-only reference for live palette, typography, geometry, shadows, and animation primitives).
- Produces:
  - `design-system/tokens/tokens.json` — W3C DTCG JSON with top-level groups: `color` (`surface`, `border`, `ink`, `accent`), `typography` (`fontFamily`, `scale`), `layout`, `radius`, `shadow`, `motion` (`duration`, `easing`, `ambient`).
  - `design-system/tokens/tokens.css` — `:root` CSS Custom Properties for every token in Spec Section 3 plus header comment with Google Fonts `<link>` URL (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`).
  - `design-system/tokens/tailwind-theme.css` — Tailwind CSS v4 `@theme` mapping `--color-*`, `--font-*`, `--radius-*`, `--shadow-*` to exact Architectural Ivory values.
  - `design-system/tokens/base.css` — `@import "./tokens.css";`, base `html`/`body`/`::selection`/`:focus-visible`, `.font-editorial`/`.font-ui`/`.font-tech`, `.mask-line`, `.editorial-shell`, `.paper-grain`, `.hairline-t`/`.hairline-b`/`.hairline-box`, keyframes (`pulse-dot`, `dash-flow`, `float-gentle`, `wave-drift-left`, `wave-drift-right`), and `@media (prefers-reduced-motion: reduce)` disablement.

- [ ] **Step 1: Write the failing token parity, W3C DTCG, `base.css`, and neutrality tests**

Create `src/__tests__/designSystem.test.ts` using `node:fs` and `node:path` to assert:
1. All 4 files in `design-system/tokens/` exist.
2. `tokens.json` parses as valid JSON, contains top-level groups `color`, `typography`, `layout`, `radius`, `shadow`, `motion`, and a recursive walk verifies every leaf object defines string `$type` and non-empty `$value`.
3. Every `--*` custom property declared in `src/styles/tokens.css` exists in `design-system/tokens/tokens.css` with the exact same trimmed value, plus the additional spec tokens (`--bg-inset: #F3EFE6`, `--text-display-cta`, `--text-body`, `--text-ui`, `--text-meta`, `--text-eyebrow`, `--text-micro`, `--container-nav: 1320px`, `--radius-chip`..`--radius-pill`, `--shadow-inset-plate`, `--shadow-chip`, `--shadow-row-hover`, `--ring-cobalt-halo`, `--ring-vermilion-halo`, `--duration-fast`, `--duration-base`, `--duration-media`, `--duration-reveal`, `--ease-out-ui`, `--ease-out-editorial`, `--ease-pulse`).
4. `tokens.json` leaf values for all core hex colors (`#F6F3EC`, `#FDFBF7`, `#EDE8DE`, `#F3EFE6`, `#D8D1C4`, `#BFB6A6`, `#12141A`, `#4A4E59`, `#7A7E8A`, `#C4BDB0`, `#2554FF`, `#1A3FD1`, `#D94E28`, `#137A55`), font families (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`), and container/rail geometry (`1200px`, `1320px`, `4.5rem`, `2.25rem`) match `tokens.css`.
5. `tailwind-theme.css` declares `@theme {`, maps `--color-paper: #F6F3EC`, `--color-surface: #FDFBF7`, `--color-muted: #EDE8DE`, `--color-inset: #F3EFE6`, `--color-hairline: #D8D1C4`, `--color-border-strong: #BFB6A6`, `--color-ink-primary: #12141A`, `--color-ink-secondary: #4A4E59`, `--color-ink-muted: #7A7E8A`, `--color-ink-ghost: #C4BDB0`, `--color-accent-cobalt: #2554FF`, `--color-accent-cobalt-deep: #1A3FD1`, `--color-accent-vermilion: #D94E28`, `--color-accent-emerald: #137A55`, `--font-editorial`, `--font-ui`, `--font-tech`, `--radius-chip`..`--radius-pill`, and `--shadow-card` / `--shadow-drawer`.
6. `base.css` imports `./tokens.css`, defines `::selection`, `:focus-visible`, `.font-editorial`, `.font-ui`, `.font-tech`, `.mask-line`, `.editorial-shell`, `.paper-grain`, `.hairline-t`, `.hairline-b`, `.hairline-box`, `@keyframes wave-drift-left`, `@keyframes wave-drift-right`, `@keyframes pulse-dot`, `@media (prefers-reduced-motion: reduce)`, and every `var(--...)` referenced in `base.css` is defined in `tokens.css`.
7. Case-insensitive neutrality check over all files in `design-system/tokens/` asserts zero matches for `/\b(dylan|kmin|itoj|vihallu|phobert|nguyen)\b/i`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run src/__tests__/designSystem.test.ts`
Expected: FAIL because `design-system/tokens/*` files do not exist yet.

- [ ] **Step 3: Create `design-system/tokens/tokens.json`, `tokens.css`, `tailwind-theme.css`, and `base.css`**

Implement all 4 token files with exact values from Spec Section 3:
- `tokens.json`: valid W3C DTCG schema (`$schema` optional or omitted cleanly; every leaf has `$value`, `$type`, `$description`) covering all surfaces, borders, inks, accents, typography families & fluid/fixed scales, layout geometry, radii, shadows/rings, and motion durations/easings/ambient loops.
- `tokens.css`: Google Fonts import reference comment + `:root` declarations matching `src/styles/tokens.css` 1:1 plus the extended semantic tokens from Spec Section 3.
- `tailwind-theme.css`: Tailwind CSS v4 `@theme` block with exact synchronized values so consumers can use utilities like `bg-paper`, `bg-surface`, `text-ink-primary`, `border-hairline`, `text-accent-cobalt`, `font-editorial`, `rounded-plate`, `shadow-card`.
- `base.css`: Framework-agnostic editorial base stylesheet (`@import "./tokens.css";`, selection, focus-visible, typography helpers, clip-mask containers, editorial rail shell, paper grain, hairlines, signal & GPU-composited wave animations, reduced-motion guard). Note: omit Lenis-specific rules unless labeled optional, keeping `base.css` pure and dependency-free.

- [ ] **Step 4: Run tests to verify Task 1 passes**

Run: `npx vitest run src/__tests__/designSystem.test.ts`
Expected: PASS (all token, DTCG, parity, `base.css`, and neutrality assertions green).

- [ ] **Step 5: Commit Task 1**

```powershell
git add design-system/tokens src/__tests__/designSystem.test.ts
git commit -m "feat: add Architectural Ivory multi-format design tokens and base CSS"
```

---

### Task 2: Brand Identity Manual (`design-system/BRAND_GUIDELINES.md`)

**Files:**
- Create: `design-system/BRAND_GUIDELINES.md`
- Modify: `src/__tests__/designSystem.test.ts`

**Interfaces:**
- Consumes: Canonical token names and values from Task 1 (`design-system/tokens/tokens.css` and `tokens.json`).
- Produces: Complete English Brand Identity Manual (`design-system/BRAND_GUIDELINES.md`) covering all 9 sections defined in Spec Section 4.1.

- [ ] **Step 1: Add failing `BRAND_GUIDELINES.md` coverage & neutrality assertions to `src/__tests__/designSystem.test.ts`**

Add tests asserting:
1. `design-system/BRAND_GUIDELINES.md` exists and contains headings for all 9 required sections:
   - Brand Essence / Design Principles
   - Identity & Mark Anatomy (including neutral monogram spec `64`, `rx="14"` or `rx=14`, `#12141A`, `#F6F3EC`, `#2554FF`, `XX.`)
   - Color System (including `80` / `15` / `5` proportion rule and WCAG contrast ratios)
   - Typography (including `Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`, `tabular-nums`, and Vietnamese diacritic guidance)
   - Layout, Grid & Architectural Framing
   - Surface Craft & Atmosphere (`paper-grain`, hairline, wave field)
   - Core UI Patterns (navbar, pill buttons, cards, telemetry chips, slide-over drawer, `1.5px` stroke iconography)
   - Motion & Accessibility (`prefers-reduced-motion`, `:focus-visible`)
   - Voice, Tone & Editorial Copywriting
2. All canonical hex colors (`#F6F3EC`, `#FDFBF7`, `#EDE8DE`, `#F3EFE6`, `#D8D1C4`, `#BFB6A6`, `#12141A`, `#4A4E59`, `#7A7E8A`, `#C4BDB0`, `#2554FF`, `#1A3FD1`, `#D94E28`, `#137A55`) appear in `BRAND_GUIDELINES.md`.
3. Recursive neutrality check across `design-system/` confirms zero personal identifiers (`dylan`, `kmin`, `itoj`, `vihallu`, `phobert`, `nguyen`).

- [ ] **Step 2: Run tests to verify new assertions fail**

Run: `npx vitest run src/__tests__/designSystem.test.ts`
Expected: FAIL because `design-system/BRAND_GUIDELINES.md` does not exist yet.

- [ ] **Step 3: Write `design-system/BRAND_GUIDELINES.md`**

Author the complete, publication-grade English Brand Identity Manual for **Architectural Ivory**, faithfully documenting every detail from Spec Sections 3 and 4.1:
- Brand philosophy & 4 core principles
- Neutral monogram squircle construction (`64×64`, `rx=14`, `#12141A` ground, `#F6F3EC` 2-letter `Newsreader` Semibold monogram, `#2554FF` beacon dot `cx=50 cy=46 r=4`), inline SVG template snippet using `XX`, wordmark lockup (`XX.` + tracked uppercase mono descriptor), clear-space & misuse rules
- Complete surface/border/ink/accent tables, 80/15/5 composition rule, WCAG contrast matrix
- Typography triad, Google Fonts HTML `<link>`, fluid + fixed type scale table, italic serif pairing convention, Vietnamese diacritic checklist
- Layout shell, 12-column editorial grids, masthead bar anatomy, numbered section headers (`01 / EYEBROW`), vertical rhythm
- Surface craft: paper-grain (`16px` radial dot matrix, `0.028` opacity), 1px hairline system, zero-JS GPU wave field formula (exact gradients & opacities for cobalt/ink/vermilion bands)
- Core UI pattern specs (sticky glass navbar + sliding pill switcher, primary/secondary/utility buttons + magnetic tactility `0.22`, editorial & stacking cards, recessed media stage + telemetry chips, slide-over drawer, blueprint matrix rows, 1.5px stroke + geometric micro-glyph iconography)
- Motion choreography & accessibility baseline
- Voice, tone & bilingual copywriting cadence

- [ ] **Step 4: Run tests to verify Task 2 passes**

Run: `npx vitest run src/__tests__/designSystem.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit Task 2**

```powershell
git add design-system/BRAND_GUIDELINES.md src/__tests__/designSystem.test.ts
git commit -m "docs: add Architectural Ivory brand guidelines manual"
```

---

### Task 3: AI-Agent Design Contract (`DESIGN.md`), Multi-Stack Quickstart (`README.md`) & Final Verification

**Files:**
- Create: `design-system/DESIGN.md`
- Create: `design-system/README.md`
- Modify: `src/__tests__/designSystem.test.ts`

**Interfaces:**
- Consumes: All files from Tasks 1 & 2 (`design-system/tokens/*` and `design-system/BRAND_GUIDELINES.md`).
- Produces:
  - `design-system/DESIGN.md` — High-density AI-agent contract (Spec Section 4.2).
  - `design-system/README.md` — Multi-stack quickstart & customization entry point (Spec Section 4.3).

- [ ] **Step 1: Add failing `DESIGN.md`, `README.md`, file-completeness, and relative-link assertions to `src/__tests__/designSystem.test.ts`**

Add tests asserting:
1. All 7 files specified in Spec Section 2 exist and are non-empty.
2. `design-system/DESIGN.md` contains all 6 required sections (System Identity, Quick Token Reference, Hard Visual Rules Do/Never Do, Layout & Page Skeletons, Copy-Paste Component Recipes covering all 9 recipes from Spec 4.2, and a 10-point Pre-Ship Verification Checklist).
3. `design-system/README.md` documents all 5 integration paths (Plain HTML/CSS, Tailwind CSS v4, React/Next.js/Vue/Astro, Figma/Style Dictionary, AI Coding Agents) and brand customization guidance.
4. Every local markdown link `[...](path)` inside `design-system/README.md`, `design-system/DESIGN.md`, and `design-system/BRAND_GUIDELINES.md` (excluding `http://`, `https://`, `#`, `mailto:`) resolves to an existing file on disk.
5. Full recursive scan of every file under `design-system/` contains zero personal identifiers (`dylan`, `kmin`, `itoj`, `vihallu`, `phobert`, `nguyen`).

- [ ] **Step 2: Run tests to verify new assertions fail**

Run: `npx vitest run src/__tests__/designSystem.test.ts`
Expected: FAIL because `design-system/DESIGN.md` and `design-system/README.md` do not exist yet.

- [ ] **Step 3: Write `design-system/DESIGN.md` and `design-system/README.md`**

- `design-system/DESIGN.md`: High-signal, concise AI contract with:
  1. 1-paragraph System Identity
  2. Quick Token Reference table (hex + CSS var + role)
  3. Hard Visual Rules (explicit **Do** and **Never Do** anti-slop guardrails)
  4. Layout & Page Skeletons (masthead, `.editorial-shell`, 12-col split, hairline section header, recessed marquee band, architectural footer colophon)
  5. Copy-Paste Component Recipes (HTML + Tailwind/CSS classes for all 9 patterns: Primary Pill Button, Secondary Pill Button, Segmented Pill Toggle, Section Eyebrow + Display Heading, Editorial Pillar Card, Stacking Feature Plate, Recessed Media Stage with Telemetry Chips, Slide-Over Drawer, Blueprint Skill Row)
  6. 10-point Pre-Ship Verification Checklist
- `design-system/README.md`:
  - Kit overview & clickable relative links to `BRAND_GUIDELINES.md`, `DESIGN.md`, and `tokens/*`
  - 5-minute integration recipes (Plain HTML/CSS, Tailwind CSS v4, React/Next.js/Vue/Astro, Figma Tokens Studio / Style Dictionary, AI Coding Agents)
  - Brand Mark & Domain Customization guide (replacing `XX.` and content while preserving palette/type/hairline integrity)

- [ ] **Step 4: Run full test suite and production build to verify everything passes with zero regressions**

Run: `npm test`
Expected: All existing portfolio tests AND `src/__tests__/designSystem.test.ts` PASS.

Run: `npm run build`
Expected: `tsc --noEmit && vite build` exits with code 0.

Run: `git status --short`
Expected: Only `design-system/*`, `src/__tests__/designSystem.test.ts` (and committed plan/spec docs) modified; zero changes to portfolio runtime code.

- [ ] **Step 5: Commit Task 3**

```powershell
git add design-system/DESIGN.md design-system/README.md src/__tests__/designSystem.test.ts
git commit -m "docs: add AI design contract and multi-stack quickstart README"
```
