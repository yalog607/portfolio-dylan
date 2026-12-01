import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App end-to-end integration', () => {
  it('renders Dylan Nguyen portfolio in English by default and switches smoothly to Vietnamese and back', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Dylan Nguyen/i);
    expect(
      screen.getByText(/Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection/i)
    ).toBeInTheDocument();

    // Switch to Vietnamese
    const switchToVi = screen.getByRole('button', { name: /Switch language to Vietnamese/i });
    await user.click(switchToVi);

    expect(document.documentElement.lang).toBe('vi');
    expect(
      screen.getByText(/Phát hiện và giải thích ảo giác trong câu trả lời của mô hình ngôn ngữ lớn tiếng Việt/i)
    ).toBeInTheDocument();

    // Switch back to English
    const switchToEn = screen.getByRole('button', { name: /Chuyển ngôn ngữ sang Tiếng Anh/i });
    await user.click(switchToEn);
    expect(document.documentElement.lang).toBe('en');
  });

  it('opens a project case-study drawer and closes it on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const inspectButtons = screen.getAllByRole('button', { name: /Inspect Case Study/i });
    await user.click(inspectButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('copies email in the Contact section and displays confirmation feedback', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);
    await user.click(screen.getByRole('button', { name: /Copy Email/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Email Copied!/i)).toBeInTheDocument();
  });
});
