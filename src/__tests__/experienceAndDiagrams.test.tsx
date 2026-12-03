import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../context/LanguageContext';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { DomainMarquee } from '../components/sections/DomainMarquee';
import { HallucinationDiagram } from '../components/diagrams/HallucinationDiagram';
import { MultiAgentDiagram } from '../components/diagrams/MultiAgentDiagram';
import { ItojDiagram } from '../components/diagrams/ItojDiagram';

describe('ExperienceSection, DomainMarquee, and AI Architecture Diagrams', () => {
  it('renders ExperienceSection with Kmin Academy Software Engineer & Team Leader', () => {
    render(
      <LanguageProvider>
        <ExperienceSection />
      </LanguageProvider>
    );

    expect(screen.getByText('Kmin Academy')).toBeInTheDocument();
    expect(screen.getByText(/Software Engineer & Team Leader/i)).toBeInTheDocument();
  });

  it('renders DomainMarquee with key Fullstack and AI keywords', () => {
    render(<DomainMarquee />);
    expect(screen.getAllByText(/VIETNAMESE LLM HALLUCINATION DETECTION/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/ITOJ ONLINE JUDGE/i).length).toBeGreaterThan(0);
  });

  it('renders all three interactive 3D project visual stages with accessible images and key telemetry', () => {
    render(
      <LanguageProvider>
        <HallucinationDiagram />
        <MultiAgentDiagram />
        <ItojDiagram />
      </LanguageProvider>
    );

    const visuals = screen.getAllByRole('img');
    expect(visuals).toHaveLength(3);
    expect(screen.getByText('STEPS 1–2')).toBeInTheDocument();
    expect(screen.getByText(/Claim Extraction/i)).toBeInTheDocument();
    expect(screen.getByText('PhoBERT / XLM-R')).toBeInTheDocument();
    expect(screen.getByText('STEP 8')).toBeInTheDocument();
    expect(screen.getByText('ViHallu Verdict')).toBeInTheDocument();
    expect(screen.queryByText(/B1|B8/)).not.toBeInTheDocument();
    expect(screen.getByText('Planner Task DAG')).toBeInTheDocument();
    expect(screen.getByText('Socratic Hints')).toBeInTheDocument();
  });
});
