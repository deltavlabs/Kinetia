import type { AcademicLevelId, SubjectId } from '../types';
import { getCurriculumForLevel } from './curriculum';

export interface FormulaEntry {
  name: string;
  expression: string;
  note: string;
}

export interface FormulaCategory {
  heading: string;
  entries: FormulaEntry[];
}

export interface SubjectFormulaSheet {
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  constants: { symbol: string; value: string; name: string }[];
  categories: FormulaCategory[];
}

const CONSTANTS_BY_SUBJECT: Record<SubjectId, { symbol: string; value: string; name: string }[]> = {
  matematicas: [
    { symbol: 'π', value: '3,14159265', name: 'Número Pi' },
    { symbol: 'e', value: '2,71828183', name: 'Base logaritmo neperiano' },
    { symbol: '√2', value: '1,41421356', name: 'Diagonal del cuadrado unidad' },
    { symbol: '1 rad', value: '57,2958°', name: '180° / π' },
  ],
  fisica: [
    { symbol: 'g', value: '9,81 m/s²', name: 'Gravedad terrestre estándar' },
    { symbol: 'G', value: '6,674×10⁻¹¹ N·m²/kg²', name: 'Constante de gravitación' },
    { symbol: 'c', value: '2,998×10⁸ m/s', name: 'Velocidad de la luz en vacío' },
    { symbol: 'h', value: '6,626×10⁻³⁴ J·s', name: 'Constante de Planck' },
    { symbol: 'k_e', value: '8,988×10⁹ N·m²/C²', name: 'Constante de Coulomb' },
    { symbol: 'e', value: '1,602×10⁻¹⁹ C', name: 'Carga elemental' },
  ],
  quimica: [
    { symbol: 'N_A', value: '6,022×10²³ mol⁻¹', name: 'Número de Avogadro' },
    { symbol: 'R', value: '0,082 atm·L/(mol·K)', name: 'Constante de gases ideales' },
    { symbol: 'R (SI)', value: '8,314 J/(mol·K)', name: 'Constante de gases (SI)' },
    { symbol: 'F', value: '96 485 C/mol', name: 'Constante de Faraday' },
    { symbol: 'K_w (25 °C)', value: '1,0×10⁻¹⁴', name: 'Producto iónico del agua' },
  ],
  ingenieria: [
    { symbol: 'g', value: '9,81 m/s²', name: 'Aceleración gravitatoria' },
    { symbol: 'E_acero', value: '200 – 210 GPa', name: 'Módulo de Young típico acero' },
    { symbol: 'ρ_agua', value: '1000 kg/m³', name: 'Densidad del agua dulce' },
    { symbol: 'σ', value: '5,67×10⁻⁸ W/(m²·K⁴)', name: 'Constante Stefan-Boltzmann' },
    { symbol: 'f_red', value: '50 Hz (230/400 V)', name: 'Red eléctrica europea' },
  ],
};

/**
 * Generates a structured 1-page printable Formula Cheat Sheet ("Chuleta de 1 página")
 * automatically synchronized with every topic and subtopic of the selected academic level and subject.
 */
export function getFormulaSheet(levelId: AcademicLevelId, subjectId: SubjectId): SubjectFormulaSheet {
  const courses = getCurriculumForLevel(levelId);
  const subject = courses.find((c) => c.id === subjectId) ?? courses[0];

  const grouped = new Map<string, FormulaEntry[]>();

  for (const branch of subject.branches) {
    const heading = branch.title;
    const entries: FormulaEntry[] = [];
    for (const lesson of branch.lessons) {
      if (lesson.formula) {
        entries.push({
          name: lesson.title,
          expression: lesson.formula,
          note: lesson.summary,
        });
      }
    }
    if (entries.length > 0) {
      grouped.set(heading, entries);
    }
  }

  const categories: FormulaCategory[] = Array.from(grouped.entries()).map(([heading, entries]) => ({
    heading,
    entries,
  }));

  const levelNames: Record<AcademicLevelId, string> = {
    primaria: 'Primaria',
    secundaria: 'Secundaria / ESO',
    bachillerato: 'Bachillerato / PAU',
    universidad: 'Universidad / Grado',
  };

  return {
    levelId,
    subjectId: subject.id,
    title: `Hoja de Fórmulas — ${subject.title}`,
    subtitle: `Resumen completo de 1 página · Etapa: ${levelNames[levelId]} · ${subject.branches.length} temas`,
    constants: levelId === 'primaria' ? CONSTANTS_BY_SUBJECT[subject.id].slice(0, 2) : CONSTANTS_BY_SUBJECT[subject.id],
    categories,
  };
}
