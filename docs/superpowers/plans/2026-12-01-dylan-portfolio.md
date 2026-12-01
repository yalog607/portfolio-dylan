# Dylan Nguyen Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Dylan Nguyen's bilingual (EN default / VI) Editorial Light / Architectural Ivory portfolio showcasing Fullstack Software Engineering and AI Research with an instant living Canvas 2D background and continuous chained scroll choreography.

**Architecture:** React 19 + TypeScript + Vite SPA styled with Tailwind CSS v4 and custom CSS editorial tokens (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`). Smooth physics scrolling (`Lenis`) synchronizes with `GSAP ScrollTrigger` to drive an architectural SVG `SignalConduit` and chained section transitions, backed by a single typed bilingual data module (`src/data/portfolio.ts`) and custom animated SVG schematics for all three projects.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, GSAP (`ScrollTrigger`), Lenis, Lucide React, HTML5 Canvas 2D, Vitest + React Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-01-dylan-portfolio-design.md`

## Global Constraints

- Default language is English (`en`); bilingual toggle (`en` <-> `vi`) is instant client-side and updates `document.documentElement.lang` + triggers `ScrollTrigger.refresh()`.
- Editorial Light / Architectural Ivory palette verbatim from spec: `--bg-paper: #F6F3EC`, `--bg-surface: #FDFBF7`, `--bg-muted: #EDE8DE`, `--border-hairline: #D8D1C4`, `--ink-primary: #12141A`, `--ink-secondary: #4A4E59`, `--ink-muted: #7A7E8A`, `--accent-cobalt: #2554FF`, `--accent-vermilion: #D94E28`.
- Fonts verbatim from spec with full Vietnamese subset: `Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`.
- Living Canvas 2D background starts animating immediately on load (0ms delay), caps `devicePixelRatio <= 2`, pauses when `document.hidden === true`, and renders a static frame on `prefers-reduced-motion: reduce`.
- Responsive across Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Phone (`< 768px`) with zero horizontal overflow; stacking project cards only on Desktop (`>= 1024px`), non-sticky sequential reveals on Tablet/Phone.

## Review Focus

- Invalid or corrupted `localStorage` language value (e.g., `"fr"` or throwing storage) must fall back cleanly to `"en"` without crashing.
- Missing `navigator.clipboard` API in non-HTTPS contexts must still copy email via fallback textarea and show copied confirmation.
- Switching `EN <-> VI` changes paragraph lengths by 15–25% and must call `ScrollTrigger.refresh()` so scroll triggers and conduit progress never desync.
- Opening `ProjectDrawer` or mobile menu must lock background scroll cleanly and close reliably on `Escape` key or backdrop click.
- Headless / restricted environments where `canvas.getContext('2d')` returns `null` or `prefers-reduced-motion: reduce` is active must render cleanly with zero runtime errors and all content visible.

---

### Task 1: Project Scaffold, Tooling, Editorial Tokens & Typography

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `index.html`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/test/setup.ts`
- Create: `.gitignore`

**Interfaces:**
- Produces: npm scripts (`dev`, `build`, `preview`, `typecheck`, `test`), Vite + Tailwind v4 + Vitest config, CSS custom properties in `src/styles/tokens.css`, Google Fonts loaded in `index.html`.

- [ ] **Step 1: Create project config, `.gitignore`, `index.html`, and base CSS files**
- [ ] **Step 2: Install runtime and dev dependencies (`react`, `react-dom`, `gsap`, `lenis`, `lucide-react`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `typescript`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`)**
- [ ] **Step 3: Verify tooling (`npm run typecheck`)**
  Expected: exits 0 cleanly (after initial placeholder check or with no TS errors).
- [ ] **Step 4: Commit scaffold**

---

### Task 2: Centralized Bilingual Portfolio Data & Language Context

**Files:**
- Create: `src/data/portfolio.ts`
- Create: `src/context/LanguageContext.tsx`
- Test: `src/__tests__/portfolioData.test.ts`
- Test: `src/__tests__/LanguageContext.test.tsx`

**Interfaces:**
- Produces: `Language = 'en' | 'vi'`, `LocalizedText = { en: string; vi: string }`, `ProjectItem`, `ExperienceItem`, `SkillCategory`, `PORTFOLIO_DATA`, `LanguageProvider`, `useLanguage(): { lang: Language; setLang: (l: Language) => void; toggleLang: () => void; t: (text: LocalizedText) => string }`.

