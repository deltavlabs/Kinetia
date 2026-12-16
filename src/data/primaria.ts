import type { LanguageCode } from '../locales/translations';
import type { SubjectCourse } from './curriculumTypes';
import { getMathCoursesByLevel } from './courses/math';
import { getPhysicsCoursesByLevel } from './courses/physics';
import { getChemistryCoursesByLevel } from './courses/chemistry';
import { getEngineeringCoursesByLevel } from './courses/engineering';

export function getPrimariaCurriculum(lang: LanguageCode = 'es'): SubjectCourse[] {
  return [
    getMathCoursesByLevel(lang).primaria,
    getPhysicsCoursesByLevel(lang).primaria,
    getChemistryCoursesByLevel(lang).primaria,
    getEngineeringCoursesByLevel(lang).primaria,
  ];
}

export const PRIMARIA_CURRICULUM: SubjectCourse[] = getPrimariaCurriculum('es');
