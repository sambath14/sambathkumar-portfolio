import React, { useEffect } from 'react';
import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  FEATURED_MOBILE_PROJECTS,
  PROFILE,
  SKILL_CLUSTERS,
} from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sambathkumar S Resume Preview"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-3xl bg-[#1e1f25] border border-[#424753]/40 rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#424753]/25 bg-[#1a1b21]">
          <div className="flex items-center gap-2 min-w-0">
            <MaterialIcon name="picture_as_pdf" className="text-[#aec6ff] text-[20px]" />
            <span className="font-mono text-xs md:text-sm font-semibold text-[#e2e2e9] truncate">
              Sambathkumar_S_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-xs font-bold flex items-center gap-1.5 hover:bg-[#4fd8eb] hover:text-[#00363d] transition-colors cursor-pointer"
            >
              <MaterialIcon name="print" className="text-[17px]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="min-w-[40px] min-h-[40px] rounded-xl bg-[#282a2f] hover:bg-[#37393f] text-[#e2e2e9] flex items-center justify-center transition-colors cursor-pointer"
            >
              <MaterialIcon name="close" className="text-[20px]" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div id="resume-print-area" className="p-6 md:p-8 overflow-y-auto space-y-5 text-sm">
          <div className="border-b border-[#424753]/30 pb-4">
            <h2 className="font-display text-2xl font-bold text-[#e2e2e9]">{PROFILE.name}</h2>
            <p className="font-mono text-xs text-[#aec6ff] font-semibold mt-0.5">
              {PROFILE.title} · {PROFILE.experienceYears} Experience
            </p>
            <p className="text-xs text-[#c2c6d6] mt-2">
              {PROFILE.location} ({PROFILE.relocation}) · {PROFILE.email} · {PROFILE.phoneDisplay} ·{' '}
              {PROFILE.linkedinLabel}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold text-[#4fd8eb] uppercase tracking-wider mb-1.5">
              Profile Summary
            </h3>
            <p className="text-xs md:text-sm text-[#c2c6d6] leading-relaxed">{PROFILE.bio}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold text-[#4fd8eb] uppercase tracking-wider mb-2">
              Experience
            </h3>
            <div className="space-y-3.5">
              {EXPERIENCE_TIMELINE.map((role) => (
                <div key={role.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-[#e2e2e9]">{role.role}</span>
                    <span className="font-mono text-xs text-[#aec6ff] tabular-nums">
                      {role.period}
                    </span>
                  </div>
                  <div className="text-xs text-[#c2c6d6] mb-1">
                    {role.company} — {role.location}
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#c2c6d6]">
                    {role.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold text-[#4fd8eb] uppercase tracking-wider mb-2">
              Production Apps &amp; Systems
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {FEATURED_MOBILE_PROJECTS.map((proj) => (
                <div key={proj.id} className="p-2.5 rounded-lg bg-[#282a2f]/60">
                  <div className="font-bold text-[#e2e2e9]">
                    {proj.name} — {proj.category}
                  </div>
                  <div className="text-[#c2c6d6] mt-0.5">{proj.stackLine}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold text-[#4fd8eb] uppercase tracking-wider mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs text-[#c2c6d6]">
              {SKILL_CLUSTERS.map((cluster) => (
                <div key={cluster.id}>
                  <strong className="text-[#e2e2e9]">{cluster.title}: </strong>
                  {cluster.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#424753]/25">
            <h3 className="font-mono text-xs font-bold text-[#4fd8eb] uppercase tracking-wider mb-1">
              Education
            </h3>
            <div className="text-xs text-[#e2e2e9] font-semibold">{EDUCATION.degree}</div>
            <div className="text-xs text-[#c2c6d6]">
              {EDUCATION.institution} ({EDUCATION.period})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
