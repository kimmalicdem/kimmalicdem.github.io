import { services, skillCategories, education, certifications } from '../data/portfolio';
import SectionHeader from '../components/SectionHeader';

export default function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="page py-16 lg:py-20">
      <SectionHeader
        titleId="capabilities-title"
        title="Capabilities"
        intro={<p>Each area maps to work I have done in the roles above, not just tools I know.</p>}
      />

      {/* Column labels for the table-like list (desktop only; each row is also labeled for screen readers). */}
      <div
        aria-hidden="true"
        className="mt-12 hidden grid-cols-12 gap-10 border-b border-ink pb-2 text-[13px] text-ink-muted lg:grid"
      >
        <span className="col-span-3">Area</span>
        <span className="col-span-6">What it involves</span>
        <span className="col-span-3">Tools</span>
      </div>
      <ul className="mt-10 border-t border-ink lg:mt-0 lg:border-t-0">
        {services.map((s) => (
          <li key={s.title} className="grid gap-2 border-b border-rule py-5 lg:grid-cols-12 lg:gap-10">
            <h3 className="font-serif text-[1.3rem] font-normal leading-snug lg:col-span-3">{s.title}</h3>
            <div className="text-[16px] leading-relaxed text-ink-soft lg:col-span-6">
              <p>{s.description}</p>
              <p className="mt-1.5 text-[15px] text-ink-muted">
                Outcome: {s.outcome.charAt(0).toLowerCase() + s.outcome.slice(1)}
              </p>
            </div>
            <p className="text-[15px] leading-relaxed text-ink-soft lg:col-span-3">
              <span className="sr-only">Tools: </span>
              {s.tools.join(', ')}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h3 className="border-b border-ink pb-2 text-[15px] font-semibold">Toolkit</h3>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <div key={cat.category} className="border-b border-rule py-4">
                <dt className="text-[14px] font-medium text-ink">{cat.category}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-ink-soft">{cat.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-12 lg:col-span-5">
          <div>
            <h3 className="border-b border-ink pb-2 text-[15px] font-semibold">Education</h3>
            <div className="border-b border-rule py-4">
              <p className="text-[16px] text-ink">{education.degree}</p>
              <p className="mt-1 text-[15px] text-ink-soft">{education.school}</p>
              <p className="meta mt-2">{education.dates}</p>
            </div>
          </div>

          <div>
            <h3 className="border-b border-ink pb-2 text-[15px] font-semibold">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5">
                  <span className="text-[15px] leading-snug text-ink">
                    {c.name}
                    <span className="text-ink-muted">, {c.issuer}</span>
                  </span>
                  <span className="meta shrink-0">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
