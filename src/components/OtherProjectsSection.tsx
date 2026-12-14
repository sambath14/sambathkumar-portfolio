import React, { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, LayoutGrid } from 'lucide-react';
import { ADMIN_PANELS, AdminPanelItem, OTHER_PROJECTS, OtherProject } from '../data/portfolio';

interface OtherProjectsSectionProps {
  onSelectProject: (project: OtherProject) => void;
  onSelectAdminPanel: (panel: AdminPanelItem) => void;
}

export const OtherProjectsSection: React.FC<OtherProjectsSectionProps> = ({
  onSelectProject,
  onSelectAdminPanel,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 space-y-10"
      aria-labelledby="other-projects-heading"
    >
      {/* Horizontal Swipeable Client & Enterprise Projects */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5833FF] dark:text-[#C5B7FF]">
              Client, Mobility &amp; Enterprise Platforms
            </span>
            <h2 id="other-projects-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Other Client &amp; Internal Projects
            </h2>
            <p className="text-sm text-slate-700 dark:text-[#B4BED6] mt-1.5 max-w-2xl">
              Production ecosystems, Socket.IO ride-hailing, internal courier logistics, and React.js
              RBAC operations consoles.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCards('left')}
              aria-label="Scroll projects left"
              className="w-10 h-10 rounded-full inner-panel flex items-center justify-center hover:border-[#7C5CFF]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('right')}
              aria-label="Scroll projects right"
              className="w-10 h-10 rounded-full inner-panel flex items-center justify-center hover:border-[#7C5CFF]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 no-scrollbar"
        >
          {OTHER_PROJECTS.map((project) => {
            const isViolet = project.accent === 'violet';
            return (
              <article
                key={project.id}
                className="snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[390px] glass-card rounded-[24px] p-5 sm:p-6 shadow-glass-light dark:shadow-glass flex flex-col justify-between border border-slate-900/10 dark:border-white/10 hover:border-[#7C5CFF]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isViolet
                          ? 'text-[#5833FF] dark:text-[#C5B7FF]'
                          : 'text-[#0E7490] dark:text-[#5DE6FF]'
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full inner-panel font-mono text-[10px] font-semibold text-slate-700 dark:text-[#B4BED6]">
                      {project.releaseBadge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight">{project.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-[#B4BED6] mt-2.5 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-[10px] inner-panel font-mono text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="min-h-[40px] px-3.5 rounded-[14px] inner-panel hover:border-[#7C5CFF]/40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                  >
                    <span>Inspect {project.name} Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {project.caseStudyUrl ? (
                    <a
                      href={project.caseStudyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 rounded-[14px] inner-panel text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 7 RBAC Admin Dashboards Directory */}
      <div className="glass-card rounded-[24px] p-5 sm:p-7 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[12px] bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] flex items-center justify-center">
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">
                React.js RBAC Admin Consoles
              </h3>
              <p className="text-xs text-slate-700 dark:text-[#B4BED6]">
                7 operations dashboards engineered with role-based routing &amp; schema forms
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-[#0E7490] dark:text-[#5DE6FF]">
            Select any panel to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ADMIN_PANELS.map((panel) => (
            <button
              key={panel.id}
              type="button"
              onClick={() => onSelectAdminPanel(panel)}
              className="text-left p-4 rounded-[16px] inner-panel hover:border-[#7C5CFF]/45 transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm">{panel.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 dark:text-[#B4BED6] shrink-0" aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] text-[#0E7490] dark:text-[#5DE6FF] block mt-0.5">
                  {panel.domain}
                </span>
                <p className="text-xs text-slate-700 dark:text-[#B4BED6] mt-2 leading-relaxed">
                  {panel.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {panel.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-[#B4BED6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
