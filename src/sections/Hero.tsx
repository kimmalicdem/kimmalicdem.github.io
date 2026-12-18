import { ArrowDown, Download } from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolio';
import KeyFigures from '../components/KeyFigures';
import { delay } from '../lib/useReveal';

export default function Hero() {
  return (
    <section id="home" className="page pb-8 pt-12 sm:pt-16 lg:pb-10 lg:pt-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <h1 className="enter font-serif text-[clamp(2.75rem,7vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.02em]">
            Kim Oliver Malicdem
          </h1>
          <p style={delay(70)} className="enter mt-4 text-[19px] text-ink sm:text-xl">
            {personalInfo.title}
            <span className="text-ink-muted"> · {personalInfo.specialty}</span>
          </p>

          <p style={delay(140)} className="enter mt-8 max-w-[36rem] text-[1.2rem] leading-[1.6] text-ink-soft sm:text-[1.3rem]">
            {personalInfo.summary}
          </p>

          <div style={delay(210)} className="enter mt-9 flex flex-wrap gap-3">
            <a href="#dashboards" className="btn-primary nudge nudge-down">
              View dashboards <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href={personalInfo.resumeUrl} download className="btn-secondary nudge nudge-down">
              Download resume (PDF) <Download size={16} aria-hidden="true" />
            </a>
          </div>

          <p style={delay(280)} className="enter mt-6 max-w-[36rem] text-[15px] text-ink-muted">{contactConfig.availability}</p>
        </div>

        {personalInfo.photo && (
          <div style={delay(140)} className="enter-fade lg:col-span-4">
            <img
              src={personalInfo.photo}
              alt={`Portrait of ${personalInfo.name}`}
              width={900}
              height={968}
              className="aspect-[4/5] w-full max-w-[15rem] object-cover sm:max-w-[22rem] object-[50%_35%] lg:ml-auto lg:max-w-none"
            />
          </div>
        )}
      </div>

      <KeyFigures />
    </section>
  );
}
