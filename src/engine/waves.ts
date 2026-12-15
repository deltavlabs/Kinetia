import type { Difficulty } from '../types';

export type WaveMode = 'match' | 'cancel';

export interface WaveParams {
  amplitude: number; // 0.2 to 2.0
  frequency: number; // 0.5 to 3.0 Hz
  phaseDeg: number; // -180 to 180 degrees
}

export interface WaveLevel {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  brief: string;
  mode: WaveMode;
  target: WaveParams;
  initial: WaveParams;
  lockPhase: boolean;
  formulaHint: string;
  successExplanation: string;
  hintExplanation: string;
}

export const WAVES_LEVELS: WaveLevel[] = [
  {
    id: 'waves-1',
    number: 1,
    difficulty: 'facil',
    title: 'Sintonía de amplitud y frecuencia',
    brief: 'Ajusta la amplitud (altura) y la frecuencia (ciclos) hasta que tu onda verde se superponga con la señal objetivo.',
    mode: 'match',
    target: { amplitude: 1.4, frequency: 1.5, phaseDeg: 0 },
    initial: { amplitude: 0.7, frequency: 0.8, phaseDeg: 0 },
    lockPhase: true,
    formulaHint:
      'y(x) = A · sen(2π·f·x + φ)  |  A controla la altura máxima de la cresta y f cuántos ciclos caben en cada tramo.',
    successExplanation:
      'Igualaste tanto la energía vertical (amplitud A) como el ritmo de oscilación (frecuencia f), logrando una sincronía perfecta.',
    hintExplanation:
      'Alinea primero la altura de los picos con la Amplitud y después cuenta cuántas crestas caben en pantalla con la Frecuencia.',
  },
  {
    id: 'waves-2',
    number: 2,
    difficulty: 'medio',
    title: 'Alineación de fase',
    brief: 'Ahora la onda objetivo está desplazada horizontalmente. Ajusta amplitud, frecuencia y fase (φ) para encajarla con precisión.',
    mode: 'match',
    target: { amplitude: 1.2, frequency: 2.0, phaseDeg: 90 },
    initial: { amplitude: 1.0, frequency: 1.2, phaseDeg: -45 },
    lockPhase: false,
    formulaHint:
      'Desplazar la fase φ en +90° (π/2 rad) convierte un seno en un coseno: sen(θ + 90°) = cos(θ).',
    successExplanation:
      'Un desfase de 90° desplazó la onda exactamente un cuarto de ciclo hacia la izquierda, coincidiendo cresta con cresta.',
    hintExplanation:
      'Cuando coincidan altura y número de crestas, desliza el control de Fase (φ) para mover la onda lateralmente hasta encajarla.',
  },
  {
    id: 'waves-3',
    number: 3,
    difficulty: 'reto',
    title: 'Cancelación activa de ruido',
    brief: 'Genera una anti-onda que anule el ruido entrante mediante interferencia destructiva hasta aplanar la onda suma (línea roja) a cero.',
    mode: 'cancel',
    target: { amplitude: 1.5, frequency: 1.5, phaseDeg: 0 },
    initial: { amplitude: 0.9, frequency: 1.0, phaseDeg: 30 },
    lockPhase: false,
    formulaHint:
      'Interferencia destructiva: A·sen(2πfx) + A·sen(2πfx + 180°) = 0. Así funcionan los auriculares con cancelación activa de ruido.',
    successExplanation:
      'Al igualar amplitud y frecuencia pero invertir la fase 180°, cada cresta positiva sumó con un valle negativo idéntico anulando el ruido.',
    hintExplanation:
      'Usa la misma Amplitud y Frecuencia que la onda de ruido, pero gira la Fase hasta 180° (o −180°) para invertir crestas en valles.',
  },
];

export function evaluateWaveAt(params: WaveParams, xNorm: number): number {
  const safeA = Number.isFinite(params.amplitude) ? params.amplitude : 1;
  const safeF = Number.isFinite(params.frequency) ? params.frequency : 1;
  const safePhi = Number.isFinite(params.phaseDeg) ? (params.phaseDeg * Math.PI) / 180 : 0;
  return safeA * Math.sin(2 * Math.PI * safeF * xNorm + safePhi);
}

export interface WaveMatchResult {
  accuracyPct: number;
  rmsError: number;
  isSolved: boolean;
}

export function evaluateWaveMatch(level: WaveLevel, user: WaveParams, sampleCount = 120): WaveMatchResult {
  const n = Math.max(16, sampleCount);
  let sumSqErr = 0;
  let sumSqTarget = 0;

  for (let i = 0; i < n; i++) {
    const x = i / n;
    const yt = evaluateWaveAt(level.target, x);
    const yu = evaluateWaveAt(user, x);
    sumSqTarget += yt * yt;

    if (level.mode === 'match') {
      const diff = yu - yt;
      sumSqErr += diff * diff;
    } else {
      // Destructive interference: we want yt + yu == 0 everywhere
      const sum = yt + yu;
      sumSqErr += sum * sum;
    }
  }

  const rmsError = Math.sqrt(sumSqErr / n);
  const rmsTarget = Math.max(0.01, Math.sqrt(sumSqTarget / n));
  const normalizedErr = rmsError / (rmsTarget * 1.4);
  const accuracyPct = Math.round(Math.max(0, Math.min(100, (1 - normalizedErr) * 100)));
  const isSolved = accuracyPct >= 95 && rmsError <= 0.12;

  return {
    accuracyPct,
    rmsError: Number(rmsError.toFixed(3)),
    isSolved,
  };
}
