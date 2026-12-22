import { useEffect, useMemo, useRef, useState } from 'react';
import { ArchiveLedger } from './components/ArchiveLedger';
import { GravityGrid } from './components/GravityGrid';
import { Header } from './components/Header';
import { HeroSketch } from './components/HeroSketch';
import { HeroNameStage } from './components/HeroNameStage';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  HandRule,
  HandUnderline,
  LinkedInIcon,
  PencilIcon,
} from './components/Icons';
import { ProjectCard, SpotlightProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { SectionDock } from './components/SectionDock';
import { SvgDefs } from './components/SvgDefs';
import {
  FILTER_OPTIONS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type ProjectCategory,
} from './data/portfolio';

export function App() {
  const [isSlate, setIsSlate] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.getAttribute('data-theme') === 'slate';
  });
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isSlate) {
      document.documentElement.setAttribute('data-theme', 'slate');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#141413');
      try {
        localStorage.setItem('ao-theme', 'slate');
      } catch {
        // Ignore storage errors in private browsing.
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#FBFBF9');
      try {
        localStorage.setItem('ao-theme', 'paper');
      } catch {
        // Ignore storage errors in private browsing.
      }
    }
  }, [isSlate]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const spotlightProject =
    activeFilter === 'all' || activeFilter === 'web'
      ? filteredProjects.find((p) => p.featured)
      : undefined;
  const gridProjects = spotlightProject
    ? filteredProjects.filter((p) => p.id !== spotlightProject.id)
    : filteredProjects;

  const handleInspect = (project: Project, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip">
      <SvgDefs />
      <GravityGrid />
      <div className="paper-grain" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[var(--ink)] focus:bg-[var(--bg-paper)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--ink)]"
      >
        Skip to main content
      </a>

      <Header isSlate={isSlate} onToggleTheme={() => setIsSlate((prev) => !prev)} />

      <main id="main-content" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="animate-rise py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[var(--line-soft)] bg-[var(--bg-paper)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                <PencilIcon width={12} height={12} />
                <span>FIG. 00 — {PROFILE.role}</span>
              </div>

              <HeroNameStage name={PROFILE.name} />

              <HandUnderline className="mt-2 h-3 w-48 sm:w-60" />

              <p className="mt-6 max-w-lg text-balance font-serif text-[1.6rem] leading-[1.2] tracking-[0.005em] text-[var(--ink-secondary)] italic sm:text-[1.9rem]">
                {PROFILE.headline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn pencil-btn-solid no-underline"
                >
                  <GitHubIcon width={14} height={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn no-underline"
                >
                  <LinkedInIcon width={13} height={13} />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pencil-btn"
                  aria-live="polite"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon width={14} height={14} />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon width={14} height={14} />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroSketch />
            </div>
          </div>

          {/* Drafting metadata strip */}
          <div className="mt-14">
            <HandRule />
            <dl className="mt-4 grid grid-cols-2 gap-4 font-mono text-[11px] sm:grid-cols-4">
              <div>
                <dt className="tracking-[0.08em] text-[var(--ink-muted)] uppercase">Activity</dt>
                <dd className="mt-1 text-[var(--ink)]">{PROFILE.activeSpan}</dd>
              </div>
              <div>
                <dt className="tracking-[0.08em] text-[var(--ink-muted)] uppercase">Flagship</dt>
                <dd className="mt-1">
                  <a
                    href="https://qseats.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pencil-link inline-flex items-center gap-1 text-[var(--ink)]"
                  >
                    qseats.app
                    <ArrowUpRightIcon width={11} height={11} />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.08em] text-[var(--ink-muted)] uppercase">GitHub</dt>
                <dd className="mt-1 text-[var(--ink)]">{PROFILE.publicReposCount} public repos</dd>
              </div>
              <div>
                <dt className="tracking-[0.08em] text-[var(--ink-muted)] uppercase">Focus</dt>
                <dd className="mt-1 text-[var(--ink)]">Web · AI · Systems</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-12 sm:py-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                Sheet 02 — Curated Builds
              </p>
              <h2 id="work-heading" className="mt-1 font-serif text-4xl tracking-tight sm:text-5xl">
                Selected Work
              </h2>
            </div>

            {/* Category filter bar */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`cursor-pointer rounded-[2px] border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors ${
                      isActive
                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-paper)]'
                        : 'border-[var(--line-soft)] bg-[var(--bg-paper)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-3 font-mono text-[11px] text-[var(--ink-muted)]" role="status">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>

          <div className="mt-6 space-y-8">
            {spotlightProject && (
              <SpotlightProjectCard project={spotlightProject} onInspect={handleInspect} />
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
              {gridProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onInspect={handleInspect} />
              ))}
            </div>
          </div>
        </section>

        <HandRule className="my-4" />

        {/* Archive Ledger */}
        <ArchiveLedger />

        <HandRule className="my-4" />

        {/* About & Stack */}
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                Sheet 03 — Notes
              </p>
              <h2 id="about-heading" className="mt-1 font-serif text-4xl tracking-tight sm:text-5xl">
                About
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {PROFILE.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn no-underline"
                >
                  <span>Resume</span>
                  <ArrowUpRightIcon width={13} height={13} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn no-underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon width={13} height={13} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-gravity-mass
                className="draft-ticks grid grid-cols-1 border-[1.25px] border-[var(--line-strong)] bg-[var(--bg-paper)] sm:grid-cols-2"
              >
                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.title}
                    className={`p-5 sm:p-6 ${
                      idx >= 2 ? 'border-t border-dashed border-[var(--line-soft)]' : ''
                    } ${idx % 2 === 1 ? 'sm:border-l sm:border-dashed sm:border-[var(--line-soft)]' : ''} ${
                      idx === 1 ? 'border-t border-dashed border-[var(--line-soft)] sm:border-t-0' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                        {group.index}
                      </span>
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="spec-tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <HandRule className="my-2" />

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-16 sm:py-20">
          <div
            data-gravity-mass
            className="hatch-surface border-[1.25px] border-[var(--line-strong)] p-7 sm:p-10"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <span className="font-hand text-2xl text-[var(--ink-secondary)]">say hello</span>
                <h2
                  id="contact-heading"
                  className="mt-1 font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
                >
                  Let&apos;s sketch something real.
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  Open to collaborating on web products, AI tools, and interesting engineering
                  problems. Reach out directly by email or find me on GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="pencil-btn pencil-btn-solid no-underline"
                >
                  <span>Email Me</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pencil-btn"
                  aria-live="polite"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon width={14} height={14} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon width={14} height={14} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Drafting title-block footer */}
      <footer className="relative z-10 border-t border-[var(--line-strong)] bg-[var(--bg-paper)] pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 font-mono text-[11px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[var(--ink)]">© 2026 {PROFILE.name}</span>
            <span>React + Tailwind CSS</span>
            <span>GitHub Pages</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              Resume
            </a>
            <a
              href={PROFILE.coffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              Coffee
            </a>
          </div>
        </div>
      </footer>

      <SectionDock />
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}
