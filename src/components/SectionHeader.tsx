interface SectionHeaderProps {
  kicker: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export function SectionHeader({
  kicker,
  title,
  highlight,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-14 max-w-2xl">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono text-[11px] font-semibold tracking-wider uppercase text-[var(--accent-bright)] mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--teal)]" />
        <span>{kicker}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-primary leading-[1.12]">
        {title}
        {highlight && (
          <>
            {highlight === '.' ? '' : ' '}
            <span className="gradient-text">{highlight}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
