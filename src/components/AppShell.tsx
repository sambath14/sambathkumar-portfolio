import React, { useState } from 'react';
import {
  Briefcase,
  Cpu,
  Home,
  Layers,
  Mail,
  MessageCircle,
  Moon,
  Phone,
  Smartphone,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export type SectionId = 'home' | 'apps' | 'morningpail' | 'stack' | 'experience' | 'contact';

export const SECTION_LINKS: {
  id: SectionId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'apps', label: 'Apps', shortLabel: 'Apps', icon: Smartphone },
  { id: 'morningpail', label: 'MorningPail', shortLabel: 'M-Pail', icon: Layers },
  { id: 'stack', label: 'Stack', shortLabel: 'Stack', icon: Cpu },
  { id: 'experience', label: 'Experience', shortLabel: 'Exp', icon: Briefcase },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', icon: Mail },
];

interface AppShellProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  children,
}) => {
  const [avatarBroken, setAvatarBroken] = useState(false);
  const showAvatarImage =
    Boolean(PROFILE.avatarUrl) &&
    (__AVATAR_EXISTS__ || PROFILE.avatarUrl !== '/avatar.jpg') &&
    !avatarBroken;

  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    PROFILE.whatsappDefaultMessage
  )}`;

  return (
    <div className="min-h-screen universe-backdrop text-slate-900 dark:text-[#F4F6FB] transition-colors duration-200 flex flex-col">
      {/* Skip-to-content link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FFB020] focus:text-[#120D02] focus:font-bold focus:text-xs focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Sticky Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 pt-safe glass-card-strong border-b border-slate-900/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand + Availability Chip */}
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded-xl"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-slate-300 dark:border-white/20 bg-slate-200 dark:bg-[#181E30] flex items-center justify-center">
                {showAvatarImage ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} portrait`}
                    width={36}
                    height={36}
                    onError={() => setAvatarBroken(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span
                    className="font-bold text-xs tracking-tight text-slate-700 dark:text-slate-200"
                    aria-hidden="true"
                  >
                    SS
                  </span>
                )}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm sm:text-base tracking-tight truncate group-hover:text-[#5833FF] dark:group-hover:text-[#C5B7FF] transition-colors">
                  {PROFILE.name}
                </span>
                <span className="text-[11px] text-slate-700 dark:text-[#B4BED6] truncate hidden sm:block">
                  {PROFILE.role}
                </span>
              </div>
            </a>

            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/35 whitespace-nowrap shrink-0">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                aria-hidden="true"
              />
              {PROFILE.availability}
            </span>
          </div>

          {/* Desktop Section Anchors */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {SECTION_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] ${
                    isActive
                      ? 'bg-[#7C5CFF]/15 text-[#4B27D9] dark:text-[#D1C4FF] border border-[#7C5CFF]/35'
                      : 'text-slate-700 dark:text-[#B4BED6] hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Mobile Availability + Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/35 whitespace-nowrap">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                aria-hidden="true"
              />
              Available
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-10 h-10 rounded-full inner-panel flex items-center justify-center text-slate-700 dark:text-[#B4BED6] hover:text-[#5833FF] dark:hover:text-[#5DE6FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 pt-20 sm:pt-24 pb-36 md:pb-28 outline-none">
        {children}
      </main>

      {/* Floating Bottom Dock */}
      <nav
        aria-label="Floating section dock"
        className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] sm:w-auto max-w-2xl pb-safe"
      >
        <div className="glass-card-strong rounded-full p-1.5 shadow-glass-light dark:shadow-glass border border-slate-900/15 dark:border-white/15 flex items-center justify-between sm:justify-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar">
          {SECTION_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-full flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-700 dark:text-[#B4BED6] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#0E7490] shadow-sm"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="relative z-10 hidden sm:inline">{item.label}</span>
                <span className="relative z-10 sm:hidden text-[11px]">{item.shortLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Persistent Quick-Contact Pill (Call, WhatsApp, Email) */}
      <aside
        aria-label="Quick contact actions"
        className="fixed bottom-[70px] sm:bottom-4 right-3 sm:right-5 z-40 pb-safe"
      >
        <div className="glass-card-strong rounded-full p-1 shadow-glass-light dark:shadow-glass border border-slate-900/15 dark:border-white/15 flex items-center gap-1">
          <a
            href={PROFILE.phoneHref}
            aria-label={`Call ${PROFILE.phoneDisplay}`}
            title={`Call ${PROFILE.phoneDisplay}`}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-[#F4F6FB] hover:bg-[#7C5CFF]/15 hover:text-[#5833FF] dark:hover:text-[#C5B7FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
          >
            <Phone className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
            <span className="hidden xl:inline">Call</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="min-h-[38px] px-2.5 sm:px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label={`Email ${PROFILE.email}`}
            title={`Email ${PROFILE.email}`}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-[#F4F6FB] hover:bg-[#22D3EE]/15 hover:text-[#0E7490] dark:hover:text-[#5DE6FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <Mail className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
            <span className="hidden xl:inline">Email</span>
          </a>
        </div>
      </aside>
    </div>
  );
};
