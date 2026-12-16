import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Compass } from 'lucide-react';
import { VECTOR_LEVELS, evaluateVectorChallenge } from '../../engine/vectors';
import type { Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface VectorsLabProps {
  theme: 'light' | 'dark';
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

export function VectorsLab({
  theme,
  completedLevels,
  onCompleteLevel,
  onBack,
}: VectorsLabProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const [levelIdx, setLevelIdx] = useState(0);
  const level = VECTOR_LEVELS[levelIdx];

  const [bx, setBx] = useState(level.initialB.x);
  const [by, setBy] = useState(level.initialB.y);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const solvedSessionRef = useRef<Record<string, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const evaluation = useMemo(
    () => evaluateVectorChallenge(level, { x: bx, y: by }),
    [level, bx, by]
  );

  useEffect(() => {
    if (evaluation.isSolved && !solvedSessionRef.current[level.id]) {
      const timer = window.setTimeout(() => {
        if (!solvedSessionRef.current[level.id]) {
          solvedSessionRef.current[level.id] = true;
          const xp = onCompleteLevel(level.id, level.difficulty);
          setXpAwarded(xp);
        }
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [evaluation.isSolved, level.id, level.difficulty, onCompleteLevel]);

  const selectLevel = useCallback((idx: number) => {
    const next = VECTOR_LEVELS[idx];
    setLevelIdx(idx);
    setBx(next.initialB.x);
    setBy(next.initialB.y);
    setXpAwarded(null);
  }, []);

  const handleReset = () => {
    setBx(level.initialB.x);
    setBy(level.initialB.y);
    setXpAwarded(null);
  };

  const drawRef = useRef({ theme, level, bx, by, evaluation, isEn });
  drawRef.current = { theme, level, bx, by, evaluation, isEn };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 620;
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

    const drawArrow = (x1: number, y1: number, x2: number, y2: number, color: string, label: string, dashed = false) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const ang = Math.atan2(dy, dx);
      ctx.save();
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);

      const head = 9;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.fillText(label, (x1 + x2) / 2 + 8, (y1 + y2) / 2 - 8);
      ctx.restore();
    };

    const draw = () => {
      const { theme: curTheme, level: lvl, bx: curBx, by: curBy, evaluation: ev, isEn: curIsEn } = drawRef.current;
      const isDark = curTheme === 'dark';

      ctx.fillStyle = isDark ? '#0B1324' : '#F8FAFC';
      ctx.fillRect(0, 0, width, height);

      const gridRange = 7;
      const step = Math.min((width - 56) / (gridRange * 2), (height - 48) / (gridRange * 2));
      const cx = width / 2;
      const cy = height / 2;
      const toX = (gx: number) => cx + gx * step;
      const toY = (gy: number) => cy - gy * step;

      // Grid lines
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
      ctx.lineWidth = 1;
      for (let g = -gridRange; g <= gridRange; g++) {
        ctx.beginPath();
        ctx.moveTo(toX(g), toY(-gridRange));
        ctx.lineTo(toX(g), toY(gridRange));
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(toX(-gridRange), toY(g));
        ctx.lineTo(toX(gridRange), toY(g));
        ctx.stroke();
      }

      // Main Axes
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.45)' : 'rgba(51,65,85,0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(toX(-gridRange), cy);
      ctx.lineTo(toX(gridRange), cy);
      ctx.moveTo(cx, toY(-gridRange));
      ctx.lineTo(cx, toY(gridRange));
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      for (let g = -6; g <= 6; g += 2) {
        if (g === 0) continue;
        ctx.fillText(String(g), toX(g) - 4, cy + 14);
        ctx.fillText(String(g), cx + 6, toY(g) + 3);
      }
      ctx.restore();

      // Target Star
      const tx = toX(lvl.targetSum.x);
      const ty = toY(lvl.targetSum.y);
      ctx.save();
      ctx.beginPath();
      ctx.arc(tx, ty, 13, 0, Math.PI * 2);
      ctx.fillStyle = ev.isSolved ? 'rgba(16,185,129,0.22)' : 'rgba(245,158,11,0.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.fillStyle = ev.isSolved ? '#10B981' : '#F59E0B';
      ctx.fill();
      ctx.fillStyle = isDark ? '#FDE68A' : '#B45309';
      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.fillText(`${curIsEn ? 'Target' : 'Meta'} (${lvl.targetSum.x}, ${lvl.targetSum.y})`, tx + 10, ty - 10);
      ctx.restore();

      // Vector A from origin
      const ax = toX(lvl.fixedVectorA.x);
      const ay = toY(lvl.fixedVectorA.y);
      drawArrow(cx, cy, ax, ay, '#0284C7', `A(${lvl.fixedVectorA.x},${lvl.fixedVectorA.y})`);

      // Vector B head-to-tail from tip of A
      const rx = toX(lvl.fixedVectorA.x + curBx);
      const ry = toY(lvl.fixedVectorA.y + curBy);
      drawArrow(ax, ay, rx, ry, '#10B981', `B(${curBx},${curBy})`);

      // Resultant R = A + B
      drawArrow(cx, cy, rx, ry, ev.isSolved ? '#10B981' : '#6366F1', `R(${ev.sum.x},${ev.sum.y})`, true);
    };

    draw();
    return () => ro.disconnect();
  }, [theme, level, bx, by, evaluation, isEn]);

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
              {t('arcade.sim.vectors.title')}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {level.number} / 3 · {isEn ? level.titleEn : level.title}
          </p>
        </div>

        <LevelSelector
          levels={VECTOR_LEVELS}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div ref={containerRef} className="relative w-full h-[300px] sm:h-[400px] select-none">
              <canvas ref={canvasRef} data-testid="vectors-canvas" className="block w-full h-full" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Vector A (fixed)' : 'Vector A (fijo)'}</p>
                <p className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-400 text-sm">
                  ({level.fixedVectorA.x}, {level.fixedVectorA.y})
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Your Vector B' : 'Tu Vector B'}</p>
                <p className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                  ({bx}, {by})
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Resultant R = A+B' : 'Resultante R = A+B'}</p>
                <p className="font-mono tabular-nums font-bold text-indigo-700 dark:text-indigo-400 text-sm">
                  ({evaluation.sum.x}, {evaluation.sum.y})
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Magnitude |B|' : 'Módulo |B|'}</p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {evaluation.magnitudeB} u ({evaluation.angleBDeg}°)
                </p>
              </div>
            </div>
          </div>

          <FeedbackBanner
            tone={evaluation.isSolved ? 'success' : 'info'}
            title={
              evaluation.isSolved
                ? (isEn ? 'Exact resultant vector reached!' : '¡Vector resultante exacto alcanzado!')
                : (isEn ? `Distance to target: ${evaluation.distanceError} units` : `Distancia a la meta: ${evaluation.distanceError} unidades`)
            }
            explanation={
              evaluation.isSolved
                ? (isEn ? level.successExplanationEn : level.successExplanation)
                : (isEn ? level.hintExplanationEn : level.hintExplanation)
            }
            xpAwarded={evaluation.isSolved ? xpAwarded : null}
            nextLabel={
              evaluation.isSolved && levelIdx < VECTOR_LEVELS.length - 1
                ? t('sim.nextLevel')
                : undefined
            }
            onNext={
              evaluation.isSolved && levelIdx < VECTOR_LEVELS.length - 1
                ? () => selectLevel(levelIdx + 1)
                : undefined
            }
          />
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {isEn ? 'Component adjustment' : 'Ajuste de componentes'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? level.briefEn : level.brief}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="vec-bx" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isEn ? 'Horizontal component (Bₓ)' : 'Componente horizontal (Bₓ)'}
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {bx > 0 ? `+${bx}` : bx}
              </span>
            </div>
            <input
              id="vec-bx"
              type="range"
              min={-7}
              max={7}
              step={1}
              value={bx}
              onChange={(e) => setBx(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>−7</span>
              <span>0</span>
              <span>+7</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="vec-by" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isEn ? 'Vertical component (Bᵧ)' : 'Componente vertical (Bᵧ)'}
              </label>
              <span className="font-mono tabular-nums text-sm font-bold text-indigo-700 dark:text-indigo-400">
                {by > 0 ? `+${by}` : by}
              </span>
            </div>
            <input
              id="vec-by"
              type="range"
              min={-7}
              max={7}
              step={1}
              value={by}
              onChange={(e) => setBy(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>−7</span>
              <span>0</span>
              <span>+7</span>
            </div>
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