- [ ] **Step 1: Write failing tests in `src/__tests__/portfolioData.test.ts` and `src/__tests__/LanguageContext.test.tsx`**
  - Assert every `LocalizedText` leaf in `PORTFOLIO_DATA` has non-empty trimmed `en` and `vi` strings.
  - Assert real anchor items: `Dylan Nguyen`, `Kmin Academy`, `Tech Lead`, `Team Leader`, `Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection`, Multi-Agent End-to-End website, and `ITOJ`.
  - Assert `LanguageProvider` defaults to `'en'`, updates `document.documentElement.lang`, toggles to `'vi'` and persists to `localStorage`, and safely defaults to `'en'` when `localStorage` holds an invalid value or throws.
- [ ] **Step 2: Run Vitest to confirm RED**
  Run: `npm test -- src/__tests__/portfolioData.test.ts src/__tests__/LanguageContext.test.tsx`
  Expected: FAIL (modules not found).
- [ ] **Step 3: Implement `src/data/portfolio.ts` and `src/context/LanguageContext.tsx`**
- [ ] **Step 4: Run Vitest to confirm GREEN**
  Expected: PASS.
- [ ] **Step 5: Commit**

---

### Task 3: Living Canvas Background, Smooth Scroll Hooks & Signal Conduit

**Files:**
- Create: `src/hooks/useReducedMotion.ts`
- Create: `src/hooks/useSmoothScroll.ts`
- Create: `src/hooks/useActiveSection.ts`
- Create: `src/components/background/AttentionFieldCanvas.tsx`
- Create: `src/components/motion/SignalConduit.tsx`
- Create: `src/components/motion/MagneticButton.tsx`
- Test: `src/__tests__/motionPrimitives.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` (for waypoint labels), `gsap` + `ScrollTrigger`, `lenis`.
- Produces: `useReducedMotion(): boolean`, `useSmoothScroll(paused: boolean): { scrollTo: (target: string | number) => void }`, `useActiveSection(sectionIds: readonly string[]): string`, `AttentionFieldCanvas`, `SignalConduit`, `MagneticButton`.

- [ ] **Step 1: Write failing tests in `src/__tests__/motionPrimitives.test.tsx`**
  - Verify `AttentionFieldCanvas` mounts an `aria-hidden="true"` canvas, handles `getContext('2d') === null` gracefully, and cancels `requestAnimationFrame` on unmount.
  - Verify `SignalConduit` renders all 6 section waypoints (`01`..`06`) and marks the active section with `data-active="true"`.
  - Verify `MagneticButton` renders as `<button>` or `<a>` cleanly and invokes `onClick`.
- [ ] **Step 2: Run Vitest to confirm RED**
- [ ] **Step 3: Implement hooks, `AttentionFieldCanvas`, `SignalConduit`, and `MagneticButton`**
- [ ] **Step 4: Run Vitest to confirm GREEN**
- [ ] **Step 5: Commit**

---

### Task 4: Navbar, Hero & Scroll-Scrubbed About Section

**Files:**
- Create: `src/components/sections/Navbar.tsx`
- Create: `src/components/sections/HeroSection.tsx`
- Create: `src/components/sections/AboutSection.tsx`
- Test: `src/__tests__/heroAndAbout.test.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA`, `useLanguage`, `MagneticButton`, `useReducedMotion`.
- Produces: `Navbar({ activeSection, onNavigate, onMenuOpenChange })`, `HeroSection({ onNavigate })`, `AboutSection()`.

- [ ] **Step 1: Write failing tests in `src/__tests__/heroAndAbout.test.tsx`**
  - Verify `Navbar` shows `DN.`, defaults to `EN`, switches to `VI` on toggle, opens mobile overlay menu and closes on `Escape`.
  - Verify `HeroSection` displays `Dylan Nguyen`, Fullstack & AI role lockup, and CTA controls.
  - Verify `AboutSection` splits the bio into individual animated word spans (`data-ink-word`) and renders all 3 engineering pillars.
- [ ] **Step 2: Run Vitest to confirm RED**
- [ ] **Step 3: Implement `Navbar`, `HeroSection`, and `AboutSection` with GSAP clip-mask entrance & scroll-scrubbed word ink reveal**
- [ ] **Step 4: Run Vitest to confirm GREEN**
- [ ] **Step 5: Commit**

---

### Task 5: Experience Spine (Kmin Academy), Domain Marquee & Custom AI Diagrams

