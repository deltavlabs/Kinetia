import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples } from '../syllabusBuilder';
import { ENG_PRI, ENG_ESO } from './engineeringPriEso';
import { BACH_ING } from './engineeringBach';
import { ENG_UNI } from './engineeringUni';

export function getEngineeringCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse> {
  const isEn = lang === 'en';
  return {
    primaria: {
      id: 'ingenieria',
      levelId: 'primaria',
      title: isEn ? 'Little Engineers' : 'Pequeños Ingenieros',
      tagline: isEn
        ? 'Simple machines, triangle bridges, LED inventions, and robotic thinking.'
        : 'Máquinas simples, puentes de triángulos, inventos con LEDs y pensamiento robótico.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'primaria',
        'ingenieria',
        ENG_PRI,
        isEn ? 'Primary Maker STEM Curriculum' : 'Currículo Primaria Maker STEM',
        lang
      ),
    },
    secundaria: {
      id: 'ingenieria',
      levelId: 'secundaria',
      title: isEn ? 'Middle School Technology & Engineering' : 'Tecnología e Ingeniería ESO',
      tagline: isEn
        ? 'Structures and levers, mechanisms, basic electronics, binary code, renewables, and robotics.'
        : 'Estructuras y palancas, mecanismos, electrónica básica, código binario, renovables y robótica.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'ingenieria',
        ENG_ESO,
        isEn ? 'Middle School Technology Curriculum' : 'Currículo Oficial Tecnología ESO',
        lang
      ),
    },
    bachillerato: {
      id: 'ingenieria',
      levelId: 'bachillerato',
      title: isEn ? 'Industrial Technology & Engineering' : 'Tecnología Industrial',
      tagline: isEn
        ? 'Full High School Engineering (10 topics): Materials, DC/AC Circuits, Digital Logic, Control & Renewables.'
        : 'Temario completo de Bachillerato Tecnológico (10 temas): Materiales, Circuitos CC/CA, Electrónica Digital, Control y Energías.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'ingenieria',
        BACH_ING,
        isEn ? 'High School Engineering Syllabus' : 'Tecnología Industrial · Bachillerato',
        lang
      ),
    },
    universidad: {
      id: 'ingenieria',
      levelId: 'universidad',
      title: isEn ? 'Applied Engineering' : 'Ingeniería Aplicada',
      tagline: isEn
        ? 'Statics, Strength of Materials, AC/Three-Phase, Analog & Digital Electronics, Signals, PID Control, Fluids & Heat Transfer.'
        : 'Estática, Resistencia de Materiales, CA/Trifásica, Electrónica Analógica y Digital, Señales, Control PID, Fluidos y Calor.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'ingenieria',
        ENG_UNI,
        'MIT OCW Mechanical & Electrical Engineering',
        lang
      ),
    },
  };
}

export const ENGINEERING_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getEngineeringCoursesByLevel('es');
