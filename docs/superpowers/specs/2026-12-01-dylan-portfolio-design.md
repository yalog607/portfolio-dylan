# Dylan Nguyen — Personal Portfolio Design Spec

**Date:** 2026-12-01  
**Owner:** Dylan Nguyen  
**Role / Positioning:** Fullstack Software Engineer & AI Researcher / Engineer  
**Primary Goal:** Recruiter & hiring manager evaluation for software engineering / AI roles  
**Language Mode:** Bilingual English / Vietnamese (Default: `en`, instant client-side toggle)  
**Visual Aesthetic:** Editorial Light / Architectural Ivory

---

## 1. Shared Understanding & Success Criteria

### Target Audience & Purpose
- **Primary visitors:** Technical recruiters, hiring managers, engineering leads, and AI researchers evaluating Dylan Nguyen for Fullstack Software Engineering and AI Engineering roles.
- **Core message:** Dylan bridges **production fullstack engineering & technical leadership** (Kmin Academy Tech Lead / Team Leader, ITOJ Online Judge, Multi-Agent Web Platform) with **rigorous AI/NLP research** (*Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection*), while demonstrating top-tier front-end craft through typography, color discipline, and choreographed motion.

### Success Criteria
1. **Immediate motion on load (0ms wait):** A living, subtle generative HTML5 Canvas 2D background runs immediately on entry without blocking readability or frame rate.
2. **Continuous top-to-bottom scroll choreography:** Sections visually connect through a scroll-scrubbed **Architectural Signal Conduit** and chained transitions that guide the reader's eye down the page rather than feeling like isolated static blocks.
3. **Editorial visual distinction:** Warm ivory paper tones, carbon ink typography, cobalt/vermilion precision accents, and full Vietnamese diacritic support across all font families.
4. **Full responsiveness & 60fps fluidity:** Seamless experience across Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Phone (`< 768px`), with zero horizontal overflow and touch-friendly scroll behavior.
5. **Effortless content maintenance:** All bilingual copy, placeholders (including the short bio Dylan will customize later), links, experience, and projects live in one strictly typed file (`src/data/portfolio.ts`).

---

## 2. Tech Stack & Dependencies

- **Core:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + custom CSS tokens (`src/styles/tokens.css`) and editorial utility animations
- **Motion & Smooth Scroll:** `gsap` (with `ScrollTrigger`) + `lenis`
- **Icons:** `lucide-react` (crisp 1.5px stroke icons matching architectural hairlines)
- **Background Engine:** Zero-dependency custom HTML5 Canvas 2D (`AttentionFieldCanvas`)
- **Testing:** Vitest + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom`

---

## 3. Visual Identity System

### 3.1 Color Palette (*Editorial Light / Architectural Ivory*)

| Token | Hex | Usage |
|---|---|---|
| `--bg-paper` | `#F6F3EC` | Primary page canvas (warm alabaster ivory) |
| `--bg-surface` | `#FDFBF7` | Elevated project cards, case-study drawer, sticky nav |
| `--bg-muted` | `#EDE8DE` | Subtle recessed architectural bands & pill backgrounds |
| `--border-hairline` | `#D8D1C4` | 1px editorial rules, grid lines, card outlines |
| `--ink-primary` | `#12141A` | Primary headings, active text (>15:1 contrast on ivory) |
| `--ink-secondary` | `#4A4E59` | Body copy, descriptions (>7:1 contrast on ivory) |
| `--ink-muted` | `#7A7E8A` | Section indices, dates, technical metadata |
| `--accent-cobalt` | `#2554FF` | Primary accent: AI/engineering links, active conduit stroke, interactive highlights |
| `--accent-cobalt-soft` | `rgba(37, 84, 255, 0.10)` | Soft highlight fills and attention connections |
| `--accent-vermilion` | `#D94E28` | Signal accent: live availability dot, conduit pulse, research verdict highlights |

### 3.2 Typography (Full EN + VI Diacritic Support)

