import { useState } from 'react';
import { keyFigures } from '../data/portfolio';
import type { KeyFigure } from '../types';
import FigureChart from './FigureChart';

/** Border classes for a 2-column (mobile) / 4-column (desktop) figure grid. */
function cellClass(i: number) {
  const mobile = [i % 2 === 1 ? 'border-l pl-5' : 'pr-5', i >= 2 ? 'border-t' : ''];
  const desktop = ['lg:border-t-0', i > 0 ? 'lg:border-l lg:pl-6' : 'lg:pl-0', 'lg:pr-6'];
  return [...mobile, ...desktop].join(' ');
}

function Figure({ figure, index }: { figure: KeyFigure; index: number }) {
  // Changing the key remounts the chart, which replays its animation.
  const [replays, setReplays] = useState(0);

  return (
    <li
      onPointerEnter={(e) => e.pointerType === 'mouse' && setReplays((n) => n + 1)}
      // Subgrid keeps titles, numbers, charts, and captions aligned across the row.
      className={`figure row-span-5 grid grid-rows-subgrid border-rule py-7 ${cellClass(index)}`}
    >
      <h3 className="font-serif text-[1.3rem] font-normal leading-snug">{figure.strength}</h3>
      <p
        data-reveal="value"
        className="mt-3 overflow-hidden whitespace-nowrap text-[clamp(1.85rem,9.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[3.25rem] lg:text-[2.75rem] xl:text-[3.25rem]"
      >
        <span className="block">{figure.value}</span>
      </p>
      <div data-reveal="chart" className="mt-4">
        <div key={replays} className={replays > 0 ? 'chart-replay' : undefined}>
          <FigureChart chart={figure.chart} />
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-snug text-ink-soft">{figure.label}</p>
      <p className="meta mt-4">{figure.source}</p>
    </li>
  );
}

export default function KeyFigures() {
  return (
    <section aria-labelledby="figures-title" className="mt-16 lg:mt-20">
      <h2 id="figures-title" className="border-t-2 border-ink pt-3 text-[15px] font-semibold">
        Measured results
      </h2>
      <ul className="figures mt-1 grid grid-cols-2 border-b border-rule lg:grid-cols-4">
        {keyFigures.map((figure, i) => (
          <Figure key={figure.value} figure={figure} index={i} />
        ))}
      </ul>
    </section>
  );
}
