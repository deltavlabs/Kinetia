import type { Difficulty } from '../types';

export interface Vec2 {
  x: number;
  y: number;
}

export interface VectorLevel {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  fixedVectorA: Vec2;
  targetSum: Vec2;
  initialB: Vec2;
  formulaHint: string;
  formulaHintEn: string;
  successExplanation: string;
  successExplanationEn: string;
  hintExplanation: string;
  hintExplanationEn: string;
}

export const VECTOR_LEVELS: VectorLevel[] = [
  {
    id: 'vectors-1',
    number: 1,
    difficulty: 'facil',
    title: 'Suma directa en el primer cuadrante',
    titleEn: 'Direct addition in the first quadrant',
    brief: 'El vector azul A = (3, 1) ya está fijado. Ajusta las componentes del vector B para que la suma A + B alcance la estrella objetivo R = (6, 5).',
    briefEn: 'Blue vector A = (3, 1) is already fixed. Adjust the components of vector B so the sum A + B reaches the target star R = (6, 5).',
    fixedVectorA: { x: 3, y: 1 },
    targetSum: { x: 6, y: 5 },
    initialB: { x: 1, y: 1 },
    formulaHint:
      'R = A + B = (Aₓ + Bₓ, Aᵧ + Bᵧ). Para llegar a (6, 5) desde (3, 1), necesitas B = (6 − 3, 5 − 1) = (3, 4).',
    formulaHintEn:
      'R = A + B = (Aₓ + Bₓ, Aᵧ + Bᵧ). To reach (6, 5) from (3, 1), you need B = (6 − 3, 5 − 1) = (3, 4).',
    successExplanation:
      'Sumaste las componentes X e Y de forma independiente: (3, 1) + (3, 4) = (6, 5), conectando el origen con la resultante exacta.',
    successExplanationEn:
      'You added the X and Y components independently: (3, 1) + (3, 4) = (6, 5), connecting the origin to the exact resultant.',
    hintExplanation:
      'Observa cuánto falta en horizontal (eje X) y cuánto falta en vertical (eje Y) desde la punta de A hasta la estrella.',
    hintExplanationEn:
      'Check how much distance remains horizontally (X-axis) and vertically (Y-axis) from the tip of A to the star.',
  },
  {
    id: 'vectors-2',
    number: 2,
    difficulty: 'medio',
    title: 'Compensación con componentes negativas',
    titleEn: 'Compensation with negative components',
    brief: 'A = (4, 3) empuja hacia arriba y a la derecha. Encuentra el vector B necesario para redirigir la resultante hasta R = (1, 6).',
    briefEn: 'A = (4, 3) pushes up and to the right. Find the vector B needed to redirect the resultant to R = (1, 6).',
    fixedVectorA: { x: 4, y: 3 },
    targetSum: { x: 1, y: 6 },
    initialB: { x: 0, y: 1 },
    formulaHint:
      'B = R − A = (1 − 4, 6 − 3) = (−3, 3). Una componente X negativa retrocede hacia la izquierda.',
    formulaHintEn:
      'B = R − A = (1 − 4, 6 − 3) = (−3, 3). A negative X component moves back to the left.',
    successExplanation:
      'Usaste una componente Bₓ negativa (−3) para contrarrestar el exceso horizontal de A mientras subías 3 unidades en Y.',
    successExplanationEn:
      'You used a negative Bₓ component (−3) to counteract A’s horizontal excess while moving up 3 units along Y.',
    hintExplanation:
      'Si la punta de A está demasiado a la derecha de la estrella, haz que Bₓ sea negativo.',
    hintExplanationEn:
      'If the tip of A is too far to the right of the star, make Bₓ negative.',
  },
  {
    id: 'vectors-3',
    number: 3,
    difficulty: 'reto',
    title: 'Navegación contra corriente (4 cuadrantes)',
    titleEn: 'Navigating against a current (4 quadrants)',
    brief: 'Una corriente marina A = (−4, 3) desvía tu dron submarino. Aplica un vector de empuje B para llevar el desplazamiento neto a R = (2, −2).',
    briefEn: 'An ocean current A = (−4, 3) pushes your underwater drone off course. Apply a thrust vector B to bring the net displacement to R = (2, −2).',
    fixedVectorA: { x: -4, y: 3 },
    targetSum: { x: 2, y: -2 },
    initialB: { x: 2, y: 0 },
    formulaHint:
      'B = R − A = (2 − (−4), −2 − 3) = (6, −5). Magnitud: |B| = √(6² + (−5)²) = √61 ≈ 7.81.',
    formulaHintEn:
      'B = R − A = (2 − (−4), −2 − 3) = (6, −5). Magnitude: |B| = √(6² + (−5)²) = √61 ≈ 7.81.',
    successExplanation:
      'Contrarrestaste por completo la corriente (−4, 3) y sumaste el empuje neto hacia el cuarto cuadrante con B = (6, −5).',
    successExplanationEn:
      'You fully counteracted the current (−4, 3) and added the net thrust into the fourth quadrant with B = (6, −5).',
    hintExplanation:
      'Recuerda restar signo con signo: para pasar de x = −4 hasta x = +2 necesitas avanzar +6 unidades en X.',
    hintExplanationEn:
      'Remember to subtract signs carefully: to go from x = −4 to x = +2 you must advance +6 units along X.',
  },
];

export interface VectorEval {
  sum: Vec2;
  magnitudeB: number;
  angleBDeg: number;
  magnitudeR: number;
  distanceError: number;
  isSolved: boolean;
}

export function evaluateVectorChallenge(level: VectorLevel, vectorB: Vec2): VectorEval {
  const bx = Number.isFinite(vectorB.x) ? vectorB.x : 0;
  const by = Number.isFinite(vectorB.y) ? vectorB.y : 0;
  const sum = {
    x: Number((level.fixedVectorA.x + bx).toFixed(1)),
    y: Number((level.fixedVectorA.y + by).toFixed(1)),
  };

  const distanceError = Math.hypot(sum.x - level.targetSum.x, sum.y - level.targetSum.y);
  const magnitudeB = Number(Math.hypot(bx, by).toFixed(2));
  const magnitudeR = Number(Math.hypot(sum.x, sum.y).toFixed(2));
  const angleBDeg = Number(((Math.atan2(by, bx) * 180) / Math.PI).toFixed(0));

  return {
    sum,
    magnitudeB,
    angleBDeg,
    magnitudeR,
    distanceError: Number(distanceError.toFixed(2)),
    isSolved: distanceError < 0.05,
  };
}
