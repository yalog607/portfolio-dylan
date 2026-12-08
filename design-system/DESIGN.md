# DESIGN.md — Architectural Ivory AI Design Contract

> **For AI Coding Agents:** Treat this file as the binding visual specification when generating or modifying any UI in this project. Pair it with [tokens/tokens.css](tokens/tokens.css), [tokens/tailwind-theme.css](tokens/tailwind-theme.css), and [tokens/base.css](tokens/base.css). For full brand rationale, see [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md).

---

## 1. System Identity

**Architectural Ivory** is an **Editorial Light** visual system built on warm alabaster paper (`#F6F3EC`), elevated ivory plates (`#FDFBF7`), crisp 1px hairlines (`#D8D1C4`), carbon ink (`#12141A`), a three-font typographic triad (`Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`), and a tightly rationed signal accent triad (`Cobalt #2554FF`, `Vermilion #D94E28`, `Emerald #137A55`). It communicates technical authority and editorial calm through typography, spacing, and hairline geometry — never through dark neon gradients, heavy drop shadows, or decorative clutter.

---

## 2. Quick Token Reference

| Category | CSS Variable | Value | Role |
|---|---|---|---|
| Surface | `--bg-paper` | `#F6F3EC` | Primary page canvas (80% of viewport) |
| Surface | `--bg-surface` | `#FDFBF7` | Elevated cards, drawers, sticky buttons, chips |
| Surface | `--bg-muted` | `#EDE8DE` | Recessed architectural bands, marquees, neutral pills |
| Surface | `--bg-inset` | `#F3EFE6` | Recessed visual stage frame behind media |
| Surface | `--bg-glass` | `rgba(246, 243, 236, 0.86)` | Sticky header background (`backdrop-filter: blur(12px)`) |
| Border | `--border-hairline` | `#D8D1C4` | 1px editorial rules, section dividers, card borders |
| Border | `--border-strong` | `#BFB6A6` | Secondary button borders, hover emphasis, slashes |
| Ink | `--ink-primary` | `#12141A` | Headlines, active text, solid primary CTA fill (`>16:1`) |
| Ink | `--ink-secondary` | `#4A4E59` | Body copy, descriptions, default links (`>7:1`) |
| Ink | `--ink-muted` | `#7A7E8A` | Indices, dates, metadata, colophon (never body prose) |
| Ink | `--ink-ghost` | `#C4BDB0` | Pre-reveal state of scroll-scrubbed ink text only |
| Accent | `--accent-cobalt` | `#2554FF` | Eyebrows, active links/conduit, primary CTA hover, brand dot |
| Accent | `--accent-cobalt-deep` | `#1A3FD1` | Pressed/deep interactive cobalt state |
| Accent | `--accent-cobalt-soft` | `rgba(37, 84, 255, 0.10)` | Soft highlight pills, active waypoint halo |
| Accent | `--accent-vermilion` | `#D94E28` | Live beacons, traveling conduit bead, alerts/problem labels |
| Accent | `--accent-vermilion-soft` | `rgba(217, 78, 40, 0.11)` | Live beacon halo ring (`0 0 0 4px`) |
| Accent | `--accent-emerald` | `#137A55` | Verified verdicts, sandbox/execution confirmation |
| Accent | `--accent-emerald-soft` | `rgba(19, 122, 85, 0.11)` | Soft verification tint |
| Font | `--font-serif` | `'Newsreader', Georgia, serif` | Display headlines, section titles, pull quotes, italic accents |
| Font | `--font-sans` | `'Plus Jakarta Sans', sans-serif` | Body paragraphs, UI controls, navigation, buttons |
| Font | `--font-mono` | `'JetBrains Mono', monospace` | Eyebrows (`11px`, uppercase, `0.16em`), indices, tags, telemetry |
| Radius | `--radius-chip` / `inset` / `card` / `plate` / `pill` | `8px` / `12px` / `16px` / `24px` / `9999px` | Strict hierarchy from micro-chips to full-pill CTAs |
| Shadow | `--shadow-card` | `0 1px 2px rgba(18,20,26,0.04), 0 18px 40px -24px rgba(18,20,26,0.14)` | Subtle warm-paper card lift |
| Motion | `--ease-out-ui` / `--ease-out-editorial` | `cubic-bezier(0.22,1,0.36,1)` / `cubic-bezier(0.16,1,0.3,1)` | `200ms` fast · `300ms` base · `500ms` media · `850ms` reveal |

