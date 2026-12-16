import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, RotateCcw, Sparkles, X } from 'lucide-react';
import { PLACEMENT_QUESTIONS, evaluatePlacementTest } from '../data/placementTest';
import type { AcademicLevelId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PlacementTestModalProps {
  open: boolean;
  onClose: () => void;
  onApplyLevel: (level: AcademicLevelId) => void;
}

export function PlacementTestModal({
  open,
  onClose,
  onApplyLevel,
}: PlacementTestModalProps) {
  const { lang, t, stageText } = useLanguage();
  const isEn = lang === 'en';
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const result = useMemo(() => evaluatePlacementTest(answers, lang), [answers, lang]);
  const recLoc = stageText(result.recommendedLevel);

  if (!open) return null;

  const currentQ = PLACEMENT_QUESTIONS[step];
  const currentSubject = isEn ? currentQ.subjectEn : currentQ.subject;
  const currentPrompt = isEn ? currentQ.promptEn : currentQ.prompt;
  const currentOptions = isEn ? currentQ.optionsEn : currentQ.options;

  const handlePick = (optionIndex: number) => {
    const next = { ...answers, [currentQ.id]: optionIndex };
    setAnswers(next);
    if (step + 1 < PLACEMENT_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({});
    setFinished(false);
  };

  const handleApply = () => {
    onApplyLevel(result.recommendedLevel);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('placement.title')}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Compass className="w-5 h-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {t('placement.title')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {!finished ? (
            <div className="space-y-5">
              {/* Progress indicator */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>
                    {t('placement.questionCounter', { current: step + 1, total: PLACEMENT_QUESTIONS.length })}
                  </span>
                  <span>{currentSubject}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-sky-600 dark:bg-sky-400 rounded-full transition-all"
                    style={{ width: `${((step + 1) / PLACEMENT_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {currentPrompt}
              </h3>

              <div className="space-y-2.5">
                {currentOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePick(idx)}
                    className="w-full text-left px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 hover:bg-sky-50/70 dark:hover:bg-sky-950/40 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
                  >
                    <span className="font-mono text-xs text-sky-600 dark:text-sky-400 mr-2.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{t('placement.noPressureNote')}</span>
                <button
                  type="button"
                  onClick={() => handlePick(-1)}
                  className="font-semibold text-slate-600 dark:text-slate-300 hover:underline whitespace-nowrap ml-3 cursor-pointer"
                >
                  {t('placement.dontKnow')}
                </button>
              </div>
            </div>
          ) : (
            <div data-testid="placement-result" className="space-y-5">
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>{t('placement.resultTitle')}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {recLoc.label} <span className="text-sm font-mono font-semibold text-slate-500">({recLoc.ageRange})</span>
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {result.summary}
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                  {result.correctCount} / {result.totalQuestions} · {result.weightedScore}/{result.maxWeightedScore}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleApply}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t('placement.applyBtn')} ({recLoc.shortLabel})</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t('common.reset')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
