import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Zap } from 'lucide-react';
import {
  computeCircuitMetrics,
  evaluateRcAtTime,
  type CircuitTopology,
} from './labsEngines';
import { MathFormula } from '../../components/MathFormula';
import { useLanguage } from '../../context/LanguageContext';

export function CircuitsOscilloscopeLab() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [topology, setTopology] = useState<CircuitTopology>('series');
  const [voltageV, setVoltageV] = useState(12);
  const [r1Ohm, setR1Ohm] = useState(220);
  const [r2Ohm, setR2Ohm] = useState(330);
  const [capacitanceUf, setCapacitanceUf] = useState(470);
  const [rcCharging, setRcCharging] = useState(true);
  const [phase, setPhase] = useState(0);

  const scopeRef = useRef<HTMLCanvasElement | null>(null);

  const metrics = useMemo(
    () =>
      computeCircuitMetrics({
        topology,
        voltageV,
        r1Ohm,
        r2Ohm,
        capacitanceUf,
      }),
    [topology, voltageV, r1Ohm, r2Ohm, capacitanceUf]
  );

  // Animate electrons + live oscilloscope canvas
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const electronSpeed = Math.min(260, Math.max(12, metrics.totalCurrentA * 900));
      setPhase((p) => (p + dt * electronSpeed) % 1000);

      const canvas = scopeRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#090D16';
          ctx.fillRect(0, 0, w, h);

          // Oscilloscope graticule grid
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.14)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx <= 8; gx++) {
            const x = (gx / 8) * w;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
          for (let gy = 0; gy <= 4; gy++) {
            const y = (gy / 4) * h;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }

          const padY = 24;
          const plotH = h - padY * 2;
          const maxV = 24;

          if (topology === 'rc') {
            // Plot V_C(t) in bright cyan and V_R(t) in amber across 5*tau
            const tSpan = Math.max(0.01, metrics.tauSec * 5);
            const tCursor = ((now / 1000) % 4) / 4; // scrolling scan dot

            // V_C(t)
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            for (let px = 0; px < w; px++) {
              const t = (px / w) * tSpan;
              const { vCap } = evaluateRcAtTime(voltageV, r1Ohm, capacitanceUf, t, rcCharging);
              const py = h - padY - (Math.max(0, vCap) / maxV) * plotH;
              if (px === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();

            // I(t) scaled nicely in emerald
            ctx.strokeStyle = '#10B981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            const iPeak = Math.max(0.001, voltageV / r1Ohm);
            for (let px = 0; px < w; px++) {
              const t = (px / w) * tSpan;
              const { currentA } = evaluateRcAtTime(voltageV, r1Ohm, capacitanceUf, t, rcCharging);
              const py = h - padY - (Math.abs(currentA) / iPeak) * plotH * 0.8;
              if (px === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();

            // Live cursor dot on V_C(t)
            const cx = tCursor * w;
            const { vCap } = evaluateRcAtTime(voltageV, r1Ohm, capacitanceUf, tCursor * tSpan, rcCharging);
            const cy = h - padY - (Math.max(0, vCap) / maxV) * plotH;
            ctx.fillStyle = '#F8FAFC';
            ctx.beginPath();
            ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // DC steady-state CH1 (V1) and CH2 (V2) with tiny realistic noise ripple
            const drawChannel = (volts: number, color: string, offsetPhase: number) => {
              ctx.strokeStyle = color;
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              for (let px = 0; px < w; px++) {
                const ripple = Math.sin(px * 0.08 + now * 0.006 + offsetPhase) * 0.12;
                const vVal = Math.max(0, volts + ripple);
                const py = h - padY - (vVal / maxV) * plotH;
                if (px === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();
            };
            drawChannel(metrics.vDrop1V, '#38BDF8', 0);
            drawChannel(metrics.vDrop2V, '#F59E0B', 2.1);
          }

          // Channel legend overlay inside scope
          ctx.font = 'bold 11px monospace';
          ctx.fillStyle = '#38BDF8';
          ctx.fillText(
            topology === 'rc'
              ? `CH1 Vc(t) [${rcCharging ? (isEn ? 'Charge' : 'Carga') : (isEn ? 'Discharge' : 'Descarga')}]`
              : `CH1 V(R1) = ${metrics.vDrop1V.toFixed(2)} V`,
            12,
            18
          );
          ctx.fillStyle = topology === 'rc' ? '#10B981' : '#F59E0B';
          ctx.fillText(
            topology === 'rc'
              ? `CH2 I(t) · τ = ${(metrics.tauSec * 1000).toFixed(1)} ms`
              : `CH2 V(R2) = ${metrics.vDrop2V.toFixed(2)} V`,
            220,
            18
          );
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [topology, voltageV, r1Ohm, r2Ohm, capacitanceUf, rcCharging, metrics, isEn]);

  const electronDots = Array.from({ length: 10 }, (_, i) => ((phase * 0.1 + i * 10) % 100) / 100);

  return (
    <div data-testid="lab-circuits-oscilloscope" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Animated SVG Circuit + Live Oscilloscope */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Zap className="w-4 h-4" />
              {isEn ? 'Live Schematic (electron speed ∝ I)' : 'Esquema en Vivo (velocidad de electrones ∝ I)'}
            </span>
            <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
              I = {(metrics.totalCurrentA * 1000).toFixed(1)} mA
            </span>
          </div>

          <svg viewBox="0 0 460 190" className="w-full h-44 rounded-xl bg-slate-950">
            {/* Main loop wire */}
            <rect
              x="56"
              y="32"
              width="348"
              height="126"
              rx="10"
              fill="none"
              stroke="#334155"
              strokeWidth="4"
            />
            {topology === 'parallel' && (
              <line x1="250" y1="32" x2="250" y2="158" stroke="#334155" strokeWidth="4" />
            )}

            {/* Animated electrons flowing around perimeter */}
            {electronDots.map((u, idx) => {
              // Map u in [0,1) around the rectangle perimeter
              let ex = 56;
              let ey = 32;
              if (u < 0.35) {
                ex = 56 + (u / 0.35) * 348;
                ey = 32;
              } else if (u < 0.5) {
                ex = 404;
                ey = 32 + ((u - 0.35) / 0.15) * 126;
              } else if (u < 0.85) {
                ex = 404 - ((u - 0.5) / 0.35) * 348;
                ey = 158;
              } else {
                ex = 56;
                ey = 158 - ((u - 0.85) / 0.15) * 126;
              }
              return <circle key={idx} cx={ex} cy={ey} r="4" fill="#38BDF8" />;
            })}

            {/* DC Voltage Source */}
            <circle cx="56" cy="95" r="22" fill="#0F172A" stroke="#F59E0B" strokeWidth="3" />
            <text x="56" y="99" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="900">
              {voltageV}V
            </text>

            {/* R1 Component */}
            <rect
              x={topology === 'parallel' ? 216 : 155}
              y={topology === 'parallel' ? 76 : 18}
              width="68"
              height="28"
              rx="6"
              fill="#1E293B"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            <text
              x={topology === 'parallel' ? 250 : 189}
              y={topology === 'parallel' ? 94 : 36}
              textAnchor="middle"
              fill="#E0F2FE"
              fontSize="11"
              fontWeight="800"
            >
              R1 {r1Ohm}Ω
            </text>

            {/* Second component: R2 or Capacitor C */}
            {topology === 'rc' ? (
              <g>
                <rect x="380" y="75" width="48" height="40" fill="#020617" />
                <line x1="386" y1="88" x2="422" y2="88" stroke="#10B981" strokeWidth="4" />
                <line x1="386" y1="102" x2="422" y2="102" stroke="#10B981" strokeWidth="4" />
                <text x="355" y="100" textAnchor="end" fill="#6EE7B7" fontSize="11" fontWeight="800">
                  C={capacitanceUf}μF
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x={topology === 'parallel' ? 370 : 285}
                  y={topology === 'parallel' ? 76 : 18}
                  width="68"
                  height="28"
                  rx="6"
                  fill="#1E293B"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <text
                  x={topology === 'parallel' ? 404 : 319}
                  y={topology === 'parallel' ? 94 : 36}
                  textAnchor="middle"
                  fill="#FEF3C7"
                  fontSize="11"
                  fontWeight="800"
                >
                  R2 {r2Ohm}Ω
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Live Oscilloscope Canvas */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-md">
          <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-emerald-400">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              {isEn ? 'Real-Time Digital Oscilloscope' : 'Osciloscopio Digital en Tiempo Real'}
            </span>
            {topology === 'rc' && (
              <button
                type="button"
                onClick={() => setRcCharging((c) => !c)}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 text-[11px] font-bold cursor-pointer"
              >
                {isEn
                  ? `Toggle: ${rcCharging ? 'Charge → Discharge' : 'Discharge → Charge'}`
                  : `Alternar: ${rcCharging ? 'Carga → Descarga' : 'Descarga → Carga'}`}
              </button>
            )}
          </div>
          <canvas ref={scopeRef} width={560} height={180} className="w-full h-44 block" />
        </div>
      </div>

      {/* Right: Controls + Measurements + KaTeX Formulas */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isEn ? 'Circuit Topology' : 'Topología del Circuito'}
            </span>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {([
                { id: 'series', label: isEn ? 'Series' : 'Serie' },
                { id: 'parallel', label: isEn ? 'Parallel' : 'Paralelo' },
                { id: 'rc', label: isEn ? 'RC Circuit' : 'Circuito RC' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`circuit-mode-${item.id}`}
                  onClick={() => setTopology(item.id)}
                  className={`rounded-xl border py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    topology === item.id
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{isEn ? 'Source voltage (V)' : 'Voltaje fuente (V)'}</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">{voltageV} V</span>
              </div>
              <input
                type="range"
                aria-label={isEn ? 'Source voltage' : 'Voltaje fuente'}
                min={3}
                max={24}
                step={1}
                value={voltageV}
                onChange={(e) => setVoltageV(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{isEn ? 'Resistance R₁' : 'Resistencia R₁'}</span>
                <span className="font-mono text-sky-600 dark:text-sky-400">{r1Ohm} Ω</span>
              </div>
              <input
                type="range"
                aria-label={isEn ? 'Resistance R1' : 'Resistencia R1'}
                min={50}
                max={1000}
                step={10}
                value={r1Ohm}
                onChange={(e) => setR1Ohm(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {topology === 'rc' ? (
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>{isEn ? 'Capacitance (C)' : 'Capacitancia (C)'}</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">{capacitanceUf} μF</span>
                </div>
                <input
                  type="range"
                  aria-label={isEn ? 'Capacitance C' : 'Capacitancia C'}
                  min={50}
                  max={2000}
                  step={50}
                  value={capacitanceUf}
                  onChange={(e) => setCapacitanceUf(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>{isEn ? 'Resistance R₂' : 'Resistencia R₂'}</span>
                  <span className="font-mono text-amber-600 dark:text-amber-400">{r2Ohm} Ω</span>
                </div>
                <input
                  type="range"
                  aria-label={isEn ? 'Resistance R2' : 'Resistencia R2'}
                  min={50}
                  max={1000}
                  step={10}
                  value={r2Ohm}
                  onChange={(e) => setR2Ohm(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            )}
          </div>

          {/* Telemetry Readouts */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-bold text-slate-500">
                {topology === 'rc'
                  ? (isEn ? 'Time constant τ' : 'Constante de tiempo τ')
                  : (isEn ? 'Equivalent Req' : 'Resistencia Req')}
              </div>
              <div className="font-mono text-base font-black text-slate-900 dark:text-white">
                {topology === 'rc'
                  ? `${(metrics.tauSec * 1000).toFixed(1)} ms`
                  : `${metrics.rEqOhm.toFixed(1)} Ω`}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-bold text-slate-500">
                {topology === 'rc'
                  ? (isEn ? 'Peak current I₀' : 'Corriente pico I₀')
                  : (isEn ? 'Power dissipated' : 'Potencia disipada')}
              </div>
              <div className="font-mono text-base font-black text-emerald-600 dark:text-emerald-400">
                {topology === 'rc'
                  ? `${(metrics.totalCurrentA * 1000).toFixed(1)} mA`
                  : `${metrics.powerW.toFixed(2)} W`}
              </div>
            </div>
          </div>
        </div>

        {/* KaTeX Equations Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-5 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isEn ? 'Circuit Laws' : 'Leyes del Circuito'}
          </p>
          {topology === 'series' && (
            <MathFormula
              displayMode
              formula="R_{\text{eq}} = R_1 + R_2 \quad ; \quad I = \frac{V}{R_{\text{eq}}} \quad ; \quad V_k = I R_k"
            />
          )}
          {topology === 'parallel' && (
            <MathFormula
              displayMode
              formula="\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} \quad ; \quad I_{\text{tot}} = \frac{V}{R_1} + \frac{V}{R_2}"
            />
          )}
          {topology === 'rc' && (
            <MathFormula
              displayMode
              formula="\tau = R_1 C \quad ; \quad V_C(t) = V\!\left(1 - e^{-t/\tau}\right)"
            />
          )}
        </div>
      </div>
    </div>
  );
}