Loaded via Google Fonts with `display=swap` and `vietnamese` subset included natively:
- **Display Serif:** `Newsreader` (optical size 6..72, normal + italic, weights 400–600) — Name display, section headlines, editorial pull-quotes.
- **Body & UI Sans:** `Plus Jakarta Sans` (weights 400–700) — Body paragraphs, navigation, buttons, project summaries.
- **Technical Mono:** `JetBrains Mono` (weights 400–600) — Section indices (`01 / 06`), technology tags, architecture diagram labels, coordinates.

Fluid scale using `clamp()`:
- Hero Display: `clamp(3rem, 7.5vw, 6.75rem)`, line-height `0.98`, letter-spacing `-0.03em`.
- Section Heading: `clamp(2.1rem, 4.4vw, 3.85rem)`, line-height `1.06`, letter-spacing `-0.025em`.
- Body Large: `clamp(1.0625rem, 1.4vw, 1.25rem)`, line-height `1.65`.
- Body Base: `1rem` (`16px`), line-height `1.65`.
- Mono Meta: `0.75rem–0.8125rem`, uppercase tracking `0.12em`.

### 3.3 Instant Living Background (`AttentionFieldCanvas`)
- Full-viewport fixed `<canvas aria-hidden="true">` layered behind page content (`z-index: 0`).
- Starts animating immediately on first frame (0ms delay):
  - Renders subtle topographic contour waves (warm graphite `rgba(18, 20, 26, 0.045)`) drifting via deterministic sinusoidal flow fields.
  - Renders a constellation of architectural nodes (`rgba(37, 84, 255, 0.22)`) that drift organically and draw fine attention links (`rgba(37, 84, 255, 0.14)`) to nearby neighbors and toward the active pointer on desktop.
  - Reacts to normalized scroll progress (`0..1`): full-bleed lively density in Hero (`0..0.15`), gently parts toward viewport margins during dense reading sections (`0.2..0.85`) to preserve crystal-clear text legibility, and re-converges near the Contact finale (`0.88..1.0`).
- **Performance safeguards:** Caps `devicePixelRatio` at `2`, reduces node count on screens `< 768px` (28 nodes on mobile vs 62 on desktop), pauses `requestAnimationFrame` when `document.hidden === true`, and renders a clean static frame when `prefers-reduced-motion: reduce` is enabled.

---

## 4. Information Architecture & Chained Scroll Choreography

### Continuous Visual Thread: *The Architectural Signal Conduit*
- A fixed/anchored SVG guide spine runs continuously from the bottom of the Hero down to the Contact terminal node.
- On Desktop (`>= 1024px`): positioned cleanly along the left architectural rail (`left: 2.25rem` / aligned with the editorial grid margin) with a hairline base track (`#D8D1C4`), an animated cobalt progress stroke (`#2554FF`) scrubbed by GSAP ScrollTrigger, and labeled waypoint nodes (`01`..`06`) that illuminate with a vermilion pulse (`#D94E28`) as the scroll signal arrives.
- On Tablet/Phone (`< 1024px`): compact slim rail along the left gutter (`left: 1rem`) showing the live progress trace without crowding content width.

### Section-by-Section Flow & Handoffs

#### Navigation Bar (`Navbar`)
- Sticky translucent ivory header (`rgba(246, 243, 236, 0.86)` + `backdrop-filter: blur(12px)`) with a 1px hairline bottom border revealed after scrolling past 24px.
- Left: Editorial monogram `DN.` (scrolls to top).
- Center (Desktop): Section links (`About`, `Experience`, `Projects`, `Skills`, `Contact`) with active-section indicator synchronized with ScrollTrigger.
- Right: Animated sliding **`EN | VI`** language switcher (default `EN`) + `Resume` action button.
- Mobile/Tablet (`< 1024px`): Clean hamburger trigger opening a full-viewport editorial ivory overlay menu with staggered link reveals and language toggle.

#### Section 01 — Hero (`HeroSection`)
- **Entrance choreography (runs immediately on mount):**
  1. Architectural hairline frame rules draw outward (`scaleX` / `scaleY`, `0.6s`, `power3.out`).
  2. Status pill (`Open to Fullstack & AI Engineering Roles` with subtle vermilion breathing dot) fades in.
  3. **Dylan Nguyen** display headline rises out of line clip-masks (`yPercent: 105 -> 0`, staggered `0.08s`).
  4. Role lockup (`Fullstack Software Engineer × AI Researcher`), brief positioning subtitle, and primary CTAs (`Explore Selected Work`, `Get in Touch`) stagger into place.
  5. Right/bottom architectural telemetry block displays real-time coordinates / focus domains (`Fullstack Architecture · Applied AI · NLP Research`).
