import { useEffect, useState } from 'react';

const DOCK_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'archive', label: 'Archive' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof DOCK_ITEMS)[number]['id'];

/**
 * Compact floating pencil-outlined index dock replacing wide navbar links
 * across both desktop and mobile viewports.
 */
export function SectionDock() {
  const [activeId, setActiveId] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (window.scrollY < 160) {
          setActiveId(null);
          return;
        }

        let bestId: SectionId | null = null;
        let bestRatio = 0;
        for (const item of DOCK_ITEMS) {
          const ratio = visibleRatios.get(item.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: '-18% 0px -32% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    const handleTopReset = () => {
      if (window.scrollY < 160) setActiveId(null);
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  return (
    <nav
      aria-label="Section index"
      className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2"
    >
      <ul className="flex items-center gap-0.5 rounded-[2px] border-[1.25px] border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--bg-paper)_92%,transparent)] p-1 shadow-[3px_3px_0_0_var(--line-soft)] backdrop-blur-sm">
        {DOCK_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(item.id)}
                className={`block whitespace-nowrap rounded-[1px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase no-underline transition-colors sm:px-3.5 sm:text-[11px] ${
                  isActive
                    ? 'bg-[var(--ink)] text-[var(--bg-paper)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