**Files:**
- Create: `src/components/sections/ExperienceSection.tsx`
- Create: `src/components/sections/DomainMarquee.tsx`
- Create: `src/components/diagrams/HallucinationDiagram.tsx`
- Create: `src/components/diagrams/MultiAgentDiagram.tsx`
- Create: `src/components/diagrams/ItojDiagram.tsx`
- Test: `src/__tests__/experienceAndDiagrams.test.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA`, `useLanguage`, `useReducedMotion`.
- Produces: `ExperienceSection()`, `DomainMarquee()`, `HallucinationDiagram()`, `MultiAgentDiagram()`, `ItojDiagram()`.

- [ ] **Step 1: Write failing tests in `src/__tests__/experienceAndDiagrams.test.tsx`**
  - Verify `ExperienceSection` renders `Kmin Academy` and both `Tech Lead` and `Team Leader` roles.
  - Verify `DomainMarquee` renders architectural domain keywords.
  - Verify all 3 custom diagrams render accessible `<svg role="img">` schematics with key domain stages.
- [ ] **Step 2: Run Vitest to confirm RED**
- [ ] **Step 3: Implement `ExperienceSection`, `DomainMarquee` (scroll-velocity coupled), and the 3 custom animated SVG architecture diagrams**
- [ ] **Step 4: Run Vitest to confirm GREEN**
- [ ] **Step 5: Commit**

---

### Task 6: Selected Works (Stacking Cards), Case Study Drawer, Skills & Contact

**Files:**
- Create: `src/components/sections/ProjectsSection.tsx`
- Create: `src/components/sections/ProjectDrawer.tsx`
- Create: `src/components/sections/SkillsSection.tsx`
- Create: `src/components/sections/ContactSection.tsx`
- Test: `src/__tests__/projectsAndContact.test.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA`, `ProjectItem`, `useLanguage`, `MagneticButton`, `HallucinationDiagram`, `MultiAgentDiagram`, `ItojDiagram`.
- Produces: `ProjectsSection({ onSelectProject })`, `ProjectDrawer({ project, onClose })`, `SkillsSection()`, `ContactSection({ onScrollTop })`.

- [ ] **Step 1: Write failing tests in `src/__tests__/projectsAndContact.test.tsx`**
  - Verify `ProjectsSection` renders all 3 projects and triggers `onSelectProject` when clicked.
  - Verify `ProjectDrawer` displays full case study details and closes on Close button click or `Escape` key.
  - Verify `SkillsSection` renders all 4 architectural columns.
  - Verify `ContactSection` copies email via `navigator.clipboard` AND falls back cleanly when `navigator.clipboard` is undefined, showing copied confirmation in active language.
- [ ] **Step 2: Run Vitest to confirm RED**
- [ ] **Step 3: Implement `ProjectsSection` (desktop sticky stacking cards via `gsap.matchMedia()` + mobile sequential reveals), `ProjectDrawer`, `SkillsSection`, and `ContactSection`**
- [ ] **Step 4: Run Vitest to confirm GREEN**
- [ ] **Step 5: Commit**

---

### Task 7: Root App Assembly, Full Test Suite, Build & Browser Verification

**Files:**
- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Test: `src/__tests__/App.test.tsx`

**Interfaces:**
- Consumes: All sections, `LanguageProvider`, `AttentionFieldCanvas`, `SignalConduit`, `useSmoothScroll`, `useActiveSection`.
- Produces: Complete runnable application.

- [ ] **Step 1: Write failing integration tests in `src/__tests__/App.test.tsx`**
  - Renders full portfolio in English by default (`document.documentElement.lang === 'en'`).
  - Toggles to Vietnamese (`lang === 'vi'`), displays Vietnamese Hallucination paper title, toggles back to English.
  - Opens a project case-study drawer and closes via `Escape`.
  - Copies email in Contact section with visual confirmation.
- [ ] **Step 2: Run Vitest to confirm RED**
- [ ] **Step 3: Implement `src/App.tsx` (including `ScrollTrigger.refresh()` on language toggle and scroll pause when drawer/menu opens) and `src/main.tsx`**
- [ ] **Step 4: Run full verification: `npm run typecheck`, `npm test`, `npm run build`**
  Expected: 0 TypeScript errors, all tests PASS, clean Vite production build.
- [ ] **Step 5: Commit complete application**
- [ ] **Step 6: Real browser verification (Desktop 1440x900, Tablet 768x1024, Phone 390x844) + polish any visual/motion issues found**
