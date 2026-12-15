import type { LanguageCode } from '../locales/translations';
import type { AcademicLevelId, SubjectId } from '../types';
import { COURSES_BY_LEVEL, getCoursesByLevel } from './courses/index';
import type { CourseBranch, InteractiveLesson, SubjectCourse } from './curriculumTypes';

export type {
  CourseBranch,
  FlashcardItem,
  InteractiveLesson,
  LessonCheckQuestion,
  LessonWidgetId,
  SubjectCourse,
  WorkedExample,
} from './curriculumTypes';

export { FLASHCARDS, getFlashcards } from './flashcards';
export {
  COURSES_BY_LEVEL,
  SUBJECT_DIRECTORY,
  SUBJECT_TO_LAB_ID,
  getCoursesByLevel,
  getQuestionBank,
  pickDeterministicQuestions,
  hashStringToSeed,
  mulberry32,
  type QuestionBankItem,
  type SubjectDirectoryMeta,
} from './courses/index';

export const CURRICULUM_BY_LEVEL: Record<AcademicLevelId, SubjectCourse[]> = COURSES_BY_LEVEL;

// Backwards-compatible default curriculum export
export const CURRICULUM: SubjectCourse[] = CURRICULUM_BY_LEVEL.secundaria;

export function getCurriculumForLevel(
  level: AcademicLevelId,
  lang: LanguageCode = 'es'
): SubjectCourse[] {
  const map = getCoursesByLevel(lang);
  return map[level] ?? map.secundaria;
}

export function getAllSubjectsAllLevels(lang: LanguageCode = 'es'): SubjectCourse[] {
  const map = getCoursesByLevel(lang);
  return [
    ...map.primaria,
    ...map.secundaria,
    ...map.bachillerato,
    ...map.universidad,
  ];
}

export function getAllBranches(lang: LanguageCode = 'es'): CourseBranch[] {
  return getAllSubjectsAllLevels(lang).flatMap((s) => s.branches);
}

export function findBranchById(
  branchId: string,
  lang: LanguageCode = 'es'
): CourseBranch | undefined {
  return getAllBranches(lang).find((b) => b.id === branchId);
}

export function findLessonContext(
  lessonId: string,
  lang: LanguageCode = 'es'
): { levelId: AcademicLevelId; subjectId: SubjectId; branch: CourseBranch; lesson: InteractiveLesson } | undefined {
  for (const subj of getAllSubjectsAllLevels(lang)) {
    for (const branch of subj.branches) {
      const lesson = branch.lessons.find((l) => l.id === lessonId);
      if (lesson) {
        return {
          levelId: subj.levelId,
          subjectId: subj.id,
          branch,
          lesson,
        };
      }
    }
  }
  return undefined;
}

export function getAllLessonsCount(
  level?: AcademicLevelId,
  lang: LanguageCode = 'es'
): number {
  const list = level ? getCurriculumForLevel(level, lang) : getAllSubjectsAllLevels(lang);
  return list.reduce(
    (sum, subj) => sum + subj.branches.reduce((bs, br) => bs + br.lessons.length, 0),
    0
  );
}

export function isBranchCompleted(branch: CourseBranch, completedLessons: Record<string, boolean>): boolean {
  return branch.lessons.length > 0 && branch.lessons.every((l) => Boolean(completedLessons[l.id]));
}