- **Scroll handoff (`01 -> 02`):** Scrubbed subtle vertical parallax on the hero typography while the bottom scroll cue line physically elongates downward into Waypoint `02` of the Signal Conduit.

#### Section 02 — About & Engineering Thesis (`AboutSection`)
- **Content:**
  - Bilingual placeholder bio clearly annotated in `src/data/portfolio.ts` (`// TODO: Replace with Dylan's final personal bio`) written in crisp, recruiter-ready prose so the live site looks complete immediately.
  - 3 Engineering Pillar cards:
    1. **Fullstack Architecture** — End-to-end web systems, scalable APIs, refined UI craft.
    2. **AI & NLP Research** — LLM reliability, explainable hallucination verification, agentic workflows.
    3. **Technical Leadership** — Team mentorship, system design ownership, end-to-end delivery.
- **Chained scroll motion:**
  - Waypoint `02` illuminates → top hairline rule draws left-to-right → **Scroll-Scrubbed Ink Reveal** transitions each word of the bio paragraph from muted stone (`#C4BDB0`) to deep carbon ink (`#12141A`) smoothly as the user scrolls → 3 pillar cards stagger upward with crisp hairline reveal.
- **Scroll handoff (`02 -> 03`):** Conduit continues cleanly into the Career Spine header of Experience.

#### Section 03 — Experience & Leadership (`ExperienceSection`)
- **Content:**
  - Highlighted leadership tenure: **Kmin Academy — Tech Lead & Team Leader**.
  - Structured recruiter-scannable layout: Period placeholder (clearly marked editable), Organization, Dual Role badge (`Tech Lead · Team Leader`), concise leadership & engineering impact highlights (system architecture ownership, code quality & technical mentorship, cross-functional execution), and key domain tags.
- **Chained scroll motion:**
  - Waypoint `03` lights up → vertical timeline branch draws down beside the Kmin Academy card → role title unmasks → impact items stagger in sequentially with subtle left-to-right slide.
- **Bridge (`03 -> 04`) — Kinetic Domain Marquee (`DomainMarquee`):**
  - A recessed Warm Linen (`#EDE8DE`) architectural band bordered by 1px hairlines displaying repeating typographic keywords (`FULLSTACK ENGINEERING · HALLUCINATION DETECTION · MULTI-AGENT SYSTEMS · ONLINE JUDGE · TECHNICAL LEADERSHIP`) whose horizontal translation accelerates smoothly in response to scroll progress (`scrub`), bridging Experience directly into Selected Works.

#### Section 04 — Selected Works & AI Research (`ProjectsSection` + `ProjectDrawer`)
- **3 Featured Case Studies (with custom live SVG/HTML architectural diagrams):**
  1. **`01 / AI RESEARCH PAPER`** — **Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection** (VI: *Phát hiện và giải thích ảo giác trong câu trả lời của mô hình ngôn ngữ lớn tiếng Việt bằng kiểm chứng mệnh đề đa mức độ*).
     - Interactive visual (`HallucinationDiagram`): Animated 3-stage pipeline (`LLM Response → Atomic Claim Split → Multi-level Evidence Verification → Explainable Verdict`) with pulsing cobalt data edges and vermilion/emerald claim verdict tags.
  2. **`02 / AGENTIC AI & FULLSTACK`** — **Multi-Agent End-to-End Workspace** (VI: *Nền tảng Website Multi-Agent hỗ trợ làm việc End-to-End*).
     - Interactive visual (`MultiAgentDiagram`): Animated hub-and-orchestration graph (`User Goal → Planner Agent → Research / Build / Review Agents → Verified Deliverable`) showing live signal packets traveling along architectural edges.
  3. **`03 / SYSTEMS & EDTECH AI`** — **ITOJ — AI-Guided Online Judge** (VI: *ITOJ — Hệ thống Online Judge tích hợp AI hướng dẫn học*).
     - Interactive visual (`ItojDiagram`): Animated split-panel schematic (`Code Submission → Sandboxed Judge Engine → Test Verdicts + Socratic AI Tutor Guidance`).
