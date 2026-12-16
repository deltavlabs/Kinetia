import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Lightbulb,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Search,
  Star,
  StickyNote,
  Timer,
  Award,
} from 'lucide-react';
import type { AcademicLevelId, SubjectId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../locales/translations';
import {
  getOfficialExams,
  getOfficialExamRepositories,
  filterExams,
  getExamFilterOptions,
  type ExamStageId,
  type OfficialExam,
} from '../data/examenes';
import {
  computeSimulacroScore,
  makeStudyItemKey,
  type StudyToolsState,
} from '../services/studyToolsService';
import { pickDeterministicQuestions, type QuestionBankItem } from '../data/curriculum';
import type { NewFailedQuestionInput } from '../services/failedQuestionsService';
import { MathFormula } from '../components/MathFormula';
import { MathText } from '../components/MathText';

interface ExamsViewProps {
  academicLevel: AcademicLevelId;
  initialExamId?: string | null;
  onClearInitialExam?: () => void;
  studyTools: StudyToolsState;
  onToggleFavorite: (item: {
    kind: 'exam';
    targetId: string;
    title: string;
    subtitle: string;
    subjectId: SubjectId;
  }) => void;
  onSaveNote: (note: {
    kind: 'exam';
    targetId: string;
    title: string;
    content: string;
  }) => void;
  onOpenNotebook: () => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
}

const SUBJECT_FILTER_IDS: (SubjectId | 'all')[] = [
  'all',
  'matematicas',
  'fisica',
  'quimica',
  'ingenieria',
  'computer_science',
  'electronics',
  'aerospace',
  'data_science',
];

const GRADE_STEPS = [
  { value: 0, label: '0%' },
  { value: 0.25, label: '25%' },
  { value: 0.5, label: '50%' },
  { value: 0.75, label: '75%' },
  { value: 1, label: '100%' },
];

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export const ExamsView: React.FC<ExamsViewProps> = ({
  academicLevel,
  initialExamId,
  onClearInitialExam,
  studyTools,
  onToggleFavorite,
  onSaveNote,
  onOpenNotebook,
  onRecordFailedQuestion,
}) => {
  const { lang, t, subjectName } = useLanguage();
  const isEn = lang === 'en';
  const stageLabel = (st: ExamStageId) => t(`exams.stage.${st}` as TranslationKey);
  const localizedExams = useMemo(() => getOfficialExams(lang), [lang]);
  const localizedRepos = useMemo(() => getOfficialExamRepositories(lang), [lang]);

  // Filters
  const defaultStage: ExamStageId | 'all' =
    academicLevel === 'primaria' ? 'all' : academicLevel;
  const [stageFilter, setStageFilter] = useState<ExamStageId | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
  const [institutionFilter, setInstitutionFilter] = useState<string | 'all'>('all');
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Selected Exam
  const [activeExamId, setActiveExamId] = useState<string | null>(initialExamId ?? null);

  // Per-exercise toggles in Solver mode
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [focusedExerciseId, setFocusedExerciseId] = useState<string | null>(null);

  // Simulacro state
  const [simulacroPhase, setSimulacroPhase] = useState<'idle' | 'running' | 'grading'>('idle');
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selfGrades, setSelfGrades] = useState<Record<string, number>>({});
  const [scratchNotes, setScratchNotes] = useState<Record<string, string>>({});

  // Print mode ('statement' | 'solutions')
  const [printMode, setPrintMode] = useState<'statement' | 'solutions'>('statement');

  // Inline note editor
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');

  // Quick MCQ Practice Exam (all 8 subjects, auto-records mistakes into Mis Fallos)
  const [practiceTest, setPracticeTest] = useState<{
    subjectId: SubjectId | 'all';
    questions: QuestionBankItem[];
    answers: Record<string, number>;
    submitted: boolean;
  } | null>(null);

  const handleStartPracticeTest = () => {
    const seed = `exam-mcq-${academicLevel}-${subjectFilter}-${Date.now()}`;
    const questions = pickDeterministicQuestions(seed, 5, {
      levelId: academicLevel,
      subjectId: subjectFilter === 'all' ? undefined : subjectFilter,
      crossSubject: subjectFilter === 'all',
      lang,
    });
    setPracticeTest({
      subjectId: subjectFilter,
      questions,
      answers: {},
      submitted: false,
    });
  };

  const handleSubmitPracticeTest = () => {
    if (!practiceTest) return;
    if (onRecordFailedQuestion) {
      for (const q of practiceTest.questions) {
        const chosen = practiceTest.answers[q.id];
        if (chosen !== q.correctIndex) {
          onRecordFailedQuestion({
            id: `exam:${q.id}`,
            source: 'exam',
            topic: q.topic,
            prompt: q.prompt,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            formula: q.formula,
          });
        }
      }
    }
    setPracticeTest({ ...practiceTest, submitted: true });
  };

  useEffect(() => {
    if (initialExamId) {
      setActiveExamId(initialExamId);
      onClearInitialExam?.();
    }
  }, [initialExamId, onClearInitialExam]);

  const activeExam: OfficialExam | null = useMemo(
    () => localizedExams.find((e) => e.id === activeExamId) ?? null,
    [activeExamId, localizedExams]
  );

  // Reset solver UI when switching exam
  useEffect(() => {
    if (!activeExam) return;
    setOpenHints({});
    setOpenSolutions({});
    setFocusedExerciseId(activeExam.exercises[0]?.id ?? null);
    setSimulacroPhase('idle');
    setSecondsLeft(activeExam.durationMin * 60);
    setIsPaused(false);
    setSelfGrades({});
    setScratchNotes({});
    setNoteOpen(false);
    const key = makeStudyItemKey('exam', activeExam.id);
    setNoteDraft(studyTools.notes[key]?.content ?? '');
  }, [activeExam?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown tick in Simulacro mode
  useEffect(() => {
    if (simulacroPhase !== 'running' || isPaused) return;
    if (secondsLeft <= 0) {
      setSimulacroPhase('grading');
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSimulacroPhase('grading');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [simulacroPhase, isPaused, secondsLeft]);

  const filterOptions = useMemo(() => getExamFilterOptions(localizedExams), [localizedExams]);

  const filteredExams = useMemo(() => {
    const base = filterExams(localizedExams, {
      stage: stageFilter,
      subjectId: subjectFilter,
      year: yearFilter,
      institution: institutionFilter,
      query,
    });
    if (!onlyFavorites) return base;
    return base.filter((e) => Boolean(studyTools.favorites[makeStudyItemKey('exam', e.id)]));
  }, [localizedExams, stageFilter, subjectFilter, yearFilter, institutionFilter, query, onlyFavorites, studyTools.favorites]);

  const triggerPrint = (mode: 'statement' | 'solutions') => {
    setPrintMode(mode);
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const handleStartSimulacro = (exam: OfficialExam) => {
    setOpenHints({});
    setOpenSolutions({});
    setSelfGrades({});
    setSecondsLeft(exam.durationMin * 60);
    setIsPaused(false);
    setSimulacroPhase('running');
  };

  const handleFinishSimulacro = () => {
    setSimulacroPhase('grading');
    if (activeExam) {
      const allOpen: Record<string, boolean> = {};
      for (const ex of activeExam.exercises) allOpen[ex.id] = true;
      setOpenSolutions(allOpen);
    }
  };

  const handleToggleAllSolutions = (show: boolean) => {
    if (!activeExam) return;
    const next: Record<string, boolean> = {};
    for (const ex of activeExam.exercises) next[ex.id] = show;
    setOpenSolutions(next);
  };

  // =========================================================================
  // EXAM DETAIL — SPLIT-SCREEN SOLVER + SIMULACRO + PDF PRINT
  // =========================================================================
  if (activeExam) {
    const favKey = makeStudyItemKey('exam', activeExam.id);
    const isFav = Boolean(studyTools.favorites[favKey]);
    const savedNote = studyTools.notes[favKey]?.content ?? '';
    const allSolutionsVisible = activeExam.exercises.every((ex) => openSolutions[ex.id]);
    const simulacroResult = computeSimulacroScore(activeExam.exercises, selfGrades, lang);
    const totalPoints = activeExam.exercises.reduce((s, e) => s + e.points, 0);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setActiveExamId(null)}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('exams.backToCatalog')}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onToggleFavorite({
                  kind: 'exam',
                  targetId: activeExam.id,
                  title: activeExam.title,
                  subtitle: `${activeExam.institutionShort} · ${activeExam.year} · ${activeExam.subjectLabel}`,
                  subjectId: activeExam.subjectId,
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                isFav
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-amber-400'
              }`}
              data-testid="exam-fav-btn"
              aria-pressed={isFav}
            >
              <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-400 text-amber-500' : ''}`} />
              {isFav ? t('courses.saved') : t('courses.favorite')}
            </button>

            <button
              type="button"
              data-testid="exam-note-btn"
              onClick={() => setNoteOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                savedNote
                  ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5" />
              {savedNote ? t('exams.viewNote') : t('exams.addNote')}
            </button>

            {simulacroPhase === 'idle' ? (
              <button
                type="button"
                data-testid="exam-simulacro-btn"
                onClick={() => handleStartSimulacro(activeExam)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-3.5 py-2 transition-colors cursor-pointer"
              >
                <Timer className="w-3.5 h-3.5" />
                {t('exams.startSimulacro', { min: activeExam.durationMin })}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSimulacroPhase('idle')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-bold text-xs px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t('exams.exitSimulacro')}
              </button>
            )}

            <button
              type="button"
              onClick={() => triggerPrint('statement')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 text-slate-700 dark:text-slate-200 font-bold text-xs px-3 py-2 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {t('exams.pdfStatement')}
            </button>

            <button
              type="button"
              onClick={() => triggerPrint('solutions')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3.5 py-2 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {t('exams.pdfSolutions')}
            </button>
          </div>
        </div>

        {/* Inline Personal Note Drawer */}
        {noteOpen && (
          <div className="no-print mb-6 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                {t('courses.personalNote')}
              </span>
              <button
                type="button"
                onClick={onOpenNotebook}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {t('exams.myNotebook')}
              </button>
            </div>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={3}
              placeholder={t('courses.notePlaceholder')}
              className="w-full rounded-xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="mt-2.5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                className="px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {t('common.close')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveNote({
                    kind: 'exam',
                    targetId: activeExam.id,
                    title: activeExam.title,
                    content: noteDraft,
                  });
                  setNoteOpen(false);
                }}
                className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-1.5 cursor-pointer"
              >
                {t('courses.saveNote')}
              </button>
            </div>
          </div>
        )}

        {/* Simulacro Active Timer Banner */}
        {simulacroPhase === 'running' && (
          <div className="no-print mb-6 rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                <Timer className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  {t('exams.simulacroActive')}
                </p>
                <div className="flex items-baseline gap-3 mt-0.5">
                  <span
                    className={`font-mono text-2xl sm:text-3xl font-black tabular-nums ${
                      secondsLeft < 300
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {formatCountdown(secondsLeft)}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t('exams.simulacroHint')}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                {isPaused ? t('exams.resume') : t('exams.pause')}
              </button>
              <button
                type="button"
                onClick={handleFinishSimulacro}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {t('exams.finishAndGrade')}
              </button>
            </div>
          </div>
        )}

        {/* Simulacro Self-Grading Panel */}
        {simulacroPhase === 'grading' && (
          <div className="no-print mb-6 rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-emerald-200 dark:border-emerald-800/60">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    {t('exams.selfGradeTitle')}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {t('exams.selfGradeDesc')}
                  </h3>
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 px-5 py-3 text-right shrink-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t('exams.estimatedGrade')}
                </div>
                <div className="font-mono text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                  {simulacroResult.normalizedOutOf10.toFixed(1)}
                  <span className="text-base font-bold text-slate-400"> / 10</span>
                </div>
                <div
                  className={`text-xs font-extrabold ${
                    simulacroResult.passed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {simulacroResult.gradeLabel}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              {activeExam.exercises.map((ex) => {
                const currentRatio = selfGrades[ex.id] ?? 0;
                const earned = (ex.points * currentRatio).toFixed(2);
                return (
                  <div
                    key={ex.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                        #{ex.number}: {ex.title}
                      </span>
                      <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                        {earned} / {ex.points} pts
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {GRADE_STEPS.map((st) => {
                        const selected = currentRatio === st.value;
                        return (
                          <button
                            key={st.label}
                            type="button"
                            onClick={() =>
                              setSelfGrades((prev) => ({ ...prev, [ex.id]: st.value }))
                            }
                            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              selected
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Exam Header Banner (also prints cleanly as A4 Exam Cover Header) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {stageLabel(activeExam.stage)} · {subjectName(activeExam.subjectId)} · {activeExam.year} ·{' '}
                  {activeExam.callLabel}
                </p>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                {activeExam.title}
              </h1>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">
                {activeExam.institution}
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 space-y-1 md:text-right shrink-0">
              <div>
                {t('exams.officialDuration')}{' '}
                <strong className="text-slate-900 dark:text-white">{activeExam.durationMin} min</strong>
              </div>
              <div>
                {t('exams.totalScore')}{' '}
                <strong className="text-slate-900 dark:text-white">
                  {totalPoints} {t('exams.points')}
                </strong>
              </div>
              <div>
                {t('exams.difficultyLevel')}{' '}
                <strong className="text-slate-900 dark:text-white">
                  {activeExam.difficulty === 'Estándar'
                    ? t('exams.difficulty.standard')
                    : activeExam.difficulty === 'Alto'
                    ? t('exams.difficulty.high')
                    : t('exams.difficulty.demanding')}
                </strong>
              </div>
            </div>
          </div>
          <p className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">{t('exams.instructions')}</strong>{' '}
            {activeExam.instructions}
          </p>
        </div>

        {/* SPLIT-SCREEN: Statement (Left) + Step-by-step Solutions (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:block print:space-y-6">
          {/* LEFT PANEL: FULL EXAM STATEMENT */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                {t('exams.fullStatement')}
              </h2>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t('exams.exercisesCount', { count: activeExam.exercises.length })}
              </span>
            </div>

            {activeExam.exercises.map((ex) => {
              const isFocused = focusedExerciseId === ex.id;
              return (
                <article
                  key={ex.id}
                  onClick={() => setFocusedExerciseId(ex.id)}
                  className={`print-break-avoid rounded-2xl border p-5 transition-colors cursor-pointer ${
                    isFocused
                      ? 'border-indigo-400 dark:border-indigo-500 bg-white dark:bg-slate-900 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      #{ex.number} · {ex.topicTag}
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                      {ex.points} pts
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {ex.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    <MathText text={ex.statement} />
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {ex.subquestions.map((sq, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <MathText text={sq} />
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* RIGHT PANEL: HINTS & STEP-BY-STEP SOLUTIONS (or Simulacro Scratchpad) */}
          <div
            className={`lg:col-span-6 space-y-4 ${
              printMode === 'statement'
                ? 'print-hide-solutions print:hidden'
                : 'print-show-solutions'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {simulacroPhase === 'running'
                  ? t('exams.scratchpadTitle')
                  : t('exams.hintsAndSolutions')}
              </h2>
              {simulacroPhase !== 'running' && (
                <button
                  type="button"
                  onClick={() => handleToggleAllSolutions(!allSolutionsVisible)}
                  className="no-print inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  {allSolutionsVisible ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      {t('exams.hideAll')}
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      {t('exams.showAll')}
                    </>
                  )}
                </button>
              )}
            </div>

            {simulacroPhase === 'running' ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t('exams.scratchpadIntro')}
                </p>
                {activeExam.exercises.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
                  >
                    <label
                      htmlFor={`scratch-${ex.id}`}
                      className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-2"
                    >
                      {t('exams.scratchpadExerciseLabel', { num: ex.number, title: ex.title })}
                    </label>
                    <textarea
                      id={`scratch-${ex.id}`}
                      rows={3}
                      value={scratchNotes[ex.id] ?? ''}
                      onChange={(e) =>
                        setScratchNotes((prev) => ({ ...prev, [ex.id]: e.target.value }))
                      }
                      placeholder={t('exams.scratchpadPlaceholder')}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                ))}
              </div>
            ) : (
              activeExam.exercises.map((ex) => {
                const hintVisible = Boolean(openHints[ex.id]);
                const solVisible = Boolean(openSolutions[ex.id]);
                const forcePrintSolutions = printMode === 'solutions';
                const isFocused = focusedExerciseId === ex.id;

                return (
                  <div
                    key={ex.id}
                    className={`print-break-avoid rounded-2xl border p-5 transition-colors ${
                      isFocused
                        ? 'border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {t('exams.resolutionExercise', { num: ex.number })}
                      </div>
                      <div className="no-print flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            hintVisible
                              ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400'
                          }`}
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {hintVisible ? t('exams.hideHint') : t('exams.showHint')}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSolutions((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            solVisible
                              ? 'bg-emerald-600 text-white'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          {solVisible ? t('exams.hideSolution') : t('exams.showSolution')}
                        </button>
                      </div>
                    </div>

                    {/* Hint Box */}
                    {hintVisible && (
                      <div className="mt-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-3.5 text-xs text-amber-950 dark:text-amber-200">
                        <span className="font-extrabold uppercase tracking-wider block mb-1">
                          {t('exams.hintLabel')}
                        </span>
                        <MathText text={ex.hint} />
                      </div>
                    )}

                    {/* Step-by-step Solution */}
                    {(solVisible || forcePrintSolutions) && (
                      <div
                        className={`mt-4 space-y-3.5 ${
                          !solVisible && forcePrintSolutions ? 'hidden print:block' : ''
                        }`}
                      >
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {t('exams.formulasApplied')}
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-2">
                            {ex.formulasUsed.map((f, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-indigo-700 dark:text-indigo-300"
                              >
                                <MathFormula formula={f} />
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {t('exams.stepByStep')}
                          </span>
                          <ol className="mt-1.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                            {ex.solutionSteps.map((step, i) => (
                              <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                                <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {i + 1}
                                </span>
                                <span>
                                  <MathText text={step} />
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                            {t('exams.finalAnswer')}
                          </span>
                          <p className="mt-1 text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
                            <MathText text={ex.finalAnswer} />
                          </p>
                        </div>
                      </div>
                    )}

                    {!hintVisible && !solVisible && (
                      <p className="no-print mt-3 text-xs text-slate-500 dark:text-slate-400">
                        {t('exams.tryFirstHint')}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // CATALOG VIEW — FILTERS + EXAM CARDS + OFFICIAL REPOSITORIES
  // =========================================================================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {t('exams.eyebrow')}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t('exams.title')}
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
            {t('exams.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {defaultStage !== 'all' && stageFilter === 'all' && (
            <button
              type="button"
              onClick={() => setStageFilter(defaultStage)}
              className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold px-3.5 py-2 hover:bg-indigo-100 dark:hover:bg-indigo-950 cursor-pointer"
            >
              {t('exams.filterMyStage', { stage: stageLabel(defaultStage) })}
            </button>
          )}
          <button
            type="button"
            data-testid="exams-quick-mcq-btn"
            onClick={handleStartPracticeTest}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold px-3.5 py-2 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isEn ? 'Quick 5-question test (8 subjects)' : 'Test rápido 5 preguntas (8 materias)'}
          </button>
          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold px-3.5 py-2 hover:border-indigo-400 cursor-pointer"
          >
            <StickyNote className="w-3.5 h-3.5 text-indigo-500" />
            {t('exams.myNotebook')}
          </button>
        </div>
      </div>

      {/* Quick MCQ Practice Test Panel (all 8 subjects -> records mistakes into Error Bank) */}
      {practiceTest && (
        <section
          data-testid="exams-practice-mcq-panel"
          className="rounded-2xl border-2 border-sky-300 dark:border-sky-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {isEn ? 'Multiple-Choice Mock' : 'Simulacro Tipo Test'} ·{' '}
                {practiceTest.subjectId === 'all'
                  ? isEn
                    ? 'All 8 subjects mix'
                    : 'Mix 8 asignaturas'
                  : subjectName(practiceTest.subjectId)}
              </p>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {isEn
                  ? '5 auto-graded questions (mistakes are saved in My Mistakes)'
                  : '5 preguntas auto-corregibles (los fallos se guardan en Mis Fallos)'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPracticeTest(null)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t('common.close')}
            </button>
          </div>

          <div className="space-y-4">
            {practiceTest.questions.map((q, idx) => {
              const selected = practiceTest.answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-4 space-y-3"
                >
                  <div className="text-xs font-bold text-sky-700 dark:text-sky-400">
                    {lang === 'en' ? `Question ${idx + 1}` : `Pregunta ${idx + 1}`} · {q.topic}
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    <MathText text={q.prompt} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = selected === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-400';
                      if (practiceTest.submitted) {
                        if (isCorrect) {
                          cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold';
                        } else if (isChosen && !isCorrect) {
                          cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isChosen) {
                        cls = 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-bold';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={practiceTest.submitted}
                          onClick={() =>
                            setPracticeTest((prev) =>
                              prev ? { ...prev, answers: { ...prev.answers, [q.id]: oIdx } } : null
                            )
                          }
                          className={`text-left rounded-lg border px-3 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                          <MathText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                  {practiceTest.submitted && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2">
                      <strong>{lang === 'en' ? 'Explanation:' : 'Explicación:'}</strong> <MathText text={q.explanation} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {practiceTest.submitted ? (
              <>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Result:' : 'Resultado:'}{' '}
                  <span className="text-sky-600 dark:text-sky-400">
                    {practiceTest.questions.filter((q) => practiceTest.answers[q.id] === q.correctIndex).length} /{' '}
                    {practiceTest.questions.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleStartPracticeTest}
                  className="rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold px-4 py-2 cursor-pointer"
                >
                  {lang === 'en' ? 'Generate another test' : 'Generar otro test'}
                </button>
              </>
            ) : (
              <button
                type="button"
                data-testid="exams-submit-mcq-btn"
                onClick={handleSubmitPracticeTest}
                className="ml-auto rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-5 py-2.5 cursor-pointer"
              >
                {lang === 'en' ? 'Grade test & save mistakes' : 'Corregir test y guardar fallos'}
              </button>
            )}
          </div>
        </section>
      )}

      {/* Advanced Filter Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            {t('exams.advancedFilters')}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                onlyFavorites
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-amber-400 text-amber-500' : ''}`} />
              {t('exams.onlyFavorites')}
            </button>
            {(stageFilter !== 'all' ||
              subjectFilter !== 'all' ||
              yearFilter !== 'all' ||
              institutionFilter !== 'all' ||
              query ||
              onlyFavorites) && (
              <button
                type="button"
                onClick={() => {
                  setStageFilter('all');
                  setSubjectFilter('all');
                  setYearFilter('all');
                  setInstitutionFilter('all');
                  setQuery('');
                  setOnlyFavorites(false);
                }}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {t('exams.clearFilters')}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('exams.searchPlaceholder')}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Stage */}
          <select
            aria-label={t('exams.allStages')}
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as ExamStageId | 'all')}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">{t('exams.allStages')}</option>
            <option value="secundaria">{t('exams.stage.secundaria')}</option>
            <option value="bachillerato">{t('exams.stage.bachillerato')}</option>
            <option value="universidad">{t('exams.stage.universidad')}</option>
          </select>

          {/* Subject */}
          <select
            aria-label={t('exams.allSubjects')}
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'all')}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {SUBJECT_FILTER_IDS.map((subjectId) => (
              <option key={subjectId} value={subjectId}>
                {subjectId === 'all' ? t('exams.allSubjects') : subjectName(subjectId)}
              </option>
            ))}
          </select>

          {/* Institution */}
          <select
            aria-label={t('exams.allInstitutions')}
            value={institutionFilter}
            onChange={(e) => setInstitutionFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">{t('exams.allInstitutions')}</option>
            {filterOptions.institutions.map((inst) => {
              const sample = localizedExams.find((e) => e.institutionShort === inst);
              const label =
                sample && sample.institution !== inst
                  ? `${inst} — ${sample.institution.replace(/\s*\([^)]*\)\s*/g, '').trim()}`
                  : inst;
              return (
                <option key={inst} value={inst}>
                  {label}
                </option>
              );
            })}
          </select>

          {/* Year */}
          <select
            aria-label={t('exams.allYears')}
            value={yearFilter}
            onChange={(e) =>
              setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">{t('exams.allYears')}</option>
            {filterOptions.years.map((yr) => (
              <option key={yr} value={yr}>
                {t('exams.yearPrefix', { year: yr })}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>
          {t('exams.showingCount', { shown: filteredExams.length, total: localizedExams.length })}
        </span>
      </div>

      {/* Exam Cards Grid */}
      {filteredExams.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">
            {t('exams.emptyTitle')}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('exams.emptySub')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredExams.map((exam) => {
            const favKey = makeStudyItemKey('exam', exam.id);
            const isFav = Boolean(studyTools.favorites[favKey]);
            const hasNote = Boolean(studyTools.notes[favKey]);

            return (
              <article
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    <span>
                      {stageLabel(exam.stage)} · {exam.year} · {exam.institutionShort}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavorite({
                          kind: 'exam',
                          targetId: exam.id,
                          title: exam.title,
                          subtitle: `${exam.institutionShort} · ${exam.year} · ${exam.subjectLabel}`,
                          subjectId: exam.subjectId,
                        })
                      }
                      aria-label={isFav ? t('courses.saved') : t('courses.favorite')}
                      className="p-1 text-slate-400 hover:text-amber-500 cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isFav ? 'fill-amber-400 text-amber-500' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
                    {exam.title}
                  </h2>

                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">
                    {subjectName(exam.subjectId)} — {exam.institution}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {exam.durationMin} min
                    </span>
                    <span>·</span>
                    <span>{t('exams.exercisesCount', { count: exam.exercises.length })}</span>
                    {hasNote && (
                      <>
                        <span>·</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                          {t('courses.personalNote')}
                        </span>
                      </>
                    )}
                  </p>

                  <ul className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    {exam.exercises.map((ex) => (
                      <li key={ex.id} className="truncate">
                        {ex.number}. {ex.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveExamId(exam.id)}
                    className="flex-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 px-3 transition-colors cursor-pointer"
                  >
                    {t('exams.openExam')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveExamId(exam.id);
                      window.setTimeout(() => handleStartSimulacro(exam), 30);
                    }}
                    className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-950 text-amber-900 dark:text-amber-300 font-bold text-xs py-2.5 px-3 transition-colors cursor-pointer"
                  >
                    {t('exams.simulacroShort')}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Official Repositories Block */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-6 sm:p-8">
        <div className="mb-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {t('exams.eyebrow')}
          </p>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {t('exams.reposTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t('exams.reposSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {localizedRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span>{repo.stageLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {repo.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                  {repo.institution}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {repo.description}
                </p>
              </div>
              <span className="mt-3 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {t('exams.visitPortal')} →
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
