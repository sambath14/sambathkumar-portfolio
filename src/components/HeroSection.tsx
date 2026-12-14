import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, Download, Layers, MapPin, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_STATS, PROFILE } from '../data/portfolio';
import { SectionId } from './AppShell';

const HeroThreeCanvas = lazy(() => import('./HeroThreeCanvas'));

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

const StaticProductStageFallback: React.FC = () => (
  <div className="relative w-full h-full min-h-[290px] sm:min-h-[380px] flex items-center justify-center p-4">
    <div className="absolute w-56 h-56 rounded-full bg-[#7C5CFF]/25 blur-3xl -top-2 -left-2 pointer-events-none" />
    <div className="absolute w-56 h-56 rounded-full bg-[#22D3EE]/20 blur-3xl -bottom-2 -right-2 pointer-events-none" />

    {/* Laptop backdrop card */}
    <div className="relative w-full max-w-[350px] glass-card rounded-[20px] p-4 shadow-glass translate-x-3 -translate-y-4">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono text-[10px] text-slate-600 dark:text-[#B4BED6]">
          RBAC Operations Dashboard
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="inner-panel rounded-[12px] p-3">
          <div className="font-mono text-[10px] font-semibold text-[#0E7490] dark:text-[#5DE6FF]">
            REACT + VITE
          </div>
          <div className="font-bold text-sm mt-1">7 Admin Panels</div>
        </div>
        <div className="inner-panel rounded-[12px] p-3">
          <div className="font-mono text-[10px] font-semibold text-[#5833FF] dark:text-[#947DFF]">
            NODE + SQL
          </div>
          <div className="font-bold text-sm mt-1">REST + Sockets</div>
        </div>
      </div>
    </div>

    {/* Phone foreground card */}
    <div className="absolute left-3 sm:left-6 bottom-4 w-[196px] glass-card-strong rounded-[22px] p-3.5 border border-[#7C5CFF]/40 shadow-glass">
      <div className="font-mono text-[10px] font-semibold text-[#5833FF] dark:text-[#947DFF]">
        ANDROID + iOS
      </div>
      <div className="font-bold text-sm mt-1">4 Live Store Apps</div>
      <div className="text-[11px] text-slate-600 dark:text-[#B4BED6] mt-1">
        VOW Stays · KNF WAS@SG · Kadugudabba
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE]" />
    </div>
  </div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [enable3D, setEnable3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const check = () => {
      const reducedMotion = motionQuery.matches;
      const isDesktopOrTablet = window.innerWidth >= 768;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      const isLowPower = cores <= 2 || memory <= 2;

      setEnable3D(!reducedMotion && isDesktopOrTablet && !isLowPower && !webglFailed);
    };

    check();
    window.addEventListener('resize', check);
    motionQuery.addEventListener('change', check);
    return () => {
      window.removeEventListener('resize', check);
      motionQuery.removeEventListener('change', check);
    };
  }, [webglFailed]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-5 scroll-mt-24"
    >
      {/* Main Stitch home.html Glassmorphic Hero Frame */}
      <div className="glass-card rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Typographic Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] border border-[#7C5CFF]/30">
                {PROFILE.role}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-[#B4BED6]">
                <MapPin className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.14] text-slate-900 dark:text-[#F4F6FB]"
            >
              {PROFILE.headline}
            </h1>

            <p className="font-mono text-xs sm:text-sm font-semibold text-[#0E7490] dark:text-[#5DE6FF]">
              {PROFILE.subline}
            </p>

            <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6] leading-relaxed max-w-2xl">
              {PROFILE.bio}
            </p>

            {/* Hero Actions — Warm Amber reserved strictly for primary CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('apps')}
                className="min-h-[46px] px-6 py-3 rounded-[16px] bg-[#FFB020] hover:bg-[#FFBA4B] text-[#120D02] font-bold text-sm inline-flex items-center gap-2 shadow-amber transition-transform active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFB020]"
              >
                <Smartphone className="w-4 h-4" aria-hidden="true" />
                <span>Explore Live Apps</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('morningpail')}
                className="min-h-[46px] px-5 py-3 rounded-[16px] inner-panel hover:border-[#7C5CFF]/45 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
              >
                <Layers className="w-4 h-4 text-[#5833FF] dark:text-[#947DFF]" aria-hidden="true" />
                <span>MorningPail Case Study</span>
              </button>

              {PROFILE.resumePdfUrl ? (
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 py-3 rounded-[16px] inner-panel hover:border-[#22D3EE]/45 text-sm font-semibold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Download className="w-4 h-4 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              ) : null}
            </div>

            {/* Stitch Stat Chips Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1" aria-label="Quick profile highlights">
              <span className="px-3 py-1 rounded-full inner-panel text-xs font-semibold text-[#0E7490] dark:text-[#5DE6FF]">
                2.5 yrs
              </span>
              <span className="px-3 py-1 rounded-full inner-panel text-xs font-semibold text-slate-800 dark:text-[#F4F6FB]">
                4 live store apps
              </span>
              <span className="px-3 py-1 rounded-full inner-panel text-xs font-semibold text-[#5833FF] dark:text-[#C5B7FF]">
                Android + iOS
              </span>
              <span className="px-3 py-1 rounded-full inner-panel text-xs font-semibold text-slate-700 dark:text-[#B4BED6]">
                Full Stack (RN + React + Node)
              </span>
            </div>
          </motion.div>

          {/* Right Framed 3D Product Stage (5 cols) — No backdrop-blur directly over WebGL */}
          <div className="lg:col-span-5">
            <div className="relative h-[300px] md:h-[400px] w-full rounded-[18px] border border-slate-900/10 dark:border-white/10 bg-slate-200/60 dark:bg-[#090D1C] overflow-hidden">
              {enable3D ? (
                <Suspense fallback={<StaticProductStageFallback />}>
                  <HeroThreeCanvas
                    screenshotUrl={PROFILE.heroPhoneScreenshotUrl || undefined}
                    onWebglUnavailable={() => setWebglFailed(true)}
                  />
                </Suspense>
              ) : (
                <StaticProductStageFallback />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Stats Bento Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-6">
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.32, delay: idx * 0.05 }}
            className="glass-card rounded-[24px] p-4 sm:p-5 shadow-glass-light dark:shadow-glass flex flex-col justify-between"
          >
            <span
              className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                stat.accent === 'violet'
                  ? 'text-[#5833FF] dark:text-[#C5B7FF]'
                  : 'text-[#0E7490] dark:text-[#5DE6FF]'
              }`}
            >
              {stat.label}
            </span>
            <div className="mt-2">
              <div className="text-xl sm:text-2xl font-extrabold tracking-tight tabular-nums">
                {stat.value}
              </div>
              <p className="text-xs text-slate-600 dark:text-[#B4BED6] mt-1">{stat.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
