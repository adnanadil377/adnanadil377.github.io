import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { PencilMascot, type MascotMode } from './PencilMascot';

interface HeroNameStageProps {
  name: string;
}

interface LetterPoint {
  x: number;
  y: number;
  letterIdx: number;
}

interface WordToken {
  word: string;
  chars: { char: string; letterIdx: number }[];
}

const FEET_RATIO = 65 / 76;

function fallbackAscentRatio(char: string): number {
  if (/[A-Z0-9bdfhklt]/.test(char)) return 0.71;
  return 0.45;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Hero headline stage where the monochrome pencil mascot dances on the first
 * and last letters and runs/hops across the measured glyph tops of the name.
 */
export function HeroNameStage({ name }: HeroNameStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const letterBoxRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterGlyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordBaselineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const runnerRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLSpanElement | null>(null);
  const hopTimerRef = useRef<number | null>(null);

  const pointsRef = useRef<LetterPoint[]>([]);
  const letterWordMapRef = useRef<number[]>([]);
  const letterCharMapRef = useRef<string[]>([]);
  const bounceRef = useRef<number[]>([]);

  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<MascotMode>('dance');
  const [facing, setFacing] = useState<1 | -1>(1);
  const [hopping, setHopping] = useState(false);

  const { words, totalLetters, letterWordMap, letterCharMap } = useMemo(() => {
    let idx = 0;
    const wordMap: number[] = [];
    const charMap: string[] = [];
    const tokens: WordToken[] = name.split(' ').map((word, wordIdx) => ({
      word,
      chars: Array.from(word).map((char) => {
        wordMap.push(wordIdx);
        charMap.push(char);
        return { char, letterIdx: idx++ };
      }),
    }));
    return {
      words: tokens,
      totalLetters: idx,
      letterWordMap: wordMap,
      letterCharMap: charMap,
    };
  }, [name]);

  useEffect(() => {
    letterWordMapRef.current = letterWordMap;
    letterCharMapRef.current = letterCharMap;
    bounceRef.current = new Array(totalLetters).fill(0);
  }, [letterWordMap, letterCharMap, totalLetters]);

  useEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    if (!container || !heading) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const styles = window.getComputedStyle(heading);
      const fontSize = Number.parseFloat(styles.fontSize) || 72;

      if (ctx) {
        ctx.font = `${styles.fontStyle} ${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
      }

      const nextPoints: LetterPoint[] = [];

      for (let i = 0; i < totalLetters; i++) {
        const box = letterBoxRefs.current[i];
        const wordIdx = letterWordMapRef.current[i] ?? 0;
        const baselineEl = wordBaselineRefs.current[wordIdx];
        if (!box || !baselineEl) continue;

        const boxRect = box.getBoundingClientRect();
        const baselineRect = baselineEl.getBoundingClientRect();
        const char = letterCharMapRef.current[i] ?? 'a';

        let ascent = fontSize * fallbackAscentRatio(char);
        if (ctx) {
          const metrics = ctx.measureText(char);
          if (metrics.actualBoundingBoxAscent > 0) {
            ascent = metrics.actualBoundingBoxAscent;
          }
        }

        nextPoints.push({
          x: boxRect.left + boxRect.width / 2 - containerRect.left,
          y: baselineRect.top - containerRect.top - ascent,
          letterIdx: i,
        });
      }

      if (nextPoints.length > 0) {
        pointsRef.current = nextPoints;
        setReady(true);
      }
    };

    measure();

    let cancelled = false;
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    window.addEventListener('resize', measure);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [totalLetters, name]);

  useEffect(() => {
    if (!ready) return;

    const placeRunner = (
      x: number,
      y: number,
      shadowX: number,
      shadowY: number,
      airFactor: number,
      squashX = 1,
      squashY = 1,
      tiltDeg = 0,
    ) => {
      const runner = runnerRef.current;
      if (runner) {
        const w = runner.offsetWidth || 34;
        const h = runner.offsetHeight || 40;
        const feetY = h * FEET_RATIO;
        runner.style.transform = `translate3d(${(x - w / 2).toFixed(2)}px, ${(y - feetY).toFixed(2)}px, 0) scale(${squashX.toFixed(3)}, ${squashY.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;
      }

      const shadow = shadowRef.current;
      if (shadow) {
        const scale = Math.max(0.35, 1 - airFactor * 0.58);
        const opacity = Math.max(0.08, 0.28 - airFactor * 0.2);
        shadow.style.transform = `translate3d(${shadowX.toFixed(2)}px, ${shadowY.toFixed(2)}px, 0) translate(-50%, -50%) scaleX(${scale.toFixed(3)})`;
        shadow.style.opacity = opacity.toFixed(3);
      }
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const pts = pointsRef.current;
      const perch = pts[pts.length - 1];
      if (perch) {
        placeRunner(perch.x, perch.y, perch.x, perch.y, 0);
      }
      setMode('dance');
      setFacing(1);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    type Phase = 'dance' | 'jump' | 'settle';
    let phase: Phase = 'dance';
    let phaseElapsed = 0;
    let phaseDuration = 1250;
    let currentIdx = 0;
    let fromIdx = 0;
    let toIdx = 1;
    let direction: 1 | -1 = 1;
    let currentMode: MascotMode = 'dance';

    const syncMode = (next: MascotMode) => {
      if (currentMode !== next) {
        currentMode = next;
        setMode(next);
      }
    };

    const syncFacing = (next: 1 | -1) => {
      direction = next;
      setFacing(next);
    };

    const startNextStep = () => {
      const pts = pointsRef.current;
      if (pts.length < 2) {
        phase = 'dance';
        phaseElapsed = 0;
        phaseDuration = 1200;
        syncMode('dance');
        return;
      }

      if (currentIdx >= pts.length - 1) {
        syncFacing(-1);
      } else if (currentIdx <= 0) {
        syncFacing(1);
      }

      fromIdx = currentIdx;
      toIdx = Math.max(0, Math.min(pts.length - 1, currentIdx + direction));

      const from = pts[fromIdx];
      const to = pts[toIdx];
      const crossWord = letterWordMapRef.current[fromIdx] !== letterWordMapRef.current[toIdx];
      const dist = Math.hypot(to.x - from.x, to.y - from.y);

      phase = 'jump';
      phaseElapsed = 0;
      phaseDuration = crossWord ? Math.min(560, 390 + dist * 0.9) : 280 + dist * 0.55;
      syncMode(crossWord ? 'jump' : 'run');
    };

    const tick = (now: number) => {
      const dt = Math.min(48, Math.max(0, now - lastTime));
      lastTime = now;
      phaseElapsed += dt;

      const pts = pointsRef.current;
      if (pts.length === 0) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Decay letter landing bounces back to rest.
      for (let i = 0; i < bounceRef.current.length; i++) {
        if (bounceRef.current[i] > 0.05) {
          bounceRef.current[i] *= Math.pow(0.84, dt / 16.67);
          const el = letterGlyphRefs.current[i];
          if (el) {
            el.style.transform = `translate3d(0, ${bounceRef.current[i].toFixed(2)}px, 0)`;
          }
        } else if (bounceRef.current[i] !== 0) {
          bounceRef.current[i] = 0;
          const el = letterGlyphRefs.current[i];
          if (el) {
            el.style.transform = '';
          }
        }
      }

      if (phase === 'dance') {
        const pt = pts[Math.min(currentIdx, pts.length - 1)];
        placeRunner(pt.x, pt.y, pt.x, pt.y, 0);
        if (phaseElapsed >= phaseDuration) {
          startNextStep();
        }
      } else if (phase === 'jump') {
        const from = pts[Math.min(fromIdx, pts.length - 1)];
        const to = pts[Math.min(toIdx, pts.length - 1)];
        const t = Math.min(1, phaseElapsed / phaseDuration);
        const easedX = easeInOutQuad(t);
        const crossWord = letterWordMapRef.current[fromIdx] !== letterWordMapRef.current[toIdx];

        const x = from.x + (to.x - from.x) * easedX;
        const baseLine = from.y + (to.y - from.y) * t;
        const topBaseline = Math.min(from.y, to.y);
        const peakY = topBaseline - (crossWord ? 26 : 16);
        const parabolic = 4 * t * (1 - t);
        const y = baseLine + (peakY - (from.y + to.y) / 2) * parabolic;

        const airHeight = Math.max(0, baseLine - y);
        const airFactor = Math.min(1, airHeight / 28);
        const tiltDeg = direction * (1 - Math.abs(t * 2 - 1)) * 9;
        const stretch = 1 + parabolic * 0.08;

        placeRunner(x, y, x, baseLine + 1, airFactor, 1 / stretch, stretch, tiltDeg);

        if (t >= 1) {
          currentIdx = toIdx;
          bounceRef.current[currentIdx] = crossWord ? 4 : 2.6;
          phase = 'settle';
          phaseElapsed = 0;
          phaseDuration = 78;
        }
      } else {
        const pt = pts[Math.min(currentIdx, pts.length - 1)];
        const t = Math.min(1, phaseElapsed / phaseDuration);
        const squash = Math.sin(t * Math.PI);
        const bounceOffset = bounceRef.current[currentIdx] ?? 0;

        placeRunner(
          pt.x,
          pt.y + bounceOffset * 0.85,
          pt.x,
          pt.y + bounceOffset + 1,
          0,
          1 + squash * 0.14,
          1 - squash * 0.13,
          0,
        );

        if (t >= 1) {
          const atEdge = currentIdx === 0 || currentIdx === pts.length - 1;
          if (atEdge) {
            phase = 'dance';
            phaseElapsed = 0;
            phaseDuration = 1450;
            syncMode('dance');
          } else {
            startNextStep();
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      for (let i = 0; i < letterGlyphRefs.current.length; i++) {
        const el = letterGlyphRefs.current[i];
        if (el) el.style.transform = '';
      }
      bounceRef.current.fill(0);
    };
  }, [ready]);

  useEffect(() => {
    return () => {
      if (hopTimerRef.current) {
        window.clearTimeout(hopTimerRef.current);
      }
    };
  }, []);

  const handleTap = () => {
    setHopping(false);
    window.requestAnimationFrame(() => {
      setHopping(true);
      if (hopTimerRef.current) {
        window.clearTimeout(hopTimerRef.current);
      }
      hopTimerRef.current = window.setTimeout(() => setHopping(false), 640);
    });
  };

  return (
    <div ref={containerRef} className="relative mt-11 sm:mt-12">
      {/* Ground shadow resting right on top of the active letter */}
      <span
        ref={shadowRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-10 h-[2.5px] w-4 rounded-full bg-[var(--ink)] transition-opacity duration-200 will-change-transform ${
          ready ? 'opacity-25' : 'opacity-0'
        }`}
      />

      {/* Running pencil mascot positioned over measured glyph coordinates */}
      <div
        ref={runnerRef}
        style={{ transformOrigin: '50% 85.5%' }}
        className={`pointer-events-none absolute top-0 left-0 z-20 transition-opacity duration-200 will-change-transform ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <PencilMascot mode={mode} facing={facing} hopping={hopping} onTap={handleTap} />
      </div>

      {/* Heading with per-letter targets for measurement & subtle landing bounce */}
      <h1
        ref={headingRef}
        aria-label={name}
        className="font-serif text-6xl leading-[0.95] tracking-tight text-[var(--ink)] sm:text-7xl lg:text-[5.5rem]"
      >
        {words.map((token, wordIdx) => (
          <Fragment key={token.word + wordIdx}>
            {wordIdx > 0 && ' '}
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {token.chars.map(({ char, letterIdx }) => (
                <span
                  key={letterIdx}
                  ref={(el) => {
                    letterBoxRefs.current[letterIdx] = el;
                  }}
                  className="inline-block"
                >
                  <span
                    ref={(el) => {
                      letterGlyphRefs.current[letterIdx] = el;
                    }}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
              <span
                ref={(el) => {
                  wordBaselineRefs.current[wordIdx] = el;
                }}
                className="inline-block h-0 w-0 align-baseline"
              />
            </span>
          </Fragment>
        ))}
      </h1>
    </div>
  );
}
