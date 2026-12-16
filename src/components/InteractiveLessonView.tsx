import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
  Star,
  StickyNote,
} from 'lucide-react';
import type { InteractiveLesson, LessonWidgetId } from '../data/curriculum';
import { getAcademicLevelMeta } from '../data/academicLevels';
import type { AcademicLevelId } from '../types';
import { FormulaToggle } from './FormulaToggle';
import { FeedbackBanner } from './FeedbackBanner';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';
import { GlossaryText } from './GlossaryText';
import { MathFormula } from './MathFormula';
import { MathText } from './MathText';
import type { NewFailedQuestionInput } from '../services/failedQuestionsService';
import type { SfxType } from '../services/soundEngine';

interface InteractiveLessonViewProps {
  lesson: InteractiveLesson;
  academicLevel?: AcademicLevelId;
  alreadyCompleted: boolean;
  onComplete: (lessonId: string) => { xpAwarded: number; coinsAwarded: number };
  onBack: () => void;
  onLaunchMinigame: () => void;
  onOpenReferences?: () => void;
  isFavorite?: boolean;
  savedNote?: string;
  onToggleFavorite?: () => void;
  onSaveNote?: (content: string) => void;
  onOpenNotebook?: () => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
  hideFallbackNotice?: boolean;
}

function LessonMicroWidget({
  widgetId,
  lang,
}: {
  widgetId: LessonWidgetId;
  lang: 'es' | 'en';
}) {
  const isEn = lang === 'en';
  const [valA, setValA] = useState(
    widgetId === 'ballistic_decomp'
      ? 45
      : widgetId === 'gravity_compare'
      ? 9.81
      : widgetId === 'interference_demo'
      ? 0
      : widgetId === 'ohm_slider'
      ? 350
      : widgetId === 'torque_lever'
      ? 2
      : widgetId === 'vector_sum'
      ? 2
      : widgetId === 'wave_phasor'
      ? 45
      : widgetId === 'fraction_visual'
      ? 3
      : widgetId === 'atom_builder'
      ? 2
      : widgetId === 'gas_piston'
      ? 12
      : widgetId === 'ph_scale'
      ? 7
      : widgetId === 'matrix_scale'
      ? 2
      : 1
  );
  const [valB, setValB] = useState(
    widgetId === 'ohm_slider'
      ? 9
      : widgetId === 'vector_sum'
      ? 3
      : widgetId === 'fraction_visual'
      ? 4
      : widgetId === 'atom_builder'
      ? 1
      : widgetId === 'gas_piston'
      ? 300
      : widgetId === 'matrix_scale'
      ? 1.5
      : 20
  );

  if (widgetId === 'ballistic_decomp') {
    const rad = (valA * Math.PI) / 180;
    const vx = 20 * Math.cos(rad);
    const vy = 20 * Math.sin(rad);
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 150" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <line x1="36" y1="126" x2="290" y2="126" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="36" y1="126" x2="36" y2="18" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          {/* vx */}
          <line x1="36" y1="126" x2={36 + vx * 9} y2="126" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          {/* vy */}
          <line x1="36" y1="126" x2="36" y2={126 - vy * 5} stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          {/* Resultant */}
          <line x1="36" y1="126" x2={36 + vx * 9} y2={126 - vy * 5} stroke="#10B981" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx={36 + vx * 9} cy={126 - vy * 5} r="5" fill="#10B981" />
          <text x="190" y="34" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
            vₓ = {vx.toFixed(1)} m/s
          </text>
          <text x="190" y="54" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#D97706" fontWeight="700">
            vᵧ = {vy.toFixed(1)} m/s
          </text>
        </svg>
        <div className="flex items-center gap-4">
          <label htmlFor="micro-angle" className="text-xs font-semibold whitespace-nowrap">
            {isEn ? 'Angle θ:' : 'Ángulo θ:'}{' '}
            <span className="font-mono text-sky-600 dark:text-sky-400">{valA}°</span>
          </label>
          <input
            id="micro-angle"
            type="range"
            min={5}
            max={85}
            value={valA}
            onChange={(e) => setValA(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    );
  }

  if (widgetId === 'gravity_compare') {
    const v0 = 18;
    const hMax = ((v0 * Math.SQRT1_2) ** 2) / (2 * valA);
    const range = (v0 * v0) / valA;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { name: isEn ? 'Earth' : 'Tierra', g: 9.81 },
            { name: isEn ? 'Mars' : 'Marte', g: 3.72 },
            { name: isEn ? 'Moon' : 'Luna', g: 1.62 },
          ].map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setValA(p.g)}
              className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                valA === p.g
                  ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {p.name} ({p.g})
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4 font-mono text-sm">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Max height (v₀=18, 45°)' : 'Altura máx. (v₀=18, 45°)'}
            </p>
            <p className="text-lg font-extrabold text-sky-700 dark:text-sky-400">{hMax.toFixed(1)} m</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn ? 'Horizontal range' : 'Alcance horizontal'}
            </p>
            <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">{range.toFixed(1)} m</p>
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'interference_demo') {
    const phi = (valA * Math.PI) / 180;
    const pts = (fn: (x: number) => number) =>
      Array.from({ length: 65 }, (_, i) => {
        const xNorm = i / 64;
        const px = 14 + xNorm * 292;
        const py = 72 - fn(xNorm) * 26;
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      }).join(' ');

    const p1 = pts((x) => Math.sin(2 * Math.PI * 2 * x));
    const p2 = pts((x) => Math.sin(2 * Math.PI * 2 * x + phi));
    const pSum = pts((x) => Math.sin(2 * Math.PI * 2 * x) + Math.sin(2 * Math.PI * 2 * x + phi));
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <line x1="14" y1="72" x2="306" y2="72" stroke="currentColor" strokeOpacity="0.2" />
          <path d={p1} fill="none" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 4" />
          <path d={p2} fill="none" stroke="#10B981" strokeWidth="2" strokeOpacity="0.8" />
          <path d={pSum} fill="none" stroke={valA === 180 ? '#10B981' : '#EF4444'} strokeWidth="3" />
        </svg>
        <div className="flex items-center gap-4">
          <label htmlFor="micro-phi" className="text-xs font-semibold whitespace-nowrap">
            {isEn ? 'Phase shift φ:' : 'Desfase φ:'}{' '}
            <span className="font-mono text-emerald-600 dark:text-emerald-400">{valA}°</span>
          </label>
          <input
            id="micro-phi"
            type="range"
            min={0}
            max={180}
            step={15}
            value={valA}
            onChange={(e) => setValA(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    );
  }

  if (widgetId === 'ohm_slider') {
    const iMa = Math.max(0, ((valB - 2) / Math.max(10, valA)) * 1000);
    const status =
      iMa > 30
        ? isEn
          ? 'LED burns out!'
          : '¡Quema el LED!'
        : iMa >= 15
          ? isEn
            ? 'Optimal range'
            : 'Zona óptima'
          : isEn
            ? 'Dim glow'
            : 'Brillo débil';
    return (
      <div className="space-y-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4">
        <div className="flex items-center justify-between font-mono">
          <span className="text-xs text-slate-600 dark:text-slate-300">
            {isEn ? 'Current (2 V LED)' : 'Corriente (LED 2 V)'}
          </span>
          <span
            className={`text-lg font-extrabold ${
              iMa > 30 ? 'text-rose-600' : iMa >= 15 ? 'text-emerald-600' : 'text-amber-600'
            }`}
          >
            {iMa.toFixed(1)} mA · {status}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-v" className="text-xs font-semibold block mb-1">
              {isEn ? 'Voltage:' : 'Voltaje:'} {valB} V
            </label>
            <input
              id="micro-v"
              type="range"
              min={3}
              max={12}
              value={valB}
              onChange={(e) => setValB(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="micro-r" className="text-xs font-semibold block mb-1">
              {isEn ? 'Resistance:' : 'Resistencia:'} {valA} Ω
            </label>
            <input
              id="micro-r"
              type="range"
              min={100}
              max={800}
              step={10}
              value={valA}
              onChange={(e) => setValA(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'torque_lever') {
    const leftM = 6 * 2; // 12 kg·m
    const rightM = 3 * valA;
    const tilt = Math.max(-14, Math.min(14, (rightM - leftM) * 1.4));
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 130" className="w-full h-32 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <polygon points="160,72 142,114 178,114" fill="#64748B" />
          <g transform={`translate(160, 72) rotate(${tilt})`}>
            <line x1="-120" y1="0" x2="120" y2="0" stroke={leftM === rightM ? '#10B981' : '#334155'} strokeWidth="6" strokeLinecap="round" />
            <rect x="-62" y="-30" width="28" height="28" rx="4" fill="#0284C7" />
            <text x="-48" y="-12" textAnchor="middle" fontSize="10" fill="white" fontFamily="IBM Plex Mono, monospace" fontWeight="700">6kg</text>
            <rect x={valA * 22 - 12} y="-24" width="24" height="22" rx="4" fill="#F43F5E" />
            <text x={valA * 22} y="-10" textAnchor="middle" fontSize="10" fill="white" fontFamily="IBM Plex Mono, monospace" fontWeight="700">3kg</text>
          </g>
        </svg>
        <div className="flex items-center justify-between gap-4 text-xs font-mono">
          <span>{isEn ? 'M_left = 12 kg·m' : 'M_izq = 12 kg·m'}</span>
          <span className={leftM === rightM ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
            {isEn ? 'M_right' : 'M_der'} = 3 × {valA}m = {rightM} kg·m
          </span>
        </div>
        <input
          aria-label={isEn ? 'Right weight distance' : 'Distancia del peso derecho'}
          type="range"
          min={1}
          max={5}
          step={1}
          value={valA}
          onChange={(e) => setValA(Number(e.target.value))}
          className="w-full"
        />
      </div>
    );
  }

  if (widgetId === 'vector_sum') {
    const ax = 3;
    const ay = 1;
    const rx = ax + valA;
    const ry = ay + valB;
    const mag = Math.hypot(rx, ry);
    return (
      <div className="space-y-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-sm">
          <span className="text-sky-700 dark:text-sky-400 font-bold">A = (3, 1)</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-bold">B = ({valA}, {valB})</span>
          <span className="text-indigo-700 dark:text-indigo-400 font-bold">
            R = ({rx}, {ry}) · |R| = {mag.toFixed(2)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-bx" className="text-xs font-semibold block mb-1">Bₓ: {valA}</label>
            <input id="micro-bx" type="range" min={-4} max={4} value={valA} onChange={(e) => setValA(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label htmlFor="micro-by" className="text-xs font-semibold block mb-1">Bᵧ: {valB}</label>
            <input id="micro-by" type="range" min={-4} max={4} value={valB} onChange={(e) => setValB(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'wave_phasor') {
    const rad = (valA * Math.PI) / 180;
    const cx = 80;
    const cy = 72;
    const r = 46;
    const px = cx + Math.cos(rad) * r;
    const py = cy - Math.sin(rad) * r;
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <line x1={cx - r - 8} y1={cy} x2={cx + r + 8} y2={cy} stroke="currentColor" strokeOpacity="0.2" />
          <line x1={cx} y1={cy - r - 8} x2={cx} y2={cy + r + 8} stroke="currentColor" strokeOpacity="0.2" />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#10B981" strokeWidth="3" />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="3" />
          <circle cx={px} cy={py} r="5" fill="#10B981" />
          <text x="165" y="60" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#D97706" fontWeight="700">
            {isEn ? 'sin' : 'sen'}({valA}°) = {Math.sin(rad).toFixed(2)}
          </text>
          <text x="165" y="88" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
            cos({valA}°) = {Math.cos(rad).toFixed(2)}
          </text>
        </svg>
        <input
          aria-label={isEn ? 'Unit circle angle' : 'Ángulo del círculo unitario'}
          type="range"
          min={0}
          max={360}
          step={15}
          value={valA}
          onChange={(e) => setValA(Number(e.target.value))}
          className="w-full"
        />
      </div>
    );
  }

  if (widgetId === 'fraction_visual') {
    const den = Math.max(2, Math.min(8, Math.round(valB)));
    const num = Math.max(1, Math.min(den, Math.round(valA)));
    const pct = Math.round((num / den) * 100);
    const cx = 82;
    const cy = 72;
    const r = 52;
    const slices = Array.from({ length: den }, (_, i) => {
      const a1 = (i / den) * Math.PI * 2 - Math.PI / 2;
      const a2 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const x1 = cx + Math.cos(a1) * r;
      const y1 = cy + Math.sin(a1) * r;
      const x2 = cx + Math.cos(a2) * r;
      const y2 = cy + Math.sin(a2) * r;
      const largeArc = a2 - a1 > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
      return { d, active: i < num };
    });
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          {slices.map((s, idx) => (
            <path
              key={idx}
              d={s.d}
              fill={s.active ? '#0284C7' : '#CBD5E1'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          ))}
          <text x="172" y="64" fontSize="22" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="800">
            {num} / {den}
          </text>
          <text x="172" y="92" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#059669" fontWeight="700">
            = {pct}% ({(num / den).toFixed(2)})
          </text>
        </svg>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-num" className="text-xs font-semibold block mb-1">
              {isEn ? 'Selected parts:' : 'Partes elegidas:'} {num}
            </label>
            <input
              id="micro-num"
              type="range"
              min={1}
              max={den}
              value={num}
              onChange={(e) => setValA(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="micro-den" className="text-xs font-semibold block mb-1">
              {isEn ? 'Total slices:' : 'Total de porciones:'} {den}
            </label>
            <input
              id="micro-den"
              type="range"
              min={2}
              max={8}
              value={den}
              onChange={(e) => {
                const nextDen = Number(e.target.value);
                setValB(nextDen);
                if (valA > nextDen) setValA(nextDen);
              }}
              className="w-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'atom_builder') {
    const hCount = Math.max(0, Math.min(4, Math.round(valA)));
    const oCount = Math.max(0, Math.min(2, Math.round(valB)));
    const formulaLabel =
      hCount === 2 && oCount === 1
        ? isEn
          ? 'H₂O (Stable water ✓)'
          : 'H₂O (Agua estable ✓)'
        : hCount === 2 && oCount === 2
        ? isEn
          ? 'H₂O₂ (Hydrogen peroxide ✓)'
          : 'H₂O₂ (Agua oxigenada ✓)'
        : hCount === 0 && oCount === 2
        ? isEn
          ? 'O₂ (Molecular oxygen ✓)'
          : 'O₂ (Oxígeno molecular ✓)'
        : `${hCount > 0 ? `H${hCount > 1 ? hCount : ''}` : ''}${oCount > 0 ? `O${oCount > 1 ? oCount : ''}` : ''} (${isEn ? 'Unstable' : 'Inestable'})`;
    const stable = (hCount === 2 && oCount === 1) || (hCount === 2 && oCount === 2) || (hCount === 0 && oCount === 2);
    return (
      <div className="space-y-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {Array.from({ length: hCount }).map((_, i) => (
              <span key={`h-${i}`} className="w-8 h-8 rounded-full bg-sky-600 text-white font-mono text-xs font-extrabold flex items-center justify-center">
                H
              </span>
            ))}
            {Array.from({ length: oCount }).map((_, i) => (
              <span key={`o-${i}`} className="w-10 h-10 rounded-full bg-rose-600 text-white font-mono text-sm font-extrabold flex items-center justify-center">
                O
              </span>
            ))}
          </div>
          <span className={`font-mono text-xs sm:text-sm font-bold ${stable ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {formulaLabel}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-h" className="text-xs font-semibold block mb-1">
              {isEn ? 'Hydrogen atoms (H):' : 'Átomos de Hidrógeno (H):'} {hCount}
            </label>
            <input id="micro-h" type="range" min={0} max={4} value={hCount} onChange={(e) => setValA(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label htmlFor="micro-o" className="text-xs font-semibold block mb-1">
              {isEn ? 'Oxygen atoms (O):' : 'Átomos de Oxígeno (O):'} {oCount}
            </label>
            <input id="micro-o" type="range" min={0} max={2} value={oCount} onChange={(e) => setValB(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'gas_piston') {
    const vol = Math.max(4, Math.min(24, valA));
    const temp = Math.max(200, Math.min(600, valB));
    const pressure = (1 * 0.0821 * temp) / vol;
    const pistonY = 124 - ((vol - 4) / 20) * 84;
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <rect x="34" y="24" width="110" height="106" fill="none" stroke="#64748B" strokeWidth="3" />
          <rect x="36" y={pistonY - 12} width="106" height="12" fill="#475569" />
          <line x1="89" y1="8" x2="89" y2={pistonY - 12} stroke="#94A3B8" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={52 + (i % 3) * 34}
              cy={pistonY + 12 + Math.floor(i / 3) * ((126 - pistonY) * 0.4)}
              r="4.5"
              fill={temp > 420 ? '#EF4444' : temp < 260 ? '#38BDF8' : '#10B981'}
            />
          ))}
          <text x="166" y="54" fontSize="15" fontFamily="IBM Plex Mono, monospace" fill="#EA580C" fontWeight="800">
            P = {pressure.toFixed(2)} atm
          </text>
          <text x="166" y="78" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
            V = {vol} L  ·  T = {temp} K
          </text>
          <text x="166" y="102" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#64748B">
            n = 1.0 mol (PV = nRT)
          </text>
        </svg>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-vol" className="text-xs font-semibold block mb-1">
              {isEn ? 'Volume V:' : 'Volumen V:'} {vol} L
            </label>
            <input id="micro-vol" type="range" min={4} max={24} value={vol} onChange={(e) => setValA(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label htmlFor="micro-temp" className="text-xs font-semibold block mb-1">
              {isEn ? 'Temperature T:' : 'Temperatura T:'} {temp} K
            </label>
            <input id="micro-temp" type="range" min={200} max={600} step={20} value={temp} onChange={(e) => setValB(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'ph_scale') {
    const ph = Math.max(0, Math.min(14, Math.round(valA)));
    const examples: Record<number, string> = isEn
      ? {
          0: 'Battery acid',
          1: 'Gastric acid',
          2: 'Lemon juice',
          3: 'Vinegar',
          4: 'Tomato',
          5: 'Black coffee',
          6: 'Milk',
          7: 'Pure water (Neutral)',
          8: 'Seawater',
          9: 'Baking soda',
          10: 'Milk of magnesia',
          11: 'Household ammonia',
          12: 'Soapy water',
          13: 'Dilute bleach',
          14: 'Caustic soda (NaOH)',
        }
      : {
          0: 'Ácido de batería',
          1: 'Ácido gástrico',
          2: 'Zumo de limón',
          3: 'Vinagre',
          4: 'Tomate',
          5: 'Café negro',
          6: 'Leche',
          7: 'Agua pura (Neutra)',
          8: 'Agua de mar',
          9: 'Bicarbonato',
          10: 'Leche de magnesia',
          11: 'Amoníaco doméstico',
          12: 'Agua jabonosa',
          13: 'Lejía diluida',
          14: 'Sosa cáustica (NaOH)',
        };
    const nature =
      ph < 7
        ? isEn
          ? 'Acidic'
          : 'Ácido'
        : ph === 7
          ? isEn
            ? 'Neutral'
            : 'Neutro'
          : isEn
            ? 'Basic / Alkaline'
            : 'Básico / Alcalino';
    return (
      <div className="space-y-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4">
        <div
          className="h-4 rounded-full w-full"
          style={{
            background:
              'linear-gradient(90deg, #DC2626 0%, #F97316 25%, #EAB308 42%, #10B981 50%, #0EA5E9 70%, #4F46E5 88%, #7C3AED 100%)',
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-sm">
          <span className="font-extrabold text-slate-900 dark:text-white">
            pH = {ph} ({nature})
          </span>
          <span className="text-teal-700 dark:text-teal-300 font-bold">
            {examples[ph]} · [H₃O⁺] = 10⁻{ph} M
          </span>
        </div>
        <input
          aria-label={isEn ? 'pH Scale' : 'Escala de pH'}
          type="range"
          min={0}
          max={14}
          step={1}
          value={ph}
          onChange={(e) => setValA(Number(e.target.value))}
          className="w-full"
        />
      </div>
    );
  }

  if (widgetId === 'matrix_scale') {
    const a = valA;
    const d = valB;
    const det = a * d;
    const ox = 46;
    const oy = 120;
    const u = 26;
    return (
      <div className="space-y-3">
        <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
          <line x1={ox} y1="16" x2={ox} y2={oy + 8} stroke="currentColor" strokeOpacity="0.25" />
          <line x1="20" y1={oy} x2="290" y2={oy} stroke="currentColor" strokeOpacity="0.25" />
          {/* Original unit square */}
          <rect x={ox} y={oy - u} width={u} height={u} fill="rgba(148,163,184,0.35)" stroke="#64748B" strokeDasharray="3 3" />
          {/* Transformed rectangle */}
          <rect x={ox} y={oy - u * d} width={u * a} height={u * d} fill="rgba(14,165,233,0.32)" stroke="#0284C7" strokeWidth="2.5" />
          <text x="176" y="54" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="800">
            det(A) = {a.toFixed(1)} × {d.toFixed(1)} = {det.toFixed(2)}
          </text>
          <text x="176" y="78" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#059669" fontWeight="700">
            {isEn ? 'Area factor' : 'Factor de área'} = ×{det.toFixed(2)}
          </text>
        </svg>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="micro-ma" className="text-xs font-semibold block mb-1">
              {isEn ? 'X-axis scale (a):' : 'Escala eje X (a):'} {a.toFixed(1)}
            </label>
            <input id="micro-ma" type="range" min={0.5} max={3} step={0.5} value={a} onChange={(e) => setValA(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label htmlFor="micro-md" className="text-xs font-semibold block mb-1">
              {isEn ? 'Y-axis scale (d):' : 'Escala eje Y (d):'} {d.toFixed(1)}
            </label>
            <input id="micro-md" type="range" min={0.5} max={3} step={0.5} value={d} onChange={(e) => setValB(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
    );
  }

  // slope_tangent: f(x) = -x^2 + 4x, x in [0, 4]
  const xVal = valA;
  const yVal = -(xVal * xVal) + 4 * xVal;
  const slope = -2 * xVal + 4;
  const toX = (x: number) => 36 + x * 62;
  const toY = (y: number) => 124 - y * 22;
  const curvePath = Array.from({ length: 41 }, (_, i) => {
    const x = i * 0.1;
    const y = -(x * x) + 4 * x;
    return `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`;
  }).join(' ');
  const tx1 = xVal - 0.8;
  const ty1 = yVal + slope * -0.8;
  const tx2 = xVal + 0.8;
  const ty2 = yVal + slope * 0.8;

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 320 144" className="w-full h-36 rounded-xl bg-slate-100 dark:bg-slate-800/80">
        <line x1="24" y1="124" x2="296" y2="124" stroke="currentColor" strokeOpacity="0.25" />
        <path d={curvePath} fill="none" stroke="#0284C7" strokeWidth="3" />
        <line x1={toX(tx1)} y1={toY(ty1)} x2={toX(tx2)} y2={toY(ty2)} stroke="#10B981" strokeWidth="3" />
        <circle cx={toX(xVal)} cy={toY(yVal)} r="5.5" fill="#F59E0B" />
        <text x="195" y="28" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#059669" fontWeight="700">
          f′({xVal.toFixed(1)}) = {slope.toFixed(1)}
        </text>
      </svg>
      <div className="flex items-center gap-4">
        <label htmlFor="micro-x" className="text-xs font-semibold whitespace-nowrap">
          {isEn ? 'Point x =' : 'Punto x ='}{' '}
          <span className="font-mono text-sky-600 dark:text-sky-400">{xVal.toFixed(1)}</span>
        </label>
        <input
          id="micro-x"
          type="range"
          min={0}
          max={4}
          step={0.5}
          value={xVal}
          onChange={(e) => setValA(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}

export function InteractiveLessonView({
  lesson,
  academicLevel = 'secundaria',
  alreadyCompleted,
  onComplete,
  onBack,
  onLaunchMinigame,
  onOpenReferences,
  isFavorite = false,
  savedNote = '',
  onToggleFavorite,
  onSaveNote,
  onOpenNotebook,
  onRecordFailedQuestion,
  onPlaySfx,
  hideFallbackNotice = false,
}: InteractiveLessonViewProps) {
  const { lang, t, stageText } = useLanguage();
  const levelMeta = getAcademicLevelMeta(academicLevel);
  const localizedStage = stageText(academicLevel);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completedReward, setCompletedReward] = useState<{ xpAwarded: number; coinsAwarded: number } | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(savedNote);
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  useEffect(() => {
    setNoteDraft(savedNote);
  }, [savedNote, lesson.id]);

  const allCorrect = lesson.questions.every((q) => answers[q.id] === q.correctIndex);

  const handleSelectAnswer = (qId: string, idx: number) => {
    const q = lesson.questions.find((item) => item.id === qId);
    if (q) {
      if (idx === q.correctIndex) {
        onPlaySfx?.('correct');
      } else {
        onPlaySfx?.('wrong');
        onRecordFailedQuestion?.({
          id: `lesson:${lesson.id}:${q.id}`,
          source: 'lesson',
          topic: lesson.title,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          formula: lesson.formula,
        });
      }
    }
    const next = { ...answers, [qId]: idx };
    setAnswers(next);
    const solvedNow = lesson.questions.every((item) => next[item.id] === item.correctIndex);
    if (solvedNow && !completedReward) {
      const reward = onComplete(lesson.id);
      setCompletedReward(reward);
    }
  };

  const handleSaveNoteSubmit = () => {
    onSaveNote?.(noteDraft);
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t('common.back')}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {!hideFallbackNotice && <ContentFallbackNotice />}
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {lesson.durationMin} min · {localizedStage.shortLabel} ·{' '}
            {alreadyCompleted || completedReward ? t('common.completed') : t('courses.subtopicLabel')}
          </span>

          {onToggleFavorite && (
            <button
              type="button"
              data-testid="lesson-favorite-btn"
              onClick={onToggleFavorite}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-amber-400'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-400 text-amber-500' : ''}`} />
              <span>{isFavorite ? t('courses.saved') : t('courses.favorite')}</span>
            </button>
          )}

          {onSaveNote && (
            <button
              type="button"
              data-testid="lesson-note-toggle-btn"
              onClick={() => setNoteOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                savedNote || noteOpen
                  ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5" />
              <span>{savedNote ? t('exams.viewNote') : t('courses.personalNote')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible inline personal study note */}
      {noteOpen && onSaveNote && (
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/50 dark:bg-indigo-950/30 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              {t('courses.personalNote')}
            </span>
            {onOpenNotebook && (
              <button
                type="button"
                onClick={onOpenNotebook}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {t('courses.myNotebook')}
              </button>
            )}
          </div>
          <textarea
            rows={3}
            data-testid="lesson-note-textarea"
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            placeholder={t('courses.notePlaceholder')}
            className="w-full rounded-xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              {noteSavedToast ? t('courses.noteSaved') : ''}
            </span>
            <button
              type="button"
              data-testid="lesson-note-save-btn"
              onClick={handleSaveNoteSubmit}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              {t('courses.saveNote')}
            </button>
          </div>
        </div>
      )}

      {/* Step 1: Visual Concept + Worked Example + Interactive Micro-Widget */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {lesson.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <GlossaryText text={lesson.summary} />
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {t('glossary.hint')}
          </p>
        </div>

        <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
          {lesson.conceptSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400 mt-0.5">
                0{i + 1}.
              </span>
              <p className="leading-relaxed">
                <GlossaryText text={step} />
              </p>
            </div>
          ))}
        </div>

        {/* Worked Example */}
        {lesson.workedExample && (
          <div
            data-testid="lesson-worked-example"
            className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t('courses.workedExample')}</span>
            </div>
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
              <MathText text={lesson.workedExample.problem} />
            </p>
            <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-decimal list-inside">
              {lesson.workedExample.steps.map((st, idx) => (
                <li key={idx} className="leading-relaxed">
                  <MathText text={st} />
                </li>
              ))}
            </ol>
            <div className="pt-2 border-t border-emerald-200/70 dark:border-emerald-900/60 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
              {t('courses.finalResult')}: <MathText text={lesson.workedExample.answer} />
            </div>
          </div>
        )}

        <div className="pt-2 space-y-2.5">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <MathText text={lesson.widgetPrompt} />
          </p>
          <LessonMicroWidget widgetId={lesson.widgetId} lang={lang} />
        </div>

        {levelMeta.showFormulas ? (
          <FormulaToggle formula={lesson.formula} />
        ) : (
          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center gap-2">
            <span className="font-bold">{lang === 'en' ? 'Key idea:' : 'Idea clave:'}</span>
            <MathFormula formula={lesson.formula} className="text-amber-950 dark:text-amber-100" />
          </div>
        )}
      </div>

      {/* Step 2: Quick Comprehension Check Questions */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {t('courses.interactiveCheck')}
        </h3>

        {lesson.questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isRight = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-xs"
            >
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {qIdx + 1}. <MathText text={q.prompt} />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const selected = picked === oIdx;
                  const correct = oIdx === q.correctIndex;
                  let style =
                    'border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-800 dark:text-slate-100';
                  if (selected && correct) {
                    style =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100';
                  } else if (selected && !correct) {
                    style =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100';
                  }
                  return (
                    <button
                      key={`${q.id}-${oIdx}`}
                      type="button"
                      data-testid={`lesson-q-${qIdx}-opt-${oIdx}`}
                      onClick={() => handleSelectAnswer(q.id, oIdx)}
                      className={`text-left px-3.5 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${style}`}
                    >
                      <MathText text={opt} />
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isRight
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  <MathText text={q.explanation} />
                </p>
              )}
            </div>
          );
        })}
      </div>

      {allCorrect && (
        <FeedbackBanner
          tone="success"
          title={t('courses.lessonCompleted')}
          explanation={
            completedReward
              ? `+${completedReward.xpAwarded} ${t('common.xp')} · +${completedReward.coinsAwarded} ${t('common.coins')}`
              : t('courses.goToLab')
          }
          xpAwarded={completedReward?.xpAwarded}
          nextLabel={t('courses.goToLab')}
          onNext={onLaunchMinigame}
        />
      )}

      {!allCorrect && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onLaunchMinigame}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{t('courses.goToLab')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Discrete Academic Source Citation */}
      <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <BookOpenCheck className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span>
            {t('courses.referenceLabel')} {lesson.sourceTag ?? 'OpenStax / MIT OCW'}
          </span>
        </span>
        {onOpenReferences && (
          <button
            type="button"
            onClick={onOpenReferences}
            className="font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            {t('courses.viewSources')}
          </button>
        )}
      </div>
    </div>
  );
}
