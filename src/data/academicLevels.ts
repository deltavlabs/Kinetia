import type { AcademicLevelId } from '../types';

export interface AcademicLevelMeta {
  id: AcademicLevelId;
  label: string;
  shortLabel: string;
  ageRange: string;
  tagline: string;
  summary: string;
  pedagogyNote: string;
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
    shortLabel: 'Primaria',
    ageRange: '6–12 años',
    tagline: 'Intuición visual, colores y experimentos guiados sin fórmulas complejas.',
    summary: 'Aprendizaje visual y lúdico basado en intuición, colores, proporciones y juegos guiados.',
    pedagogyNote: 'Sin fórmulas pesadas: descubres las leyes científicas tocando y comparando.',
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
    shortLabel: 'ESO',
    ageRange: '12–16 años',
    tagline: 'Primeras fórmulas, álgebra, gráficas, leyes de Newton y tabla periódica.',
    summary: 'Fórmulas esenciales, gráficas, álgebra inicial, leyes de Newton y tabla periódica interactiva.',
    pedagogyNote: 'Conecta la intuición visual con tus primeras ecuaciones y experimentos guiados.',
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
    shortLabel: 'Bachillerato',
    ageRange: '16–18 años',
    tagline: 'Cálculo diferencial, cinemática 2D, estequiometría y electromagnetismo.',
    summary: 'Cálculo diferencial inicial, cinemática 2D, estequiometría, electromagnetismo y práctica de examen.',
    pedagogyNote: 'Rigor matemático intermedio con problemas de balanceo, vectores y gráficas analíticas.',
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
    shortLabel: 'Universidad',
    ageRange: '18+ años',
    tagline: 'Rigor formal, EDOs, termodinámica, cuántica y simuladores con parámetros reales.',
    summary: 'Notación formal, ecuaciones diferenciales, termodinámica, fluidos, cuántica e ingeniería aplicada.',
    pedagogyNote: 'Catálogo completo con parámetros reales como rozamiento aerodinámico, reactivos limitantes y PV = nRT.',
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
