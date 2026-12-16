import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  RotateCcw,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  QUESTION_SECONDS,
  QUIZ_LENGTH,
  buildShareableSummary,
  calculateQuestionPoints,
  selectDailyQuestions,
} from '../../engine/quiz';
import { getTodayIso } from '../../engine/progress';
import { QuizDiagram } from './QuizDiagram';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { MathText } from '../../components/MathText';
import { useLanguage } from '../../context/LanguageContext';
import type { NewFailedQuestionInput } from '../../services/failedQuestionsService';
import type { SfxType } from '../../services/soundEngine';

interface QuizLabProps {
  bestScore: number;
  dailyCompleted: boolean;
  onFinishQuiz: (score: number, correctCount: number) => number;
  onBack: () => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
}

type QuizPhase = 'intro' | 'playing' | 'summary';

export function QuizLab({
  bestScore,
  dailyCompleted,
  onFinishQuiz,
  onBack,
  onRecordFailedQuestion,
  onPlaySfx,
}: QuizLabProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const todayIso = useMemo(() => getTodayIso(), []);
  const [seedSuffix, setSeedSuffix] = useState('');
  const questions = useMemo(
    () => selectDailyQuestions(`${todayIso}${seedSuffix}`, QUIZ_LENGTH),
    [todayIso, seedSuffix]
  );

  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answered = selectedOption !== null || timedOut;

  // Countdown timer while question is active
  useEffect(() => {
    if (phase !== 'playing' || answered) return;
    if (secondsLeft <= 0) {
      setTimedOut(true);
      setResults((prev) => [...prev, false]);
      onPlaySfx?.('wrong');
      if (currentQuestion) {
        onRecordFailedQuestion?.({
          id: `quiz:${currentQuestion.id}`,
          source: 'quiz',
          topic: isEn ? currentQuestion.topicEn : currentQuestion.topic,
          prompt: isEn ? currentQuestion.promptEn : currentQuestion.prompt,
          options: isEn ? currentQuestion.optionsEn : currentQuestion.options,
          correctIndex: currentQuestion.correctIndex,
          explanation: isEn ? currentQuestion.explanationEn : currentQuestion.explanation,
          formula: isEn ? currentQuestion.formulaEn : currentQuestion.formula,
        });
      }
      return;
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [phase, answered, secondsLeft, currentQuestion, onPlaySfx, onRecordFailedQuestion, isEn]);

  const startQuiz = (practiceVariant = false) => {
    if (practiceVariant) {
      setSeedSuffix(`-${Date.now()}`);
    } else {
      setSeedSuffix('');
    }
    setPhase('playing');
    setCurrentIndex(0);
    setSecondsLeft(QUESTION_SECONDS);
    setSelectedOption(null);
    setTimedOut(false);
    setScore(0);
    setResults([]);
    setXpAwarded(null);
    setCopied(false);
  };

  const handleSelectOption = (idx: number) => {
    if (answered || !currentQuestion) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      onPlaySfx?.('correct');
    } else {
      onPlaySfx?.('wrong');
      onRecordFailedQuestion?.({
        id: `quiz:${currentQuestion.id}`,
        source: 'quiz',
        topic: isEn ? currentQuestion.topicEn : currentQuestion.topic,
        prompt: isEn ? currentQuestion.promptEn : currentQuestion.prompt,
        options: isEn ? currentQuestion.optionsEn : currentQuestion.options,
        correctIndex: currentQuestion.correctIndex,
        explanation: isEn ? currentQuestion.explanationEn : currentQuestion.explanation,
        formula: isEn ? currentQuestion.formulaEn : currentQuestion.formula,
      });
    }
    const pts = calculateQuestionPoints(isCorrect, secondsLeft);
    setScore((prev) => prev + pts);
    setResults((prev) => [...prev, isCorrect]);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSecondsLeft(QUESTION_SECONDS);
      setSelectedOption(null);
      setTimedOut(false);
    } else {
      const correctCount = results.filter(Boolean).length;
      const earned = onFinishQuiz(score, correctCount);
      setXpAwarded(earned);
      setPhase('summary');
    }
  };

  const shareText = useMemo(
    () => buildShareableSummary(todayIso, score, results, lang),
    [todayIso, score, results, lang]
  );

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-6">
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
            {t('arcade.sim.quiz.title')}
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t('arcade.sim.quiz.desc')} · {t('arcade.bestScore', { score: bestScore })}
        </p>
      </div>

      {phase === 'intro' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>{isEn ? 'Daily edition' : 'Edición diaria'} · {todayIso}</span>
                {dailyCompleted && <span>· {isEn ? 'Completed today' : 'Completado hoy'}</span>}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isEn
                  ? 'Test your engineering intuition in 2 minutes'
                  : 'Pon a prueba tu intuición de ingeniería en 2 minutos'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEn
                  ? `Each question includes a technical diagram and ${QUESTION_SECONDS} seconds on the clock. The faster you answer correctly, the bigger your speed bonus.`
                  : `Cada pregunta incluye un diagrama técnico y ${QUESTION_SECONDS} segundos en el reloj. Cuanto más rápido aciertes, mayor bonificación de velocidad obtendrás.`}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startQuiz(false)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white dark:text-slate-950 font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {dailyCompleted
                      ? (isEn ? 'Replay today’s challenge' : 'Repetir reto de hoy')
                      : (isEn ? 'Start daily challenge' : 'Empezar reto diario')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => startQuiz(true)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-colors"
                >
                  {isEn ? 'Random practice' : 'Práctica aleatoria'}
                </button>
              </div>
            </div>

            <QuizDiagram id="gears_direction" />
          </div>
        </div>
      )}

      {phase === 'playing' && currentQuestion && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-xs space-y-5">
          {/* Top Question Progress & Timer */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm font-mono font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              {isEn ? 'Question' : 'Pregunta'} {currentIndex + 1}/{questions.length} · {isEn ? currentQuestion.topicEn : currentQuestion.topic}
            </div>
            <div className="flex items-center gap-4 text-xs sm:text-sm font-mono font-bold tabular-nums">
              <span className="text-indigo-700 dark:text-indigo-400">{score} pts</span>
              <span
                className={`inline-flex items-center gap-1 ${
                  secondsLeft <= 5 && !answered
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                <Clock className="w-4 h-4" aria-hidden="true" />
                {secondsLeft}s
              </span>
            </div>
          </div>

          {/* Timer Bar */}
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                secondsLeft <= 5 ? 'bg-rose-500' : 'bg-indigo-600 dark:bg-indigo-400'
              }`}
              style={{ width: `${(secondsLeft / QUESTION_SECONDS) * 100}%` }}
            />
          </div>

          {/* Dynamic Visual Diagram */}
          <QuizDiagram id={currentQuestion.diagram} />

          {/* Question Prompt */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            <MathText text={isEn ? currentQuestion.promptEn : currentQuestion.prompt} />
          </h2>

          {/* Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(isEn ? currentQuestion.optionsEn : currentQuestion.options).map((opt, idx) => {
              const isCorrect = idx === currentQuestion.correctIndex;
              const isSelected = idx === selectedOption;

              let btnStyle =
                'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 text-slate-800 dark:text-slate-100';
              if (answered) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100';
                } else if (isSelected && !isCorrect) {
                  btnStyle =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100';
                } else {
                  btnStyle =
                    'border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`text-left p-4 rounded-xl border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${btnStyle}`}
                >
                  <span className="font-mono font-bold mr-2 opacity-60">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback & Formula */}
          {answered && (
            <div className="space-y-3 pt-1">
              <FeedbackBanner
                tone={selectedOption === currentQuestion.correctIndex ? 'success' : 'error'}
                title={
                  selectedOption === currentQuestion.correctIndex
                    ? (isEn ? 'Correct answer!' : '¡Respuesta correcta!')
                    : timedOut
                    ? (isEn ? 'Time is up' : 'Se acabó el tiempo')
                    : (isEn ? 'Not quite — check the physical principle' : 'No exactamente — fíjate en el principio físico')
                }
                explanation={isEn ? currentQuestion.explanationEn : currentQuestion.explanation}
              />

              <FormulaToggle formula={isEn ? currentQuestion.formulaEn : currentQuestion.formula} />

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-sm transition-colors"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? (isEn ? 'Next question' : 'Siguiente pregunta')
                      : (isEn ? 'See final score' : 'Ver puntuación final')}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'summary' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 grid place-items-center shrink-0">
                <Trophy className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                  {isEn ? 'Challenge completed' : 'Reto completado'} · {todayIso}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                  {score} {isEn ? 'points' : 'puntos'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {isEn
                    ? `${results.filter(Boolean).length} of ${results.length} correct`
                    : `${results.filter(Boolean).length} de ${results.length} aciertos`}
                  {xpAwarded ? (isEn ? ` · +${xpAwarded} XP earned` : ` · +${xpAwarded} XP ganados`) : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5" aria-label={isEn ? 'Visual summary of answers' : 'Resumen visual de respuestas'}>
              {results.map((ok, idx) => (
                <span
                  key={idx}
                  className={`w-8 h-8 rounded-lg grid place-items-center text-xs font-mono font-bold ${
                    ok
                      ? 'bg-emerald-500 text-white'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {idx + 1}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line">
            {shareText}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white dark:text-slate-950 font-bold text-sm transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>
                {copied
                  ? (isEn ? 'Result copied!' : '¡Resultado copiado!')
                  : (isEn ? 'Copy shareable result' : 'Copiar resultado compartible')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => startQuiz(true)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{isEn ? 'Play another round' : 'Jugar otra ronda'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
