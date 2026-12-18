import { useEffect, useRef } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';

interface LightboxItem {
  src: string;
  alt: string;
  title: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  /** Noun used in the counter, e.g. "Exhibit 2 of 4". */
  noun: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, index, noun, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const many = items.length > 1;

  const prev = () => onNavigate((index - 1 + items.length) % items.length);
  const next = () => onNavigate((index + 1) % items.length);

  // Latest handlers for the keydown listener, without re-binding it every render.
  const handlers = useRef({ onClose, prev, next });
  useEffect(() => {
    handlers.current = { onClose, prev, next };
  });

  // Mount: lock page scroll, move focus in, and return focus to the opener on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose();
      else if (e.key === 'ArrowRight') handlers.current.next();
      else if (e.key === 'ArrowLeft') handlers.current.prev();
      else if (e.key === 'Tab' && dialogRef.current) {
        // Keep keyboard focus inside the dialog.
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${noun} ${index + 1} of ${items.length}`}
      className="overlay-open on-dark fixed inset-0 z-[100] flex flex-col bg-[#0E0F11] text-paper"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="min-w-0 truncate text-[15px]">
          <span className="font-mono text-[13px] text-paper/60">
            {noun} {index + 1} of {items.length}
          </span>
          <span className="ml-3">{item.title}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[3px] border border-paper/25 px-3 text-[14px] transition-colors hover:border-paper/60"
        >
          <X size={16} aria-hidden="true" /> Close
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-4 sm:px-8">
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          onClick={(e) => e.stopPropagation()}
          className="zoom-open max-h-full max-w-full object-contain"
        />
      </div>

      {many && (
        <div className="flex items-center justify-center gap-3 px-5 py-4" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={prev}
            className="nudge nudge-left inline-flex h-10 items-center gap-2 rounded-[3px] border border-paper/25 px-4 text-[14px] transition-colors hover:border-paper/60"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Previous
          </button>
          <button
            type="button"
            onClick={next}
            className="nudge nudge-right inline-flex h-10 items-center gap-2 rounded-[3px] border border-paper/25 px-4 text-[14px] transition-colors hover:border-paper/60"
          >
            Next <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
