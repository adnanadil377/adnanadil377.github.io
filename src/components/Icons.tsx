import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M7 17L17 7" />
      <path d="M8.5 7H17V15.5" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 5V19" />
      <path d="M6.5 13.5L12 19L17.5 13.5" />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 3h9a1.5 1.5 0 0 1 1.5 1.5V5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4.5 12.5L9.5 17.5L19.5 6.5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function PencilIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      <path d="M14.5 5.5L18.5 9.5" />
    </svg>
  );
}

export function SunMoonIcon({ isSlate, ...props }: IconProps & { isSlate: boolean }) {
  return isSlate ? (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.8V5M12 19V21.2M4.8 4.8L6.4 6.4M17.6 17.6L19.2 19.2M2.8 12H5M19 12H21.2M4.8 19.2L6.4 17.6M17.6 6.4L19.2 4.8" />
    </svg>
  ) : (
    <svg {...baseProps} {...props}>
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function HandRule({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-full overflow-visible ${className}`}
      viewBox="0 0 800 10"
      preserveAspectRatio="none"
      height="10"
      focusable="false"
    >
      <path
        className="sketch-line"
        d="M0 5.2 Q 180 3.2, 390 5.6 T 800 4.8"
        fill="none"
        stroke="var(--line-strong)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="sketch-line-soft"
        d="M4 7.4 Q 240 6.1, 520 7.2 T 796 6.4"
        fill="none"
        stroke="var(--line-mid)"
        strokeWidth="0.65"
        strokeDasharray="6 5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function HandUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`overflow-visible ${className}`}
      viewBox="0 0 220 12"
      fill="none"
      focusable="false"
    >
      <path
        className="sketch-line"
        d="M2 7.5 C 55 3.5, 130 9.5, 218 4.5"
        stroke="var(--line-strong)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        className="sketch-line-soft"
        d="M14 10.2 C 75 7.6, 150 10.4, 206 7.8"
        stroke="var(--line-mid)"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
