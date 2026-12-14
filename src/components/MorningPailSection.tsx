import React from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Bell,
  Camera,
  CheckCircle2,
  Clock,
  Database,
  Download,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Play,
  Server,
  ShieldCheck,
  Smartphone,
  Wallet,
  WifiOff,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { MORNINGPAIL_CASE_STUDY } from '../data/portfolio';

const CAPABILITY_ICONS = [Wallet, Clock, ShieldCheck, WifiOff, Camera, Bell];

export const MorningPailSection: React.FC = () => {
  const { links, productScreens } = MORNINGPAIL_CASE_STUDY;
  const hasAnyLink = Boolean(
    links.demoVideoUrl || links.liveCrmUrl || links.githubRepoUrl || links.apkDownloadUrl
  );

  const customerScreen = productScreens[0];
  const adminScreen = productScreens[1];
  const riderScreen = productScreens[2];

  return (
    <section
      id="morningpail"
      aria-labelledby="morningpail-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.42 }}
        className="glass-card rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-glass-light dark:shadow-glass border border-[#7C5CFF]/25 space-y-10"
      >
        {/* Case Study Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-900/10 dark:border-white/10">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] border border-[#7C5CFF]/30">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              {MORNINGPAIL_CASE_STUDY.badge}
            </span>
            <h2 id="morningpail-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {MORNINGPAIL_CASE_STUDY.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6] leading-relaxed">
              {MORNINGPAIL_CASE_STUDY.subtitle}
            </p>

            {/* Action Links: Strictly hidden when empty */}
            {hasAnyLink ? (
              <div className="flex flex-wrap gap-3 pt-2">
                {links.demoVideoUrl ? (
                  <a
                    href={links.demoVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 rounded-[14px] bg-[#FFB020] hover:bg-[#FFBA4B] text-[#120D02] text-xs font-bold inline-flex items-center gap-2"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Watch Demo</span>
                  </a>
                ) : null}
                {links.liveCrmUrl ? (
                  <a
                    href={links.liveCrmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 rounded-[14px] inner-panel text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                    <span>Live CRM</span>
                  </a>
                ) : null}
                {links.githubRepoUrl ? (
                  <a
                    href={links.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 rounded-[14px] inner-panel text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <Github className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : null}
                {links.apkDownloadUrl ? (
                  <a
                    href={links.apkDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 rounded-[14px] inner-panel text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                    <span>Download APK</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {MORNINGPAIL_CASE_STUDY.chapters.map((c) => (
              <span
                key={c.id}
                className="px-2.5 py-1 rounded-full inner-panel font-mono text-[11px] font-medium text-slate-700 dark:text-[#B4BED6]"
              >
                {c.step} · {c.title}
              </span>
            ))}
          </div>
        </div>

        {/* Chapters 01 & 02 Asymmetric Bento (5 cols + 7 cols) matching morningpail.html */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <article className="md:col-span-5 inner-panel rounded-[20px] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-300 shrink-0">
                <AlertCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                CHAPTER 01 · THE PROBLEM
              </span>
            </div>
            <h3 className="text-lg font-bold tracking-tight">
              {MORNINGPAIL_CASE_STUDY.problem.heading}
            </h3>
            <p className="text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed">
              {MORNINGPAIL_CASE_STUDY.problem.description}
            </p>
            <ul className="space-y-2 pt-1">
              {MORNINGPAIL_CASE_STUDY.problem.painPoints.map((point) => (
                <li
                  key={point}
                  className="text-xs sm:text-[13px] text-slate-700 dark:text-[#D5DDF0] flex items-start gap-2"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="md:col-span-7 inner-panel rounded-[20px] p-6 space-y-3 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#7C5CFF]/15 blur-2xl pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF]/15 border border-[#7C5CFF]/30 flex items-center justify-center text-[#5833FF] dark:text-[#C5B7FF] shrink-0">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs font-bold text-[#5833FF] dark:text-[#C5B7FF]">
                CHAPTER 02 · THE SOLUTION
              </span>
            </div>
            <h3 className="text-lg font-bold tracking-tight">
              {MORNINGPAIL_CASE_STUDY.solution.heading}
            </h3>
            <p className="text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed">
              {MORNINGPAIL_CASE_STUDY.solution.description}
            </p>
            <ul className="space-y-2 pt-1">
              {MORNINGPAIL_CASE_STUDY.solution.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="text-xs sm:text-[13px] text-slate-700 dark:text-[#D5DDF0] flex items-start gap-2"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Chapter 03: Three Surfaces Side-by-Side 3D Perspective Stage matching morningpail.html */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-[#5DE6FF]">
                CHAPTER 03 · THE PRODUCT
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                Customer App, Admin CRM &amp; Rider App
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-[#B4BED6] max-w-md">
              Three coordinated client surfaces backed by illustrative sample UI workflows.
            </p>
          </div>

          <div className="perspective-stage grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
            {/* Customer App (Left 3D Phone) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="tilt-left w-full max-w-[270px] rounded-[22px] bg-[#13192D] text-[#F4F6FB] border border-white/15 p-3 shadow-2xl">
                <div className="w-14 h-1 bg-white/20 rounded-full mx-auto mb-3" />
                <div className="rounded-[16px] bg-[#080C18] p-3.5 space-y-3 border border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#5DE6FF] uppercase">
                      {customerScreen.label}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-[#D5DDF0]">
                      {customerScreen.sampleBadge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {customerScreen.previewRows.map((row) => (
                      <div
                        key={row.title}
                        className="p-2.5 rounded-[12px] bg-[#151D37] border border-white/10"
                      >
                        <p className="text-xs font-semibold text-[#F4F6FB]">{row.title}</p>
                        <p className="font-mono text-[10px] text-[#B4BED6] mt-0.5">{row.meta}</p>
                      </div>
                    ))}
                  </div>
                  <div className="py-2 rounded-[10px] bg-[#7C5CFF]/25 border border-[#7C5CFF]/40 text-center font-mono text-[11px] font-semibold text-[#E6DEFF]">
                    {customerScreen.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Admin CRM (Center Laptop Frame) */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="tilt-center w-full max-w-xl rounded-[22px] bg-[#13192D] text-[#F4F6FB] border border-white/15 p-3.5 shadow-2xl">
                <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[11px] text-[#B4BED6]">
                      MorningPail Admin CRM
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#22D3EE]/15 font-mono text-[10px] text-[#5DE6FF]">
                    {adminScreen.sampleBadge}
                  </span>
                </div>

                <div className="rounded-[16px] bg-[#080C18] p-4 space-y-3 border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#C5B7FF]">
                      OPERATIONS CRM · {adminScreen.role.toUpperCase()}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#22D3EE]/15 text-[#5DE6FF] font-mono text-[10px]">
                      IST Cutoff Locked
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {adminScreen.previewRows.map((row) => (
                      <div
                        key={row.title}
                        className="p-3 rounded-[12px] bg-[#151D37] border border-white/10"
                      >
                        <p className="text-xs font-semibold text-[#F4F6FB] leading-snug">{row.title}</p>
                        <p className="font-mono text-[10px] text-[#5DE6FF] mt-1">{row.meta}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                    {adminScreen.highlights.map((h) => (
                      <li key={h} className="text-[11px] text-[#D5DDF0] flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5DE6FF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Rider App (Right 3D Phone) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="tilt-right w-full max-w-[270px] rounded-[22px] bg-[#13192D] text-[#F4F6FB] border border-white/15 p-3 shadow-2xl">
                <div className="w-14 h-1 bg-white/20 rounded-full mx-auto mb-3" />
                <div className="rounded-[16px] bg-[#080C18] p-3.5 space-y-3 border border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#C5B7FF] uppercase">
                      {riderScreen.label}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-[#D5DDF0]">
                      {riderScreen.sampleBadge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {riderScreen.previewRows.map((row) => (
                      <div
                        key={row.title}
                        className="p-2.5 rounded-[12px] bg-[#151D37] border border-white/10"
                      >
                        <p className="text-xs font-semibold text-[#F4F6FB]">{row.title}</p>
                        <p className="font-mono text-[10px] text-[#5DE6FF] mt-0.5">{row.meta}</p>
                      </div>
                    ))}
                  </div>
                  <div className="py-2 rounded-[10px] bg-[#22D3EE]/20 border border-[#22D3EE]/40 text-center font-mono text-[11px] font-semibold text-[#5DE6FF]">
                    {riderScreen.role}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 04: Core Capabilities Grid matching morningpail.html */}
        <div className="space-y-5">
          <div>
            <span className="font-mono text-xs font-bold text-[#5833FF] dark:text-[#C5B7FF]">
              CHAPTER 04 · CORE CAPABILITIES
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
              Engineered for Pre-Dawn Delivery Reliability
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MORNINGPAIL_CASE_STUDY.capabilities.map((cap, i) => {
              const Icon = CAPABILITY_ICONS[i % CAPABILITY_ICONS.length];
              const isViolet = i % 2 === 0;
              return (
                <div
                  key={cap.title}
                  className="group inner-panel rounded-[20px] p-5 hover:border-[#7C5CFF]/50 hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-all duration-200 space-y-3"
                >
                  <div
                    className={`w-12 h-12 rounded-[14px] flex items-center justify-center border group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform duration-200 ${
                      isViolet
                        ? 'bg-[#7C5CFF]/15 border-[#7C5CFF]/30 text-[#5833FF] dark:text-[#C5B7FF]'
                        : 'bg-[#22D3EE]/15 border-[#22D3EE]/30 text-[#0E7490] dark:text-[#5DE6FF]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-bold tracking-tight">{cap.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chapter 05: Horizontal Cloud Topology matching morningpail.html */}
        <div className="inner-panel rounded-[20px] p-6 sm:p-8 space-y-6">
          <div>
            <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-[#5DE6FF]">
              CHAPTER 05 · SYSTEM ARCHITECTURE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
              Full-Stack Cloud Topology
            </h3>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Node 1: Mobile App */}
            <div className="flex-1 rounded-[18px] bg-white/80 dark:bg-[#0B1021] border border-[#7C5CFF]/40 p-5 shadow-md animate-float-slow">
              <div className="flex items-center gap-2.5 mb-2">
                <Smartphone className="w-4 h-4 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-[#5833FF] dark:text-[#C5B7FF]">
                  CLIENT
                </span>
              </div>
              <h4 className="text-base font-bold">{MORNINGPAIL_CASE_STUDY.architecture.nodes[0].title}</h4>
              <p className="text-xs text-slate-700 dark:text-[#B4BED6] mt-1">
                {MORNINGPAIL_CASE_STUDY.architecture.nodes[0].detail}
              </p>
            </div>

            <div className="flex items-center justify-center text-[#0E7490] dark:text-[#5DE6FF] animate-pulse-line shrink-0">
              <ArrowLeftRight className="w-6 h-6 rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>

            {/* Node 2: REST API */}
            <div className="flex-1 rounded-[18px] bg-white/80 dark:bg-[#0B1021] border border-[#22D3EE]/40 p-5 shadow-md animate-float-slow">
              <div className="flex items-center gap-2.5 mb-2">
                <Server className="w-4 h-4 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-[#5DE6FF]">
                  CORE API · RENDER
                </span>
              </div>
              <h4 className="text-base font-bold">{MORNINGPAIL_CASE_STUDY.architecture.nodes[1].title}</h4>
              <p className="text-xs text-slate-700 dark:text-[#B4BED6] mt-1">
                {MORNINGPAIL_CASE_STUDY.architecture.nodes[1].detail}
              </p>
            </div>

            <div className="flex items-center justify-center text-[#5833FF] dark:text-[#C5B7FF] animate-pulse-line shrink-0">
              <ArrowLeftRight className="w-6 h-6 rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>

            {/* Node 3: PostgreSQL */}
            <div className="flex-1 rounded-[18px] bg-white/80 dark:bg-[#0B1021] border border-[#7C5CFF]/40 p-5 shadow-md animate-float-slow">
              <div className="flex items-center gap-2.5 mb-2">
                <Database className="w-4 h-4 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-[#5833FF] dark:text-[#C5B7FF]">
                  PERSISTENCE
                </span>
              </div>
              <h4 className="text-base font-bold">{MORNINGPAIL_CASE_STUDY.architecture.nodes[2].title}</h4>
              <p className="text-xs text-slate-700 dark:text-[#B4BED6] mt-1">
                {MORNINGPAIL_CASE_STUDY.architecture.nodes[2].detail}
              </p>
            </div>
          </div>

          {/* Supporting Services Row matching morningpail.html */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-slate-900/10 dark:border-white/10">
            <div className="flex items-center gap-3.5 p-4 rounded-[16px] bg-white/60 dark:bg-[#0B1021]/80 border border-slate-900/10 dark:border-white/10">
              <Globe className="w-5 h-5 text-[#0E7490] dark:text-[#5DE6FF] shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-bold">Admin CRM</h4>
                <p className="text-xs text-slate-700 dark:text-[#B4BED6]">
                  React + Vite + Tailwind CSS
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 p-4 rounded-[16px] bg-white/60 dark:bg-[#0B1021]/80 border border-slate-900/10 dark:border-white/10">
              <Zap className="w-5 h-5 text-[#5833FF] dark:text-[#C5B7FF] shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-bold">FCM Push &amp; Cloud</h4>
                <p className="text-xs text-slate-700 dark:text-[#B4BED6]">
                  Firebase Cloud Messaging · Render
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
