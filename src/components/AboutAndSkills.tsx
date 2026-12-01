import React, { useState } from 'react';
import { ENGINEERING_NARRATIVE, SKILL_CLUSTERS } from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

const CLUSTER_TITLE_COLOR = {
  secondary: 'text-[#4fd8eb]',
  primary: 'text-[#aec6ff]',
  tertiary: 'text-[#ffb77c]',
  neutral: 'text-[#e2e2e9]',
};

const SKILL_HIGHLIGHT_COLOR = {
  primary: 'text-[#aec6ff] font-semibold',
  secondary: 'text-[#4fd8eb] font-semibold',
  tertiary: 'text-[#ffb77c] font-semibold',
};

export const AboutAndSkills: React.FC = () => {
  const [selectedCluster, setSelectedCluster] = useState<string>('all');

  const visibleClusters =
    selectedCluster === 'all'
      ? SKILL_CLUSTERS
      : SKILL_CLUSTERS.filter((cluster) => cluster.id === selectedCluster);

  return (
    <div className="space-y-8">
      {/* Engineering Narrative */}
      <section className="flex flex-col w-full bg-[#1e1f25] p-5 md:p-6 rounded-2xl border border-[#424753]/20 shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-[#aec6ff]">
          <MaterialIcon name="terminal" className="text-[20px]" />
          <span className="font-mono text-xs font-semibold tracking-wide">
            {ENGINEERING_NARRATIVE.kicker}
          </span>
        </div>
        <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
          {ENGINEERING_NARRATIVE.headline}
        </h3>
        <p className="text-sm text-[#c2c6d6] mt-2 leading-relaxed max-w-4xl">
          {ENGINEERING_NARRATIVE.body}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#424753]/25">
          {ENGINEERING_NARRATIVE.guarantees.map((guarantee) => (
            <div key={guarantee} className="flex items-start gap-2">
              <MaterialIcon name="check_circle" className="text-[#4fd8eb] text-[18px] mt-0.5 shrink-0" />
              <span className="text-xs md:text-sm text-[#e2e2e9] leading-snug">{guarantee}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Arsenal */}
      <section id="skills-section" className="flex flex-col w-full scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <MaterialIcon name="code_blocks" className="text-[#aec6ff] text-[22px]" />
              <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
                Technical Arsenal
              </h3>
            </div>
            <p className="text-xs text-[#c2c6d6] mt-0.5">
              Core proficiencies across mobile native bridges, state orchestration, and enterprise web
            </p>
          </div>

          {/* Interactive Skill Cluster Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex items-center gap-1 p-1 bg-[#1a1b21] border border-[#424753]/25 rounded-xl overflow-x-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCluster === 'all'}
              onClick={() => setSelectedCluster('all')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'all'
                  ? 'bg-[#282a2f] text-[#aec6ff] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedCluster === 'mobile-frontend'}
              onClick={() => setSelectedCluster('mobile-frontend')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'mobile-frontend'
                  ? 'bg-[#282a2f] text-[#4fd8eb] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Mobile
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedCluster === 'native-performance'}
              onClick={() => setSelectedCluster('native-performance')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'native-performance'
                  ? 'bg-[#282a2f] text-[#aec6ff] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Native
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedCluster === 'state-realtime'}
              onClick={() => setSelectedCluster('state-realtime')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'state-realtime'
                  ? 'bg-[#282a2f] text-[#ffb77c] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Real-Time
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedCluster === 'sdks-cloud'}
              onClick={() => setSelectedCluster('sdks-cloud')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'sdks-cloud'
                  ? 'bg-[#282a2f] text-[#e2e2e9] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Cloud
            </button>
          </div>
        </div>

        <div
          className={`grid gap-3 ${
            visibleClusters.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleClusters.map((cluster) => (
            <div
              key={cluster.id}
              className="p-4 rounded-xl bg-[#282a2f] border border-[#424753]/20 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`font-mono text-[13px] font-semibold ${CLUSTER_TITLE_COLOR[cluster.accent]}`}
                >
                  {cluster.title}
                </span>
                <MaterialIcon name={cluster.icon} className="text-[18px] text-[#c2c6d6]" />
              </div>

              <div className="flex flex-wrap gap-2">
                {cluster.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-2.5 py-1 rounded bg-[#1e1f25] font-mono text-[11px] ${
                      skill.highlight
                        ? SKILL_HIGHLIGHT_COLOR[skill.highlight]
                        : 'text-[#e2e2e9]'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
