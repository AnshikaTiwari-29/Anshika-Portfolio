import { useEffect, useRef } from 'react';

const CELL_SIZE = 64;
const SAMPLE_STEP = 16;
const INFLUENCE_RADIUS = 230;
const INV_RADIUS_SQ = 1 / (INFLUENCE_RADIUS * INFLUENCE_RADIUS);

function getPalette(theme) {
  if (theme === 'dark') {
    return {
      baseLine: 'rgba(245, 243, 238, 0.04)',
      raisedLine: [216, 199, 165],
      raisedAlpha: 0.32,
      shadowColor: [0, 0, 0],
      shadowAlpha: 0.38,
      nodeAlpha: 0.46,
    };
  }
  return {
    baseLine: 'rgba(30, 29, 26, 0.042)',
    raisedLine: [156, 127, 78],
    raisedAlpha: 0.28,
    shadowColor: [23, 23, 21],
    shadowAlpha: 0.1,
    nodeAlpha: 0.4,
  };
}

export default function GridBackground({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let needsDraw = true;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      targetStrength: 0,
      strength: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      needsDraw = true;
    };

    const projectPoint = (px, py) => {
      if (pointer.strength <= 0.002) {
        return { x: px, y: py, lift: 0 };
      }
      const dx = px - pointer.x;
      const dy = py - pointer.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > INFLUENCE_RADIUS * INFLUENCE_RADIUS) {
        return { x: px, y: py, lift: 0 };
      }
      const lift = pointer.strength * Math.exp(-distSq * INV_RADIUS_SQ * 2.2);
      // 3D perspective bulge toward viewer + subtle upward elevation
      const scaleOut = lift * 0.17;
      return {
        x: px + dx * scaleOut,
        y: py + dy * scaleOut - lift * 9,
        lift,
      };
    };

    const draw = () => {
      const palette = getPalette(themeRef.current);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const scrollOffsetY = -(window.scrollY % CELL_SIZE);
      const startX = ((width % CELL_SIZE) / 2) - CELL_SIZE;
      const startY = scrollOffsetY - CELL_SIZE;

      // 1. Flat architectural base grid
      ctx.beginPath();
      ctx.strokeStyle = palette.baseLine;
      ctx.lineWidth = 1;

      for (let x = startX; x <= width + CELL_SIZE; x += CELL_SIZE) {
        const sx = Math.round(x) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
      }
      for (let y = startY; y <= height + CELL_SIZE; y += CELL_SIZE) {
        const sy = Math.round(y) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
      }
      ctx.stroke();

      // 2. Interactive 3D relief lines & depth shadow near cursor
      if (pointer.strength > 0.005) {
        const minX = pointer.x - INFLUENCE_RADIUS;
        const maxX = pointer.x + INFLUENCE_RADIUS;
        const minY = pointer.y - INFLUENCE_RADIUS;
        const maxY = pointer.y + INFLUENCE_RADIUS;

        const drawWarpedSegments = (isShadow) => {
          const [r, g, b] = isShadow ? palette.shadowColor : palette.raisedLine;
          const maxAlpha = isShadow ? palette.shadowAlpha : palette.raisedAlpha;
          const offsetX = isShadow ? 4 : 0;
          const offsetY = isShadow ? 8 : 0;

          ctx.lineWidth = isShadow ? 1.5 : 1.15;

          // Vertical warped lines inside influence zone
          for (let x = startX; x <= width + CELL_SIZE; x += CELL_SIZE) {
            if (x < minX || x > maxX) continue;
            const yBegin = Math.max(0, Math.floor(minY / SAMPLE_STEP) * SAMPLE_STEP);
            const yEnd = Math.min(height, Math.ceil(maxY / SAMPLE_STEP) * SAMPLE_STEP);

            let prev = projectPoint(x, yBegin);
            for (let y = yBegin + SAMPLE_STEP; y <= yEnd; y += SAMPLE_STEP) {
              const curr = projectPoint(x, y);
              const segLift = Math.max(prev.lift, curr.lift);
              if (segLift > 0.02) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(segLift * maxAlpha).toFixed(3)})`;
                ctx.moveTo(prev.x + offsetX * prev.lift, prev.y + offsetY * prev.lift);
                ctx.lineTo(curr.x + offsetX * curr.lift, curr.y + offsetY * curr.lift);
                ctx.stroke();
              }
              prev = curr;
            }
          }

          // Horizontal warped lines inside influence zone
          for (let y = startY; y <= height + CELL_SIZE; y += CELL_SIZE) {
            if (y < minY || y > maxY) continue;
            const xBegin = Math.max(0, Math.floor(minX / SAMPLE_STEP) * SAMPLE_STEP);
            const xEnd = Math.min(width, Math.ceil(maxX / SAMPLE_STEP) * SAMPLE_STEP);

            let prev = projectPoint(xBegin, y);
            for (let x = xBegin + SAMPLE_STEP; x <= xEnd; x += SAMPLE_STEP) {
              const curr = projectPoint(x, y);
              const segLift = Math.max(prev.lift, curr.lift);
              if (segLift > 0.02) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(segLift * maxAlpha).toFixed(3)})`;
                ctx.moveTo(prev.x + offsetX * prev.lift, prev.y + offsetY * prev.lift);
                ctx.lineTo(curr.x + offsetX * curr.lift, curr.y + offsetY * curr.lift);
                ctx.stroke();
              }
              prev = curr;
            }
          }
        };

        drawWarpedSegments(true);
        drawWarpedSegments(false);

        // Raised intersection nodes for crisp tactile depth
        const [nr, ng, nb] = palette.raisedLine;
        for (let x = startX; x <= width + CELL_SIZE; x += CELL_SIZE) {
          if (x < minX || x > maxX) continue;
          for (let y = startY; y <= height + CELL_SIZE; y += CELL_SIZE) {
            if (y < minY || y > maxY) continue;
            const pt = projectPoint(x, y);
            if (pt.lift > 0.08) {
              ctx.beginPath();
              ctx.fillStyle = `rgba(${nr}, ${ng}, ${nb}, ${(pt.lift * palette.nodeAlpha).toFixed(3)})`;
              ctx.arc(pt.x, pt.y, 1.4 + pt.lift * 1.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    };

    const tick = () => {
      rafId = 0;

      if (!reducedMotion) {
        const dx = pointer.targetX - pointer.x;
        const dy = pointer.targetY - pointer.y;
        const ds = pointer.targetStrength - pointer.strength;

        pointer.x += dx * 0.16;
        pointer.y += dy * 0.16;
        pointer.strength += ds * 0.12;

        const stillMoving =
          Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25 || Math.abs(ds) > 0.004;

        if (needsDraw || stillMoving) {
          draw();
          needsDraw = false;
        }

        if (stillMoving) {
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (needsDraw) {
        draw();
        needsDraw = false;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (pointer.targetStrength === 0) {
        pointer.x = x;
        pointer.y = y;
      }
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.targetStrength = 1;
      needsDraw = true;
      scheduleTick();
    };

    const onPointerLeave = () => {
      pointer.targetStrength = 0;
      needsDraw = true;
      scheduleTick();
    };

    const onScroll = () => {
      needsDraw = true;
      scheduleTick();
    };

    const onResize = () => {
      resize();
      scheduleTick();
    };

    resize();
    scheduleTick();

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const themeObserver = new MutationObserver(() => {
      needsDraw = true;
      scheduleTick();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div className="grid-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="grid-backdrop__canvas" />
    </div>
  );
}
