import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  FileSpreadsheet,
  FlaskConical,
  Gamepad2,
  GitBranch,
  Atom,
  Layers,
  LayoutGrid,
  Sigma,
  Star,
  Cpu,
  Code2,
  Zap,
  Rocket,
  BarChart3,
  Sliders,
} from 'lucide-react';
import {
  getCurriculumForLevel,
  isBranchCompleted,
  SUBJECT_TO_LAB_ID,
  type CourseBranch,
  type InteractiveLesson,
} from '../data/curriculum';
import { getFlashcards } from '../data/flashcards';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';
import type { AcademicLevelId, Difficulty, LabId, ModuleId, SubjectId, UserProgress } from '../types';
import { countModuleCompleted } from '../engine/progress';
import type { DailyMissionsState } from '../services/missionsService';
import {
  makeStudyItemKey,
  type StudyToolsState,
} from '../services/studyToolsService';
import { DailyMissionsPanel } from '../components/DailyMissionsPanel';
import { InteractiveLessonView } from '../components/InteractiveLessonView';
import { FlashcardsDeck } from '../components/FlashcardsDeck';
import { FormulaSheetView } from '../components/FormulaSheetView';
import { MathFormula } from '../components/MathFormula';
import { MathText } from '../components/MathText';
import { SkillTreeView } from '../components/SkillTreeView';
import {
  getSubjectCompletionStats,
  type IssuedCertificate,
} from '../services/certificatesService';
import type { CertificateData } from '../components/CertificateModal';
import { BallisticsLab } from '../modules/ballistics/BallisticsLab';
import { CircuitsLab } from '../modules/circuits/CircuitsLab';
import { WavesLab } from '../modules/waves/WavesLab';
import { BalanceLab } from '../modules/balance/BalanceLab';
import { VectorsLab } from '../modules/vectors/VectorsLab';
import { ChemistryLab } from '../modules/chemistry/ChemistryLab';
import { ThermoLab } from '../modules/thermo/ThermoLab';
import type { NewFailedQuestionInput } from '../services/failedQuestionsService';
import type { SfxType } from '../services/soundEngine';

export interface CourseDeepLinkTarget {
  subjectId?: SubjectId;
  branchId?: string;
  lessonId?: string;
  mode?: 'branches' | 'formulas' | 'flashcards';
  nonce?: number;
}

interface CoursesViewProps {
  initialSubject: SubjectId;
  deepLinkTarget?: CourseDeepLinkTarget | null;
  studentName: string;
  progress: UserProgress;
  missionsState: DailyMissionsState;
  onClaimMission: (missionId: string) => void;
  onCompleteLesson: (lessonId: string, subject: SubjectId) => { xpAwarded: number; coinsAwarded: number };
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onSubjectContextChange?: (context: string) => void;
  onOpenReferences: () => void;
  onOpenCertificate: (cert: CertificateData) => void;
  onChangeAcademicLevel: (level: AcademicLevelId) => void;
  studyTools?: StudyToolsState;
  onToggleFavoriteLesson?: (lesson: {
    lessonId: string;
    title: string;
    subtitle: string;
    levelId: AcademicLevelId;
    subjectId: SubjectId;
    branchId: string;
  }) => void;
  onSaveLessonNote?: (lessonId: string, title: string, content: string) => void;
  onOpenNotebook?: () => void;
  issuedCertificates?: IssuedCertificate[];
  failedQuestionsCount?: number;
  onOpenErrorBank?: () => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
  onOpenLab?: (labId: LabId) => void;
}

const SUBJECT_ICON: Record<SubjectId, typeof Atom> = {
  fisica: Atom,
  matematicas: Sigma,
  quimica: FlaskConical,
  ingenieria: Cpu,
  computer_science: Code2,
  electronics: Zap,
  aerospace: Rocket,
  data_science: BarChart3,
};

