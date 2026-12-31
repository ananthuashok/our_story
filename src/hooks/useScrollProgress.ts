import { useEffect, useRef } from 'react';

/**
 * Sets a live CSS custom property `--scroll-p` in [-1, 1] on the target element
 * as it passes through the viewport, driving GPU-composited scroll-linked
 * background parallax and color transitions cleanly on both desktop and mobile.
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.setProperty('--scroll-p', '0');
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh;
      const raw = (vh - rect.top) / total; // 0 entering bottom -> 1 exiting top
      const clamped = Math.max(0, Math.min(1, raw));
      const centered = clamped * 2 - 1; // -1 -> 0 -> +1
      el.style.setProperty('--scroll-p', centered.toFixed(4));
      el.style.setProperty('--scroll-01', clamped.toFixed(4));
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return ref;
}
