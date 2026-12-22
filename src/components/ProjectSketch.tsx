import type { SketchKey } from '../data/portfolio';

interface ProjectSketchProps {
  sketch: SketchKey;
  title: string;
  compact?: boolean;
}

/**
 * Hand-drawn monochrome pencil-outline schematic for each portfolio project.
 * Pure SVG linework with subtle graphite hatching so illustrations stay sharp
 * across Paper (light) and Slate (dark) themes.
 */
export function ProjectSketch({ sketch, title, compact = false }: ProjectSketchProps) {
  return (
    <svg
      viewBox="0 0 360 220"
      className={`h-full w-full overflow-visible ${compact ? 'max-h-[200px]' : ''}`}
      role="img"
      aria-label={`Pencil outline schematic diagram for ${title}`}
    >
      {/* Subtle drafting corner guides */}
      <g stroke="var(--line-soft)" strokeWidth="0.8" fill="none">
        <path d="M12 22 V12 H22" />
        <path d="M338 12 H348 V22" />
        <path d="M12 198 V208 H22" />
        <path d="M338 208 H348 V198" />
      </g>

      {sketch === 'qseats' && <QseatsSketch />}
      {sketch === 'conan' && <ConanSketch />}
      {sketch === 'minigpu' && <MiniGpuSketch />}
      {sketch === 'burner' && <BurnerSketch />}
      {sketch === 'memoire' && <MemoireSketch />}
      {sketch === 'supermail' && <SuperMailSketch />}
      {sketch === 'latency' && <LatencySketch />}
      {sketch === 'drawing' && <DrawingSketch />}
    </svg>
  );
}

function QseatsSketch() {
  return (
    <g>
      {/* 3D sightline cone hatch originating from focal seat C-05 center (168, 146) */}
      <polygon
        className="sketch-hatch-layer"
        points="168,144 64,56 296,56"
        fill="url(#pencil-hatch)"
      />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Perspective screen curve */}
        <path d="M56 56 Q180 28 304 56" strokeWidth="2.1" />
        <path d="M62 62 Q180 36 298 62" stroke="var(--line-mid)" strokeWidth="0.9" />
        {/* Sightlines from focal seat to screen corners */}
        <line x1="168" y1="145" x2="64" y2="57" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="4 3" />
        <line x1="168" y1="145" x2="296" y2="57" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="4 3" />
        <line x1="168" y1="145" x2="180" y2="44" stroke="var(--line-mid)" strokeWidth="0.8" strokeDasharray="2 3" />

        {/* Auditorium seat rows */}
        {[
          { y: 92, count: 8, startX: 88, gap: 24, focal: -1 },
          { y: 116, count: 9, startX: 76, gap: 24, focal: -1 },
          { y: 140, count: 10, startX: 64, gap: 24, focal: 4 },
          { y: 164, count: 10, startX: 64, gap: 24, focal: -1 },
        ].map((row) =>
          Array.from({ length: row.count }).map((_, i) => {
            const isFocal = i === row.focal;
            return (
              <rect
                key={`${row.y}-${i}`}
                x={row.startX + i * row.gap}
                y={row.y}
                width="16"
                height="13"
                rx="2.5"
                fill={isFocal ? 'var(--ink)' : 'var(--bg-paper)'}
                stroke={isFocal ? 'var(--ink)' : i === 0 || i === row.count - 1 ? 'var(--line-mid)' : 'var(--line-strong)'}
                strokeWidth={isFocal ? '1.6' : '1.1'}
              />
            );
          }),
        )}

        {/* Callout for focal 3D view */}
        <path d="M168 153 V190 H244" stroke="var(--line-mid)" strokeWidth="0.95" />
        <circle cx="244" cy="190" r="2.5" fill="var(--ink)" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="0.08em">
        <text x="180" y="29" textAnchor="middle">SCREEN</text>
        <text x="251" y="193">3D SEAT VIEW</text>
        <text x="28" y="194">ROW C · SEAT 05</text>
      </g>
    </g>
  );
}

function ConanSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="148" y="64" width="66" height="84" rx="2" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Source Git commits */}
        <rect x="26" y="68" width="54" height="76" rx="2" fill="var(--bg-paper)" strokeWidth="1.4" />
        <line x1="38" y1="84" x2="38" y2="128" strokeWidth="1" />
        <path d="M38 96 Q58 96 58 112" stroke="var(--line-mid)" strokeWidth="1" />
        <circle cx="38" cy="84" r="3.2" fill="var(--ink)" />
        <circle cx="38" cy="106" r="3.2" fill="var(--bg-paper)" strokeWidth="1.2" />
        <circle cx="38" cy="128" r="3.2" fill="var(--bg-paper)" strokeWidth="1.2" />
        <circle cx="58" cy="112" r="3.2" fill="var(--bg-paper)" strokeWidth="1.2" />

        {/* Stream pipe to Kafka/Spark */}
        <path d="M80 106 H104" strokeWidth="1.25" />
        <path d="M99 101 L105 106 L99 111" strokeWidth="1.2" />

        {/* Streaming Queue cylinders */}
        <rect x="106" y="78" width="22" height="56" rx="2" fill="var(--bg-paper)" strokeWidth="1.35" />
        <line x1="106" y1="92" x2="128" y2="92" strokeWidth="0.9" />
        <line x1="106" y1="106" x2="128" y2="106" strokeWidth="0.9" />
        <line x1="106" y1="120" x2="128" y2="120" strokeWidth="0.9" />

        <path d="M128 106 H148" strokeWidth="1.25" />

        {/* Lakehouse stacked Iceberg layers */}
        <rect x="148" y="64" width="66" height="84" rx="2" fill="var(--bg-paper)" strokeWidth="1.5" />
        <polygon points="181,78 202,90 181,102 160,90" fill="var(--bg-paper)" strokeWidth="1.2" />
        <polyline points="160,104 181,116 202,104" strokeWidth="1.15" />
        <polyline points="160,118 181,130 202,118" stroke="var(--line-mid)" strokeWidth="1.05" />

        <path d="M214 106 H244" strokeWidth="1.25" />
        <path d="M239 101 L245 106 L239 111" strokeWidth="1.2" />

        {/* Serving Dashboard Bar Chart */}
        <rect x="246" y="60" width="88" height="92" rx="2" fill="var(--bg-paper)" strokeWidth="1.45" />
        <line x1="258" y1="134" x2="322" y2="134" strokeWidth="1.1" />
        <rect x="262" y="108" width="10" height="26" fill="none" strokeWidth="1.1" />
        <rect x="278" y="88" width="10" height="46" fill="var(--ink)" strokeWidth="1.1" />
        <rect x="294" y="98" width="10" height="36" fill="none" strokeWidth="1.1" />
        <rect x="310" y="76" width="10" height="58" fill="url(#pencil-hatch)" strokeWidth="1.1" />

        {/* Top dashed feedback arc */}
        <path d="M53 60 C53 30 290 30 290 52" stroke="var(--line-mid)" strokeWidth="0.9" strokeDasharray="4 4" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="53" y="168" textAnchor="middle">GIT</text>
        <text x="117" y="168" textAnchor="middle">KAFKA</text>
        <text x="181" y="168" textAnchor="middle">ICEBERG</text>
        <text x="290" y="168" textAnchor="middle">FASTAPI</text>
        <text x="180" y="28" textAnchor="middle">SPARK COMPUTE PIPELINE</text>
      </g>
    </g>
  );
}

function MiniGpuSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="262" y="54" width="70" height="106" rx="2" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* AST tree */}
        <circle cx="62" cy="64" r="7" fill="var(--bg-paper)" strokeWidth="1.4" />
        <circle cx="38" cy="108" r="6" fill="var(--bg-paper)" strokeWidth="1.25" />
        <circle cx="86" cy="108" r="6" fill="var(--bg-paper)" strokeWidth="1.25" />
        <circle cx="70" cy="148" r="5.5" fill="var(--ink)" strokeWidth="1.2" />
        <circle cx="102" cy="148" r="5.5" fill="var(--bg-paper)" strokeWidth="1.2" />
        <line x1="58" y1="70" x2="41" y2="102" strokeWidth="1.15" />
        <line x1="66" y1="70" x2="83" y2="102" strokeWidth="1.15" />
        <line x1="83" y1="114" x2="72" y2="143" strokeWidth="1.1" />
        <line x1="89" y1="114" x2="100" y2="143" strokeWidth="1.1" />

        {/* Arrow AST -> CFG */}
        <path d="M112 106 H134" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M130 102 L135 106 L130 110" strokeWidth="1.15" />

        {/* CFG basic blocks */}
        <rect x="148" y="52" width="66" height="24" rx="2" fill="var(--bg-paper)" strokeWidth="1.35" />
        <rect x="134" y="102" width="42" height="24" rx="2" fill="var(--bg-paper)" strokeWidth="1.25" />
        <rect x="188" y="102" width="42" height="24" rx="2" fill="var(--bg-paper)" strokeWidth="1.25" />
        <rect x="148" y="150" width="66" height="22" rx="2" fill="var(--bg-paper)" strokeWidth="1.35" />
        <path d="M170 76 L156 102" strokeWidth="1.1" />
        <path d="M192 76 L208 102" strokeWidth="1.1" />
        <path d="M156 126 L170 150" strokeWidth="1.1" />
        <path d="M208 126 L192 150" strokeWidth="1.1" />
        <line x1="158" y1="64" x2="204" y2="64" stroke="var(--line-mid)" strokeWidth="0.9" />
        <line x1="158" y1="161" x2="196" y2="161" stroke="var(--line-mid)" strokeWidth="0.9" />

        {/* Arrow CFG -> PTX */}
        <path d="M234 106 H258" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M254 102 L259 106 L254 110" strokeWidth="1.15" />

        {/* PTX code grid */}
        <rect x="262" y="54" width="70" height="106" rx="2" fill="var(--bg-paper)" strokeWidth="1.45" />
        <line x1="274" y1="74" x2="318" y2="74" strokeWidth="1.3" />
        <line x1="274" y1="90" x2="306" y2="90" stroke="var(--line-mid)" strokeWidth="1" />
        <line x1="274" y1="104" x2="320" y2="104" strokeWidth="1" />
        <line x1="274" y1="118" x2="310" y2="118" stroke="var(--line-mid)" strokeWidth="1" />
        <line x1="274" y1="132" x2="322" y2="132" strokeWidth="1" />
        <line x1="274" y1="146" x2="298" y2="146" stroke="var(--line-mid)" strokeWidth="1" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="68" y="190" textAnchor="middle">AST</text>
        <text x="181" y="190" textAnchor="middle">IR / CFG</text>
        <text x="297" y="190" textAnchor="middle">PTX ASM</text>
      </g>
    </g>
  );
}

function BurnerSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="148" y="28" width="84" height="150" rx="8" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Vertical 9:16 phone outline */}
        <rect x="138" y="20" width="84" height="150" rx="8" fill="var(--bg-paper)" strokeWidth="1.6" />
        <line x1="168" y1="30" x2="192" y2="30" stroke="var(--line-mid)" strokeWidth="1.1" />
        {/* Play silhouette */}
        <circle cx="180" cy="78" r="18" stroke="var(--line-mid)" strokeWidth="1.05" strokeDasharray="3 3" />
        <polygon points="175,69 190,78 175,87" fill="var(--bg-paper)" strokeWidth="1.3" />
        {/* Burnt-in subtitle box */}
        <rect x="149" y="122" width="62" height="24" rx="2" fill="var(--ink)" strokeWidth="1.2" />
        <line x1="158" y1="131" x2="202" y2="131" stroke="var(--bg-paper)" strokeWidth="2.1" />
        <line x1="164" y1="139" x2="196" y2="139" stroke="var(--bg-paper)" strokeWidth="1.6" />

        {/* Side timeline / audio waveform */}
        <rect x="34" y="118" width="88" height="32" rx="2" fill="var(--bg-paper)" strokeWidth="1.25" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
          const h = [6, 14, 10, 20, 8, 16, 22, 12, 18, 9, 15, 7][i];
          return (
            <line
              key={i}
              x1={42 + i * 6.5}
              y1={134 - h / 2}
              x2={42 + i * 6.5}
              y2={134 + h / 2}
              strokeWidth="1.4"
            />
          );
        })}
        <path d="M122 134 H147" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="3 2" />

        {/* Style controls on right */}
        <rect x="242" y="54" width="84" height="86" rx="2" fill="var(--bg-paper)" strokeWidth="1.25" />
        <line x1="254" y1="74" x2="314" y2="74" stroke="var(--line-mid)" strokeWidth="1" />
        <circle cx="294" cy="74" r="3.5" fill="var(--ink)" />
        <line x1="254" y1="96" x2="314" y2="96" stroke="var(--line-mid)" strokeWidth="1" />
        <circle cx="272" cy="96" r="3.5" fill="var(--bg-paper)" strokeWidth="1.2" />
        <rect x="254" y="112" width="24" height="16" rx="1.5" strokeWidth="1.1" />
        <rect x="286" y="112" width="28" height="16" rx="1.5" fill="var(--bg-surface)" stroke="var(--line-mid)" strokeWidth="1" />
        <path d="M222 134 H242" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="3 2" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="169" y="191">9:16</text>
        <text x="41" y="166">AUDIO WAVE</text>
        <text x="250" y="45">CAPTION STYLE</text>
      </g>
    </g>
  );
}

function MemoireSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="218" y="48" width="90" height="106" rx="2" transform="rotate(6 263 101)" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* QR code card */}
        <rect x="38" y="54" width="92" height="92" rx="3" fill="var(--bg-paper)" strokeWidth="1.5" />
        {/* QR corner finders */}
        <rect x="49" y="65" width="20" height="20" strokeWidth="1.4" />
        <rect x="54" y="70" width="10" height="10" fill="var(--ink)" strokeWidth="0.8" />
        <rect x="99" y="65" width="20" height="20" strokeWidth="1.4" />
        <rect x="104" y="70" width="10" height="10" fill="var(--ink)" strokeWidth="0.8" />
        <rect x="49" y="115" width="20" height="20" strokeWidth="1.4" />
        <rect x="54" y="120" width="10" height="10" fill="var(--ink)" strokeWidth="0.8" />
        {/* QR pixels */}
        <rect x="78" y="68" width="6" height="6" fill="var(--ink)" stroke="none" />
        <rect x="86" y="76" width="6" height="6" fill="var(--ink)" stroke="none" />
        <rect x="78" y="92" width="10" height="6" fill="var(--ink)" stroke="none" />
        <rect x="96" y="96" width="10" height="10" fill="var(--ink)" stroke="none" />
        <rect x="80" y="116" width="8" height="8" fill="var(--ink)" stroke="none" />
        <rect x="98" y="122" width="14" height="6" fill="var(--ink)" stroke="none" />

        {/* Curved direct-to-R2 arrow */}
        <path d="M136 96 C160 66 184 66 204 88" stroke="var(--line-mid)" strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M198 86 L206 90 L204 81" stroke="var(--line-strong)" strokeWidth="1.2" />

        {/* Stacked polaroid frames */}
        <g transform="rotate(6 263 101)">
          <rect x="218" y="48" width="90" height="106" rx="2" fill="var(--bg-paper)" stroke="var(--line-mid)" strokeWidth="1.2" />
        </g>
        <g transform="rotate(-4 249 108)">
          <rect x="204" y="54" width="90" height="106" rx="2" fill="var(--bg-paper)" strokeWidth="1.5" />
          <rect x="214" y="64" width="70" height="68" fill="var(--bg-surface)" strokeWidth="1.1" />
          <path d="M214 118 L236 94 L254 112 L268 98 L284 118" strokeWidth="1.25" />
          <circle cx="232" cy="81" r="6" fill="var(--bg-paper)" strokeWidth="1.1" />
          <line x1="222" y1="146" x2="274" y2="146" stroke="var(--line-mid)" strokeWidth="1" />
        </g>
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="58" y="168">SCAN QR</text>
        <text x="148" y="62">PRESIGNED</text>
        <text x="220" y="185">EVENT ALBUM</text>
      </g>
    </g>
  );
}

function SuperMailSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="218" y="72" width="108" height="74" rx="2" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Prompt input bubble */}
        <rect x="30" y="78" width="84" height="58" rx="4" fill="var(--bg-paper)" strokeWidth="1.4" />
        <line x1="42" y1="96" x2="96" y2="96" strokeWidth="1.2" />
        <line x1="42" y1="108" x2="86" y2="108" stroke="var(--line-mid)" strokeWidth="1" />
        <line x1="42" y1="120" x2="72" y2="120" stroke="var(--line-mid)" strokeWidth="1" />

        {/* LangGraph multi-agent diamond */}
        <path d="M114 107 H138" strokeWidth="1.15" strokeDasharray="3 2" />
        <circle cx="164" cy="60" r="14" fill="var(--bg-paper)" strokeWidth="1.3" />
        <circle cx="164" cy="154" r="14" fill="var(--bg-paper)" strokeWidth="1.3" />
        <circle cx="164" cy="107" r="16" fill="var(--ink)" strokeWidth="1.3" />
        <circle cx="164" cy="107" r="5" fill="var(--bg-paper)" stroke="none" />
        <line x1="164" y1="74" x2="164" y2="91" strokeWidth="1.15" />
        <line x1="164" y1="123" x2="164" y2="140" strokeWidth="1.15" />
        <path d="M178 60 Q204 60 218 88" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M178 154 Q204 154 218 126" stroke="var(--line-mid)" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M180 107 H214" strokeWidth="1.25" />

        {/* Sketched envelope */}
        <rect x="218" y="72" width="108" height="74" rx="2" fill="var(--bg-paper)" strokeWidth="1.55" />
        <polyline points="218,74 272,114 326,74" strokeWidth="1.4" />
        <line x1="218" y1="144" x2="256" y2="108" stroke="var(--line-mid)" strokeWidth="0.95" />
        <line x1="326" y1="144" x2="288" y2="108" stroke="var(--line-mid)" strokeWidth="0.95" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="44" y="158">PROMPT</text>
        <text x="137" y="185">LANGGRAPH</text>
        <text x="237" y="168">TONE DRAFT</text>
      </g>
    </g>
  );
}

