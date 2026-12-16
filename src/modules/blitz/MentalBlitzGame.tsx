import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, Flame, RotateCcw, Trophy, Zap } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { NewFailedQuestionInput } from '../../services/failedQuestionsService';
import type { SfxType } from '../../services/soundEngine';
import { MathText } from '../../components/MathText';

interface BlitzQuestion {
  prompt: string;
  promptEn: string;
  options: [string, string, string, string];
  correctIdx: number;
  tag: string;
  tagEn: string;
}

const BLITZ_POOL: BlitzQuestion[] = [
  { tag: 'Ley de Ohm', tagEn: 'Ohm’s Law', prompt: 'V = 12 V, R = 4 Ω → ¿Corriente I?', promptEn: 'V = 12 V, R = 4 Ω → Current I?', options: ['3 A', '48 A', '0.33 A', '8 A'], correctIdx: 0 },
  { tag: 'Palancas', tagEn: 'Levers', prompt: '5 kg a 4 m → ¿Momento de torsión?', promptEn: '5 kg at 4 m → Torque?', options: ['9 kg·m', '20 kg·m', '1.25 kg·m', '40 kg·m'], correctIdx: 1 },
  { tag: 'Trigonometría', tagEn: 'Trigonometry', prompt: '¿Valor exacto de sen(30°)?', promptEn: 'Exact value of sin(30°)?', options: ['0.5', '1', '0.866', '0'], correctIdx: 0 },
  { tag: 'Vectores', tagEn: 'Vectors', prompt: 'Magnitud del vector (6, 8):', promptEn: 'Magnitude of vector (6, 8):', options: ['14', '10', '48', '7'], correctIdx: 1 },
  { tag: 'Ondas', tagEn: 'Waves', prompt: 'Frecuencia f = 4 Hz → ¿Período T?', promptEn: 'Frequency f = 4 Hz → Period T?', options: ['4 s', '0.25 s', '2 s', '0.5 s'], correctIdx: 1 },
  { tag: 'Potencia', tagEn: 'Power', prompt: 'V = 5 V, I = 2 A → ¿Potencia P = V·I?', promptEn: 'V = 5 V, I = 2 A → Power P = V·I?', options: ['2.5 W', '7 W', '10 W', '20 W'], correctIdx: 2 },
  { tag: 'Cinemática', tagEn: 'Kinematics', prompt: 'Velocidad constante 15 m/s durante 4 s → distancia:', promptEn: 'Constant velocity 15 m/s for 4 s → distance:', options: ['60 m', '19 m', '3.75 m', '45 m'], correctIdx: 0 },
  { tag: 'Resistencias', tagEn: 'Resistors', prompt: '100 Ω y 330 Ω en serie → R total:', promptEn: '100 Ω and 330 Ω in series → total R:', options: ['230 Ω', '430 Ω', '76 Ω', '3300 Ω'], correctIdx: 1 },
  { tag: 'Trigonometría', tagEn: 'Trigonometry', prompt: '¿Valor exacto de cos(0°)?', promptEn: 'Exact value of cos(0°)?', options: ['0', '0.5', '1', '−1'], correctIdx: 2 },
  { tag: 'Fuerza', tagEn: 'Force', prompt: 'Masa 4 kg con aceleración 3 m/s² → F = m·a:', promptEn: 'Mass 4 kg with acceleration 3 m/s² → F = m·a:', options: ['7 N', '12 N', '1.3 N', '24 N'], correctIdx: 1 },
  { tag: 'Cálculo', tagEn: 'Calculus', prompt: 'Derivada de f(x) = 3x² en x = 2:', promptEn: 'Derivative of f(x) = 3x² at x = 2:', options: ['6', '12', '4', '18'], correctIdx: 1 },
  { tag: 'Palancas', tagEn: 'Levers', prompt: '8 kg a 3 m equilibran 4 kg a:', promptEn: '8 kg at 3 m balances 4 kg at:', options: ['2 m', '6 m', '4 m', '12 m'], correctIdx: 1 },
];

interface MentalBlitzGameProps {
  bestScore: number;
  onFinish: (score: number, hits: number) => { xpAwarded: number; coinsAwarded: number };
  onBack: () => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
}

