import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Waves } from 'lucide-react';
import {
  WAVES_LEVELS,
  evaluateWaveAt,
  evaluateWaveMatch,
  type WaveParams,
} from '../../engine/waves';
import type { Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface WavesLabProps {
  theme: 'light' | 'dark';
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

export function WavesLab({
  theme,
  completedLevels,
  onCompleteLevel,
  onBack,
}: WavesLabProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const [levelIdx, setLevelIdx] = useState(0);
  const level = WAVES_LEVELS[levelIdx];

  const [params, setParams] = useState<WaveParams>(level.initial);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const solvedSessionRef = useRef<Record<string, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const evaluation = useMemo(() => evaluateWaveMatch(level, params), [level, params]);

  useEffect(() => {
    if (evaluation.isSolved && !solvedSessionRef.current[level.id]) {
      const timer = window.setTimeout(() => {
        if (!solvedSessionRef.current[level.id]) {
          solvedSessionRef.current[level.id] = true;
          const awarded = onCompleteLevel(level.id, level.difficulty);
          setXpAwarded(awarded);
        }
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [evaluation.isSolved, level.id, level.difficulty, onCompleteLevel]);

  const selectLevel = useCallback((idx: number) => {
    const next = WAVES_LEVELS[idx];
    setLevelIdx(idx);
    setParams({ ...next.initial });
    setXpAwarded(null);
  }, []);

  const handleReset = () => {
    setParams({ ...level.initial });
    setXpAwarded(null);
  };

  const drawRef = useRef({ theme, level, params, evaluation, isEn });
  drawRef.current = { theme, level, params, evaluation, isEn };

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

    const render = (now: number) => {
      const { theme: curTheme, level: lvl, params: curParams, evaluation: ev, isEn: drawEn } = drawRef.current;
      const isDark = curTheme === 'dark';

      // Oscilloscope background
      ctx.fillStyle = isDark ? '#09111F' : '#F8FAFC';
      ctx.fillRect(0, 0, width, height);

      const showPhasor = width >= 460;
      const phasorPanelW = showPhasor ? 130 : 0;
      const waveLeft = phasorPanelW + 24;
      const waveRight = width - 20;
      const waveWidth = Math.max(120, waveRight - waveLeft);
      const midY = height / 2;
      const ampScale = (height * 0.36) / 2.0; // max amplitude 2.0 fits comfortably

      // Coordinate Grid
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
      ctx.lineWidth = 1;
      for (let gy = -2; gy <= 2; gy += 0.5) {
        const py = midY - gy * ampScale;
        ctx.beginPath();
        ctx.moveTo(waveLeft, py);
        ctx.lineTo(waveRight, py);
        ctx.stroke();
      }
      for (let gx = 0; gx <= 4; gx++) {
        const px = waveLeft + (gx / 4) * waveWidth;
        ctx.beginPath();
        ctx.moveTo(px, 24);
        ctx.lineTo(px, height - 24);
        ctx.stroke();
      }

      // Main X Axis
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.4)' : 'rgba(51,65,85,0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(waveLeft, midY);
      ctx.lineTo(waveRight, midY);
      ctx.stroke();
      ctx.restore();

      // Axis amplitude labels
      ctx.save();
      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('+2', waveLeft - 18, midY - 2 * ampScale + 3);
      ctx.fillText(' 0', waveLeft - 18, midY + 3);
      ctx.fillText('−2', waveLeft - 18, midY + 2 * ampScale + 3);
      ctx.restore();

      // Rotating Phasor Vector Circle (left margin on desktop/tablet)
      const sweepT = (now / 2600) % 1;
      if (showPhasor) {
        const cx = 68;
        const cy = midY;
        const maxR = Math.min(48, ampScale * 1.15);
        const unitR = maxR / 2.0;

        ctx.save();
        // Divider line
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)';
        ctx.beginPath();
        ctx.moveTo(phasorPanelW + 4, 18);
        ctx.lineTo(phasorPanelW + 4, height - 18);
        ctx.stroke();

        // Outer reference circle
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, curParams.amplitude * unitR, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshair
        ctx.beginPath();
        ctx.moveTo(cx - maxR - 6, cy);
        ctx.lineTo(cx + maxR + 6, cy);
        ctx.moveTo(cx, cy - maxR - 6);
        ctx.lineTo(cx, cy + maxR + 6);
        ctx.stroke();

        // Rotating vector for user wave at x=0 (with animated sweep)
        const angleRad = 2 * Math.PI * curParams.frequency * sweepT + (curParams.phaseDeg * Math.PI) / 180;
        const vx = cx + Math.cos(angleRad) * curParams.amplitude * unitR;
        const vy = cy - Math.sin(angleRad) * curParams.amplitude * unitR;

        // Target phasor (subtle dashed)
        const tAngleRad = 2 * Math.PI * lvl.target.frequency * sweepT + (lvl.target.phaseDeg * Math.PI) / 180;
        const tvx = cx + Math.cos(tAngleRad) * lvl.target.amplitude * unitR;
        const tvy = cy - Math.sin(tAngleRad) * lvl.target.amplitude * unitR;
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(tvx, tvy);
        ctx.stroke();
        ctx.setLineDash([]);

        // User phasor vector
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(vx, vy);
        ctx.stroke();

        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(vx, vy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(drawEn ? 'PHASOR VECTOR' : 'VECTOR FASOR', cx, 26);
        ctx.restore();
      }

      // Helper to plot a curve
      const samples = 200;
      const drawCurve = (
        fn: (xNorm: number) => number,
        stroke: string,
        lineWidth: number,
        dashed?: number[]
      ) => {
        ctx.save();
        if (dashed) ctx.setLineDash(dashed);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const xNorm = i / samples;
          const px = waveLeft + xNorm * waveWidth;
          const py = midY - fn(xNorm) * ampScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };

      // 1. Target Wave (dashed sky blue)
      drawCurve(
        (x) => evaluateWaveAt(lvl.target, x),
        isDark ? '#38BDF8' : '#0284C7',
        2.6,
        [7, 5]
      );

      // 2. User Wave (solid emerald)
      drawCurve(
        (x) => evaluateWaveAt(curParams, x),
        isDark ? '#34D399' : '#059669',
        3.0
      );

      // 3. In Level 3 (destructive interference), draw live Resultant Sum Wave
      if (lvl.mode === 'cancel') {
        drawCurve(
          (x) => evaluateWaveAt(lvl.target, x) + evaluateWaveAt(curParams, x),
          ev.isSolved ? '#10B981' : '#EF4444',
          3.2
        );
      }

      // Animated tracer dot sweeping across the user wave
      const traceX = waveLeft + sweepT * waveWidth;
      const traceY = midY - evaluateWaveAt(curParams, sweepT) * ampScale;
      ctx.save();
      ctx.beginPath();
      ctx.arc(traceX, traceY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#10B981';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      ctx.restore();

      // Legend in top-right of canvas
      ctx.save();
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = isDark ? '#38BDF8' : '#0284C7';
      ctx.fillText(
        lvl.mode === 'cancel'
          ? (drawEn ? '--- Noise wave' : '--- Onda de ruido')
          : (drawEn ? '--- Target' : '--- Objetivo'),
        waveRight,
        24
      );
      ctx.fillStyle = isDark ? '#34D399' : '#059669';
      ctx.fillText(drawEn ? '─── Your wave' : '─── Tu onda', waveRight - 132, 24);
      if (lvl.mode === 'cancel') {
        ctx.fillStyle = ev.isSolved ? '#10B981' : '#EF4444';
        ctx.fillText(drawEn ? '─── Resultant sum' : '─── Suma resultante', waveRight - 224, 24);
      }
      ctx.restore();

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
              {t('arcade.sim.waves.title')}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {level.number} / 3 · {isEn ? level.titleEn : level.title}
          </p>
        </div>

        <LevelSelector
          levels={WAVES_LEVELS}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Oscilloscope Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div ref={containerRef} className="relative w-full h-[300px] sm:h-[400px] select-none">
              <canvas ref={canvasRef} data-testid="waves-canvas" className="block w-full h-full" />
            </div>

            {/* Live Signal Accuracy Telemetry */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {level.mode === 'cancel'
                    ? (isEn ? 'Cancellation' : 'Cancelación')
                    : (isEn ? 'Match' : 'Coincidencia')}
                </p>
                <p
                  className={`font-mono tabular-nums font-bold text-sm ${
                    evaluation.isSolved
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-sky-700 dark:text-sky-400'
                  }`}
                >
                  {evaluation.accuracyPct}%
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'RMS Error' : 'Error RMS'}</p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {evaluation.rmsError.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Your equation' : 'Tu ecuación'}</p>
                <p className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm truncate">
                  {params.amplitude.toFixed(1)}·{isEn ? 'sin' : 'sen'}({params.frequency.toFixed(1)}·2πx
                  {params.phaseDeg >= 0 ? `+${params.phaseDeg}°` : `${params.phaseDeg}°`})
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Goal' : 'Meta'}</p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  ≥ 95%
                </p>
              </div>
            </div>
          </div>

          <FeedbackBanner
            tone={evaluation.isSolved ? 'success' : 'info'}
            title={
              evaluation.isSolved
                ? level.mode === 'cancel'
                  ? (isEn ? 'Noise completely canceled!' : '¡Ruido cancelado por completo!')
                  : (isEn ? 'Exact tuning achieved!' : '¡Sintonización exacta lograda!')
                : (isEn
                    ? `Current accuracy: ${evaluation.accuracyPct}% (reach 95% to pass the level)`
                    : `Precisión actual: ${evaluation.accuracyPct}% (alcanza 95% para superar el nivel)`)
            }
            explanation={
              evaluation.isSolved
                ? (isEn ? level.successExplanationEn : level.successExplanation)
                : (isEn ? level.hintExplanationEn : level.hintExplanation)
            }
            xpAwarded={evaluation.isSolved ? xpAwarded : null}
            nextLabel={
              evaluation.isSolved && levelIdx < WAVES_LEVELS.length - 1
                ? t('sim.nextLevel')
                : undefined
            }
            onNext={
              evaluation.isSolved && levelIdx < WAVES_LEVELS.length - 1
                ? () => selectLevel(levelIdx + 1)
                : undefined
            }
          />
        </div>

        {/* Sliders Deck */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {level.mode === 'cancel'
                ? (isEn ? 'Anti-noise synthesizer' : 'Sintetizador anti-ruido')
                : (isEn ? 'Signal generator' : 'Generador de señal')}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? level.briefEn : level.brief}
            </p>
          </div>

          {/* Accuracy progress bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Waves className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {isEn ? 'Tuning progress' : 'Progreso de ajuste'}
              </span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                {evaluation.accuracyPct}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-150 ${
                  evaluation.isSolved ? 'bg-emerald-500' : 'bg-sky-500'
                }`}
                style={{ width: `${evaluation.accuracyPct}%` }}
              />
            </div>
          </div>

          {/* Amplitude Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="wave-amp" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('sim.amplitude')} (A)
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {params.amplitude.toFixed(1)} u
              </span>
            </div>
            <input
              id="wave-amp"
              type="range"
              min={0.2}
              max={2.0}
              step={0.1}
              value={params.amplitude}
              onChange={(e) => setParams((p) => ({ ...p, amplitude: Number(e.target.value) }))}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0.2</span>
              <span>1.0</span>
              <span>2.0</span>
            </div>
          </div>

          {/* Frequency Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="wave-freq" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('sim.frequency')} (f)
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-sky-700 dark:text-sky-400">
                {params.frequency.toFixed(1)} Hz
              </span>
            </div>
            <input
              id="wave-freq"
              type="range"
              min={0.5}
              max={3.0}
              step={0.1}
              value={params.frequency}
              onChange={(e) => setParams((p) => ({ ...p, frequency: Number(e.target.value) }))}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0.5 Hz</span>
              <span>1.5 Hz</span>
              <span>3.0 Hz</span>
            </div>
          </div>

          {/* Phase Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="wave-phase" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('sim.phase')} (φ)
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-amber-700 dark:text-amber-400">
                {params.phaseDeg}°
              </span>
            </div>
            <input
              id="wave-phase"
              type="range"
              min={-180}
              max={180}
              step={15}
              disabled={level.lockPhase}
              value={params.phaseDeg}
              onChange={(e) => setParams((p) => ({ ...p, phaseDeg: Number(e.target.value) }))}
              className="w-full disabled:opacity-45"
            />
            {!level.lockPhase ? (
              <div className="grid grid-cols-4 gap-1.5 mt-2">
                {[-90, 0, 90, 180].map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, phaseDeg: deg }))}
                    className={`py-1.5 rounded-lg border text-xs font-mono font-semibold transition-colors ${
                      params.phaseDeg === deg
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isEn ? 'Locked at 0° in easy level.' : 'Bloqueada en 0° en el nivel fácil.'}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t('sim.reset')}
            </button>
          </div>

          <FormulaToggle formula={isEn ? level.formulaHintEn : level.formulaHint} />
        </div>
      </div>
    </section>
  );
}
