import { useEffect, useRef } from 'react';

interface MassTarget {
  el: Element;
  boost: number;
}

interface ActiveMass {
  left: number;
  top: number;
  right: number;
  bottom: number;
  boost: number;
}

interface Ripple {
  x: number;
  y: number;
  age: number;
}

interface Palette {
  inkRgb: string;
  minorBase: number;
  minorPeak: number;
  majorBase: number;
  majorPeak: number;
}

const PAPER_PALETTE: Palette = {
  inkRgb: '28, 28, 27',
  minorBase: 0.055,
  minorPeak: 0.19,
  majorBase: 0.1,
  majorPeak: 0.28,
};

const SLATE_PALETTE: Palette = {
  inkRgb: '236, 235, 230',
  minorBase: 0.048,
  minorPeak: 0.18,
  majorBase: 0.095,
  majorPeak: 0.27,
};

const GRID_STEP = 28;
const MAJOR_EVERY = 5;
const MARGIN_CELLS = 3;
const MOUSE_SIGMA = 118;
const MOUSE_CUTOFF_SQ = 430 * 430;
const MASS_CUTOFF_SQ = 260 * 260;
const RIPPLE_SPEED = 460;
const RIPPLE_DURATION = 1.05;
const RIPPLE_BAND = 95;

function readPalette(): Palette {
  const isSlate = document.documentElement.getAttribute('data-theme') === 'slate';
  return isSlate ? SLATE_PALETTE : PAPER_PALETTE;
}

function isMajor(index: number): boolean {
  return ((index % MAJOR_EVERY) + MAJOR_EVERY) % MAJOR_EVERY === 0;
}

/**
 * Full-viewport monochrome drafting-paper grid rendered on <canvas>.
 * Curves spacetime-style around the hovered cursor, bends subtly around
 * drafting sheets/cards ([data-gravity-mass], .draft-card), and emits
 * gentle ripples on click. Stops its rAF loop automatically when settled.
 */
