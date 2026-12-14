import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Cpu, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BENCHMARK_CLAIMS,
  EDUCATION,
  ENGINEERING_DEEP_DIVES,
  EXPERIENCE_TIMELINE,
} from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('socket-backoff');
  const verifiedClaims = BENCHMARK_CLAIMS.filter((c) => c.verified);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 scroll-mt-24 space-y-10"
    >
      {/* Experience Timeline & Education */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5833FF] dark:text-[#C5B7FF]">
              Career History
            </span>
            <h2 id="experience-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Work Experience
            </h2>
          </div>

          <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-300 dark:before:bg-white/15">
            {EXPERIENCE_TIMELINE.map((role, idx) => (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-5 w-3.5 h-3.5 rounded-full ring-4 ring-slate-100 dark:ring-[#070A14] ${
                    role.accent === 'violet' ? 'bg-[#7C5CFF]' : 'bg-[#22D3EE]'
                  }`}
                />
                <div className="glass-card rounded-[24px] p-5 sm:p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{role.role}</h3>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-[#0E7490] dark:text-[#5DE6FF] mt-0.5">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {role.company} · {role.location}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#5833FF] dark:text-[#C5B7FF] tabular-nums whitespace-nowrap">
                      {role.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {role.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-xs sm:text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed flex items-start gap-2"
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            role.accent === 'violet' ? 'bg-[#7C5CFF]' : 'bg-[#22D3EE]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education Card */}
        <div className="lg:col-span-4 space-y-5">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
              Academic Background
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">Education</h2>
          </div>

          <div className="glass-card rounded-[24px] p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10 space-y-4">
            <div className="w-11 h-11 rounded-[16px] bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-xs font-semibold text-[#0E7490] dark:text-[#5DE6FF] tabular-nums">
                {EDUCATION.period}
              </span>
              <h3 className="text-lg font-bold tracking-tight mt-1">{EDUCATION.degree}</h3>
              <p className="text-sm text-slate-700 dark:text-[#B4BED6] mt-1.5 leading-relaxed">
                {EDUCATION.institution}
              </p>
            </div>
          </div>

          {verifiedClaims.length > 0 ? (
            <div className="glass-card rounded-[24px] p-5 border border-emerald-500/25 space-y-2">
              <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                VERIFIED BENCHMARKS
              </span>
              <ul className="space-y-1.5">
                {verifiedClaims.map((claim) => (
                  <li key={claim.id} className="text-xs text-slate-700 dark:text-[#D5DDF0]">
                    {claim.text}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {/* Engineering Deep Dives (No Unverified Numbers) */}
      <div>
        <div className="mb-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
            Architecture Notes
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
            Engineering Deep Dives
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ENGINEERING_DEEP_DIVES.map((dive) => {
            const isExpanded = expandedId === dive.id;
            const isViolet = dive.accent === 'violet';
            return (
              <article
                key={dive.id}
                className="glass-card rounded-[24px] p-5 sm:p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isViolet
                          ? 'text-[#5833FF] dark:text-[#C5B7FF]'
                          : 'text-[#0E7490] dark:text-[#5DE6FF]'
                      }`}
                    >
                      {dive.category}
                    </span>
                    <Cpu className="w-4 h-4 text-slate-500 dark:text-[#B4BED6]" aria-hidden="true" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold tracking-tight mt-1.5">
                    {dive.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-[#B4BED6] mt-2 leading-relaxed">
                    {dive.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {dive.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-slate-700 dark:text-[#D5DDF0] flex items-start gap-2"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(dive.backoffSteps || dive.schemaExample) && (
                  <div className="mt-4 pt-3 border-t border-slate-900/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : dive.id)}
                      aria-expanded={isExpanded}
                      className="w-full min-h-[38px] px-3 rounded-[12px] inner-panel text-xs font-semibold flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                    >
                      <span>{dive.backoffSteps ? 'Retry Schedule' : 'Schema Sample'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && dive.backoffSteps ? (
                      <div className="mt-2 p-3 rounded-[12px] bg-slate-950 text-[#D5DDF0] font-mono text-[11px] space-y-1 tabular-nums">
                        {dive.backoffSteps.map((s) => (
                          <div key={s.attempt} className="flex justify-between">
                            <span>Attempt #{s.attempt}</span>
                            <span className="text-[#C5B7FF] font-semibold">{s.delay}</span>
                            <span className="text-[#5DE6FF]">{s.jitter}</span>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {isExpanded && dive.schemaExample ? (
                      <pre className="mt-2 p-3 rounded-[12px] bg-slate-950 text-[#D5DDF0] font-mono text-[11px] overflow-x-auto leading-relaxed">
                        {dive.schemaExample}
                      </pre>
                    ) : null}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
