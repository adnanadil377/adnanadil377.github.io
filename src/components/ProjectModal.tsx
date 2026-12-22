import { useEffect, useRef } from 'react';
import type { Project } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons';
import { ProjectSketch } from './ProjectSketch';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby="modal-project-title"
      className="sketch-dialog"
    >
      {project && (
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto border-[1.5px] border-[var(--line-strong)] bg-[var(--bg-paper)] shadow-[8px_8px_0_0_var(--line-strong)]">
          {/* Header drafting bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--line-strong)] bg-[var(--bg-paper)] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              <span>{project.fig}</span>
              <span aria-hidden="true">/</span>
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true" className="hidden sm:inline">/</span>
              <span className="hidden sm:inline">{project.year}</span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--line-soft)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--bg-surface)]"
              aria-label="Close project notes"
            >
              <CloseIcon width={15} height={15} />
            </button>
          </div>

          {/* Enlarged schematic */}
          <div className="hatch-surface border-b border-dashed border-[var(--line-soft)] px-6 py-5 sm:px-10">
            <div className="mx-auto max-w-md">
              <ProjectSketch sketch={project.sketch} title={project.title} />
            </div>
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="modal-project-title"
                className="font-serif text-4xl leading-none tracking-tight text-[var(--ink)]"
              >
                {project.title}
              </h2>
              <span className="font-hand text-xl text-[var(--ink-secondary)]">
                {project.statusNote}
              </span>
            </div>

            <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">{project.subtitle}</p>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              {project.summary}
            </p>

            <h3 className="mt-6 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              Key Notes &amp; Architecture
            </h3>
            <ul className="mt-3 space-y-2.5 border-l-[1.25px] border-[var(--line-mid)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="mt-6 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              Stack
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="spec-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-[var(--line-soft)] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn pencil-btn-solid no-underline"
                >
                  <span>Open {project.liveLabel ?? 'Live Site'}</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pencil-btn no-underline"
                >
                  <GitHubIcon width={14} height={14} />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
