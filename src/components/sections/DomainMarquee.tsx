import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function DomainMarquee() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = wrapperRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-marquee-row-a]',
        { xPercent: -4 },
        {
          xPercent: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '[data-marquee-row-b]',
        { xPercent: -22 },
        {
          xPercent: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const keywords = [...PORTFOLIO_DATA.marqueeKeywords, ...PORTFOLIO_DATA.marqueeKeywords];

  return (
    <div
      ref={wrapperRef}
      aria-label="Engineering and AI focus domains"
      className="relative z-10 overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-muted)]/75 py-7 sm:py-9"
    >
      <div className="space-y-3">
        <div
          data-marquee-row-a
          className="flex w-max items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {keywords.map((word, idx) => (
            <span key={`a-${idx}`} className="inline-flex items-center gap-6">
              <span className="font-editorial text-2xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {word}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]"
              />
            </span>
          ))}
        </div>

        <div
          data-marquee-row-b
          className="flex w-max items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {keywords
            .slice()
            .reverse()
            .map((word, idx) => (
              <span key={`b-${idx}`} className="inline-flex items-center gap-6">
                <span className="font-tech text-xs tracking-[0.2em] text-[var(--ink-secondary)] uppercase sm:text-sm">
                  {word}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs text-[var(--accent-vermilion)]"
                >
                  ✦
                </span>
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}
