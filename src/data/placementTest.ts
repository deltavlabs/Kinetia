import type { AcademicLevelId } from '../types';

export interface PlacementQuestion {
  id: string;
  stageTag: AcademicLevelId;
  subject: string;
  subjectEn: string;
  weight: number;
  prompt: string;
  promptEn: string;
  options: string[];
  optionsEn: string[];
  correctIndex: number;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pt-1',
    stageTag: 'primaria',
    subject: 'Matemáticas',
    subjectEn: 'Mathematics',
    weight: 1,
    prompt: 'Si cortas una pizza en 8 porciones iguales y comes 2, ¿qué fracción de la pizza has comido?',
    promptEn: 'If you cut a pizza into 8 equal slices and eat 2, what fraction of the pizza have you eaten?',
    options: ['1/4 (un cuarto)', '1/2 (la mitad)', '2/6 (dos sextos)'],
    optionsEn: ['1/4 (one quarter)', '1/2 (one half)', '2/6 (two sixths)'],
    correctIndex: 0,
  },
  {
    id: 'pt-2',
    stageTag: 'secundaria',
    subject: 'Física',
    subjectEn: 'Physics',
    weight: 2,
    prompt: 'Un circuito tiene una pila de 12 V y una resistencia de 4 Ω. Según la Ley de Ohm (V = I · R), ¿cuál es la corriente?',
    promptEn: 'A circuit has a 12 V battery and a 4 Ω resistor. According to Ohm’s Law (V = I · R), what is the current?',
    options: ['3 A', '48 A', '0.33 A'],
    optionsEn: ['3 A', '48 A', '0.33 A'],
    correctIndex: 0,
  },
  {
    id: 'pt-3',
    stageTag: 'secundaria',
    subject: 'Química',
    subjectEn: 'Chemistry',
    weight: 2,
    prompt: 'Al balancear H₂ + O₂ → H₂O con coeficientes enteros mínimos, ¿cuántas moléculas de H₂ y H₂O hay?',
    promptEn: 'When balancing H₂ + O₂ → H₂O with the smallest whole-number coefficients, how many molecules of H₂ and H₂O are there?',
    options: ['2 H₂ y 2 H₂O', '1 H₂ y 2 H₂O', '2 H₂ y 1 H₂O'],
    optionsEn: ['2 H₂ and 2 H₂O', '1 H₂ and 2 H₂O', '2 H₂ and 1 H₂O'],
    correctIndex: 0,
  },
  {
    id: 'pt-4',
    stageTag: 'bachillerato',
    subject: 'Cálculo',
    subjectEn: 'Calculus',
    weight: 3,
    prompt: '¿Cuál es la derivada f′(x) de la función f(x) = 3x² − 4x + 7?',
    promptEn: 'What is the derivative f′(x) of the function f(x) = 3x² − 4x + 7?',
    options: ['6x − 4', '3x − 4', '6x² − 4'],
    optionsEn: ['6x − 4', '3x − 4', '6x² − 4'],
    correctIndex: 0,
  },
  {
    id: 'pt-5',
    stageTag: 'universidad',
    subject: 'Termodinámica y Álgebra',
    subjectEn: 'Thermodynamics & Algebra',
    weight: 4,
    prompt: 'En un gas ideal (PV = nRT) comprimido isotérmicamente a la mitad de su volumen (V/2), ¿qué ocurre con su presión P y su energía interna U?',
    promptEn: 'In an ideal gas (PV = nRT) compressed isothermally to half its volume (V/2), what happens to its pressure P and internal energy U?',
    options: [
      'P se duplica y U permanece constante',
      'P se duplica y U también se duplica',
      'P se reduce a la mitad y U disminuye',
    ],
    optionsEn: [
      'P doubles and U remains constant',
      'P doubles and U also doubles',
      'P is halved and U decreases',
    ],
    correctIndex: 0,
  },
];

export interface PlacementResult {
  recommendedLevel: AcademicLevelId;
  correctCount: number;
  totalQuestions: number;
  weightedScore: number;
  maxWeightedScore: number;
  summary: string;
}

export function evaluatePlacementTest(
  answers: Record<string, number>,
  lang: 'es' | 'en' = 'es'
): PlacementResult {
  const isEn = lang === 'en';
  let correctCount = 0;
  let weightedScore = 0;
  let maxWeightedScore = 0;

  for (const q of PLACEMENT_QUESTIONS) {
    maxWeightedScore += q.weight;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      weightedScore += q.weight;
    }
  }

  let recommendedLevel: AcademicLevelId = 'primaria';
  let summary = isEn
    ? 'We recommend starting in Primary to build a strong visual intuition with fractions and guided hands-on experiments.'
    : 'Te recomendamos empezar por Primaria para construir una base visual sólida con intuición, fracciones y experimentos lúdicos.';

  if (weightedScore >= 10) {
    recommendedLevel = 'universidad';
    summary = isEn
      ? 'You master advanced physics, calculus, and thermodynamics! The University / Engineering track unlocks air drag, limiting reagents, differential equations, and fluid mechanics.'
      : '¡Dominas física, cálculo y termodinámica avanzada! El itinerario de Universidad / Ingeniería desbloquea arrastre aéreo, reactivo limitante, ecuaciones diferenciales y mecánica de fluidos.';
  } else if (weightedScore >= 6) {
    recommendedLevel = 'bachillerato';
    summary = isEn
      ? 'You have an excellent foundation for High School / Pre-University: derivatives, 2D kinematics, complete stoichiometry, and electromagnetism.'
      : 'Tienes una base excelente para Bachillerato / Pre-universitario: derivadas, cinemática 2D, estequiometría completa y electromagnetismo.';
  } else if (weightedScore >= 3) {
    recommendedLevel = 'secundaria';
    summary = isEn
      ? 'Your profile fits great in Middle / Secondary School: algebra with graphs, Newton’s Laws, Ohm circuits, and the interactive Periodic Table.'
      : 'Tu perfil encaja genial en Secundaria / ESO: álgebra con gráficas, Leyes de Newton, circuitos de Ohm y la Tabla Periódica interactiva.';
  }

  return {
    recommendedLevel,
    correctCount,
    totalQuestions: PLACEMENT_QUESTIONS.length,
    weightedScore,
    maxWeightedScore,
    summary,
  };
}
