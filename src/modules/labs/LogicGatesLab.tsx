import { useMemo, useState } from 'react';
import { Cpu, Lightbulb } from 'lucide-react';
import {
  LOGIC_GATE_TYPES,
  buildTruthTable,
  evaluateLogicGate,
  gateToLatex,
  type LogicGateType,
} from './labsEngines';
import { MathFormula } from '../../components/MathFormula';
import { useLanguage } from '../../context/LanguageContext';

function GateShape({ x, y, gate }: { x: number; y: number; gate: LogicGateType }) {
  const isInverted = gate === 'NOT' || gate === 'NAND' || gate === 'NOR';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="-34"
        y="-24"
        width="68"
        height="48"
        rx="12"
        fill="#1E293B"
        stroke="#38BDF8"
        strokeWidth="2.5"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill="#F8FAFC"
        fontSize="13"
        fontWeight="900"
        fontFamily="monospace"
      >
        {gate}
      </text>
      {isInverted && (
        <circle cx="38" cy="0" r="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
      )}
    </g>
  );
}

export function LogicGatesLab() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [gate1, setGate1] = useState<LogicGateType>('XOR');
  const [chained, setChained] = useState(false);
  const [gate2, setGate2] = useState<LogicGateType>('AND');
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);
  const [inputC, setInputC] = useState<0 | 1>(1);

  const midOut = evaluateLogicGate(gate1, inputA, inputB);
  const finalOut = chained ? evaluateLogicGate(gate2, midOut, inputC) : midOut;

  const truthTable = useMemo(
    () => buildTruthTable(gate1, chained, gate2),
    [gate1, chained, gate2]
  );

  const booleanLatex = useMemo(() => {
    const stage1 = gateToLatex(gate1, 'A', 'B');
    if (!chained) return `Q = ${stage1}`;
    return `Q = ${gateToLatex(gate2, `(${stage1})`, 'C')}`;
  }, [gate1, chained, gate2]);

  const wireColor = (val: 0 | 1) => (val === 1 ? '#10B981' : '#475569');

  return (
    <div data-testid="lab-logic-gates" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Interactive Circuit Diagram & Switches */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Cpu className="w-4 h-4" />
              {isEn ? 'Interactive Digital Workbench' : 'Banco Digital Interactivo'}
            </span>
            <button
              type="button"
              data-testid="logic-chain-toggle"
              onClick={() => setChained((c) => !c)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                chained
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {chained
                ? (isEn ? '2-Stage Mode (Chained)' : 'Modo 2 Etapas (Encadenado)')
                : (isEn ? 'Enable 2nd Chained Gate' : 'Activar 2ª Puerta Encadenada')}
            </button>
          </div>

          {/* Interactive SVG Diagram */}
          <svg viewBox="0 0 480 210" className="w-full h-52 rounded-xl bg-slate-950">
            {/* Input A wire */}
            <line
              x1="78"
              y1={gate1 === 'NOT' ? 85 : 68}
              x2="160"
              y2={gate1 === 'NOT' ? 85 : 68}
              stroke={wireColor(inputA)}
              strokeWidth="4"
            />
            {/* Input B wire (hidden if gate1 === NOT) */}
            {gate1 !== 'NOT' && (
              <line x1="78" y1="102" x2="160" y2="102" stroke={wireColor(inputB)} strokeWidth="4" />
            )}

            {/* Stage 1 Gate */}
            <GateShape x={194} y={85} gate={gate1} />

            {chained ? (
              <>
                {/* Mid wire from Gate 1 to Gate 2 */}
                <path
                  d="M 232 85 L 270 85 L 270 112 L 296 112"
                  fill="none"
                  stroke={wireColor(midOut)}
                  strokeWidth="4"
                />
                {/* Input C wire */}
                {gate2 !== 'NOT' && (
                  <line x1="78" y1="148" x2="296" y2="148" stroke={wireColor(inputC)} strokeWidth="4" />
                )}
                {/* Stage 2 Gate */}
                <GateShape x={330} y={130} gate={gate2} />
                {/* Output wire to LED */}
                <line x1="368" y1="130" x2="418" y2="130" stroke={wireColor(finalOut)} strokeWidth="4" />
              </>
            ) : (
              <line x1="232" y1="85" x2="418" y2="85" stroke={wireColor(finalOut)} strokeWidth="4" />
            )}

            {/* Input Labels inside SVG */}
            <g>
              <rect x="24" y={gate1 === 'NOT' ? 69 : 52} width="54" height="32" rx="8" fill={inputA ? '#059669' : '#334155'} />
              <text x="51" y={gate1 === 'NOT' ? 89 : 72} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
                A = {inputA}
              </text>
            </g>
            {gate1 !== 'NOT' && (
              <g>
                <rect x="24" y="88" width="54" height="32" rx="8" fill={inputB ? '#059669' : '#334155'} />
                <text x="51" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
                  B = {inputB}
                </text>
              </g>
            )}
            {chained && gate2 !== 'NOT' && (
              <g>
                <rect x="24" y="132" width="54" height="32" rx="8" fill={inputC ? '#059669' : '#334155'} />
                <text x="51" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
                  C = {inputC}
                </text>
              </g>
            )}

            {/* Output LED */}
            <g transform={`translate(436, ${chained ? 130 : 85})`}>
              {finalOut === 1 && <circle cx="0" cy="0" r="24" fill="rgba(16, 185, 129, 0.28)" />}
              <circle
                cx="0"
                cy="0"
                r="16"
                fill={finalOut === 1 ? '#10B981' : '#1E293B'}
                stroke={finalOut === 1 ? '#6EE7B7' : '#475569'}
                strokeWidth="3"
              />
              <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
                {finalOut}
              </text>
            </g>
          </svg>

          {/* Binary Input Toggle Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="logic-toggle-a"
                onClick={() => setInputA((v) => (v === 1 ? 0 : 1))}
                className={`rounded-xl px-4 py-2 text-xs font-black transition-colors cursor-pointer ${
                  inputA === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {isEn ? 'Switch A' : 'Interruptor A'}: {inputA}
              </button>
              {gate1 !== 'NOT' && (
                <button
                  type="button"
                  data-testid="logic-toggle-b"
                  onClick={() => setInputB((v) => (v === 1 ? 0 : 1))}
                  className={`rounded-xl px-4 py-2 text-xs font-black transition-colors cursor-pointer ${
                    inputB === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {isEn ? 'Switch B' : 'Interruptor B'}: {inputB}
                </button>
              )}
              {chained && gate2 !== 'NOT' && (
                <button
                  type="button"
                  data-testid="logic-toggle-c"
                  onClick={() => setInputC((v) => (v === 1 ? 0 : 1))}
                  className={`rounded-xl px-4 py-2 text-xs font-black transition-colors cursor-pointer ${
                    inputC === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {isEn ? 'Switch C' : 'Interruptor C'}: {inputC}
                </button>
              )}
            </div>

            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black ${
                finalOut === 1
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              {isEn ? 'LED Output' : 'Salida LED'} Q = {finalOut} ({finalOut === 1 ? 'HIGH' : 'LOW'})
            </div>
          </div>

          {/* Boolean Expression in KaTeX */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-center">
            <MathFormula displayMode formula={booleanLatex} />
          </div>
        </div>
      </div>

      {/* Right: Gate Selectors & Live Truth Table */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isEn ? 'Stage 1 Gate' : 'Puerta Etapa 1'}
            </span>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {LOGIC_GATE_TYPES.map((g) => (
                <button
                  key={g}
                  type="button"
                  data-testid={`logic-gate1-${g}`}
                  onClick={() => setGate1(g)}
                  className={`rounded-xl border py-2 text-xs font-black transition-colors cursor-pointer ${
                    gate1 === g
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {chained && (
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isEn ? 'Stage 2 Gate (Chained)' : 'Puerta Etapa 2 (Encadenada)'}
              </span>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {LOGIC_GATE_TYPES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGate2(g)}
                    className={`rounded-xl border py-2 text-xs font-black transition-colors cursor-pointer ${
                      gate2 === g
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Truth Table */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {isEn ? 'Live Truth Table' : 'Tabla de Verdad en Vivo'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2">A</th>
                  {gate1 !== 'NOT' && <th className="py-2">B</th>}
                  {chained && <th className="py-2">M</th>}
                  {chained && gate2 !== 'NOT' && <th className="py-2">C</th>}
                  <th className="py-2 text-indigo-600 dark:text-indigo-400">{isEn ? 'Output Q' : 'Salida Q'}</th>
                </tr>
              </thead>
              <tbody>
                {truthTable.map((row, idx) => {
                  const isActive =
                    row.a === inputA &&
                    (row.b === undefined || row.b === inputB) &&
                    (row.c === undefined || row.c === inputC);
                  return (
                    <tr
                      key={idx}
                      className={`border-b border-slate-100 dark:border-slate-800/60 transition-colors ${
                        isActive
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 font-black text-emerald-800 dark:text-emerald-200'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <td className="py-2">{row.a}</td>
                      {gate1 !== 'NOT' && <td className="py-2">{row.b}</td>}
                      {chained && <td className="py-2">{row.mid}</td>}
                      {chained && gate2 !== 'NOT' && <td className="py-2">{row.c}</td>}
                      <td className="py-2">
                        <span
                          className={`inline-block w-6 py-0.5 rounded-md font-black ${
                            row.out === 1
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {row.out}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
