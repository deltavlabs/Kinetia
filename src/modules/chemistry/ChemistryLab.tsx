import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, FlaskConical, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import {
  EQUATION_CHALLENGES,
  MOLECULE_CHALLENGES,
  PERIODIC_ELEMENTS,
  computeLimitingReagent,
  evaluateEquationBalance,
  evaluateMoleculeAssembly,
} from '../../engine/chemistry';
import { getAcademicLevelMeta } from '../../data/academicLevels';
import type { AcademicLevelId, Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface ChemistryLabProps {
  theme: 'light' | 'dark';
  academicLevel?: AcademicLevelId;
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

type ChemMode = 'molecules' | 'balancer';

function MoleculeStageSvg({
  assembled,
  matched,
  targetFormula,
  isDark,
  isEn,
}: {
  assembled: Record<string, number>;
  matched: boolean;
  targetFormula: string;
  isDark: boolean;
  isEn: boolean;
}) {
  const atomsList: { sym: string; color: string; r: number }[] = [];
  for (const [sym, count] of Object.entries(assembled)) {
    const meta = PERIODIC_ELEMENTS.find((el) => el.symbol === sym);
    for (let i = 0; i < count; i++) {
      atomsList.push({
        sym,
        color: meta?.color ?? '#0284C7',
        r: sym === 'H' ? 18 : 25,
      });
    }
  }

  // Dedicated geometric layouts when matched to H2O, CO2, NH3
  const renderMatchedGeometry = () => {
    if (targetFormula === 'H₂O') {
      return (
        <g>
          <line x1="180" y1="108" x2="112" y2="156" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
          <line x1="180" y1="108" x2="248" y2="156" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
          <circle cx="180" cy="108" r="30" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
          <text x="180" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="IBM Plex Mono, monospace">O</text>
          <circle cx="112" cy="156" r="20" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
          <text x="112" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="IBM Plex Mono, monospace">H</text>
          <circle cx="248" cy="156" r="20" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
          <text x="248" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="IBM Plex Mono, monospace">H</text>
          <text x="180" y="196" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {isEn ? 'H–O–H angle ≈ 104.5° · Polar covalent bond' : 'Ángulo H–O–H ≈ 104.5° · Enlace covalente polar'}
          </text>
        </g>
      );
    }
    if (targetFormula === 'CO₂') {
      return (
        <g>
          <line x1="94" y1="115" x2="180" y2="115" stroke="#10B981" strokeWidth="4" />
          <line x1="94" y1="127" x2="180" y2="127" stroke="#10B981" strokeWidth="4" />
          <line x1="180" y1="115" x2="266" y2="115" stroke="#10B981" strokeWidth="4" />
          <line x1="180" y1="127" x2="266" y2="127" stroke="#10B981" strokeWidth="4" />
          <circle cx="180" cy="121" r="28" fill="#334155" stroke="#FFFFFF" strokeWidth="3" />
          <text x="180" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="IBM Plex Mono, monospace">C</text>
          <circle cx="94" cy="121" r="26" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
          <text x="94" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="IBM Plex Mono, monospace">O</text>
          <circle cx="266" cy="121" r="26" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
          <text x="266" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="IBM Plex Mono, monospace">O</text>
          <text x="180" y="196" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {isEn ? 'Linear geometry 180° · O = C = O' : 'Geometría lineal 180° · O = C = O'}
          </text>
        </g>
      );
    }
    return (
      <g>
        <line x1="180" y1="92" x2="108" y2="152" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        <line x1="180" y1="92" x2="180" y2="164" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        <line x1="180" y1="92" x2="252" y2="152" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        <circle cx="180" cy="92" r="29" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="3" />
        <text x="180" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="IBM Plex Mono, monospace">N</text>
        {[
          { x: 108, y: 152 },
          { x: 180, y: 164 },
          { x: 252, y: 152 },
        ].map((pos, idx) => (
          <g key={idx}>
            <circle cx={pos.x} cy={pos.y} r="19" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
            <text x={pos.x} y={pos.y + 6} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="IBM Plex Mono, monospace">H</text>
          </g>
        ))}
        <text x="180" y="202" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          {isEn ? 'Trigonal pyramidal geometry · NH₃' : 'Geometría piramidal trigonal · NH₃'}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 360 220"
      data-testid="chemistry-molecule-svg"
      className="w-full h-[220px] sm:h-[260px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80"
    >
      {/* Subtle orbital grid rings */}
      <circle cx="180" cy="115" r="76" fill="none" stroke={isDark ? '#1E293B' : '#E2E8F0'} strokeDasharray="5 5" strokeWidth="1.5" />
      <circle cx="180" cy="115" r="42" fill="none" stroke={isDark ? '#1E293B' : '#E2E8F0'} strokeWidth="1" />

      {matched ? (
        renderMatchedGeometry()
      ) : atomsList.length === 0 ? (
        <text
          x="180"
          y="120"
          textAnchor="middle"
          fill={isDark ? '#64748B' : '#94A3B8'}
          fontSize="13"
          fontWeight="600"
        >
          {isEn
            ? 'Click elements from the Periodic Table to add atoms'
            : 'Pulsa elementos de la Tabla Periódica para añadir átomos'}
        </text>
      ) : (
        <g>
          {atomsList.map((atom, i) => {
            const angle = (i / Math.max(1, atomsList.length)) * Math.PI * 2 - Math.PI / 2;
            const dist = atomsList.length === 1 ? 0 : Math.min(68, 34 + atomsList.length * 6);
            const cx = 180 + Math.cos(angle) * dist;
            const cy = 112 + Math.sin(angle) * dist * 0.78;
            return (
              <g key={`${atom.sym}-${i}`}>
                {atomsList.length > 1 && (
                  <line
                    x1="180"
                    y1="112"
                    x2={cx}
                    y2={cy}
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                  />
                )}
                <circle cx={cx} cy={cy} r={atom.r} fill={atom.color} stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={atom.r > 20 ? 15 : 13}
                  fontWeight="800"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {atom.sym}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

export function ChemistryLab({
  theme,
  academicLevel = 'secundaria',
  completedLevels,
  onCompleteLevel,
  onBack,
}: ChemistryLabProps) {
  const { t, lang, stageText } = useLanguage();
  const isEn = lang === 'en';
  const levelMeta = getAcademicLevelMeta(academicLevel);
  const localizedStage = stageText(academicLevel);
  const [mode, setMode] = useState<ChemMode>(levelMeta.chemistryDefaultMode);
  const [levelIdx, setLevelIdx] = useState(0);

  // Sync default mode when user switches academic stage globally
  useEffect(() => {
    setMode(levelMeta.chemistryDefaultMode);
  }, [levelMeta.chemistryDefaultMode]);

  // Molecule Builder State
  const molChallenge = MOLECULE_CHALLENGES[levelIdx];
  const [assembled, setAssembled] = useState<Record<string, number>>({});
  const [molFeedback, setMolFeedback] = useState<{
    tone: 'success' | 'error';
    title: string;
    explanation: string;
    xpAwarded?: number | null;
  } | null>(null);

  // Equation Balancer State
  const eqChallenge = EQUATION_CHALLENGES[levelIdx];
  const [coeffs, setCoeffs] = useState<number[]>(() =>
    new Array(eqChallenge.expectedCoeffs.length).fill(1)
  );
  const [eqFeedback, setEqFeedback] = useState<{
    tone: 'success' | 'error';
    title: string;
    explanation: string;
    xpAwarded?: number | null;
  } | null>(null);

  // Limiting Reagent mini-challenge (Bachillerato/Universidad)
  const [pickedLimiting, setPickedLimiting] = useState<number | null>(null);

  const molEval = useMemo(
    () => evaluateMoleculeAssembly(assembled, molChallenge.targetCounts, lang),
    [assembled, molChallenge, lang]
  );

  const eqEval = useMemo(
    () => evaluateEquationBalance(eqChallenge, coeffs),
    [eqChallenge, coeffs]
  );

  const limitingResult = useMemo(() => {
    const rCoeffs = eqChallenge.expectedCoeffs.slice(0, eqChallenge.reactants.length);
    const pCoeff = eqChallenge.expectedCoeffs[eqChallenge.reactants.length];
    return computeLimitingReagent(rCoeffs, eqChallenge.limitingProblem.givenMoles, pCoeff);
  }, [eqChallenge]);

  const selectLevel = (idx: number) => {
    setLevelIdx(idx);
    setAssembled({});
    setMolFeedback(null);
    const nextEq = EQUATION_CHALLENGES[idx];
    setCoeffs(new Array(nextEq.expectedCoeffs.length).fill(1));
    setEqFeedback(null);
    setPickedLimiting(null);
  };

  const addAtom = (sym: string) => {
    const total = Object.values(assembled).reduce((a, b) => a + b, 0);
    if (total >= 8) return;
    setAssembled((prev) => ({ ...prev, [sym]: (prev[sym] ?? 0) + 1 }));
    setMolFeedback(null);
  };

  const removeAtom = (sym: string) => {
    setAssembled((prev) => {
      const cur = prev[sym] ?? 0;
      if (cur <= 1) {
        const next = { ...prev };
        delete next[sym];
        return next;
      }
      return { ...prev, [sym]: cur - 1 };
    });
    setMolFeedback(null);
  };

  const handleVerifyMolecule = () => {
    if (molEval.matched) {
      const xp = onCompleteLevel(molChallenge.id, molChallenge.difficulty);
      setMolFeedback({
        tone: 'success',
        title: isEn
          ? `${molChallenge.nameEn} (${molChallenge.formulaDisplay}) assembled!`
          : `¡${molChallenge.name} (${molChallenge.formulaDisplay}) ensamblada!`,
        explanation: isEn ? molChallenge.explanationEn : molChallenge.explanation,
        xpAwarded: xp,
      });
    } else {
      setMolFeedback({
        tone: 'error',
        title: isEn ? 'Atom ratio does not match yet' : 'La proporción de átomos aún no coincide',
        explanation: isEn
          ? `${molEval.missingText}. Hint: ${molChallenge.hintEn}`
          : `${molEval.missingText}. Pista: ${molChallenge.hint}`,
      });
    }
  };

  const updateCoeff = (idx: number, delta: number) => {
    setCoeffs((prev) =>
      prev.map((val, i) => (i === idx ? Math.max(1, Math.min(8, val + delta)) : val))
    );
    setEqFeedback(null);
  };

  const handleVerifyBalance = () => {
    if (eqEval.balanced) {
      const xp = onCompleteLevel(eqChallenge.id, eqChallenge.difficulty);
      setEqFeedback({
        tone: 'success',
        title: eqEval.isMinimal
          ? (isEn
              ? 'Equation balanced with minimal coefficients!'
              : '¡Ecuación balanceada con coeficientes mínimos!')
          : (isEn
              ? 'Atoms balanced! (You can simplify the coefficients)'
              : '¡Átomos balanceados! (Puedes simplificar los coeficientes)'),
        explanation: isEn ? eqChallenge.explanationEn : eqChallenge.explanation,
        xpAwarded: xp,
      });
    } else {
      const unbalanced = eqEval.rows
        .filter((r) => !r.balanced)
        .map((r) =>
          isEn
            ? `${r.element} (${r.left} left vs ${r.right} right)`
            : `${r.element} (${r.left} izq vs ${r.right} der)`
        )
        .join(', ');
      setEqFeedback({
        tone: 'error',
        title: isEn ? 'Mass conservation is not balanced yet' : 'Falta equilibrar la conservación de masa',
        explanation: isEn
          ? `Check unbalanced atoms: ${unbalanced}. Remember matter is neither created nor destroyed.`
          : `Revisa los átomos descompensados: ${unbalanced}. Recuerda que la materia no se crea ni se destruye.`,
      });
    }
  };

  const activeLevels =
    mode === 'molecules'
      ? MOLECULE_CHALLENGES.map((m) => ({
          id: m.id,
          number: m.number,
          title: isEn ? m.nameEn : m.name,
          difficulty: m.difficulty,
        }))
      : EQUATION_CHALLENGES.map((e) => ({
          id: e.id,
          number: e.number,
          title: isEn ? e.titleEn : e.title,
          difficulty: e.difficulty,
        }));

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
              {t('arcade.sim.chemistry.title')}
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300">
              {t('common.level')} {localizedStage.shortLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {mode === 'molecules'
              ? `${t('common.level')} ${molChallenge.number} / 3 · ${isEn ? molChallenge.nameEn : molChallenge.name}`
              : `${t('common.level')} ${eqChallenge.number} / 3 · ${isEn ? eqChallenge.titleEn : eqChallenge.title}`}
          </p>
        </div>

        <LevelSelector
          levels={activeLevels}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 mb-6">
        <button
          type="button"
          onClick={() => setMode('molecules')}
          className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
            mode === 'molecules'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {isEn ? 'Molecule Builder' : 'Constructor de Moléculas'}
        </button>
        <button
          type="button"
          onClick={() => setMode('balancer')}
          className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
            mode === 'balancer'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {isEn ? 'Stoichiometric Balancer' : 'Balanceador Estequiométrico'}
        </button>
      </div>

      {mode === 'molecules' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>
                    {isEn ? 'Target:' : 'Objetivo:'} {isEn ? molChallenge.nameEn : molChallenge.name} ({molChallenge.formulaDisplay})
                  </span>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                  {isEn ? molChallenge.bondTypeEn : molChallenge.bondType}
                </span>
              </div>

              <MoleculeStageSvg
                assembled={assembled}
                matched={molEval.matched}
                targetFormula={molChallenge.formulaDisplay}
                isDark={theme === 'dark'}
                isEn={isEn}
              />

              {/* Active atoms strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {isEn ? 'On your bench:' : 'En tu mesa:'}
                  </span>
                  {Object.keys(assembled).length === 0 ? (
                    <span className="text-xs text-slate-400">
                      {isEn ? 'No atoms added yet' : 'Ningún átomo añadido todavía'}
                    </span>
                  ) : (
                    Object.entries(assembled).map(([sym, count]) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => removeAtom(sym)}
                        title={isEn ? 'Click to remove one atom' : 'Pulsa para quitar un átomo'}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 hover:border-rose-400"
                      >
                        <span>
                          {sym} × {count}
                        </span>
                        <Minus className="w-3 h-3 text-rose-500" aria-hidden="true" />
                      </button>
                    ))
                  )}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    molEval.matched
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {molEval.missingText}
                </span>
              </div>
            </div>

            {molFeedback && (
              <FeedbackBanner
                tone={molFeedback.tone}
                title={molFeedback.title}
                explanation={molFeedback.explanation}
                xpAwarded={molFeedback.xpAwarded}
                nextLabel={
                  molFeedback.tone === 'success' && levelIdx < MOLECULE_CHALLENGES.length - 1
                    ? t('sim.nextLevel')
                    : undefined
                }
                onNext={
                  molFeedback.tone === 'success' && levelIdx < MOLECULE_CHALLENGES.length - 1
                    ? () => selectLevel(levelIdx + 1)
                    : undefined
                }
              />
            )}
          </div>

          {/* Right Mini Periodic Table + Controls */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Mission' : 'Misión'}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEn ? molChallenge.briefEn : molChallenge.brief}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                {isEn ? 'Mini Periodic Table (click to add)' : 'Mini Tabla Periódica (pulsa para añadir)'}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {PERIODIC_ELEMENTS.map((el) => (
                  <button
                    key={el.symbol}
                    type="button"
                    onClick={() => addAtom(el.symbol)}
                    className="rounded-xl p-2 text-left transition-transform active:scale-95 border border-transparent hover:ring-2 hover:ring-teal-500"
                    style={{ backgroundColor: el.color, color: el.textColor }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono opacity-85">
                      <span>{el.atomicNumber}</span>
                      <span>v{el.valence}</span>
                    </div>
                    <div className="text-lg font-extrabold font-mono leading-tight">{el.symbol}</div>
                    <div className="text-[10px] truncate opacity-90">{isEn ? el.nameEn : el.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleVerifyMolecule}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{isEn ? 'Verify molecule' : 'Verificar molécula'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAssembled({});
                  setMolFeedback(null);
                }}
                aria-label={isEn ? 'Clear atoms' : 'Limpiar átomos'}
                className="px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {levelMeta.showFormulas && (
              <FormulaToggle
                formula={
                  isEn
                    ? `Octet rule: atoms share electrons according to their valence. ${molChallenge.hintEn}`
                    : `Regla del octeto: los átomos comparten electrones según su valencia. ${molChallenge.hint}`
                }
              />
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Equation & Balance Bars */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6 shadow-xs">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {isEn ? eqChallenge.titleEn : eqChallenge.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {isEn ? eqChallenge.briefEn : eqChallenge.brief}
                </p>
              </div>

              {/* Interactive Equation Row */}
              <div
                data-testid="chemistry-equation-board"
                className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
              >
                {eqChallenge.reactants.map((sp, i) => {
                  const spName = isEn ? sp.nameEn : sp.name;
                  return (
                    <div key={`r-${sp.formula}-${i}`} className="flex items-center gap-2 sm:gap-3">
                      {i > 0 && <span className="text-xl font-bold text-slate-400">+</span>}
                      <div className="flex flex-col items-center gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2.5 shadow-2xs">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={isEn ? `Decrease coefficient of ${spName}` : `Reducir coeficiente de ${spName}`}
                            onClick={() => updateCoeff(i, -1)}
                            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-lg font-extrabold text-teal-700 dark:text-teal-400">
                            {coeffs[i]}
                          </span>
                          <button
                            type="button"
                            aria-label={isEn ? `Increase coefficient of ${spName}` : `Aumentar coeficiente de ${spName}`}
                            onClick={() => updateCoeff(i, 1)}
                            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                          {sp.formula}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">{spName}</span>
                      </div>
                    </div>
                  );
                })}

                <span className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 px-1">→</span>

                {eqChallenge.products.map((sp, i) => {
                  const idx = eqChallenge.reactants.length + i;
                  const spName = isEn ? sp.nameEn : sp.name;
                  return (
                    <div key={`p-${sp.formula}-${i}`} className="flex items-center gap-2 sm:gap-3">
                      {i > 0 && <span className="text-xl font-bold text-slate-400">+</span>}
                      <div className="flex flex-col items-center gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2.5 shadow-2xs">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={isEn ? `Decrease coefficient of ${spName}` : `Reducir coeficiente de ${spName}`}
                            onClick={() => updateCoeff(idx, -1)}
                            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-lg font-extrabold text-sky-700 dark:text-sky-400">
                            {coeffs[idx]}
                          </span>
                          <button
                            type="button"
                            aria-label={isEn ? `Increase coefficient of ${spName}` : `Aumentar coeficiente de ${spName}`}
                            onClick={() => updateCoeff(idx, 1)}
                            className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                          {sp.formula}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">{spName}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Live Atom Conservation Bars */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {isEn
                    ? 'Atom conservation balance (Reactants vs Products)'
                    : 'Balanza de conservación de átomos (Reactivos vs Productos)'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {eqEval.rows.map((row) => {
                    const maxVal = Math.max(row.left, row.right, 1);
                    return (
                      <div
                        key={row.element}
                        className={`rounded-xl border p-3.5 transition-colors ${
                          row.balanced
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                          <span className="text-slate-900 dark:text-white">
                            {isEn ? `Atom ${row.element}` : `Átomo ${row.element}`}
                          </span>
                          <span
                            className={
                              row.balanced
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }
                          >
                            {row.left} = {row.right} {row.balanced ? '✓' : '≠'}
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[11px] font-mono">
                          <div className="flex items-center gap-2">
                            <span className="w-16 text-slate-500">{isEn ? 'Reactants' : 'Reactivos'}</span>
                            <div className="flex-1 h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-teal-500 rounded-full transition-all"
                                style={{ width: `${(row.left / maxVal) * 100}%` }}
                              />
                            </div>
                            <span className="w-5 text-right font-bold">{row.left}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-16 text-slate-500">{isEn ? 'Products' : 'Productos'}</span>
                            <div className="flex-1 h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-sky-500 rounded-full transition-all"
                                style={{ width: `${(row.right / maxVal) * 100}%` }}
                              />
                            </div>
                            <span className="w-5 text-right font-bold">{row.right}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {eqFeedback && (
              <FeedbackBanner
                tone={eqFeedback.tone}
                title={eqFeedback.title}
                explanation={eqFeedback.explanation}
                xpAwarded={eqFeedback.xpAwarded}
                nextLabel={
                  eqFeedback.tone === 'success' && levelIdx < EQUATION_CHALLENGES.length - 1
                    ? t('sim.nextLevel')
                    : undefined
                }
                onNext={
                  eqFeedback.tone === 'success' && levelIdx < EQUATION_CHALLENGES.length - 1
                    ? () => selectLevel(levelIdx + 1)
                    : undefined
                }
              />
            )}
          </div>

          {/* Right Controls & University Limiting Reagent Panel */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleVerifyBalance}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t('sim.verify')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCoeffs(new Array(eqChallenge.expectedCoeffs.length).fill(1));
                    setEqFeedback(null);
                  }}
                  aria-label={t('sim.reset')}
                  className="px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <FormulaToggle formula={isEn ? eqChallenge.formulaHintEn : eqChallenge.formulaHint} />
            </div>

            {/* University / Advanced Limiting Reagent Analysis */}
            {levelMeta.showLimitingReagent && (
              <div
                data-testid="limiting-reagent-panel"
                className="rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/70 dark:bg-indigo-950/30 p-5 space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'University Challenge: Limiting Reagent' : 'Reto Universitario: Reactivo Limitante'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {isEn ? eqChallenge.limitingProblem.promptEn : eqChallenge.limitingProblem.prompt}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {eqChallenge.reactants.map((sp, i) => {
                    const selected = pickedLimiting === i;
                    const isRight = i === limitingResult.limitingIndex;
                    return (
                      <button
                        key={sp.formula}
                        type="button"
                        onClick={() => setPickedLimiting(i)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                          selected && isRight
                            ? 'border-emerald-500 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                            : selected && !isRight
                            ? 'border-rose-500 bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200'
                            : 'border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {sp.formula} ({eqChallenge.limitingProblem.givenMoles[i]} mol)
                      </button>
                    );
                  })}
                </div>
                {pickedLimiting !== null && (
                  <p className="text-xs font-mono leading-relaxed text-slate-700 dark:text-slate-300">
                    {pickedLimiting === limitingResult.limitingIndex
                      ? (isEn
                          ? `Correct! ${eqChallenge.reactants[limitingResult.limitingIndex].formula} has the lowest n/coeff ratio (${limitingResult.ratios[limitingResult.limitingIndex].toFixed(2)}) and yields ${limitingResult.productMoles} mol of ${eqChallenge.products[0].formula}.`
                          : `¡Correcto! ${eqChallenge.reactants[limitingResult.limitingIndex].formula} tiene la menor razón n/coef (${limitingResult.ratios[limitingResult.limitingIndex].toFixed(2)}) y produce ${limitingResult.productMoles} mol de ${eqChallenge.products[0].formula}.`)
                      : (isEn
                          ? 'Not the limiting reagent: compare n / stoichiometric coefficient for each reactant.'
                          : 'No es limitante: compara n / coeficiente estequiométrico para cada reactivo.')}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
