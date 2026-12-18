import { useState, type CSSProperties } from 'react';
import { Maximize2 } from 'lucide-react';
import { dashboardProjects } from '../data/portfolio';
import Lightbox from '../components/Lightbox';
import SectionHeader from '../components/SectionHeader';
import { usePinnedSteps } from '../lib/usePinnedSteps';
import { delay } from '../lib/useReveal';

export default function Dashboards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { trackRef, stageRef, active, goTo } = usePinnedSteps(dashboardProjects.length);

  const lightboxItems = dashboardProjects.map((d) => ({
    src: d.image,
    alt: `${d.title} dashboard, ${d.period}`,
    title: d.title,
  }));

  return (
    <section id="dashboards" aria-labelledby="dashboards-title" className="page py-16 lg:py-20">
      <SectionHeader
        titleId="dashboards-title"
        title="Dashboards"
        intro={
          <p>
            Executive and operational dashboards built for leadership and operations teams. Select
            any exhibit to view it at full resolution. Some figures are anonymized or aggregated to
            protect confidential business data.
          </p>
        }
      />

      {/* On larger screens this pins and shows one exhibit per scroll step (see .showcase in
          motion.css). Everywhere else it is a plain stacked list. */}
      <div
        ref={trackRef}
        className="showcase mt-12 lg:mt-16"
        style={{ '--count': dashboardProjects.length } as CSSProperties}
      >
        <div ref={stageRef} className="showcase-stage">
          <nav aria-label="Dashboard exhibits" className="showcase-index hidden grid-cols-4 gap-x-6">
            {dashboardProjects.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => goTo(i)}
                aria-current={active === i ? 'step' : undefined}
                className={`relative flex gap-2 border-t border-rule pt-2.5 text-left text-[13px] leading-snug transition-colors after:absolute after:inset-x-0 after:-top-px after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-out ${
                  active === i ? 'text-ink' : 'text-ink-muted after:scale-x-0 hover:text-ink'
                }`}
              >
                <span className="font-mono">{i + 1}</span>
                <span className="truncate">{d.title}</span>
              </button>
            ))}
          </nav>

          <ol className="showcase-panels">
            {dashboardProjects.map((d, i) => (
              <li
                key={d.id}
                data-state={i === active ? 'active' : i < active ? 'before' : 'after'}
                // Tabbing to an exhibit that isn't showing brings it into view.
                onFocus={() => i !== active && goTo(i)}
                className="showcase-panel grid gap-6 border-t border-rule py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-10 lg:py-14"
              >
                <div data-reveal="rise" className="lg:col-span-4">
                  <p className="meta">Exhibit {i + 1}</p>
                  <h3 className="mt-2 font-serif text-[1.75rem] font-normal leading-[1.15]">{d.title}</h3>
                  <p className="mt-2 text-[15px] text-ink-muted">
                    {d.tools.join(', ')} · <span className="whitespace-nowrap">{d.period}</span>
                  </p>
                  <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{d.context}</p>

                  <h4 className="mt-7 text-[14px] font-semibold">What it tracks</h4>
                  <ul className="mt-2 border-t border-rule text-[15px] leading-snug text-ink-soft">
                    {d.focus.map((f) => (
                      <li key={f} className="border-b border-rule py-2.5">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-reveal="rise" style={delay(90)} className="lg:col-span-8">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="lift-trigger group relative flex w-full cursor-zoom-in items-center justify-center bg-paper-deep p-3 sm:p-5"
                    aria-label={`Enlarge exhibit ${i + 1}: ${d.title}`}
                  >
                    <img
                      src={d.image}
                      alt={`${d.title} dashboard, ${d.period}`}
                      width={d.width}
                      height={d.height}
                      loading="lazy"
                      // Reserve the final size before the image loads: full width, capped so
                      // tall dashboards never exceed 36rem in height.
                      style={{
                        aspectRatio: `${d.width} / ${d.height}`,
                        maxWidth: `calc(var(--shot-max, 36rem) * ${d.width} / ${d.height})`,
                      }}
                      className="lift h-auto w-full shadow-[0_1px_2px_rgba(21,23,26,0.12)]"
                    />
                    <span className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-[3px] bg-paper px-2.5 py-1.5 text-[13px] font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 sm:bottom-7 sm:right-7">
                      <Maximize2 size={13} aria-hidden="true" /> Enlarge
                    </span>
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={openIndex}
          noun="Exhibit"
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
