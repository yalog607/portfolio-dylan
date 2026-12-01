import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA, type ProjectDiagramId, type ProjectItem } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { HallucinationDiagram } from '../diagrams/HallucinationDiagram';
import { MultiAgentDiagram } from '../diagrams/MultiAgentDiagram';
import { ItojDiagram } from '../diagrams/ItojDiagram';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function renderDiagram(id: ProjectDiagramId) {
  switch (id) {
    case 'hallucination':
      return <HallucinationDiagram />;
    case 'multi-agent':
      return <MultiAgentDiagram />;
    case 'itoj':
      return <ItojDiagram />;
  }
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Editorial Stacking Plate Choreography
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-project-plate]', root);
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        const nextCard = cards[index + 1];
        gsap.to(card, {
          scale: 0.955,
          opacity: 0.62,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: 'top 22%',
            scrub: true,
          },
        });
      });
    });

    // Tablet & Phone (< 1024px): Smooth sequential scroll reveals without sticky locking
    mm.add('(max-width: 1023px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-project-plate]', root);
      cards.forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, [reducedMotion, lang]);

  return (
    <section id="projects" ref={sectionRef} className="relative z-10 py-24 sm:py-28 lg:py-36">
      <div className="editorial-shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-cobalt)] uppercase">
              {t(PORTFOLIO_DATA.projectsSection.eyebrow)}
            </span>
            <h2
              className="font-editorial mt-4 font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
              style={{ fontSize: 'var(--text-section)', lineHeight: 1.06 }}
            >
              {t(PORTFOLIO_DATA.projectsSection.heading)}
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-5">
            {t(PORTFOLIO_DATA.projectsSection.intro)}
          </p>
        </div>

        {/* Stacking Editorial Project Plates */}
        <div className="mt-14 space-y-8 lg:mt-20 lg:space-y-12">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <article
              key={project.id}
              data-project-plate
              style={{
                top: `calc(6.25rem + ${index * 1.25}rem)`,
                zIndex: 10 + index,
              }}
              className="group relative rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition-colors duration-300 hover:border-[var(--accent-cobalt)]/55 sm:p-8 lg:sticky lg:p-10"
            >
              {/* Plate Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-tech inline-flex h-7 items-center rounded-full bg-[var(--ink-primary)] px-3 text-[11px] font-semibold text-[var(--bg-surface)]">
                    {project.number}
                  </span>
                  <span className="font-tech text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-cobalt)] uppercase">
                    {t(project.category)}
                  </span>
                </div>
                <span className="font-tech text-xs text-[var(--ink-muted)]">
                  {project.year}
                </span>
              </div>

              {/* Plate Body Split */}
              <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
                  <div>
                    <h3 className="font-editorial text-2xl leading-[1.16] font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl">
                      {t(project.title)}
                    </h3>
                    <p className="font-editorial mt-2 text-base text-[var(--accent-cobalt)] italic sm:text-lg">
                      {t(project.subtitle)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                      {t(project.summary)}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap gap-x-6 gap-y-3 border-y border-[var(--border-hairline)] py-4 sm:grid sm:grid-cols-3 sm:gap-3">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="min-w-0">
                        <div className="font-editorial text-base font-semibold text-[var(--ink-primary)] sm:text-xl">
                          {metric.value}
                        </div>
                        <div className="font-tech mt-0.5 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                          {t(metric.label)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack & Action */}
                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group/btn inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--bg-surface)] transition-all hover:border-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt)]"
                    >
                      <span>{t(PORTFOLIO_DATA.projectsSection.inspectCta)}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Live Animated Architectural Schematic */}
                <div className="lg:col-span-6">
                  {renderDiagram(project.diagram)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