export function CoursesView({
  initialSubject,
  deepLinkTarget,
  studentName,
  progress,
  missionsState,
  onClaimMission,
  onCompleteLesson,
  onCompleteLevel,
  onSubjectContextChange,
  onOpenReferences,
  onOpenCertificate,
  studyTools,
  onToggleFavoriteLesson,
  onSaveLessonNote,
  onOpenNotebook,
  issuedCertificates = [],
  failedQuestionsCount = 0,
  onOpenErrorBank,
  onRecordFailedQuestion,
  onPlaySfx,
  onOpenLab,
}: CoursesViewProps) {
  const { lang, t, stageText, subjectName, topicTitle } = useLanguage();
  const stageMeta = stageText(progress.academicLevel);
  const subjects = useMemo(
    () => getCurriculumForLevel(progress.academicLevel, lang),
    [progress.academicLevel, lang]
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>(initialSubject);
  const [subjectViewMode, setSubjectViewMode] = useState<'branches' | 'formulas' | 'flashcards'>('branches');
  const [topicsDisplayMode, setTopicsDisplayMode] = useState<'list' | 'tree'>('list');
  const [activeBranchId, setActiveBranchId] = useState<string | null>(null);
  const [branchTab, setBranchTab] = useState<'theory' | 'minigame'>('theory');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Sync subject if academic level changes and current subject isn't in the new level
  useEffect(() => {
    const exists = subjects.some((s) => s.id === selectedSubjectId);
    if (!exists && subjects[0]) {
      setSelectedSubjectId(subjects[0].id);
    }
    setActiveBranchId(null);
    setActiveLessonId(null);
  }, [progress.academicLevel, subjects]);

  // Apply deep link from Global Search or Footer
  useEffect(() => {
    if (!deepLinkTarget) return;
    if (deepLinkTarget.subjectId && subjects.some((s) => s.id === deepLinkTarget.subjectId)) {
      setSelectedSubjectId(deepLinkTarget.subjectId);
      onSubjectContextChange?.(deepLinkTarget.subjectId);
    }
    if (deepLinkTarget.mode) {
      setSubjectViewMode(deepLinkTarget.mode);
    } else {
      setSubjectViewMode('branches');
    }
    if (deepLinkTarget.branchId) {
      setActiveBranchId(deepLinkTarget.branchId);
      setBranchTab('theory');
      setActiveLessonId(deepLinkTarget.lessonId ?? null);
    } else {
      setActiveBranchId(null);
      setActiveLessonId(null);
    }
  }, [deepLinkTarget, subjects, onSubjectContextChange]);

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];

  const activeBranch: CourseBranch | null = useMemo(() => {
    if (!activeBranchId) return null;
    for (const subj of subjects) {
      const found = subj.branches.find((b) => b.id === activeBranchId);
      if (found) return found;
    }
    return null;
  }, [activeBranchId, subjects]);

  const activeLesson: InteractiveLesson | null = useMemo(() => {
    if (!activeBranch || !activeLessonId) return null;
    return activeBranch.lessons.find((l) => l.id === activeLessonId) ?? null;
  }, [activeBranch, activeLessonId]);

  const subjectFlashcards = useMemo(
    () => getFlashcards(progress.academicLevel, currentSubject.id, lang),
    [progress.academicLevel, currentSubject.id, lang]
  );

  const handleSelectSubject = (id: SubjectId) => {
    setSelectedSubjectId(id);
    setActiveBranchId(null);
    setActiveLessonId(null);
    onSubjectContextChange?.(id);
  };

  const handleOpenBranch = (branch: CourseBranch, tab: 'theory' | 'minigame' = 'theory') => {
    setActiveBranchId(branch.id);
    setBranchTab(tab);
    setActiveLessonId(null);
    onSubjectContextChange?.(branch.subjectId);
  };

  const triggerCertificate = (branch: CourseBranch, subjTitle: string) => {
    onOpenCertificate({
      studentName,
      branchTitle: branch.title,
      subjectTitle: subjTitle,
      academicLevel: progress.academicLevel,
    });
  };

  const renderBranchMinigame = (gameId: ModuleId) => {
    const backToTheory = () => setBranchTab('theory');
    switch (gameId) {
      case 'ballistics':
        return (
          <BallisticsLab
            theme={progress.theme}
            academicLevel={progress.academicLevel}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'circuits':
        return (
          <CircuitsLab
            theme={progress.theme}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'waves':
        return (
          <WavesLab
            theme={progress.theme}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'balance':
        return (
          <BalanceLab
            theme={progress.theme}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'chemistry':
        return (
          <ChemistryLab
            theme={progress.theme}
            academicLevel={progress.academicLevel}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'thermo':
        return (
          <ThermoLab
            theme={progress.theme}
            academicLevel={progress.academicLevel}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
      case 'vectors':
      default:
        return (
          <VectorsLab
            theme={progress.theme}
            completedLevels={progress.completedLevels}
            onCompleteLevel={onCompleteLevel}
            onBack={backToTheory}
          />
        );
    }
  };

  // Branch Detail View (Tabs: Teoría Interactiva | Minijuegos de la Rama)
  if (activeBranch) {
    const branchDone = isBranchCompleted(activeBranch, progress.completedLessons);
    const parentSubject =
      subjects.find((s) => s.id === activeBranch.subjectId) ?? currentSubject;
    const parentSubjectLabel = subjectName(parentSubject.id);
    const localizedBranchTitle = topicTitle(activeBranch.title).text;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <button
              type="button"
              onClick={() => {
                setActiveBranchId(null);
                setActiveLessonId(null);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t('courses.backToSubject', { subject: parentSubjectLabel })} ({stageMeta.shortLabel})
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {localizedBranchTitle}
              </h1>
              {!parentSubject.isBilingual && <ContentFallbackNotice />}
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {parentSubjectLabel} · {activeBranch.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('courses.tabTheory')}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={branchTab === 'theory'}
              onClick={() => {
                setBranchTab('theory');
                setActiveLessonId(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                branchTab === 'theory'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{t('courses.tabTheory')}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={branchTab === 'minigame'}
              onClick={() => {
                setBranchTab('minigame');
                setActiveLessonId(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                branchTab === 'minigame'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('courses.tabPractice')}</span>
            </button>
          </div>
        </div>

        {branchTab === 'theory' ? (
          activeLesson ? (
            <InteractiveLessonView
              key={`${activeLesson.id}-${lang}`}
              lesson={activeLesson}
              academicLevel={progress.academicLevel}
              hideFallbackNotice={Boolean(parentSubject.isBilingual)}
              alreadyCompleted={Boolean(progress.completedLessons[activeLesson.id])}
              onComplete={(lessonId) => onCompleteLesson(lessonId, activeBranch.subjectId)}
              onBack={() => setActiveLessonId(null)}
              onLaunchMinigame={() => {
                setActiveLessonId(null);
                setBranchTab('minigame');
              }}
              onOpenReferences={onOpenReferences}
              isFavorite={Boolean(studyTools?.favorites[makeStudyItemKey('lesson', activeLesson.id)])}
              savedNote={studyTools?.notes[makeStudyItemKey('lesson', activeLesson.id)]?.content ?? ''}
              onToggleFavorite={
                onToggleFavoriteLesson
                  ? () =>
                      onToggleFavoriteLesson({
                        lessonId: activeLesson.id,
                        title: activeLesson.title,
                        subtitle: `${parentSubjectLabel} · ${localizedBranchTitle}`,
                        levelId: progress.academicLevel,
                        subjectId: activeBranch.subjectId,
                        branchId: activeBranch.id,
                      })
                  : undefined
              }
              onSaveNote={
                onSaveLessonNote
                  ? (content) => onSaveLessonNote(activeLesson.id, activeLesson.title, content)
                  : undefined
              }
              onOpenNotebook={onOpenNotebook}
              onRecordFailedQuestion={onRecordFailedQuestion}
              onPlaySfx={onPlaySfx}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4">
                {activeBranch.lessons.map((lesson, idx) => {
                  const done = Boolean(progress.completedLessons[lesson.id]);
                  const isFav = Boolean(studyTools?.favorites[makeStudyItemKey('lesson', lesson.id)]);
                  return (
                    <div
                      key={lesson.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 hover:border-sky-400 dark:hover:border-sky-600 transition-all shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveLessonId(lesson.id)}
                        className="flex-1 text-left space-y-1.5 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span>{t('courses.subtopicLabel')} 0{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lesson.durationMin} min</span>
                          <span aria-hidden="true">·</span>
                          <span>+40 {t('common.xp')}</span>
                          {done && (
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              {t('common.completed')}
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                          {lesson.title}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          <MathText text={lesson.summary} />
                        </p>
                        {lesson.formula && (
                          <div className="pt-1 text-sky-700 dark:text-sky-400">
                            <MathFormula formula={lesson.formula} className="text-sm" />
                          </div>
                        )}
                      </button>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        {onToggleFavoriteLesson && (
                          <button
                            type="button"
                            onClick={() =>
                              onToggleFavoriteLesson({
                                lessonId: lesson.id,
                                title: lesson.title,
                                subtitle: `${parentSubjectLabel} · ${localizedBranchTitle}`,
                                levelId: progress.academicLevel,
                                subjectId: activeBranch.subjectId,
                                branchId: activeBranch.id,
                              })
                            }
                            aria-label={isFav ? t('courses.saved') : t('courses.favorite')}
                            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                              isFav
                                ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500'
                                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
                            }`}
                          >
                            <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveLessonId(lesson.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 dark:text-sky-400 whitespace-nowrap cursor-pointer"
                        >
                          {done ? t('courses.flashcardsReview') : t('courses.studyTopic')}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <aside className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-xs">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t('courses.tabPractice')}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeBranch.minigameDescription}
                  </p>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {t('arcade.levelsDone', {
                      done: countModuleCompleted(progress, activeBranch.minigameId),
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setBranchTab('minigame')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t('courses.openLab')}</span>
                  </button>
                </div>

                {/* Certificate Card */}
                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25 p-5 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>{t('profile.certificatesTitle')}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {branchDone
                      ? t('courses.branchDone')
                      : `${t('courses.subtopicsSolved', { count: activeBranch.lessons.length })} · ${t('courses.getCertificate')}`}
                  </p>
                  <button
                    type="button"
                    data-testid="branch-certificate-btn"
                    onClick={() => triggerCertificate(activeBranch, parentSubjectLabel)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      branchDone
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50'
                    }`}
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>{t('courses.getCertificate')}</span>
                  </button>
                </div>
              </aside>
            </div>
          )
        ) : (
          <div className="-mx-4 sm:-mx-6">{renderBranchMinigame(activeBranch.minigameId)}</div>
        )}
      </div>
    );
  }

  // Main Subjects & Branches / Flashcards Explorer
  const currentSubjectLabel = subjectName(currentSubject.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="no-print flex flex-col gap-5">
        <div>
          <p className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
            {t('courses.activeStage', {
              label: stageMeta.label,
              age: stageMeta.ageRange,
              tagline: stageMeta.tagline,
            })}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('courses.title')}
            </h1>
            {!currentSubject.isBilingual && <ContentFallbackNotice />}
          </div>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {stageMeta.pedagogyNote}
          </p>
        </div>

        {/* Subject Switcher */}
        <div
          role="tablist"
          aria-label={t('courses.chooseSubject')}
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start max-w-full"
        >
          {subjects.map((subj) => {
            const Icon = SUBJECT_ICON[subj.id] ?? Atom;
            const active = subj.id === currentSubject.id;
            return (
              <button
                key={subj.id}
                type="button"
                role="tab"
                data-testid={`subject-tab-${subj.id}`}
                aria-selected={active}
                onClick={() => handleSelectSubject(subj.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{subjectName(subj.id)}</span>
              </button>
            );
          })}
        </div>

        {/* Smart Error Bank Card ("Repasar mis fallos") */}
        {onOpenErrorBank && (
          <div
            data-testid="courses-error-bank-card"
            className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs transition-colors ${
              failedQuestionsCount > 0
                ? 'border-amber-300 dark:border-amber-800/80 bg-gradient-to-r from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 ${
                  failedQuestionsCount > 0
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <BrainCircuit className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {t('errorBank.cardTitle')}
                  </h2>
                  <span
                    data-testid="courses-error-bank-count"
                    className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                      failedQuestionsCount > 0
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t('errorBank.pendingCount', { count: failedQuestionsCount })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {failedQuestionsCount > 0
                    ? t('errorBank.cardDesc', { count: failedQuestionsCount })
                    : t('errorBank.cardZeroDesc')}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="courses-open-error-bank"
              onClick={onOpenErrorBank}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                failedQuestionsCount > 0
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{failedQuestionsCount > 0 ? t('errorBank.cardBtn') : t('errorBank.cardEmptyBtn')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Selected Subject Header + Temario / Hoja de Fórmulas / Flashcards Switch */}
      <div className="space-y-5">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {currentSubjectLabel} · {stageMeta.shortLabel}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t(`subject.${currentSubject.id}.short` as 'subject.fisica.short')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
              <button
                type="button"
                data-testid="courses-branches-tab"
                onClick={() => setSubjectViewMode('branches')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  subjectViewMode === 'branches'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('courses.tabTopics', { count: currentSubject.branches.length })}</span>
              </button>
              <button
                type="button"
                data-testid="courses-formulas-tab"
                onClick={() => setSubjectViewMode('formulas')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  subjectViewMode === 'formulas'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('courses.tabFormulas')}</span>
              </button>
              <button
                type="button"
                data-testid="courses-flashcards-tab"
                onClick={() => setSubjectViewMode('flashcards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  subjectViewMode === 'flashcards'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('courses.tabFlashcards', { count: subjectFlashcards.length })}</span>
              </button>
            </div>

            {onOpenLab && (
              <button
                type="button"
                data-testid="courses-open-subject-lab"
                onClick={() => onOpenLab(SUBJECT_TO_LAB_ID[currentSubject.id])}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('courses.openInteractiveLab')}</span>
              </button>
            )}

            {onOpenNotebook && (
              <button
                type="button"
                onClick={onOpenNotebook}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <BookMarked className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
                <span>{t('courses.myNotebook')}</span>
              </button>
            )}

            <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              {progress.subjectXp[currentSubject.id] ?? 0} {t('common.xp')}
            </span>
          </div>
        </div>

        {subjectViewMode === 'formulas' ? (
          <FormulaSheetView
            levelId={progress.academicLevel}
            subjectId={currentSubject.id}
            hideFallbackNotice={Boolean(currentSubject.isBilingual)}
          />
        ) : subjectViewMode === 'flashcards' ? (
          <FlashcardsDeck
            cards={subjectFlashcards}
            subjectTitle={currentSubjectLabel}
            levelLabel={stageMeta.shortLabel}
            hideFallbackNotice={Boolean(currentSubject.isBilingual)}
          />
        ) : (
          <div className="space-y-5">
            {/* Subject 100% completion Official Certificate Banner */}
            {(() => {
              const subjStats = getSubjectCompletionStats(
                progress.academicLevel,
                currentSubject.id,
                progress.completedLessons
              );
              const existingCert = issuedCertificates.find(
                (c) =>
                  c.tier === 'subject' &&
                  !c.isDemo &&
                  c.academicLevel === progress.academicLevel &&
                  c.subjectId === currentSubject.id
              );
              if (!subjStats.isComplete) return null;
              return (
                <div className="rounded-2xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white grid place-items-center shrink-0">
                      <Award className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                        {t('certs.subjectCompleteBannerTitle')}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-800/80 dark:text-emerald-300/90">
                        {t('certs.subjectCompleteBannerDesc')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCertificate({
                        id: existingCert?.id,
                        tier: 'subject',
                        studentName,
                        title: `${currentSubjectLabel} — ${stageMeta.label}`,
                        subjectId: currentSubject.id,
                        subjectTitle: currentSubjectLabel,
                        academicLevel: progress.academicLevel,
                        completedDate: existingCert?.issuedAt,
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>{t('certs.viewDiploma')}</span>
                  </button>
                </div>
              );
            })()}

            {/* List View vs Visual Skill Tree Switcher */}
            <div className="no-print flex items-center justify-end">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
                <button
                  type="button"
                  data-testid="courses-view-list"
                  onClick={() => setTopicsDisplayMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    topicsDisplayMode === 'list'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('courses.viewList')}</span>
                </button>
                <button
                  type="button"
                  data-testid="courses-view-tree"
                  onClick={() => setTopicsDisplayMode('tree')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    topicsDisplayMode === 'tree'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('courses.viewSkillTree')}</span>
                </button>
              </div>
            </div>

            {topicsDisplayMode === 'tree' ? (
              <SkillTreeView
                branches={currentSubject.branches}
                completedLessons={progress.completedLessons}
                onSelectBranch={(branch) => handleOpenBranch(branch, 'theory')}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {currentSubject.branches.map((branch) => {
              const totalLessons = branch.lessons.length;
              const lessonsDone = branch.lessons.filter((l) => progress.completedLessons[l.id]).length;
              const pct = totalLessons > 0 ? Math.round((lessonsDone / totalLessons) * 100) : 0;
              const gameLevelsDone = countModuleCompleted(progress, branch.minigameId);
              const doneAll = isBranchCompleted(branch, progress.completedLessons);
              const localizedTitle = topicTitle(branch.title).text;

              return (
                <div
                  key={branch.id}
                  data-testid="course-topic-card"
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="truncate font-semibold text-sky-700 dark:text-sky-400">
                        {branch.blockLabel ?? stageMeta.shortLabel}
                      </span>
                      <span className="shrink-0">
                        {lessonsDone}/{totalLessons} · {pct}%
                      </span>
                    </div>

                    {/* Individual Topic Progress Bar */}
                    <div
                      className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={localizedTitle}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          doneAll ? 'bg-emerald-500' : 'bg-sky-600 dark:bg-sky-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug pt-0.5">
                      {localizedTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {branch.description}
                    </p>

                    {/* Subtopics compact list */}
                    <ul className="pt-1 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {branch.lessons.map((sub, sIdx) => {
                        const subDone = Boolean(progress.completedLessons[sub.id]);
                        return (
                          <li key={sub.id} className="flex items-center gap-1.5 truncate">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                subDone ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                              }`}
                            />
                            <span className="truncate">
                              {sIdx + 1}. {sub.title}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>{t('courses.subtopicsSolved', { count: totalLessons })}</span>
                      <span>Lab {gameLevelsDone}/3</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleOpenBranch(branch, 'theory')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>{t('courses.studyTopic')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenBranch(branch, 'minigame')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                        <span>{t('courses.openLab')}</span>
                      </button>
                    </div>
                    {doneAll && (
                      <button
                        type="button"
                        onClick={() => triggerCertificate(branch, currentSubjectLabel)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('courses.getCertificate')}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Daily Missions below Courses */}
      <DailyMissionsPanel missionsState={missionsState} onClaim={onClaimMission} />
    </div>
  );
}
