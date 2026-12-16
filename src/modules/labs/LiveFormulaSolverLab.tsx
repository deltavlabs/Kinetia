import { useMemo, useState } from 'react';
import { Calculator, Sparkles } from 'lucide-react';
import { LIVE_FORMULAS, solveLiveFormula } from './labsEngines';
import { MathFormula } from '../../components/MathFormula';
import { useLanguage } from '../../context/LanguageContext';

const FORMULA_EN: Record<
  string,
  { title: string; subject: string; description: string; vars: Record<string, string> }
> = {
  newton_f_ma: {
    title: "Newton's Second Law",
    subject: 'Physics',
    description: 'Relationship between net force, inertial mass, and acceleration.',
    vars: { F: 'Net force', m: 'Mass', a: 'Acceleration' },
  },
  ideal_gas: {
    title: 'Ideal Gas Law',
    subject: 'Chemistry',
    description: 'Equation of state with R = 8.314 J/(mol·K).',
    vars: { P: 'Pressure', V: 'Volume', n: 'Moles', T: 'Temperature' },
  },
  ohm_law: {
    title: "Ohm's Law",
    subject: 'Electronics',
    description: 'Relationship between electrical voltage, current, and resistance.',
    vars: { V: 'Voltage', I: 'Current', R: 'Resistance' },
  },
  tsiolkovsky: {
    title: 'Tsiolkovsky Rocket Equation',
    subject: 'Aerospace',
    description: 'Delta-v impulse budget calculation with g₀ = 9.80665 m/s².',
    vars: { dv: 'Delta-v', isp: 'Specific impulse', m0: 'Initial mass', mf: 'Final dry mass' },
  },
  kinetic_energy: {
    title: 'Translational Kinetic Energy',
    subject: 'Physics',
    description: 'Energy due to the motion of a classical body.',
    vars: { Ec: 'Kinetic energy', m: 'Mass', v: 'Velocity' },
  },
  wave_speed: {
    title: 'Wave Propagation Speed',
    subject: 'Physics',
    description: 'Fundamental relation between wave speed, wavelength, and frequency.',
    vars: { v: 'Speed', lam: 'Wavelength', f: 'Frequency' },
  },
};

