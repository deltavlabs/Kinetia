import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Atom,
  Calculator,
  Delete,
  FileText,
  LineChart,
  RotateCcw,
  Sigma,
  Wrench,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { evaluateScientificExpression, type AngleUnit } from '../services/calculator';
import {
  UNIT_CATEGORIES,
  compileMathFunction,
  convertEngineeringUnit,
  formatEngineeringNumber,
  type UnitCategoryId,
} from '../services/stemTools';
import { CATEGORY_COLORS, PERIODIC_ELEMENTS, type PeriodicElement } from '../data/periodicTable';
import type { AcademicLevelId, SubjectId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MathFormula } from './MathFormula';
import { PdfWorksheetGenerator } from './PdfWorksheetGenerator';

interface FormulaEntry {
  name: string;
  expr: string;
  note: string;
  sampleCalc: string;
}

const FORMULA_GROUPS: Record<SubjectId, { label: string; items: FormulaEntry[] }> = {
  fisica: {
    label: 'Física',
    items: [
      { name: 'Posición horizontal', expr: 'x(t) = v_0 \\cos(\\theta)\\,t', note: 'Velocidad vₓ constante', sampleCalc: '24*cos(45)' },
      { name: 'Altura proyectil', expr: 'y(t) = y_0 + v_0\\sin(\\theta)\\,t - \\frac{1}{2}gt^2', note: 'g Tierra = 9.81 m/s²', sampleCalc: '(20*sin(45))^2/(2*9.81)' },
      { name: 'Alcance máximo (45°)', expr: 'R = \\frac{v_0^2}{g}', note: 'En terreno llano', sampleCalc: '24.5^2/9.81' },
      { name: 'Onda sinusoidal', expr: 'y(x) = A \\sin(2\\pi f x + \\varphi)', note: 'Interferencia destructiva a 180°', sampleCalc: 'sin(180)' },
    ],
  },
  ingenieria: {
    label: 'Ingeniería',
    items: [
      { name: 'Ley de Ohm', expr: 'V = I \\cdot R \\implies I = \\frac{V}{R}', note: 'I en amperios (1 A = 1000 mA)', sampleCalc: '(9-2)/350*1000' },
      { name: 'Resistencia de LED', expr: 'R = \\frac{V_{\\text{fuente}} - V_{\\text{LED}}}{I}', note: 'LED rojo ≈ 2 V, azul ≈ 3 V', sampleCalc: '(12-2.2)/0.02' },
      { name: 'Resistencias en serie', expr: 'R_{\\text{total}} = R_1 + R_2 + \\dots + R_n', note: 'Se suman directamente', sampleCalc: '220+270' },
      { name: 'Equilibrio de vigas', expr: '\\sum M = 0 \\implies m_1 d_1 = m_2 d_2', note: 'Momento en kg·m o N·m', sampleCalc: '(5*5+3*2)-4*3' },
    ],
  },
  matematicas: {
    label: 'Matemáticas',
    items: [
      { name: 'Módulo de vector 2D', expr: '|\\vec{R}| = \\sqrt{R_x^2 + R_y^2}', note: 'Teorema de Pitágoras', sampleCalc: 'sqrt(3^2+4^2)' },
      { name: 'Identidad pitagórica', expr: '\\sin^2(\\theta) + \\cos^2(\\theta) = 1', note: 'Círculo unitario', sampleCalc: 'sin(30)^2+cos(30)^2' },
      { name: 'Derivada de potencia', expr: '\\frac{d}{dx}\\left(x^n\\right) = n\\,x^{n-1}', note: 'Pendiente instantánea', sampleCalc: '-2*1.5+4' },
      { name: 'Período y frecuencia', expr: 'T = \\frac{1}{f}', note: 'f en Hz, T en segundos', sampleCalc: '1/2.5' },
    ],
  },
  quimica: {
    label: 'Química',
    items: [
      { name: 'Gases ideales', expr: 'P \\cdot V = n \\cdot R \\cdot T', note: 'R = 0.0821 L·atm/(mol·K)', sampleCalc: '1*0.0821*300/8.2' },
      { name: 'Moles y masa molar', expr: 'n = \\frac{m}{M}', note: 'm en gramos, M en g/mol', sampleCalc: '36/18.015' },
      { name: 'Escala de pH', expr: '\\text{pH} = -\\log_{10}[\\text{H}_3\\text{O}^+]', note: 'pH < 7 ácido · pH > 7 básico', sampleCalc: '-log(0.001)' },
      { name: 'Energía libre de Gibbs', expr: '\\Delta G = \\Delta H - T \\cdot \\Delta S', note: 'ΔG < 0 reacción espontánea', sampleCalc: '-92-298*(-0.198)' },
    ],
  },
  computer_science: {
    label: 'Programación y Lógica',
    items: [
      { name: 'Búsqueda binaria', expr: 'T(n) = \\mathcal{O}(\\log_2 n)', note: 'Máximo 10 pasos para n = 1024', sampleCalc: 'log(1024)/log(2)' },
      { name: 'Ley de De Morgan', expr: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B}', note: 'Equivalencia lógica booleana', sampleCalc: '2^8' },
      { name: 'Entropía de Shannon', expr: 'H(X) = -\\sum_i p_i \\log_2(p_i)', note: 'Bits de información promedio', sampleCalc: '-(0.5*log(0.5)/log(2)*2)' },
    ],
  },
  electronics: {
    label: 'Tecnología y Electrónica',
    items: [
      { name: 'Constante de tiempo RC', expr: '\\tau = R \\cdot C', note: 'Carga al 63.2% en t = τ', sampleCalc: '1000*0.00047' },
      { name: 'Divisor de tensión', expr: 'V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2}', note: 'Atenuación resistiva en serie', sampleCalc: '12*(200/(100+200))' },
      { name: 'Potencia eléctrica', expr: 'P = V \\cdot I = I^2 R = \\frac{V^2}{R}', note: 'Vatios (W)', sampleCalc: '12^2/100' },
    ],
  },
  aerospace: {
    label: 'Astronomía y Aeroespacial',
    items: [
      { name: 'Velocidad orbital circular', expr: 'v_c = \\sqrt{\\frac{GM}{r}}', note: 'LEO terrestre ≈ 7.7 km/s', sampleCalc: 'sqrt(3.986e14/6771000)' },
      { name: 'Velocidad de escape', expr: 'v_e = \\sqrt{\\frac{2GM}{r}}', note: 'Tierra superficie ≈ 11.2 km/s', sampleCalc: 'sqrt(2*3.986e14/6371000)' },
      { name: 'Ecuación de Tsiolkovsky', expr: '\\Delta v = I_{\\text{sp}}\\,g_0 \\ln\\!\\left(\\frac{m_0}{m_f}\\right)', note: 'Impulso total de cohete', sampleCalc: '320*9.81*ln(4)' },
    ],
  },
  data_science: {
    label: 'Estadística y Datos',
    items: [
      { name: 'Teorema de Bayes', expr: 'P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}', note: 'Probabilidad condicional inversa', sampleCalc: '(0.95*0.01)/(0.95*0.01+0.05*0.99)' },
      { name: 'Puntuación Z', expr: 'z = \\frac{x - \\mu}{\\sigma}', note: 'Desviaciones respecto a la media', sampleCalc: '(85-70)/10' },
      { name: 'Error cuadrático medio', expr: '\\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2', note: 'Pérdida en regresión lineal', sampleCalc: '(1^2+2^2+1^2)/3' },
    ],
  },
};

