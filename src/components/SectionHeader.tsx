import type { ReactNode } from 'react';
import { delay } from '../lib/useReveal';

interface SectionHeaderProps {
  titleId: string;
  title: string;
  intro?: ReactNode;
  tone?: 'light' | 'dark';
}

/**
 * The section opener used across the page: a heavy top rule, the title on the
 * left and a short framing paragraph on the right, like a chapter in a report.
 */
export default function SectionHeader({ titleId, title, intro, tone = 'light' }: SectionHeaderProps) {
  const dark = tone === 'dark';
  return (
    <header
      data-reveal="section"
      className="relative grid gap-4 pt-[22px] lg:grid-cols-12 lg:gap-10"
    >
      {/* The top rule is its own element so it can draw in from the left. */}
      <span
        aria-hidden="true"
        className={`section-rule absolute inset-x-0 top-0 origin-left border-t-2 ${
          dark ? 'border-paper' : 'border-ink'
        }`}
      />
      <h2
        id={titleId}
        className="font-serif text-[2.25rem] font-normal leading-[1.08] tracking-[-0.01em] lg:col-span-5 lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {intro && (
        <div
          style={delay(80)}
          className={`max-w-[38rem] text-[17px] leading-relaxed lg:col-span-7 lg:pt-2.5 ${
            dark ? 'text-paper/75' : 'text-ink-soft'
          }`}
        >
          {intro}
        </div>
      )}
    </header>
  );
}
