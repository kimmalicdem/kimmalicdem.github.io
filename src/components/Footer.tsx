import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink text-paper/60">
      <div className="page">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 py-7 text-[14px]">
        <p>
          © {year} {personalInfo.name}
        </p>
        <a href="#home" className="nudge nudge-up inline-flex items-center gap-1.5 transition-colors hover:text-paper">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
        </div>
      </div>
    </footer>
  );
}