---

## 3. Hard Visual Rules (Do / Never Do)

### Do
- Keep **80% Ivory surfaces / 15% Carbon inks & hairlines / <= 5% Signal accents** across every screen.
- Pair `Newsreader` display headlines (tight tracking `-0.025em` to `-0.032em`, tight line-height `0.98`–`1.06`) with `Plus Jakarta Sans` body prose (`line-height: 1.65`) and `JetBrains Mono` uppercase eyebrows (`11px`, `tracking-[0.16em]`).
- Use `1px solid var(--border-hairline)` rules to frame mastheads, section starts, card headers, and footers.
- Use `tabular-nums` on live clocks, timestamps, coordinates, and KPI counters.
- Preserve full Vietnamese diacritic legibility (`line-height >= 1.06` on multi-line headings; keep `.mask-line` bottom padding `0.08em`).
- Enforce `:focus-visible` (`2px solid var(--accent-cobalt)`, `3px` offset) and `@media (prefers-reduced-motion: reduce)` on every animated surface.
- Use crisp `1.5px` stroke icons (`14px–16px`) matching hairline weight.

### Never Do
- **Never** invent a dark mode, pure `#000000` background, or pure `#FFFFFF` sterile canvas unless explicitly overridden by the user.
- **Never** use purple/cyan neon gradients, glowing blobs, glassmorphic rainbow cards, or gradient text fills.
- **Never** stack heavy diffuse drop shadows (`blur > 48px` or opacity `> 0.24`); rely on 1px hairlines and subtle paper elevation.
- **Never** introduce unapproved accent colors outside Cobalt (`#2554FF`), Vermilion (`#D94E28`), and Emerald (`#137A55`).
- **Never** set hero or section display headlines in plain sans-serif alone — display authority belongs to `Newsreader`.
- **Never** set long reading paragraphs in `--ink-muted` (`#7A7E8A`) or `--ink-ghost` (`#C4BDB0`).
- **Never** overuse signal accents (> 5% viewport area) or place emojis inside UI badges, eyebrows, or buttons.
- **Never** ship continuous animations (waves, pulses, marquee, magnetic pull) without a `prefers-reduced-motion` disablement path.

---

## 4. Layout & Page Skeletons

- **Root Canvas:** `bg-[var(--bg-paper)] text-[var(--ink-primary)]` with optional fixed `<div class="paper-grain" aria-hidden="true"></div>` and zero-JS GPU wave ribbons (`z-0`, content at `z-10`).
- **Editorial Shell (`.editorial-shell`):** `max-width: 1200px`, asymmetric left gutter when paired with a fixed left `SignalConduit` rail (`rail-offset-mobile: 2.25rem`, `rail-offset-desktop: 4.5rem`), or balanced horizontal gutters (`1.25rem` / `2.5rem` / `3.5rem`) when used standalone.
- **Editorial Masthead Bar:** Full-width top strip above Hero display with `border-b border-[var(--border-hairline)] pb-3.5`, left `JetBrains Mono` edition index (`EDITION 2026 / 01 — 06`), right live telemetry + italic status phrase.
- **Section Cadence:** `py-24 sm:py-28 lg:py-36`, opened by a 1px `--border-hairline` rule and a 12-column asymmetric split (`lg:col-span-7` heading + `lg:col-span-5` intro, or `lg:col-span-5` heading + `lg:col-span-7` statement).
- **Recessed Marquee Band:** Full-bleed `border-y border-[var(--border-hairline)] bg-[var(--bg-muted)]/75 py-7 sm:py-9`, alternating a `Newsreader` row (Cobalt dot separators) and an uppercase `JetBrains Mono` row (Vermilion `✦` separators).
- **Architectural Footer & Colophon:** `border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/96 pt-24 pb-12`, large `--text-display-cta` serif closing headline, primary/secondary action bar, and hairline-separated colophon row (`11px` muted mono + utility `Back to Top` pill).

