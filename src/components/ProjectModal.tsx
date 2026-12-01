import React, { useEffect } from 'react';
import { AdminPanel, MobileProject } from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

interface ProjectModalProps {
  mobileProject: MobileProject | null;
  adminPanel: AdminPanel | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  mobileProject,
  adminPanel,
  onClose,
}) => {
  useEffect(() => {
    if (!mobileProject && !adminPanel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileProject, adminPanel, onClose]);

  if (!mobileProject && !adminPanel) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mobileProject ? mobileProject.name : adminPanel?.name}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-[#1e1f25] border border-[#424753]/40 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#282a2f] text-[#4fd8eb] flex items-center justify-center shrink-0">
              <MaterialIcon
                name={mobileProject ? mobileProject.icon : adminPanel!.icon}
                className="text-[22px]"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-xl text-[#e2e2e9] font-bold truncate">
                {mobileProject ? mobileProject.name : adminPanel?.name}
              </h3>
              <p className="font-mono text-xs text-[#aec6ff] mt-0.5">
                {mobileProject ? mobileProject.category : adminPanel?.domain}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#282a2f] hover:bg-[#37393f] text-[#e2e2e9] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        <p className="text-sm text-[#c2c6d6] mt-4 leading-relaxed">
          {mobileProject ? mobileProject.summary : adminPanel?.summary}
        </p>

        <div className="mt-5">
          <h4 className="font-mono text-xs text-[#4fd8eb] font-semibold mb-2.5">
            Architecture &amp; Engineering Highlights
          </h4>
          <ul className="space-y-2 text-xs md:text-sm text-[#e2e2e9] leading-relaxed">
            {(mobileProject ? mobileProject.architectureNotes : adminPanel!.capabilities).map(
              (note) => (
                <li key={note} className="flex items-start gap-2">
                  <MaterialIcon
                    name="check_circle"
                    className="text-[#4fd8eb] text-[17px] mt-0.5 shrink-0"
                  />
                  <span>{note}</span>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#424753]/25">
          <span className="font-mono text-[11px] text-[#c2c6d6] block mb-2">
            Core Technologies
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(mobileProject ? mobileProject.highlights : adminPanel!.stack).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded bg-[#282a2f] font-mono text-xs text-[#e2e2e9]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {mobileProject?.appStoreUrl && mobileProject?.playStoreUrl ? (
          <div className="grid grid-cols-2 gap-3 mt-5">
            <a
              href={mobileProject.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#4fd8eb] hover:text-[#00363d] transition-colors"
            >
              <MaterialIcon name="file_download" className="text-[18px]" />
              <span>App Store</span>
            </a>
            <a
              href={mobileProject.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#282a2f] text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#37393f] transition-colors"
            >
              <MaterialIcon name="android" className="text-[18px] text-[#4fd8eb]" />
              <span>Play Store</span>
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
};
