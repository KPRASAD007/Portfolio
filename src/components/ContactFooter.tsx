import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export function ContactFooter() {
  const { identity } = portfolioData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Bot trap
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('sending');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(identity.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Portfolio Inquiry from ${name.trim()}`,
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to deliver message');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const directLinks = [
    {
      label: 'GitHub',
      value: 'github.com/KPRASAD007',
      href: identity.githubUrl,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: 'in/krishnaprasad-t',
      href: identity.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'Medium',
      value: '@krishnaprasadt2801',
      href: identity.mediumUrl,
      icon: BookOpen,
    },
  ];

  return (
    <>
      <section
        id="contact"
        className="py-20 md:py-24 surface-elevated border-t border-subtle"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Contact"
            title="Get in"
            highlight="Touch"
            subtitle="Open to Cybersecurity Analyst, SOC Analyst, and VAPT opportunities. Reach out directly via email or professional networks."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Direct Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-3.5">
              <button
                type="button"
                onClick={handleCopy}
                className="w-full text-left bento-card rounded-2xl p-5 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-muted uppercase">
                      Email Address
                    </div>
                    <div className="text-sm font-semibold text-primary truncate">
                      {identity.email}
                    </div>
                  </div>
                </div>
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-muted shrink-0" />
                )}
              </button>

              {directLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group bento-card rounded-2xl p-5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-bright)]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[11px] text-muted uppercase">
                          {link.label}
                        </div>
                        <div className="text-sm font-semibold text-primary group-hover:text-[var(--accent-bright)] transition-colors">
                          {link.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-[var(--accent-bright)] shrink-0" />
                  </a>
                );
              })}
            </div>

            {/* Right Live Message Form (7 cols) */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bento-card rounded-3xl p-6 sm:p-8 space-y-4"
            >
              {/* Hidden spam honeypot */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-[11px] text-muted uppercase mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl text-sm text-primary placeholder:text-muted outline-none border border-card focus:border-[var(--accent)] transition-colors"
                    style={{ backgroundColor: 'var(--bg-input)' }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-[11px] text-muted uppercase mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl text-sm text-primary placeholder:text-muted outline-none border border-card focus:border-[var(--accent)] transition-colors"
                    style={{ backgroundColor: 'var(--bg-input)' }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="msg"
                  className="block font-mono text-[11px] text-muted uppercase mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or collaboration..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-primary placeholder:text-muted outline-none border border-card focus:border-[var(--accent)] transition-colors resize-none"
                  style={{ backgroundColor: 'var(--bg-input)' }}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                {status === 'sent' ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                    <Check className="w-4 h-4" />
                    <span>Message delivered! I&apos;ll get back to you soon.</span>
                  </span>
                ) : status === 'error' ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>
                      Couldn&apos;t send right now — email{' '}
                      <a
                        href={`mailto:${identity.email}`}
                        className="underline text-primary"
                      >
                        {identity.email}
                      </a>{' '}
                      directly.
                    </span>
                  </span>
                ) : (
                  <span className="text-xs text-muted">
                    Replies typically within 24 hours.
                  </span>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-neutral-950 transition-all hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(110deg, var(--accent-bright), var(--accent))',
                  }}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <span>Sent</span>
                      <Check className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Clean Minimal Architectural Footer */}
      <footer className="surface-page border-t border-subtle py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-[var(--accent-bright)]">
              {identity.monogram}
            </span>
            <span>·</span>
            <span>
              © {new Date().getFullYear()} {identity.fullName}
            </span>
          </div>
          <div className="font-mono">
            Cybersecurity · SOC · VAPT · Security Research
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bento-solid border border-[var(--accent-border)] text-primary hover:bg-[var(--accent)] hover:text-neutral-950 shadow-lg flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
