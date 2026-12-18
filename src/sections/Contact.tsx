import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolio';
import SectionHeader from '../components/SectionHeader';

const inputClass =
  'w-full rounded-[3px] border border-paper/25 bg-white/[0.04] px-3 py-2.5 text-[16px] text-paper placeholder:text-paper/40 transition-colors hover:border-paper/45 focus:border-accent-light focus:outline-none';

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] text-paper/75">
        {label}
      </label>
      {children}
    </div>
  );
}

function ContactRow({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-paper/15 py-3.5">
      <dt className="text-[14px] text-paper/60">{term}</dt>
      <dd className="text-right text-[15px]">{children}</dd>
    </div>
  );
}

const rowLink =
  'nudge inline-flex items-center gap-1 underline decoration-paper/30 underline-offset-[3px] transition-colors hover:decoration-paper';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent-direct' | 'sent-mailto'>('idle');
  const usingFormspree = Boolean(contactConfig.formspreeEndpoint);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (usingFormspree) {
      try {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          setStatus('sent-direct');
          form.reset();
          return;
        }
      } catch {
        // fall through to the mailto: fallback below
      }
    }

    // mailto: fallback (no backend required)
    const subject = encodeURIComponent(String(data.get('subject') || 'Portfolio inquiry'));
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')}\n\n${data.get('message')}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus('sent-mailto');
    form.reset();
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-ink text-paper">
      <div className="page py-16 lg:py-20">
        <SectionHeader tone="dark" titleId="contact-title" title="Contact" intro={<p>{contactConfig.availability}</p>} />

        <div className="mt-12 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[14px] text-paper/60">Email is the fastest way to reach me.</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-2 inline-block break-all font-serif text-[clamp(1.3rem,4.6vw,1.85rem)] leading-tight underline decoration-paper/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-paper"
            >
              {personalInfo.email}
            </a>

            <dl className="mt-10 border-t border-paper/15">
              <ContactRow term="LinkedIn">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={`${rowLink} nudge-out`}>
                  kim-malicdem <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </ContactRow>
              <ContactRow term="Resume">
                <a href={personalInfo.resumeUrl} download className={`${rowLink} nudge-down`}>
                  Download PDF <Download size={14} aria-hidden="true" />
                </a>
              </ContactRow>
              <ContactRow term="Based in">{personalInfo.location}</ContactRow>
            </dl>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-6 lg:col-start-7" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name">
                <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} />
              </Field>
              <Field id="email" label="Email">
                <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="company" label="Company (optional)">
                <input id="company" name="company" type="text" autoComplete="organization" className={inputClass} />
              </Field>
              <Field id="subject" label="Subject">
                <input id="subject" name="subject" type="text" required className={inputClass} />
              </Field>
            </div>
            <Field id="message" label="Message">
              <textarea id="message" name="message" rows={5} required className={`${inputClass} resize-y`} />
            </Field>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <button
                type="submit"
                className="btn bg-paper text-ink hover:bg-white"
              >
                Send message
              </button>
              {!usingFormspree && status === 'idle' && (
                <p className="text-[14px] text-paper/55">Opens your email app with the message filled in.</p>
              )}
              {status !== 'idle' && (
                <p className="flex items-center gap-2 text-[14px] text-paper/85" role="status">
                  <Check size={16} aria-hidden="true" />
                  {status === 'sent-direct'
                    ? 'Message sent. I will reply by email.'
                    : 'Your email app should now be open with the message ready to send.'}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
