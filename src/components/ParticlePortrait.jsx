import { useEffect, useRef, useState } from 'react';

const REVEAL_DELAY_MS = 380;
const REVEAL_DURATION_MS = 1400;
const CRYSTAL_BLEED = 130;

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function getReducedMotionPreference() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function buildCrystalShards(size, gridCount) {
  const step = size / gridCount;
  const pts = [];

  for (let row = 0; row <= gridCount; row += 1) {
    const rowPts = [];
    for (let col = 0; col <= gridCount; col += 1) {
      const isEdgeX = col === 0 || col === gridCount;
      const isEdgeY = row === 0 || row === gridCount;
      const jitterX = isEdgeX ? 0 : (Math.random() - 0.5) * step * 0.44;
      const jitterY = isEdgeY ? 0 : (Math.random() - 0.5) * step * 0.44;
      rowPts.push({
        x: col * step + jitterX,
        y: row * step + jitterY,
      });
    }
    pts.push(rowPts);
  }

  const shards = [];
  const centerX = size * 0.5;
  const centerY = size * 0.46;

  const pushTri = (a, b, c) => {
    const cx = (a.x + b.x + c.x) / 3;
    const cy = (a.y + b.y + c.y) / 3;
    const dx = cx - centerX;
    const dy = cy - centerY;
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len;
    const ny = dy / len;

    shards.push({
      ax: a.x - cx,
      ay: a.y - cy,
      bx: b.x - cx,
      by: b.y - cy,
      cx: c.x - cx,
      cy: c.y - cy,
      centerX: cx,
      centerY: cy,
      spreadX: nx * (55 + Math.random() * 115) + (Math.random() - 0.5) * 32,
      spreadY: ny * (55 + Math.random() * 115) - 24 - Math.random() * 48,
      rot: (Math.random() - 0.5) * 0.85,
      depthZ: (Math.random() - 0.3) * 0.65,
      delay: Math.random() * 0.14,
      glint: 0.12 + Math.random() * 0.22,
    });
  };

  for (let r = 0; r < gridCount; r += 1) {
    for (let c = 0; c < gridCount; c += 1) {
      const tl = pts[r][c];
      const tr = pts[r][c + 1];
      const bl = pts[r + 1][c];
      const br = pts[r + 1][c + 1];

      if ((r + c) % 2 === 0) {
        pushTri(tl, tr, br);
        pushTri(tl, br, bl);
      } else {
        pushTri(tl, tr, bl);
        pushTri(tr, br, bl);
      }
    }
  }

  return shards;
}