- **Chained scroll motion:**
  - **Desktop (`>= 1024px`):** Editorial Stacking Cards (`position: sticky` with GSAP ScrollTrigger depth scaling `scale: 1 -> 0.96` and subtle opacity softening on preceding cards as each subsequent case study slides smoothly into focus, creating a physical "turning portfolio plates" rhythm).
  - **Tablet & Phone (`< 1024px`):** Non-sticky sequential editorial cards with crisp ScrollTrigger upward reveal so touch scrolling stays natural and unobstructed.
- **Interactive Case Study Drawer (`ProjectDrawer`):**
  - Clicking any project card opens a slide-over right-hand sheet (full-screen sheet on mobile) detailing: Context / Problem, Architecture & Technical Approach, Key Highlights, Tech Stack, and action links (Paper / Repository / Live Demo — clearly configurable in `portfolio.ts`).
  - Supports `Escape` key close, backdrop click close, focus management, and body scroll lock coordination with Lenis.

#### Section 05 — Technical Architecture & Stack (`SkillsSection`)
- **Content:** 4 structured architectural blueprint columns:
  1. `Frontend & Creative Web` (React, TypeScript, Next.js, Tailwind CSS, GSAP, Canvas/Web Motion)
  2. `Backend & Systems` (Node.js, Python, FastAPI, PostgreSQL, Redis, Docker, Sandboxed Execution)
  3. `AI / LLM & Research` (PyTorch, Transformers, RAG & Claim Verification, Multi-Agent Orchestration, Prompt/Eval Engineering)
  4. `Leadership & Delivery` (System Design, Code Review & Mentorship, Agile Delivery, CI/CD, Git)
- **Chained scroll motion:**
  - Waypoint `05` lights up → 4-column grid hairline borders draw outward → category headings unmask → skill items cascade in smoothly with subtle desktop magnetic hover lift.

#### Section 06 — Contact & Recruiter Footer (`ContactSection`)
- **Content:**
  - Large editorial serif invitation: *"Let's build something remarkable."* / *"Cùng kiến tạo những sản phẩm đột phá."*
  - Primary action row: **Copy Email** button (one-click clipboard copy with inline animated confirmation state `"Copied!" / "Đã sao chép!"`) + **Download CV** link + social links (GitHub, LinkedIn, Google Scholar — configurable in `portfolio.ts`).
  - Clean architectural colophon with back-to-top anchor and bilingual copyright note (`© 2026 Dylan Nguyen`).
- **Chained scroll motion:**
  - Signal Conduit terminates at glowing Waypoint `06` → display headline clip-mask reveal → action bar staggers up → Canvas Attention Field subtly brightens at the footer horizon.

---

## 5. Architecture & Module Boundaries

Each module owns a single responsibility with clean interfaces:

