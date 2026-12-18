import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolio';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section currently in the middle band of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    // Above the first section nothing is active.
    const onScroll = () => {
      const first = sections[0];
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <nav className="page flex h-16 items-center justify-between gap-6" aria-label="Primary">
        <a href="#home" className="font-serif text-[19px] leading-none tracking-[-0.005em]">
          Kim Oliver Malicdem
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex h-16 items-center text-[14.5px] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:transition-transform after:duration-200 after:ease-out ${
                      isActive
                        ? 'text-ink after:bg-accent'
                        : 'text-ink-soft after:scale-x-0 after:bg-ink/30 hover:text-ink hover:after:scale-x-100'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={personalInfo.resumeUrl}
            download
            className="nudge nudge-down inline-flex h-9 items-center gap-2 rounded-[3px] border border-ink/70 px-3.5 text-[14px] font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Resume <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-ink/25 px-3 text-[14px] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          Menu
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="menu-open border-t border-rule bg-paper lg:hidden">
          <ul className="page py-2">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-rule last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.href ? 'location' : undefined}
                  className={`flex items-center justify-between py-3.5 text-[16px] ${
                    active === link.href ? 'text-ink' : 'text-ink-soft'
                  }`}
                >
                  {link.label}
                  {active === link.href && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a href={personalInfo.resumeUrl} download className="btn-secondary nudge nudge-down w-full justify-center">
                Download resume (PDF) <Download size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
