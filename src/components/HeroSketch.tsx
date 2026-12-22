import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

type PortraitMode = 'sketch' | 'photo';

/**
 * Framed drafting-sheet portrait displaying Adnan's monochrome graphite pencil
 * sketch by default, with a subtle toggle to inspect the original photograph.
 */
export function HeroSketch() {
  const [mode, setMode] = useState<PortraitMode>('sketch');
  const isSketch = mode === 'sketch';

  return (
    <figure className="relative mx-auto w-full max-w-[390px] select-none">
      <div
        data-gravity-mass
        className="draft-ticks relative border-[1.25px] border-[var(--line-strong)] bg-[var(--bg-paper)] p-3"
      >
        <div className="border border-dashed border-[var(--line-soft)] p-3">
          {/* Top drafting bar with Sketch / Photo toggle */}
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-dashed border-[var(--line-soft)] pb-2">
            <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              Sheet 01 / Portrait
            </span>

            <div
              role="group"
              aria-label="Portrait display style"
              className="flex items-center border border-[var(--line-soft)] bg-[var(--bg-paper)]"
            >
              <button
                type="button"
                aria-pressed={isSketch}
                onClick={() => setMode('sketch')}
                className={`cursor-pointer px-2 py-1 font-mono text-[10px] tracking-[0.04em] uppercase transition-colors ${
                  isSketch
                    ? 'bg-[var(--ink)] text-[var(--bg-paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Sketch
              </button>
              <button
                type="button"
                aria-pressed={!isSketch}
                onClick={() => setMode('photo')}
                className={`cursor-pointer border-l border-[var(--line-soft)] px-2 py-1 font-mono text-[10px] tracking-[0.04em] uppercase transition-colors ${
                  !isSketch
                    ? 'bg-[var(--ink)] text-[var(--bg-paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Photo
              </button>
            </div>
          </div>

          {/* Portrait viewport */}
          <div className="relative aspect-square w-full overflow-hidden border border-[var(--line-soft)]">
            {/* Subtle corner registration crosshairs inside frame */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 border-t border-l border-[var(--line-mid)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 border-t border-r border-[var(--line-mid)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l border-[var(--line-mid)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 z-10 h-2.5 w-2.5 border-r border-b border-[var(--line-mid)]"
            />

            {isSketch ? (
              <img
                src="/adnan-sketch.jpg"
                alt={`Monochrome graphite pencil sketch portrait of ${PROFILE.name}`}
                width={960}
                height={960}
                className="portrait-sketch h-full w-full object-cover object-bottom"
              />
            ) : (
              <img
                src="/adnan-photo.jpg"
                alt={`Portrait photograph of ${PROFILE.name}`}
                width={400}
                height={400}
                className="h-full w-full object-cover object-bottom"
              />
            )}
          </div>
        </div>
      </div>

      {/* Margin pencil note */}
      <figcaption className="mt-2.5 flex items-center justify-between px-1 text-sm text-[var(--ink-muted)]">
        <span className="font-hand text-lg leading-none tracking-normal text-[var(--ink-secondary)]">
          {isSketch ? 'graphite sketch · HB' : 'original portrait'}
        </span>
        <span className="font-mono text-[10px] tracking-[0.08em] uppercase">
          {PROFILE.domain}
        </span>
      </figcaption>
    </figure>
  );
}
