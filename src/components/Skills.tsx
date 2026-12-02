import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function Skills() {
  const { skillGroups, softSkills } = portfolioData;
  const [selectedId, setSelectedId] = useState<string>('all');

  const allTools = skillGroups.flatMap((g) =>
    g.tools.map((t) => ({ ...t, groupId: g.id, groupLabel: g.label }))
  );

  const visibleTools =
    selectedId === 'all'
      ? allTools
      : allTools.filter((tool) => tool.groupId === selectedId);

  return (
    <section id="skills" className="py-16 md:py-22 surface-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Technical Proficiency"
          title="Skills that sharpen"
          highlight="my craft."
        />

        {/* Compact Horizontal Domain Filter */}
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bento-solid mb-6">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-medium transition-all cursor-pointer ${
              selectedId === 'all'
                ? 'bg-[var(--accent)] text-neutral-950 font-semibold shadow-sm'
                : 'text-secondary hover:text-primary'
            }`}
          >
            All ({allTools.length})
          </button>
          {skillGroups.map((group) => {
            const isActive = group.id === selectedId;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedId(group.id)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent)] text-neutral-950 font-semibold shadow-sm'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Compact 4-Column Spotlight Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {visibleTools.map((tool) => (
            <SpotlightCard
              key={`${tool.groupId}-${tool.name}`}
              className="rounded-xl px-4 py-3 flex items-center justify-between gap-2 hover:-translate-y-0.5"
            >
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold text-primary truncate">
                  {tool.name}
                </div>
                <div className="font-mono text-[11px] text-muted truncate">
                  {tool.focus}
                </div>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--teal)] shrink-0 opacity-80" />
            </SpotlightCard>
          ))}
        </div>

        {/* Compact Soft Skills Strip */}
        <div className="mt-8 bento-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase text-[var(--accent-bright)] shrink-0">
              <Sparkles className="w-4 h-4" />
              <span>Soft Skills</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full font-mono text-xs bg-[var(--accent-soft)] border border-[var(--accent-border)] text-primary hover:bg-[var(--accent)] hover:text-neutral-950 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
