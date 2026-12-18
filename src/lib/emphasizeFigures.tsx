import type { ReactNode } from 'react';

// Matches result figures inside a sentence: 30%, 40–50%, 30–50, 10K+, 20%.
const FIGURE = /(\d+(?:[.,]\d+)?(?:[–-]\d+(?:[.,]\d+)?)?(?:K\+|%|\+))|(\b\d+–\d+\b)/g;

/** Sets the numbers in a resume bullet in the ink color so results scan first. */
export function emphasizeFigures(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(FIGURE)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <strong key={start} className="font-semibold text-ink">
        {match[0]}
      </strong>
    );
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
