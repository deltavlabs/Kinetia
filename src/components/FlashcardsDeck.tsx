import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';
import type { FlashcardItem } from '../data/curriculumTypes';
import { MathFormula } from './MathFormula';
import { MathText } from './MathText';

interface FlashcardsDeckProps {
  cards: FlashcardItem[];
  subjectTitle: string;
  levelLabel: string;
  hideFallbackNotice?: boolean;
}

export function FlashcardsDeck({
  cards,
  subjectTitle,
  levelLabel,
  hideFallbackNotice = false,
}: FlashcardsDeckProps) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [cards]);

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
        {t('courses.tabFlashcards', { count: 0 })}
      </div>
    );
  }

  const safeIndex = Math.min(index, cards.length - 1);
  const card = cards[safeIndex];
  const masteredCount = cards.filter((c) => masteredIds[c.id]).length;

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + cards.length) % cards.length);
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };

  const markMastered = (known: boolean) => {
    setMasteredIds((prev) => ({ ...prev, [card.id]: known }));
    goNext();
  };

  return (
    <div data-testid="flashcards-deck" className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            {subjectTitle} ({levelLabel})
          </span>
          {!hideFallbackNotice && <ContentFallbackNotice />}
        </div>
        <span>
          <strong className="text-emerald-600 dark:text-emerald-400">{masteredCount}</strong> / {cards.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all"
          style={{ width: `${(masteredCount / cards.length) * 100}%` }}
        />
      </div>

      {/* Interactive Flippable Card */}
      <button
        type="button"
        data-testid="flashcard-surface"
        onClick={() => setFlipped((f) => !f)}
        className={`w-full min-h-[250px] sm:min-h-[270px] rounded-2xl border-2 p-6 sm:p-8 text-left transition-all shadow-xs flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer ${
          flipped
            ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30'
            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sky-400'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            {flipped
              ? t('courses.flashcardsAnswer')
              : `${t('courses.flashcardsQuestion')} ${safeIndex + 1}/${cards.length} · ${card.topic}`}
          </span>
          {masteredIds[card.id] && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t('courses.flashcardsKnow')}
            </span>
          )}
        </div>

        <div className="py-5 space-y-3">
          {!flipped ? (
            <p className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              <MathText text={card.front} />
            </p>
          ) : (
            <>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                <MathText text={card.back} />
              </p>
              {card.formula && (
                <div className="inline-block max-w-full overflow-x-auto rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2 text-emerald-900 dark:text-emerald-200">
                  <MathFormula formula={card.formula} />
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
            <span>{t('courses.flashcardsFlip')}</span>
          </span>
        </div>
      </button>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label={t('common.back')}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={t('courses.nextSubtopic')}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setMasteredIds({});
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t('common.reset')}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => markMastered(false)}
            className="px-3.5 py-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 text-xs font-bold hover:bg-amber-100 cursor-pointer"
          >
            {t('courses.flashcardsReview')}
          </button>
          <button
            type="button"
            onClick={() => markMastered(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('courses.flashcardsKnow')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
