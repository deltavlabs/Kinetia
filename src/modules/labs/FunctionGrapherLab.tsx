import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LineChart, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  FUNCTION_PRESETS,
  compileSafeMathExpression,
  computeRiemannIntegral,
  numericalDerivative,
} from './labsEngines';
import { MathFormula } from '../../components/MathFormula';
import { useLanguage } from '../../context/LanguageContext';

const PRESET_LABELS_EN: Record<string, string> = {
  quadratic: 'Parabola',
  sine: 'Sine Wave',
  cubic: 'Cubic',
  gaussian: 'Gaussian Bell',
  rational: 'Lorentz Curve',
};

export function FunctionGrapherLab() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [presetId, setPresetId] = useState(FUNCTION_PRESETS[0].id);
  const [expr, setExpr] = useState(FUNCTION_PRESETS[0].expr);
  const [paramA, setParamA] = useState(FUNCTION_PRESETS[0].defaultA);
  const [paramB, setParamB] = useState(FUNCTION_PRESETS[0].defaultB);
  const [paramC, setParamC] = useState(FUNCTION_PRESETS[0].defaultC);

  // Viewport (pan + zoom)
  const [centerX, setCenterX] = useState(0);
  const [centerY, setCenterY] = useState(0);
  const [scalePx, setScalePx] = useState(44); // pixels per unit

  // Visual Calculus tools
  const [showDerivative, setShowDerivative] = useState(true);
  const [x0, setX0] = useState(1.5);
  const [showIntegral, setShowIntegral] = useState(true);
  const [intStart, setIntStart] = useState(-1);
  const [intEnd, setIntEnd] = useState(3);
  const [rectCount, setRectCount] = useState(12);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const compiledFn = useMemo(() => compileSafeMathExpression(expr), [expr]);

  const evalFn = useMemo(() => {
    if (!compiledFn) return null;
    return (x: number) => compiledFn(x, paramA, paramB, paramC);
  }, [compiledFn, paramA, paramB, paramC]);

  const yAtX0 = evalFn ? evalFn(x0) : NaN;
  const slopeAtX0 = evalFn ? numericalDerivative(evalFn, x0) : NaN;

  const riemann = useMemo(() => {
    if (!evalFn || !showIntegral) return null;
    return computeRiemannIntegral(evalFn, intStart, intEnd, rectCount);
  }, [evalFn, showIntegral, intStart, intEnd, rectCount]);

  const handleSelectPreset = (id: string) => {
    const p = FUNCTION_PRESETS.find((item) => item.id === id);
    if (!p) return;
    setPresetId(p.id);
    setExpr(p.expr);
    setParamA(p.defaultA);
    setParamB(p.defaultB);
    setParamC(p.defaultC);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const toPxX = (x: number) => w / 2 + (x - centerX) * scalePx;
    const toPxY = (y: number) => h / 2 - (y - centerY) * scalePx;
    const toWorldX = (px: number) => (px - w / 2) / scalePx + centerX;

    // Background
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, w, h);

    // Coordinate grid
    const minX = Math.floor(toWorldX(0)) - 1;
    const maxX = Math.ceil(toWorldX(w)) + 1;
    const minY = Math.floor(centerY - h / (2 * scalePx)) - 1;
    const maxY = Math.ceil(centerY + h / (2 * scalePx)) + 1;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = minX; gx <= maxX; gx++) {
      const px = toPxX(gx);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
    for (let gy = minY; gy <= maxY; gy++) {
      const py = toPxY(gy);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }

    // Main axes
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
    ctx.lineWidth = 1.6;
    const axisY = toPxY(0);
    const axisX = toPxX(0);
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(w, axisY);
    ctx.moveTo(axisX, 0);
    ctx.lineTo(axisX, h);
    ctx.stroke();

    // Axis tick labels
    ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
    ctx.font = '10px monospace';
    for (let gx = minX; gx <= maxX; gx++) {
      if (gx === 0) continue;
      const px = toPxX(gx);
      ctx.fillText(String(gx), px + 3, Math.min(h - 6, Math.max(12, axisY + 13)));
    }

    if (!evalFn) return;

    // Riemann integral shaded rectangles
    if (showIntegral && riemann) {
      for (const rect of riemann.rectangles) {
        const rx = toPxX(rect.xLeft);
        const rw = rect.width * scalePx;
        const ryTop = toPxY(Math.max(0, rect.height));
        const ryBot = toPxY(Math.min(0, rect.height));
        ctx.fillStyle =
          rect.height >= 0
            ? 'rgba(16, 185, 129, 0.25)'
            : 'rgba(244, 63, 94, 0.25)';
        ctx.strokeStyle =
          rect.height >= 0
            ? 'rgba(16, 185, 129, 0.7)'
            : 'rgba(244, 63, 94, 0.7)';
        ctx.lineWidth = 1;
        ctx.fillRect(rx, ryTop, Math.max(1, rw), Math.abs(ryBot - ryTop));
        ctx.strokeRect(rx, ryTop, Math.max(1, rw), Math.abs(ryBot - ryTop));
      }
    }

    // Plot curve f(x)
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let penDown = false;
    for (let px = 0; px <= w; px += 2) {
      const wx = toWorldX(px);
      const wy = evalFn(wx);
      if (!Number.isFinite(wy) || Math.abs(wy) > 500) {
        penDown = false;
        continue;
      }
      const py = toPxY(wy);
      if (!penDown) {
        ctx.moveTo(px, py);
        penDown = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Visual Derivative Tangent Line
    if (showDerivative && Number.isFinite(yAtX0) && Number.isFinite(slopeAtX0)) {
      const dxSpan = 2.4;
      const x1 = x0 - dxSpan;
      const y1 = yAtX0 + slopeAtX0 * (x1 - x0);
      const x2 = x0 + dxSpan;
      const y2 = yAtX0 + slopeAtX0 * (x2 - x0);

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(toPxX(x1), toPxY(y1));
      ctx.lineTo(toPxX(x2), toPxY(y2));
      ctx.stroke();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(toPxX(x0), toPxY(yAtX0), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }, [evalFn, centerX, centerY, scalePx, showDerivative, x0, yAtX0, slopeAtX0, showIntegral, riemann]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    draggingRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    const dy = e.clientY - draggingRef.current.lastY;
    draggingRef.current.lastX = e.clientX;
    draggingRef.current.lastY = e.clientY;
    setCenterX((cx) => cx - dx / scalePx);
    setCenterY((cy) => cy + dy / scalePx);
  };

  const handleMouseUp = () => {
    draggingRef.current.active = false;
  };

  const activePreset = FUNCTION_PRESETS.find((p) => p.id === presetId);

  return (
    <div data-testid="lab-function-grapher" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Canvas Grapher */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-md">
          <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-400">
              <LineChart className="w-4 h-4" />
              {isEn ? 'Interactive Grapher (drag to pan)' : 'Graficadora Interactiva (arrastra para mover)'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={isEn ? 'Zoom in' : 'Acercar'}
                onClick={() => setScalePx((s) => Math.min(120, s * 1.25))}
                className="rounded-lg bg-slate-800 hover:bg-slate-700 text-white p-1.5 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={isEn ? 'Zoom out' : 'Alejar'}
                onClick={() => setScalePx((s) => Math.max(16, s / 1.25))}
                className="rounded-lg bg-slate-800 hover:bg-slate-700 text-white p-1.5 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={isEn ? 'Center view' : 'Centrar vista'}
                onClick={() => {
                  setCenterX(0);
                  setCenterY(0);
                  setScalePx(44);
                }}
                className="rounded-lg bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-1.5 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={640}
            height={400}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="w-full h-[300px] sm:h-[380px] block cursor-grab active:cursor-grabbing"
          />
        </div>

        {/* Live Calculus Readouts with KaTeX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-4 space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              {isEn ? 'Visual Derivative (Tangent Line)' : 'Derivada Visual (Recta Tangente)'}
            </div>
            <MathFormula
              formula={`f'(${x0.toFixed(1)}) \\approx ${Number.isFinite(slopeAtX0) ? slopeAtX0.toFixed(3) : isEn ? '\\text{undef.}' : '\\text{indef.}'}`}
              className="text-base text-slate-900 dark:text-white"
            />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isEn ? 'Point:' : 'Punto:'} ({x0.toFixed(1)}, {Number.isFinite(yAtX0) ? yAtX0.toFixed(2) : '—'})
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {isEn ? `Riemann Integral (${rectCount} rectangles)` : `Integral de Riemann (${rectCount} rectángulos)`}
            </div>
            <MathFormula
              formula={`\\int_{${intStart.toFixed(1)}}^{${intEnd.toFixed(1)}} f(x)\\,dx \\approx ${riemann ? riemann.area.toFixed(3) : '0'}`}
              className="text-base text-slate-900 dark:text-white"
            />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isEn ? 'Shaded net area (green positive, red negative)' : 'Área neta sombreada (verde positivo, rojo negativo)'}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          {/* Presets */}
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isEn ? 'Quick Functions' : 'Funciones Rápidas'}
            </span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {FUNCTION_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    presetId === p.id && expr === p.expr
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {isEn ? (PRESET_LABELS_EN[p.id] ?? p.label) : p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Expression input */}
          <div>
            <label htmlFor="grapher-expr" className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block mb-1">
              {isEn ? 'Custom expression f(x):' : 'Expresión personalizada f(x):'}
            </label>
            <input
              id="grapher-expr"
              data-testid="grapher-expr-input"
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              placeholder={isEn ? 'E.g.: a*sin(b*x) + c' : 'Ej: a*sin(b*x) + c'}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {!compiledFn ? (
              <p className="text-xs text-rose-600 mt-1 font-semibold">
                {isEn
                  ? 'Invalid syntax. Use x, a, b, c and functions like sin, cos, exp, sqrt, ln.'
                  : 'Sintaxis no válida. Usa x, a, b, c y funciones como sin, cos, exp, sqrt, ln.'}
              </p>
            ) : (
              activePreset && expr === activePreset.expr && (
                <div className="mt-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-center">
                  <MathFormula formula={activePreset.latexTemplate} />
                </div>
              )
            )}
          </div>

          {/* Parameters a, b, c */}
          <div className="space-y-3">
            {[
              { label: isEn ? 'Parameter a' : 'Parámetro a', val: paramA, set: setParamA, min: -4, max: 4 },
              { label: isEn ? 'Parameter b' : 'Parámetro b', val: paramB, set: setParamB, min: -4, max: 4 },
              { label: isEn ? 'Parameter c' : 'Parámetro c', val: paramC, set: setParamC, min: -4, max: 4 },
            ].map((p) => (
              <div key={p.label}>
                <div className="flex justify-between text-xs font-bold mb-0.5">
                  <span>{p.label}</span>
                  <span className="font-mono text-sky-600 dark:text-sky-400">{p.val.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  aria-label={p.label}
                  min={p.min}
                  max={p.max}
                  step={0.1}
                  value={p.val}
                  onChange={(e) => p.set(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Derivative & Integral Toggles */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-700 dark:text-amber-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showDerivative}
                onChange={(e) => setShowDerivative(e.target.checked)}
              />
              {isEn ? `Visual Derivative at x₀ = ${x0.toFixed(1)}` : `Derivada Visual en x₀ = ${x0.toFixed(1)}`}
            </label>
          </div>
          {showDerivative && (
            <input
              type="range"
              aria-label={isEn ? 'Tangent point x0' : 'Punto x0 de la tangente'}
              min={-5}
              max={5}
              step={0.1}
              value={x0}
              onChange={(e) => setX0(Number(e.target.value))}
              className="w-full"
            />
          )}

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <label className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showIntegral}
                onChange={(e) => setShowIntegral(e.target.checked)}
              />
              {isEn
                ? `Riemann Integral [${intStart}, ${intEnd}] · n = ${rectCount}`
                : `Integral de Riemann [${intStart}, ${intEnd}] · n = ${rectCount}`}
            </label>
            {showIntegral && (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[11px] text-slate-500">
                      {isEn ? `Lower bound: ${intStart}` : `Límite inferior: ${intStart}`}
                    </span>
                    <input
                      type="range"
                      aria-label={isEn ? 'Lower integration bound' : 'Límite inferior de integración'}
                      min={-5}
                      max={4}
                      step={0.5}
                      value={intStart}
                      onChange={(e) => setIntStart(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500">
                      {isEn ? `Upper bound: ${intEnd}` : `Límite superior: ${intEnd}`}
                    </span>
                    <input
                      type="range"
                      aria-label={isEn ? 'Upper integration bound' : 'Límite superior de integración'}
                      min={-4}
                      max={5}
                      step={0.5}
                      value={intEnd}
                      onChange={(e) => setIntEnd(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500">
                    {isEn ? `Rectangles (n = ${rectCount})` : `Rectángulos (n = ${rectCount})`}
                  </span>
                  <input
                    type="range"
                    aria-label={isEn ? 'Number of Riemann rectangles' : 'Número de rectángulos de Riemann'}
                    min={4}
                    max={60}
                    step={2}
                    value={rectCount}
                    onChange={(e) => setRectCount(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
