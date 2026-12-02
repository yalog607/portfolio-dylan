import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../motion/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

function formatHoChiMinhTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    const utcMs = date.getTime() + date.getTimezoneOffset() * 60_000;
    const hcmc = new Date(utcMs + 7 * 60 * 60_000);
    return `${String(hcmc.getHours()).padStart(2, '0')}:${String(hcmc.getMinutes()).padStart(2, '0')}`;
  }
}

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [localTime, setLocalTime] = useState<string>(() => formatHoChiMinhTime(new Date()));

  useEffect(() => {
    const updateClock = () => setLocalTime(formatHoChiMinhTime(new Date()));
    const intervalId = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Immediate architectural entrance choreography on mount
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      introTl
        .from('[data-hero-rule]', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.75,
          stagger: 0.08,
        })
        .from(
          '[data-hero-badge]',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
          },
          0.12
        )
        .from(
          '[data-hero-mask]',
          {
            yPercent: 108,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power4.out',
          },
          0.18
        )
        .from(
          '[data-hero-stagger]',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
          },
          0.45
        );

      // Chained Scroll Handoff (01 -> 02): Hero parallax & stretching conduit cue
      gsap.to('[data-hero-parallax]', {
        y: -48,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-hero-handoff-line]', {
        scaleY: 2.1,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom 45%',
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-[96vh] flex-col justify-between pt-24 pb-10 sm:pt-28 lg:min-h-screen lg:pt-32 lg:pb-14"
    >
      <div className="editorial-shell my-auto flex flex-col gap-8 lg:gap-10">
        {/* Editorial Masthead Bar — bare typography anchored to top hairline */}
        <div
          data-hero-badge
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] pb-3.5"
        >
          <div className="font-tech flex items-center gap-2.5 text-[11px] tracking-[0.16em] uppercase">
            <span className="font-semibold text-[var(--ink-primary)]">FOLIO 2026</span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">/</span>
            <span className="text-[var(--ink-muted)]">01 — 06</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-tech text-[11px] tracking-[0.12em] text-[var(--ink-secondary)] uppercase tabular-nums">
              {t(profile.location)} · {localTime} GMT+7
            </span>
            <span aria-hidden="true" className="hidden text-[var(--border-strong)] sm:inline">/</span>
            <span className="font-editorial text-[15px] text-[var(--ink-secondary)] italic">
              {t(profile.availability)}
            </span>
          </div>
        </div>

        {/* Main Editorial Display Block */}
        <div data-hero-parallax className="space-y-6 lg:space-y-8">
          <h1
            className="font-editorial font-medium tracking-[-0.032em] text-[var(--ink-primary)]"
            style={{ fontSize: 'var(--text-hero)', lineHeight: 0.98 }}
          >
            <span className="mask-line">
              <span data-hero-mask>{profile.name}</span>
            </span>
            <span className="mask-line mt-1 text-[0.44em] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--ink-secondary)]">
              <span data-hero-mask>
                {t(profile.rolePrimary)}{' '}
                <em className="font-editorial text-[var(--accent-cobalt)] not-italic sm:italic">
                  ×
                </em>{' '}
                <em className="font-editorial font-normal text-[var(--ink-primary)] italic">
                  {t(profile.roleSecondary)}
                </em>
              </span>
            </span>
          </h1>

          {/* Architectural Split Grid: Tagline + Telemetry */}
          <div className="grid gap-8 pt-2 lg:grid-cols-12 lg:items-end">
            <div data-hero-stagger className="space-y-6 lg:col-span-7">
              <p
                className="max-w-2xl text-[var(--ink-secondary)]"
                style={{ fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}
              >
                {t(profile.heroTagline)}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticButton
                  onClick={() => onNavigate('projects')}
                  className="group cursor-pointer items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-surface)] shadow-sm transition-colors hover:bg-[var(--accent-cobalt)]"
                >
                  <span>{t(profile.primaryCta)}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-cobalt)]" />
                  <span>{t(profile.secondaryCta)}</span>
                </MagneticButton>
              </div>
            </div>

            {/* Right Architectural Blueprint Plate */}
            <div
              data-hero-stagger
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-xs lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-tech text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
                  {t(profile.telemetryLabel)}
                </span>
                <span className="font-tech text-[10px] text-[var(--ink-muted)]">
                  EN · VI
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed font-medium text-[var(--ink-primary)]">
                {t(profile.telemetryDomains)}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-3">
                <div>
                  <div className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                    Lead
                  </div>
                  <div className="font-tech text-[10px] text-[var(--ink-muted)] uppercase">
                    Kmin Academy
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-xl font-semibold text-[var(--accent-cobalt)]">
                    NLP
                  </div>
                  <div className="font-tech text-[10px] text-[var(--ink-muted)] uppercase">
                    Hallucination
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                    E2E
                  </div>
                  <div className="font-tech text-[10px] text-[var(--ink-muted)] uppercase">
                    Agents & ITOJ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Handoff Cue stretching into Section 02 */}
      <div className="editorial-shell mt-12">
        <div data-hero-rule className="h-px w-full bg-[var(--border-hairline)]" />
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group inline-flex cursor-pointer items-center gap-3 text-left"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors group-hover:border-[var(--accent-cobalt)] group-hover:text-[var(--accent-cobalt)]">
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            <span className="font-tech text-[11px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase transition-colors group-hover:text-[var(--ink-primary)]">
              {t(profile.scrollCue)}
            </span>
          </button>

          <div
            aria-hidden="true"
            className="hidden items-center gap-3 sm:flex"
          >
            <span className="font-tech text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              01 → 02
            </span>
            <span
              data-hero-handoff-line
              className="block h-7 w-[1.5px] bg-[var(--accent-cobalt)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