export function GravityGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let palette = readPalette();
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Reusable vertex buffers sized to visible viewport + bleed margin
    let bufCols = 0;
    let bufRows = 0;
    let px = new Float32Array(0);
    let py = new Float32Array(0);

    // Pointer physics (lagged well position + smooth enter/leave presence)
    let targetMouseX = vw * 0.5;
    let targetMouseY = vh * 0.5;
    let mouseX = targetMouseX;
    let mouseY = targetMouseY;
    let targetPresence = 0;
    let mousePresence = 0;
    let hasPointer = false;

    let masses: MassTarget[] = [];
    const ripples: Ripple[] = [];

    let rafId = 0;
    let lastTime = 0;

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(vw * dpr));
      canvas.height = Math.max(1, Math.round(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bufCols = Math.ceil(vw / GRID_STEP) + MARGIN_CELLS * 2 + 3;
      bufRows = Math.ceil(vh / GRID_STEP) + MARGIN_CELLS * 2 + 3;
      px = new Float32Array(bufCols * bufRows);
      py = new Float32Array(bufCols * bufRows);
    };

    const collectMasses = () => {
      const nodes = Array.from(document.querySelectorAll('.draft-card, [data-gravity-mass]'));
      const prevMap = new Map(masses.map((m) => [m.el, m.boost]));
      masses = nodes.map((el) => ({ el, boost: prevMap.get(el) ?? 0 }));
    };

    const buildStrokeStyle = (baseAlpha: number, peakAlpha: number): string | CanvasGradient => {
      if (mousePresence <= 0.01) {
        return `rgba(${palette.inkRgb}, ${baseAlpha})`;
      }
      const peak = baseAlpha + (peakAlpha - baseAlpha) * mousePresence;
      const mid1 = baseAlpha + (peak - baseAlpha) * 0.65;
      const mid2 = baseAlpha + (peak - baseAlpha) * 0.25;
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 290);
      grad.addColorStop(0, `rgba(${palette.inkRgb}, ${peak.toFixed(4)})`);
      grad.addColorStop(0.36, `rgba(${palette.inkRgb}, ${mid1.toFixed(4)})`);
      grad.addColorStop(0.7, `rgba(${palette.inkRgb}, ${mid2.toFixed(4)})`);
      grad.addColorStop(1, `rgba(${palette.inkRgb}, ${baseAlpha})`);
      return grad;
    };

    const traceRow = (row: number, cols: number) => {
      const rowOffset = row * cols;
      ctx.moveTo(px[rowOffset], py[rowOffset]);
      if (cols < 3) {
        for (let c = 1; c < cols; c++) {
          ctx.lineTo(px[rowOffset + c], py[rowOffset + c]);
        }
        return;
      }
      for (let c = 1; c < cols - 1; c++) {
        const i = rowOffset + c;
        const nextI = i + 1;
        const midX = (px[i] + px[nextI]) * 0.5;
        const midY = (py[i] + py[nextI]) * 0.5;
        ctx.quadraticCurveTo(px[i], py[i], midX, midY);
      }
      const last = rowOffset + cols - 1;
      ctx.lineTo(px[last], py[last]);
    };

    const traceCol = (col: number, rows: number, cols: number) => {
      ctx.moveTo(px[col], py[col]);
      if (rows < 3) {
        for (let r = 1; r < rows; r++) {
          const i = r * cols + col;
          ctx.lineTo(px[i], py[i]);
        }
        return;
      }
      for (let r = 1; r < rows - 1; r++) {
        const i = r * cols + col;
        const nextI = i + cols;
        const midX = (px[i] + px[nextI]) * 0.5;
        const midY = (py[i] + py[nextI]) * 0.5;
        ctx.quadraticCurveTo(px[i], py[i], midX, midY);
      }
      const last = (rows - 1) * cols + col;
      ctx.lineTo(px[last], py[last]);
    };

    const render = (activeMasses: ActiveMass[]) => {
      ctx.clearRect(0, 0, vw, vh);

      const sx = window.scrollX;
      const sy = window.scrollY;
      const margin = MARGIN_CELLS * GRID_STEP;

      const startCol = Math.floor((sx - margin) / GRID_STEP);
      const endCol = Math.ceil((sx + vw + margin) / GRID_STEP);
      const startRow = Math.floor((sy - margin) / GRID_STEP);
      const endRow = Math.ceil((sy + vh + margin) / GRID_STEP);

      const cols = Math.min(bufCols, endCol - startCol + 1);
      const rows = Math.min(bufRows, endRow - startRow + 1);

      const invTwoMouseSigmaSq = 1 / (2 * MOUSE_SIGMA * MOUSE_SIGMA);
      const useMouse = !reducedMotion && mousePresence > 0.005;
      const useMasses = !reducedMotion && activeMasses.length > 0;
      const useRipples = !reducedMotion && ripples.length > 0;

      for (let r = 0; r < rows; r++) {
        const worldRow = startRow + r;
        const baseY = Math.round(worldRow * GRID_STEP - sy) + 0.5;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const worldCol = startCol + c;
          const baseX = Math.round(worldCol * GRID_STEP - sx) + 0.5;
          let ox = 0;
          let oy = 0;

          if (useMouse) {
            const dx = baseX - mouseX;
            const dy = baseY - mouseY;
            const r2 = dx * dx + dy * dy;
            if (r2 < MOUSE_CUTOFF_SQ) {
              const pull = -0.38 * mousePresence * Math.exp(-r2 * invTwoMouseSigmaSq);
              ox += dx * pull;
              oy += dy * pull;
            }
          }

          if (useMasses) {
            for (let m = 0; m < activeMasses.length; m++) {
              const mass = activeMasses[m];
              const cx = baseX < mass.left ? mass.left : baseX > mass.right ? mass.right : baseX;
              const cy = baseY < mass.top ? mass.top : baseY > mass.bottom ? mass.bottom : baseY;
              const dx = baseX - cx;
              const dy = baseY - cy;
              const r2 = dx * dx + dy * dy;
              if (r2 > 0 && r2 < MASS_CUTOFF_SQ) {
                const sigma = 78 + mass.boost * 24;
                const k = 0.14 + mass.boost * 0.16;
                const pull = -k * Math.exp(-r2 / (2 * sigma * sigma));
                ox += dx * pull;
                oy += dy * pull;
              }
            }
          }

          if (useRipples) {
            for (let ri = 0; ri < ripples.length; ri++) {
              const ripple = ripples[ri];
              const radius = ripple.age * RIPPLE_SPEED;
              const dx = baseX - ripple.x;
              const dy = baseY - ripple.y;
              const dist = Math.hypot(dx, dy);
              const band = dist - radius;
              if (dist > 1 && Math.abs(band) < RIPPLE_BAND) {
                const fade = Math.max(0, 1 - ripple.age / RIPPLE_DURATION);
                const wave =
                  Math.sin((band / RIPPLE_BAND) * Math.PI) *
                  Math.exp(-(band * band) / (2 * 38 * 38));
                const push = wave * 11 * fade * fade;
                ox += (dx / dist) * push;
                oy += (dy / dist) * push;
              }
            }
          }

          const idx = rowOffset + c;
          px[idx] = baseX + ox;
          py[idx] = baseY + oy;
        }
      }

      ctx.lineWidth = 1;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';

      // Minor lines pass
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        if (!isMajor(startRow + r)) traceRow(r, cols);
      }
      for (let c = 0; c < cols; c++) {
        if (!isMajor(startCol + c)) traceCol(c, rows, cols);
      }
      ctx.strokeStyle = buildStrokeStyle(palette.minorBase, palette.minorPeak);
      ctx.stroke();

      // Major lines pass
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        if (isMajor(startRow + r)) traceRow(r, cols);
      }
      for (let c = 0; c < cols; c++) {
        if (isMajor(startCol + c)) traceCol(c, rows, cols);
      }
      ctx.strokeStyle = buildStrokeStyle(palette.majorBase, palette.majorPeak);
      ctx.stroke();
    };

    const step = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 0.016));
      lastTime = now;

      let needsMoreFrames = false;

      if (!reducedMotion) {
        // Smooth inertial cursor follow
        const followRate = 1 - Math.exp(-dt * 12);
        mouseX += (targetMouseX - mouseX) * followRate;
        mouseY += (targetMouseY - mouseY) * followRate;

        const presenceRate = 1 - Math.exp(-dt * 8);
        mousePresence += (targetPresence - mousePresence) * presenceRate;

        if (
          Math.abs(targetMouseX - mouseX) > 0.25 ||
          Math.abs(targetMouseY - mouseY) > 0.25 ||
          Math.abs(targetPresence - mousePresence) > 0.005
        ) {
          needsMoreFrames = true;
        } else {
          mouseX = targetMouseX;
          mouseY = targetMouseY;
          if (targetPresence === 0) mousePresence = 0;
        }

        // Advance active click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          ripples[i].age += dt;
          if (ripples[i].age >= RIPPLE_DURATION) {
            ripples.splice(i, 1);
          }
        }
        if (ripples.length > 0) needsMoreFrames = true;
      }

      // Compute visible object mass wells & hover boost
      const activeMasses: ActiveMass[] = [];
      if (!reducedMotion) {
        const boostRate = 1 - Math.exp(-dt * 10);
        for (let i = 0; i < masses.length; i++) {
          const item = masses[i];
          const rect = item.el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;

          const hovered =
            hasPointer &&
            targetPresence > 0.5 &&
            targetMouseX >= rect.left &&
            targetMouseX <= rect.right &&
            targetMouseY >= rect.top &&
            targetMouseY <= rect.bottom;
          const goal = hovered ? 1 : 0;
          item.boost += (goal - item.boost) * boostRate;
          if (Math.abs(goal - item.boost) > 0.01) {
            needsMoreFrames = true;
          } else {
            item.boost = goal;
          }

          if (rect.bottom >= -260 && rect.top <= vh + 260) {
            activeMasses.push({
              left: rect.left,
              top: rect.top,
              right: rect.right,
              bottom: rect.bottom,
              boost: item.boost,
            });
          }
        }
      }

      render(activeMasses);

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const scheduleFrame = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(step);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      if (!hasPointer || mousePresence < 0.02) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        hasPointer = true;
      }
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
      targetPresence = 1;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      targetPresence = 0;
      scheduleFrame();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      ripples.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (ripples.length > 3) ripples.shift();
      scheduleFrame();
    };

    const handleScroll = () => scheduleFrame();

    const handleResize = () => {
      resize();
      collectMasses();
      scheduleFrame();
    };

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      scheduleFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const mainEl = document.getElementById('main-content');
    const domObserver = mainEl
      ? new MutationObserver(() => {
          collectMasses();
          scheduleFrame();
        })
      : null;
    if (domObserver && mainEl) {
      domObserver.observe(mainEl, { childList: true, subtree: true });
    }

    resize();
    collectMasses();
    scheduleFrame();

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      domObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
