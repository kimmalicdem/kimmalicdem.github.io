import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives a pinned, one-item-per-scroll-step section. `trackRef` goes on the tall outer
 * element and `stageRef` on the sticky one inside it; the CSS decides when the track is
 * taller than the stage. Where it isn't (small screens, reduced motion, print) there is
 * nothing to step through and the items simply stack.
 *
 * Scrolling stays native: this only reads the position, it never takes it over.
 */
export function usePinnedSteps(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return null;
    const step = (track.offsetHeight - stage.offsetHeight) / (count - 1);
    if (!(step > 1)) return null;
    const pinnedAt = parseFloat(getComputedStyle(stage).top) || 0;
    return { step, scrolled: pinnedAt - track.getBoundingClientRect().top };
  }, [count]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (m) setActive(Math.min(count - 1, Math.max(0, Math.round(m.scrolled / m.step))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [count, measure]);

  /** Scrolls the page to the point where item `i` is showing. */
  const goTo = useCallback(
    (i: number) => {
      const m = measure();
      if (m) window.scrollBy({ top: i * m.step - m.scrolled });
    },
    [measure]
  );

  return { trackRef, stageRef, active, goTo };
}