type ToolboxTab = 'formulas' | 'calc' | 'graph' | 'units' | 'periodic' | 'worksheet';

interface FloatingToolboxProps {
  defaultCategory?: string;
  theme?: 'light' | 'dark';
  academicLevel?: AcademicLevelId;
}

function QuickFunctionGrapher({ theme }: { theme: 'light' | 'dark' }) {
  const { t } = useLanguage();
  const [expr, setExpr] = useState('sin(x)');
  const [range, setRange] = useState(8); // [-range, +range]
  const [hoverCoord, setHoverCoord] = useState<{ x: number; y: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const compiled = useMemo(() => compileMathFunction(expr), [expr]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 360;
    const h = 230;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = theme === 'dark';
    ctx.fillStyle = isDark ? '#020617' : '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    const xMin = -range;
    const xMax = range;
    const aspect = h / w;
    const yRange = range * aspect;
    const yMin = -yRange;
    const yMax = yRange;

    const toPxX = (x: number) => ((x - xMin) / (xMax - xMin)) * w;
    const toPxY = (y: number) => h - ((y - yMin) / (yMax - yMin)) * h;

    // Grid lines
    const step = range <= 4 ? 0.5 : range <= 10 ? 1 : range <= 20 ? 2 : 5;
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xMin / step) * step; gx <= xMax; gx += step) {
      const px = toPxX(gx);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
    for (let gy = Math.ceil(yMin / step) * step; gy <= yMax; gy += step) {
      const py = toPxY(gy);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }

    // Main Cartesian axes
    ctx.strokeStyle = isDark ? '#64748B' : '#475569';
    ctx.lineWidth = 1.5;
    const ox = toPxX(0);
    const oy = toPxY(0);
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.moveTo(ox, 0);
    ctx.lineTo(ox, h);
    ctx.stroke();

    // Axis ticks
    ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
    ctx.font = '10px "IBM Plex Mono", monospace';
    for (let gx = Math.ceil(xMin / step) * step; gx <= xMax; gx += step) {
      if (Math.abs(gx) < 1e-6) continue;
      ctx.fillText(String(Number(gx.toFixed(1))), toPxX(gx) + 2, oy - 3);
    }

    // Plot curve
    if (compiled.ok) {
      ctx.strokeStyle = isDark ? '#38BDF8' : '#0284C7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let started = false;
      let prevPy: number | null = null;
      const samples = 240;
      for (let i = 0; i <= samples; i++) {
        const x = xMin + (i / samples) * (xMax - xMin);
        const y = compiled.fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > yRange * 20) {
          started = false;
          prevPy = null;
          continue;
        }
        const px = toPxX(x);
        const py = toPxY(y);
        if (prevPy !== null && Math.abs(py - prevPy) > h * 1.1) {
          started = false;
        }
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevPy = py;
      }
      ctx.stroke();

      // Hover crosshair + dot
      if (hoverCoord && Number.isFinite(hoverCoord.y)) {
        const hx = toPxX(hoverCoord.x);
        const hy = toPxY(hoverCoord.y);
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(251,191,36,0.6)' : 'rgba(217,119,6,0.55)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hx, 0);
        ctx.lineTo(hx, h);
        ctx.moveTo(0, hy);
        ctx.lineTo(w, hy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }, [compiled, range, hoverCoord, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!compiled.ok) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const x = -range + relX * (2 * range);
    const y = compiled.fn(x);
    setHoverCoord({ x, y });
  };

  return (
    <div className="p-4 space-y-3" data-testid="toolbox-grapher">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400 shrink-0">
          f(x) =
        </span>
        <input
          type="text"
          data-testid="grapher-input"
          aria-label={t('toolbox.graphPlaceholder')}
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder={t('toolbox.graphPlaceholder')}
          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        {['sin(x)', 'x^2 - 4', '2*x + 1', 'cos(x)*x', 'sqrt(abs(x))'].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setExpr(preset)}
            className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-950/60 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>

      {!compiled.ok && (
        <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
          {t('toolbox.graphError')}
        </p>
      )}

      {/* Interactive Cartesian Canvas */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="grapher-canvas"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverCoord(null)}
          className="w-full h-[210px] block cursor-crosshair touch-none"
        />
      </div>

      {/* Zoom & Live Coordinate Readout */}
      <div className="flex items-center justify-between gap-2 text-xs font-mono">
        <span data-testid="grapher-coords" className="text-slate-600 dark:text-slate-300 tabular-nums">
          {hoverCoord && Number.isFinite(hoverCoord.y)
            ? `x = ${hoverCoord.x.toFixed(2)}, y = ${hoverCoord.y.toFixed(2)}`
            : `x ∈ [−${range}, ${range}]`}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={t('toolbox.zoomIn')}
            onClick={() => setRange((r) => Math.max(2, Number((r / 1.5).toFixed(1))))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={t('toolbox.zoomOut')}
            onClick={() => setRange((r) => Math.min(40, Number((r * 1.5).toFixed(1))))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={t('toolbox.zoomReset')}
            onClick={() => setRange(8)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function EngineeringUnitConverter() {
  const { t } = useLanguage();
  const [catId, setCatId] = useState<UnitCategoryId>('force');
  const [rawValue, setRawValue] = useState('100');
  const currentCategory = useMemo(
    () => UNIT_CATEGORIES.find((c) => c.id === catId) ?? UNIT_CATEGORIES[0],
    [catId]
  );
  const [fromId, setFromId] = useState('N');
  const [toId, setToId] = useState('lbf');

  const handleSelectCategory = (nextCat: UnitCategoryId) => {
    setCatId(nextCat);
    const cat = UNIT_CATEGORIES.find((c) => c.id === nextCat) ?? UNIT_CATEGORIES[0];
    setFromId(cat.units[0].id);
    setToId(cat.units[1]?.id ?? cat.units[0].id);
  };

  const numVal = Number(rawValue.replace(',', '.'));
  const converted = convertEngineeringUnit(numVal, catId, fromId, toId);
  const toUnit = currentCategory.units.find((u) => u.id === toId);

  return (
    <div className="p-4 space-y-3 max-h-[62vh] overflow-y-auto" data-testid="toolbox-units">
      {/* 7 Category Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {UNIT_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            data-testid={`unit-cat-${c.id}`}
            onClick={() => handleSelectCategory(c.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
              catId === c.id
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t(`toolbox.unitCat.${c.id}` as 'toolbox.unitCat.length')}
          </button>
        ))}
      </div>

      {/* Input & Unit Selectors */}
      <div className="space-y-2.5">
        <input
          type="number"
          step="any"
          data-testid="unit-input-value"
          aria-label={t('toolbox.unitValueLabel')}
          value={rawValue}
          onChange={(e) => setRawValue(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <select
            data-testid="unit-from-select"
            aria-label={t('toolbox.unitFrom')}
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            {currentCategory.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            aria-label={t('toolbox.unitSwap')}
            onClick={() => {
              setFromId(toId);
              setToId(fromId);
            }}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <select
            data-testid="unit-to-select"
            aria-label={t('toolbox.unitTo')}
            value={toId}
            onChange={(e) => setToId(e.target.value)}
            className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            {currentCategory.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Primary Result Box */}
      <div className="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/70 dark:bg-sky-950/40 p-3.5 text-center">
        <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
          {t('toolbox.unitResult')}
        </p>
        <p
          data-testid="unit-result-output"
          className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white tabular-nums"
        >
          {converted !== null ? `${formatEngineeringNumber(converted)} ${toUnit?.symbol ?? ''}` : '—'}
        </p>
      </div>

      {/* Quick All-Units Breakdown */}
      {Number.isFinite(numVal) && (
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          {currentCategory.units.map((u) => {
            const val = convertEngineeringUnit(numVal, catId, fromId, u.id);
            return (
              <div
                key={u.id}
                className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 px-2.5 py-1.5 flex items-center justify-between gap-1 text-[11px] font-mono"
              >
                <span className="text-slate-500 dark:text-slate-400">{u.symbol}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                  {val !== null ? formatEngineeringNumber(val) : '—'}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function InteractivePeriodicTable() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<PeriodicElement>(
    PERIODIC_ELEMENTS.find((e) => e.z === 26) ?? PERIODIC_ELEMENTS[0]
  );
  const [search, setSearch] = useState('');

  const normalizedSearch = search.trim().toLowerCase();

  return (
    <div className="p-3.5 space-y-3 max-h-[64vh] overflow-y-auto" data-testid="toolbox-periodic">
      {/* Selected Element Detail Card */}
      <div
        data-testid="periodic-detail-card"
        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/80 p-3 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-12 h-12 rounded-xl border-2 flex flex-col items-center justify-center shrink-0 ${CATEGORY_COLORS[selected.category]}`}
          >
            <span className="text-[9px] font-mono font-bold leading-none">{selected.z}</span>
            <span className="text-lg font-extrabold leading-tight">{selected.symbol}</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
              {selected.name} ({selected.symbol})
            </p>
            <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
              Z = {selected.z} · {t('toolbox.ptMass')}: {selected.mass} u · G{selected.group} P{selected.realPeriod}
            </p>
            <p className="text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-400 truncate">
              {selected.config}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Filter */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('toolbox.ptSearchPlaceholder')}
        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
      />

      {/* Scrollable Compact 18-Column Grid */}
      <div className="overflow-x-auto pb-1">
        <div
          className="grid gap-1 min-w-[540px]"
          style={{ gridTemplateColumns: 'repeat(18, minmax(26px, 1fr))' }}
        >
          {PERIODIC_ELEMENTS.map((el) => {
            const isSelected = el.z === selected.z;
            const matches =
              !normalizedSearch ||
              el.symbol.toLowerCase().includes(normalizedSearch) ||
              el.name.toLowerCase().includes(normalizedSearch) ||
              String(el.z) === normalizedSearch;
            return (
              <button
                key={el.z}
                type="button"
                data-testid={`pt-el-${el.symbol}`}
                onClick={() => setSelected(el)}
                style={{ gridColumn: el.group, gridRow: el.period }}
                title={`${el.z} ${el.name} (${el.mass})`}
                className={`h-8 rounded-md border flex flex-col items-center justify-center transition-all cursor-pointer ${
                  CATEGORY_COLORS[el.category]
                } ${isSelected ? 'ring-2 ring-sky-500 scale-110 z-10' : ''} ${
                  matches ? 'opacity-100' : 'opacity-20'
                }`}
              >
                <span className="text-[7px] font-mono leading-none opacity-80">{el.z}</span>
                <span className="text-[10px] font-extrabold leading-none">{el.symbol}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FloatingToolbox({
  defaultCategory = 'fisica',
  theme = 'light',
  academicLevel = 'bachillerato',
}: FloatingToolboxProps) {
  const { t, subjectName } = useLanguage();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ToolboxTab>('formulas');
  const [formulaCat, setFormulaCat] = useState<SubjectId>(
    (FORMULA_GROUPS[defaultCategory as SubjectId] ? defaultCategory : 'fisica') as SubjectId
  );

  // Scientific calculator state
  const [expr, setExpr] = useState('');
  const [angleUnit, setAngleUnit] = useState<AngleUnit>('deg');
  const [resultText, setResultText] = useState<string>('0');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  const runCalc = (overrideExpr?: string) => {
    const target = overrideExpr ?? expr;
    const ev = evaluateScientificExpression(target, angleUnit);
    if (ev.ok) {
      setResultText(ev.formatted);
      setErrorText(null);
      setHistory((prev) => [{ expr: target, res: ev.formatted }, ...prev].slice(0, 4));
    } else {
      setErrorText(ev.error);
    }
  };

  const appendToken = (tok: string) => {
    setErrorText(null);
    setExpr((prev) => prev + tok);
  };

  const tryFormulaInCalc = (sample: string) => {
    setExpr(sample);
    setTab('calc');
    const ev = evaluateScientificExpression(sample, angleUnit);
    if (ev.ok) {
      setResultText(ev.formatted);
      setErrorText(null);
    }
  };

  const activeGroup = FORMULA_GROUPS[formulaCat] ?? FORMULA_GROUPS.fisica;

  const tabs: { id: ToolboxTab; label: string; Icon: typeof Sigma }[] = [
    { id: 'formulas', label: t('toolbox.formulas'), Icon: Sigma },
    { id: 'calc', label: t('toolbox.calc'), Icon: Calculator },
    { id: 'graph', label: t('toolbox.graph'), Icon: LineChart },
    { id: 'units', label: t('toolbox.units'), Icon: ArrowLeftRight },
    { id: 'periodic', label: t('toolbox.periodic'), Icon: Atom },
    { id: 'worksheet', label: 'Hojas PDF', Icon: FileText },
  ];

  return (
    <>
      {/* Discreet Floating Trigger */}
      <button
        type="button"
        data-testid="toolbox-trigger-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('toolbox.button')}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-lg border border-slate-700/60 dark:border-sky-300/40 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
      >
        <Wrench className="w-4 h-4" aria-hidden="true" />
        <span>{t('toolbox.button')}</span>
      </button>

      {/* Expanded 6-Tab Floating Panel */}
      {open && (
        <aside
          data-testid="toolbox-panel"
          aria-label={t('toolbox.button')}
          className={`fixed bottom-20 left-4 right-4 sm:left-auto z-40 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden transition-all ${
            tab === 'periodic' || tab === 'worksheet'
              ? 'sm:w-[580px]'
              : 'sm:w-[440px]'
          }`}
        >
          <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-950/70">
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800 overflow-x-auto">
              {tabs.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  data-testid={`toolbox-tab-${id}`}
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tab === id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('common.close')}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {tab === 'formulas' && (
            <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(FORMULA_GROUPS).map(([key]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFormulaCat(key as SubjectId)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      formulaCat === key
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {subjectName(key as SubjectId)}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {activeGroup.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{item.name}</p>
                      <button
                        type="button"
                        onClick={() => tryFormulaInCalc(item.sampleCalc)}
                        className="text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {t('toolbox.trySample')}
                      </button>
                    </div>
                    <div className="text-sky-900 dark:text-sky-200 py-0.5">
                      <MathFormula formula={item.expr} className="text-sm" />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'calc' && (
            <div className="p-4 space-y-3">
              {/* Display */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setAngleUnit((u) => (u === 'deg' ? 'rad' : 'deg'))}
                    className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    {angleUnit.toUpperCase()}
                  </button>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                    {errorText ? errorText : 'OK'}
                  </span>
                </div>
                <input
                  type="text"
                  aria-label="Expresión matemática"
                  value={expr}
                  onChange={(e) => setExpr(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      runCalc();
                    }
                  }}
                  placeholder="sin(30) + sqrt(16)"
                  className="w-full bg-transparent text-right font-mono text-sm text-slate-700 dark:text-slate-200 focus:outline-none"
                />
                <div
                  data-testid="calc-result"
                  className="text-right font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white truncate"
                >
                  {resultText}
                </div>
              </div>

              {/* Scientific Keypad */}
              <div className="grid grid-cols-5 gap-1.5 font-mono text-xs font-bold">
                {[
                  { label: 'sin', val: 'sin(' },
                  { label: 'cos', val: 'cos(' },
                  { label: 'tan', val: 'tan(' },
                  { label: '√', val: 'sqrt(' },
                  { label: 'π', val: 'pi' },
                  { label: '(', val: '(' },
                  { label: ')', val: ')' },
                  { label: 'xʸ', val: '^' },
                  { label: 'C', action: 'clear' },
                  { label: '⌫', action: 'back' },
                  { label: '7', val: '7' },
                  { label: '8', val: '8' },
                  { label: '9', val: '9' },
                  { label: '÷', val: '/' },
                  { label: 'log', val: 'log(' },
                  { label: '4', val: '4' },
                  { label: '5', val: '5' },
                  { label: '6', val: '6' },
                  { label: '×', val: '*' },
                  { label: 'ln', val: 'ln(' },
                  { label: '1', val: '1' },
                  { label: '2', val: '2' },
                  { label: '3', val: '3' },
                  { label: '−', val: '-' },
                  { label: 'Ans', action: 'ans' },
                  { label: '0', val: '0' },
                  { label: '.', val: '.' },
                  { label: '+', val: '+' },
                  { label: '=', action: 'eval', span: true },
                ].map((k) => (
                  <button
                    key={k.label}
                    type="button"
                    onClick={() => {
                      if (k.action === 'clear') {
                        setExpr('');
                        setResultText('0');
                        setErrorText(null);
                      } else if (k.action === 'back') {
                        setExpr((prev) => prev.slice(0, -1));
                      } else if (k.action === 'ans') {
                        appendToken(resultText);
                      } else if (k.action === 'eval') {
                        runCalc();
                      } else if (k.val) {
                        appendToken(k.val);
                      }
                    }}
                    className={`py-2.5 rounded-lg transition-colors cursor-pointer ${
                      k.span
                        ? 'col-span-2 bg-sky-600 hover:bg-sky-700 text-white'
                        : k.action === 'clear' || k.action === 'back'
                        ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-900/60'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {k.action === 'back' ? (
                      <Delete className="w-3.5 h-3.5 mx-auto" aria-label="Borrar" />
                    ) : (
                      k.label
                    )}
                  </button>
                ))}
              </div>

              {history.length > 0 && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                  {history.map((h, i) => (
                    <button
                      key={`${h.expr}-${i}`}
                      type="button"
                      onClick={() => setExpr(h.expr)}
                      className="w-full flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span className="truncate">{h.expr}</span>
                      <span className="font-bold">= {h.res}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'graph' && <QuickFunctionGrapher theme={theme} />}
          {tab === 'units' && <EngineeringUnitConverter />}
          {tab === 'periodic' && <InteractivePeriodicTable />}
          {tab === 'worksheet' && (
            <div className="p-4 max-h-[65vh] overflow-y-auto">
              <PdfWorksheetGenerator defaultLevel={academicLevel} />
            </div>
          )}
        </aside>
      )}
    </>
  );
}
