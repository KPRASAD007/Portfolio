import { ArrowUpRight, Award, Clock, FlaskConical } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function Credentials() {
  const { qualifications, labs } = portfolioData;

  return (
    <section
      id="qualifications"
      className="py-18 md:py-24 surface-elevated border-t border-subtle scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="In Progress & Practice"
          title="Qualifications"
          highlight="."
          subtitle="Active certification tracks currently underway alongside continuous hands-on security lab practice."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Certifications Card (ADCD & CEH In Progress) */}
          <div className="lg:col-span-5">
            <SpotlightCard
              tilt
              className="rounded-2xl p-6 sm:p-7 flex flex-col gap-6"
            >
              <div className="flex items-center gap-2.5 pb-4 border-b border-subtle">
                <Award className="w-5 h-5 text-[var(--accent-bright)] shrink-0" />
                <h3 className="font-display text-lg font-bold text-[var(--accent-bright)]">
                  Certifications
                </h3>
              </div>

              <ul className="space-y-5">
                {qualifications.map((item) => (
                  <li key={item.name} className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm sm:text-[15px] font-medium text-primary leading-snug">
                        {item.name}
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-semibold text-amber-400">
                        {item.status}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          {/* Right: Practical Training Platforms (#labs) */}
          <div id="labs" className="lg:col-span-7 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {labs.map((lab) => (
                <a
                  key={lab.name}
                  href={lab.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block"
                >
                  <SpotlightCard
                    tilt
                    className="rounded-2xl p-5 flex items-center justify-between gap-3 h-full"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)] shrink-0">
                        <FlaskConical className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-primary group-hover:text-[var(--accent-bright)] transition-colors truncate">
                          {lab.name}
                        </div>
                        <div className="text-xs text-muted truncate">
                          {lab.focus}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-[var(--accent-bright)] shrink-0" />
                  </SpotlightCard>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