export function MentalBlitzGame({
  bestScore,
  onFinish,
  onBack,
  onRecordFailedQuestion,
  onPlaySfx,
}: MentalBlitzGameProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(45);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [streak, setStreak] = useState(0);
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null);
  const [reward, setReward] = useState<{ xpAwarded: number; coinsAwarded: number } | null>(null);

  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      setPhase('done');
      const r = onFinish(score, hits);
      setReward(r);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, timeLeft, score, hits, onFinish]);

  const start = () => {
    setPhase('playing');
    setTimeLeft(45);
    setQIdx(0);
    setScore(0);
    setHits(0);
    setStreak(0);
    setFlash(null);
    setReward(null);
  };

  const current = BLITZ_POOL[qIdx % BLITZ_POOL.length];

  const answer = (idx: number) => {
    if (phase !== 'playing') return;
    if (idx === current.correctIdx) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setHits((h) => h + 1);
      setScore((s) => s + 25 + Math.min(25, nextStreak * 5));
      setFlash('ok');
      onPlaySfx?.('correct');
    } else {
      setStreak(0);
      setFlash('bad');
      onPlaySfx?.('wrong');
      const poolIndex = qIdx % BLITZ_POOL.length;
      const qTag = isEn ? current.tagEn : current.tag;
      const qPrompt = isEn ? current.promptEn : current.prompt;
      onRecordFailedQuestion?.({
        id: `blitz:${poolIndex}`,
        source: 'blitz',
        topic: qTag,
        prompt: qPrompt,
        options: [...current.options],
        correctIndex: current.correctIdx,
        explanation: `${qTag}: ${qPrompt} → ${current.options[current.correctIdx]}.`,
      });
    }
    window.setTimeout(() => {
      setFlash(null);
      setQIdx((i) => i + 1);
    }, 180);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t('arcade.backToArcade')}
        </button>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('arcade.sim.blitz.title')}
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t('arcade.sim.blitz.desc')} · {t('arcade.bestScore', { score: bestScore })}
        </p>
      </div>

      {phase === 'ready' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 space-y-4 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isEn
              ? 'How many engineering calculations can you solve in 45 seconds?'
              : '¿Cuántos cálculos de ingeniería resuelves en 45 segundos?'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn
              ? 'Chain consecutive correct answers to multiply your score and earn bonus XP and coins when time runs out.'
              : 'Encadena aciertos seguidos para multiplicar tu puntuación y ganar XP y monedas extra al finalizar.'}
          </p>
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm transition-colors"
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>{isEn ? 'Start time trial' : 'Empezar contrarreloj'}</span>
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div
          className={`rounded-2xl border bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs transition-colors ${
            flash === 'ok'
              ? 'border-emerald-500'
              : flash === 'bad'
              ? 'border-rose-500'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-sm font-bold tabular-nums">
            <span className="text-slate-600 dark:text-slate-300">{isEn ? current.tagEn : current.tag}</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Flame className="w-4 h-4" aria-hidden="true" />x{streak}
              </span>
              <span className="text-sky-700 dark:text-sky-400">{score} pts</span>
              <span className={`inline-flex items-center gap-1 ${timeLeft <= 10 ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
                <Clock className="w-4 h-4" aria-hidden="true" />
                {timeLeft}s
              </span>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white py-3">
            <MathText text={isEn ? current.promptEn : current.prompt} />
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {current.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => answer(idx)}
                className="py-4 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-base font-bold text-slate-900 dark:text-white transition-colors"
              >
                <MathText text={opt} />
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 space-y-5 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 grid place-items-center">
              <Trophy className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-mono text-amber-700 dark:text-amber-400">
                {isEn ? 'Time completed' : 'Tiempo completado'}
              </p>
              <h2 className="text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                {score} pts
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {hits} {isEn ? 'correct' : 'aciertos'}
                {reward ? ` · +${reward.xpAwarded} XP · +${reward.coinsAwarded} ${isEn ? 'coins' : 'monedas'}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{isEn ? 'Play again' : 'Jugar otra vez'}</span>
          </button>
        </div>
      )}
    </section>
  );
}
