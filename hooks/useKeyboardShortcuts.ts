import { useEffect } from 'react';

interface Handlers {
  onSearch: () => void;
  onTutor: () => void;
  onTheme: () => void;
  onHelp: () => void;
  onEscape: () => void;
}

export function useKeyboardShortcuts(handlers: Handlers) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handlers.onSearch();
        return;
      }
      if (e.key === 'Escape') {
        handlers.onEscape();
        return;
      }
      if (typing) return;

      if (e.key.toLowerCase() === 't') handlers.onTutor();
      if (e.key.toLowerCase() === 'd') handlers.onTheme();
      if (e.key === '?') handlers.onHelp();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers]);
}
