import { useEffect } from 'react';

const REVEAL_SELECTOR = '.rv, .rv-left, .rv-clip';

/** Adds `is-in` to reveal elements as they scroll into view (once). */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    // Fully clipped elements never "intersect", so clip reveals are triggered by their parent.
    const targets = new Map<Element, HTMLElement[]>();
    els.forEach((el) => {
      const t = el.classList.contains('rv-clip') && el.parentElement ? el.parentElement : el;
      targets.set(t, [...(targets.get(t) || []), el]);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (targets.get(entry.target) || []).forEach((el) => el.classList.add('is-in'));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((_, t) => io.observe(t));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Calls back with scroll progress (0–1) and scrollY, throttled to animation frames. */
export function useScroll(onScroll: (progress: number, y: number) => void) {
  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      onScroll(max > 0 ? window.scrollY / max : 0, window.scrollY);
    };
    const handler = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    run();
    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
