import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  ScrollTrigger.killAll();
  cleanup();
  window.localStorage.clear();
});

// Provide matchMedia stub for jsdom
if (typeof window !== 'undefined' && !window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

// Provide ResizeObserver stub for jsdom
if (typeof window !== 'undefined' && !window.ResizeObserver) {
  window.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

// Stub scrollTo and canvas getContext in jsdom to keep test output pristine
if (typeof window !== 'undefined') {
  window.scrollTo = vi.fn();
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null);
}
