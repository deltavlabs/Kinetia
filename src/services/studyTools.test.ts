import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULUM_BY_LEVEL } from '../data/curriculum';
import { OFFICIAL_EXAMS, OFFICIAL_EXAM_REPOSITORIES, filterExams, getExamFilterOptions } from '../data/examenes';
import { getFormulaSheet } from '../data/formulaSheets';
import { searchCatalog } from './searchService';
import {
  addPlannedExam,
  computeDaysRemaining,
  computeSimulacroScore,
  createDefaultStudyToolsState,
  deleteStudyNote,
  getRecommendedTopicsForExam,
  makeStudyItemKey,
  removePlannedExam,
  toggleFavoriteItem,
  upsertStudyNote,
} from './studyToolsService';
import type { AcademicLevelId, SubjectId } from '../types';

const ALL_LEVELS: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
const ALL_SUBJECTS: SubjectId[] = [
  'matematicas',
  'fisica',
  'quimica',
  'ingenieria',
  'computer_science',
  'electronics',
  'aerospace',
  'data_science',
];

describe('Expanded Curricula Structure (Primaria -> Universidad, 8 STEM Subjects)', () => {
  it('meets topic & subtopic depth requirements for every stage and subject', () => {
    const expectedSubjectCounts: Record<AcademicLevelId, number> = {
      primaria: 6,
      secundaria: 7,
      bachillerato: 8,
      universidad: 8,
    };

    const mins: Record<AcademicLevelId, { minTopics: number; maxTopics: number; minSubtopics: number }> = {
      primaria: { minTopics: 4, maxTopics: 8, minSubtopics: 1 },
      secundaria: { minTopics: 6, maxTopics: 10, minSubtopics: 1 },
      bachillerato: { minTopics: 6, maxTopics: 14, minSubtopics: 1 },
      universidad: { minTopics: 6, maxTopics: 14, minSubtopics: 1 },
    };

    for (const level of ALL_LEVELS) {
      const subjects = CURRICULUM_BY_LEVEL[level];
      assert.equal(
        subjects.length,
        expectedSubjectCounts[level],
        `${level} should have ${expectedSubjectCounts[level]} STEM subjects`
      );
      const cfg = mins[level];

      const coreSubjects = new Set<SubjectId>(['matematicas', 'fisica', 'quimica', 'ingenieria']);
      for (const subj of subjects) {
        const minExpected = coreSubjects.has(subj.id) ? cfg.minTopics : 3;
        assert.ok(
          subj.branches.length >= minExpected && subj.branches.length <= cfg.maxTopics,
          `${level}/${subj.id} has ${subj.branches.length} topics (expected ${minExpected}..${cfg.maxTopics})`
        );

        for (const branch of subj.branches) {
          assert.ok(
            branch.lessons.length >= cfg.minSubtopics,
            `${branch.id} has ${branch.lessons.length} subtopics (expected >= ${cfg.minSubtopics})`
          );

          for (const lesson of branch.lessons) {
            assert.ok(lesson.formula.length > 0, `${lesson.id} must have a formula/key idea`);
            assert.ok(lesson.workedExample, `${lesson.id} must include a workedExample`);
            assert.ok(lesson.workedExample.steps.length >= 1, `${lesson.id} workedExample must have steps`);
            assert.ok(lesson.questions.length >= 4, `${lesson.id} must have >= 4 interactive exercises`);
            for (const q of lesson.questions) {
              assert.equal(q.options.length, 4, `${lesson.id} questions must have 4 answer options`);
            }
          }
        }
      }
    }
  });
});

describe('Official Exams Catalog & Filtering', () => {
  it('provides official exams across ESO, Bachillerato and Universidad with hints & step-by-step solutions', () => {
    assert.ok(OFFICIAL_EXAMS.length >= 10);
    assert.ok(OFFICIAL_EXAM_REPOSITORIES.length >= 4);

    for (const exam of OFFICIAL_EXAMS) {
      assert.ok(exam.exercises.length >= 3, `${exam.id} should have multiple exercises`);
      for (const ex of exam.exercises) {
        assert.ok(ex.hint.length > 5, `${ex.id} must include a hint`);
        assert.ok(ex.solutionSteps.length >= 1, `${ex.id} must include solution steps`);
        assert.ok(ex.finalAnswer.length > 0, `${ex.id} must include final answer`);
      }
    }
  });

  it('filters exams accurately by stage, subject, year, institution, and query', () => {
    const opts = getExamFilterOptions(OFFICIAL_EXAMS);
    assert.ok(opts.years.length >= 2);
    assert.ok(opts.institutions.length >= 4);

    const pauOnly = filterExams(OFFICIAL_EXAMS, {
      stage: 'bachillerato',
      subjectId: 'all',
      year: 'all',
      institution: 'all',
    });
    assert.ok(pauOnly.length >= 4);
    assert.ok(pauOnly.every((e) => e.stage === 'bachillerato'));

    const mitOnly = filterExams(OFFICIAL_EXAMS, {
      stage: 'all',
      subjectId: 'all',
      year: 'all',
      institution: 'MIT OpenCourseWare',
    });
    assert.ok(mitOnly.length >= 2);
    assert.ok(mitOnly.every((e) => e.institution === 'MIT OpenCourseWare'));

    const searchRes = searchCatalog('UCM', 'bachillerato');
    assert.ok(searchRes.some((r) => r.kind === 'exam'), 'Global search should return official exams');
  });
});

