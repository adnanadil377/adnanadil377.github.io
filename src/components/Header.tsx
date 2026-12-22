import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, SunMoonIcon } from './Icons';

interface HeaderProps {
  isSlate: boolean;
  onToggleTheme: () => void;
}

export function Header({ isSlate, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${
        isScrolled
          ? 'border-[var(--line-soft)] bg-[color-mix(in_srgb,var(--bg-paper)_90%,transparent)] backdrop-blur-sm'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Clean wordmark (no AO monogram box) */}
        <a
          href="#top"
          className="group flex flex-col leading-none text-[var(--ink)] no-underline"
          aria-label={`${PROFILE.name} — back to top`}
        >
          <span className="font-serif text-[1.45rem] tracking-tight transition-opacity duration-150 group-hover:opacity-75">
            {PROFILE.name}
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            {PROFILE.domain}
          </span>
        </a>

        {/* Theme & GitHub controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--line-soft)] bg-[var(--bg-paper)] px-2.5 font-mono text-[11px] tracking-[0.04em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            aria-label={`Switch to ${isSlate ? 'light paper' : 'dark slate'} theme`}
            aria-pressed={isSlate}
          >
            <SunMoonIcon isSlate={isSlate} width={14} height={14} />
            <span className="hidden sm:inline">{isSlate ? 'Paper' : 'Slate'}</span>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--line-soft)] bg-[var(--bg-paper)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            aria-label={`${PROFILE.name} on GitHub`}
          >
            <GitHubIcon width={16} height={16} />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--line-soft)] bg-[var(--bg-paper)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            aria-label={`${PROFILE.name} on LinkedIn`}
          >
            <LinkedInIcon width={15} height={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
