import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const bioText = t(PORTFOLIO_DATA.about.bio);
  const words = useMemo(() => bioText.split(/\s+/).filter(Boolean), [bioText]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Hairline unfurl triggered as conduit reaches node 02
      gsap.from('[data-about-rule]', {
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

      gsap.from('[data-about-heading]', {
        yPercent: 105,
        duration: 0.85,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });

      // Scroll-scrubbed word-by-word editorial ink fill
      const wordEls = root.querySelectorAll('[data-ink-word]');
      if (wordEls.length > 0) {
        gsap.fromTo(
          wordEls,
          { color: '#C4BDB0' },
          {
            color: '#12141A',
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-ink-paragraph]',
              start: 'top 84%',
              end: 'bottom 48%',
              scrub: 0.5,
            },
          }
        );
      }

      // Chained staggered reveal for the 3 Engineering Pillar cards
      gsap.from('[data-pillar-card]', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-pillars-grid]',
          start: 'top 82%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  return (
    <section id="about" ref={sectionRef} className="relative z-10 py-24 sm:py-28 lg:py-36">
      <div className="editorial-shell">
        {/* Architectural Top Divider */}
        <div data-about-rule className="mb-10 h-px w-full bg-[var(--border-hairline)]" />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Eyebrow & Heading */}
          <div className="lg:col-span-5">
            <span className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
              {t(PORTFOLIO_DATA.about.eyebrow)}
            </span>
            <h2
              className="font-editorial mt-4 font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              <span className="mask-line">
                <span data-about-heading>{t(PORTFOLIO_DATA.about.heading)}</span>
              </span>
            </h2>
          </div>

          {/* Right Scroll-Scrubbed Ink Bio */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <p
              data-ink-paragraph
              className="font-editorial text-2xl leading-[1.48] font-normal tracking-[-0.01em] text-[var(--ink-primary)] sm:text-[1.7rem] lg:text-[1.95rem]"
            >
              {words.map((word, index) => (
                <span
                  key={`${lang}-${index}`}
                  data-ink-word
                  className="inline-block transition-colors duration-150"
                >
                  {word}
                  {index < words.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)]/60 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-vermilion)]" />
              <span className="font-tech text-[11px] text-[var(--ink-secondary)]">
                {t(PORTFOLIO_DATA.about.bioNote)}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Engineering Pillars */}
        <div
          data-pillars-grid
          className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-6"
        >
          {PORTFOLIO_DATA.about.pillars.map((pillar) => (
            <article
              key={pillar.code}
              data-pillar-card
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent-cobalt)]/50 lg:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)]">
                    {pillar.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--accent-vermilion)]" />
                </div>
                <h3 className="font-editorial mt-5 text-2xl font-medium text-[var(--ink-primary)]">
                  {t(pillar.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(pillar.description)}
                </p>
              </div>

              <div className="font-tech mt-6 border-t border-[var(--border-hairline)] pt-3.5 text-[11px] tracking-[0.06em] text-[var(--ink-muted)]">
                {t(pillar.metric)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
