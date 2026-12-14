import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { AdminPanelItem, LiveApp, OtherProject } from '../data/portfolio';

export type ModalSelection =
  | { type: 'live'; item: LiveApp }
  | { type: 'other'; item: OtherProject }
  | { type: 'admin'; item: AdminPanelItem }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const DetailModal: React.FC<DetailModalProps> = ({ selection, onClose }) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selection) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [selection, onClose]);

  if (!selection) return null;

  const title = selection.item.name;
  const subtitle =
    selection.type === 'live'
      ? selection.item.category
      : selection.type === 'other'
        ? selection.item.category
        : selection.item.domain;

  const summary = selection.item.summary;
  const stack = selection.item.stack;
  const notes =
    selection.type === 'admin' ? selection.item.capabilities : selection.item.architectureNotes;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl glass-card-strong rounded-[24px] p-6 shadow-glass border border-slate-900/15 dark:border-white/15 max-h-[85vh] overflow-y-auto space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
              {subtitle}
            </span>
            <h3 id="detail-modal-title" className="text-2xl font-extrabold tracking-tight mt-0.5">
              {title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full inner-panel flex items-center justify-center hover:border-[#7C5CFF]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed">{summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span key={tech} className="px-2.5 py-1 rounded-[10px] inner-panel font-mono text-xs">
              {tech}
            </span>
          ))}
        </div>

        <div className="inner-panel rounded-[16px] p-4 space-y-2.5">
          <div className="font-mono text-xs font-bold text-[#5833FF] dark:text-[#C5B7FF]">
            ARCHITECTURE &amp; IMPLEMENTATION NOTES
          </div>
          <ul className="space-y-2">
            {notes.map((note) => (
              <li
                key={note}
                className="text-xs sm:text-sm text-slate-700 dark:text-[#D5DDF0] flex items-start gap-2"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#0E7490] dark:text-[#5DE6FF] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {selection.type === 'live' ? (
          <div className="grid grid-cols-2 gap-3 pt-1">
            {selection.item.appStoreUrl ? (
              <a
                href={selection.item.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-[14px] inner-panel hover:border-[#7C5CFF]/50 text-xs font-semibold flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
              >
                <span>Apple App Store</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {selection.item.playStoreUrl ? (
              <a
                href={selection.item.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-[14px] inner-panel hover:border-[#22D3EE]/50 text-xs font-semibold flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <span>Google Play Store</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};
export default DetailModal;
