import { useState } from 'react';
import { Check, Compass, ShieldAlert, SearchCode, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const PHASE_ICONS: Record<string, typeof Compass> = {
  recon: Compass,
  detect: ShieldAlert,
  validate: SearchCode,
  harden: Wrench,
};

const PHASE_META: Record<string, { tag: string; output: string }> = {
  recon: {
    tag: 'DISCOVERY · OSINT',
    output: 'Asset Inventory & Exposure Map',
  },
  detect: {
    tag: 'SOC · TELEMETRY',
    output: 'MITRE-Mapped SIEM Rules & Alert Triage',
  },
  validate: {
    tag: 'VAPT · VERIFICATION',
    output: 'Reproducible PoCs & Risk Scoring',
  },
  harden: {
    tag: 'DEFENSE · AUTOMATION',
    output: 'Remediation Reports & Hardened Baselines',
  },
};

export function About() {
  const { pillars } = portfolioData;
  const [activeIdx, setActiveIdx] = useState(0);

  const active = pillars[activeIdx];
  const ActiveIcon = PHASE_ICONS[active.id] ?? Compass;
  const meta = PHASE_META[active.id] ?? PHASE_META.recon;

  return (
    <section
      id="approach"
      className="py-18 md:py-24 surface-elevated border-y border-subtle"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="How I Work"
          title="Operational"
          highlight="Approach"
          subtitle="A four-stage workflow bridging offensive discovery, SIEM detection, and practical remediation."
        />

        {/* Horizontal 4-Stage Interactive Selector Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {pillars.map((pillar, idx) => {
            const Icon = PHASE_ICONS[pillar.id] ?? Compass;
            const isActive = idx === activeIdx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-md'
                    : 'bento-card hover:border-[var(--accent-border)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive
                        ? 'bg-[var(--accent)] text-neutral-950'
                        : 'bg-[var(--bg-input)] text-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-[var(--accent-bright)]' : 'text-muted'
                    }`}
                  >
                    /{pillar.number}
                  </span>
                </div>
                <div className="font-display text-sm sm:text-base font-bold text-primary leading-snug">
                  {pillar.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Active Stage Spotlight Panel */}
        <SpotlightCard className="rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono text-[11px] font-semibold text-[var(--accent-bright)]">
                  <ActiveIcon className="w-3.5 h-3.5" />
                  <span>{meta.tag}</span>
                </span>
                <span className="font-mono text-xs text-muted">
                  Phase {active.number} of 0{pillars.length}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary">
                {active.title}
              </h3>

              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                {active.summary}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-subtle lg:pl-7 space-y-4">
              <div className="space-y-2.5">
                {active.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 text-sm text-primary"
                  >
                    <Check className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3.5 border-t border-subtle">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Key Output
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-[var(--accent-bright)]">
                  {meta.output}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
