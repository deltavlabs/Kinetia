import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Scale } from 'lucide-react';
import {
  BALANCE_LEVELS,
  BEAM_SLOTS,
  evaluateBeam,
  type BeamWeight,
} from '../../engine/balance';
import type { Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface BalanceLabProps {
  theme: 'light' | 'dark';
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

export function BalanceLab({
  theme,
  completedLevels,
  onCompleteLevel,
  onBack,
}: BalanceLabProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const [levelIdx, setLevelIdx] = useState(0);
  const level = BALANCE_LEVELS[levelIdx];

  const [placedWeights, setPlacedWeights] = useState<BeamWeight[]>([]);
  const [selectedTrayId, setSelectedTrayId] = useState<string | null>(
    level.trayWeights[0]?.id ?? null
  );
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const solvedSessionRef = useRef<Record<string, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const allWeights = useMemo(
    () => [...level.fixedWeights, ...placedWeights],
    [level.fixedWeights, placedWeights]
  );

  const evaluation = useMemo(
    () => evaluateBeam(allWeights, level.minPlacedToWin),
    [allWeights, level.minPlacedToWin]
  );

  const usedTrayIds = useMemo(
    () => new Set(placedWeights.map((w) => w.id)),
    [placedWeights]
  );

  // Trigger win after beam settles briefly
  useEffect(() => {
    if (evaluation.isBalanced && !solvedSessionRef.current[level.id]) {
      const timer = window.setTimeout(() => {
        if (!solvedSessionRef.current[level.id]) {
          solvedSessionRef.current[level.id] = true;
          const awarded = onCompleteLevel(level.id, level.difficulty);
          setXpAwarded(awarded);
        }
      }, 360);
      return () => window.clearTimeout(timer);
    }
  }, [evaluation.isBalanced, level.id, level.difficulty, onCompleteLevel]);

  const selectLevel = useCallback((idx: number) => {
    const next = BALANCE_LEVELS[idx];
    setLevelIdx(idx);
    setPlacedWeights([]);
    setSelectedTrayId(next.trayWeights[0]?.id ?? null);
    setXpAwarded(null);
  }, []);

  const handleReset = () => {
    setPlacedWeights([]);
    setSelectedTrayId(level.trayWeights[0]?.id ?? null);
    setXpAwarded(null);
  };

  const handleSlotClick = (slot: number) => {
    // Do not modify fixed weight slots
    if (level.fixedWeights.some((w) => w.position === slot)) return;

    // If user already has a weight at this slot, remove it back to tray
    const existing = placedWeights.find((w) => w.position === slot);
    if (existing) {
      setPlacedWeights((prev) => prev.filter((w) => w.position !== slot));
      setSelectedTrayId(existing.id);
      return;
    }

    // Place currently selected tray weight (or first unused tray weight)
    let chosenId = selectedTrayId;
    if (!chosenId || usedTrayIds.has(chosenId)) {
      const firstFree = level.trayWeights.find((tw) => !usedTrayIds.has(tw.id));
      chosenId = firstFree?.id ?? null;
    }
    if (!chosenId) return;

    const trayItem = level.trayWeights.find((tw) => tw.id === chosenId);
    if (!trayItem) return;

    const nextPlaced: BeamWeight[] = [
      ...placedWeights,
      { id: trayItem.id, mass: trayItem.mass, position: slot, fixed: false },
    ];
    setPlacedWeights(nextPlaced);

    // Auto-select next available tray weight
    const nextUsed = new Set(nextPlaced.map((w) => w.id));
    const nextFree = level.trayWeights.find((tw) => !nextUsed.has(tw.id));
    setSelectedTrayId(nextFree?.id ?? null);
  };

  // Spring physics animation state
  const physicsRef = useRef({
    angleDeg: evaluation.targetAngleDeg,
    angularVel: 0,
  });

  const drawRef = useRef({ theme, allWeights, evaluation, level, isEn });
  drawRef.current = { theme, allWeights, evaluation, level, isEn };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 360;

    const resize = () => {
      width = Math.max(280, container.clientWidth);
      height = Math.max(250, container.clientHeight);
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
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { theme: curTheme, allWeights: weights, evaluation: ev, isEn: drawEn } = drawRef.current;
      const isDark = curTheme === 'dark';

      // Spring-damper toward target angle
      const phys = physicsRef.current;
      const k = 38;
      const damping = 7.5;
      const acc = (ev.targetAngleDeg - phys.angleDeg) * k - phys.angularVel * damping;
      phys.angularVel += acc * dt;
      phys.angleDeg += phys.angularVel * dt;

      // Clean studio background
      ctx.fillStyle = isDark ? '#0B1324' : '#F8FAFC';
      ctx.fillRect(0, 0, width, height);

      const pivotX = width / 2;
      const pivotY = height * 0.56;
      const groundY = height - 34;
      const beamHalfW = Math.min(width * 0.43, 270);
      const slotStep = beamHalfW / 5.4;

      // Ground baseline
      ctx.fillStyle = isDark ? '#1E293B' : '#E2E8F0';
      ctx.fillRect(0, groundY, width, height - groundY);

      // Horizontal equilibrium reference dashed line
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = ev.isBalanced
        ? '#10B981'
        : isDark
        ? 'rgba(148,163,184,0.25)'
        : 'rgba(15,23,42,0.16)';
      ctx.lineWidth = ev.isBalanced ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(pivotX - beamHalfW - 18, pivotY);
      ctx.lineTo(pivotX + beamHalfW + 18, pivotY);
      ctx.stroke();
      ctx.restore();

      // Triangular Fulcrum Support
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY + 2);
      ctx.lineTo(pivotX - 30, groundY);
      ctx.lineTo(pivotX + 30, groundY);
      ctx.closePath();
      ctx.fillStyle = isDark ? '#334155' : '#475569';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isDark ? '#64748B' : '#1E293B';
      ctx.stroke();
      ctx.restore();

      // Rotated Beam & Weights
      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate((phys.angleDeg * Math.PI) / 180);

      // Beam bar
      ctx.fillStyle = ev.isBalanced
        ? isDark
          ? '#065F46'
          : '#D1FAE5'
        : isDark
        ? '#1E293B'
        : '#FFFFFF';
      ctx.strokeStyle = ev.isBalanced ? '#10B981' : isDark ? '#64748B' : '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-beamHalfW, -10, beamHalfW * 2, 20, 8);
      ctx.fill();
      ctx.stroke();

      // Slot ticks & labels (-5 to +5)
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      for (const s of BEAM_SLOTS) {
        const sx = s * slotStep;
        ctx.strokeStyle = isDark ? '#64748B' : '#94A3B8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, -10);
        ctx.lineTo(sx, -3);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#CBD5E1' : '#475569';
        ctx.fillText(`${s > 0 ? `+${s}` : s}m`, sx, 24);
      }

      // Pivot bolt
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();

      // Weights resting on top of the beam
      for (const w of weights) {
        const wx = w.position * slotStep;
        const blockW = Math.min(slotStep * 0.84, 28 + w.mass * 2.8);
        const blockH = 26 + w.mass * 4.5;
        const bx = wx - blockW / 2;
        const by = -10 - blockH;

        ctx.save();
        ctx.fillStyle = w.fixed ? (isDark ? '#475569' : '#334155') : '#F43F5E';
        ctx.strokeStyle = w.fixed ? (isDark ? '#94A3B8' : '#0F172A') : '#9F1239';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, by, blockW, blockH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${w.mass}kg`, wx, by + blockH / 2 + 4);

        // Downward Force Vector Arrow (F = m*g)
        const arrowLen = Math.min(54, 18 + w.mass * 5.5);
        ctx.strokeStyle = w.fixed ? '#0284C7' : '#F43F5E';
        ctx.fillStyle = w.fixed ? '#0284C7' : '#F43F5E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(wx, 28);
        ctx.lineTo(wx, 28 + arrowLen);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(wx, 28 + arrowLen + 5);
        ctx.lineTo(wx - 4.5, 28 + arrowLen - 3);
        ctx.lineTo(wx + 4.5, 28 + arrowLen - 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      // Top HUD tilt angle indicator
      ctx.save();
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = ev.isBalanced
        ? '#10B981'
        : isDark
        ? '#CBD5E1'
        : '#334155';
      ctx.textAlign = 'center';
      ctx.fillText(
        ev.isBalanced
          ? (drawEn ? 'STATIC EQUILIBRIUM · TILT 0.0°' : 'EQUILIBRIO ESTÁTICO · INCLINACIÓN 0.0°')
          : `${drawEn ? 'TILT' : 'INCLINACIÓN'}: ${phys.angleDeg > 0 ? '+' : ''}${phys.angleDeg.toFixed(1)}°`,
        pivotX,
        26
      );
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  // Direct tap/click on canvas beam slots
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const pivotX = rect.width / 2;
    const beamHalfW = Math.min(rect.width * 0.43, 270);
    const slotStep = beamHalfW / 5.4;
    const rawSlot = Math.round((px - pivotX) / slotStep);
    if (rawSlot >= -5 && rawSlot <= 5 && rawSlot !== 0) {
      handleSlotClick(rawSlot);
    }
  };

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
              {t('arcade.sim.balance.title')}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {level.number} / 3 · {isEn ? level.titleEn : level.title}
          </p>
        </div>

        <LevelSelector
          levels={BALANCE_LEVELS}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Beam Canvas + Accessible Slot Controls */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div ref={containerRef} className="relative w-full h-[290px] sm:h-[360px] select-none touch-none">
              <canvas
                ref={canvasRef}
                data-testid="balance-canvas"
                onPointerDown={handleCanvasPointerDown}
                className="block w-full h-full cursor-pointer"
              />
            </div>

            {/* Interactive Slot Picker Bar (tactile + keyboard accessible) */}
            <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                {isEn
                  ? 'Tap a beam mark (or click directly on the beam above) to place or remove the selected weight:'
                  : 'Toca una marca de la viga (o haz clic arriba) para colocar o retirar el peso seleccionado:'}
              </p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {BEAM_SLOTS.map((slot) => {
                  const fixed = level.fixedWeights.find((w) => w.position === slot);
                  const placed = placedWeights.find((w) => w.position === slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={Boolean(fixed)}
                      onClick={() => handleSlotClick(slot)}
                      aria-label={
                        fixed
                          ? (isEn
                              ? `Position ${slot} meters occupied by fixed ${fixed.mass} kg weight`
                              : `Posición ${slot} metros ocupada por peso fijo de ${fixed.mass} kilos`)
                          : placed
                          ? (isEn
                              ? `Remove ${placed.mass} kg weight at ${slot} meters`
                              : `Retirar peso de ${placed.mass} kilos en ${slot} metros`)
                          : (isEn
                              ? `Place weight at ${slot} meters`
                              : `Colocar peso en ${slot} metros`)
                      }
                      className={`py-2 px-1 rounded-xl border text-xs font-mono font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                        fixed
                          ? 'border-slate-300 dark:border-slate-700 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                          : placed
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-rose-400 dark:hover:border-rose-500'
                      }`}
                    >
                      <div>{slot > 0 ? `+${slot}m` : `${slot}m`}</div>
                      <div className="text-[10px] opacity-85">
                        {fixed ? `${fixed.mass}kg` : placed ? `${placed.mass}kg` : '·'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Torque Readouts */}
            <div className="grid grid-cols-3 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Left torque' : 'Momento izquierdo'}</p>
                <p className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-400 text-sm">
                  {evaluation.leftTorqueKgM} kg·m
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Right torque' : 'Momento derecho'}</p>
                <p className="font-mono tabular-nums font-bold text-rose-700 dark:text-rose-400 text-sm">
                  {evaluation.rightTorqueKgM} kg·m
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Net torque (ΣM)' : 'Momento neto (ΣM)'}</p>
                <p
                  className={`font-mono tabular-nums font-bold text-sm ${
                    evaluation.isBalanced
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {evaluation.netTorqueKgM > 0 ? '+' : ''}
                  {evaluation.netTorqueKgM} kg·m
                </p>
              </div>
            </div>
          </div>

          <FeedbackBanner
            tone={evaluation.isBalanced ? 'success' : 'info'}
            title={
              evaluation.isBalanced
                ? (isEn ? 'Static equilibrium reached (ΣM = 0)!' : '¡Equilibrio estático alcanzado (ΣM = 0)!')
                : evaluation.netTorqueKgM === 0 && placedWeights.length < level.minPlacedToWin
                ? (isEn
                    ? `Place at least ${level.minPlacedToWin} weights from your tray`
                    : `Coloca al menos ${level.minPlacedToWin} pesos de tu bandeja`)
                : evaluation.netTorqueKgM < 0
                ? (isEn
                    ? `Beam tilts left (${Math.abs(evaluation.netTorqueKgM)} kg·m needed on the right)`
                    : `La viga cae hacia la izquierda (faltan ${Math.abs(evaluation.netTorqueKgM)} kg·m a la derecha)`)
                : (isEn
                    ? `Beam tilts right (${evaluation.netTorqueKgM} kg·m excess on the right)`
                    : `La viga cae hacia la derecha (sobran ${evaluation.netTorqueKgM} kg·m a la derecha)`)
            }
            explanation={
              evaluation.isBalanced
                ? (isEn ? level.successExplanationEn : level.successExplanation)
                : (isEn ? level.hintExplanationEn : level.hintExplanation)
            }
            xpAwarded={evaluation.isBalanced ? xpAwarded : null}
            nextLabel={
              evaluation.isBalanced && levelIdx < BALANCE_LEVELS.length - 1
                ? t('sim.nextLevel')
                : undefined
            }
            onNext={
              evaluation.isBalanced && levelIdx < BALANCE_LEVELS.length - 1
                ? () => selectLevel(levelIdx + 1)
                : undefined
            }
          />
        </div>

        {/* Right Controls Deck: Weights Tray */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'Structural Challenge' : 'Desafío estructural'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? level.briefEn : level.brief}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                <Scale className="w-4 h-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                {isEn ? 'Available weights tray' : 'Bandeja de pesos disponibles'}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {placedWeights.length}/{level.trayWeights.length} {isEn ? 'used' : 'usados'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {level.trayWeights.map((tw) => {
                const isUsed = usedTrayIds.has(tw.id);
                const isSelected = selectedTrayId === tw.id && !isUsed;
                return (
                  <button
                    key={tw.id}
                    type="button"
                    disabled={isUsed}
                    onClick={() => setSelectedTrayId(tw.id)}
                    className={`p-3 rounded-xl border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                      isUsed
                        ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                        : isSelected
                        ? 'border-rose-600 dark:border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 hover:border-rose-400 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <div className="font-mono text-lg font-extrabold tabular-nums">
                      {tw.mass} kg
                    </div>
                    <div className="text-xs opacity-80">
                      {isUsed
                        ? (isEn ? 'Placed on beam' : 'Colocado en viga')
                        : isSelected
                        ? (isEn ? 'Selected' : 'Seleccionado')
                        : (isEn ? 'Select weight' : 'Elegir peso')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {level.minPlacedToWin > 1
                ? (isEn
                    ? `Minimum ${level.minPlacedToWin} weights placed`
                    : `Mínimo ${level.minPlacedToWin} pesos colocados`)
                : (isEn
                    ? 'Click a placed weight to remove it'
                    : 'Haz clic en un peso puesto para retirarlo')}
            </span>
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
