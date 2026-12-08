# Architectural Ivory — Portable Design System & Brand Kit

A lightweight, brand-neutral, cross-stack **Design System**, **Brand Identity Manual**, and **AI-Agent Design Contract** built on an **Editorial Light / Architectural Ivory** visual language.

Copy this `design-system/` folder directly into any future web, product, or brand project — zero build tools or UI framework dependencies required.

---

## What Is Inside

```text
design-system/
├── README.md                 # Multi-stack quickstart & customization guide (this file)
├── BRAND_GUIDELINES.md       # Complete Brand Identity & Visual System Manual
├── DESIGN.md                 # High-density AI-Agent Design Contract & component recipes
└── tokens/
    ├── tokens.json           # W3C DTCG design tokens (Figma Tokens Studio / Style Dictionary)
    ├── tokens.css            # Framework-agnostic CSS Custom Properties
    ├── tailwind-theme.css    # Drop-in Tailwind CSS v4 `@theme` mapping
    └── base.css              # Editorial base defaults, hairlines, paper grain & motion guards
```

- **Brand & Visual Reference:** [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md)
- **AI Coding Agent Contract:** [DESIGN.md](DESIGN.md)
- **Raw Tokens:** [tokens/tokens.json](tokens/tokens.json) · [tokens/tokens.css](tokens/tokens.css) · [tokens/tailwind-theme.css](tokens/tailwind-theme.css) · [tokens/base.css](tokens/base.css)

---

## 5-Minute Integration Guides

### 1. Plain HTML / CSS

Load the typography triad in `<head>` and link `base.css` (which imports `tokens.css` automatically):

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#F6F3EC" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="./design-system/tokens/base.css" />
  </head>
  <body>
    <div class="paper-grain" aria-hidden="true"></div>
    <main class="editorial-shell">
      <h1 class="font-editorial" style="font-size: var(--text-hero); line-height: 0.98;">
        Architectural Ivory
      </h1>
    </main>
  </body>
</html>
```

### 2. Tailwind CSS v4

Import `tokens.css`, `base.css`, and `tailwind-theme.css` directly in your primary stylesheet:

```css
@import "tailwindcss";
@import "./design-system/tokens/tokens.css";
@import "./design-system/tokens/base.css";
@import "./design-system/tokens/tailwind-theme.css";
```

You immediately gain semantic utilities such as `bg-paper`, `bg-surface`, `bg-muted`, `bg-inset`, `bg-glass`, `border-hairline`, `border-border-strong`, `text-ink-primary`, `text-ink-secondary`, `text-accent-cobalt`, `bg-accent-cobalt-soft`, `font-editorial`, `font-ui`, `font-tech`, `rounded-card`, `rounded-plate`, and `shadow-card`.

### 3. React, Next.js, Vue, Svelte & Astro

1. Copy `design-system/` into your repository (for example, `src/design-system/` or root `design-system/`).
2. Add the Google Fonts `<link>` snippet (or Next.js `next/font/google` loaders for `Newsreader`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` mapped to `--font-serif`, `--font-sans`, `--font-mono`).
3. Import `tokens/base.css` (and `tokens/tailwind-theme.css` if using Tailwind v4) in your global layout stylesheet (`app/globals.css`, `src/main.css`, or `src/styles/global.css`).
4. Build components using the copy-paste HTML/Tailwind blueprints in [DESIGN.md](DESIGN.md).

### 4. Figma (Tokens Studio) & Style Dictionary

`tokens/tokens.json` follows the **W3C Design Tokens Community Group (DTCG)** format (`$type`, `$value`, `$description`):

- **Figma:** Import [tokens/tokens.json](tokens/tokens.json) into **Tokens Studio for Figma** (or Figma Variables via a DTCG importer) to sync all surfaces, inks, signal accents, typography, radii, and shadows directly into design files.
- **Style Dictionary / Multi-Platform:** Point Style Dictionary v4+ directly at `design-system/tokens/tokens.json` to emit iOS Swift, Android XML, or SCSS outputs without changing the source schema.

### 5. AI Coding Agents

To keep AI-generated interfaces visually consistent across new projects:

1. Copy [DESIGN.md](DESIGN.md) into the root of your target repository (or reference `design-system/DESIGN.md` from your project rules such as `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules`).
2. Instruct the agent: *"Follow `design-system/DESIGN.md` as the strict visual contract and use tokens from `design-system/tokens/tokens.css`."*
3. Require the agent to run the 10-point **Pre-Ship Verification Checklist** at the end of `DESIGN.md` before finishing UI tasks.

---

## Customizing Brand Mark & Domain Content

Architectural Ivory is intentionally neutral so multiple products or personal brands can share one unmistakable design language:

1. **Swap the Monogram (`XX`) & Descriptor (`BRAND NAME`):** Follow Section 2 of [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md) — replace `XX` inside the `#12141A` `64×64` (`rx="14"`) squircle while keeping `#F6F3EC` `Newsreader` Semibold typography and the `#2554FF` Cobalt beacon dot intact.
2. **Optional Single-Brand Accent Shift:** If a sub-brand requires a different primary accent, replace only the cobalt accent triad across all three token files (`--accent-cobalt`, `--accent-cobalt-deep`, `--accent-cobalt-soft` in `tokens/tokens.css`; `--color-accent-cobalt`, `--color-accent-cobalt-deep`, `--color-accent-cobalt-soft` in `tokens/tailwind-theme.css`; and `color.accent.cobalt`, `color.accent.cobaltDeep`, `color.accent.cobaltSoft` in `tokens/tokens.json`) — keep all warm ivory surfaces, carbon inks, 1px hairlines, and the three-font triad unchanged so visual equity stays coherent.
3. **Standalone vs. Rail Layout:** Keep `.editorial-shell` as-is when pairing pages with a fixed left `SignalConduit` navigation spine; for dashboards or dense tools without a left rail, switch `.editorial-shell` left padding to match its right gutter (`1.25rem` / `2.5rem` / `3.5rem`).
