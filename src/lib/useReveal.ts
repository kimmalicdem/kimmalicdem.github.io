import { useLayoutEffect, type CSSProperties } from 'react';

/**
 * Marks every [data-reveal] element with `data-seen` the first time it scrolls into
 * view; motion.css does the rest. Call once, from App. It only knows about elements
 * present on first render, so don't put data-reveal on anything mounted later.
 */
export function useReveal() {
  // Layout effect: the hidden starting state must apply before the first paint.
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    const pending = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-seen])')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // Reveal everything before it too, so jumping down the page (End key, a nav
          // link) doesn't leave blank sections to animate in on the way back up.
          const index = pending.indexOf(entry.target as HTMLElement);
          pending.splice(0, index + 1).forEach((el) => {
            el.dataset.seen = '';
            observer.unobserve(el);
          });
        });
      },
      { rootMargin: '0px 0px -12% 0px' }
    );

    pending.forEach((el) => observer.observe(el));
    root.classList.add('reveal-ready');

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);
}

/** Inline style that staggers an entrance or reveal. */
export function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}
