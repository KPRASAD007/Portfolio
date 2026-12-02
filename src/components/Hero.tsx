import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FolderGit2,
  Github,
  Linkedin,
  ShieldCheck,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const ROLE_SCOPES: Record<string, { code: string; scope: string; stack: string }> = {
  'Cybersecurity Analyst': {
    code: 'SEC-OPS',
    scope: 'End-to-end risk assessment, security posture hardening, and threat mitigation.',
    stack: 'Splunk · Wireshark · MITRE ATT&CK · SOAR',
  },
  'SOC Analyst': {
    code: 'BLUE-TEAM',
    scope: 'Real-time SIEM alert triage, log correlation, incident escalation, and threat hunting.',
    stack: 'Splunk · Wireshark · MITRE ATT&CK · Python',
  },
  'Security Researcher': {
    code: 'RESEARCH',
    scope: 'Vulnerability analysis, adversary TTP investigation, and technical security publications.',
    stack: 'CyberChef · Exploit Database · CISA KEV · OSINT',
  },
  'VAPT Specialist': {
    code: 'OFFENSIVE',
    scope: 'Manual & automated web, API, and network penetration testing with actionable PoCs.',
    stack: 'Burp Suite · OWASP ZAP · Nmap · SQLmap · Metasploit',
  },
};

export function Hero() {
  const { identity, metrics, projects, blogPosts } = portfolioData;
  const [activeRole, setActiveRole] = useState(0);

  const selectedRoleName = identity.roles[activeRole];
  const selectedScope =
    ROLE_SCOPES[selectedRoleName] ?? Object.values(ROLE_SCOPES)[0];

  const flagshipProject = projects[0];
  const latestPost = blogPosts[0];

  return (
    <section
      id="home"
      className="relative pt-24 md:pt-28 pb-16 md:pb-24 blueprint-grid overflow-hidden"
    >
      {/* Warm Amber Editorial Beam */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="hero-beam absolute -top-36 right-1/4 w-[580px] h-[240px] rounded-full blur-[150px]"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-strong) 0%, #fde68a 100%)',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-subtle">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
            SECURITY PORTFOLIO <span className="text-[var(--accent)]">//</span> 2026
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-[var(--bg-card-solid)] border border-card hover:border-emerald-500/40 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-primary transition-colors"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span>{identity.availability}</span>
          </a>
        </div>

        {/* Asymmetric Magazine Masthead Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-bold tracking-tight heading-metallic leading-[1.02]">
              {identity.fullName}
            </h1>
            <p className="mt-4 font-display text-lg sm:text-xl font-medium text-secondary leading-snug max-w-2xl">
              {identity.headline}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:pb-1">
            <p className="text-sm text-muted leading-relaxed">{identity.summary}</p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-neutral-950 transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-500/20"
                style={{
                  background:
                    'linear-gradient(110deg, var(--accent-bright), var(--accent))',
                }}
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium bento-solid text-primary hover:border-[var(--accent-border)] transition-colors"
              >
                <Github className="w-4 h-4 text-[var(--accent-bright)]" />
                <span>GitHub</span>
              </a>

              <a
                href={identity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium bento-solid text-primary hover:border-[var(--accent-border)] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[var(--accent-bright)]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* 12-Column Asymmetric Interactive Bento Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Col 1–6: Interactive Role & Operational Scope Switcher */}
          <div className="lg:col-span-6 shine-border">
            <div className="h-full rounded-[19px] bg-[var(--bg-card-solid)] p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent-bright)]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>ROLE SPECIALIZATIONS</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {selectedScope.code}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {identity.roles.map((role, idx) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(idx)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        idx === activeRole
                          ? 'bg-[var(--accent)] text-neutral-950 font-semibold'
                          : 'bg-[var(--bg-input)] border border-subtle text-secondary hover:text-primary'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>

                <p className="text-sm text-secondary leading-relaxed">
                  {selectedScope.scope}
                </p>
              </div>

              <div className="pt-3.5 border-t border-subtle font-mono text-[11px] text-muted">
                {selectedScope.stack}
              </div>
            </div>
          </div>

          {/* Col 7–9: Flagship Engineering Project Quick Tile */}
          <a href="#projects" className="lg:col-span-3 group block">
            <SpotlightCard
              tilt
              className="h-full rounded-[20px] p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)]">
                  <FolderGit2 className="w-4 h-4" />
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-[var(--accent-bright)] transition-colors" />
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-bright)]">
                  FLAGSHIP BUILD
                </div>
                <div className="mt-1 font-display text-base font-bold text-primary leading-snug">
                  {flagshipProject.title}
                </div>
                <p className="mt-1.5 text-xs text-muted line-clamp-2">
                  {flagshipProject.summary}
                </p>
              </div>

              <div className="font-mono text-[11px] text-secondary">
                Explore {projects.length} Repositories &rarr;
              </div>
            </SpotlightCard>
          </a>

          {/* Col 10–12: Latest Research Publication Quick Tile */}
          <a href="#blog" className="lg:col-span-3 group block">
            <SpotlightCard
              tilt
              className="h-full rounded-[20px] p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)]">
                  <BookOpen className="w-4 h-4" />
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-[var(--accent-bright)] transition-colors" />
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-bright)]">
                  LATEST PUBLICATION
                </div>
                <div className="mt-1 font-display text-base font-bold text-primary leading-snug line-clamp-2">
                  {latestPost.title}
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-muted">
                  {latestPost.date} · {latestPost.readTime}
                </p>
              </div>

              <div className="font-mono text-[11px] text-secondary">
                Read on Medium &rarr;
              </div>
            </SpotlightCard>
          </a>
        </div>

        {/* Clean 4-Column Metrics Row */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <SpotlightCard key={m.label} className="rounded-2xl px-5 py-4">
              <div className="font-display text-2xl sm:text-3xl font-bold gradient-text">
                {m.value}
              </div>
              <div className="mt-0.5 font-mono text-xs text-muted">{m.label}</div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
