import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PORTFOLIO_DATA, type ProjectItem } from './data/portfolio';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useActiveSection } from './hooks/useActiveSection';
import { AttentionFieldCanvas } from './components/background/AttentionFieldCanvas';
import { SignalConduit } from './components/motion/SignalConduit';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { DomainMarquee } from './components/sections/DomainMarquee';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ProjectDrawer } from './components/sections/ProjectDrawer';
import { SkillsSection } from './components/sections/SkillsSection';
import { ContactSection } from './components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

function PortfolioShell() {
  const { lang } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionIds = useMemo(() => PORTFOLIO_DATA.sections.map((s) => s.id), []);
  const { activeSection, scrollProgress } = useActiveSection(sectionIds);
  const { scrollTo } = useSmoothScroll(Boolean(selectedProject) || mobileMenuOpen);

  // Recalculate ScrollTrigger geometry when bilingual text lengths change or web fonts settle
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const fontsReady = document.fonts?.ready;
    if (fontsReady) {
      fontsReady.then(() => ScrollTrigger.refresh());
    }
    return () => cancelAnimationFrame(rafId);
  }, [lang]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)]">
      {/* Instant Living Architectural & AI Attention Canvas Background */}
      <AttentionFieldCanvas />

      {/* Subtle Paper Grain Overlay */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Sticky Editorial Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={(id) => scrollTo(id)}
        onMenuOpenChange={setMobileMenuOpen}
      />

      {/* Continuous Scroll-Scrubbed Architectural Signal Conduit */}
      <SignalConduit
        sections={PORTFOLIO_DATA.sections}
        activeSection={activeSection}
        progress={scrollProgress}
        onNavigate={(id) => scrollTo(id)}
      />

      {/* Sequential Editorial Flow (01 -> 06) */}
      <main className="relative z-10">
        <HeroSection onNavigate={(id) => scrollTo(id)} />
        <AboutSection />
        <ExperienceSection />
        <DomainMarquee />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
      </main>

      <ContactSection onScrollTop={() => scrollTo(0)} />

      {/* Interactive Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
