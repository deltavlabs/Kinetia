import type { AcademicLevelId } from '../types';

export interface PlacementQuestion {
  id: string;
  stageTag: AcademicLevelId;
  subject: string;
  weight: number;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pt-1',
    stageTag: 'primaria',
    subject: 'Matemáticas',
    weight: 1,
    prompt: 'Si cortas una pizza en 8 porciones iguales y comes 2, ¿qué fracción de la pizza has comido?',
    options: ['1/4 (un cuarto)', '1/2 (la mitad)', '2/6 (dos sextos)'],
    correctIndex: 0,
  },
  {
    id: 'pt-2',
    stageTag: 'secundaria',
    subject: 'Física',
    weight: 2,
    prompt: 'Un circuito tiene una pila de 12 V y una resistencia de 4 Ω. Según la Ley de Ohm (V = I · R), ¿cuál es la corriente?',
    options: ['3 A', '48 A', '0.33 A'],
    correctIndex: 0,
  },
  {
    id: 'pt-3',
    stageTag: 'secundaria',
    subject: 'Química',
    weight: 2,
    prompt: 'Al balancear H₂ + O₂ → H₂O con coeficientes enteros mínimos, ¿cuántas moléculas de H₂ y H₂O hay?',
    options: ['2 H₂ y 2 H₂O', '1 H₂ y 2 H₂O', '2 H₂ y 1 H₂O'],
    correctIndex: 0,
  },
  {
    id: 'pt-4',
    stageTag: 'bachillerato',
    subject: 'Cálculo',
    weight: 3,
    prompt: '¿Cuál es la derivada f′(x) de la función f(x) = 3x² − 4x + 7?',
    options: ['6x − 4', '3x − 4', '6x² − 4'],
    correctIndex: 0,
  },
  {
    id: 'pt-5',
    stageTag: 'universidad',
    subject: 'Termodinámica y Álgebra',
    weight: 4,
    prompt: 'En un gas ideal (PV = nRT) comprimido isotérmicamente a la mitad de su volumen (V/2), ¿qué ocurre con su presión P y su energía interna U?',
    options: [
      'P se duplica y U permanece constante',
      'P se duplica y U también se duplica',
      'P se reduce a la mitad y U disminuye',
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

export function evaluatePlacementTest(answers: Record<string, number>): PlacementResult {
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
  let summary =
    'Te recomendamos empezar por Primaria para construir una base visual sólida con intuición, fracciones y experimentos lúdicos.';

  if (weightedScore >= 10) {
    recommendedLevel = 'universidad';
    summary =
      '¡Dominas física, cálculo y termodinámica avanzada! El itinerario de Universidad / Ingeniería desbloquea arrastre aéreo, reactivo limitante, ecuaciones diferenciales y mecánica de fluidos.';
  } else if (weightedScore >= 6) {
    recommendedLevel = 'bachillerato';
    summary =
      'Tienes una base excelente para Bachillerato / Pre-universitario: derivadas, cinemática 2D, estequiometría completa y electromagnetismo.';
  } else if (weightedScore >= 3) {
    recommendedLevel = 'secundaria';
    summary =
      'Tu perfil encaja genial en Secundaria / ESO: álgebra con gráficas, Leyes de Newton, circuitos de Ohm y la Tabla Periódica interactiva.';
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
