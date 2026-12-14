import '@testing-library/jest-dom';

// Polyfill ligero para window.scrollTo y ResizeObserver en entorno JSDOM
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: () => {},
});

if (typeof window.ResizeObserver === 'undefined') {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;
}
