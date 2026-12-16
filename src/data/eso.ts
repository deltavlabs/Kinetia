import type { LanguageCode } from '../locales/translations';
import type { SubjectCourse } from './curriculumTypes';
import { getMathCoursesByLevel } from './courses/math';
import { getPhysicsCoursesByLevel } from './courses/physics';
import { getChemistryCoursesByLevel } from './courses/chemistry';
import { getEngineeringCoursesByLevel } from './courses/engineering';

export function getSecundariaCurriculum(lang: LanguageCode = 'es'): SubjectCourse[] {
  return [
    getMathCoursesByLevel(lang).secundaria,
    getPhysicsCoursesByLevel(lang).secundaria,
    getChemistryCoursesByLevel(lang).secundaria,
    getEngineeringCoursesByLevel(lang).secundaria,
  ];
}

export const SECUNDARIA_CURRICULUM: SubjectCourse[] = getSecundariaCurriculum('es');
