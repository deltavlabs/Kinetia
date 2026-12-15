import React, { useState } from 'react';
import { ArrowRight, Calendar, Plus, Trash2 } from 'lucide-react';
import type { AcademicLevelId, SubjectId } from '../types';
import {
  computeDaysRemaining,
  getRecommendedTopicsForExam,
  type PlannedExam,
} from '../services/studyToolsService';
import { useLanguage } from '../context/LanguageContext';

interface ExamPlannerWidgetProps {
  academicLevel: AcademicLevelId;
  plannedExams: PlannedExam[];
  completedLessons: Record<string, boolean>;
  onAddExam: (exam: {
    title: string;
    subjectId: SubjectId;
    levelId: AcademicLevelId;
    dateIso: string;
  }) => void;
  onRemoveExam: (examId: string) => void;
  onStudyTopic: (subjectId: SubjectId, branchId: string, firstLessonId: string) => void;
}

function getDefaultDateTwoWeeksAhead(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
}

export const ExamPlannerWidget: React.FC<ExamPlannerWidgetProps> = ({
  academicLevel,
  plannedExams,
  completedLessons,
  onAddExam,
  onRemoveExam,
  onStudyTopic,
}) => {
  const { lang, t, subjectName, topicTitle } = useLanguage();
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState<SubjectId>('fisica');
  const [dateIso, setDateIso] = useState<string>(getDefaultDateTwoWeeksAhead);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dateIso) return;
    onAddExam({
      title: title.trim(),
      subjectId,
      levelId: academicLevel,
      dateIso,
    });
    setTitle('');
  };

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          {t('planner.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          {t('planner.subtitle')}
        </p>
      </div>

      {/* Add Exam Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4"
      >
        <div className="sm:col-span-5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            {t('planner.examName')}
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('planner.examPlaceholder')}
            data-testid="planner-title-input"
            required
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            {t('planner.subject')}
          </label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value as SubjectId)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="matematicas">{subjectName('matematicas')}</option>
            <option value="fisica">{subjectName('fisica')}</option>
            <option value="quimica">{subjectName('quimica')}</option>
            <option value="ingenieria">{subjectName('ingenieria')}</option>
            <option value="computer_science">{subjectName('computer_science')}</option>
            <option value="electronics">{subjectName('electronics')}</option>
            <option value="aerospace">{subjectName('aerospace')}</option>
            <option value="data_science">{subjectName('data_science')}</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            {t('planner.date')}
          </label>
          <input
            type="date"
            data-testid="planner-date-input"
            value={dateIso}
            onChange={(e) => setDateIso(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="sm:col-span-2 flex items-end">
          <button
            type="submit"
            data-testid="planner-add-btn"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 px-3 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {t('planner.add')}
          </button>
        </div>
      </form>

      {/* Scheduled Exams List */}
      {plannedExams.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('planner.empty')}
        </div>
      ) : (
        <div className="space-y-4">
          {plannedExams.map((exam) => {
            const days = computeDaysRemaining(exam.dateIso);
            const rec = getRecommendedTopicsForExam(
              exam.levelId,
              exam.subjectId,
              completedLessons,
              3,
              lang
            );
            const countdownText =
              days < 0
                ? t('planner.daysAgo', { days: Math.abs(days) })
                : days === 0
                ? t('planner.today')
                : days === 1
                ? t('planner.oneDay')
                : t('planner.daysLeft', { days });

            const urgencyClass =
              days <= 3
                ? 'text-rose-600 dark:text-rose-400'
                : days <= 10
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-emerald-600 dark:text-emerald-400';

            return (
              <div
                key={exam.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                      <span>{subjectName(exam.subjectId)}</span>
                      <span>·</span>
                      <span>{exam.dateIso}</span>
                      <span>·</span>
                      <span className={urgencyClass}>{countdownText}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {exam.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveExam(exam.id)}
                    aria-label={t('common.delete')}
                    className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress summary + Recommended incomplete topics */}
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                    <span>
                      {t('planner.topicsCompleted', { done: rec.completedCount, total: rec.totalCount })}
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      {t('planner.suggestedToday')}
                    </span>
                  </div>

                  {rec.pendingBranches.length === 0 ? (
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {t('planner.allDone')}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {rec.pendingBranches.map((br) => (
                        <button
                          key={br.id}
                          type="button"
                          onClick={() =>
                            onStudyTopic(exam.subjectId, br.id, br.lessons[0]?.id ?? '')
                          }
                          className="text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 p-2.5 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2">
                            {topicTitle(br.title).text}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
