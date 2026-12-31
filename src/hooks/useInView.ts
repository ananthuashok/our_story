import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useInView<T extends HTMLElement>({
  threshold = 0.01,
  rootMargin = '0px 0px 80px 0px',
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const revealIfReached = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return;

    let disposed = false;
    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      observer.disconnect();
      window.removeEventListener('scroll', onCheck);
      window.removeEventListener('scrollend', onCheck);
      window.removeEventListener('resize', onCheck);
      window.removeEventListener('keydown', onKeyJump);
    };

    const onCheck = () => {
      if (revealIfReached()) cleanup();
    };

    const onKeyJump = (event: KeyboardEvent) => {
      if (event.key === 'End' || event.key === 'PageDown') {
        window.setTimeout(onCheck, 120);
        window.setTimeout(onCheck, 650);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 80) {
            setIsVisible(true);
            cleanup();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    window.addEventListener('scroll', onCheck, { passive: true });
    window.addEventListener('scrollend', onCheck, { passive: true });
    window.addEventListener('resize', onCheck, { passive: true });
    window.addEventListener('keydown', onKeyJump);

    return cleanup;
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}
