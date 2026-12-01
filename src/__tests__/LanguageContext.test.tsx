import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

function LanguageProbe() {
  const { lang, toggleLang, setLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="label">{t({ en: 'Hello English', vi: 'Xin chào Tiếng Việt' })}</span>
      <button onClick={toggleLang}>Toggle</button>
      <button onClick={() => setLang('vi')}>Set VI</button>
      <button onClick={() => setLang('en')}>Set EN</button>
    </div>
  );
}

describe('LanguageContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = '';
  });

  it('defaults to English and sets document.documentElement.lang to "en"', () => {
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('label')).toHaveTextContent('Hello English');
    expect(document.documentElement.lang).toBe('en');
  });

  it('toggles between English and Vietnamese and persists to localStorage', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('lang')).toHaveTextContent('vi');
    expect(screen.getByTestId('label')).toHaveTextContent('Xin chào Tiếng Việt');
    expect(document.documentElement.lang).toBe('vi');
    expect(window.localStorage.getItem('dylan-portfolio-lang')).toBe('vi');

    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('falls back safely to English when localStorage contains an invalid value', () => {
    window.localStorage.setItem('dylan-portfolio-lang', 'fr');
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
  });

  it('falls back safely to English when localStorage throws', () => {
    const getItemSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage disabled');
    });
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    getItemSpy.mockRestore();
  });
});
