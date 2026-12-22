import type { Project } from '../data/portfolio';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import { ProjectSketch } from './ProjectSketch';

interface ProjectCardProps {
  project: Project;
  onInspect: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

export function SpotlightProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="group draft-card draft-ticks grid overflow-hidden lg:grid-cols-12">
      {/* Left schematic sheet */}
      <button
        type="button"
        onClick={(e) => onInspect(project, e.currentTarget)}
        className="hatch-surface relative flex min-h-[240px] cursor-pointer flex-col justify-between border-b border-dashed border-[var(--line-soft)] p-5 text-left sm:p-6 lg:col-span-6 lg:min-h-[340px] lg:border-r lg:border-b-0"
        aria-label={`Inspect details for ${project.title}`}
      >
        <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          <span>{project.fig} · Flagship</span>
          <span className="font-hand text-base normal-case tracking-normal text-[var(--ink-secondary)]">
            {project.statusNote}
          </span>
        </div>

        <div className="my-4 flex flex-1 items-center justify-center">
          <ProjectSketch sketch={project.sketch} title={project.title} />
        </div>

        <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
          <span>Click sketch to expand notes</span>
          <span>{project.year}</span>
        </div>
      </button>

      {/* Right editorial specification */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--line-soft)] pb-3">
            <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              {project.categoryLabel}
            </span>
            <span className="spec-tag">{project.liveLabel ?? project.year}</span>
          </div>

          <h3 className="mt-5 font-serif text-4xl leading-none tracking-tight text-[var(--ink)] sm:text-[2.75rem]">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">{project.subtitle}</p>

          <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {project.summary}
          </p>

          <ul className="mt-5 space-y-2 border-l border-dashed border-[var(--line-mid)] pl-4 text-sm text-[var(--ink-secondary)]">
            {project.details.slice(0, 3).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="spec-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-btn pencil-btn-solid no-underline"
            >
              <span>Visit {project.liveLabel ?? 'Live'}</span>
              <ArrowUpRightIcon width={14} height={14} />
            </a>
          )}
          <button
            type="button"
            onClick={(e) => onInspect(project, e.currentTarget)}
            className="pencil-btn"
          >
            Read Notes
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="group draft-card flex h-full flex-col justify-between">
      {/* Clickable schematic preview */}
      <div>
        <button
          type="button"
          onClick={(e) => onInspect(project, e.currentTarget)}
          className="hatch-surface block w-full cursor-pointer border-b border-dashed border-[var(--line-soft)] px-4 pt-3.5 pb-4 text-left"
          aria-label={`Inspect details for ${project.title}`}
        >
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            <span>{project.fig}</span>
            <span className="font-hand text-base leading-none normal-case tracking-normal text-[var(--ink-secondary)]">
              {project.statusNote}
            </span>
          </div>
          <div className="aspect-[16/10] w-full py-1">
            <ProjectSketch sketch={project.sketch} title={project.title} compact />
          </div>
        </button>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-[1.9rem] leading-tight tracking-tight text-[var(--ink)]">
              <button
                type="button"
                onClick={(e) => onInspect(project, e.currentTarget)}
                className="cursor-pointer text-left hover:underline decoration-1 underline-offset-4"
              >
                {project.title}
              </button>
            </h3>
            <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
              {project.year}
            </span>
          </div>

          <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">{project.subtitle}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <span key={tech} className="spec-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer action strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line-soft)] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--ink)]"
            >
              <span>{project.liveLabel ?? 'Live'}</span>
              <ArrowUpRightIcon width={13} height={13} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pencil-link inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              <GitHubIcon width={13} height={13} />
              <span>Source</span>
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => onInspect(project, e.currentTarget)}
          className="pencil-link cursor-pointer font-mono text-[11px] tracking-[0.04em] text-[var(--ink-muted)] uppercase hover:text-[var(--ink)]"
        >
          Details →
        </button>
      </div>
    </article>
  );
}
