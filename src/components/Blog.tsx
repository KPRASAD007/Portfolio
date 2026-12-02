import { ArrowUpRight, BookOpen, Calendar, Check, Clock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function Blog() {
  const { blogPosts, identity } = portfolioData;

  return (
    <section
      id="blog"
      className="py-18 md:py-24 surface-page border-t border-subtle"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <SectionHeader
              kicker="Medium Publications"
              title="Security Research &"
              highlight="Blog."
              subtitle="Independent vulnerability research, CVE breakdowns, and defensive writeups published on Medium."
            />
          </div>

          <a
            href={identity.mediumUrl}
            target="_blank"
            rel="noreferrer"
            className="self-start md:mb-12 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bento-solid text-primary hover:border-[var(--accent-border)] transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[var(--accent-bright)]" />
            <span>All Articles on Medium</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {blogPosts.map((post) => (
            <div key={post.id} className="lg:col-span-8">
              <SpotlightCard
                tilt
                className="h-full rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                    <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-bright)] font-semibold">
                      {post.platform}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-sm sm:text-base text-secondary leading-relaxed">
                    {post.summary}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {post.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary"
                      >
                        <Check className="w-4 h-4 text-[var(--accent-bright)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-input)] border border-subtle text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-neutral-950 transition-opacity hover:opacity-90"
                    style={{
                      background:
                        'linear-gradient(110deg, var(--accent-bright), var(--accent))',
                    }}
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </SpotlightCard>
            </div>
          ))}

          {/* Right Editorial Publication Card */}
          <div className="lg:col-span-4">
            <SpotlightCard className="h-full rounded-3xl p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)]">
                  <BookOpen className="w-5 h-5" />
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-bright)]">
                    MEDIUM PUBLICATION
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-primary">
                    @krishnaprasadt2801
                  </h3>
                  <p className="mt-2.5 text-sm text-secondary leading-relaxed">
                    Publishing practical security research, runtime vulnerability deep-dives, and SOC detection notes written from controlled lab experiments.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-subtle">
                <div className="font-mono text-xs text-muted">
                  Topics: CVE Analysis · Runtime Security · VAPT · Blue Team
                </div>
                <a
                  href={identity.mediumUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bento-solid text-primary hover:border-[var(--accent-border)] transition-colors"
                >
                  <span>Follow on Medium</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
