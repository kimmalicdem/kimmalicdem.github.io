import type { CSSProperties, ReactNode } from 'react';
import type { KeyFigure } from '../types';

const SQUARES = 100;

function Bar({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-11 shrink-0 text-[13px] leading-none text-ink-muted">{label}</span>
      <div className="relative h-3 flex-1">{children}</div>
    </div>
  );
}

/**
 * The small chart under a key figure. Bars share a zero baseline and one scale, so their
 * lengths are true to the figure. It is hidden from assistive tech because the sentence
 * beside it says the same thing.
 */
export default function FigureChart({ chart }: { chart: KeyFigure['chart'] }) {
  if (chart.kind === 'count') {
    return (
      <div aria-hidden="true">
        <p className="text-[13px] leading-snug text-ink-muted">{chart.measure}</p>
        <div className="mt-2.5 grid grid-cols-[repeat(25,minmax(0,1fr))] gap-[2px]">
          {Array.from({ length: SQUARES }, (_, n) => (
            <span
              key={n}
              style={{ '--n': n } as CSSProperties}
              className="count-square aspect-square rounded-[1px] bg-accent"
            />
          ))}
        </div>
      </div>
    );
  }

  const { before, after, afterMax } = chart;
  const scale = Math.max(before, after, afterMax ?? 0);
  const pct = (n: number) => `${(n / scale) * 100}%`;
  const vars = {
    '--from': pct(before),
    '--to': pct(after),
    '--to-max': pct(afterMax ?? after),
  } as CSSProperties;

  return (
    <div aria-hidden="true" style={vars}>
      <p className="text-[13px] leading-snug text-ink-muted">{chart.measure}</p>
      <div className="mt-2.5 space-y-2">
        <Bar label="Before">
          <div className="absolute inset-y-0 left-0 rounded-r-[4px] bg-[#868A90]" style={{ width: pct(before) }} />
        </Bar>
        <Bar label="After">
          {afterMax !== undefined && <div className="change-range absolute inset-0 bg-accent/35" />}
          <div className="change-fill absolute inset-0 bg-accent" />
        </Bar>
      </div>
    </div>
  );
}
