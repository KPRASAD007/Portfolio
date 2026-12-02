import {
  BookOpen,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface FloatingDockProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function FloatingDock({ theme, onToggleTheme }: FloatingDockProps) {
  const { identity } = portfolioData;

  const links = [
    { label: 'Overview', href: '#home', icon: Home },
    { label: 'Projects', href: '#projects', icon: FolderGit2 },
    { label: 'Blog', href: '#blog', icon: BookOpen },
    { label: 'Contact', href: '#contact', icon: Mail },
  ];

  const socials = [
    { label: 'GitHub', href: identity.githubUrl, icon: Github },
    { label: 'LinkedIn', href: identity.linkedinUrl, icon: Linkedin },
  ];

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 hidden sm:flex items-center gap-1 px-2.5 py-2 rounded-2xl border border-card backdrop-blur-xl shadow-2xl shadow-black/45"
      style={{ backgroundColor: 'var(--bg-nav)' }}
    >
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-secondary hover:text-[var(--accent-bright)] hover:bg-[var(--accent-soft)] hover:scale-110 transition-all duration-200"
          >
            <Icon className="w-4 h-4" />
            <span className="pointer-events-none absolute -top-9 px-2 py-1 rounded-md text-[10px] font-mono bento-solid text-primary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
              {item.label}
            </span>
          </a>
        );
      })}

      <span className="w-[1px] h-5 bg-[var(--b-card)] mx-1" />

      {socials.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            title={item.label}
            className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-secondary hover:text-[var(--accent-bright)] hover:bg-[var(--accent-soft)] hover:scale-110 transition-all duration-200"
          >
            <Icon className="w-4 h-4" />
            <span className="pointer-events-none absolute -top-9 px-2 py-1 rounded-md text-[10px] font-mono bento-solid text-primary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
              {item.label}
            </span>
          </a>
        );
      })}

      <span className="w-[1px] h-5 bg-[var(--b-card)] mx-1" />

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-secondary hover:text-primary hover:bg-[var(--accent-soft)] hover:scale-110 transition-all duration-200 cursor-pointer"
      >
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        <span className="pointer-events-none absolute -top-9 px-2 py-1 rounded-md text-[10px] font-mono bento-solid text-primary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </span>
      </button>
    </div>
  );
}
