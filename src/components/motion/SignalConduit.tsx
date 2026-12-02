import { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { SectionWaypoint } from '../../data/portfolio';

interface SignalConduitProps {
  sections: SectionWaypoint[];
  activeSection: string;
  progress?: number;
  onNavigate: (sectionId: string) => void;
}

export function SignalConduit({
  sections,
  activeSection,
  progress,
  onNavigate,
}: SignalConduitProps) {
  const { t } = useLanguage();
  const lineRef = useRef<SVGLineElement | null>(null);
  const beadRef = useRef<HTMLSpanElement | null>(null);

  const clamped = Math.min(1, Math.max(0, progress ?? 0));
  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSection)
  );

  // Update conduit stroke and bead directly on DOM during scroll (zero React re-renders)
  useEffect(() => {
    if (progress !== undefined) return;
    let rafId = 0;

    const syncProgress = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, scrollY / docHeight));

      if (lineRef.current) {
        lineRef.current.setAttribute('y2', String(Math.max(4, p * 1000)));
      }
      if (beadRef.current) {
        beadRef.current.style.top = `${p * 100}%`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncProgress);
    };

    syncProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [progress]);

  return (
    <aside
      aria-label="Scroll progress navigation"
      className="fixed top-20 bottom-6 left-2.5 z-30 flex w-7 flex-col items-center justify-between py-2 sm:left-4 lg:top-24 lg:bottom-8 lg:left-6 lg:w-14"
    >
      {/* Continuous SVG Architectural Track + Scrubbed Signal Stroke */}
      <div className="pointer-events-none absolute inset-y-4 left-1/2 w-5 -translate-x-1/2">
        <svg
          className="h-full w-full overflow-visible"
          viewBox="0 0 20 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="10"
            y1="0"
            x2="10"
            y2="1000"
            stroke="var(--border-hairline)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <line
            ref={lineRef}
            x1="10"
            y1="0"
            x2="10"
            y2={Math.max(4, clamped * 1000)}
            stroke="var(--accent-cobalt)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Traveling Signal Bead */}
        <span
          ref={beadRef}
          aria-hidden="true"
          style={{ top: `${clamped * 100}%` }}
          className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-vermilion)] shadow-[0_0_0_4px_var(--accent-vermilion-soft)]"
        />
      </div>

      {/* Waypoint Nodes 01..06 */}
      {sections.map((section, idx) => {
        const isActive = section.id === activeSection;
        const isPassed = idx <= activeIdx;

        return (
          <button
            key={section.id}
            type="button"
            data-section={section.id}
            data-active={isActive ? 'true' : 'false'}
            onClick={() => onNavigate(section.id)}
            title={`${section.index} — ${t(section.label)}`}
            aria-label={`${section.index} ${t(section.label)}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative z-10 flex cursor-pointer items-center justify-center rounded-full p-1 transition-transform duration-200 hover:scale-110"
          >
            <span
              className={`block h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                isActive
                  ? 'scale-125 border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] shadow-[0_0_0_4px_var(--accent-cobalt-soft)]'
                  : isPassed
                    ? 'border-[var(--accent-cobalt)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-paper)] group-hover:border-[var(--ink-primary)]'
              }`}
            />
            <span
              className={`font-tech pointer-events-none absolute left-7 hidden whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] tracking-[0.14em] uppercase transition-all duration-200 lg:inline-block ${
                isActive
                  ? 'translate-x-0 bg-[var(--bg-surface)] font-semibold text-[var(--accent-cobalt)] opacity-100 shadow-xs ring-1 ring-[var(--border-hairline)]'
                  : '-translate-x-1 text-[var(--ink-muted)] opacity-0 group-hover:translate-x-0 group-hover:bg-[var(--bg-surface)] group-hover:text-[var(--ink-primary)] group-hover:opacity-100'
              }`}
            >
              {section.index}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
