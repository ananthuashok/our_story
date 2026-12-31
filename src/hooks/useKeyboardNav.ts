import { useEffect } from 'react';

interface KeyboardNavHandlers {
  active: boolean;
  onEscape?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function useKeyboardNav({ active, onEscape, onPrev, onNext }: KeyboardNavHandlers) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && onEscape) {
        onEscape();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, onEscape, onPrev, onNext]);
}
