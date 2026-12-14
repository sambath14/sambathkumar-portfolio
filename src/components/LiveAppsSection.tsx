import React, { useState } from 'react';
import { ArrowUpRight, BellRing, ExternalLink, ShieldCheck, Smartphone, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { LIVE_APPS_META, LIVE_STORE_APPS, LiveApp } from '../data/portfolio';
import { TiltCard } from './TiltCard';

interface LiveAppsSectionProps {
  onSelectApp: (app: LiveApp) => void;
}

const AppPhoneMockup: React.FC<{ app: LiveApp }> = ({ app }) => {
  const [imgBroken, setImgBroken] = useState(false);
  const isViolet = app.accent === 'violet';

  if (app.screenshotUrl && !imgBroken) {
    return (
      <div className="phone-frame p-2.5 mb-5 overflow-hidden">
        <img
          src={app.screenshotUrl}
          alt={`${app.name} mobile app preview`}
          width={480}
          height={280}
          loading="lazy"
          onError={() => setImgBroken(true)}
          className="w-full h-44 object-cover rounded-[14px]"
        />
      </div>
    );
  }

  return (
    <div className="phone-frame p-3 mb-5 text-[#F4F6FB]">
      <div className="flex items-center justify-between px-1.5 pb-2 mb-2.5 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${isViolet ? 'bg-[#947DFF]' : 'bg-[#5DE6FF]'}`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold text-[#D5DDF0]">{app.name}</span>
        </div>
        <span
          className={`font-mono text-[10px] font-semibold uppercase ${
            isViolet ? 'text-[#C5B7FF]' : 'text-[#5DE6FF]'
          }`}
        >
          {app.platformLabel}
        </span>
      </div>

      <div className="rounded-[12px] bg-[#090E1D]/95 p-3 space-y-2.5 border border-white/10">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p
              className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                isViolet ? 'text-[#C5B7FF]' : 'text-[#5DE6FF]'
              }`}
            >
              {app.category}
            </p>
            <p className="text-sm font-bold text-[#F4F6FB] mt-0.5 line-clamp-1">{app.tagline}</p>
          </div>
          {app.id === 'knf-was-sg' ? (
            <BellRing className="w-5 h-5 text-[#5DE6FF] shrink-0" aria-hidden="true" />
          ) : app.id.startsWith('kadugudabba') ? (
            <Wrench className="w-5 h-5 text-[#C5B7FF] shrink-0" aria-hidden="true" />
          ) : (
            <Smartphone className="w-5 h-5 text-[#C5B7FF] shrink-0" aria-hidden="true" />
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          {app.highlights.slice(0, 2).map((item) => (
            <div
              key={item}
              className="rounded-[10px] bg-[#151E3B] px-2.5 py-2 border border-white/10 text-[11px] text-[#D5DDF0] leading-snug line-clamp-2"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const LiveAppsSection: React.FC<LiveAppsSectionProps> = ({ onSelectApp }) => {
  return (
    <section
      id="apps"
      aria-labelledby="live-apps-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
            {LIVE_APPS_META.eyebrow}
          </span>
          <h2 id="live-apps-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            {LIVE_APPS_META.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6] mt-2 max-w-2xl">
            {LIVE_APPS_META.description}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full inner-panel text-xs font-semibold text-slate-800 dark:text-[#F4F6FB] self-start">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>Verified Public Store Links</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LIVE_STORE_APPS.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.36, delay: index * 0.05 }}
          >
            <TiltCard className="h-full">
              <article className="h-full glass-card rounded-[24px] p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10 hover:border-[#7C5CFF]/45 focus-within:border-[#7C5CFF]/60 transition-colors flex flex-col justify-between">
                <div>
                  {/* Stitch 3D phone-frame preview (or real screenshot with automatic fallback) */}
                  <AppPhoneMockup app={app} />

                  <h3 className="text-xl font-bold tracking-tight">{app.name}</h3>
                  <p className="text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed mt-2">
                    {app.summary}
                  </p>

                  {/* Rounded-full tech badges matching live-apps.html */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {app.stack.map((tech, tIdx) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full inner-panel font-mono text-[11px] font-semibold ${
                          tIdx === 0
                            ? 'text-[#0E7490] dark:text-[#5DE6FF]'
                            : 'text-slate-700 dark:text-[#D5DDF0]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Store Badges & Architecture Notes Button */}
                <div className="mt-5 pt-4 border-t border-slate-900/10 dark:border-white/10 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    {app.playStoreUrl ? (
                      <a
                        href={app.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${app.name} on Google Play (opens in new tab)`}
                        className="min-h-[42px] px-3 rounded-[12px] inner-panel hover:border-[#22D3EE]/50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                      >
                        <span>Google Play</span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    {app.appStoreUrl ? (
                      <a
                        href={app.appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${app.name} on Apple App Store (opens in new tab)`}
                        className="min-h-[42px] px-3 rounded-[12px] inner-panel hover:border-[#7C5CFF]/50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                      >
                        <span>App Store</span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectApp(app)}
                    className="w-full min-h-[40px] px-4 rounded-[12px] bg-slate-900/5 dark:bg-white/5 hover:bg-[#7C5CFF]/15 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-800 dark:text-[#F4F6FB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                  >
                    <span>Inspect {app.name} Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
