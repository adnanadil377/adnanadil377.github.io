/**
 * Global hidden SVG definitions for subtle hand-drawn graphite displacement
 * filters and diagonal cross-hatch patterns used across schematic illustrations.
 */
export function SvgDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        <filter id="pencil-displacement" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.25"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter id="pencil-displacement-soft" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.028"
            numOctaves="2"
            seed="13"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="0.85"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <pattern
          id="pencil-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(40)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="var(--hatch-stroke)"
            strokeWidth="1"
          />
        </pattern>

        <pattern
          id="pencil-crosshatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="var(--hatch-stroke)"
            strokeWidth="0.9"
          />
          <line
            x1="0"
            y1="0"
            x2="8"
            y2="0"
            stroke="var(--hatch-stroke)"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </pattern>
      </defs>
    </svg>
  );
}
