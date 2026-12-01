import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy, FileDown, Github, GraduationCap, Linkedin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../motion/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  onScrollTop: () => void;
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({ onScrollTop }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-mask]', {
        yPercent: 105,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-contact-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 74%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  const handleCopyEmail = async () => {
    const ok = await copyTextWithFallback(PORTFOLIO_DATA.profile.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/88 pt-24 pb-12 backdrop-blur-xs sm:pt-28 lg:pt-36 lg:pb-16"
    >
      <div className="editorial-shell">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-vermilion)] shadow-[0_0_0_5px_var(--accent-vermilion-soft)]" />
            <span className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
              {t(PORTFOLIO_DATA.contact.eyebrow)}
            </span>
          </div>

          <h2
            className="font-editorial mt-5 font-medium tracking-[-0.03em] text-[var(--ink-primary)]"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)', lineHeight: 1.02 }}
          >
            <span className="mask-line">
              <span data-contact-mask>{t(PORTFOLIO_DATA.contact.heading)}</span>
            </span>
          </h2>

          <p
            data-contact-reveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
          >
            {t(PORTFOLIO_DATA.contact.subheading)}
          </p>

          {/* Primary Recruiter Action Bar */}
          <div data-contact-reveal className="mt-10 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={handleCopyEmail}
              className="cursor-pointer items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-surface)] shadow-sm transition-colors hover:bg-[var(--accent-cobalt)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-300" />
                  <span>{t(PORTFOLIO_DATA.contact.copied)}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t(PORTFOLIO_DATA.contact.copyEmail)}</span>
                  <span className="font-tech hidden text-xs opacity-75 sm:inline">
                    · {PORTFOLIO_DATA.profile.email}
                  </span>
                </>
              )}
            </MagneticButton>

            <MagneticButton
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              className="items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-6 py-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <FileDown className="h-4 w-4 text-[var(--accent-cobalt)]" />
              <span>{t(PORTFOLIO_DATA.contact.downloadCv)}</span>
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div data-contact-reveal className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={PORTFOLIO_DATA.profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <Github className="h-4 w-4 text-[var(--accent-cobalt)]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PORTFOLIO_DATA.profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <Linkedin className="h-4 w-4 text-[var(--accent-cobalt)]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PORTFOLIO_DATA.profile.socials.scholar}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <GraduationCap className="h-4 w-4 text-[var(--accent-cobalt)]" />
              <span>Google Scholar</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Colophon & Back-to-Top */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="font-tech text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {t(PORTFOLIO_DATA.contact.colophon)}
          </p>

          <button
            type="button"
            onClick={onScrollTop}
            className="font-tech group inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3.5 py-2 text-[11px] font-medium tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
          >
            <span>{t(PORTFOLIO_DATA.contact.backToTop)}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
