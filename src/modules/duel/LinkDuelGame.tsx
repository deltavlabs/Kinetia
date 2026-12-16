import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Clock, Copy, Share2, Swords, Trophy } from 'lucide-react';
import type { AcademicLevelId } from '../../types';
import {
  compareDuelOutcome,
  decodeDuelPayload,
  encodeDuelPayload,
  generateDuelSeed,
  getDuelQuestions,
  type DuelChallengePayload,
} from './duelEngine';
import { MathText } from '../../components/MathText';
import { useLanguage } from '../../context/LanguageContext';
import type { NewFailedQuestionInput } from '../../services/failedQuestionsService';
import type { SfxType } from '../../services/soundEngine';

interface LinkDuelGameProps {
  playerName: string;
  academicLevel: AcademicLevelId;
  incomingToken?: string | null;
  onClearIncomingToken?: () => void;
  onBack: () => void;
  onCompleteDuel: (score: number, won: boolean) => { xpAwarded: number; coinsAwarded: number };
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
}

export function LinkDuelGame({
  playerName,
  academicLevel,
  incomingToken,
  onClearIncomingToken,
  onBack,
  onCompleteDuel,
  onRecordFailedQuestion,
  onPlaySfx,
}: LinkDuelGameProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const incomingChallenge: DuelChallengePayload | null = useMemo(
    () => (incomingToken ? decodeDuelPayload(incomingToken) : null),
    [incomingToken]
  );

  const [seed, setSeed] = useState<string>(() => incomingChallenge?.seed ?? generateDuelSeed());
  const duelLevel: AcademicLevelId = incomingChallenge?.levelId ?? academicLevel;
  const questions = useMemo(() => getDuelQuestions(seed, duelLevel, lang), [seed, duelLevel, lang]);

  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [copied, setCopied] = useState(false);

  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (incomingChallenge) {
      setSeed(incomingChallenge.seed);
      setPhase('ready');
      setStepIdx(0);
      setSelectedOpt(null);
      setScore(0);
      setElapsedMs(0);
    }
  }, [incomingChallenge]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 100);
    return () => window.clearInterval(timer);
  }, [phase]);

  const startRound = () => {
    startTimeRef.current = Date.now();
    setPhase('playing');
    setStepIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setElapsedMs(0);
    setCopied(false);
  };

  const startFreshDuel = () => {
    onClearIncomingToken?.();
    setSeed(generateDuelSeed());
    setPhase('ready');
    setStepIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setElapsedMs(0);
    setCopied(false);
  };

  const currentQ = questions[stepIdx];

  const handleChoose = (optIdx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    setSelectedOpt(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    onPlaySfx?.(isCorrect ? 'correct' : 'wrong');

    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(nextScore);
    else if (onRecordFailedQuestion) {
      onRecordFailedQuestion({
        id: `duel:${seed}:${currentQ.id}`,
        source: 'duel',
        topic: currentQ.topic,
        prompt: currentQ.prompt,
        options: currentQ.options,
        correctIndex: currentQ.correctIndex,
        explanation: currentQ.explanation,
        formula: currentQ.formula,
      });
    }

    window.setTimeout(() => {
      if (stepIdx + 1 < questions.length) {
        setStepIdx((i) => i + 1);
        setSelectedOpt(null);
      } else {
        const finalMs = Math.max(200, Date.now() - startTimeRef.current);
        setElapsedMs(finalMs);
        setPhase('done');
        const won = incomingChallenge
          ? compareDuelOutcome(nextScore, finalMs, incomingChallenge.score, incomingChallenge.timeMs) === 'win'
          : true;
        onCompleteDuel(nextScore, won);
      }
    }, 550);
  };

  const shareUrl = useMemo(() => {
    const token = encodeDuelPayload({
      seed,
      challengerName: playerName || (isEn ? 'Kinetia Player' : 'Jugador Kinetia'),
      score,
      timeMs: Math.max(200, elapsedMs),
      levelId: duelLevel,
    });
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kinetia-edu.vercel.app';
    return `${origin}/?duel=${token}`;
  }, [seed, playerName, score, elapsedMs, duelLevel]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const duelOutcome = incomingChallenge
    ? compareDuelOutcome(score, elapsedMs, incomingChallenge.score, incomingChallenge.timeMs)
    : null;

  return (
    <section data-testid="link-duel-view" className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isEn ? 'Back to Arcade' : 'Volver al Arcade'}
        </button>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <Swords className="w-7 h-7 text-rose-500" />
          {isEn ? '1v1 Link Duel' : 'Duelo 1v1 por Enlace'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {isEn
            ? 'Play a timed 5-question round and send the link to a friend to compete on the exact same questions.'
            : 'Juega una ronda cronometrada de 5 preguntas y envía el enlace a un amigo para competir con exactamente las mismas preguntas.'}
        </p>
      </div>

      {phase === 'ready' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-xs">
          {incomingChallenge ? (
            <div
              data-testid="duel-incoming-banner"
              className="rounded-xl border-2 border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 p-4 space-y-1"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                {isEn ? 'Direct challenge received!' : '¡Has recibido un desafío directo!'}
              </p>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {isEn
                  ? `${incomingChallenge.challengerName} challenges you to beat their score`
                  : `${incomingChallenge.challengerName} te reta a superar su marca`}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {isEn ? 'Score to beat:' : 'Marca a batir:'}{' '}
                <strong>
                  {incomingChallenge.score}/5 {isEn ? 'correct' : 'aciertos'}
                </strong>{' '}
                {isEn ? 'in' : 'en'}{' '}
                <strong className="font-mono">{(incomingChallenge.timeMs / 1000).toFixed(1)} s</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {isEn ? 'Create your 1v1 Duel in 30 seconds' : 'Crea tu Duelo 1v1 en 30 segundos'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEn
                  ? 'Complete 5 quick questions across STEM subjects. When finished, you will get a unique link ready for WhatsApp or LinkedIn.'
                  : 'Completa 5 preguntas rápidas de distintas asignaturas STEM. Al terminar recibirás un enlace único listo para WhatsApp o LinkedIn.'}
              </p>
            </div>
          )}

          <button
            type="button"
            data-testid="duel-start-btn"
            onClick={startRound}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 text-sm font-extrabold cursor-pointer"
          >
            <Swords className="w-4 h-4" />
            {incomingChallenge
              ? (isEn ? 'Accept duel & start' : 'Aceptar duelo y empezar')
              : (isEn ? 'Start timed round' : 'Empezar ronda cronometrada')}
          </button>
        </div>
      )}

      {phase === 'playing' && currentQ && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between text-xs sm:text-sm font-mono font-bold">
            <span className="text-rose-600 dark:text-rose-400">
              {isEn ? `Question ${stepIdx + 1}/5` : `Pregunta ${stepIdx + 1}/5`} · {currentQ.topic}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <Clock className="w-4 h-4 text-sky-500" />
              {(elapsedMs / 1000).toFixed(1)}s
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
            <MathText text={currentQ.prompt} />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isChosen = selectedOpt === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let cls =
                'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/50 text-slate-800 dark:text-slate-100 hover:border-rose-500';
              if (selectedOpt !== null) {
                if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                else if (isChosen) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOpt !== null}
                  data-testid={`duel-opt-${idx}`}
                  onClick={() => handleChoose(idx)}
                  className={`text-left rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${cls}`}
                >
                  <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div
          data-testid="duel-result-card"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm"
        >
          {incomingChallenge ? (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 grid place-items-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {duelOutcome === 'win'
                  ? (isEn ? 'You won the 1v1 Duel!' : '¡Has ganado el Duelo 1v1!')
                  : duelOutcome === 'loss'
                  ? (isEn
                      ? `${incomingChallenge.challengerName} wins this round`
                      : `${incomingChallenge.challengerName} gana esta ronda`)
                  : (isEn ? 'Exact technical tie!' : '¡Empate técnico exacto!')}
              </h2>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/30 p-4">
                  <div className="text-xs font-extrabold text-sky-700 dark:text-sky-300 truncate">
                    {isEn ? `You (${playerName})` : `Tú (${playerName})`}
                  </div>
                  <div className="font-mono text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {score}/5
                  </div>
                  <div className="font-mono text-xs text-slate-500">{(elapsedMs / 1000).toFixed(1)} s</div>
                </div>
                <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/30 p-4">
                  <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300 truncate">
                    {incomingChallenge.challengerName}
                  </div>
                  <div className="font-mono text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {incomingChallenge.score}/5
                  </div>
                  <div className="font-mono text-xs text-slate-500">
                    {(incomingChallenge.timeMs / 1000).toFixed(1)} s
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                {isEn ? 'Duel ready to share!' : '¡Duelo listo para compartir!'}
              </p>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                {score} / 5 {isEn ? 'correct' : 'aciertos'} · {(elapsedMs / 1000).toFixed(1)} s
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {isEn
                  ? 'Send this link to a friend: they will play the exact same 5 questions.'
                  : 'Envía este enlace a un amigo: jugará exactamente las mismas 5 preguntas.'}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <div
              data-testid="duel-share-url"
              className="rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 font-mono text-xs text-slate-700 dark:text-slate-300 break-all"
            >
              {shareUrl}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                data-testid="duel-copy-link-btn"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>
                  {copied
                    ? (isEn ? 'Link copied!' : '¡Enlace copiado!')
                    : (isEn ? 'Copy Duel Link' : 'Copiar enlace del Duelo')}
                </span>
                {!copied && <Copy className="w-3.5 h-3.5 opacity-75" />}
              </button>
              <button
                type="button"
                onClick={startFreshDuel}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isEn ? 'Create new duel' : 'Crear nuevo duelo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
