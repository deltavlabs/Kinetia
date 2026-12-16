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
  topicEn: string;
  diagram: QuizDiagramId;
  prompt: string;
  promptEn: string;
  options: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationEn: string;
  formula: string;
  formulaEn: string;
}

export const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Cinemática',
    topicEn: 'Kinematics',
    diagram: 'projectile_apex',
    prompt: 'En el punto más alto de un tiro parabólico (sin aire), ¿qué ocurre con la velocidad del proyectil?',
    promptEn: 'At the highest point of a projectile trajectory (no air drag), what happens to its velocity?',
    options: [
      'Tanto vₓ como vᵧ valen cero',
      'vᵧ vale cero, pero vₓ sigue constante',
      'vₓ vale cero, pero vᵧ es máxima',
      'La aceleración de la gravedad se vuelve cero',
    ],
    optionsEn: [
      'Both vₓ and vᵧ are zero',
      'vᵧ is zero, while vₓ remains constant',
      'vₓ is zero, while vᵧ is at its maximum',
      'Gravitational acceleration becomes zero',
    ],
    correctIndex: 1,
    explanation:
      'En la cima el proyectil deja de subir (vᵧ = 0), pero sigue avanzando horizontalmente con vₓ constante porque la gravedad solo actúa hacia abajo.',
    explanationEn:
      'At the apex the projectile stops rising (vᵧ = 0), but it keeps moving horizontally at constant vₓ because gravity acts only downward.',
    formula: 'vᵧ(t_cima) = 0  |  vₓ(t) = v₀·cos(θ) = constante',
    formulaEn: 'vᵧ(t_apex) = 0  |  vₓ(t) = v₀·cos(θ) = constant',
  },
  {
    id: 'q2',
    topic: 'Electrónica',
    topicEn: 'Electronics',
    diagram: 'ohm_double_r',
    prompt: 'Si duplicas el valor de la resistencia R manteniendo fijo el voltaje de la batería, ¿qué pasa con la corriente I?',
    promptEn: 'If you double the resistance R while keeping the battery voltage constant, what happens to the current I?',
    options: [
      'Se duplica',
      'Se reduce a la mitad',
      'Permanece exactamente igual',
      'Aumenta cuatro veces',
    ],
    optionsEn: [
      'It doubles',
      'It is cut in half',
      'It stays exactly the same',
      'It increases fourfold',
    ],
    correctIndex: 1,
    explanation:
      'Según la Ley de Ohm, la corriente es inversamente proporcional a la resistencia: al doblar la oposición, fluye exactamente la mitad de electrones.',
    explanationEn:
      'By Ohm’s Law, current is inversely proportional to resistance: doubling the opposition cuts the flow of charge exactly in half.',
    formula: 'I = V / R  →  si R′ = 2R, entonces I′ = I / 2',
    formulaEn: 'I = V / R  →  if R′ = 2R, then I′ = I / 2',
  },
  {
    id: 'q3',
    topic: 'Estructuras',
    topicEn: 'Structures',
    diagram: 'truss_triangle',
    prompt: '¿Por qué los puentes y grúas dividen sus estructuras en triángulos en lugar de cuadrados?',
    promptEn: 'Why do bridges and cranes divide their frames into triangles instead of squares?',
    options: [
      'Porque el triángulo es el único polígono rígido indeformable con uniones articuladas',
      'Porque los triángulos siempre pesan menos que cualquier barra recta',
      'Porque eliminan por completo la fuerza de la gravedad',
      'Solo por estética aerodinámica frente al viento',
    ],
    optionsEn: [
      'Because a triangle is the only rigid polygon that cannot deform with pinned joints',
      'Because triangles always weigh less than any straight bar',
      'Because they completely eliminate the force of gravity',
      'Only for aerodynamic styling against the wind',
    ],
    correctIndex: 0,
    explanation:
      'Un cuadrado articulado se colapsa en paralelogramo al empujarlo lateralmente; un triángulo reparte la carga en tracción y compresión sin deformarse.',
    explanationEn:
      'A pin-jointed square collapses into a parallelogram under a lateral push; a triangle distributes the load in tension and compression without deforming.',
    formula: 'Condición de rigidez en celosía 2D: b = 2n − 3 (para n=3 nodos, b=3 barras)',
    formulaEn: '2D truss rigidity condition: b = 2n − 3 (for n=3 joints, b=3 bars)',
  },
  {
    id: 'q4',
    topic: 'Mecánica',
    topicEn: 'Mechanics',
    diagram: 'gears_direction',
    prompt: 'El engranaje A (izquierda) gira en sentido horario. En este tren de 3 engranajes engranados en fila, ¿cómo gira el engranaje C?',
    promptEn: 'Gear A (left) rotates clockwise. In this train of 3 meshed gears in a row, which way does gear C turn?',
    options: [
      'Sentido antihorario',
      'Sentido horario (igual que A)',
      'Se bloquea y no puede girar',
      'Alterna de sentido cada vuelta',
    ],
    optionsEn: [
      'Counterclockwise',
      'Clockwise (same as A)',
      'It locks up and cannot rotate',
      'It alternates direction every turn',
    ],
    correctIndex: 1,
    explanation:
      'Cada contacto invierte el sentido de giro: A (horario) mueve a B (antihorario), y B invierte de nuevo a C devolviéndolo al sentido horario.',
    explanationEn:
      'Each mesh reverses rotation: A (clockwise) drives B (counterclockwise), and B reverses C back to clockwise.',
    formula: 'Sentido(n) = (−1)^(n−1) · Sentido(1)',
    formulaEn: 'Direction(n) = (−1)^(n−1) · Direction(1)',
  },
  {
    id: 'q5',
    topic: 'Ondas',
    topicEn: 'Waves',
    diagram: 'wave_frequency',
    prompt: 'Observando el osciloscopio, la onda B completa el doble de ciclos que la onda A en el mismo tiempo. ¿Qué magnitud es el doble en B?',
    promptEn: 'On the oscilloscope, wave B completes twice as many cycles as wave A in the same time. Which quantity is doubled in B?',
    options: [
      'La amplitud',
      'La longitud de onda',
      'La frecuencia',
      'El período',
    ],
    optionsEn: [
      'Amplitude',
      'Wavelength',
      'Frequency',
      'Period',
    ],
    correctIndex: 2,
    explanation:
      'Más ciclos por segundo significa mayor frecuencia (f), lo que al mismo tiempo acorta el período T = 1/f a la mitad.',
    explanationEn:
      'More cycles per second means a higher frequency (f), which simultaneously cuts the period T = 1/f in half.',
    formula: 'f = ciclos / tiempo  |  T = 1 / f',
    formulaEn: 'f = cycles / time  |  T = 1 / f',
  },
  {
    id: 'q6',
    topic: 'Estática',
    topicEn: 'Statics',
    diagram: 'lever_fulcrum',
    prompt: 'Quieres levantar una roca de 60 kg situada a 1 m del fulcro aplicando fuerza a 3 m en el otro extremo. ¿Cuánta fuerza mínima (en kg-f) necesitas?',
    promptEn: 'You want to lift a 60 kg rock placed 1 m from the fulcrum by applying force 3 m away on the opposite side. What minimum force (in kg-f) do you need?',
    options: [
      '180 kg-f',
      '60 kg-f',
      '30 kg-f',
      '20 kg-f',
    ],
    optionsEn: [
      '180 kg-f',
      '60 kg-f',
      '30 kg-f',
      '20 kg-f',
    ],
    correctIndex: 3,
    explanation:
      'La ventaja mecánica es la relación de brazos (3 m / 1 m = 3). Al triplicar la distancia al apoyo, divides entre tres el esfuerzo necesario.',
    explanationEn:
      'Mechanical advantage is the ratio of lever arms (3 m / 1 m = 3). Tripling the distance to the fulcrum divides the required effort by three.',
    formula: 'F₁·d₁ = F₂·d₂  →  F₂ = (60 × 1) / 3 = 20 kg-f',
    formulaEn: 'F₁·d₁ = F₂·d₂  →  F₂ = (60 × 1) / 3 = 20 kg-f',
  },
  {
    id: 'q7',
    topic: 'Fluidos',
    topicEn: 'Fluids',
    diagram: 'water_pressure',
    prompt: 'Un depósito lleno de agua tiene tres orificios a distintas alturas. ¿Por cuál sale el chorro con mayor velocidad horizontal?',
    promptEn: 'A water tank has three holes at different heights. Through which hole does the water jet exit with the highest horizontal speed?',
    options: [
      'Por el orificio superior',
      'Por el orificio central',
      'Por el orificio inferior',
      'Por los tres exactamente igual',
    ],
    optionsEn: [
      'Through the top hole',
      'Through the middle hole',
      'Through the bottom hole',
      'Through all three at the exact same speed',
    ],
    correctIndex: 2,
    explanation:
      'La presión hidrostática crece con la profundidad h; cuanto más abajo está el orificio, mayor columna de agua empuja el chorro hacia afuera.',
    explanationEn:
      'Hydrostatic pressure grows with depth h; the deeper the hole, the taller the water column pushing the jet outward.',
    formula: 'P = ρ·g·h  |  Teorema de Torricelli: v = √(2·g·h)',
    formulaEn: 'P = ρ·g·h  |  Torricelli’s theorem: v = √(2·g·h)',
  },
  {
    id: 'q8',
    topic: 'Circuitos',
    topicEn: 'Circuits',
    diagram: 'series_vs_parallel',
    prompt: 'Si se funde una de las dos bombillas conectadas en paralelo a una batería, ¿qué sucede con la otra bombilla?',
    promptEn: 'If one of two bulbs connected in parallel to a battery burns out, what happens to the other bulb?',
    options: [
      'Se apaga inmediatamente',
      'Sigue encendida con el mismo brillo',
      'Reduce su brillo a la mitad',
      'Se funde por cortocircuito',
    ],
    optionsEn: [
      'It turns off immediately',
      'It stays lit at the same brightness',
      'Its brightness drops by half',
      'It burns out from a short circuit',
    ],
    correctIndex: 1,
    explanation:
      'En paralelo cada rama tiene su propio camino directo hacia la batería y recibe el voltaje completo de forma independiente.',
    explanationEn:
      'In parallel, each branch has its own direct path to the battery and independently receives the full supply voltage.',
    formula: 'En paralelo: V_rama1 = V_rama2 = V_fuente',
    formulaEn: 'In parallel: V_branch1 = V_branch2 = V_source',
  },
  {
    id: 'q9',
    topic: 'Máquinas simples',
    topicEn: 'Simple machines',
    diagram: 'pulley_advantage',
    prompt: 'Con una polea móvil ideal sostenida por dos tramos de cuerda verticales, ¿qué fuerza necesitas para sostener un peso de 100 N?',
    promptEn: 'With an ideal movable pulley supported by two vertical rope segments, what force do you need to hold a 100 N weight?',
    options: [
      '100 N',
      '75 N',
      '50 N',
      '25 N',
    ],
    optionsEn: [
      '100 N',
      '75 N',
      '50 N',
      '25 N',
    ],
    correctIndex: 2,
    explanation:
      'Los dos tramos de cuerda se reparten la carga a partes iguales: el techo soporta 50 N y tu mano solo necesita tirar con 50 N.',
    explanationEn:
      'The two rope segments split the load equally: the ceiling supports 50 N and your hand only needs to pull with 50 N.',
    formula: 'F = P / n_tramos = 100 N / 2 = 50 N',
    formulaEn: 'F = W / n_segments = 100 N / 2 = 50 N',
  },
  {
    id: 'q10',
    topic: 'Dinámica',
    topicEn: 'Dynamics',
    diagram: 'inclined_plane',
    prompt: 'Al subir una caja pesada por una rampa larga y suave en vez de levantarla verticalmente (sin fricción), ¿qué cambia?',
    promptEn: 'When pushing a heavy box up a long gentle ramp instead of lifting it vertically (without friction), what changes?',
    options: [
      'Haces menos fuerza, pero recorres mayor distancia (el trabajo total es el mismo)',
      'Haces menos trabajo total y menos fuerza',
      'Haces la misma fuerza pero en menos tiempo',
      'Necesitas el doble de energía potencial',
    ],
    optionsEn: [
      'You apply less force over a longer distance (total work stays the same)',
      'You do less total work and apply less force',
      'You apply the same force in less time',
      'You need twice the potential energy',
    ],
    correctIndex: 0,
    explanation:
      'El plano inclinado reduce la fuerza necesaria a cambio de recorrer una rampa más larga: el producto Fuerza × Distancia (energía) se conserva.',
    explanationEn:
      'An inclined plane reduces the required force in exchange for a longer distance: the product Force × Distance (energy) is conserved.',
    formula: 'W = F·d = m·g·h  |  F = m·g·sen(α)',
    formulaEn: 'W = F·d = m·g·h  |  F = m·g·sin(α)',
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
  results: boolean[],
  lang: 'es' | 'en' = 'es'
): string {
  const icons = results.map((ok) => (ok ? '🟩' : '🟥')).join('');
  const hits = results.filter(Boolean).length;
  if (lang === 'en') {
    return `Kinetia · Lightning Quiz (${dateIso})\nScore: ${score} pts (${hits}/${results.length})\n${icons}`;
  }
  return `Kinetia · Quiz Relámpago (${dateIso})\nPuntuación: ${score} pts (${hits}/${results.length})\n${icons}`;
}
