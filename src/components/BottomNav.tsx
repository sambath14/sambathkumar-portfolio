import React from 'react';
import { MaterialIcon } from './MaterialIcon';
import { NavSectionId } from './Header';

interface BottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: string }[] = [
  { id: 'about', label: 'About', icon: 'terminal' },
  { id: 'skills', label: 'Skills', icon: 'code_blocks' },
  { id: 'projects', label: 'Projects', icon: 'deployed_code' },
  { id: 'experience', label: 'Exp', icon: 'timeline' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeSection, onNavigate }) => {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-[#111318]/90 backdrop-blur-xl border-t border-[#424753]/25 shadow-[0_-4px_16px_rgba(0,0,0,0.5)]"
    >
      <div className="flex justify-between items-center h-14 px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] flex-1 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff] rounded-lg ${
                isActive
                  ? 'text-[#aec6ff] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              <MaterialIcon name={item.icon} className="text-[20px]" />
              <span className="font-mono text-[11px] leading-none mt-1 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
