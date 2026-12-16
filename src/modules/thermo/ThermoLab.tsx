import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Flame, RotateCcw, Snowflake } from 'lucide-react';
import {
  THERMO_MISSIONS,
  checkThermoMission,
  evaluateIdealGas,
} from '../../engine/thermo';
import { getAcademicLevelMeta } from '../../data/academicLevels';
import type { AcademicLevelId, Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface ThermoLabProps {
  theme: 'light' | 'dark';
  academicLevel?: AcademicLevelId;
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

interface GasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

function getTempColor(tempK: number): string {
  if (tempK < 250) return '#38BDF8';
  if (tempK < 380) return '#10B981';
  if (tempK < 520) return '#F59E0B';
  return '#EF4444';
}

export function ThermoLab({
  theme,
  academicLevel = 'secundaria',
  completedLevels,
  onCompleteLevel,
  onBack,
}: ThermoLabProps) {
  const { t, lang, stageText } = useLanguage();
  const isEn = lang === 'en';
  const levelMeta = getAcademicLevelMeta(academicLevel);
  const localizedStage = stageText(academicLevel);
  const [missionIdx, setMissionIdx] = useState(0);
  const mission = THERMO_MISSIONS[missionIdx];

  const [moles, setMoles] = useState(mission.initialN);
  const [tempK, setTempK] = useState(mission.initialT);
  const [volumeL, setVolumeL] = useState(mission.initialV);
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'error';
    title: string;
    explanation: string;
    xpAwarded?: number | null;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const gasState = useMemo(
    () => evaluateIdealGas(moles, tempK, volumeL),
    [moles, tempK, volumeL]
  );

  const missionCheck = useMemo(
    () => checkThermoMission(mission, gasState),
    [mission, gasState]
  );

  const simRef = useRef({
    n: moles,
    tempK,
    volumeL,
    pressureAtm: gasState.pressureAtm,
    rmsSpeed: gasState.rmsSpeedNormalized,
    theme,
    targetP: mission.targetPressureAtm,
  });
  simRef.current = {
    n: moles,
    tempK,
    volumeL,
    pressureAtm: gasState.pressureAtm,
    rmsSpeed: gasState.rmsSpeedNormalized,
    theme,
    targetP: mission.targetPressureAtm,
  };

  const particlesRef = useRef<GasParticle[]>([]);

  const selectMission = (idx: number) => {
    const next = THERMO_MISSIONS[idx];
    setMissionIdx(idx);
    setMoles(next.initialN);
    setTempK(next.initialT);
    setVolumeL(next.initialV);
    setFeedback(null);
  };

  const handleReset = () => {
    setMoles(mission.initialN);
    setTempK(mission.initialT);
    setVolumeL(mission.initialV);
    setFeedback(null);
  };

  const handleVerify = () => {
    if (missionCheck.solved) {
      const xp = onCompleteLevel(mission.id, mission.difficulty);
      setFeedback({
        tone: 'success',
        title: isEn
          ? `Thermal equilibrium achieved (${gasState.pressureAtm.toFixed(2)} atm)!`
          : `¡Equilibrio térmico logrado (${gasState.pressureAtm.toFixed(2)} atm)!`,
        explanation: isEn ? mission.successExplanationEn : mission.successExplanation,
        xpAwarded: xp,
      });
    } else if (missionCheck.tempViolation) {
      setFeedback({
        tone: 'error',
        title: isEn ? 'Thermal limit exceeded (T ≥ 450 K)' : 'Límite térmico superado (T ≥ 450 K)',
        explanation: isEn
          ? 'Pressure is close, but temperature exceeds the safe 450 K limit. Try reducing volume or adding more moles n.'
          : 'Has alcanzado una presión cercana, pero la temperatura supera el límite seguro de 450 K. Prueba reduciendo el volumen o añadiendo más moles n.',
      });
    } else {
      const dir =
        gasState.pressureAtm < mission.targetPressureAtm
          ? (isEn ? 'too low' : 'muy baja')
          : (isEn ? 'too high' : 'demasiado alta');
      setFeedback({
        tone: 'error',
        title: isEn
          ? `Pressure ${dir} (${gasState.pressureAtm.toFixed(2)} atm vs ${mission.targetPressureAtm.toFixed(2)} atm)`
          : `Presión ${dir} (${gasState.pressureAtm.toFixed(2)} atm frente a ${mission.targetPressureAtm.toFixed(2)} atm)`,
        explanation:
          gasState.pressureAtm < mission.targetPressureAtm
            ? (isEn
                ? 'To raise pressure, reduce volume V, heat the gas (T), or inject more moles (n).'
                : 'Para subir la presión necesitas reducir el volumen V, calentar el gas (T) o inyectar más moles (n).')
            : (isEn
                ? 'To lower pressure, expand the piston (larger V), cool the gas, or reduce moles.'
                : 'Para bajar la presión expande el pistón (mayor V), enfría el gas o reduce los moles.'),
      });
    }
  };

  // 60 FPS Piston & Kinetic Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 600;
    let height = container.clientHeight || 360;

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
    let lastNow = performance.now();

    const ensureParticles = (
      targetCount: number,
      left: number,
      right: number,
      top: number,
      bottom: number
    ) => {
      const arr = particlesRef.current;
      while (arr.length < targetCount) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 75 + Math.random() * 55;
        arr.push({
          x: left + 14 + Math.random() * Math.max(20, right - left - 28),
          y: top + 14 + Math.random() * Math.max(20, bottom - top - 28),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 5.5,
        });
      }
      if (arr.length > targetCount) {
        arr.length = targetCount;
      }
    };

    const render = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;

      const { n, tempK: T, volumeL: V, pressureAtm: P, rmsSpeed, theme: curTheme, targetP } =
        simRef.current;
      const isDark = curTheme === 'dark';

      // Clear background
      ctx.fillStyle = isDark ? '#0B1222' : '#F8FAFC';
      ctx.fillRect(0, 0, width, height);

      // Cylinder geometry
      const cylLeft = Math.max(36, width * 0.12);
      const cylRight = Math.min(width - 130, width * 0.72);
      const cylWidth = Math.max(150, cylRight - cylLeft);
      const cylBottom = height - 42;
      const cylTopLimit = 46;
      const maxInternalH = cylBottom - cylTopLimit;

      // Volume V in [4, 30] maps to chamber height
      const volFrac = (V - 4) / (30 - 4);
      const chamberH = Math.max(46, Math.min(maxInternalH - 18, 46 + volFrac * (maxInternalH - 64)));
      const pistonBottomY = cylBottom - chamberH;

      // Thermal base glow (heat / cold)
      const glowGrad = ctx.createLinearGradient(0, cylBottom - 36, 0, cylBottom + 16);
      if (T >= 380) {
        glowGrad.addColorStop(0, 'rgba(239,68,68,0)');
        glowGrad.addColorStop(1, 'rgba(239,68,68,0.28)');
      } else if (T <= 240) {
        glowGrad.addColorStop(0, 'rgba(56,189,248,0)');
        glowGrad.addColorStop(1, 'rgba(56,189,248,0.26)');
      } else {
        glowGrad.addColorStop(0, 'rgba(16,185,129,0)');
        glowGrad.addColorStop(1, 'rgba(16,185,129,0.12)');
      }
      ctx.fillStyle = glowGrad;
      ctx.fillRect(cylLeft, cylBottom - 36, cylWidth, 52);

      // Cylinder interior fill
      ctx.fillStyle = isDark ? '#0F172A' : '#FFFFFF';
      ctx.fillRect(cylLeft, cylTopLimit, cylWidth, maxInternalH);

      // Volume graduation ticks along left wall
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#CBD5E1';
      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      for (const markV of [6, 12, 18, 24, 30]) {
        const mf = (markV - 4) / (30 - 4);
        const my = cylBottom - (46 + mf * (maxInternalH - 64));
        ctx.beginPath();
        ctx.moveTo(cylLeft - 6, my);
        ctx.lineTo(cylLeft, my);
        ctx.stroke();
        ctx.fillText(`${markV}L`, 8, my + 3);
      }
      ctx.restore();

      // Update & draw colliding gas particles
      const targetCount = Math.max(10, Math.min(72, Math.round(n * 18)));
      ensureParticles(targetCount, cylLeft, cylLeft + cylWidth, pistonBottomY, cylBottom);
      const pColor = getTempColor(T);

      for (const p of particlesRef.current) {
        p.x += p.vx * rmsSpeed * dt;
        p.y += p.vy * rmsSpeed * dt;

        if (p.x - p.r < cylLeft + 3) {
          p.x = cylLeft + 3 + p.r;
          p.vx = Math.abs(p.vx);
        } else if (p.x + p.r > cylLeft + cylWidth - 3) {
          p.x = cylLeft + cylWidth - 3 - p.r;
          p.vx = -Math.abs(p.vx);
        }

        if (p.y - p.r < pistonBottomY + 2) {
          p.y = pistonBottomY + 2 + p.r;
          p.vy = Math.abs(p.vy);
        } else if (p.y + p.r > cylBottom - 3) {
          p.y = cylBottom - 3 - p.r;
          p.vy = -Math.abs(p.vy);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = pColor;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x - 1.5, p.y - 1.5, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fill();
      }

      // Moving Piston Head + Rod
      const pistonH = 22;
      const rodX = cylLeft + cylWidth / 2;
      ctx.fillStyle = isDark ? '#475569' : '#94A3B8';
      ctx.fillRect(rodX - 7, 10, 14, Math.max(8, pistonBottomY - pistonH - 10));

      const pistonGrad = ctx.createLinearGradient(cylLeft, 0, cylLeft + cylWidth, 0);
      pistonGrad.addColorStop(0, isDark ? '#334155' : '#64748B');
      pistonGrad.addColorStop(0.5, isDark ? '#64748B' : '#CBD5E1');
      pistonGrad.addColorStop(1, isDark ? '#334155' : '#64748B');
      ctx.fillStyle = pistonGrad;
      ctx.fillRect(cylLeft + 2, pistonBottomY - pistonH, cylWidth - 4, pistonH);
      ctx.strokeStyle = isDark ? '#94A3B8' : '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(cylLeft + 2, pistonBottomY - pistonH, cylWidth - 4, pistonH);

      // Outer Cylinder Walls
      ctx.strokeStyle = isDark ? '#CBD5E1' : '#1E293B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cylLeft, cylTopLimit);
      ctx.lineTo(cylLeft, cylBottom);
      ctx.lineTo(cylLeft + cylWidth, cylBottom);
      ctx.lineTo(cylLeft + cylWidth, cylTopLimit);
      ctx.stroke();

      // Analog Pressure Gauge on the right
      const gaugeCx = Math.min(width - 58, cylLeft + cylWidth + 68);
      const gaugeCy = height * 0.44;
      const gaugeR = 42;

      // Pipe connecting cylinder to gauge
      ctx.strokeStyle = isDark ? '#64748B' : '#475569';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cylLeft + cylWidth, gaugeCy + 28);
      ctx.lineTo(gaugeCx, gaugeCy + 28);
      ctx.lineTo(gaugeCx, gaugeCy + gaugeR);
      ctx.stroke();

      // Gauge dial
      ctx.beginPath();
      ctx.arc(gaugeCx, gaugeCy, gaugeR, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#1E293B' : '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isDark ? '#475569' : '#334155';
      ctx.stroke();

      // Target zone arc on gauge (max 10 atm)
      const pToAngle = (atm: number) => Math.PI * 0.75 + Math.min(1, atm / 10) * Math.PI * 1.5;
      const tStart = pToAngle(Math.max(0, targetP - 0.25));
      const tEnd = pToAngle(Math.min(10, targetP + 0.25));
      ctx.beginPath();
      ctx.arc(gaugeCx, gaugeCy, gaugeR - 7, tStart, tEnd);
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Gauge needle
      const needleAng = pToAngle(P);
      ctx.beginPath();
      ctx.moveTo(gaugeCx, gaugeCy);
      ctx.lineTo(
        gaugeCx + Math.cos(needleAng) * (gaugeR - 11),
        gaugeCy + Math.sin(needleAng) * (gaugeR - 11)
      );
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(gaugeCx, gaugeCy, 4, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#F8FAFC' : '#0F172A';
      ctx.fill();

      ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
      ctx.font = '700 12px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${P.toFixed(2)}`, gaugeCx, gaugeCy + 22);
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.fillText('atm', gaugeCx, gaugeCy + 33);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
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
              {t('arcade.sim.thermo.title')}
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300">
              PV = nRT · {localizedStage.shortLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {mission.number} / 3 · {isEn ? mission.titleEn : mission.title}
          </p>
        </div>

        <LevelSelector
          levels={THERMO_MISSIONS}
          activeIndex={missionIdx}
          completedLevels={completedLevels}
          onSelect={selectMission}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Canvas Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div ref={containerRef} className="relative w-full h-[300px] sm:h-[370px]">
              <canvas
                ref={canvasRef}
                data-testid="thermo-canvas"
                className="block w-full h-full"
              />
              <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
                {tempK >= 380 ? (
                  <Flame className="w-3.5 h-3.5 text-rose-500" aria-hidden="true" />
                ) : (
                  <Snowflake className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                )}
                <span>
                  {isEn ? 'Target:' : 'Objetivo:'} {mission.targetPressureAtm.toFixed(2)} ± {mission.toleranceAtm} atm
                </span>
              </div>
            </div>

            {/* Live Thermodynamic Telemetry */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Pressure (P)' : 'Presión (P)'}</p>
                <p className="font-mono tabular-nums font-bold text-orange-700 dark:text-orange-400 text-sm">
                  {gasState.pressureAtm.toFixed(2)} atm
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  {gasState.pressureKpa.toFixed(0)} kPa
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Temperature (T)' : 'Temperatura (T)'}</p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {tempK} K
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  {(tempK - 273.15).toFixed(0)} °C
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Volume (V)' : 'Volumen (V)'}</p>
                <p className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-400 text-sm">
                  {volumeL.toFixed(1)} L
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  n = {moles.toFixed(1)} mol
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Internal energy (U)' : 'Energía interna (U)'}</p>
                <p className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                  {gasState.internalEnergyKj.toFixed(2)} kJ
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  v_rms × {gasState.rmsSpeedNormalized.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {feedback && (
            <FeedbackBanner
              tone={feedback.tone}
              title={feedback.title}
              explanation={feedback.explanation}
              xpAwarded={feedback.xpAwarded}
              nextLabel={
                feedback.tone === 'success' && missionIdx < THERMO_MISSIONS.length - 1
                  ? t('sim.nextLevel')
                  : undefined
              }
              onNext={
                feedback.tone === 'success' && missionIdx < THERMO_MISSIONS.length - 1
                  ? () => selectMission(missionIdx + 1)
                  : undefined
              }
            />
          )}
        </div>

        {/* Right Controls */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'Mission' : 'Misión'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? mission.briefEn : mission.brief}
            </p>
          </div>

          {/* Volume Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="thermo-v" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isEn ? 'Piston volume (V)' : 'Volumen del pistón (V)'}
                {mission.lockedVar === 'V' && (
                  <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                    {isEn ? '(fixed)' : '(fijo)'}
                  </span>
                )}
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-sky-700 dark:text-sky-400">
                {volumeL.toFixed(1)} L
              </span>
            </div>
            <input
              id="thermo-v"
              type="range"
              min={4}
              max={30}
              step={0.2}
              value={volumeL}
              disabled={mission.lockedVar === 'V'}
              onChange={(e) => {
                setVolumeL(Number(e.target.value));
                setFeedback(null);
              }}
              className="w-full"
            />
          </div>

          {/* Temperature Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="thermo-t" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isEn ? 'Temperature (T)' : 'Temperatura (T)'}
                {mission.lockedVar === 'T' && (
                  <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                    {isEn ? '(fixed)' : '(fija)'}
                  </span>
                )}
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-orange-700 dark:text-orange-400">
                {tempK} K
              </span>
            </div>
            <input
              id="thermo-t"
              type="range"
              min={150}
              max={700}
              step={5}
              value={tempK}
              disabled={mission.lockedVar === 'T'}
              onChange={(e) => {
                setTempK(Number(e.target.value));
                setFeedback(null);
              }}
              className="w-full"
            />
          </div>

          {/* Moles Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="thermo-n" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isEn ? 'Amount of gas (n)' : 'Cantidad de gas (n)'}
                {mission.number < 3 && (
                  <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                    {isEn ? '(fixed)' : '(fija)'}
                  </span>
                )}
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {moles.toFixed(1)} mol
              </span>
            </div>
            <input
              id="thermo-n"
              type="range"
              min={0.5}
              max={4}
              step={0.1}
              value={moles}
              disabled={mission.number < 3}
              onChange={(e) => {
                setMoles(Number(e.target.value));
                setFeedback(null);
              }}
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleVerify}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('sim.verify')}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={t('sim.reset')}
              className="px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {levelMeta.showFormulas && (
            <FormulaToggle formula={isEn ? mission.formulaHintEn : mission.formulaHint} />
          )}
        </div>
      </div>
    </section>
  );
}
