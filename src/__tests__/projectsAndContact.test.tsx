import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../context/LanguageContext';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ProjectDrawer } from '../components/sections/ProjectDrawer';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ContactSection } from '../components/sections/ContactSection';

describe('ProjectsSection, ProjectDrawer, SkillsSection, and ContactSection', () => {
  it('renders all 3 featured projects and selects a project when clicked', async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();

    render(
      <LanguageProvider>
        <ProjectsSection onSelectProject={onSelectProject} />
      </LanguageProvider>
    );

    expect(
      screen.getByText(/Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Multi-Agent End-to-End Workspace Platform/i)).toBeInTheDocument();
    expect(screen.getByText(/ITOJ — AI-Guided Online Judge/i)).toBeInTheDocument();

    const inspectButtons = screen.getAllByRole('button', { name: /Inspect Case Study/i });
    expect(inspectButtons).toHaveLength(3);

    await user.click(inspectButtons[0]);
    expect(onSelectProject).toHaveBeenCalledWith(PORTFOLIO_DATA.projects[0]);
  });

  it('displays full case study inside ProjectDrawer and closes on Escape or close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <LanguageProvider>
        <ProjectDrawer project={PORTFOLIO_DATA.projects[0]} onClose={onClose} />
      </LanguageProvider>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Context & Challenge/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Close case study/i }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('renders all 4 architectural skill columns visibly in SkillsSection', () => {
    const { container } = render(
      <LanguageProvider>
        <SkillsSection />
      </LanguageProvider>
    );

    const columns = container.querySelectorAll<HTMLElement>('[data-skill-column]');
    expect(columns).toHaveLength(4);
    columns.forEach((col) => {
      expect(col.style.opacity).not.toBe('0');
    });
    expect(screen.getByText('Frontend & Creative Web')).toBeInTheDocument();
    expect(screen.getByText('AI / LLM & Research')).toBeInTheDocument();
  });

  it('copies email cleanly even when navigator.clipboard is unavailable', async () => {
    const user = userEvent.setup();
    const originalClipboard = navigator.clipboard;
    const originalExecCommand = document.execCommand;
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    document.execCommand = vi.fn().mockReturnValue(true);

    render(
      <LanguageProvider>
        <ContactSection onScrollTop={vi.fn()} />
      </LanguageProvider>
    );

    await user.click(screen.getByRole('button', { name: /Copy Email/i }));
    expect(screen.getByText(/Email Copied!/i)).toBeInTheDocument();

    Object.defineProperty(navigator, 'clipboard', { value: originalClipboard, configurable: true });
    document.execCommand = originalExecCommand;
  });
});