---

## 5. Copy-Paste Component Recipes

### 5.1 Primary Pill Button
```html
<button
  type="button"
  class="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-surface)] shadow-sm transition-colors duration-200 hover:bg-[var(--accent-cobalt)]"
>
  <span>Primary Action</span>
  <!-- 16px 1.5px-stroke arrow icon -->
</button>
```

### 5.2 Secondary Pill Button
```html
<button
  type="button"
  class="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--ink-primary)]"
>
  <span>Secondary Action</span>
</button>
```

### 5.3 Segmented Pill Toggle
```html
<button
  type="button"
  data-active="a"
  class="font-tech relative inline-flex h-9 cursor-pointer items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors hover:border-[var(--border-strong)]"
>
  <span
    aria-hidden="true"
    class="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[var(--ink-primary)] transition-transform duration-300 ease-out"
  ></span>
  <span class="relative z-10 w-8 text-center text-[var(--bg-surface)]">EN</span>
  <span class="relative z-10 w-8 text-center text-[var(--ink-secondary)]">VI</span>
</button>
```

### 5.4 Section Eyebrow + Display Heading
```html
<div class="mb-10 h-px w-full bg-[var(--border-hairline)]"></div>
<div class="grid gap-8 lg:grid-cols-12 lg:items-end">
  <div class="lg:col-span-7">
    <span class="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
      02 / SECTION INDEX
    </span>
    <h2
      class="font-editorial mt-4 font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
      style="font-size: var(--text-section); line-height: 1.06"
    >
      <span class="mask-line"><span>Editorial Section Headline</span></span>
    </h2>
  </div>
  <p class="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-5">
    Concise one-to-two sentence framing paragraph in graphite sans-serif.
  </p>
</div>
```

### 5.5 Editorial Pillar Card
```html
<article class="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent-cobalt)]/50 lg:p-7">
  <div>
    <span class="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)]">
      01
    </span>
    <h3 class="font-editorial mt-5 text-2xl font-medium text-[var(--ink-primary)]">
      Card Heading
    </h3>
    <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
      Focused architectural description grounded in concrete behavior.
    </p>
  </div>
  <div class="font-tech mt-6 border-t border-[var(--border-hairline)] pt-3.5 text-[11px] tracking-[0.06em] text-[var(--ink-muted)]">
    KEY METRIC OR FOOTER SPEC
  </div>
</article>
```

### 5.6 Stacking Feature Plate
```html
<article class="group relative rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition-colors duration-300 hover:border-[var(--accent-cobalt)]/55 sm:p-8 lg:sticky lg:p-10">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
    <div class="flex items-center gap-3">
      <span class="font-tech inline-flex h-7 items-center rounded-full bg-[var(--ink-primary)] px-3 text-[11px] font-semibold text-[var(--bg-surface)]">
        01
      </span>
      <span class="font-tech text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-cobalt)] uppercase">
        CATEGORY LABEL
      </span>
    </div>
    <span class="font-tech text-xs text-[var(--ink-muted)]">2026</span>
  </div>
  <!-- Two-column plate content -->
</article>
```

