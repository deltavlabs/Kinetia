import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Cpu,
  Flame,
  FlaskConical,
  Scale,
  Target,
  Waves,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../locales/translations';
import type { Difficulty, ModuleId, UserProgress } from '../types';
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
import type { NewFailedQuestionInput } from '../services/failedQuestionsService';
import type { SfxType } from '../services/soundEngine';

interface ArcadeViewProps {
  initialGame?: ModuleId | null;
  progress: UserProgress;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onFinishQuiz: (score: number, correctCount: number) => number;
  onFinishBlitz: (score: number, hits: number) => { xpAwarded: number; coinsAwarded: number };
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
  progress,
  onCompleteLevel,
  onFinishQuiz,
  onFinishBlitz,
  onRecordFailedQuestion,
  onPlaySfx,
}: ArcadeViewProps) {
  const { t } = useLanguage();
  const [activeGame, setActiveGame] = useState<ModuleId | null>(initialGame);
  const todayIso = getTodayIso();

  useEffect(() => {
    if (initialGame) setActiveGame(initialGame);
  }, [initialGame]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeGame]);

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
