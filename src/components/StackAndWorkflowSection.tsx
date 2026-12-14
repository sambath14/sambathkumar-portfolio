import React from 'react';
import { Bot, CheckCircle2, Cloud, Code2, Cpu, Server, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AI_WORKFLOW, SKILL_GROUPS } from '../data/portfolio';
import { TiltCard } from './TiltCard';

const SKILL_ICONS = [Code2, Server, Cloud];

export const StackAndWorkflowSection: React.FC = () => {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 scroll-mt-24 space-y-12"
    >
      {/* Technical Skills Matrix */}
      <div>
        <div className="mb-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
            Technical Capabilities
          </span>
          <h2 id="stack-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Full-Stack Engineering Stack
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6] mt-1.5 max-w-2xl">
            Production experience across React Native CLI mobile apps, React.js RBAC dashboards,
            Node.js APIs, and relational/NoSQL databases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
            const isViolet = group.accent === 'violet';
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: idx * 0.05 }}
                className="glass-card rounded-[24px] p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">{group.title}</h3>
                    <p className="text-xs text-slate-700 dark:text-[#B4BED6] mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 ${
                      isViolet
                        ? 'bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF]'
                        : 'bg-[#22D3EE]/15 text-[#0E7490] dark:text-[#5DE6FF]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors ${
                        skill.primary
                          ? isViolet
                            ? 'bg-[#7C5CFF]/15 text-[#4B27D9] dark:text-[#D1C4FF] border border-[#7C5CFF]/35 font-semibold'
                            : 'bg-[#22D3EE]/15 text-[#0E7490] dark:text-[#8EF0FF] border border-[#22D3EE]/35 font-semibold'
                          : 'inner-panel text-slate-800 dark:text-[#D5DDF0]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Stitch ai-workflow.html: 1px Violet-Cyan Glow Banner + 3 Tilting Pillar Cards */}
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="relative group"
        >
          {/* 1px Violet-to-Cyan Gradient Glow Border matching ai-workflow.html */}
          <div
            aria-hidden="true"
            className="absolute -inset-[1px] rounded-[24px] bg-gradient-to-r from-[#7C5CFF] via-[#5DE6FF] to-[#22D3EE] opacity-55 group-hover:opacity-85 blur-[2px] transition-opacity duration-300"
          />

          <div className="relative glass-card-strong rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-glass-light dark:shadow-glass overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#22D3EE]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#7C5CFF]/15 blur-3xl" />

            <div className="relative z-10 space-y-5">
              {/* Top AI Tool Badges matching ai-workflow.html */}
              <div className="flex flex-wrap items-center gap-2.5">
                {AI_WORKFLOW.tools.map((tool, i) => (
                  <div
                    key={tool.name}
                    title={tool.role}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full inner-panel text-xs font-semibold text-slate-800 dark:text-[#F4F6FB]"
                  >
                    {i === 0 ? (
                      <Sparkles className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
                    ) : i === 1 ? (
                      <Code2 className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
                    ) : (
                      <Bot className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
                    )}
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>

              <div className="max-w-3xl space-y-2.5">
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {AI_WORKFLOW.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6] leading-relaxed">
                  {AI_WORKFLOW.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Three 3D Tilting Use-Case Cards matching ai-workflow.html */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AI_WORKFLOW.pillars.map((pillar) => {
            const isViolet = pillar.accent === 'violet';
            return (
              <TiltCard key={pillar.id} className="h-full">
                <article className="h-full glass-card rounded-[24px] p-6 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/10 hover:border-[#7C5CFF]/45 transition-colors flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-[14px] border flex items-center justify-center ${
                        isViolet
                          ? 'bg-[#7C5CFF]/15 border-[#7C5CFF]/30 text-[#5833FF] dark:text-[#C5B7FF]'
                          : 'bg-[#22D3EE]/15 border-[#22D3EE]/30 text-[#0E7490] dark:text-[#5DE6FF]'
                      }`}
                    >
                      <Cpu className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold tracking-tight">{pillar.title}</h4>
                    <p className="text-sm text-slate-700 dark:text-[#B4BED6] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-900/10 dark:border-white/10">
                    {pillar.practices.map((p) => (
                      <li
                        key={p}
                        className="text-xs text-slate-700 dark:text-[#D5DDF0] flex items-center gap-2"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
