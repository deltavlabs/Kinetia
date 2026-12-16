import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Compass,
  Cpu,
  Crown,
  Flame,
  FlaskConical,
  Scale,
  Swords,
  Target,
  Waves,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../locales/translations';
import type { Difficulty, ModuleId, SubjectId, UserAccount, UserProgress } from '../types';
import { countModuleCompleted, getTodayIso } from '../engine/progress';
import { BallisticsLab } from '../modules/ballistics/BallisticsLab';
import { CircuitsLab } from '../modules/circuits/CircuitsLab';
import { WavesLab } from '../modules/waves/WavesLab';
import { BalanceLab } from '../modules/balance/BalanceLab';
import { VectorsLab } from '../modules/vectors/VectorsLab';
import { ChemistryLab } from '../modules/chemistry/ChemistryLab';
import { ThermoLab } from '../modules/thermo/ThermoLab';
import { QuizLab } from '../modules/quiz/QuizLab';
import { MentalBlitzGame } from '../modules/blitz/MentalBlitzGame';
import { KinetiaTriviaGame } from '../modules/trivia/KinetiaTriviaGame';
import { KinetiaDailyGame } from '../modules/daily/KinetiaDailyGame';
import { LinkDuelGame } from '../modules/duel/LinkDuelGame';
import { TRIVIA_CHARACTERS, TriviaCharacterAvatar } from '../components/TriviaCharacters';
import type { NewFailedQuestionInput } from '../services/failedQuestionsService';
import type { SfxType } from '../services/soundEngine';

interface ArcadeViewProps {
  initialGame?: ModuleId | null;
  initialTriviaCode?: string | null;
  onClearTriviaCode?: () => void;
  initialDuelToken?: string | null;
  onClearDuelToken?: () => void;
  account?: UserAccount | null;
  progress: UserProgress;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onFinishQuiz: (score: number, correctCount: number) => number;
  onFinishBlitz: (score: number, hits: number) => { xpAwarded: number; coinsAwarded: number };
  onUnlockTriviaCharacters?: (chars: SubjectId[], xpBonus: number, coinsBonus: number) => void;
  onCompleteDaily?: (score: number, total: number) => { xpAwarded: number; coinsAwarded: number };
  onCompleteDuel?: (score: number, won: boolean) => { xpAwarded: number; coinsAwarded: number };
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
}

interface ArcadeCardDef {
  id: ModuleId;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Icon: typeof Zap;
  accent: string;
  featured?: boolean;
  hasLevels?: boolean;
}

const ARCADE_GAMES: ArcadeCardDef[] = [
  {
    id: 'quiz',
    titleKey: 'arcade.sim.quiz.title',
    descKey: 'arcade.sim.quiz.desc',
    Icon: Zap,
    accent: 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300',
    featured: true,
  },
  {
    id: 'blitz',
    titleKey: 'arcade.sim.blitz.title',
    descKey: 'arcade.sim.blitz.desc',
    Icon: Clock,
    accent: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300',
    featured: true,
  },
  {
    id: 'vectors',
    titleKey: 'arcade.sim.vectors.title',
    descKey: 'arcade.sim.vectors.desc',
    Icon: Compass,
    accent: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300',
    hasLevels: true,
  },
  {
    id: 'ballistics',
    titleKey: 'arcade.sim.ballistics.title',
    descKey: 'arcade.sim.ballistics.desc',
    Icon: Target,
    accent: 'bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300',
    hasLevels: true,
  },
  {
    id: 'circuits',
    titleKey: 'arcade.sim.circuits.title',
    descKey: 'arcade.sim.circuits.desc',
    Icon: Cpu,
    accent: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300',
    hasLevels: true,
  },
  {
    id: 'waves',
    titleKey: 'arcade.sim.waves.title',
    descKey: 'arcade.sim.waves.desc',
    Icon: Waves,
    accent: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300',
    hasLevels: true,
  },
  {
    id: 'chemistry',
    titleKey: 'arcade.sim.chemistry.title',
    descKey: 'arcade.sim.chemistry.desc',
    Icon: FlaskConical,
    accent: 'bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300',
    hasLevels: true,
  },
  {
    id: 'thermo',
    titleKey: 'arcade.sim.thermo.title',
    descKey: 'arcade.sim.thermo.desc',
    Icon: Flame,
    accent: 'bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300',
    hasLevels: true,
  },
  {
    id: 'balance',
    titleKey: 'arcade.sim.balance.title',
    descKey: 'arcade.sim.balance.desc',
    Icon: Scale,
    accent: 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300',
    hasLevels: true,
  },
];

