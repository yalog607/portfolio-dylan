import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

export function Navbar({ activeSection, onNavigate, onMenuOpenChange }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navSections = PORTFOLIO_DATA.sections.filter((s) => s.id !== 'hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
  }, [menuOpen, onMenuOpenChange]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-hairline)] bg-[var(--bg-glass)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
          {/* Editorial Monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="group flex cursor-pointer items-baseline gap-2 text-left"
          >
            <span className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-cobalt)]">
              {PORTFOLIO_DATA.profile.monogram}
            </span>
            <span className="font-tech hidden text-[11px] tracking-[0.16em] text-[var(--ink-muted)] uppercase sm:inline">
              {PORTFOLIO_DATA.profile.name}
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`group relative cursor-pointer py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="font-tech mr-1.5 text-[10px] text-[var(--ink-muted)]">
                    {item.index}
                  </span>
                  {t(item.label)}
                  <span
                    className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left bg-[var(--accent-cobalt)] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Controls: EN/VI Switch + Resume + Mobile Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Bilingual Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              data-lang={lang}
              aria-label={t(PORTFOLIO_DATA.nav.switchLangAria)}
              className="font-tech relative inline-flex h-9 cursor-pointer items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors hover:border-[var(--border-strong)]"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[var(--ink-primary)] transition-transform duration-300 ease-out ${
                  lang === 'en' ? 'translate-x-0' : 'translate-x-full'
                }`}
              />
              <span
                className={`relative z-10 w-8 text-center transition-colors ${
                  lang === 'en' ? 'text-[var(--bg-surface)]' : 'text-[var(--ink-secondary)]'
                }`}
              >
                EN
              </span>
              <span
                className={`relative z-10 w-8 text-center transition-colors ${
                  lang === 'vi' ? 'text-[var(--bg-surface)]' : 'text-[var(--ink-secondary)]'
                }`}
              >
                VI
              </span>
            </button>

            {/* Resume CTA (Desktop & Tablet) */}
            <a
              href={PORTFOLIO_DATA.profile.resumeUrl}
              onClick={(e) => {
                if (PORTFOLIO_DATA.profile.resumeUrl === '#contact') {
                  e.preventDefault();
                  handleLinkClick('contact');
                }
              }}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 text-xs font-medium text-[var(--bg-surface)] transition-all hover:border-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt)] sm:inline-flex"
            >
              <span>{t(PORTFOLIO_DATA.nav.resume)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t(PORTFOLIO_DATA.nav.close) : t(PORTFOLIO_DATA.nav.menu)}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile / Tablet Editorial Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-paper)] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <span className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {PORTFOLIO_DATA.profile.monogram}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t(PORTFOLIO_DATA.nav.close)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5 py-8">
            {PORTFOLIO_DATA.sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleLinkClick(section.id)}
                className="group flex cursor-pointer items-baseline gap-4 border-b border-[var(--border-hairline)] pb-4 text-left"
              >
                <span className="font-tech text-xs text-[var(--accent-cobalt)]">
                  {section.index}
                </span>
                <span className="font-editorial text-3xl font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-cobalt)]">
                  {t(section.label)}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-secondary)]">
            <span className="font-tech uppercase tracking-[0.12em]">
              {PORTFOLIO_DATA.profile.name}
            </span>
            <button
              type="button"
              onClick={toggleLang}
              className="font-tech cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 uppercase"
            >
              {lang === 'en' ? 'Switch to VI' : 'Chuyển sang EN'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
