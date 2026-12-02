import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../context/LanguageContext';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { DomainMarquee } from '../components/sections/DomainMarquee';
import { HallucinationDiagram } from '../components/diagrams/HallucinationDiagram';
import { MultiAgentDiagram } from '../components/diagrams/MultiAgentDiagram';
import { ItojDiagram } from '../components/diagrams/ItojDiagram';

describe('ExperienceSection, DomainMarquee, and AI Architecture Diagrams', () => {
  it('renders ExperienceSection with Kmin Academy Tech Lead & Team Leader', () => {
    render(
      <LanguageProvider>
        <ExperienceSection />
      </LanguageProvider>
    );

    expect(screen.getByText('Kmin Academy')).toBeInTheDocument();
    expect(screen.getByText(/Tech Lead & Team Leader/i)).toBeInTheDocument();
  });

  it('renders DomainMarquee with key Fullstack and AI keywords', () => {
    render(<DomainMarquee />);
    expect(screen.getAllByText(/VIETNAMESE LLM HALLUCINATION DETECTION/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/ITOJ ONLINE JUDGE/i).length).toBeGreaterThan(0);
  });

  it('renders all three custom accessible SVG project architecture diagrams including the B1-B8 hallucination pipeline', () => {
    render(
      <LanguageProvider>
        <HallucinationDiagram />
        <MultiAgentDiagram />
        <ItojDiagram />
      </LanguageProvider>
    );

    const diagrams = screen.getAllByRole('img');
    expect(diagrams).toHaveLength(3);
    expect(screen.getByText('B1')).toBeInTheDocument();
    expect(screen.getByText('Claim Extraction')).toBeInTheDocument();
    expect(screen.getByText('PhoBERT / XLM-R')).toBeInTheDocument();
    expect(screen.getByText('B8 · FINAL')).toBeInTheDocument();
    expect(screen.getByText('ViHallu Verdict')).toBeInTheDocument();
  });
});