```text
src/
├── main.tsx                          # React bootstrap & global CSS imports
├── App.tsx                           # Root layout, LanguageProvider, SmoothScroll, Conduit, Sections
├── styles/
│   ├── tokens.css                    # Color, typography, spacing, z-index custom properties
│   └── global.css                    # Base resets, editorial rules, clip-mask helpers, reduced-motion rules
├── data/
│   └── portfolio.ts                  # Single source of truth for all EN/VI content & typed models
├── context/
│   └── LanguageContext.tsx           # Language state ('en' default | 'vi'), persistence, helper t()
├── hooks/
│   ├── useSmoothScroll.ts            # Lenis + GSAP ScrollTrigger sync + drawer pause/resume control
│   ├── useActiveSection.ts           # Tracks active section index (01..06) for Navbar & SignalConduit
│   └── useReducedMotion.ts           # Subscribes to prefers-reduced-motion media query
├── components/
│   ├── background/
│   │   └── AttentionFieldCanvas.tsx  # Living Canvas 2D architectural contour + AI attention field
│   ├── motion/
│   │   ├── SignalConduit.tsx         # Continuous scroll-scrubbed vertical SVG conduit + waypoint nodes
│   │   └── MagneticButton.tsx        # Subtle desktop pointer-magnetic CTA wrapper (disabled on touch)
│   ├── diagrams/
│   │   ├── HallucinationDiagram.tsx  # Custom animated SVG schematic for Vietnamese Hallucination paper
│   │   ├── MultiAgentDiagram.tsx     # Custom animated SVG schematic for Multi-Agent End-to-End platform
│   │   └── ItojDiagram.tsx           # Custom animated SVG schematic for ITOJ AI-Guided Online Judge
│   └── sections/
│       ├── Navbar.tsx                # Sticky nav, EN|VI switch, mobile full-screen editorial drawer
│       ├── HeroSection.tsx           # Opening kinetic typography & scroll handoff cue
│       ├── AboutSection.tsx          # Scroll-scrubbed word-by-word ink bio + 3 engineering pillars
│       ├── ExperienceSection.tsx     # Kmin Academy Tech Lead & Team Leader career spine
│       ├── DomainMarquee.tsx         # Scroll-velocity bridged kinetic domain ticker
│       ├── ProjectsSection.tsx       # 3 editorial case-study cards (desktop stacking / mobile reveal)
│       ├── ProjectDrawer.tsx         # Accessible case-study detail slide-over drawer
│       ├── SkillsSection.tsx         # 4-column architectural tech stack matrix
│       └── ContactSection.tsx        # Finale CTA, 1-click email copy, CV & social links, colophon
└── __tests__/
    ├── portfolioData.test.ts         # Verifies complete EN/VI parity & required real anchor content
    └── App.test.tsx                  # Verifies default EN, EN<->VI toggle, ProjectDrawer, Copy Email
```

---

## 6. Error Handling, Edge Cases & Accessibility

- **Clipboard fallback:** If `navigator.clipboard.writeText` is unavailable (e.g. insecure context), gracefully falls back to a temporary textarea copy command and still gives visual feedback.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Disables Lenis inertia, renders static Canvas 2D frame, skips scrubbed entrance hiding so all text is immediately visible at opacity 1, and disables marquee/stacking motion.
- **Viewport resizing & dynamic bilingual text length:** Vietnamese copy can be 15–25% longer than English. Switching `EN ↔ VI` triggers `ScrollTrigger.refresh()` on the next animation frame so scroll checkpoints and Signal Conduit waypoint positions remain accurately aligned!
- **Drawer & mobile menu scroll lock:** Opening `ProjectDrawer` or the mobile menu pauses Lenis smooth scrolling cleanly and resumes on close; `Escape` key closes active overlays.
- **Canvas lifecycle:** Properly tears down `requestAnimationFrame`, resize observer, and pointer listeners on unmount (safe under React StrictMode double-mount).

---

## 7. Verification Strategy

1. **Automated checks:**
   - `npm run typecheck` (`tsc --noEmit`) passes with zero errors.
   - `npm test` (Vitest) verifies:
     - All `LocalizedText` entries in `src/data/portfolio.ts` contain non-empty `en` and `vi` values.
     - Required anchor content is present (Dylan Nguyen, Kmin Academy Tech Lead & Team Leader, Vietnamese Hallucination Detection paper, Multi-Agent Website, ITOJ).
     - App renders in English by default, switches cleanly to Vietnamese and back to English.
     - Clicking a project opens `ProjectDrawer` with full details and closes via Close button or `Escape`.
     - Clicking Copy Email updates UI confirmation state.
   - `npm run build` succeeds cleanly with reasonable bundle sizes.
2. **Real browser visual & motion verification:**
   - Start Vite dev/preview server and inspect in real browser across:
     - **Desktop (`1440×900`)**: Instant Canvas background motion, Hero clip-mask reveal, Signal Conduit drawing smoothly across sections 01→06, About word-by-word ink fill, DomainMarquee scroll coupling, Desktop stacking project cards, custom animated diagrams, EN ↔ VI toggle without font fallback or layout break.
     - **Tablet (`768×1024`)**: Responsive grid adaptation, slim Signal Conduit rail, clean non-pinned project cards, drawer usability.
     - **Phone (`390×844`)**: Zero horizontal overflow, readable `clamp()` headlines, mobile menu overlay, smooth touch scrolling, crisp EN/VI rendering.
   - Confirm zero console errors and zero broken network assets.
