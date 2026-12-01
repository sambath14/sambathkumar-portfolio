import React, { useState } from 'react';
import {
  EDUCATION,
  ENGINEERING_DEEP_DIVES,
  EXPERIENCE_TIMELINE,
  PROFILE,
} from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

interface DeepDivesAndExperienceProps {
  onOpenResume: () => void;
}

const TOP_BAR_ACCENT = {
  secondary: 'from-[#4fd8eb] to-transparent',
  primary: 'from-[#aec6ff] to-transparent',
  tertiary: 'from-[#ffb77c] to-transparent',
};

const TEXT_ACCENT = {
  secondary: 'text-[#4fd8eb]',
  primary: 'text-[#aec6ff]',
  tertiary: 'text-[#ffb77c]',
};

export const DeepDivesAndExperience: React.FC<DeepDivesAndExperienceProps> = ({
  onOpenResume,
}) => {
  const [expandedDiveId, setExpandedDiveId] = useState<string | null>('socket-backoff');

  return (
    <div className="space-y-8">
      {/* Engineering Deep Dives */}
      <section className="flex flex-col w-full">
        <div className="flex items-center gap-2 mb-1">
          <MaterialIcon name="hub" className="text-[#4fd8eb] text-[22px]" />
          <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
            Engineering Deep Dives
          </h3>
        </div>
        <p className="text-xs md:text-sm text-[#c2c6d6] mb-4">
          Concrete architectural solutions engineered for production scale.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ENGINEERING_DEEP_DIVES.map((dive) => {
            const isExpanded = expandedDiveId === dive.id;
            return (
              <article
                key={dive.id}
                className="relative p-5 rounded-xl bg-[#1e1f25] border border-[#424753]/25 shadow-md overflow-hidden flex flex-col justify-between"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${
                    TOP_BAR_ACCENT[dive.accent]
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        TEXT_ACCENT[dive.accent]
                      }`}
                    >
                      {dive.category}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        TEXT_ACCENT[dive.accent]
                      }`}
                    >
                      {dive.metricBadge}
                    </span>
                  </div>

                  <h4 className="font-display text-base md:text-[17px] text-[#e2e2e9] font-bold mt-1.5 leading-snug">
                    {dive.title}
                  </h4>

                  <p className="text-xs md:text-[13px] text-[#c2c6d6] mt-2.5 leading-relaxed">
                    {dive.summary}
                  </p>
                </div>

                <div className="mt-4">
                  {dive.comparison ? (
                    <div className="p-3 rounded-lg bg-[#0c0e13] border border-[#424753]/20 font-mono text-xs text-[#c2c6d6] flex items-center justify-between tabular-nums">
                      <span>
                        {dive.comparison.beforeLabel}:{' '}
                        <strong className="text-[#ffb4ab]">{dive.comparison.beforeValue}</strong>
                      </span>
                      <MaterialIcon name="arrow_forward" className="text-[#4fd8eb] text-[16px]" />
                      <span>
                        {dive.comparison.afterLabel}:{' '}
                        <strong className="text-[#4fd8eb]">{dive.comparison.afterValue}</strong>
                      </span>
                    </div>
                  ) : null}

                  {dive.backoffSteps ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedDiveId(isExpanded ? null : dive.id)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#282a2f] hover:bg-[#33353a] text-[#aec6ff] font-mono text-xs font-medium flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>Retry Schedule Inspector</span>
                        <MaterialIcon
                          name={isExpanded ? 'expand_less' : 'expand_more'}
                          className="text-[18px]"
                        />
                      </button>
                      {isExpanded ? (
                        <div className="mt-2 p-3 rounded-lg bg-[#0c0e13] border border-[#424753]/20 font-mono text-[11px] space-y-1.5 tabular-nums">
                          {dive.backoffSteps.map((step) => (
                            <div
                              key={step.attempt}
                              className="flex items-center justify-between text-[#c2c6d6]"
                            >
                              <span>Attempt #{step.attempt}</span>
                              <span className="text-[#aec6ff] font-semibold">{step.delay}</span>
                              <span className="text-[#8c909f]">{step.jitter}</span>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {dive.schemaExample ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedDiveId(isExpanded ? null : dive.id)}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#282a2f] hover:bg-[#33353a] text-[#ffb77c] font-mono text-xs font-medium flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>Schema DSL Sample</span>
                        <MaterialIcon
                          name={isExpanded ? 'expand_less' : 'expand_more'}
                          className="text-[18px]"
                        />
                      </button>
                      {isExpanded ? (
                        <pre className="mt-2 p-3 rounded-lg bg-[#0c0e13] border border-[#424753]/20 font-mono text-[11px] text-[#c2c6d6] overflow-x-auto leading-relaxed">
                          {dive.schemaExample}
                        </pre>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience-section" className="flex flex-col w-full scroll-mt-20">
        <div className="flex items-center gap-2 mb-4">
          <MaterialIcon name="work_history" className="text-[#aec6ff] text-[22px]" />
          <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
            Experience Timeline
          </h3>
        </div>

        <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#424753]/40">
          {EXPERIENCE_TIMELINE.map((role) => (
            <div key={role.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-2 w-3.5 h-3.5 rounded-full ring-4 ring-[#111318] shadow-sm ${
                  role.accent === 'primary' ? 'bg-[#aec6ff]' : 'bg-[#4fd8eb]'
                }`}
              />
              <div className="p-5 rounded-xl bg-[#1e1f25] border border-[#424753]/25 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="font-display text-base md:text-lg text-[#e2e2e9] font-bold">
                      {role.role}
                    </h4>
                    <span className="text-sm text-[#4fd8eb] font-medium">
                      {role.company} · {role.location}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                      role.accent === 'primary' ? 'text-[#aec6ff]' : 'text-[#4fd8eb]'
                    }`}
                  >
                    {role.period}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2 text-xs md:text-sm text-[#c2c6d6] leading-relaxed">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <MaterialIcon
                        name="chevron_right"
                        className={`text-[16px] mt-0.5 shrink-0 ${
                          role.accent === 'primary' ? 'text-[#aec6ff]' : 'text-[#4fd8eb]'
                        }`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Foundation + Resume Download Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Education */}
        <section className="flex flex-col w-full p-5 rounded-2xl bg-[#1e1f25] border border-[#424753]/25 shadow-sm justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MaterialIcon name="school" className="text-[#aec6ff] text-[21px]" />
              <h3 className="font-display text-base md:text-lg text-[#e2e2e9] font-bold">
                Academic Foundation
              </h3>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#282a2f] flex items-center justify-center text-[#aec6ff] shrink-0">
                <MaterialIcon name="apartment" className="text-[22px]" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-xs text-[#4fd8eb] font-semibold tabular-nums">
                  {EDUCATION.period}
                </span>
                <h4 className="font-display text-sm md:text-base text-[#e2e2e9] font-bold mt-0.5">
                  {EDUCATION.degree}
                </h4>
                <p className="text-xs md:text-sm text-[#c2c6d6] mt-1">{EDUCATION.institution}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Resume Dossier Card */}
        <section
          id="resume-card"
          className="flex flex-col w-full p-5 rounded-2xl bg-gradient-to-r from-[#282a2f] via-[#1e1f25] to-[#282a2f] border border-[#424753]/30 shadow-md justify-between"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#4e8eff] text-[#00275d] flex items-center justify-center shrink-0">
                <MaterialIcon name="picture_as_pdf" className="text-[22px]" />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-sm md:text-base text-[#e2e2e9] font-bold truncate">
                  Sambathkumar_S_Resume.pdf
                </h4>
                <span className="font-mono text-xs text-[#c2c6d6] block truncate">
                  Verified Technical Dossier · {PROFILE.experienceYears}
                </span>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#4fd8eb] shrink-0">PDF</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#4e8eff] text-[#00275d] font-mono text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#4fd8eb] hover:text-[#00363d] active:scale-95 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
            >
              <MaterialIcon name="visibility" className="text-[18px]" />
              <span>Preview &amp; Save PDF</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Sambathkumar%20S`}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1e1f25] border border-[#424753]/40 text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#33353a] active:scale-95 transition-all whitespace-nowrap"
            >
              <MaterialIcon name="mail" className="text-[17px] text-[#4fd8eb]" />
              <span>Email Request</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
