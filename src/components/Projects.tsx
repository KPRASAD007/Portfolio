import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Sparkles, X } from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const FILTERS: ProjectCategory[] = [
  'All',
  'SOC & SIEM',
  'Pentest & VAPT',
  'Automation',
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  const spotlight =
    filter === 'All' ? visibleProjects.find((p) => p.spotlight) : undefined;
  const gridProjects = spotlight
    ? visibleProjects.filter((p) => p.id !== spotlight.id)
    : visibleProjects;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="projects"
      className="py-18 md:py-24 surface-elevated border-y border-subtle"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <SectionHeader
              kicker="GitHub Portfolio"
              title="Projects"
              highlight="."
              subtitle="Open-source SIEM platforms, vulnerability scanners, and security tools built on GitHub."
            />
          </div>

          <div className="flex flex-wrap gap-2 pb-2 md:pb-12">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-xl font-mono text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-neutral-950 font-semibold shadow-sm'
                      : 'bento-card text-secondary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Project Spotlight */}
        {spotlight && (
          <div className="mb-6">
            <SpotlightCard
              tilt
              className="rounded-3xl p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[var(--accent-bright)]">
                    /{spotlight.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono text-[11px] font-semibold text-[var(--accent-bright)]">
                    <Sparkles className="w-3 h-3" />
                    <span>FEATURED PROJECT</span>
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {spotlight.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary">
                  {spotlight.title}
                </h3>

                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {spotlight.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {spotlight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-[var(--bg-input)] border border-subtle text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-subtle lg:pl-7 flex flex-col justify-between gap-4">
                <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-bright)]">
                    KEY CAPABILITY
                  </div>
                  <p className="mt-1.5 text-sm text-primary font-medium leading-relaxed">
                    {spotlight.impact}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={spotlight.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-neutral-950 transition-opacity hover:opacity-90"
                    style={{
                      background:
                        'linear-gradient(110deg, var(--accent-bright), var(--accent))',
                    }}
                  >
                    <Github className="w-4 h-4" />
                    <span>View on GitHub</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(spotlight)}
                    className="px-4 py-2.5 rounded-xl text-xs font-mono bento-solid text-primary hover:border-[var(--accent-border)] cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        )}

        {/* Secondary Numbered Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {gridProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              tilt
              className="rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-bright)]">
                      /{project.index}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-[var(--accent-soft)] text-[var(--accent-bright)] border border-[var(--accent-border)]">
                      {project.category}
                    </span>
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                    className="text-muted hover:text-[var(--accent-bright)] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-left group cursor-pointer"
                >
                  <h3 className="font-display text-lg sm:text-xl font-bold text-primary group-hover:text-[var(--accent-bright)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-secondary leading-relaxed">
                    {project.summary}
                  </p>
                </button>
              </div>

              <div className="pt-4 border-t border-subtle space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-[var(--bg-input)] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-bright)] hover:underline"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Repository</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="font-mono text-xs text-muted hover:text-primary cursor-pointer"
                  >
                    Inspect &rarr;
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Pure GitHub Project Inspector Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bento-solid p-6 sm:p-8 shadow-2xl border border-[var(--accent-border)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bento-card flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-[var(--accent-bright)]">
                /{activeProject.index}
              </span>
              <span className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-bright)] border border-[var(--accent-border)]">
                {activeProject.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-primary">
              {activeProject.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
              {activeProject.description}
            </p>

            <div className="mt-4 p-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs sm:text-sm text-primary">
              <span className="font-mono text-[11px] text-[var(--accent-bright)] font-semibold uppercase block mb-1">
                Key Impact
              </span>
              {activeProject.impact}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-input)] border border-subtle text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(110deg, var(--accent-bright), var(--accent))',
                }}
              >
                <Github className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
