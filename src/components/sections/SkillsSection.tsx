import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function SkillGlyph({ categoryId }: { categoryId: string }) {
  switch (categoryId) {
    case 'frontend':
      return (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cobalt)]/85 transition-transform duration-200 group-hover/skill:scale-110 group-hover/skill:text-[var(--accent-cobalt)]"
        >
          <path d="M5.25 4.75L2 8l3.25 3.25" />
          <path d="M10.75 4.75L14 8l-3.25 3.25" />
          <path d="M9.25 3.5L6.75 12.5" />
        </svg>
      );
    case 'backend':
      return (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]/85 transition-transform duration-200 group-hover/skill:translate-x-0.5 group-hover/skill:text-[var(--accent-emerald)]"
        >
          <path d="M3 4.75L6.75 8L3 11.25" />
          <path d="M8.5 11.25H13" />
        </svg>
      );
    case 'ai-research':
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-vermilion)]/90 transition-transform duration-300 ease-out group-hover/skill:rotate-90 group-hover/skill:text-[var(--accent-vermilion)]"
        >
          <path d="M8 1.75L9.7 6.3L14.25 8L9.7 9.7L8 14.25L6.3 9.7L1.75 8L6.3 6.3Z" />
        </svg>
      );
    case 'leadership':
      return (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--ink-secondary)] transition-all duration-200 group-hover/skill:translate-x-0.5 group-hover/skill:-translate-y-0.5 group-hover/skill:text-[var(--accent-cobalt)]"
        >
          <path d="M4.25 11.75L11.75 4.25" />
          <path d="M5.75 4.25H11.75V10.25" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cobalt)]/85 transition-transform duration-200 group-hover/skill:rotate-45"
        >
          <rect x="4.5" y="4.5" width="7" height="7" transform="rotate(45 8 8)" />
        </svg>
      );
  }
}

export function SkillsSection() {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const gridEl = gridRef.current;
    const ruleEl = ruleRef.current;
    if (!root || !gridEl || reducedMotion) return;

    const cols = Array.from(gridEl.querySelectorAll<HTMLElement>('[data-skill-column]'));
    if (cols.length === 0) return;

    const ctx = gsap.context(() => {
      if (ruleEl) {
        gsap.fromTo(
          ruleEl,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }

      const revealColumns = () => {
        gsap.to(cols, {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        });
      };

      // If already in or above viewport (e.g. after language switch or fast jump), keep immediately visible
      if (gridEl.getBoundingClientRect().top <= window.innerHeight * 0.95) {
        gsap.set(cols, { y: 0, opacity: 1, clearProps: 'transform,opacity' });
        return;
      }

      gsap.set(cols, { y: 30, opacity: 0 });

      ScrollTrigger.create({
        trigger: gridEl,
        start: 'top 95%',
        once: true,
        onEnter: revealColumns,
        onEnterBack: revealColumns,
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  return (
    <section id="skills" ref={sectionRef} className="relative z-10 py-24 sm:py-28 lg:py-36">
      <div className="editorial-shell">
        <div ref={ruleRef} data-skills-rule className="mb-10 h-px w-full bg-[var(--border-hairline)]" />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
              {t(PORTFOLIO_DATA.skills.eyebrow)}
            </span>
            <h2
              className="font-editorial mt-4 font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              {t(PORTFOLIO_DATA.skills.heading)}
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-5">
            {t(PORTFOLIO_DATA.skills.intro)}
          </p>
        </div>

        {/* 4-Column Architectural Blueprint Matrix */}
        <div
          ref={gridRef}
          data-skills-grid
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {PORTFOLIO_DATA.skills.categories.map((category) => (
            <div
              key={category.id}
              data-skill-column
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent-cobalt)]/55"
            >
              <div>
                <div className="flex items-center border-b border-[var(--border-hairline)] pb-3">
                  <span className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)]">
                    {category.index}
                  </span>
                </div>

                <h3 className="font-editorial mt-4 text-2xl font-medium text-[var(--ink-primary)]">
                  {t(category.title)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {t(category.subtitle)}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="group/skill flex items-center gap-2.5 rounded-lg border border-transparent bg-[var(--bg-paper)]/85 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-[transform,border-color,background-color,box-shadow] duration-200 hover:translate-x-1 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-surface)] hover:shadow-[0_4px_14px_-10px_rgba(18,20,26,0.28)]"
                    >
                      <SkillGlyph categoryId={category.id} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
