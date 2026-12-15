import type { Difficulty } from '../types';

export interface BeamWeight {
  id: string;
  mass: number; // kg
  position: number; // integer slot from -5 to +5 (excluding 0)
  fixed?: boolean;
}

export interface TrayWeight {
  id: string;
  mass: number;
}

export interface BalanceLevel {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  brief: string;
  fixedWeights: BeamWeight[];
  trayWeights: TrayWeight[];
  minPlacedToWin: number;
  formulaHint: string;
  successExplanation: string;
  hintExplanation: string;
}

export const BEAM_SLOTS = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] as const;

export const BALANCE_LEVELS: BalanceLevel[] = [
  {
    id: 'balance-1',
    number: 1,
    difficulty: 'facil',
    title: 'La palanca de Arquímedes',
    brief: 'Hay un bloque fijo de 4 kg a 3 metros a la izquierda. Elige un peso de la bandeja y colócalo en la derecha para equilibrar la viga.',
    fixedWeights: [{ id: 'f1', mass: 4, position: -3, fixed: true }],
    trayWeights: [
      { id: 't1', mass: 2 },
      { id: 't2', mass: 3 },
      { id: 't3', mass: 4 },
      { id: 't4', mass: 6 },
    ],
    minPlacedToWin: 1,
    formulaHint:
      'Equilibrio estático: ΣM = 0  →  m₁·d₁ = m₂·d₂. A la izquierda tienes 4 kg × 3 m = 12 kg·m. Puedes lograr 12 kg·m con 3 kg a 4 m, 4 kg a 3 m, o 6 kg a 2 m.',
    successExplanation:
      'El momento de torsión a la derecha (masa × distancia) igualó exactamente los 12 kg·m de la izquierda, anulando el giro neto.',
    hintExplanation:
      'Un peso más ligero colocado más lejos del fulcro ejerce el mismo momento que uno más pesado cerca del centro.',
  },
  {
    id: 'balance-2',
    number: 2,
    difficulty: 'medio',
    title: 'Brazo asimétrico con carga doble',
    brief: 'Equilibra una viga con cargas fijas en ambos lados (6 kg en −4 m y 2 kg en +2 m) colocando pesos de tu bandeja.',
    fixedWeights: [
      { id: 'f2a', mass: 6, position: -4, fixed: true },
      { id: 'f2b', mass: 2, position: 2, fixed: true },
    ],
    trayWeights: [
      { id: 't2a', mass: 2 },
      { id: 't2b', mass: 3 },
      { id: 't2c', mass: 4 },
      { id: 't2d', mass: 5 },
    ],
    minPlacedToWin: 1,
    formulaHint:
      'Izquierda: 6 × 4 = 24 kg·m. Derecha inicial: 2 × 2 = 4 kg·m. Faltan 20 kg·m a la derecha (por ejemplo, 4 kg en +5 m o 5 kg en +4 m).',
    successExplanation:
      'Sumaste 20 kg·m adicionales en el brazo derecho para alcanzar 24 kg·m frente a 24 kg·m: la suma de momentos es exactamente cero.',
    hintExplanation:
      'Calcula cuánto momento falta a la derecha restando M_izq − M_der y repártelo entre uno o dos pesos en las marcas disponibles.',
  },
  {
    id: 'balance-3',
    number: 3,
    difficulty: 'reto',
    title: 'Puente de cargas múltiples',
    brief: 'Distribuye al menos dos pesos de la bandeja para equilibrar tres cargas estructurales asimétricas (−5 m, −2 m y +3 m).',
    fixedWeights: [
      { id: 'f3a', mass: 5, position: -5, fixed: true },
      { id: 'f3b', mass: 3, position: -2, fixed: true },
      { id: 'f3c', mass: 4, position: 3, fixed: true },
    ],
    trayWeights: [
      { id: 't3a', mass: 2 },
      { id: 't3b', mass: 3 },
      { id: 't3c', mass: 4 },
      { id: 't3d', mass: 5 },
    ],
    minPlacedToWin: 2,
    formulaHint:
      'Izquierda: (5×5) + (3×2) = 31 kg·m. Derecha inicial: 4×3 = 12 kg·m. Necesitas +19 kg·m netos usando al menos 2 pesos (ej. 5 kg en +3 m no cabe si ocupado, o 3 kg en +5 m + 2 kg en +2 m = 19 kg·m).',
    successExplanation:
      'Aplicaste el principio de superposición de momentos: varias cargas combinadas en distintos brazos produjeron exactamente los 31 kg·m requeridos.',
    hintExplanation:
      'Izquierda suma 31 kg·m y la derecha empieza con 12 kg·m: necesitas aportar 19 kg·m extra en la derecha (prueba 3 kg en +5 m y 2 kg en +2 m).',
  },
];

export interface BalanceEvaluation {
  leftTorqueKgM: number;
  rightTorqueKgM: number;
  netTorqueKgM: number; // right - left
  leftTorqueNm: number;
  rightTorqueNm: number;
  targetAngleDeg: number; // negative tilts left, positive tilts right
  isBalanced: boolean;
}

const GRAVITY = 9.81;

export function evaluateBeam(weights: BeamWeight[], minPlacedCount = 1): BalanceEvaluation {
  let leftTorqueKgM = 0;
  let rightTorqueKgM = 0;
  let userPlacedCount = 0;

  for (const w of weights) {
    if (!Number.isFinite(w.mass) || !Number.isFinite(w.position)) continue;
    if (!w.fixed) userPlacedCount++;
    if (w.position < 0) {
      leftTorqueKgM += w.mass * Math.abs(w.position);
    } else if (w.position > 0) {
      rightTorqueKgM += w.mass * w.position;
    }
  }

  const netTorqueKgM = rightTorqueKgM - leftTorqueKgM;
  const maxTiltDeg = 18;
  // Smooth saturating angle curve so small imbalances tilt noticeably without spinning
  const targetAngleDeg =
    netTorqueKgM === 0
      ? 0
      : Math.max(-maxTiltDeg, Math.min(maxTiltDeg, (netTorqueKgM / (Math.abs(netTorqueKgM) + 8)) * maxTiltDeg));

  const isBalanced = Math.abs(netTorqueKgM) < 0.001 && userPlacedCount >= minPlacedCount;

  return {
    leftTorqueKgM: Number(leftTorqueKgM.toFixed(1)),
    rightTorqueKgM: Number(rightTorqueKgM.toFixed(1)),
    netTorqueKgM: Number(netTorqueKgM.toFixed(1)),
    leftTorqueNm: Number((leftTorqueKgM * GRAVITY).toFixed(1)),
    rightTorqueNm: Number((rightTorqueKgM * GRAVITY).toFixed(1)),
    targetAngleDeg: Number(targetAngleDeg.toFixed(2)),
    isBalanced,
  };
}
