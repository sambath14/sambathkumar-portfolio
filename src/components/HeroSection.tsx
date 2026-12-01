import React, { useState } from 'react';
import { METRIC_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';
import { NavSectionId } from './Header';

interface HeroSectionProps {
  onNavigate: (section: NavSectionId) => void;
  onOpenResume: () => void;
}

const ACCENT_BAR_MAP = {
  primary: 'from-[#aec6ff] to-transparent',
  secondary: 'from-[#4fd8eb] to-transparent',
  'primary-container': 'from-[#4e8eff] to-transparent',
  tertiary: 'from-[#ffb77c] to-transparent',
};

const ACCENT_TEXT_MAP = {
  primary: 'text-[#aec6ff]',
  secondary: 'text-[#4fd8eb]',
  'primary-container': 'text-[#4e8eff]',
  tertiary: 'text-[#ffb77c]',
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenResume }) => {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="about-section" className="flex flex-col w-full pt-2 scroll-mt-20">
      {/* Availability Kicker */}
      <div className="flex items-center gap-2 self-start mb-4 text-[#4fd8eb]">
        <MaterialIcon name="verified" className="text-[16px]" />
        <span className="font-mono text-xs font-medium tracking-wide text-[#e2e2e9]">
          {PROFILE.availabilityBanner}
        </span>
      </div>

      {/* Hero Identity Card */}
      <div className="relative w-full rounded-2xl bg-gradient-to-br from-[#282a2f] via-[#1e1f25] to-[#0c0e13] p-5 md:p-8 shadow-xl border border-[#424753]/25 overflow-hidden">
        {/* Ambient background accents */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#aec6ff]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#4fd8eb]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Portrait & Identity */}
          <div className="lg:col-span-5 flex items-start gap-4 md:gap-5">
            <div className="relative shrink-0">
              <div className="w-24 h-28 md:w-28 md:h-32 rounded-xl overflow-hidden p-[2px] bg-gradient-to-b from-[#aec6ff] via-[#4fd8eb] to-transparent shadow-[0_0_20px_rgba(78,142,255,0.28)]">
                {!portraitError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.name}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover rounded-[10px] bg-[#1a1b21]"
                  />
                ) : (
                  <div className="w-full h-full rounded-[10px] bg-[#1a1b21] flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold text-[#aec6ff]">SS</span>
                    <span className="font-mono text-[10px] text-[#c2c6d6] mt-0.5">DEV</span>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-2 -right-1 bg-[#0c0e13] border border-[#424753]/40 text-[#4fd8eb] px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md">
                <MaterialIcon name="verified" className="text-[14px]" />
                <span className="font-mono text-[10px] font-bold tabular-nums">
                  {PROFILE.experienceYears}
                </span>
              </div>
            </div>

            <div className="flex flex-col min-w-0 justify-center">
              <h1 className="font-display text-[26px] md:text-[32px] text-[#e2e2e9] font-bold tracking-tight leading-tight text-balance">
                {PROFILE.name}
              </h1>
              <p className="font-mono text-[13px] text-[#aec6ff] font-semibold mt-1 leading-snug">
                {PROFILE.title}
              </p>
              <div className="flex items-center gap-1.5 mt-2.5 text-[#c2c6d6]">
                <MaterialIcon name="location_on" className="text-[16px] text-[#4fd8eb]" />
                <span className="text-sm">{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-[#ffb77c]">
                <MaterialIcon name="flight_takeoff" className="text-[16px]" />
                <span className="text-xs font-medium">{PROFILE.relocation}</span>
              </div>
            </div>
          </div>

          {/* Value Proposition & CTAs */}
          <div className="lg:col-span-7 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#424753]/25 lg:pl-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-lg md:text-xl text-[#e2e2e9] font-semibold leading-snug text-balance">
                {PROFILE.headline}
              </h2>
              <p className="text-sm md:text-[15px] text-[#c2c6d6] mt-2.5 leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-[13px] font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#4fd8eb] hover:text-[#00363d] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
              >
                <MaterialIcon name="deployed_code" className="text-[18px]" />
                <span>View Work</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl bg-[#33353a] text-[#e2e2e9] font-mono text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
              >
                <MaterialIcon name="mail" className="text-[18px] text-[#4fd8eb]" />
                <span>Contact</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                title="Preview & Download Resume"
                aria-label="Preview and download resume"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#33353a] text-[#e2e2e9] font-mono text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
              >
                <MaterialIcon name="description" className="text-[18px] text-[#ffb77c]" />
                <span>Resume</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metric Highlights (2x2 mobile, 4-column desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        {METRIC_HIGHLIGHTS.map((metric) => (
          <div
            key={metric.id}
            className="p-4 rounded-xl bg-[#282a2f] relative overflow-hidden shadow-sm border border-[#424753]/20 flex flex-col justify-between"
          >
            <div
              className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${ACCENT_BAR_MAP[metric.accent]}`}
            />
            <div className={`flex items-center justify-between mb-2 ${ACCENT_TEXT_MAP[metric.accent]}`}>
              <MaterialIcon name={metric.icon} className="text-[20px]" />
              <span className="font-mono text-[11px] text-[#c2c6d6] font-medium">
                {metric.label}
              </span>
            </div>
            <div>
              <div className="font-display text-2xl md:text-[28px] font-bold text-[#e2e2e9] tabular-nums leading-none">
                {metric.value}
                {metric.unit ? (
                  <span className="text-sm font-normal text-[#c2c6d6] ml-1">{metric.unit}</span>
                ) : null}
              </div>
              <div className="text-xs text-[#c2c6d6] leading-snug mt-1.5">{metric.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
