import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  Gamepad2,
  Trophy,
  Compass,
  Lightbulb,
  Users,
  Sparkles,
} from 'lucide-react';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import type { AcademicLevelId, RouteId, SubjectId, UserProgress } from '../types';
import type { DailyMissionsState } from '../services/missionsService';
import { DailyMissionsPanel } from '../components/DailyMissionsPanel';
import { getLeagueForXp } from '../services/socialService';
import { useLanguage } from '../context/LanguageContext';

interface LandingViewProps {
  progress: UserProgress;
  missionsState: DailyMissionsState;
  onClaimMission: (missionId: string) => void;
  onNavigate: (route: RouteId) => void;
  onOpenSubject: (subject: SubjectId) => void;
  onOpenPlacementTest: () => void;
  onChangeAcademicLevel: (level: AcademicLevelId) => void;
}

export function LandingView({
  progress,
  missionsState,
  onClaimMission,
  onNavigate,
  onOpenSubject,
  onOpenPlacementTest,
  onChangeAcademicLevel,
}: LandingViewProps) {
  const { t, stageText, subjectName, leagueName } = useLanguage();
  const league = getLeagueForXp(progress.xp);
  const currentStage = stageText(progress.academicLevel);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-16">
      {/* 1. Impactful Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <p className="text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-400">
            {t('landing.eyebrow')}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
            {t('landing.h1')}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {t('landing.heroDescPrefix')} (
            <strong className="text-slate-900 dark:text-white">{currentStage.label}</strong>).{' '}
            {t('landing.heroDescSuffix')}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer whitespace-nowrap"
            >
              <span>{t('landing.ctaStart')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid="landing-exams-btn"
              onClick={() => onNavigate('exams')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('landing.ctaExams')}</span>
            </button>

            <button
              type="button"
              data-testid="landing-placement-btn"
              onClick={onOpenPlacementTest}
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t('landing.ctaPlacement')}</span>
            </button>
          </div>

          {/* Compact 4-stage quick switcher */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              {t('landing.yourStage')}
            </span>
            {ACADEMIC_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChangeAcademicLevel(lvl.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  progress.academicLevel === lvl.id
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {stageText(lvl.id).shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Interactive-Style Visual Showcase */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
          <svg
            viewBox="0 0 420 235"
            role="img"
            aria-label={t('landing.h1')}
            className="w-full h-48 sm:h-52"
          >
            <defs>
              <pattern id="kinetia-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="420" height="235" rx="14" fill="url(#kinetia-hero-grid)" />
            <circle cx="336" cy="54" r="32" fill="#0284C7" fillOpacity="0.14" />
            <circle cx="336" cy="54" r="18" fill="#0284C7" />
            <path
              d="M 36 196 Q 172 22 314 166"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3.2"
              strokeDasharray="7 5"
            />
            <circle cx="176" cy="94" r="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="176" y1="94" x2="226" y2="94" stroke="#0284C7" strokeWidth="2.6" />
            <polygon points="232,94 222,89 222,99" fill="#0284C7" />
            <line x1="176" y1="94" x2="176" y2="52" stroke="#F59E0B" strokeWidth="2.6" />
            <polygon points="176,46 171,56 181,56" fill="#F59E0B" />
            <path
              d="M 32 156 Q 64 120 96 156 T 160 156 T 224 156 T 288 156"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
            />
            <polygon points="350,180 334,208 366,208" fill="#F43F5E" />
            <line
              x1="308"
              y1="178"
              x2="390"
              y2="178"
              stroke="#334155"
              className="dark:stroke-slate-300"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="314" y="160" width="18" height="16" rx="3" fill="#F43F5E" />
            <rect x="368" y="164" width="14" height="12" rx="3" fill="#6366F1" />
          </svg>

          <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div className="text-xs font-mono tabular-nums">
              <p className="text-slate-500 dark:text-slate-400">{t('landing.statusLabel')}</p>
              <p className="font-bold text-slate-900 dark:text-white">
                {t('landing.leaguePrefix')} {leagueName(league.name)} · {progress.xp} {t('common.xp')} · {progress.coins} {t('common.coins')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ranking')}
              className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('landing.viewRanking')}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Mission & Purpose */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-y border-slate-200 dark:border-slate-800 py-10">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
            {t('landing.missionEyebrow')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('landing.missionTitle')}
          </h2>
        </div>
        <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            {t('landing.missionP1Start')}{' '}
            <strong className="text-slate-900 dark:text-white">
              {t('landing.missionP1Strong')}
            </strong>{' '}
            {t('landing.missionP1End')}
          </p>
          <p>{t('landing.missionP2')}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenSubject('matematicas')}
              className="text-left group cursor-pointer"
            >
              <p className="font-display font-extrabold text-lg text-emerald-700 dark:text-emerald-400 group-hover:underline">
                {subjectName('matematicas')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('subject.matematicas.short')}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onOpenSubject('fisica')}
              className="text-left group cursor-pointer"
            >
              <p className="font-display font-extrabold text-lg text-sky-700 dark:text-sky-400 group-hover:underline">
                {subjectName('fisica')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('subject.fisica.short')}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onOpenSubject('quimica')}
              className="text-left group cursor-pointer"
            >
              <p className="font-display font-extrabold text-lg text-teal-700 dark:text-teal-400 group-hover:underline">
                {subjectName('quimica')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('subject.quimica.short')}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onOpenSubject('ingenieria')}
              className="text-left group cursor-pointer"
            >
              <p className="font-display font-extrabold text-lg text-amber-700 dark:text-amber-400 group-hover:underline">
                {subjectName('ingenieria')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('subject.ingenieria.short')}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Interactive Feature Preview Cards */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('landing.ecoTitle')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('landing.ecoSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-sky-400 dark:hover:border-sky-600 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 grid place-items-center mb-4">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {t('landing.card1Meta')}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {t('landing.card1Title')}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('landing.card1Desc')}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 dark:text-sky-400">
              <span>{t('landing.card1Cta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          <button
            type="button"
            data-testid="landing-exams-card"
            onClick={() => onNavigate('exams')}
            className="group text-left rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/40 dark:bg-indigo-950/25 p-6 flex flex-col justify-between hover:border-indigo-400 dark:hover:border-indigo-500 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 grid place-items-center mb-4">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-indigo-700 dark:text-indigo-400">
                {t('landing.card2Meta')}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {t('landing.card2Title')}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('landing.card2Desc')}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 dark:text-indigo-400">
              <span>{t('landing.card2Cta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('arcade')}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-emerald-400 dark:hover:border-emerald-600 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 grid place-items-center mb-4">
                <Gamepad2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {t('landing.card3Meta')}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {t('landing.card3Title')}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('landing.card3Desc')}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
              <span>{t('landing.card3Cta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ranking')}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-amber-400 dark:hover:border-amber-600 hover:-translate-y-0.5 transition-all shadow-xs cursor-pointer"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 grid place-items-center mb-4">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {t('landing.card4Meta')}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {t('landing.card4Title')}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('landing.card4Desc')}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400">
              <span>{t('landing.card4Cta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>
        </div>
      </section>

      {/* 4. How It Works in 3 Visual Steps */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('landing.howTitle')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('landing.howSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: t('landing.step1Title'),
              desc: t('landing.step1Desc'),
              Icon: Lightbulb,
              color: 'text-sky-600 dark:text-sky-400',
            },
            {
              step: '02',
              title: t('landing.step2Title'),
              desc: t('landing.step2Desc'),
              Icon: Compass,
              color: 'text-emerald-600 dark:text-emerald-400',
            },
            {
              step: '03',
              title: t('landing.step3Title'),
              desc: t('landing.step3Desc'),
              Icon: Users,
              color: 'text-amber-600 dark:text-amber-400',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-sm font-extrabold ${item.color}`}>
                  {item.step}.
                </span>
                <item.Icon className={`w-5 h-5 ${item.color}`} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Daily Missions Panel */}
      <DailyMissionsPanel missionsState={missionsState} onClaim={onClaimMission} />
    </div>
  );
}
