import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from 'lucide-react';
import type { ProjectImage } from '../types';

interface SlideshowProps {
  slides: ProjectImage[];
  /** Accessible name, e.g. "Comp Builder walkthrough". */
  label: string;
  /** Holds the slideshow still, e.g. while a lightbox is open over it. */
  paused: boolean;
  onOpen: (index: number) => void;
}

const controlClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-ink/25 transition-colors hover:border-ink/70 disabled:opacity-35 disabled:hover:border-ink/25';

/**
 * A walkthrough of slides in a native scroll-snap track, so swiping, trackpads, and
 * keyboard focus all work without custom gesture code. While it is on screen it plays
 * through once and stops; any manual navigation stops it too. The timer is the CSS
 * animation on the progress line (motion.css), so pausing that line pauses the show, and
 * with reduced motion it never starts.
 */
export default function Slideshow({ slides, label, paused, onOpen }: SlideshowProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  /** Slide a scripted scroll is heading for, so slides it passes don't flash as active. */
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const last = slides.length - 1;
  const held = paused || !inView || hovered || focused;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.5 }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.current = index;
    setActive(index);
    track.scrollTo({ left: index * track.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  }

  /** Manual navigation: the visitor has taken over, so stop advancing. */
  function choose(index: number) {
    setPlaying(false);
    goTo(index);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (target.current !== null) {
      if (index === target.current) target.current = null;
      return;
    }
    setActive(index);
  }

  function handleSwipe() {
    target.current = null;
    setPlaying(false);
  }

  function togglePlay() {
    if (!playing && active === last) goTo(0);
    setPlaying(!playing);
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="grid gap-8 lg:grid-cols-12 lg:gap-10"
    >
      <div className="hidden lg:col-span-4 lg:block print:hidden">
        <h4 className="text-[14px] font-semibold">What it does</h4>
        <ol className="mt-2 border-t border-rule">
          {slides.map((slide, i) => (
            <li key={slide.src}>
              <button
                type="button"
                onClick={() => choose(i)}
                aria-current={active === i ? 'true' : undefined}
                className={`relative flex w-full items-baseline gap-3 border-b border-rule py-3 text-left text-[16px] leading-snug transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-out ${
                  active === i ? 'text-ink' : 'text-ink-muted after:scale-x-0 hover:text-ink'
                }`}
              >
                <span className="font-mono text-[13px]">{i + 1}</span>
                {slide.caption}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="min-w-0 lg:col-span-8">
        <ul
          ref={trackRef}
          onScroll={handleScroll}
          onTouchStart={handleSwipe}
          onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && handleSwipe()}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
          className="slideshow-track flex aspect-[16/10] snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-[#0A0C0E]"
        >
          {slides.map((slide, i) => (
            <li
              key={slide.src}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${slide.caption}`}
              className="shrink-0 basis-full snap-start snap-always"
            >
              <button
                type="button"
                onClick={() => onOpen(i)}
                className="group relative block h-full w-full cursor-zoom-in outline-offset-[-4px]"
                aria-label={`Enlarge slide ${i + 1}: ${slide.caption}`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1920}
                  height={1200}
                  // Lazy until the slideshow is reached, then load the rest so no slide
                  // arrives blank.
                  loading={seen ? 'eager' : 'lazy'}
                  className="h-full w-full object-contain"
                />
                <span className="pointer-events-none absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-[3px] bg-paper px-2.5 py-1.5 text-[13px] font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:inline-flex print:hidden">
                  <Maximize2 size={13} aria-hidden="true" /> Enlarge
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Time left on this slide. Its animation ending is what advances the show. */}
        <div className="h-0.5 bg-rule" aria-hidden="true">
          {playing && (
            <div
              key={active}
              data-held={held}
              onAnimationEnd={() => (active < last ? goTo(active + 1) : setPlaying(false))}
              className="slide-timer h-full origin-left bg-accent motion-reduce:hidden"
            />
          )}
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8 print:hidden">
          {/* Captions share one grid cell, so the tallest sets the height and nothing jumps. */}
          <div className="grid" aria-live={playing ? 'off' : 'polite'}>
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                className={`col-start-1 row-start-1 max-w-[34rem] transition-opacity duration-300 ${
                  active === i ? 'opacity-100' : 'invisible opacity-0'
                }`}
              >
                <p className="text-[16px] font-semibold">{slide.caption}</p>
                <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{slide.description}</p>
              </div>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="meta mr-2 tabular-nums">
              {active + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={togglePlay}
              className={`${controlClass} motion-reduce:hidden`}
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => choose(active - 1)}
              disabled={active === 0}
              className={controlClass}
              aria-label="Previous slide"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => choose(active + 1)}
              disabled={active === last}
              className={controlClass}
              aria-label="Next slide"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
