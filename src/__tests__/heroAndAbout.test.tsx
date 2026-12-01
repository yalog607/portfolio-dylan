import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../context/LanguageContext';
import { Navbar } from '../components/sections/Navbar';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';

describe('Navbar, HeroSection, and AboutSection', () => {
  it('renders Navbar in EN by default, switches to VI, and closes mobile menu on Escape', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    const onMenuOpenChange = vi.fn();

    render(
      <LanguageProvider>
        <Navbar
          activeSection="hero"
          onNavigate={onNavigate}
          onMenuOpenChange={onMenuOpenChange}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('DN.')).toBeInTheDocument();
    const langToggle = screen.getByRole('button', { name: /switch language/i });
    expect(langToggle).toHaveAttribute('data-lang', 'en');

    await user.click(langToggle);
    expect(screen.getByRole('button', { name: /chuyển ngôn ngữ/i })).toHaveAttribute('data-lang', 'vi');

    const menuButton = screen.getByRole('button', { name: /menu/i });
    await user.click(menuButton);
    expect(onMenuOpenChange).toHaveBeenCalledWith(true);

    await user.keyboard('{Escape}');
    expect(onMenuOpenChange).toHaveBeenCalledWith(false);
  });

  it('renders HeroSection with Dylan Nguyen and primary CTA controls', () => {
    render(
      <LanguageProvider>
        <HeroSection onNavigate={vi.fn()} />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Dylan Nguyen/i);
    expect(screen.getByRole('button', { name: /Explore Selected Work/i })).toBeInTheDocument();
  });

  it('renders AboutSection with word-level ink spans and 3 engineering pillars', () => {
    const { container } = render(
      <LanguageProvider>
        <AboutSection />
      </LanguageProvider>
    );

    const words = container.querySelectorAll('[data-ink-word]');
    expect(words.length).toBeGreaterThan(10);
    expect(container.querySelectorAll('[data-pillar-card]')).toHaveLength(3);
  });
});
