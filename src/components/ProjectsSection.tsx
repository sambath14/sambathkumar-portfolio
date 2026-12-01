import React, { useState } from 'react';
import {
  ADMIN_PANELS,
  AdminPanel,
  FEATURED_MOBILE_PROJECTS,
  MAINTENANCE_APPS,
  MobileProject,
} from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

interface ProjectsSectionProps {
  onSelectMobileProject: (project: MobileProject) => void;
  onSelectAdminPanel: (panel: AdminPanel) => void;
}

const ACCENT_ICON_COLOR = {
  primary: 'text-[#aec6ff]',
  secondary: 'text-[#4fd8eb]',
  tertiary: 'text-[#ffb77c]',
  neutral: 'text-[#c2c6d6]',
};

const ACCENT_LABEL_COLOR = {
  primary: 'text-[#aec6ff]',
  secondary: 'text-[#4fd8eb]',
  tertiary: 'text-[#ffb77c]',
  neutral: 'text-[#c2c6d6]',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectMobileProject,
  onSelectAdminPanel,
}) => {
  const [projectFilter, setProjectFilter] = useState<'all' | 'live' | 'enterprise'>('all');

  const filteredProjects =
    projectFilter === 'all'
      ? FEATURED_MOBILE_PROJECTS
      : FEATURED_MOBILE_PROJECTS.filter((p) => p.filterGroup === projectFilter);

  const detailedPanels = ADMIN_PANELS.filter((p) => !p.isCompact);
  const compactPanels = ADMIN_PANELS.filter((p) => p.isCompact);

  return (
    <div className="space-y-8">
      {/* Featured Mobile Applications */}
      <section id="projects-section" className="flex flex-col w-full scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <MaterialIcon name="devices" className="text-[#4fd8eb] text-[22px]" />
              <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
                Featured Mobile Apps
              </h3>
              <span className="font-mono text-xs text-[#4fd8eb] font-semibold tabular-nums">
                · {FEATURED_MOBILE_PROJECTS.length} Projects
              </span>
            </div>
            <p className="text-xs text-[#c2c6d6] mt-0.5">
              Architected and shipped to production users. Select any card for architecture details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter mobile projects"
            className="flex items-center gap-1 p-1 bg-[#1a1b21] border border-[#424753]/25 rounded-xl self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={projectFilter === 'all'}
              onClick={() => setProjectFilter('all')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                projectFilter === 'all'
                  ? 'bg-[#282a2f] text-[#aec6ff] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              All ({FEATURED_MOBILE_PROJECTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={projectFilter === 'live'}
              onClick={() => setProjectFilter('live')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                projectFilter === 'live'
                  ? 'bg-[#282a2f] text-[#4fd8eb] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Store Live (2)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={projectFilter === 'enterprise'}
              onClick={() => setProjectFilter('enterprise')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                projectFilter === 'enterprise'
                  ? 'bg-[#282a2f] text-[#ffb77c] font-semibold'
                  : 'text-[#c2c6d6] hover:text-[#e2e2e9]'
              }`}
            >
              Platform &amp; Ops (3)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project, idx) => {
            const isOddLast =
              filteredProjects.length % 2 === 1 && idx === filteredProjects.length - 1;
            return (
              <article
                key={project.id}
                className={`p-5 rounded-xl bg-[#1e1f25] border border-[#424753]/25 shadow-md flex flex-col justify-between transition-colors hover:border-[#424753]/60 ${
                  isOddLast ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h4 className="font-display text-lg text-[#e2e2e9] font-bold">
                          {project.name}
                        </h4>
                        <span className="text-[#424753]" aria-hidden="true">
                          ·
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            ACCENT_LABEL_COLOR[project.accent]
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[#c2c6d6] mt-0.5">
                        {project.stackLine}
                      </p>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-lg bg-[#282a2f] flex items-center justify-center shrink-0 ${
                        ACCENT_ICON_COLOR[project.accent]
                      }`}
                    >
                      <MaterialIcon name={project.icon} className="text-[20px]" />
                    </div>
                  </div>

                  <p className="text-sm text-[#c2c6d6] mt-3 leading-relaxed">{project.summary}</p>

                  {/* Technical specs */}
                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {project.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded bg-[#282a2f] font-mono text-[11px] text-[#e2e2e9]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  {/* Verified Live Store Links */}
                  {project.appStoreUrl && project.playStoreUrl ? (
                    <div className="grid grid-cols-2 gap-2.5 mb-3.5">
                      <a
                        href={project.appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-3 rounded-lg bg-[#282a2f] text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap"
                      >
                        <MaterialIcon name="file_download" className="text-[17px] text-[#aec6ff]" />
                        <span>App Store</span>
                      </a>
                      <a
                        href={project.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-3 rounded-lg bg-[#282a2f] text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap"
                      >
                        <MaterialIcon name="android" className="text-[17px] text-[#4fd8eb]" />
                        <span>Play Store</span>
                      </a>
                    </div>
                  ) : null}

                  <div className="pt-3 border-t border-[#424753]/25 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[11px] font-semibold block truncate ${
                          ACCENT_LABEL_COLOR[project.accent]
                        }`}
                      >
                        {project.statusLabel}
                      </span>
                      <span className="font-mono text-[10px] text-[#c2c6d6]">
                        {project.companyLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMobileProject(project)}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#282a2f] hover:bg-[#33353a] text-[#aec6ff] font-mono text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
                    >
                      <span>Architecture</span>
                      <MaterialIcon name="arrow_forward" className="text-[15px]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* iOS Maintenance & Release Engineering */}
      <section className="flex flex-col w-full bg-[#1a1b21] p-5 md:p-6 rounded-2xl border border-[#424753]/20">
        <div className="flex items-center gap-2 mb-1.5">
          <MaterialIcon name="build_circle" className="text-[#aec6ff] text-[22px]" />
          <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
            iOS Maintenance &amp; Release Engineering
          </h3>
        </div>
        <p className="text-xs md:text-sm text-[#c2c6d6] mb-4 leading-relaxed max-w-3xl">
          Targeted production engagements: resolving critical platform-specific iOS build issues,
          memory leaks, CocoaPods dependency conflicts, and executing smooth App Store approval
          cycles.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MAINTENANCE_APPS.map((app) => (
            <div
              key={app.id}
              className="p-4 rounded-xl bg-[#1e1f25] border border-[#424753]/20 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-display text-[15px] text-[#e2e2e9] font-bold">
                      {app.name}
                    </h4>
                    <p className="font-mono text-[11px] text-[#aec6ff] mt-0.5">{app.role}</p>
                  </div>
                  <span
                    className={`font-mono text-[11px] font-medium whitespace-nowrap shrink-0 ${
                      app.accent === 'primary' ? 'text-[#aec6ff]' : 'text-[#4fd8eb]'
                    }`}
                  >
                    {app.platforms}
                  </span>
                </div>
                <p className="text-xs md:text-[13px] text-[#c2c6d6] mt-2.5 leading-relaxed">
                  {app.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <a
                  href={app.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-lg bg-[#282a2f] text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap"
                >
                  <MaterialIcon name="file_download" className="text-[16px] text-[#aec6ff]" />
                  <span>App Store</span>
                </a>
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-lg bg-[#282a2f] text-[#e2e2e9] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#37393f] active:scale-95 transition-all whitespace-nowrap"
                >
                  <MaterialIcon name="android" className="text-[16px] text-[#4fd8eb]" />
                  <span>Play Store</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Web & Admin Panels */}
      <section className="flex flex-col w-full">
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2">
            <MaterialIcon name="dashboard" className="text-[#aec6ff] text-[22px]" />
            <h3 className="font-display text-lg md:text-xl text-[#e2e2e9] font-bold">
              Web &amp; Admin Panels
            </h3>
          </div>
          <span className="font-mono text-xs text-[#c2c6d6] tabular-nums">
            7 Enterprise Panels
          </span>
        </div>
        <p className="text-xs md:text-sm text-[#c2c6d6] mb-4 max-w-3xl">
          Architected custom React.js administration systems built around strict Role-Based Access
          Control (RBAC), performant data tables, and dynamic form renderers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          {detailedPanels.map((panel) => (
            <button
              key={panel.id}
              type="button"
              onClick={() => onSelectAdminPanel(panel)}
              className="text-left p-4 rounded-xl bg-[#1e1f25] border border-[#424753]/25 hover:border-[#aec6ff]/40 shadow-sm flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5 mb-2.5">
                  <div
                    className={`p-2 rounded-lg bg-[#282a2f] shrink-0 ${
                      ACCENT_ICON_COLOR[panel.accent]
                    }`}
                  >
                    <MaterialIcon name={panel.icon} className="text-[19px]" />
                  </div>
                  <span
                    className={`font-mono text-[11px] font-medium ${
                      ACCENT_LABEL_COLOR[panel.accent]
                    }`}
                  >
                    {panel.domain}
                  </span>
                </div>
                <h4 className="font-display text-sm text-[#e2e2e9] font-bold leading-snug">
                  {panel.name}
                </h4>
                <p className="text-xs text-[#c2c6d6] mt-1.5 leading-relaxed">{panel.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-[#424753]/20 font-mono text-[11px] text-[#c2c6d6]">
                {panel.stack.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    {idx > 0 ? <span className="text-[#8c909f]">·</span> : null}
                    <span className={idx === 0 ? ACCENT_LABEL_COLOR[panel.accent] : ''}>
                      {tech}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Compact grid for remaining 4 operations dashboards */}
        <div className="p-4 rounded-xl bg-[#282a2f] border border-[#424753]/20 flex flex-col">
          <span className="font-mono text-[11px] text-[#c2c6d6] tracking-wide mb-2.5">
            Additional Operations Dashboards (Click to inspect)
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {compactPanels.map((panel) => (
              <button
                key={panel.id}
                type="button"
                onClick={() => onSelectAdminPanel(panel)}
                className="p-3 rounded-lg bg-[#1e1f25] border border-[#424753]/20 hover:border-[#aec6ff]/40 text-left transition-colors cursor-pointer min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
              >
                <div className="font-display text-[13px] text-[#e2e2e9] font-bold flex items-center justify-between gap-1">
                  <span className="truncate">{panel.name}</span>
                  <MaterialIcon
                    name="arrow_outward"
                    className="text-[14px] text-[#8c909f] shrink-0"
                  />
                </div>
                <div className="text-[11px] text-[#c2c6d6] mt-0.5 truncate">{panel.domain}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
