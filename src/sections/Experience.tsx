import { experience } from '../data/portfolio';
import SectionHeader from '../components/SectionHeader';
import { emphasizeFigures } from '../lib/emphasizeFigures';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="page py-16 lg:py-20">
      <SectionHeader titleId="experience-title" title="Experience" />

      <ol className="mt-10 lg:mt-14">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.dates}`}
            className="grid gap-3 border-t border-rule py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-10"
          >
            <p className="meta pt-1 lg:col-span-3 lg:pt-2.5">{job.dates}</p>

            <div className="max-w-[46rem] lg:col-span-9">
              <h3 className="font-serif text-[1.75rem] font-normal leading-tight">{job.role}</h3>
              <p className="mt-1 text-[16px] text-ink-soft">
                {job.company}
                {job.location ? `, ${job.location}` : ''}
              </p>

              <ul className="mt-5 space-y-3 text-[16px] leading-relaxed text-ink-soft">
                {job.bullets.map((b) => (
                  <li key={b} className="relative pl-5">
                    <span className="absolute left-0 text-ink-muted" aria-hidden="true">
                      –
                    </span>
                    {emphasizeFigures(b)}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[14px] text-ink-muted">
                <span className="font-medium text-ink">Tools</span> &nbsp;{job.tech.join(' · ')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
