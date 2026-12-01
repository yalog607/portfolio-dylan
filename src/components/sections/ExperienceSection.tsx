import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-exp-rule]', {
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

      gsap.from('[data-exp-spine]', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-exp-card]',
          start: 'top 82%',
          end: 'bottom 60%',
          scrub: 0.4,
        },
      });

      gsap.from('[data-exp-bullet]', {
        x: -20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-exp-card]',
          start: 'top 76%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  return (
    <section id="experience" ref={sectionRef} className="relative z-10 py-24 sm:py-28 lg:py-32">
      <div className="editorial-shell">
        <div data-exp-rule className="mb-10 h-px w-full bg-[var(--border-hairline)]" />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
              {t(PORTFOLIO_DATA.experienceSection.eyebrow)}
            </span>
            <h2
              className="font-editorial mt-4 font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              {t(PORTFOLIO_DATA.experienceSection.heading)}
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-5">
            {t(PORTFOLIO_DATA.experienceSection.intro)}
          </p>
        </div>

        {/* Career Spine Timeline */}
        <div className="mt-14 space-y-8 lg:mt-16">
          {PORTFOLIO_DATA.experience.map((item) => (
            <article
              key={item.id}
              data-exp-card
              className="relative grid gap-6 pl-6 sm:pl-8 lg:grid-cols-12 lg:gap-10 lg:pl-10"
            >
              {/* Animated vertical timeline branch */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-[var(--border-hairline)]"
              >
                <div
                  data-exp-spine
                  className="h-full w-full bg-[var(--accent-cobalt)]"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-[-5px] h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-paper)] bg-[var(--accent-vermilion)] shadow-[0_0_0_4px_var(--accent-vermilion-soft)]"
              />

              {/* Left Meta Column */}
              <div className="space-y-3 lg:col-span-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-cobalt)]/25 bg-[var(--accent-cobalt-soft)] px-3 py-1">
                  <Award className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                  <span className="font-tech text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-cobalt)]">
                    {t(item.role)}
                  </span>
                </div>

                <h3 className="font-editorial text-3xl font-medium text-[var(--ink-primary)] sm:text-4xl">
                  {item.organization}
                </h3>

                <div className="font-tech flex flex-col gap-1 text-xs text-[var(--ink-muted)]">
                  <span>{t(item.period)}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {t(item.location)}
                  </span>
                </div>
              </div>

              {/* Right Impact Card */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-8">
                <p className="text-base leading-relaxed font-medium text-[var(--ink-primary)] sm:text-lg">
                  {t(item.summary)}
                </p>

                <ul className="mt-6 space-y-4 border-t border-[var(--border-hairline)] pt-6">
                  {item.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      data-exp-bullet
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]"
                    >
                      <span className="font-tech mt-1 shrink-0 text-[11px] font-semibold text-[var(--accent-cobalt)]">
                        0{idx + 1}
                      </span>
                      <span>{t(bullet)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)]/75 px-3 py-1 text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
