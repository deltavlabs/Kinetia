export type QuizDiagramId =
  | 'projectile_apex'
  | 'series_vs_parallel'
  | 'lever_fulcrum'
  | 'gears_direction'
  | 'wave_frequency'
  | 'truss_triangle'
  | 'water_pressure'
  | 'pulley_advantage'
  | 'ohm_double_r'
  | 'inclined_plane';

export interface QuizQuestion {
  id: string;
  topic: string;
  diagram: QuizDiagramId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  formula: string;
}

export const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Cinemática',
    diagram: 'projectile_apex',
    prompt: 'En el punto más alto de un tiro parabólico (sin aire), ¿qué ocurre con la velocidad del proyectil?',
    options: [
      'Tanto vₓ como vᵧ valen cero',
      'vᵧ vale cero, pero vₓ sigue constante',
      'vₓ vale cero, pero vᵧ es máxima',
      'La aceleración de la gravedad se vuelve cero',
    ],
    correctIndex: 1,
    explanation:
      'En la cima el proyectil deja de subir (vᵧ = 0), pero sigue avanzando horizontalmente con vₓ constante porque la gravedad solo actúa hacia abajo.',
    formula: 'vᵧ(t_cima) = 0  |  vₓ(t) = v₀·cos(θ) = constante',
  },
  {
    id: 'q2',
    topic: 'Electrónica',
    diagram: 'ohm_double_r',
    prompt: 'Si duplicas el valor de la resistencia R manteniendo fijo el voltaje de la batería, ¿qué pasa con la corriente I?',
    options: [
      'Se duplica',
      'Se reduce a la mitad',
      'Permanece exactamente igual',
      'Aumenta cuatro veces',
    ],
    correctIndex: 1,
    explanation:
      'Según la Ley de Ohm, la corriente es inversamente proporcional a la resistencia: al doblar la oposición, fluye exactamente la mitad de electrones.',
    formula: 'I = V / R  →  si R′ = 2R, entonces I′ = I / 2',
  },
  {
    id: 'q3',
    topic: 'Estructuras',
    diagram: 'truss_triangle',
    prompt: '¿Por qué los puentes y grúas dividen sus estructuras en triángulos en lugar de cuadrados?',
    options: [
      'Porque el triángulo es el único polígono rígido indeformable con uniones articuladas',
      'Porque los triángulos siempre pesan menos que cualquier barra recta',
      'Porque eliminan por completo la fuerza de la gravedad',
      'Solo por estética aerodinámica frente al viento',
    ],
    correctIndex: 0,
    explanation:
      'Un cuadrado articulado se colapsa en paralelogramo al empujarlo lateralmente; un triángulo reparte la carga en tracción y compresión sin deformarse.',
    formula: 'Condición de rigidez en celosía 2D: b = 2n − 3 (para n=3 nodos, b=3 barras)',
  },
  {
    id: 'q4',
    topic: 'Mecánica',
    diagram: 'gears_direction',
    prompt: 'El engranaje A (izquierda) gira en sentido horario. En este tren de 3 engranajes engranados en fila, ¿cómo gira el engranaje C?',
    options: [
      'Sentido antihorario',
      'Sentido horario (igual que A)',
      'Se bloquea y no puede girar',
      'Alterna de sentido cada vuelta',
    ],
    correctIndex: 1,
    explanation:
      'Cada contacto invierte el sentido de giro: A (horario) mueve a B (antihorario), y B invierte de nuevo a C devolviéndolo al sentido horario.',
    formula: 'Sentido(n) = (−1)^(n−1) · Sentido(1)',
  },
  {
    id: 'q5',
    topic: 'Ondas',
    diagram: 'wave_frequency',
    prompt: 'Observando el osciloscopio, la onda B completa el doble de ciclos que la onda A en el mismo tiempo. ¿Qué magnitud es el doble en B?',
    options: [
      'La amplitud',
      'La longitud de onda',
      'La frecuencia',
      'El período',
    ],
    correctIndex: 2,
    explanation:
      'Más ciclos por segundo significa mayor frecuencia (f), lo que al mismo tiempo acorta el período T = 1/f a la mitad.',
    formula: 'f = ciclos / tiempo  |  T = 1 / f',
  },
  {
    id: 'q6',
    topic: 'Estática',
    diagram: 'lever_fulcrum',
    prompt: 'Quieres levantar una roca de 60 kg situada a 1 m del fulcro aplicando fuerza a 3 m en el otro extremo. ¿Cuánta fuerza mínima (en kg-f) necesitas?',
    options: [
      '180 kg-f',
      '60 kg-f',
      '30 kg-f',
      '20 kg-f',
    ],
    correctIndex: 3,
    explanation:
      'La ventaja mecánica es la relación de brazos (3 m / 1 m = 3). Al triplicar la distancia al apoyo, divides entre tres el esfuerzo necesario.',
    formula: 'F₁·d₁ = F₂·d₂  →  F₂ = (60 × 1) / 3 = 20 kg-f',
  },
  {
    id: 'q7',
    topic: 'Fluidos',
    diagram: 'water_pressure',
    prompt: 'Un depósito lleno de agua tiene tres orificios a distintas alturas. ¿Por cuál sale el chorro con mayor velocidad horizontal?',
    options: [
      'Por el orificio superior',
      'Por el orificio central',
      'Por el orificio inferior',
      'Por los tres exactamente igual',
    ],
    correctIndex: 2,
    explanation:
      'La presión hidrostática crece con la profundidad h; cuanto más abajo está el orificio, mayor columna de agua empuja el chorro hacia afuera.',
    formula: 'P = ρ·g·h  |  Teorema de Torricelli: v = √(2·g·h)',
  },
  {
    id: 'q8',
    topic: 'Circuitos',
    diagram: 'series_vs_parallel',
    prompt: 'Si se funde una de las dos bombillas conectadas en paralelo a una batería, ¿qué sucede con la otra bombilla?',
    options: [
      'Se apaga inmediatamente',
      'Sigue encendida con el mismo brillo',
      'Reduce su brillo a la mitad',
      'Se funde por cortocircuito',
    ],
    correctIndex: 1,
    explanation:
      'En paralelo cada rama tiene su propio camino directo hacia la batería y recibe el voltaje completo de forma independiente.',
    formula: 'En paralelo: V_rama1 = V_rama2 = V_fuente',
  },
  {
    id: 'q9',
    topic: 'Máquinas simples',
    diagram: 'pulley_advantage',
    prompt: 'Con una polea móvil ideal sostenida por dos tramos de cuerda verticales, ¿qué fuerza necesitas para sostener un peso de 100 N?',
    options: [
      '100 N',
      '75 N',
      '50 N',
      '25 N',
    ],
    correctIndex: 2,
    explanation:
      'Los dos tramos de cuerda se reparten la carga a partes iguales: el techo soporta 50 N y tu mano solo necesita tirar con 50 N.',
    formula: 'F = P / n_tramos = 100 N / 2 = 50 N',
  },
  {
    id: 'q10',
    topic: 'Dinámica',
    diagram: 'inclined_plane',
    prompt: 'Al subir una caja pesada por una rampa larga y suave en vez de levantarla verticalmente (sin fricción), ¿qué cambia?',
    options: [
      'Haces menos fuerza, pero recorres mayor distancia (el trabajo total es el mismo)',
      'Haces menos trabajo total y menos fuerza',
      'Haces la misma fuerza pero en menos tiempo',
      'Necesitas el doble de energía potencial',
    ],
    correctIndex: 0,
    explanation:
      'El plano inclinado reduce la fuerza necesaria a cambio de recorrer una rampa más larga: el producto Fuerza × Distancia (energía) se conserva.',
    formula: 'W = F·d = m·g·h  |  F = m·g·sen(α)',
  },
];

export const QUIZ_LENGTH = 6;
export const QUESTION_SECONDS = 18;

/** Deterministic seeded picker for daily challenge based on YYYY-MM-DD */
export function selectDailyQuestions(dateIso: string, count = QUIZ_LENGTH): QuizQuestion[] {
  let seed = 0;
  for (let i = 0; i < dateIso.length; i++) {
    seed = (seed * 31 + dateIso.charCodeAt(i)) >>> 0;
  }

  const copy = [...QUIZ_BANK];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }

  return copy.slice(0, Math.min(count, copy.length));
}

export function calculateQuestionPoints(isCorrect: boolean, secondsRemaining: number): number {
  if (!isCorrect) return 0;
  const clamped = Math.max(0, Math.min(QUESTION_SECONDS, Math.floor(secondsRemaining)));
  return 70 + clamped * 2; // Up to 106 pts per question
}

export function buildShareableSummary(
  dateIso: string,
  score: number,
  results: boolean[]
): string {
  const icons = results.map((ok) => (ok ? '🟩' : '🟥')).join('');
  const hits = results.filter(Boolean).length;
  return `Kinetia · Quiz Relámpago (${dateIso})\nPuntuación: ${score} pts (${hits}/${results.length})\n${icons}`;
}
