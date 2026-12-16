import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, Check, Copy, Flame, Share2, Sparkles, Trophy } from 'lucide-react';
import {
  buildDailyShareText,
  getDailyPuzzleNumber,
  getDailyQuestions,
  getTodayDateIso,
  loadDailyStateFromCloud,
  loadDailyStorage,
  recordDailyCompletion,
  syncDailyStateToCloud,
  type DailyChallengeStorage,
} from './dailyEngine';
import { MathText } from '../../components/MathText';
import { useLanguage } from '../../context/LanguageContext';
import type { NewFailedQuestionInput } from '../../services/failedQuestionsService';
import type { SfxType } from '../../services/soundEngine';

interface KinetiaDailyGameProps {
  userUid?: string | null;
  onBack: () => void;
  onCompleteDaily: (score: number, total: number) => { xpAwarded: number; coinsAwarded: number };
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
}

export function KinetiaDailyGame({
  userUid,
  onBack,
  onCompleteDaily,
  onRecordFailedQuestion,
  onPlaySfx,
}: KinetiaDailyGameProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const todayIso = useMemo(() => getTodayDateIso(), []);
  const puzzleNumber = useMemo(() => getDailyPuzzleNumber(todayIso), [todayIso]);
  const questions = useMemo(() => getDailyQuestions(todayIso, lang), [todayIso, lang]);

  const [storage, setStorage] = useState<DailyChallengeStorage>(() => loadDailyStorage());
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [reward, setReward] = useState<{ xpAwarded: number; coinsAwarded: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    loadDailyStateFromCloud(userUid).then((cloud) => {
      if (!active || !cloud) return;
      setStorage((prev) => ({
        streak: Math.max(prev.streak, cloud.streak),
        bestStreak: Math.max(prev.bestStreak, cloud.bestStreak),
        lastCompletedDate: cloud.lastCompletedDate ?? prev.lastCompletedDate,
        history: { ...prev.history, ...cloud.history },
      }));
    });
    return () => {
      active = false;
    };
  }, [userUid]);

  const existingRecord = storage.history[todayIso] ?? null;
  const isFinished = Boolean(existingRecord) || results.length === questions.length;
  const displayResults = existingRecord ? existingRecord.results : results;
  const currentQ = questions[stepIndex];

  const shareText = useMemo(
    () => buildDailyShareText(puzzleNumber, displayResults, Math.max(1, storage.streak), lang),
    [puzzleNumber, displayResults, storage.streak, lang]
  );

  const handleSelectOption = (optIdx: number) => {
    if (selectedOption !== null || !currentQ) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    onPlaySfx?.(isCorrect ? 'correct' : 'wrong');

    if (!isCorrect && onRecordFailedQuestion) {
      onRecordFailedQuestion({
        id: `daily:${todayIso}:${currentQ.id}`,
        source: 'daily',
        topic: currentQ.topic,
        prompt: currentQ.prompt,
        options: currentQ.options,
        correctIndex: currentQ.correctIndex,
        explanation: currentQ.explanation,
        formula: currentQ.formula,
      });
    }
  };

  const handleNext = () => {
    if (selectedOption === null || !currentQ) return;
    const isCorrect = selectedOption === currentQ.correctIndex;
    const nextResults = [...results, isCorrect];
    setResults(nextResults);
    setSelectedOption(null);

    if (stepIndex + 1 < questions.length) {
      setStepIndex((i) => i + 1);
    } else {
      const updated = recordDailyCompletion(storage, todayIso, nextResults);
      setStorage(updated);
      void syncDailyStateToCloud(userUid, updated);
      const score = nextResults.filter(Boolean).length;
      const earned = onCompleteDaily(score, questions.length);
      setReward(earned);
    }
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section data-testid="kinetia-daily-view" className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to Arcade' : 'Volver al Arcade'}
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <CalendarDays className="w-7 h-7 text-emerald-500" />
            Kinetia Daily #{puzzleNumber}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isEn
              ? `Same 5-question challenge for everyone today (${todayIso}).`
              : `Mismo reto de 5 preguntas para todos hoy (${todayIso}).`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-2 text-center">
            <div className="text-[10px] font-extrabold uppercase text-amber-700 dark:text-amber-300">
              {isEn ? 'Streak' : 'Racha'}
            </div>
            <div className="font-mono text-lg font-black text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
              <Flame className="w-4 h-4" />
              {storage.streak}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-center">
            <div className="text-[10px] font-extrabold uppercase text-slate-500">
              {isEn ? 'Best' : 'Mejor'}
            </div>
            <div className="font-mono text-lg font-black text-slate-900 dark:text-white">
              {storage.bestStreak}
            </div>
          </div>
        </div>
      </div>

      {/* 5 Wordle-style status squares */}
      <div className="flex items-center justify-center gap-2.5">
        {questions.map((_, idx) => {
          const val = displayResults[idx];
          const isCurrent = !isFinished && idx === stepIndex;
          return (
            <div
              key={idx}
              className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center font-mono text-sm font-black transition-all ${
                val === true
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : val === false
                  ? 'border-rose-500 bg-rose-500 text-white'
                  : isCurrent
                  ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400'
              }`}
            >
              {idx + 1}
            </div>
          );
        })}
      </div>

      {/* Active Question or Finished Share Card */}
      {!isFinished && currentQ ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <span>
              {isEn ? `Question ${stepIndex + 1} of 5` : `Pregunta ${stepIndex + 1} de 5`} · {currentQ.topic}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
            <MathText text={currentQ.prompt} />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let cls =
                'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/50 text-slate-800 dark:text-slate-100 hover:border-sky-500';
              if (selectedOption !== null) {
                if (isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (isChosen && !isCorrect) {
                  cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOption !== null}
                  data-testid={`daily-opt-${idx}`}
                  onClick={() => handleSelectOption(idx)}
                  className={`text-left rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${cls}`}
                >
                  <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">
                  {isEn ? 'Explanation:' : 'Explicación:'}
                </strong>{' '}
                <MathText text={currentQ.explanation} />
              </p>
              <button
                type="button"
                data-testid="daily-next-btn"
                onClick={handleNext}
                className="shrink-0 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-xs font-extrabold cursor-pointer"
              >
                {stepIndex + 1 < questions.length
                  ? (isEn ? 'Next' : 'Siguiente')
                  : (isEn ? 'See result' : 'Ver resultado')}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          data-testid="daily-completed-card"
          className="rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-5 shadow-sm"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 grid place-items-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {isEn ? 'Daily Challenge Completed' : 'Reto Diario Completado'}
            </p>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
              {displayResults.filter(Boolean).length} / {displayResults.length}{' '}
              {isEn ? 'correct' : 'aciertos'}
            </h2>
            {reward && (
              <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mt-1 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                +{reward.xpAwarded} XP · +{reward.coinsAwarded} {isEn ? 'coins' : 'monedas'}
              </p>
            )}
          </div>

          <div
            data-testid="daily-share-preview"
            className="rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 select-all break-words"
          >
            {shareText}
          </div>

          <button
            type="button"
            data-testid="daily-share-btn"
            onClick={handleCopyShare}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 text-sm font-extrabold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span>
              {copied
                ? (isEn ? 'Copied to clipboard!' : '¡Copiado al portapapeles!')
                : (isEn ? 'Share result' : 'Compartir resultado')}
            </span>
            {!copied && <Copy className="w-3.5 h-3.5 opacity-75" />}
          </button>
        </div>
      )}
    </section>
  );
}
