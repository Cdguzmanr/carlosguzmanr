import { useCallback } from 'react';

/**
 * Returns a stable callback that scrolls the window to the top.
 * Trigger from AnimatePresence `onExitComplete` so scroll position
 * resets only after the outgoing route finishes its exit transition.
 */
export const useScrollToTop = () => {
  return useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);
};