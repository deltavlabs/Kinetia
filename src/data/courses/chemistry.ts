import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples } from '../syllabusBuilder';
import { CHEMISTRY_PRI, CHEMISTRY_ESO } from './chemistryPriEso';
import { BACH_QUIM } from './chemistryBach';
import { CHEMISTRY_UNI } from './chemistryUni';

export function getChemistryCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse> {
  const isEn = lang === 'en';
  return {
    primaria: {
      id: 'quimica',
      levelId: 'primaria',
      title: isEn ? 'Kitchen Chemistry' : 'Química de Cocina',
      tagline: isEn
        ? 'Atoms & molecules, states of matter, mixtures & separation, pH, oxidation, and photosynthesis.'
        : 'Átomos y moléculas, estados de la materia, mezclas y disoluciones, pH, oxidación y fotosíntesis.',
      accent: 'emerald',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'primaria',
        'quimica',
        CHEMISTRY_PRI,
        isEn ? 'Primary Curriculum & PhET Explorers' : 'Currículo Primaria & PhET Explorers',
        lang
      ),
    },
    secundaria: {
      id: 'quimica',
      levelId: 'secundaria',
      title: isEn ? 'Middle School Chemistry' : 'Química ESO',
      tagline: isEn
        ? 'Gas laws, periodic table, chemical bonding, IUPAC nomenclature, moles & stoichiometry, organic chemistry.'
        : 'Estados y gases, tabla periódica, enlace químico, formulación IUPAC, mol/estequiometría y química orgánica.',
      accent: 'emerald',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'quimica',
        CHEMISTRY_ESO,
        isEn ? 'Secondary Chemistry Curriculum' : 'Currículo Oficial ESO Química',
        lang
      ),
    },
    bachillerato: {
      id: 'quimica',
      levelId: 'bachillerato',
      title: isEn ? 'High School Chemistry' : 'Química',
      tagline: isEn
        ? 'Full High School Chemistry (10 topics): Atomic Structure, Bonding, Thermochemistry, Kinetics, Equilibrium, Acids-Bases, Redox & Organic.'
        : 'Temario completo 1º y 2º de Bachillerato (10 temas · PAU/EBAU): Átomo, Enlace, Termoquímica, Cinética, Equilibrio, Ácido-Base, Redox y Orgánica.',
      accent: 'emerald',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'quimica',
        BACH_QUIM,
        isEn ? 'High School Chemistry Syllabus' : 'Currículo Química Bachillerato · PAU/EBAU',
        lang
      ),
    },
    universidad: {
      id: 'quimica',
      levelId: 'universidad',
      title: isEn ? 'University Chemistry' : 'Química Universitaria',
      tagline: isEn
        ? 'Quantum chemistry, chemical thermodynamics, kinetics, ionic equilibria, electrochemistry, coordination, organic & spectroscopy.'
        : 'Química cuántica, Termoquímica, Cinética, Equilibrios iónicos, Electroquímica, Coordinación, Orgánica y Espectroscopía.',
      accent: 'emerald',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'quimica',
        CHEMISTRY_UNI,
        'OpenStax Chemistry 2e & MIT 5.111',
        lang
      ),
    },
  };
}

export const CHEMISTRY_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getChemistryCoursesByLevel('es');
