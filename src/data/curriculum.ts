import type { AcademicLevelId, SubjectId } from '../types';
import { PRIMARIA_CURRICULUM } from './primaria';
import { SECUNDARIA_CURRICULUM } from './eso';
import { BACHILLERATO_CURRICULUM } from './bachillerato';
import { UNIVERSIDAD_CURRICULUM } from './universidad';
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

export const CURRICULUM_BY_LEVEL: Record<AcademicLevelId, SubjectCourse[]> = {
  primaria: PRIMARIA_CURRICULUM,
  secundaria: SECUNDARIA_CURRICULUM,
  bachillerato: BACHILLERATO_CURRICULUM,
  universidad: UNIVERSIDAD_CURRICULUM,
};

// Backwards-compatible default curriculum export
export const CURRICULUM: SubjectCourse[] = SECUNDARIA_CURRICULUM;

export function getCurriculumForLevel(level: AcademicLevelId): SubjectCourse[] {
  return CURRICULUM_BY_LEVEL[level] ?? SECUNDARIA_CURRICULUM;
}

export function getAllSubjectsAllLevels(): SubjectCourse[] {
  return [
    ...PRIMARIA_CURRICULUM,
    ...SECUNDARIA_CURRICULUM,
    ...BACHILLERATO_CURRICULUM,
    ...UNIVERSIDAD_CURRICULUM,
  ];
}

export function getAllBranches(): CourseBranch[] {
  return getAllSubjectsAllLevels().flatMap((s) => s.branches);
}

export function findBranchById(branchId: string): CourseBranch | undefined {
  return getAllBranches().find((b) => b.id === branchId);
}

export function findLessonContext(
  lessonId: string
): { levelId: AcademicLevelId; subjectId: SubjectId; branch: CourseBranch; lesson: InteractiveLesson } | undefined {
  for (const subj of getAllSubjectsAllLevels()) {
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

export function getAllLessonsCount(level?: AcademicLevelId): number {
  const list = level ? getCurriculumForLevel(level) : getAllSubjectsAllLevels();
  return list.reduce(
    (sum, subj) => sum + subj.branches.reduce((bs, br) => bs + br.lessons.length, 0),
    0
  );
}

export function isBranchCompleted(branch: CourseBranch, completedLessons: Record<string, boolean>): boolean {
  return branch.lessons.length > 0 && branch.lessons.every((l) => Boolean(completedLessons[l.id]));
}
