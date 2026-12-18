import type { ReactNode } from 'react';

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
      className={`grid gap-4 border-t-2 pt-5 lg:grid-cols-12 lg:gap-10 ${
        dark ? 'border-paper' : 'border-ink'
      }`}
    >
      <h2
        id={titleId}
        className="font-serif text-[2.25rem] font-normal leading-[1.08] tracking-[-0.01em] lg:col-span-5 lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {intro && (
        <div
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
