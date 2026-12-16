import type { LanguageCode } from '../locales/translations';
import type { SubjectCourse } from './curriculumTypes';
import { getMathCoursesByLevel } from './courses/math';
import { getPhysicsCoursesByLevel } from './courses/physics';
import { getChemistryCoursesByLevel } from './courses/chemistry';
import { getEngineeringCoursesByLevel } from './courses/engineering';

export function getUniversidadCurriculum(lang: LanguageCode = 'es'): SubjectCourse[] {
  return [
    getMathCoursesByLevel(lang).universidad,
    getPhysicsCoursesByLevel(lang).universidad,
    getChemistryCoursesByLevel(lang).universidad,
    getEngineeringCoursesByLevel(lang).universidad,
  ];
}

export const UNIVERSIDAD_CURRICULUM: SubjectCourse[] = getUniversidadCurriculum('es');
