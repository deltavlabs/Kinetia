import type { AcademicLevelId } from '../../types';
import type { SubjectCourse } from '../curriculumTypes';
import { PRIMARIA_CURRICULUM } from '../primaria';
import { SECUNDARIA_CURRICULUM } from '../eso';
import { BACHILLERATO_CURRICULUM } from '../bachillerato';
import { UNIVERSIDAD_CURRICULUM } from '../universidad';

function extractSubject(list: SubjectCourse[]): SubjectCourse {
  const found = list.find((s) => s.id === 'ingenieria');
  if (!found) throw new Error('Missing ingenieria subject in stage curriculum');
  return found;
}

export const ENGINEERING_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> = {
  primaria: extractSubject(PRIMARIA_CURRICULUM),
  secundaria: extractSubject(SECUNDARIA_CURRICULUM),
  bachillerato: extractSubject(BACHILLERATO_CURRICULUM),
  universidad: extractSubject(UNIVERSIDAD_CURRICULUM),
};
