import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Coins,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { FailedQuestionItem } from '../services/failedQuestionsService';
import { SfxType } from '../services/soundEngine';
import { useLanguage } from '../context/LanguageContext';
import { MathFormula } from './MathFormula';
import { MathText } from './MathText';

interface ErrorBankModalProps {
  open: boolean;
  items: FailedQuestionItem[];
  onClose: () => void;
  onResolveQuestion: (id: string) => void;
  onPlaySfx?: (type: SfxType) => void;
}

export const ErrorBankModal: React.FC<ErrorBankModalProps> = ({
  open,
  items,
  onClose,
  onResolveQuestion,
  onPlaySfx,
}) => {
  const { lang, t } = useLanguage();
  const [cursorIndex, setCursorIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [justSolved, setJustSolved] = useState<FailedQuestionItem | null>(null);
  const [sessionResolved, setSessionResolved] = useState(0);

  useEffect(() => {
    if (!open) {
      setCursorIndex(0);
      setSelectedOption(null);
      setJustSolved(null);
      setSessionResolved(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const safeIdx = items.length > 0 ? cursorIndex % items.length : 0;
  const activeItem: FailedQuestionItem | null = justSolved ?? (items[safeIdx] ?? null);

  const handleSelectOption = (idx: number) => {
    if (!activeItem || justSolved !== null || selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === activeItem.correctIndex) {
      setJustSolved(activeItem);
      setSessionResolved((prev) => prev + 1);
      onPlaySfx?.('correct');
      onResolveQuestion(activeItem.id);
    } else {
      onPlaySfx?.('wrong');
    }
  };

  const handleRetryCurrent = () => {
    setSelectedOption(null);
  };

  const handleNext = () => {
    const wasSolved = justSolved !== null;
    setJustSolved(null);
    setSelectedOption(null);
    if (!wasSolved && items.length > 1) {
      setCursorIndex((prev) => (prev + 1) % items.length);
    } else {
      setCursorIndex(0);
    }
  };

  const sourceLabel = (source: FailedQuestionItem['source']) => {
    if (source === 'lesson') return t('errorBank.source.lesson');
    if (source === 'exam') return t('nav.exams');
    if (source === 'quiz') return t('errorBank.source.quiz');
    if (source === 'trivia') return 'Kinetia Trivia';
    if (source === 'daily') return 'Kinetia Daily';
    if (source === 'duel') return lang === 'en' ? '1v1 Duel' : 'Duelo 1v1';
    return t('errorBank.source.blitz');
  };

  const isWrongState = !justSolved && selectedOption !== null && activeItem && selectedOption !== activeItem.correctIndex;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      data-testid="error-bank-modal"
      role="dialog"
      aria-modal="true"
      aria-label={t('errorBank.title')}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-amber-50/80 via-white to-indigo-50/70 px-6 py-4 dark:border-slate-800 dark:from-amber-950/25 dark:via-slate-900 dark:to-indigo-950/25">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t('errorBank.title')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('errorBank.subtitle')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              data-testid="error-bank-remaining-badge"
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {t('errorBank.pendingCount', { count: items.length })}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('errorBank.closeBtn')}
              data-testid="error-bank-close"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          {!activeItem ? (
            <div className="flex flex-col items-center py-8 text-center" data-testid="error-bank-empty">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                {sessionResolved > 0 ? <Sparkles className="h-8 w-8" /> : <CheckCircle2 className="h-8 w-8" />}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {sessionResolved > 0 ? t('errorBank.allClearedTitle') : t('errorBank.emptyTitle')}
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                {sessionResolved > 0
                  ? t('errorBank.allClearedDesc', { count: sessionResolved })
                  : t('errorBank.emptyDesc')}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                {t('errorBank.closeBtn')}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Meta strip */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    {sourceLabel(activeItem.source)}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {activeItem.topic}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  {t('errorBank.attempts', { count: activeItem.attempts })}
                </span>
              </div>

              {/* Prompt */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <p
                  data-testid="error-bank-prompt"
                  className="text-base font-bold leading-snug text-slate-900 dark:text-white"
                >
                  <MathText text={activeItem.prompt} />
                </p>
                {activeItem.formula && (
                  <div className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/80 px-3.5 py-2 text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200 overflow-x-auto">
                    <MathFormula formula={activeItem.formula} />
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2.5">
                {activeItem.options.map((opt, idx) => {
                  const isCorrect = idx === activeItem.correctIndex;
                  const isPicked = selectedOption === idx;
                  let style =
                    'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';
                  if (justSolved && isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200';
                  } else if (isWrongState && isPicked) {
                    style =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={`${activeItem.id}-opt-${idx}`}
                      type="button"
                      data-testid={`error-bank-option-${idx}`}
                      disabled={justSolved !== null || selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${style}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>
                          <MathText text={opt} />
                        </span>
                      </span>
                      {justSolved && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />}
                      {isWrongState && isPicked && <XCircle className="h-5 w-5 shrink-0 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {justSolved && (
                <div
                  data-testid="error-bank-solved-banner"
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      {t('errorBank.correctFeedback')}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/15 px-2 py-0.5 text-emerald-800 dark:text-emerald-200">
                        <Zap className="h-3 w-3" /> +25 XP
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-0.5 text-amber-800 dark:text-amber-200">
                        <Coins className="h-3 w-3" /> +10
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-200/90">
                    <MathText text={activeItem.explanation} />
                  </p>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      data-testid="error-bank-next"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      {items.length > 0 ? t('errorBank.nextQuestion') : t('errorBank.closeBtn')}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {isWrongState && (
                <div
                  data-testid="error-bank-wrong-banner"
                  className="rounded-2xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-900/60 dark:bg-rose-950/30"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-rose-800 dark:text-rose-300">
                    <XCircle className="h-4 w-4" />
                    {t('errorBank.wrongFeedback')}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-rose-900/90 dark:text-rose-200/90">
                    <MathText text={activeItem.explanation} />
                  </p>
                  <div className="mt-4 flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      onClick={handleRetryCurrent}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {t('errorBank.retryBtn')}
                    </button>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-700 dark:bg-slate-700"
                      >
                        {t('errorBank.nextQuestion')}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
