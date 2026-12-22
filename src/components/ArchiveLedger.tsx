import { ARCHIVE_REPOS, PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';

export function ArchiveLedger() {
  return (
    <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-24 py-16 sm:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
            Index — Additional Builds
          </p>
          <h2 id="archive-heading" className="mt-1 font-serif text-4xl tracking-tight sm:text-5xl">
            From the Archive
          </h2>
        </div>
        <a
          href={`${PROFILE.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="pencil-link inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)]"
        >
          <GitHubIcon width={14} height={14} />
          <span>Browse all {PROFILE.publicReposCount} public repos</span>
          <ArrowUpRightIcon width={13} height={13} />
        </a>
      </div>

      <div className="mt-8 border-[1.25px] border-[var(--line-strong)] bg-[var(--bg-paper)]">
        {/* Ledger header */}
        <div className="hidden grid-cols-12 border-b border-[var(--line-strong)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase md:grid">
          <span className="col-span-3">Repository</span>
          <span className="col-span-5">Summary</span>
          <span className="col-span-2">Language</span>
          <span className="col-span-1">Year</span>
          <span className="col-span-1 text-right">Links</span>
        </div>

        <ul role="list" className="divide-y divide-dashed divide-[var(--line-soft)]">
          {ARCHIVE_REPOS.map((repo) => (
            <li
              key={repo.name}
              className="grid grid-cols-1 gap-2 px-5 py-4 transition-colors hover:bg-[var(--bg-surface)] md:grid-cols-12 md:items-center md:gap-4"
            >
              <div className="md:col-span-3">
                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-link font-mono text-xs font-medium text-[var(--ink)] break-all"
                >
                  {repo.name}
                </a>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] md:col-span-5">
                {repo.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:grid md:grid-cols-3 md:gap-2">
                <span className="spec-tag md:col-span-2 md:w-fit">{repo.language}</span>
                <span className="font-mono text-xs text-[var(--ink-muted)] md:col-span-1">
                  {repo.year}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1 md:col-span-1 md:justify-end md:pt-0">
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--line-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                    aria-label={`Live demo for ${repo.name}`}
                    title="Live demo"
                  >
                    <ArrowUpRightIcon width={14} height={14} />
                  </a>
                )}
                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--line-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                  aria-label={`GitHub repository for ${repo.name}`}
                  title="GitHub repository"
                >
                  <GitHubIcon width={14} height={14} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