export function LiveFormulaSolverLab() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [formulaId, setFormulaId] = useState(LIVE_FORMULAS[0].id);
  const currentDef = useMemo(
    () => LIVE_FORMULAS.find((f) => f.id === formulaId) ?? LIVE_FORMULAS[0],
    [formulaId]
  );

  const [targetVarId, setTargetVarId] = useState(LIVE_FORMULAS[0].variables[0].id);
  const [values, setValues] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const f of LIVE_FORMULAS) {
      for (const v of f.variables) {
        init[`${f.id}:${v.id}`] = v.defaultValue;
      }
    }
    return init;
  });
  const [unitIdxMap, setUnitIdxMap] = useState<Record<string, number>>({});

  const handleSelectFormula = (id: string) => {
    const nextDef = LIVE_FORMULAS.find((f) => f.id === id) ?? LIVE_FORMULAS[0];
    setFormulaId(nextDef.id);
    setTargetVarId(nextDef.variables[0].id);
  };

  const formulaValues: Record<string, number> = {};
  const formulaUnits: Record<string, number> = {};
  for (const v of currentDef.variables) {
    formulaValues[v.id] = values[`${currentDef.id}:${v.id}`] ?? v.defaultValue;
    formulaUnits[v.id] = unitIdxMap[`${currentDef.id}:${v.id}`] ?? 0;
  }

  const solution = useMemo(
    () => solveLiveFormula(currentDef.id, targetVarId, formulaValues, formulaUnits, lang),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentDef.id, targetVarId, lang, JSON.stringify(formulaValues), JSON.stringify(formulaUnits)]
  );

  const targetVar = currentDef.variables.find((v) => v.id === targetVarId) ?? currentDef.variables[0];
  const getFormulaMeta = (f: typeof currentDef) => {
    const en = FORMULA_EN[f.id];
    return {
      title: isEn && en ? en.title : f.title,
      subject: isEn && en ? en.subject : f.subject,
      description: isEn && en ? en.description : f.description,
    };
  };
  const getVarName = (fId: string, vId: string, fallback: string) =>
    isEn ? (FORMULA_EN[fId]?.vars[vId] ?? fallback) : fallback;
  const activeMeta = getFormulaMeta(currentDef);
  const targetVarName = getVarName(currentDef.id, targetVar.id, targetVar.name);

  return (
    <div data-testid="lab-formula-solver" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Formula selector catalog */}
      <div className="lg:col-span-4 space-y-2.5">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {isEn ? 'Select a Fundamental Law' : 'Selecciona una Ley Fundamental'}
        </span>
        <div className="space-y-2">
          {LIVE_FORMULAS.map((f) => {
            const active = f.id === currentDef.id;
            const meta = getFormulaMeta(f);
            return (
              <button
                key={f.id}
                type="button"
                data-testid={`formula-select-${f.id}`}
                onClick={() => handleSelectFormula(f.id)}
                className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                  active
                    ? 'border-sky-600 bg-sky-50/70 dark:bg-sky-950/40 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-black text-slate-900 dark:text-white">{meta.title}</span>
                  <span className="text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">
                    {meta.subject}
                  </span>
                </div>
                <div className="text-slate-700 dark:text-slate-300">
                  <MathFormula formula={f.baseLatex} className="text-sm" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Interactive Symbolic Rearranger + Unit Calculator */}
      <div className="lg:col-span-8 space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <Calculator className="w-4 h-4" />
              <span>{isEn ? 'Automatic Symbolic Rearranger' : 'Despeje Simbólico Automático'}</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white mt-1">
              {activeMeta.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{activeMeta.description}</p>
          </div>

          {/* Clickable variable pills to choose which variable to isolate */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
              {isEn ? 'Click the unknown variable to solve for:' : 'Pulsa la incógnita que deseas despejar:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {currentDef.variables.map((v) => {
                const selected = v.id === targetVarId;
                const vName = getVarName(currentDef.id, v.id, v.name);
                return (
                  <button
                    key={v.id}
                    type="button"
                    data-testid={`formula-target-${v.id}`}
                    onClick={() => setTargetVarId(v.id)}
                    className={`inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <MathFormula formula={v.symbolLatex} className={selected ? 'text-white' : ''} />
                    <span>({vName})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rearranged Equation Hero Box */}
          <div
            data-testid="formula-rearranged-box"
            className="rounded-2xl border-2 border-sky-200 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/30 p-5 text-center space-y-2"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              {isEn ? `Rearranged equation for ${targetVarName}` : `Ecuación despejada para ${targetVarName}`}
            </div>
            <div className="text-slate-950 dark:text-white text-xl sm:text-2xl">
              <MathFormula displayMode formula={solution.rearrangedLatex} />
            </div>
          </div>

          {/* Variable Input Controls + Units */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentDef.variables.map((v) => {
              const isTarget = v.id === targetVarId;
              const uIdx = formulaUnits[v.id] ?? 0;
              const vName = getVarName(currentDef.id, v.id, v.name);
              return (
                <div
                  key={v.id}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isTarget
                      ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      <MathFormula formula={v.symbolLatex} />
                      <span className="text-slate-500 dark:text-slate-400 font-semibold">{vName}</span>
                    </span>
                    <select
                      aria-label={isEn ? `Unit for ${vName}` : `Unidad de ${vName}`}
                      value={uIdx}
                      onChange={(e) =>
                        setUnitIdxMap((prev) => ({
                          ...prev,
                          [`${currentDef.id}:${v.id}`]: Number(e.target.value),
                        }))
                      }
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      {v.units.map((u, idx) => (
                        <option key={u.label} value={idx}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isTarget ? (
                    <div
                      data-testid="formula-computed-result"
                      className="font-mono text-xl font-black text-emerald-700 dark:text-emerald-300 pt-1"
                    >
                      {Number.isFinite(solution.resultInSelectedUnit)
                        ? `${Number(solution.resultInSelectedUnit.toPrecision(5))} ${solution.resultUnitLabel}`
                        : isEn
                        ? 'Undefined (check divisors ≠ 0)'
                        : 'Indefinido (revisa divisores ≠ 0)'}
                    </div>
                  ) : (
                    <input
                      type="number"
                      step="any"
                      aria-label={isEn ? `Value for ${vName}` : `Valor de ${vName}`}
                      value={formulaValues[v.id]}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [`${currentDef.id}:${v.id}`]: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step-by-Step Derivation in KaTeX */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              {isEn ? 'Step-by-Step Calculation (SI Units)' : 'Cálculo Paso a Paso (Sistema Internacional)'}
            </div>
            <div className="space-y-2">
              {solution.stepsLatex.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2"
                >
                  <MathFormula displayMode formula={st} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
