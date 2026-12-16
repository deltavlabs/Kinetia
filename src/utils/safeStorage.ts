/**
 * Safely resolves a Storage instance without throwing in restricted browser contexts
 * (e.g., Safari Private Mode, cross-origin sandboxed iframes, or disabled cookies).
 */
export function getSafeLocalStorage(storage?: Storage): Storage | undefined {
  if (storage) return storage;
  if (typeof window === 'undefined') return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}
