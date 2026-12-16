import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Crosshair } from 'lucide-react';
import {
  BALLISTICS_LEVELS,
  PLANETS,
  evaluateProjectileAt,
  simulateTrajectory,
  type PlanetId,
  type ProjectileState,
  type SimulationOutcome,
} from '../../engine/ballistics';
import type { AcademicLevelId, Difficulty } from '../../types';
import { getAcademicLevelMeta } from '../../data/academicLevels';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface BallisticsLabProps {
  theme: 'light' | 'dark';
  academicLevel?: AcademicLevelId;
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

export function BallisticsLab({
  theme,
  academicLevel = 'secundaria',
  completedLevels,
  onCompleteLevel,
  onBack,
}: BallisticsLabProps) {
  const { t, lang, stageText } = useLanguage();
  const isEn = lang === 'en';
  const levelMeta = getAcademicLevelMeta(academicLevel);
  const localizedStage = stageText(academicLevel);
  const isPrimaria = academicLevel === 'primaria';
  const showAirDrag = levelMeta.enableAirDrag;
  const [levelIdx, setLevelIdx] = useState(0);
  const level = BALLISTICS_LEVELS[levelIdx];

  const [planet, setPlanet] = useState<PlanetId>(level.defaultPlanet);
  const [angle, setAngle] = useState(level.defaultAngle);
  const [velocity, setVelocity] = useState(level.defaultVelocity);
  const [dragCoeff, setDragCoeff] = useState(showAirDrag ? 0.008 : 0);
  const [showVectors, setShowVectors] = useState(!isPrimaria);
  const [isFiring, setIsFiring] = useState(false);
  const [result, setResult] = useState<{
    outcome: SimulationOutcome;
    xpAwarded: number | null;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  // Refs for 60fps animation without React state thrashing
  const flightRef = useRef<{
    active: boolean;
    outcome: SimulationOutcome | null;
    startTime: number;
    currentState: ProjectileState | null;
    trail: { x: number; y: number }[];
    impactFlash: number;
  }>({
    active: false,
    outcome: null,
    startTime: 0,
    currentState: null,
    trail: [],
    impactFlash: 0,
  });

  const liveReadoutRef = useRef<{ vx: number; vy: number; hMax: number }>({
    vx: 0,
    vy: 0,
    hMax: level.cannonY,
  });

  const planetConfig = PLANETS[planet];
  const gravity = planetConfig.gravity;
  const effectiveDrag = showAirDrag ? dragCoeff : 0;

  useEffect(() => {
    setDragCoeff(showAirDrag ? 0.008 : 0);
    setShowVectors(!isPrimaria);
  }, [showAirDrag, isPrimaria]);

  const previewOutcome = useMemo(
    () => simulateTrajectory(level, angle, velocity, gravity, 0.05, 16, effectiveDrag),
    [level, angle, velocity, gravity, effectiveDrag]
  );

  const initialState = useMemo(
    () => evaluateProjectileAt(angle, velocity, gravity, level.cannonY, 0),
    [angle, velocity, gravity, level.cannonY]
  );

  const selectLevel = useCallback((idx: number) => {
    const nextLvl = BALLISTICS_LEVELS[idx];
    setLevelIdx(idx);
    setPlanet(nextLvl.defaultPlanet);
    setAngle(nextLvl.defaultAngle);
    setVelocity(nextLvl.defaultVelocity);
    setIsFiring(false);
    setResult(null);
    flightRef.current = {
      active: false,
      outcome: null,
      startTime: 0,
      currentState: null,
      trail: [],
      impactFlash: 0,
    };
  }, []);

  const handleReset = () => {
    setPlanet(level.defaultPlanet);
    setAngle(level.defaultAngle);
    setVelocity(level.defaultVelocity);
    setIsFiring(false);
    setResult(null);
    flightRef.current = {
      active: false,
      outcome: null,
      startTime: 0,
      currentState: null,
      trail: [],
      impactFlash: 0,
    };
  };

  const handleFire = () => {
    const outcome = simulateTrajectory(level, angle, velocity, gravity, 0.016, 20, effectiveDrag);
    setResult(null);
    setIsFiring(true);
    flightRef.current = {
      active: true,
      outcome,
      startTime: performance.now(),
      currentState: outcome.points[0] ?? null,
      trail: [],
      impactFlash: 0,
    };
  };

  // Keep latest callbacks in refs for animation completion
  const onCompleteRef = useRef(onCompleteLevel);
  onCompleteRef.current = onCompleteLevel;
  const levelRef = useRef(level);
  levelRef.current = level;

  // Store latest visual parameters in a ref so the canvas loop stays mounted and silky smooth
  const drawParamsRef = useRef({
    level,
    planetConfig,
    angle,
    velocity,
    gravity,
    theme,
    showVectors,
    isPrimaria,
    isEn,
    previewPoints: previewOutcome.points,
  });
  drawParamsRef.current = {
    level,
    planetConfig,
    angle,
    velocity,
    gravity,
    theme,
    showVectors,
    isPrimaria,
    isEn,
    previewPoints: previewOutcome.points,
  };

  liveReadoutRef.current = {
    vx: initialState.vx,
    vy: initialState.vy,
    hMax: previewOutcome.maxHeight,
  };

  // World-to-canvas coordinate converter
  const getTransform = (w: number, h: number, worldW: number, worldH: number) => {
    const padLeft = 42;
    const padRight = 24;
    const padTop = 24;
    const padBottom = 38;
    const usableW = Math.max(100, w - padLeft - padRight);
    const usableH = Math.max(100, h - padTop - padBottom);
    const scale = Math.min(usableW / worldW, usableH / worldH);
    const originX = padLeft;
    const originY = h - padBottom;
    return {
      scale,
      originX,
      originY,
      toPxX: (mx: number) => originX + mx * scale,
      toPxY: (my: number) => originY - my * scale,
      toWorldX: (px: number) => (px - originX) / scale,
      toWorldY: (py: number) => (originY - py) / scale,
    };
  };

  // Direct pointer/touch aiming on the canvas
  const updateAimFromPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || flightRef.current.active) return;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const tf = getTransform(rect.width, rect.height, level.worldWidth, level.worldHeight);
    const wx = tf.toWorldX(px);
    const wy = tf.toWorldY(py);
    const dx = Math.max(0.5, wx);
    const dy = Math.max(0.2, wy - level.cannonY);
    const nextAngle = Math.round(Math.min(85, Math.max(10, (Math.atan2(dy, dx) * 180) / Math.PI)));
    const dist = Math.hypot(dx, dy);
    const mappedVel = Math.round(
      Math.min(level.maxVelocity, Math.max(level.minVelocity, dist * 0.72))
    );
    setAngle(nextAngle);
    setVelocity(mappedVel);
    setResult(null);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 380;

    const resize = () => {
      width = Math.max(280, container.clientWidth);
      height = Math.max(260, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;

    const drawArrow = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      color: string,
      label?: string
    ) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 4) return;
      const angleRad = Math.atan2(dy, dx);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const head = 7;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angleRad - Math.PI / 6), y2 - head * Math.sin(angleRad - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(angleRad + Math.PI / 6), y2 - head * Math.sin(angleRad + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      if (label) {
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.fillText(label, x2 + 6, y2 + 4);
      }
      ctx.restore();
    };

    const render = (now: number) => {
      const {
        level: lvl,
        planetConfig: pCfg,
        angle: ang,
        velocity: vel,
        theme: curTheme,
        showVectors: vectorsOn,
        isPrimaria: simpleMode,
        isEn: drawEn,
        previewPoints,
      } = drawParamsRef.current;

      const isDark = curTheme === 'dark';
      const tf = getTransform(width, height, lvl.worldWidth, lvl.worldHeight);

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, isDark ? pCfg.skyTopDark : pCfg.skyTopLight);
      skyGrad.addColorStop(1, isDark ? pCfg.skyBottomDark : pCfg.skyBottomLight);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle stars on Moon or Dark mode
      if (isDark || pCfg.id === 'moon') {
        ctx.fillStyle = isDark ? 'rgba(248,250,252,0.22)' : 'rgba(71,85,105,0.16)';
        for (let i = 0; i < 24; i++) {
          const sx = ((i * 137.5) % 100) * (width / 100);
          const sy = ((i * 53.7) % 62) * (height / 100);
          ctx.beginPath();
          ctx.arc(sx, sy, (i % 2) + 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Coordinate grid lines (every 10 meters)
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
      ctx.fillStyle = isDark ? 'rgba(148,163,184,0.7)' : 'rgba(71,85,105,0.75)';
      ctx.lineWidth = 1;
      ctx.font = '500 10px "IBM Plex Mono", monospace';

      for (let mx = 0; mx <= lvl.worldWidth; mx += 10) {
        const px = tf.toPxX(mx);
        ctx.beginPath();
        ctx.moveTo(px, 12);
        ctx.lineTo(px, tf.originY);
        ctx.stroke();
      }

      for (let my = 10; my <= lvl.worldHeight; my += 10) {
        const py = tf.toPxY(my);
        ctx.beginPath();
        ctx.moveTo(tf.originX, py);
        ctx.lineTo(width - 12, py);
        ctx.stroke();
        ctx.fillText(`${my}m`, 8, py + 3);
      }
      ctx.restore();

      // Ground terrain
      ctx.fillStyle = isDark ? pCfg.groundDark : pCfg.groundLight;
      ctx.fillRect(0, tf.originY, width, height - tf.originY);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.22)';
      ctx.fillRect(0, tf.originY, width, 4);

      // High-contrast distance scale along ground
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      for (let mx = 0; mx <= lvl.worldWidth; mx += 20) {
        const px = tf.toPxX(mx);
        ctx.fillRect(px - 0.5, tf.originY, 1, 6);
        ctx.fillText(`${mx}m`, px, tf.originY + 20);
      }
      ctx.restore();

      // Obstacles
      for (const obs of lvl.obstacles) {
        const ox = tf.toPxX(obs.x);
        const oy = tf.toPxY(obs.y + obs.height);
        const ow = obs.width * tf.scale;
        const oh = obs.height * tf.scale;

        ctx.save();
        ctx.fillStyle = isDark ? '#334155' : '#475569';
        ctx.strokeStyle = isDark ? '#64748B' : '#1E293B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(ox, oy, ow, oh, 6);
        ctx.fill();
        ctx.stroke();

        // Diagonal hazard stripes inside block
        ctx.clip();
        ctx.strokeStyle = isDark ? 'rgba(248,250,252,0.08)' : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 5;
        for (let s = -oh; s < ow + oh; s += 14) {
          ctx.beginPath();
          ctx.moveTo(ox + s, oy);
          ctx.lineTo(ox + s - 18, oy + oh);
          ctx.stroke();
        }
        ctx.restore();

        const obsLabel = drawEn ? (obs.labelEn ?? obs.label) : obs.label;
        if (obsLabel) {
          ctx.save();
          ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          const labelY = obs.y > 0 ? oy + oh + 14 : Math.max(16, oy - 6);
          ctx.fillText(obsLabel, ox + ow / 2, labelY);
          ctx.restore();
        }
      }

      // Target platform & bullseye
      const tx = tf.toPxX(lvl.target.x);
      const ty = tf.toPxY(lvl.target.y);
      const tr = Math.max(12, lvl.target.radius * tf.scale);

      if (lvl.target.y > 4) {
        ctx.fillStyle = isDark ? '#1E293B' : '#CBD5E1';
        ctx.fillRect(tx - tr * 0.45, ty + tr * 0.7, tr * 0.9, tf.originY - (ty + tr * 0.7));
      }

      const pulse = 1 + Math.sin(now / 320) * 0.06;
      ctx.save();
      ctx.beginPath();
      ctx.arc(tx, ty, tr * pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty, tr * 0.66 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty, tr * 0.34 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      ctx.restore();

      // Predicted dotted parabola (Primaria gets full guide; Reto gets partial guide)
      const previewRatio = simpleMode ? 0.98 : lvl.number === 3 ? 0.58 : 0.85;
      const previewEnd = Math.max(6, Math.floor(previewPoints.length * previewRatio));
      ctx.save();
      ctx.setLineDash([5, 6]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.55)' : 'rgba(2,132,199,0.55)';
      ctx.beginPath();
      for (let i = 0; i < previewEnd; i++) {
        const pt = previewPoints[i];
        const px = tf.toPxX(pt.x);
        const py = tf.toPxY(pt.y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Cannon base & barrel
      const cx = tf.toPxX(0);
      const cy = tf.toPxY(lvl.cannonY);
      const angRad = (ang * Math.PI) / 180;

      // Angle arc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 34, -angRad, 0);
      ctx.strokeStyle = isDark ? 'rgba(251,191,36,0.7)' : 'rgba(217,119,6,0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#FCD34D' : '#B45309';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(`${ang}°`, cx + 38, cy - 8);
      ctx.restore();

      // Cannon barrel
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-angRad);
      ctx.fillStyle = isDark ? '#E2E8F0' : '#1E293B';
      ctx.beginPath();
      ctx.roundRect(-4, -7, 34, 14, 5);
      ctx.fill();
      ctx.fillStyle = pCfg.accent;
      ctx.fillRect(18, -7, 6, 14);
      ctx.restore();

      // Cannon wheel
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 11, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#475569' : '#334155';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
      ctx.restore();

      // Static initial velocity vectors when idle
      const flight = flightRef.current;
      if (!flight.active && vectorsOn) {
        const vx0 = vel * Math.cos(angRad);
        const vy0 = vel * Math.sin(angRad);
        const vScale = 2.1;
        drawArrow(cx, cy, cx + vx0 * vScale, cy, '#0284C7', `vₓ ${vx0.toFixed(1)}`);
        drawArrow(cx, cy, cx, cy - vy0 * vScale, '#F59E0B', `vᵧ ${vy0.toFixed(1)}`);
      }

      // Active projectile animation
      if (flight.active && flight.outcome) {
        const elapsedSec = ((now - flight.startTime) / 1000) * 1.9; // crisp 1.9x playback speed
        const pts = flight.outcome.points;
        const idx = Math.min(pts.length - 1, Math.floor(elapsedSec / 0.016));
        const st = pts[idx];
        flight.currentState = st;

        // Draw flight trail up to idx
        ctx.save();
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= idx; i++) {
          const px = tf.toPxX(pts[i].x);
          const py = tf.toPxY(pts[i].y);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        const bx = tf.toPxX(st.x);
        const by = tf.toPxY(st.y);

        // Live vx and vy vectors on projectile
        if (vectorsOn) {
          const vScale = 2.0;
          drawArrow(bx, by, bx + st.vx * vScale, by, '#0284C7', `vₓ`);
          drawArrow(bx, by, bx, by - st.vy * vScale, '#F59E0B', `vᵧ`);
        }

        // Projectile orb
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#0F172A';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#FBBF24';
        ctx.stroke();
        ctx.restore();

        if (idx >= pts.length - 1) {
          flight.active = false;
          flight.impactFlash = 1;
          const finishedOutcome = flight.outcome;
          setIsFiring(false);
          if (finishedOutcome.hitTarget) {
            const xp = onCompleteRef.current(levelRef.current.id, levelRef.current.difficulty);
            setResult({ outcome: finishedOutcome, xpAwarded: xp });
          } else {
            setResult({ outcome: finishedOutcome, xpAwarded: null });
          }
        }
      } else if (flight.outcome) {
        // Persist completed trajectory on canvas
        const pts = flight.outcome.points;
        ctx.save();
        ctx.strokeStyle = flight.outcome.hitTarget ? '#10B981' : '#EF4444';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const px = tf.toPxX(pts[i].x);
          const py = tf.toPxY(pts[i].y);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Impact marker
        const impX = tf.toPxX(flight.outcome.impactPoint.x);
        const impY = tf.toPxY(flight.outcome.impactPoint.y);
        ctx.beginPath();
        ctx.arc(impX, impY, 8, 0, Math.PI * 2);
        ctx.fillStyle = flight.outcome.hitTarget ? '#10B981' : '#EF4444';
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const feedbackContent = useMemo(() => {
    if (!result) return null;
    if (result.outcome.hitTarget) {
      return {
        tone: 'success' as const,
        title: isEn ? 'Direct hit on target!' : '¡Impacto directo en la diana!',
        explanation: isEn ? level.successExplanationEn : level.successExplanation,
      };
    }
    if (result.outcome.hitObstacle) {
      return {
        tone: 'error' as const,
        title: isEn ? 'Collision with obstacle' : 'Colisión con el obstáculo',
        explanation: isEn ? level.failObstacleExplanationEn : level.failObstacleExplanation,
      };
    }
    return {
      tone: 'error' as const,
      title: isEn
        ? `Impact at ${result.outcome.impactPoint.x.toFixed(1)} m (target at ${level.target.x} m)`
        : `Impacto a ${result.outcome.impactPoint.x.toFixed(1)} m (diana en ${level.target.x} m)`,
      explanation: isEn ? level.failMissExplanationEn : level.failMissExplanation,
    };
  }, [result, level, isEn]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t('common.back')}
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('arcade.sim.ballistics.title')}
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300">
              {t('common.level')} {localizedStage.shortLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {level.number} / 3 · {isEn ? level.titleEn : level.title}
          </p>
        </div>

        <LevelSelector
          levels={BALLISTICS_LEVELS}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      {/* Two-zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top Stage (65%) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div
              ref={containerRef}
              className="relative w-full h-[300px] sm:h-[400px] select-none touch-none"
            >
              <canvas
                ref={canvasRef}
                data-testid="ballistics-canvas"
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateAimFromPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (draggingRef.current) {
                    updateAimFromPointer(e.clientX, e.clientY);
                  }
                }}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerCancel={() => {
                  draggingRef.current = false;
                }}
                className="block w-full h-full cursor-crosshair"
              />
              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 text-xs font-mono font-semibold text-slate-800 dark:text-slate-100 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-200/80 dark:border-slate-700/80">
                <Crosshair className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>
                  {isEn ? planetConfig.nameEn : planetConfig.name} · g = {gravity} m/s²
                </span>
              </div>
            </div>

            {/* Live Kinematic Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {isPrimaria
                    ? (isEn ? 'Forward push' : 'Empuje hacia delante')
                    : (isEn ? 'Horizontal velocity (vₓ)' : 'Velocidad horizontal (vₓ)')}
                </p>
                <p className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-400 text-sm">
                  {initialState.vx.toFixed(1)} m/s
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {isPrimaria
                    ? (isEn ? 'Upward push' : 'Empuje hacia arriba')
                    : (isEn ? 'Vertical velocity (vᵧ)' : 'Velocidad vertical (vᵧ)')}
                </p>
                <p className="font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400 text-sm">
                  {initialState.vy.toFixed(1)} m/s
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {showAirDrag
                    ? (isEn ? 'Est. flight time' : 'Tiempo de vuelo est.')
                    : (isEn ? 'Est. max height' : 'Altura máx. estimada')}
                </p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {showAirDrag
                    ? `${previewOutcome.flightTime.toFixed(2)} s (c_d ${effectiveDrag.toFixed(3)})`
                    : `${previewOutcome.maxHeight.toFixed(1)} m`}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {isEn ? 'Distance to target' : 'Distancia a la diana'}
                </p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {level.target.x} m (h = {level.target.y} m)
                </p>
              </div>
            </div>
          </div>

          {feedbackContent && (
            <FeedbackBanner
              tone={feedbackContent.tone}
              title={feedbackContent.title}
              explanation={feedbackContent.explanation}
              xpAwarded={result?.xpAwarded}
              nextLabel={
                result?.outcome.hitTarget && levelIdx < BALLISTICS_LEVELS.length - 1
                  ? t('sim.nextLevel')
                  : undefined
              }
              onNext={
                result?.outcome.hitTarget && levelIdx < BALLISTICS_LEVELS.length - 1
                  ? () => selectLevel(levelIdx + 1)
                  : undefined
              }
            />
          )}
        </div>

        {/* Right/Bottom Controls Deck (35%) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'Mission' : 'Misión'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? level.briefEn : level.brief}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? 'Tip: drag directly on the canvas to aim or adjust the sliders below.'
                : 'Consejo: puedes arrastrar directamente sobre el lienzo o ajustar los controles.'}
            </p>
          </div>

          {/* Planet gravity selector */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              <span>{t('sim.gravity')}</span>
              {!level.allowPlanetSwitch && (
                <span className="text-slate-500 dark:text-slate-400 font-normal">
                  {isEn ? 'Locked in this level' : 'Fija en este nivel'}
                </span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['earth', 'mars', 'moon'] as PlanetId[]).map((pid) => {
                const cfg = PLANETS[pid];
                const active = planet === pid;
                const disabled = !level.allowPlanetSwitch && pid !== level.defaultPlanet;
                return (
                  <button
                    key={pid}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setPlanet(pid);
                      setResult(null);
                    }}
                    className={`px-2.5 py-2 rounded-xl border text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      active
                        ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100'
                        : disabled
                        ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{isEn ? cfg.nameEn : cfg.name}</div>
                    <div className="text-[11px] font-mono tabular-nums opacity-80">
                      {cfg.gravity} m/s²
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Angle Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="ballistics-angle" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('sim.angle')} (θ)
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-sky-700 dark:text-sky-400">
                {angle}°
              </span>
            </div>
            <input
              id="ballistics-angle"
              type="range"
              min={10}
              max={85}
              step={1}
              value={angle}
              disabled={isFiring}
              onChange={(e) => {
                setAngle(Number(e.target.value));
                setResult(null);
              }}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>10°</span>
              <span>45°</span>
              <span>85°</span>
            </div>
          </div>

          {/* Velocity Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="ballistics-velocity" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('sim.velocity')} (v₀)
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-amber-700 dark:text-amber-400">
                {velocity} m/s
              </span>
            </div>
            <input
              id="ballistics-velocity"
              type="range"
              min={level.minVelocity}
              max={level.maxVelocity}
              step={0.5}
              value={velocity}
              disabled={isFiring}
              onChange={(e) => {
                setVelocity(Number(e.target.value));
                setResult(null);
              }}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>{level.minVelocity} m/s</span>
              <span>{level.maxVelocity} m/s</span>
            </div>
          </div>

          {/* University Air Drag Control */}
          {showAirDrag && (
            <div data-testid="ballistics-drag-control">
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="ballistics-drag" className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                  {t('sim.airDrag')} (c_d)
                </label>
                <span className="font-mono tabular-nums text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  {dragCoeff.toFixed(3)} m⁻¹
                </span>
              </div>
              <input
                id="ballistics-drag"
                type="range"
                min={0}
                max={0.024}
                step={0.002}
                value={dragCoeff}
                disabled={isFiring}
                onChange={(e) => {
                  setDragCoeff(Number(e.target.value));
                  setResult(null);
                }}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>{isEn ? 'Vacuum (0)' : 'Vacío (0)'}</span>
                <span>{isEn ? 'Dense air (0.024)' : 'Aire denso (0.024)'}</span>
              </div>
            </div>
          )}

          {/* Vectors toggle */}
          {!isPrimaria && (
            <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {isEn ? 'Show vₓ and vᵧ vectors' : 'Mostrar vectores vₓ y vᵧ'}
              </span>
              <input
                type="checkbox"
                checked={showVectors}
                onChange={(e) => setShowVectors(e.target.checked)}
                className="w-4 h-4 accent-sky-600 rounded"
              />
            </label>
          )}

          {/* Primary Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleFire}
              disabled={isFiring}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-sm transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{isFiring ? '...' : t('sim.launch')}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={t('sim.reset')}
              className="px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {levelMeta.showFormulas && (
            <FormulaToggle
              formula={
                showAirDrag
                  ? `${isEn ? level.formulaHintEn : level.formulaHint}  |  ${isEn ? 'Quadratic drag' : 'Arrastre cuadrático'}: a_d = −c_d · |v| · v`
                  : (isEn ? level.formulaHintEn : level.formulaHint)
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
