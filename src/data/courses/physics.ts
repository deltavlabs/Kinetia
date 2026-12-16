import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples } from '../syllabusBuilder';
import { PHYSICS_PRI, PHYSICS_ESO } from './physicsPriEso';
import { BACH_FIS } from './physicsBach';
import { PHYSICS_UNI } from './physicsUni';

export function getPhysicsCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse> {
  const isEn = lang === 'en';
  return {
    primaria: {
      id: 'fisica',
      levelId: 'primaria',
      title: isEn ? 'Curious Physics' : 'Física Curiosa',
      tagline: isEn
        ? 'Forces & gravity, light & sound, electricity & magnets, clean energy, and the Solar System.'
        : 'Fuerzas y gravedad, luz y sonido, electricidad e imanes, energías limpias y Sistema Solar.',
      accent: 'sky',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'primaria',
        'fisica',
        PHYSICS_PRI,
        isEn ? 'Primary Curriculum & PhET Explorers' : 'Currículo Primaria & PhET Explorers',
        lang
      ),
    },
    secundaria: {
      id: 'fisica',
      levelId: 'secundaria',
      title: isEn ? 'Middle School Physics' : 'Física ESO',
      tagline: isEn
        ? "1D kinematics, Newton's laws, energy & heat, electric circuits, waves, and gravitation."
        : 'Cinemática MRU/MRUA, leyes de Newton, energía y calor, circuitos eléctricos, ondas y gravitación.',
      accent: 'sky',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'fisica',
        PHYSICS_ESO,
        isEn ? 'Secondary Curriculum & PhET Colorado' : 'Currículo Oficial ESO & PhET Colorado',
        lang
      ),
    },
    bachillerato: {
      id: 'fisica',
      levelId: 'bachillerato',
      title: isEn ? 'High School Physics' : 'Física',
      tagline: isEn
        ? 'Full High School Physics (10 topics): Mechanics, Gravitation, Electromagnetism, Waves, Optics & Quantum.'
        : 'Temario completo 1º y 2º de Bachillerato (10 temas · PAU/EBAU): Mecánica, Gravitación, Electromagnetismo, Ondas, Óptica y Cuántica.',
      accent: 'sky',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'fisica',
        BACH_FIS,
        isEn ? 'High School Physics Syllabus' : 'Currículo Física Bachillerato · PAU/EBAU',
        lang
      ),
    },
    universidad: {
      id: 'fisica',
      levelId: 'universidad',
      title: isEn ? 'University Physics' : 'Física Universitaria',
      tagline: isEn
        ? 'Classical & analytical mechanics, waves, thermodynamics, fluid mechanics, Maxwell electromagnetism, optics, relativity & quantum.'
        : 'Mecánica clásica y analítica, Ondas, Termodinámica, Mecánica de Fluidos, Electromagnetismo de Maxwell, Óptica, Relatividad y Cuántica.',
      accent: 'sky',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'fisica',
        PHYSICS_UNI,
        'OpenStax University Physics & MIT 8.01–8.04',
        lang
      ),
    },
  };
}

export const PHYSICS_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getPhysicsCoursesByLevel('es');
