import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-skills-rule]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-skill-column]', {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-skills-grid]',
          start: 'top 82%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  return (
    <section id="skills" ref={sectionRef} className="relative z-10 py-24 sm:py-28 lg:py-36">
      <div className="editorial-shell">
        <div data-skills-rule className="mb-10 h-px w-full bg-[var(--border-hairline)]" />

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
          data-skills-grid
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {PORTFOLIO_DATA.skills.categories.map((category) => (
            <div
              key={category.id}
              data-skill-column
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-cobalt)]/50"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                  <span className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)]">
                    {category.index}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--accent-cobalt)]" />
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
                      className="flex items-center gap-2.5 rounded-lg border border-transparent bg-[var(--bg-paper)]/85 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-all duration-200 hover:translate-x-1 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-surface)]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]/75" />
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