function LatencySketch() {
  return (
    <g>
      <circle className="sketch-hatch-layer" cx="180" cy="110" r="70" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Wireframe globe */}
        <circle cx="180" cy="110" r="70" fill="var(--bg-paper)" strokeWidth="1.6" />
        <ellipse cx="180" cy="110" rx="28" ry="70" stroke="var(--line-mid)" strokeWidth="1" />
        <ellipse cx="180" cy="110" rx="54" ry="70" stroke="var(--line-mid)" strokeWidth="0.85" />
        <ellipse cx="180" cy="110" rx="70" ry="20" stroke="var(--line-mid)" strokeWidth="0.95" />
        <path d="M120 74 Q180 86 240 74" stroke="var(--line-soft)" strokeWidth="0.9" />
        <path d="M120 146 Q180 134 240 146" stroke="var(--line-soft)" strokeWidth="0.9" />

        {/* Geodesic latency arcs */}
        <path d="M138 92 Q178 18 228 96" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M148 134 Q190 100 228 96" strokeWidth="1.35" />
        <path d="M138 92 Q160 116 196 142" strokeWidth="1.2" />

        {/* Exchange & cloud region nodes */}
        <circle cx="138" cy="92" r="4.5" fill="var(--ink)" />
        <circle cx="228" cy="96" r="4.5" fill="var(--ink)" />
        <circle cx="148" cy="134" r="3.5" fill="var(--bg-paper)" strokeWidth="1.4" />
        <circle cx="196" cy="142" r="3.5" fill="var(--bg-paper)" strokeWidth="1.4" />

        {/* Callout ticks */}
        <path d="M134 89 L84 62 H42" stroke="var(--line-mid)" strokeWidth="0.9" />
        <path d="M232 93 L278 66 H320" stroke="var(--line-mid)" strokeWidth="0.9" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="36" y="55">EXCHANGE</text>
        <text x="272" y="59">CLOUD NODE</text>
        <text x="150" y="198">REFRESH · 5s</text>
      </g>
    </g>
  );
}

function DrawingSketch() {
  return (
    <g>
      <rect className="sketch-hatch-layer" x="58" y="34" width="244" height="142" rx="3" fill="url(#pencil-hatch)" />
      <g className="sketch-line" fill="none" stroke="var(--line-strong)" strokeLinecap="round" strokeLinejoin="round">
        {/* Shared canvas frame */}
        <rect x="48" y="28" width="244" height="142" rx="3" fill="var(--bg-paper)" strokeWidth="1.55" />
        <line x1="48" y1="49" x2="292" y2="49" strokeWidth="1.15" />
        {/* Tiny toolbar swatches */}
        <circle cx="62" cy="38.5" r="3" fill="var(--ink)" />
        <circle cx="74" cy="38.5" r="3" strokeWidth="1.1" />
        <circle cx="86" cy="38.5" r="3" fill="url(#pencil-hatch)" strokeWidth="1.1" />
        <line x1="230" y1="38.5" x2="278" y2="38.5" stroke="var(--line-mid)" strokeWidth="1" />

        {/* Expressive loose doodle stroke */}
        <path
          d="M78 134 C96 76 122 146 144 90 C162 52 178 136 206 112 C222 98 228 84 242 92"
          strokeWidth="1.9"
        />
        {/* Stylus cursor */}
        <g transform="translate(242 92) rotate(-32)">
          <rect x="0" y="-4" width="32" height="8" fill="var(--bg-paper)" strokeWidth="1.2" />
          <polygon points="0,-4 -10,0 0,4" fill="var(--ink)" strokeWidth="0.9" />
        </g>

        {/* AI Judge speech bubble */}
        <path
          d="M238 148 H320 V184 H268 L256 196 V184 H238 Z"
          fill="var(--bg-paper)"
          strokeWidth="1.35"
        />
        <line x1="252" y1="162" x2="306" y2="162" strokeWidth="1.2" />
        <line x1="252" y1="173" x2="292" y2="173" stroke="var(--line-mid)" strokeWidth="1" />
      </g>
      <g fill="var(--ink-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.06em">
        <text x="58" y="191">MULTIPLAYER ROOM</text>
        <text x="249" y="141">AI JUDGE</text>
      </g>
    </g>
  );
}
