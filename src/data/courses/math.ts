import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples } from '../syllabusBuilder';
import { MATH_PRI, MATH_ESO } from './mathPriEso';
import { BACH_MAT } from './mathBach';
import { MATH_UNI } from './mathUni';

export function getMathCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse> {
  const isEn = lang === 'en';
  return {
    primaria: {
      id: 'matematicas',
      levelId: 'primaria',
      title: isEn ? 'Visual Mathematics' : 'Matemáticas Visuales',
      tagline: isEn
        ? 'Multi-digit arithmetic, fractions & percentages, geometry & area, and probability games.'
        : 'Números grandes, fracciones y porcentajes, geometría y áreas, y juegos de azar.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'primaria',
        'matematicas',
        MATH_PRI,
        isEn ? 'Primary Curriculum & Khan Academy Kids' : 'Currículo Primaria & Khan Academy Kids',
        lang
      ),
    },
    secundaria: {
      id: 'matematicas',
      levelId: 'secundaria',
      title: isEn ? 'Middle School Mathematics' : 'Matemáticas ESO',
      tagline: isEn
        ? 'Powers & roots, algebraic equations, functions & parabolas, Thales & Pythagoras, statistics.'
        : 'Potencias y raíces, ecuaciones y sistemas, funciones y parábolas, Pitágoras/Tales y estadística.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'matematicas',
        MATH_ESO,
        isEn ? 'Secondary Mathematics Curriculum' : 'Currículo Oficial ESO Matemáticas',
        lang
      ),
    },
    bachillerato: {
      id: 'matematicas',
      levelId: 'bachillerato',
      title: isEn ? 'High School Mathematics' : 'Matemáticas',
      tagline: isEn
        ? 'Full High School Mathematics (10 topics): Algebra, Trigonometry, Calculus, Vectors, Matrices & Probability.'
        : 'Temario completo 1º y 2º de Bachillerato (10 temas · PAU/EBAU): Álgebra, Trigonometría, Análisis, Vectores, Matrices y Probabilidad.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'matematicas',
        BACH_MAT,
        isEn ? 'High School Mathematics Syllabus' : 'Currículo Matemáticas Bachillerato · PAU/EBAU',
        lang
      ),
    },
    universidad: {
      id: 'matematicas',
      levelId: 'universidad',
      title: isEn ? 'University Mathematics' : 'Matemáticas Universitarias',
      tagline: isEn
        ? 'Single & multivariable calculus, linear algebra, ODEs, Laplace & Fourier transforms, complex analysis, probability & numerical methods.'
        : 'Cálculo diferencial e integral, Álgebra lineal, EDOs, Laplace, Fourier, Variable compleja, Probabilidad y Cálculo numérico.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'matematicas',
        MATH_UNI,
        'MIT 18.01–18.06 & OpenStax Calculus',
        lang
      ),
    },
  };
}

export const MATH_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getMathCoursesByLevel('es');
