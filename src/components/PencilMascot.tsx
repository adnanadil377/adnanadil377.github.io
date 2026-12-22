export type MascotMode = 'dance' | 'run' | 'jump';

interface PencilMascotProps {
  mode?: MascotMode;
  facing?: 1 | -1;
  hopping?: boolean;
  onTap?: () => void;
}

/**
 * Tiny monochrome hand-sketched pencil mascot. Its feet rest near y=65 of
 * the 64x76 viewBox so the HeroNameStage can land it directly on letter tops.
 */
export function PencilMascot({
  mode = 'dance',
  facing = 1,
  hopping = false,
  onTap,
}: PencilMascotProps) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label="Tap the dancing pencil mascot"
      title="Boing!"
      className={`group pointer-events-auto inline-flex h-[40px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] bg-transparent p-0 text-[var(--ink)] sm:h-[44px] sm:w-[37px] ${
        hopping ? 'mascot-hop' : ''
      }`}
    >
      <svg
        viewBox="0 0 64 76"
        className={`h-full w-full overflow-visible transition-transform duration-150 ${
          facing === -1 ? '-scale-x-100' : ''
        } mascot-state-${mode}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* Floating doodle note shown during dance pauses */}
        <g
          className="mascot-note"
          fill="none"
          stroke="var(--ink-muted)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M51 17 V7 L58 5 V14" />
          <circle cx="49" cy="17.5" r="2.1" fill="var(--ink-muted)" />
          <circle cx="56" cy="14.5" r="2.1" fill="var(--ink-muted)" />
        </g>

        {/* Whole pencil character */}
        <g className="mascot-body sketch-line-soft">
          {/* Left arm */}
          <g className="mascot-arm-left">
            <path
              d="M21 37 Q13 33 10 25"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="10" cy="24.5" r="1.7" fill="var(--ink)" />
          </g>

          {/* Right arm */}
          <g className="mascot-arm-right">
            <path
              d="M41 37 Q49 34 52 26"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="52" cy="25.5" r="1.7" fill="var(--ink)" />
          </g>

          {/* Left foot */}
          <g className="mascot-leg-left">
            <path
              d="M26 53 L23 64 L18 65"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Right foot */}
          <g className="mascot-leg-right">
            <path
              d="M36 53 L39 64 L44 65"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Pencil body */}
          <rect
            x="21"
            y="18"
            width="20"
            height="35"
            rx="1.5"
            fill="var(--bg-paper)"
            stroke="var(--ink)"
            strokeWidth="2.1"
          />

          {/* Hexagonal pencil facet lines */}
          <line x1="27.5" y1="22" x2="27.5" y2="53" stroke="var(--line-soft)" strokeWidth="1.1" />
          <line x1="34.5" y1="22" x2="34.5" y2="53" stroke="var(--line-soft)" strokeWidth="1.1" />

          {/* Metal ferrule band */}
          <rect
            x="21"
            y="15"
            width="20"
            height="5.5"
            fill="url(#pencil-hatch)"
            stroke="var(--ink)"
            strokeWidth="1.9"
          />

          {/* Eraser cap */}
          <path
            d="M22.5 15 V11 A4.5 4.5 0 0 1 27 6.5 H35 A4.5 4.5 0 0 1 39.5 11 V15 Z"
            fill="var(--bg-surface-strong)"
            stroke="var(--ink)"
            strokeWidth="2"
          />

          {/* Pencil tip */}
          <path
            d="M21 53 L31 61 L41 53 Z"
            fill="var(--bg-paper)"
            stroke="var(--ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M28 58.6 L31 61 L34 58.6 Z" fill="var(--ink)" />

          {/* Minimalist doodle face */}
          <circle cx="27" cy="34" r="1.8" fill="var(--ink)" />
          <circle cx="35" cy="34" r="1.8" fill="var(--ink)" />
          <path
            d="M27.5 39.5 Q31 43 34.5 39.5"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Subtle blush sketch ticks */}
          <line
            x1="23.2"
            y1="37.5"
            x2="25.5"
            y2="38.2"
            stroke="var(--line-mid)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <line
            x1="36.5"
            y1="38.2"
            x2="38.8"
            y2="37.5"
            stroke="var(--line-mid)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </button>
  );
}
