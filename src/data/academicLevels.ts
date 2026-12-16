import type { AcademicLevelId } from '../types';

export interface AcademicLevelMeta {
  id: AcademicLevelId;
  label: string;
  labelEn: string;
  shortLabel: string;
  shortLabelEn: string;
  ageRange: string;
  ageRangeEn: string;
  tagline: string;
  taglineEn: string;
  summary: string;
  summaryEn: string;
  pedagogyNote: string;
  pedagogyNoteEn: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  showFormulas: boolean;
  showFormulasByDefault: boolean;
  enableAirDrag: boolean;
  enableAirDragInBallistics: boolean;
  chemistryDefaultMode: 'molecules' | 'balancer';
  showLimitingReagent: boolean;
}

export const ACADEMIC_LEVELS: AcademicLevelMeta[] = [
  {
    id: 'primaria',
    label: 'Primaria',
    labelEn: 'Primary',
    shortLabel: 'Primaria',
    shortLabelEn: 'Primary',
    ageRange: '6–12 años',
    ageRangeEn: 'Ages 6–12',
    tagline: 'Intuición visual, colores y experimentos guiados sin fórmulas complejas.',
    taglineEn: 'Visual intuition, colors, and guided experiments without heavy formulas.',
    summary: 'Aprendizaje visual y lúdico basado en intuición, colores, proporciones y juegos guiados.',
    summaryEn: 'Visual, playful learning built on intuition, colors, proportions, and guided games.',
    pedagogyNote: 'Sin fórmulas pesadas: descubres las leyes científicas tocando y comparando.',
    pedagogyNoteEn: 'No heavy formulas: discover scientific laws by exploring and comparing.',
    accentText: 'text-emerald-700 dark:text-emerald-400',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    accentBorder: 'border-emerald-300 dark:border-emerald-800',
    showFormulas: false,
    showFormulasByDefault: false,
    enableAirDrag: false,
    enableAirDragInBallistics: false,
    chemistryDefaultMode: 'molecules',
    showLimitingReagent: false,
  },
  {
    id: 'secundaria',
    label: 'Secundaria / ESO',
    labelEn: 'Middle / Secondary',
    shortLabel: 'ESO',
    shortLabelEn: 'Secondary',
    ageRange: '12–16 años',
    ageRangeEn: 'Ages 12–16',
    tagline: 'Primeras fórmulas, álgebra, gráficas, leyes de Newton y tabla periódica.',
    taglineEn: 'First formulas, algebra, graphs, Newton’s laws, and the periodic table.',
    summary: 'Fórmulas esenciales, gráficas, álgebra inicial, leyes de Newton y tabla periódica interactiva.',
    summaryEn: 'Essential formulas, graphs, introductory algebra, Newton’s laws, and the interactive periodic table.',
    pedagogyNote: 'Conecta la intuición visual con tus primeras ecuaciones y experimentos guiados.',
    pedagogyNoteEn: 'Connect visual intuition with your first equations and guided experiments.',
    accentText: 'text-sky-700 dark:text-sky-400',
    accentBg: 'bg-sky-50 dark:bg-sky-950/50',
    accentBorder: 'border-sky-300 dark:border-sky-800',
    showFormulas: true,
    showFormulasByDefault: false,
    enableAirDrag: false,
    enableAirDragInBallistics: false,
    chemistryDefaultMode: 'molecules',
    showLimitingReagent: false,
  },
  {
    id: 'bachillerato',
    label: 'Bachillerato / Pre-U',
    labelEn: 'High School / Pre-U',
    shortLabel: 'Bachillerato',
    shortLabelEn: 'High School',
    ageRange: '16–18 años',
    ageRangeEn: 'Ages 16–18',
    tagline: 'Cálculo diferencial, cinemática 2D, estequiometría y electromagnetismo.',
    taglineEn: 'Differential calculus, 2D kinematics, stoichiometry, and electromagnetism.',
    summary: 'Cálculo diferencial inicial, cinemática 2D, estequiometría, electromagnetismo y práctica de examen.',
    summaryEn: 'Introductory differential calculus, 2D kinematics, stoichiometry, electromagnetism, and exam practice.',
    pedagogyNote: 'Rigor matemático intermedio con problemas de balanceo, vectores y gráficas analíticas.',
    pedagogyNoteEn: 'Intermediate mathematical rigor with equation balancing, vectors, and analytical graphs.',
    accentText: 'text-amber-700 dark:text-amber-400',
    accentBg: 'bg-amber-50 dark:bg-amber-950/50',
    accentBorder: 'border-amber-300 dark:border-amber-800',
    showFormulas: true,
    showFormulasByDefault: true,
    enableAirDrag: false,
    enableAirDragInBallistics: false,
    chemistryDefaultMode: 'balancer',
    showLimitingReagent: false,
  },
  {
    id: 'universidad',
    label: 'Universidad / Ingeniería',
    labelEn: 'University / Engineering',
    shortLabel: 'Universidad',
    shortLabelEn: 'University',
    ageRange: '18+ años',
    ageRangeEn: 'Ages 18+',
    tagline: 'Rigor formal, EDOs, termodinámica, cuántica y simuladores con parámetros reales.',
    taglineEn: 'Formal rigor, ODEs, thermodynamics, quantum mechanics, and real-parameter simulators.',
    summary: 'Notación formal, ecuaciones diferenciales, termodinámica, fluidos, cuántica e ingeniería aplicada.',
    summaryEn: 'Formal notation, differential equations, thermodynamics, fluids, quantum physics, and applied engineering.',
    pedagogyNote: 'Catálogo completo con parámetros reales como rozamiento aerodinámico, reactivos limitantes y PV = nRT.',
    pedagogyNoteEn: 'Full catalog with real-world parameters like aerodynamic drag, limiting reagents, and PV = nRT.',
    accentText: 'text-indigo-700 dark:text-indigo-400',
    accentBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    accentBorder: 'border-indigo-300 dark:border-indigo-800',
    showFormulas: true,
    showFormulasByDefault: true,
    enableAirDrag: true,
    enableAirDragInBallistics: true,
    chemistryDefaultMode: 'balancer',
    showLimitingReagent: true,
  },
];

export function getAcademicLevelMeta(id: AcademicLevelId): AcademicLevelMeta {
  return ACADEMIC_LEVELS.find((l) => l.id === id) ?? ACADEMIC_LEVELS[1];
}
