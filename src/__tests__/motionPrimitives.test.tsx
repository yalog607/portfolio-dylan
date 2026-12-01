import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../context/LanguageContext';
import { AttentionFieldCanvas } from '../components/background/AttentionFieldCanvas';
import { SignalConduit } from '../components/motion/SignalConduit';
import { MagneticButton } from '../components/motion/MagneticButton';
import { PORTFOLIO_DATA } from '../data/portfolio';

describe('Motion primitives and living background', () => {
  it('mounts AttentionFieldCanvas with aria-hidden and cleans up gracefully when 2D context is null', () => {
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const { container, unmount } = render(<AttentionFieldCanvas />);
    const canvas = container.querySelector('canvas');

    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(() => unmount()).not.toThrow();
    getContextSpy.mockRestore();
  });

  it('renders SignalConduit with all 6 waypoints and highlights active section', () => {
    const onNavigate = vi.fn();
    render(
      <LanguageProvider>
        <SignalConduit
          sections={PORTFOLIO_DATA.sections}
          activeSection="projects"
          progress={0.62}
          onNavigate={onNavigate}
        />
      </LanguageProvider>
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(6);

    const activeNode = buttons.find((b) => b.getAttribute('data-section') === 'projects');
    expect(activeNode).toHaveAttribute('data-active', 'true');
  });

  it('renders MagneticButton as interactive button and invokes click handler', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<MagneticButton onClick={handleClick}>Explore Work</MagneticButton>);

    await user.click(screen.getByRole('button', { name: 'Explore Work' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
