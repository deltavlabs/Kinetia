import type { LanguageCode } from '../locales/translations';
import type { SubjectCourse } from './curriculumTypes';
import { getMathCoursesByLevel } from './courses/math';
import { getPhysicsCoursesByLevel } from './courses/physics';
import { getChemistryCoursesByLevel } from './courses/chemistry';
import { getEngineeringCoursesByLevel } from './courses/engineering';

export function getBachilleratoCurriculum(lang: LanguageCode = 'es'): SubjectCourse[] {
  return [
    getMathCoursesByLevel(lang).bachillerato,
    getPhysicsCoursesByLevel(lang).bachillerato,
    getChemistryCoursesByLevel(lang).bachillerato,
    getEngineeringCoursesByLevel(lang).bachillerato,
  ];
}

export const BACHILLERATO_CURRICULUM: SubjectCourse[] = getBachilleratoCurriculum('es');
