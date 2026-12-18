import { useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalProject as project } from '../data/portfolio';
import Lightbox from '../components/Lightbox';
import SectionHeader from '../components/SectionHeader';
import ScoreChart from '../components/ScoreChart';
import { delay } from '../lib/useReveal';

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-rule py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
      <dt className="text-[14px] font-semibold">{term}</dt>
      <dd className="text-[16px] leading-relaxed text-ink-soft">{children}</dd>
    </div>
  );
}

export default function PersonalProject() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lightboxItems = project.images.map((img) => ({ src: img.src, alt: img.alt, title: img.caption }));
  const liveHost = project.liveUrl?.replace(/^https?:\/\//, '');

  return (
    <section id="project" aria-labelledby="project-title" className="page py-16 lg:py-20">
      <SectionHeader titleId="project-title" title="Independent project" intro={<p>{project.tagline}</p>} />

      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 lg:mt-16">
        <h3 className="font-serif text-[2rem] font-normal leading-tight">{project.title}</h3>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[15px]">
          <span className="text-ink-muted">{project.tools.join(' · ')}</span>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link nudge nudge-out inline-flex items-center gap-1">
              {liveHost} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link nudge nudge-out inline-flex items-center gap-1">
              Source code <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <dl className="border-b border-rule lg:col-span-7">
          <Row term="Problem">{project.problem}</Row>
          <Row term="Data">{project.dataSource}</Row>
          <Row term="Approach">
            <ol className="list-decimal space-y-2 pl-5 marker:text-ink-muted">
              {project.methodology.map((step) => (
                <li key={step} className="pl-1">
                  {step}
                </li>
              ))}
            </ol>
          </Row>
          <Row term="Result">
            <ul className="space-y-2">
              {project.findings.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Row>
        </dl>

        <div className="lg:col-span-5 lg:border-t lg:border-rule lg:pt-5">
          <ScoreChart rows={project.scoreBreakdown} />
          <p className="meta mt-3">Source: Comp Score screen, shown in screen 4 below.</p>
        </div>
      </div>

      <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {project.images.map((img, i) => (
          <li key={img.src}>
            <figure data-reveal="rise" style={delay(i * 70)}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="lift-trigger block w-full cursor-zoom-in"
                aria-label={`Enlarge screen ${i + 1}: ${img.caption}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={720}
                  height={1280}
                  loading="lazy"
                  className="lift h-auto w-full bg-ink"
                />
              </button>
              <figcaption className="mt-2.5 flex gap-2 text-[14px] text-ink-soft">
                <span className="font-mono text-[13px] text-ink-muted">{i + 1}</span>
                {img.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={openIndex}
          noun="Screen"
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