### 5.7 Recessed Media Stage with Telemetry Chips
```html
<div class="group/visual relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-3.5 sm:p-4">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
    <span class="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
      SYSTEM · STAGE EYEBROW
    </span>
    <span class="font-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
      SPEC META
    </span>
  </div>
  <div class="relative overflow-hidden rounded-xl border border-[var(--border-hairline)]/90 bg-[var(--bg-inset)] shadow-[var(--shadow-inset-plate)] ring-1 ring-inset ring-white/50">
    <div class="relative aspect-[16/10] w-full overflow-hidden">
      <img src="media.jpg" alt="Visual description" class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/visual:scale-[1.025]" />
      <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12141A]/16 via-[#12141A]/4 to-transparent"></div>
      <div class="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex flex-wrap gap-1.5 sm:right-3 sm:bottom-3 sm:left-3 sm:gap-2">
        <div class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)]/85 bg-[var(--bg-surface)]/95 px-2.5 py-1 shadow-[var(--shadow-chip)]">
          <span class="font-tech text-[9.5px] font-semibold tracking-[0.06em] text-[var(--accent-cobalt)]">STAGE 01</span>
          <span aria-hidden="true" class="h-2.5 w-px bg-[var(--border-hairline)]"></span>
          <span class="text-[10.5px] font-medium text-[var(--ink-primary)]">Signal Label</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 5.8 Slide-Over Drawer
```html
<div class="fixed inset-0 z-50 flex justify-end">
  <div aria-hidden="true" class="fixed inset-0 bg-[var(--ink-primary)]/35 backdrop-blur-xs"></div>
  <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="drawer-title"
    class="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-drawer)]"
  >
    <div class="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-sm sm:px-8">
      <div class="flex items-center gap-2.5">
        <span class="font-tech rounded-full bg-[var(--ink-primary)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--bg-surface)]">01</span>
        <span class="font-tech text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-cobalt)] uppercase">DETAIL VIEW</span>
      </div>
      <button type="button" aria-label="Close drawer" class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]">
        <!-- 16px X icon -->
      </button>
    </div>
    <div class="space-y-8 px-6 py-7 sm:px-8 sm:py-9">
      <h2 id="drawer-title" class="font-editorial text-3xl leading-[1.12] font-medium text-[var(--ink-primary)]">Drawer Title</h2>
    </div>
  </div>
</div>
```

### 5.9 Blueprint Skill Row
```html
<li class="group/skill flex items-center gap-2.5 rounded-lg border border-transparent bg-[var(--bg-paper)]/85 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-[transform,border-color,background-color,box-shadow] duration-200 hover:translate-x-1 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-surface)] hover:shadow-[var(--shadow-row-hover)]">
  <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]"></span>
  <span>Capability Item</span>
</li>
```

---

## 6. Pre-Ship Verification Checklist

Run through all 10 checks before marking any Architectural Ivory UI implementation complete:

- [ ] Page canvas uses `--bg-paper` (`#F6F3EC`) and elevated cards/drawers use `--bg-surface` (`#FDFBF7`) with `1px solid var(--border-hairline)` (`#D8D1C4`).
- [ ] Signal accents (`#2554FF`, `#D94E28`, `#137A55`) occupy `<= 5%` of the viewport and carry clear semantic intent.
- [ ] Typography loads all three families (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`) with optical sizing and full Vietnamese diacritic support.
- [ ] Every display headline uses `Newsreader` (`--font-serif`) and every eyebrow/index uses uppercase `JetBrains Mono` (`11px`, `tracking-[0.16em]`).
- [ ] Body copy uses `--ink-secondary` (`#4A4E59`) or `--ink-primary` (`#12141A`) for WCAG AAA contrast — never `--ink-muted` or `--ink-ghost`.
- [ ] Border radii follow the strict tier hierarchy (`8px` chip → `12px` inset → `16px` card → `24px` plate → `9999px` pill).
- [ ] Shadows remain subtle warm-paper elevations (`--shadow-card`, `--shadow-drawer`); no heavy diffuse glows or dark neon gradients exist.
- [ ] `:focus-visible` (`2px solid var(--accent-cobalt)`, `3px` offset) and `::selection` styles work across all interactive elements.
- [ ] `@media (prefers-reduced-motion: reduce)` cleanly disables continuous keyframes, wave drift, and scroll-scrubbed motion.
- [ ] Layout has zero horizontal overflow across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports.