export function ArcadeView({
  initialGame = null,
  initialTriviaCode = null,
  onClearTriviaCode,
  initialDuelToken = null,
  onClearDuelToken,
  account = null,
  progress,
  onCompleteLevel,
  onFinishQuiz,
  onFinishBlitz,
  onUnlockTriviaCharacters,
  onCompleteDaily,
  onCompleteDuel,
  onRecordFailedQuestion,
  onPlaySfx,
}: ArcadeViewProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
  const [activeGame, setActiveGame] = useState<ModuleId | null>(
    initialDuelToken ? 'duel' : initialTriviaCode ? 'trivia' : initialGame
  );
  const todayIso = getTodayIso();

  useEffect(() => {
    if (initialDuelToken) {
      setActiveGame('duel');
    } else if (initialTriviaCode) {
      setActiveGame('trivia');
    } else if (initialGame) {
      setActiveGame(initialGame);
    }
  }, [initialGame, initialTriviaCode, initialDuelToken]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeGame]);

  if (activeGame === 'trivia') {
    return (
      <KinetiaTriviaGame
        account={account}
        academicLevel={progress.academicLevel}
        collectedCharacters={progress.triviaCharacters ?? []}
        initialRoomCode={initialTriviaCode}
        onClearInitialRoomCode={onClearTriviaCode}
        onUnlockCharacters={(chars, xp, coins) =>
          onUnlockTriviaCharacters?.(chars, xp, coins)
        }
        onRecordFailedQuestion={onRecordFailedQuestion}
        onPlaySfx={onPlaySfx}
        onBack={() => setActiveGame(null)}
      />
    );
  }

  if (activeGame === 'daily') {
    return (
      <KinetiaDailyGame
        userUid={account?.id}
        onBack={() => setActiveGame(null)}
        onCompleteDaily={(score, total) =>
          onCompleteDaily
            ? onCompleteDaily(score, total)
            : { xpAwarded: score * 15, coinsAwarded: score * 5 }
        }
        onRecordFailedQuestion={onRecordFailedQuestion}
        onPlaySfx={onPlaySfx}
      />
    );
  }

  if (activeGame === 'duel') {
    return (
      <LinkDuelGame
        playerName={account?.displayName || (isEn ? 'Kinetia Player' : 'Jugador Kinetia')}
        academicLevel={progress.academicLevel}
        incomingToken={initialDuelToken}
        onClearIncomingToken={onClearDuelToken}
        onBack={() => setActiveGame(null)}
        onCompleteDuel={(score, won) =>
          onCompleteDuel
            ? onCompleteDuel(score, won)
            : { xpAwarded: score * 12 + (won ? 20 : 0), coinsAwarded: score * 4 + (won ? 10 : 0) }
        }
        onRecordFailedQuestion={onRecordFailedQuestion}
        onPlaySfx={onPlaySfx}
      />
    );
  }

  if (activeGame === 'quiz') {
    return (
      <QuizLab
        bestScore={progress.quizBestScore}
        dailyCompleted={progress.dailyQuizCompletedDate === todayIso}
        onFinishQuiz={onFinishQuiz}
        onBack={() => setActiveGame(null)}
        onRecordFailedQuestion={onRecordFailedQuestion}
        onPlaySfx={onPlaySfx}
      />
    );
  }
  if (activeGame === 'blitz') {
    return (
      <MentalBlitzGame
        bestScore={progress.blitzBestScore}
        onFinish={onFinishBlitz}
        onBack={() => setActiveGame(null)}
        onRecordFailedQuestion={onRecordFailedQuestion}
        onPlaySfx={onPlaySfx}
      />
    );
  }
  if (activeGame === 'vectors') {
    return (
      <VectorsLab
        theme={progress.theme}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'ballistics') {
    return (
      <BallisticsLab
        theme={progress.theme}
        academicLevel={progress.academicLevel}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'circuits') {
    return (
      <CircuitsLab
        theme={progress.theme}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'waves') {
    return (
      <WavesLab
        theme={progress.theme}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'chemistry') {
    return (
      <ChemistryLab
        theme={progress.theme}
        academicLevel={progress.academicLevel}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'thermo') {
    return (
      <ThermoLab
        theme={progress.theme}
        academicLevel={progress.academicLevel}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }
  if (activeGame === 'balance') {
    return (
      <BalanceLab
        theme={progress.theme}
        completedLevels={progress.completedLevels}
        onCompleteLevel={onCompleteLevel}
        onBack={() => setActiveGame(null)}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            {t('arcade.eyebrow')}
          </p>
          <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('arcade.title')}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t('arcade.subtitle')}
          </p>
        </div>

        <div className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
          {t('arcade.sim.quiz.title')}:{' '}
          <strong className="text-slate-900 dark:text-white">{progress.quizBestScore}</strong>
          <span className="mx-2" aria-hidden="true">·</span>
          {t('arcade.sim.blitz.title')}:{' '}
          <strong className="text-slate-900 dark:text-white">{progress.blitzBestScore}</strong>
        </div>
      </div>

      {/* Headline Competitive & Viral Modes: Kinetia Trivia, Kinetia Daily, Duelo 1v1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Kinetia Trivia Hero Card */}
        <button
          type="button"
          data-testid="arcade-card-trivia"
          onClick={() => setActiveGame('trivia')}
          className="lg:col-span-6 group text-left rounded-2xl border-2 border-amber-300 dark:border-amber-700/80 bg-gradient-to-br from-amber-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/40 p-6 flex flex-col justify-between hover:-translate-y-0.5 transition-all shadow-sm cursor-pointer"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Crown className="w-4 h-4" />
                {isEn ? 'Online Multiplayer · 8 Characters' : 'Multijugador Online · 8 Personajes'}
              </span>
              <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                {(progress.triviaCharacters ?? []).length}/8 {isEn ? 'collected' : 'coleccionados'}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Kinetia Trivia
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn
                ? 'Spin the 8-subject STEM wheel, play turn-based matches online with friends or against Kinetia Bot, and collect Sigma, Newton, Alqui, Torque, Bit, Volt, Delta, and Gauss.'
                : 'Gira la ruleta de 8 asignaturas STEM, juega online por turnos contra amigos o contra Kinetia Bot y colecciona a Sigma, Newton, Alqui, Torque, Bit, Volt, Delta y Gauss.'}
            </p>
            <div className="flex items-center gap-1.5 pt-1 overflow-x-auto">
              {TRIVIA_CHARACTERS.map((ch) => (
                <TriviaCharacterAvatar key={ch.id} subjectId={ch.id} size={36} />
              ))}
            </div>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-black text-amber-700 dark:text-amber-400">
            <span>{isEn ? 'Enter Kinetia Trivia' : 'Entrar a Kinetia Trivia'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Kinetia Daily Card */}
        <button
          type="button"
          data-testid="arcade-card-daily"
          onClick={() => setActiveGame('daily')}
          className="lg:col-span-3 group text-left rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-emerald-500 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 grid place-items-center">
              <CalendarDays className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              Kinetia Daily
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn
                ? '5 daily questions identical for everyone, Wordle-style. Keep your streak alive and share your 🟩🟥 grid.'
                : '5 preguntas únicas al día para todo el mundo estilo Wordle. Mantén tu racha y comparte tus cuadros 🟩🟥.'}
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
            <span>{isEn ? "Play today's challenge" : 'Jugar reto de hoy'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* 1v1 Link Duel Card */}
        <button
          type="button"
          data-testid="arcade-card-duel"
          onClick={() => setActiveGame('duel')}
          className="lg:col-span-3 group text-left rounded-2xl border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-rose-500 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 grid place-items-center">
              <Swords className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {isEn ? 'Create 1v1 Duel' : 'Crear Duelo 1v1'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn
                ? 'Timed 5-question round with a shareable link to challenge friends via WhatsApp or LinkedIn.'
                : 'Ronda cronometrada de 5 preguntas con enlace directo para retar por WhatsApp o LinkedIn.'}
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-700 dark:text-rose-400">
            <span>{isEn ? 'Challenge a friend' : 'Retar a un amigo'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>

      {/* Featured Timed Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ARCADE_GAMES.filter((g) => g.featured).map((game) => (
          <button
            key={game.id}
            type="button"
            data-testid={`arcade-card-${game.id}`}
            onClick={() => setActiveGame(game.id)}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-indigo-400 dark:hover:border-indigo-500 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl grid place-items-center ${game.accent}`}>
                  <game.Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {t('arcade.bestScore', {
                    score: game.id === 'quiz' ? progress.quizBestScore : progress.blitzBestScore,
                  })}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {t(game.titleKey)}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t(game.descKey)}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 dark:text-indigo-400">
              <span>{t('arcade.playNow')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      {/* Puzzles & Free-Play Simulators */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {t('landing.card3Title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARCADE_GAMES.filter((g) => !g.featured).map((game) => (
            <button
              key={game.id}
              type="button"
              data-testid={`arcade-card-${game.id}`}
              onClick={() => setActiveGame(game.id)}
              className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className={`w-10 h-10 rounded-xl grid place-items-center ${game.accent}`}>
                    <game.Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {t('arcade.levelsDone', { done: countModuleCompleted(progress, game.id) })}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(game.titleKey)}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(game.descKey)}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 dark:text-sky-400">
                <span>{t('arcade.playNow')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