export default function ParticlePortrait({
  src,
  alt,
  name,
  caption,
  institution,
  scrollProgress = 0,
}) {
  const figureRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const crystalCanvasRef = useRef(null);
  const sourceCanvasRef = useRef(null);
  const shardsRef = useRef([]);
  const sizeRef = useRef(320);

  const [phase, setPhase] = useState(() =>
    getReducedMotionPreference() ? 'done' : 'animating'
  );

  // Initial Particle Reveal + Source Snapshot for Crystal Shards
  useEffect(() => {
    const reduced = getReducedMotionPreference();
    const particleCanvas = particleCanvasRef.current;

    let cancelled = false;
    let rafId = 0;
    let delayTimer = 0;

    const img = new Image();
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      try {
        const frameEl = figureRef.current?.querySelector('.particle-portrait__frame');
        const rect = frameEl?.getBoundingClientRect();
        const size = Math.max(220, Math.round(rect?.width || 320));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        sizeRef.current = size;

        // Snapshot exact cropped portrait for crystal shard rendering
        const sourceCanvas = document.createElement('canvas');
        sourceCanvas.width = size;
        sourceCanvas.height = size;
        const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });
        if (!sourceCtx) {
          setPhase('done');
          return;
        }

        const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight);
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        const drawX = (size - drawW) / 2;
        const drawY = 0;

        sourceCtx.drawImage(img, drawX, drawY, drawW, drawH);
        sourceCanvasRef.current = sourceCanvas;

        const isMobile = window.innerWidth < 768;
        shardsRef.current = buildCrystalShards(size, isMobile ? 5 : 6);

        const crystalCanvas = crystalCanvasRef.current;
        if (crystalCanvas) {
          const totalSize = size + CRYSTAL_BLEED * 2;
          crystalCanvas.width = totalSize * dpr;
          crystalCanvas.height = totalSize * dpr;
        }

        if (reduced || !particleCanvas) {
          setPhase('done');
          return;
        }

        const pCtx = particleCanvas.getContext('2d');
        if (!pCtx) {
          setPhase('done');
          return;
        }

        particleCanvas.width = size * dpr;
        particleCanvas.height = size * dpr;

        const { data } = sourceCtx.getImageData(0, 0, size, size);
        const step = isMobile ? 7 : 5;
        const particles = [];

        for (let y = 2; y < size; y += step) {
          for (let x = 2; x < size; x += step) {
            const idx = (y * size + x) * 4;
            const a = data[idx + 3];
            if (a < 120) continue;

            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            const angle =
              Math.atan2(y - size * 0.45, x - size * 0.5) + (Math.random() - 0.5) * 1.1;
            const dist = 20 + Math.random() * (isMobile ? 44 : 74);
            const sx = x + Math.cos(angle) * dist;
            const sy = y + Math.sin(angle) * dist - Math.random() * 14;

            particles.push({
              sx,
              sy,
              tx: x,
              ty: y,
              r,
              g,
              b,
              radius: step * 0.34 + luma * (step * 0.22),
              delay: Math.random() * 0.22,
            });
          }
        }

        if (particles.length === 0) {
          setPhase('done');
          return;
        }

        const startRender = () => {
          if (cancelled) return;
          const startTime = performance.now();

          const frame = (now) => {
            if (cancelled) return;
            const elapsed = now - startTime;
            const rawProgress = Math.min(elapsed / REVEAL_DURATION_MS, 1);

            pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            pCtx.clearRect(0, 0, size, size);

            for (let i = 0; i < particles.length; i += 1) {
              const p = particles[i];
              const localT = Math.min(
                Math.max((rawProgress - p.delay) / (1 - p.delay), 0),
                1
              );
              const eased = easeOutCubic(localT);
              const px = p.sx + (p.tx - p.sx) * eased;
              const py = p.sy + (p.ty - p.sy) * eased;

              const mix = eased;
              const cr = Math.round(198 * (1 - mix) + p.r * mix);
              const cg = Math.round(169 * (1 - mix) + p.g * mix);
              const cb = Math.round(120 * (1 - mix) + p.b * mix);
              const alpha = Math.min(0.25 + eased * 0.75, 1);

              pCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(2)})`;
              pCtx.beginPath();
              pCtx.arc(px, py, p.radius * (0.7 + eased * 0.3), 0, Math.PI * 2);
              pCtx.fill();
            }

            if (rawProgress >= 0.72) {
              setPhase((prev) => (prev === 'animating' ? 'crossfade' : prev));
            }

            if (rawProgress < 1) {
              rafId = window.requestAnimationFrame(frame);
            } else {
              setPhase('done');
            }
          };

          rafId = window.requestAnimationFrame(frame);
        };

        delayTimer = window.setTimeout(startRender, REVEAL_DELAY_MS);
      } catch {
        setPhase('done');
      }
    };

    img.onerror = () => {
      if (!cancelled) setPhase('done');
    };

    return () => {
      cancelled = true;
      if (delayTimer) window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src]);

  // 3D Crystal Shard Dispersion on Scroll
  useEffect(() => {
    if (getReducedMotionPreference()) return;
    const crystalCanvas = crystalCanvasRef.current;
    const sourceCanvas = sourceCanvasRef.current;
    const shards = shardsRef.current;
    const size = sizeRef.current;

    if (!crystalCanvas || !sourceCanvas || shards.length === 0) return;

    const ctx = crystalCanvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const totalSize = size + CRYSTAL_BLEED * 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, totalSize, totalSize);

    if (scrollProgress <= 0.015) return;

    for (let i = 0; i < shards.length; i += 1) {
      const s = shards[i];
      const localP = Math.min(
        Math.max((scrollProgress - s.delay) / (1 - s.delay), 0),
        1
      );
      const eased = easeOutCubic(localP);
      const opacity = Math.max(0, 1 - localP ** 1.15);
      if (opacity <= 0.01) continue;

      const x = CRYSTAL_BLEED + s.centerX + s.spreadX * eased;
      const y = CRYSTAL_BLEED + s.centerY + s.spreadY * eased;
      const scale3d = Math.max(0.45, 1 + s.depthZ * eased);

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(x, y);
      ctx.rotate(s.rot * eased);
      ctx.scale(scale3d, scale3d);

      ctx.beginPath();
      ctx.moveTo(s.ax, s.ay);
      ctx.lineTo(s.bx, s.by);
      ctx.lineTo(s.cx, s.cy);
      ctx.closePath();

      ctx.save();
      ctx.clip();
      ctx.drawImage(sourceCanvas, -s.centerX, -s.centerY);

      // Subtle prismatic facet sheen
      ctx.fillStyle = `rgba(216, 199, 165, ${(s.glint * eased).toFixed(3)})`;
      ctx.fill();
      ctx.restore();

      // Crystalline edge refraction highlight
      ctx.strokeStyle = `rgba(245, 243, 238, ${(0.45 * eased * opacity).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      ctx.restore();
    }
  }, [scrollProgress]);

  // Subtle interactive 3D pointer tilt at rest
  const handlePointerMove = (event) => {
    if (getReducedMotionPreference() || scrollProgress > 0.05) return;
    const el = figureRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-ny * 10).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(nx * 10).toFixed(2)}deg`);
    el.style.setProperty('--sheen-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = figureRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  const isCrystalActive = scrollProgress > 0.015;
  const showPhoto = (phase === 'crossfade' || phase === 'done') && !isCrystalActive;
  const cardOpacity = isCrystalActive
    ? Math.max(0, 1 - scrollProgress * 2.1)
    : 1;

  return (
    <div
      className="particle-portrait-3d"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <figure
        ref={figureRef}
        className={`particle-portrait ${phase === 'done' && !isCrystalActive ? 'is-settled' : ''}`}
      >
        <div
          className="particle-portrait__depth-plate"
          style={{ opacity: Number(cardOpacity.toFixed(3)) }}
          aria-hidden="true"
        />
        <div
          className="particle-portrait__card-bg"
          style={{ opacity: Number(cardOpacity.toFixed(3)) }}
          aria-hidden="true"
        />
        <div className="particle-portrait__frame">
          <div
            className="particle-portrait__media"
            style={{ opacity: Number(cardOpacity.toFixed(3)) }}
          >
            <img
              src={src}
              alt={alt}
              className={`particle-portrait__img ${showPhoto ? 'is-visible' : ''}`}
              width="360"
              height="360"
              loading="eager"
            />
            {phase !== 'done' && !isCrystalActive && (
              <canvas
                ref={particleCanvasRef}
                className={`particle-portrait__canvas ${phase === 'crossfade' ? 'is-fading' : ''}`}
                aria-hidden="true"
              />
            )}
            <div className="particle-portrait__sheen" aria-hidden="true" />
            <div className="particle-portrait__vignette" aria-hidden="true" />
          </div>

          <canvas
            ref={crystalCanvasRef}
            className={`particle-portrait__crystal ${isCrystalActive ? 'is-active' : ''}`}
            aria-hidden="true"
          />
        </div>

        <figcaption
          className="particle-portrait__caption"
          style={{ opacity: Number(cardOpacity.toFixed(3)) }}
        >
          <span className="particle-portrait__name">{name}</span>
          <span className="particle-portrait__meta-group">
            <span className="particle-portrait__meta">{caption}</span>
            {institution && (
              <span className="particle-portrait__institution">{institution}</span>
            )}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