describe('Study Tools: Simulacro, Favorites, Notes, Exam Planner & Formula Sheets', () => {
  it('computes Simulacro self-grading scores out of 10 accurately', () => {
    const exercises = [
      { id: 'e1', points: 2.5 },
      { id: 'e2', points: 2.5 },
      { id: 'e3', points: 2.5 },
      { id: 'e4', points: 2.5 },
    ];

    const zero = computeSimulacroScore(exercises, {});
    assert.equal(zero.normalizedOutOf10, 0);
    assert.equal(zero.passed, false);

    const partial = computeSimulacroScore(exercises, { e1: 1, e2: 0.5, e3: 1, e4: 0.5 });
    assert.equal(partial.normalizedOutOf10, 7.5);
    assert.equal(partial.gradeLabel, 'Notable');
    assert.equal(partial.passed, true);

    const full = computeSimulacroScore(exercises, { e1: 1, e2: 1, e3: 1, e4: 1 });
    assert.equal(full.normalizedOutOf10, 10);
    assert.equal(full.gradeLabel, 'Sobresaliente');
  });

  it('toggles favorites and saves/deletes study notes cleanly', () => {
    let state = createDefaultStudyToolsState();
    state = toggleFavoriteItem(state, {
      kind: 'exam',
      targetId: 'pau-ucm-mat-2024',
      title: 'EvAU Matemáticas II',
      subtitle: 'UCM',
      subjectId: 'matematicas',
    });
    const key = makeStudyItemKey('exam', 'pau-ucm-mat-2024');
    assert.ok(state.favorites[key]);

    state = toggleFavoriteItem(state, {
      kind: 'exam',
      targetId: 'pau-ucm-mat-2024',
      title: 'EvAU Matemáticas II',
      subtitle: 'UCM',
      subjectId: 'matematicas',
    });
    assert.equal(state.favorites[key], undefined);

    state = upsertStudyNote(state, {
      kind: 'lesson',
      targetId: 'bach-m-1-1',
      title: 'Matrices',
      content: 'Revisar determinantes 3x3 por Sarrus',
    });
    const noteKey = makeStudyItemKey('lesson', 'bach-m-1-1');
    assert.equal(state.notes[noteKey].content, 'Revisar determinantes 3x3 por Sarrus');

    state = deleteStudyNote(state, noteKey);
    assert.equal(state.notes[noteKey], undefined);
  });

  it('manages planned exams, live days countdown, and incomplete topic recommendations', () => {
    let state = createDefaultStudyToolsState();
    state = addPlannedExam(state, {
      title: 'Parcial Física II',
      subjectId: 'fisica',
      levelId: 'bachillerato',
      dateIso: '2027-06-20',
    });
    assert.equal(state.plannedExams.length, 1);

    const days = computeDaysRemaining('2027-06-20', '2027-06-10');
    assert.equal(days, 10);

    const rec = getRecommendedTopicsForExam('bachillerato', 'fisica', {}, 3);
    assert.equal(rec.totalCount, 10);
    assert.equal(rec.completedCount, 0);
    assert.equal(rec.pendingBranches.length, 3);

    state = removePlannedExam(state, state.plannedExams[0].id);
    assert.equal(state.plannedExams.length, 0);
  });

  it('generates structured 1-page formula sheets for every stage and subject', () => {
    for (const level of ALL_LEVELS) {
      for (const subj of ALL_SUBJECTS) {
        const sheet = getFormulaSheet(level, subj);
        assert.ok(sheet.categories.length >= 3, `Formula sheet for ${level}/${subj} must have categories`);
        assert.ok(sheet.constants.length >= 2, `Formula sheet for ${level}/${subj} must have constants`);
      }
    }
  });
});
