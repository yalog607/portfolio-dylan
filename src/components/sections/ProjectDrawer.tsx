import { useEffect } from 'react';
import { ArrowUpRight, FileText, Github, Globe, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_DATA, type ProjectDiagramId, type ProjectItem } from '../../data/portfolio';
import { HallucinationDiagram } from '../diagrams/HallucinationDiagram';
import { MultiAgentDiagram } from '../diagrams/MultiAgentDiagram';
import { ItojDiagram } from '../diagrams/ItojDiagram';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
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

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { drawerLabels } = PORTFOLIO_DATA.projectsSection;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--ink-primary)]/35 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over Editorial Case Study Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-drawer)]"
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-tech rounded-full bg-[var(--ink-primary)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--bg-surface)]">
              {project.number}
            </span>
            <span className="font-tech text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-cobalt)] uppercase">
              {t(project.category)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(drawerLabels.close)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="space-y-8 px-6 py-7 sm:px-8 sm:py-9">
          <div>
            <span className="font-tech text-xs text-[var(--ink-muted)]">{project.year}</span>
            <h2
              id="drawer-project-title"
              className="font-editorial mt-2 text-3xl leading-[1.12] font-medium text-[var(--ink-primary)] sm:text-4xl"
            >
              {t(project.title)}
            </h2>
            <p className="font-editorial mt-2 text-lg text-[var(--accent-cobalt)] italic">
              {t(project.subtitle)}
            </p>
          </div>

          {renderDiagram(project.diagram)}

          {/* Problem / Context */}
          <section className="space-y-2 border-t border-[var(--border-hairline)] pt-6">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-vermilion)] uppercase">
              {t(drawerLabels.problem)}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              {t(project.problem)}
            </p>
          </section>

          {/* Architecture */}
          <section className="space-y-2 border-t border-[var(--border-hairline)] pt-6">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
              {t(drawerLabels.architecture)}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              {t(project.architecture)}
            </p>
          </section>

          {/* Key Contributions */}
          <section className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
              {t(drawerLabels.highlights)}
            </h3>
            <ul className="space-y-3">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  <span className="font-tech mt-0.5 text-[11px] font-semibold text-[var(--accent-cobalt)]">
                    0{idx + 1}
                  </span>
                  <span>{t(bullet)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              {t(drawerLabels.stack)}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1 text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Artifacts & Links */}
          <section className="space-y-3 border-t border-[var(--border-hairline)] pt-6 pb-4">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              {t(drawerLabels.links)}
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => {
                    if (link.href.startsWith('#')) onClose();
                  }}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt)]"
                >
                  {link.kind === 'paper' && <FileText className="h-3.5 w-3.5" />}
                  {link.kind === 'github' && <Github className="h-3.5 w-3.5" />}
                  {link.kind === 'live' && <Globe className="h-3.5 w-3.5" />}
                  <span>{t(link.label)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
