import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Overview' },
  { id: 'approach', label: 'Approach' },
  { id: 'skills', label: 'Tools' },
  { id: 'projects', label: 'Projects' },
  { id: 'qualifications', label: 'Qualifications' },
  { id: 'blog', label: 'Blog' },
];

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { identity } = portfolioData;
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      const triggerY = 160;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-subtle backdrop-blur-xl' : 'border-b border-transparent'
      }`}
      style={{ backgroundColor: scrolled ? 'var(--bg-nav)' : 'transparent' }}
    >
      {/* Subtle 2px Top Scroll Progress Line */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--teal))',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Monogram + Name */}
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center font-mono text-xs font-bold text-[var(--accent-bright)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
            {identity.monogram}
          </span>
          <span className="font-display font-bold text-base tracking-tight text-primary">
            {identity.fullName}
          </span>
        </a>

        {/* Clean Underline-Indicator Links */}
        <nav className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                  style={{
                    background: 'linear-gradient(90deg, var(--accent), var(--teal))',
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions: Theme Toggle & Contact CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-9 h-9 rounded-xl bento-card flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-neutral-950 transition-all hover:opacity-90"
            style={{
              background: 'linear-gradient(110deg, var(--accent-bright), var(--accent))',
            }}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 rounded-xl bento-card flex items-center justify-center text-primary cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          className="lg:hidden border-b border-subtle backdrop-blur-xl px-4 pb-4 pt-2"
          style={{ backgroundColor: 'var(--bg-nav)' }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  activeId === item.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white"
              style={{
                background: 'linear-gradient(110deg, var(--accent-strong), var(--accent))',
              }}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
