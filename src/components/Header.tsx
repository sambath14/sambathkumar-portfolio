import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

export type NavSectionId = 'about' | 'experience' | 'skills' | 'projects' | 'contact';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const DESKTOP_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#111318]/85 backdrop-blur-xl border-b border-[#424753]/25 shadow-[0_1px_12px_rgba(0,0,0,0.45)] pt-safe">
      {/* Mobile Header (matches Stitch mobile_tab header) */}
      <div className="flex md:hidden h-14 px-5 items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0 w-8 h-8 rounded-full overflow-hidden bg-[#282a2f] border border-[#424753]/40 flex items-center justify-center">
            {!avatarError ? (
              <img
                src={PROFILE.avatarSmallUrl}
                alt={PROFILE.name}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display text-xs font-bold text-[#aec6ff]">SS</span>
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-[15px] font-semibold text-[#e2e2e9] truncate leading-tight">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] font-semibold text-[#4fd8eb] tracking-wide truncate">
              {PROFILE.availabilityShort}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="h-10 min-h-[44px] px-4 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors hover:bg-[#4fd8eb] hover:text-[#00363d] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
        >
          <MaterialIcon name="send" className="text-[17px]" />
          <span>Hire</span>
        </button>
      </div>

      {/* Desktop Top Bar (3-zone contract) */}
      <div className="hidden md:flex max-w-5xl mx-auto h-16 px-8 items-center justify-between gap-8">
        <a
          href="#about-section"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('about');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#e2e2e9] hover:text-[#aec6ff] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          {DESKTOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}-section`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#aec6ff] border-[#aec6ff]'
                    : 'text-[#c2c6d6] border-transparent hover:text-[#e2e2e9]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors hover:bg-[#4fd8eb] hover:text-[#00363d] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
          >
            <MaterialIcon name="send" className="text-[16px]" />
            <span>Hire Me</span>
          </button>
        </div>
      </div>
    </header>
  );
};
