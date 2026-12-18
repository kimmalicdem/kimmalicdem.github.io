import type { ScoreCategory } from '../types';
import { delay } from '../lib/useReveal';

interface ScoreChartProps {
  rows: ScoreCategory[];
}

/**
 * Points-per-category chart, built as a real table so it is its own table view.
 * All bars share one scale (the largest category max), so the track length shows
 * how much each category is worth and the fill shows what the composition scored.
 */
export default function ScoreChart({ rows }: ScoreChartProps) {
  const scale = Math.max(...rows.map((r) => r.max));
  const total = rows.reduce((sum, r) => sum + r.score, 0);
  const totalMax = rows.reduce((sum, r) => sum + r.max, 0);

  return (
    <table className="w-full border-collapse text-[15px]">
      <caption className="pb-4 text-left">
        <span className="block text-[16px] font-semibold text-ink">How the Comp Score is built</span>
        <span className="mt-1 block text-[14px] leading-snug text-ink-muted">
          Points available per category (track) and what FNATIC’s Bind lineup scored (fill).
        </span>
      </caption>
      <thead>
        <tr className="border-b border-rule text-[13px] text-ink-muted">
          <th scope="col" className="py-2 pr-3 text-left font-normal">
            Category
          </th>
          <td aria-hidden="true" />
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            Score
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            Max
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const pct = Math.round((r.score / r.max) * 100);
          return (
            <tr
              key={r.category}
              tabIndex={0}
              className="group border-b border-rule outline-offset-0 transition-colors hover:bg-paper-deep/70 focus-visible:bg-paper-deep/70"
            >
              <th scope="row" className="whitespace-nowrap py-3 pr-3 text-left font-normal text-ink">
                {r.category}
              </th>
              <td aria-hidden="true" className="w-[42%] py-3 sm:w-[46%]">
                <div data-reveal="bar" style={delay(i * 60)} className="relative h-3">
                  <div
                    className="absolute inset-y-0 left-0 rounded-r-[4px] bg-accent-track"
                    style={{ width: `${(r.max / scale) * 100}%` }}
                  />
                  <div
                    className="bar-fill absolute inset-y-0 left-0 rounded-r-[4px] bg-accent"
                    style={{ width: `${(r.score / scale) * 100}%` }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-full mb-2 -translate-x-full whitespace-nowrap rounded-[3px] bg-ink px-2 py-1 text-[12.5px] text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    style={{ left: `${(r.score / scale) * 100}%` }}
                  >
                    {r.score} of {r.max} points · {pct}%
                  </span>
                </div>
              </td>
              <td className="py-3 pl-3 text-right font-medium tabular-nums text-ink">{r.score}</td>
              <td className="py-3 pl-3 text-right tabular-nums text-ink-muted">{r.max}</td>
            </tr>
          );
        })}
      </tbody>
      <tfoot>
        <tr className="border-t-2 border-ink">
          <th scope="row" className="py-3 pr-3 text-left font-semibold">
            Comp Score
          </th>
          <td className="py-3 text-[14px] text-ink-muted">Grade S, “Tournament ready”</td>
          <td className="py-3 pl-3 text-right font-semibold tabular-nums">{total}</td>
          <td className="py-3 pl-3 text-right tabular-nums text-ink-muted">{totalMax}</td>
        </tr>
      </tfoot>
    </table>
  );
}
