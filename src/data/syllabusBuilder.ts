import type { AcademicLevelId, ModuleId, SubjectId } from '../types';
import {
  resolveLocalizedText,
  type LanguageCode,
  type LocalizedText,
} from '../locales/translations';
import type {
  CourseBranch,
  InteractiveLesson,
  LessonCheckQuestion,
  LessonWidgetId,
} from './curriculumTypes';

export interface SubtopicQuestionSeed {
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LocalizedWorkedExample {
  problem: LocalizedText;
  steps: LocalizedText[];
  answer: LocalizedText;
}

export interface SubtopicSeed {
  id: string;
  title: LocalizedText;
  durationMin?: number;
  summary: LocalizedText;
  steps: [LocalizedText, LocalizedText, LocalizedText];
  example: LocalizedWorkedExample;
  formula: LocalizedText;
  widgetId: LessonWidgetId;
  widgetPrompt?: LocalizedText;
  sourceTag?: string;
  q1: SubtopicQuestionSeed;
  q2: SubtopicQuestionSeed;
  q3?: SubtopicQuestionSeed;
  q4?: SubtopicQuestionSeed;
}

export interface TopicSeed {
  id: string;
  blockLabel?: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  minigameId: ModuleId;
  minigameTitle?: LocalizedText;
  minigameDescription?: LocalizedText;
  subtopics: SubtopicSeed[];
}

const DEFAULT_MINIGAME_META: Record<
  ModuleId,
  { title: { es: string; en: string }; desc: { es: string; en: string } }
> = {
  ballistics: {
    title: { es: 'Laboratorio Balístico', en: 'Ballistics Lab' },
    desc: {
      es: 'Lanza proyectiles ajustando ángulo, velocidad, gravedad y arrastre aéreo.',
      en: 'Launch projectiles by tuning angle, velocity, gravity, and aerodynamic drag.',
    },
  },
  circuits: {
    title: { es: 'Taller de Corriente', en: 'Circuits Workshop' },
    desc: {
      es: 'Resuelve circuitos con Ley de Ohm, divisores y protección de LEDs.',
      en: "Solve circuits with Ohm's Law, voltage dividers, and LED current protection.",
    },
  },
  waves: {
    title: { es: 'Domando Ondas y Vectores', en: 'Waves & Phasors Lab' },
    desc: {
      es: 'Sintoniza amplitud, frecuencia, fase e interferencia constructiva/destructiva.',
      en: 'Tune amplitude, frequency, phase, and constructive/destructive interference.',
    },
  },
  balance: {
    title: { es: 'Equilibrio de Vigas', en: 'Beam Equilibrium' },
    desc: {
      es: 'Equilibra momentos y fuerzas sobre una estructura articulada.',
      en: 'Balance torques and forces across a pivoted structural beam.',
    },
  },
  vectors: {
    title: { es: 'Desafío de Vectores', en: 'Vectors Challenge' },
    desc: {
      es: 'Combina vectores en el plano cartesiano hasta alcanzar la resultante exacta.',
      en: 'Combine vectors on the Cartesian plane to hit the exact resultant.',
    },
  },
  chemistry: {
    title: { es: 'Laboratorio de Química', en: 'Chemistry Lab' },
    desc: {
      es: 'Construye moléculas, ajusta ecuaciones estequiométricas y calcula el reactivo limitante.',
      en: 'Build molecules, balance stoichiometric equations, and find limiting reagents.',
    },
  },
  thermo: {
    title: { es: 'Simulador de Termodinámica', en: 'Thermodynamics Simulator' },
    desc: {
      es: 'Manipula P, V, T y moles en una cámara cinética de gas ideal a 60 FPS.',
      en: 'Control P, V, T, and moles inside a 60 FPS kinetic ideal-gas chamber.',
    },
  },
  quiz: {
    title: { es: 'Quiz Relámpago STEM', en: 'STEM Lightning Quiz' },
    desc: {
      es: 'Pon a prueba tus reflejos conceptuales en preguntas rápidas.',
      en: 'Test your conceptual reflexes with rapid-fire STEM questions.',
    },
  },
  blitz: {
    title: { es: 'Contrarreloj STEM', en: 'STEM Time Blitz' },
    desc: {
      es: 'Resuelve cálculos rápidos antes de que se agote el cronómetro.',
      en: 'Solve quick STEM calculations before the countdown runs out.',
    },
  },
  trivia: {
    title: { es: 'Kinetia Trivia', en: 'Kinetia Trivia' },
    desc: {
      es: 'Reta a rivales online o al bot en una ruleta de 8 disciplinas STEM.',
      en: 'Challenge online opponents or the bot on an 8-discipline STEM wheel.',
    },
  },
  daily: {
    title: { es: 'Kinetia Daily', en: 'Kinetia Daily' },
    desc: {
      es: 'Resuelve las 5 preguntas diarias sincronizadas para todo el mundo.',
      en: 'Solve today’s 5 synchronized STEM questions shared worldwide.',
    },
  },
  duel: {
    title: { es: 'Duelo 1v1 por Enlace', en: '1v1 Link Duel' },
    desc: {
      es: 'Crea un reto cronometrado de 5 preguntas y compite con amigos mediante enlace.',
      en: 'Create a timed 5-question challenge and compete with friends via link.',
    },
  },
};

const DEFAULT_WIDGET_PROMPT: Record<LessonWidgetId, { es: string; en: string }> = {
  ballistic_decomp: {
    es: 'Ajusta el ángulo y observa la descomposición vectorial y el alcance.',
    en: 'Adjust the launch angle and observe velocity components and horizontal range.',
  },
  gravity_compare: {
    es: 'Compara el efecto de la gravedad en Tierra, Marte y Luna.',
    en: 'Compare gravitational acceleration across Earth, Mars, and the Moon.',
  },
  wave_phasor: {
    es: 'Modifica frecuencia y fase para ver cómo evoluciona la onda.',
    en: 'Vary frequency and phase to inspect how the waveform evolves.',
  },
  interference_demo: {
    es: 'Desplaza la fase relativa entre ondas y observa su superposición.',
    en: 'Shift the relative phase between waves to observe superposition.',
  },
  ohm_slider: {
    es: 'Regula voltaje y resistencia para comprobar la corriente instantánea.',
    en: 'Adjust voltage and resistance to inspect the resulting current.',
  },
  torque_lever: {
    es: 'Mueve las masas y distancias para verificar el equilibrio de momentos.',
    en: 'Move masses and lever arms to verify rotational torque equilibrium.',
  },
  vector_sum: {
    es: 'Manipula las componentes para visualizar la resultante vectorial.',
    en: 'Adjust components to visualize the resultant vector.',
  },
  slope_tangent: {
    es: 'Desliza el punto x₀ para inspeccionar la pendiente de la recta tangente.',
    en: 'Slide point x₀ to inspect the slope of the tangent line.',
  },
  fraction_visual: {
    es: 'Cambia numerador y denominador para visualizar la proporción exacta.',
    en: 'Change numerator and denominator to visualize the exact ratio.',
  },
  atom_builder: {
    es: 'Añade protones y electrones para observar número atómico y carga.',
    en: 'Add protons and electrons to observe atomic number and net charge.',
  },
  gas_piston: {
    es: 'Comprime o calienta el pistón y observa cómo responde la presión.',
    en: 'Compress or heat the piston and observe how gas pressure responds.',
  },
  ph_scale: {
    es: 'Explora la escala de pH y la concentración [H⁺] de disoluciones reales.',
    en: 'Explore the pH scale and [H⁺] concentration of everyday solutions.',
  },
  matrix_scale: {
    es: 'Modifica los parámetros de la matriz 2×2 y comprueba su determinante.',
    en: 'Modify the 2×2 matrix entries and inspect its determinant.',
  },
};

const FOURTH_OPTION_FALLBACKS: Record<SubjectId, { es: string[]; en: string[] }> = {
  matematicas: {
    es: ['Depende exclusivamente del signo del término independiente', 'No tiene solución en el conjunto de los números reales', 'Es siempre igual a la unidad para cualquier parámetro', 'Requiere invertir el orden de las operaciones'],
    en: ['Depends solely on the sign of the constant term', 'Has no solution in the set of real numbers', 'Is always equal to unity for any parameter', 'Requires reversing the order of operations'],
  },
  fisica: {
    es: ['Permanece constante independientemente del sistema de referencia', 'Depende únicamente de la temperatura ambiente', 'Se anula siempre que el objeto está en reposo instantáneo', 'Aumenta de forma exponencial con el tiempo'],
    en: ['Remains constant regardless of the reference frame', 'Depends solely on ambient temperature', 'Vanishes whenever the object is instantaneously at rest', 'Grows exponentially with time'],
  },
  quimica: {
    es: ['No interviene en el balance de masa ni de carga', 'Ocurre únicamente a presión nula en el vacío', 'Depende solo del color del recipiente de reacción', 'Invierte espontáneamente el sentido del equilibrio'],
    en: ['Does not enter the mass or charge balance', 'Occurs only at zero pressure in a vacuum', 'Depends solely on the color of the reaction vessel', 'Spontaneously reverses the direction of equilibrium'],
  },
  ingenieria: {
    es: ['No afecta al rendimiento ni al margen de seguridad', 'Se compensa automáticamente sin modificar el diseño', 'Requiere duplicar la masa estructural en todos los casos', 'Solo es válido en régimen estrictamente estático'],
    en: ['Does not affect efficiency or safety factor', 'Self-compensates without changing the design', 'Requires doubling structural mass in all cases', 'Holds only in strictly static loading'],
  },
  computer_science: {
    es: ['Siempre se ejecuta en tiempo constante O(1)', 'Elimina la necesidad de memoria principal', 'Depende del color de la interfaz gráfica', 'Produce un bucle infinito en cualquier entrada'],
    en: ['Always executes in O(1) constant time', 'Eliminates the need for main memory', 'Depends on the color of the user interface', 'Triggers an infinite loop for every input'],
  },
  electronics: {
    es: ['Anula completamente la resistencia equivalente del circuito', 'Funciona únicamente con corriente alterna de alta tensión', 'Invierte la polaridad de la fuente de alimentación', 'Reduce a cero la caída de tensión en todos los nodos'],
    en: ['Completely cancels the equivalent resistance of the circuit', 'Operates only with high-voltage alternating current', 'Reverses the polarity of the power supply', 'Reduces the voltage drop at every node to zero'],
  },
  aerospace: {
    es: ['Permite escapar de la gravedad sin consumir propelente', 'Solo se aplica en la superficie a nivel del mar', 'Anula por completo la fuerza centrípeta orbital', 'Duplica la masa en seco del lanzador durante el vuelo'],
    en: ['Enables escaping gravity without consuming propellant', 'Applies only at sea-level surface conditions', 'Completely cancels orbital centripetal force', 'Doubles the dry mass of the launch vehicle in flight'],
  },
  data_science: {
    es: ['Garantiza causalidad directa sin necesidad de experimento', 'Elimina cualquier varianza muestral con un único dato', 'Fuerza una distribución uniforme independientemente de los datos', 'Anula el sesgo de selección automáticamente'],
    en: ['Guarantees direct causation without any experiment', 'Eliminates all sampling variance with a single observation', 'Forces a uniform distribution regardless of the data', 'Automatically eliminates selection bias'],
  },
};

const DISTRACTOR_FORMULAS: Record<SubjectId, [string, string, string]> = {
  matematicas: ['y = m·x + b + 1', 'A = 2π·r³', 'Δ = a + b + c'],
  fisica: ['F = m / a²', 'E = m · v', 'P = F · A'],
  quimica: ['P · T = n · R · V', 'pH = log₁₀[H⁺]', 'n = M / m'],
  ingenieria: ['σ = A / F', 'η = E_in / E_out', 'M = F / d'],
  computer_science: ['T(n) = O(n!)', 'B = 2 · log(0)', 'P = NP'],
  electronics: ['V = R / I', 'τ = R / C', 'P = I / V'],
  aerospace: ['Δv = m₀ · m_f / g', 'v_esc = g · r', 'T² = a'],
  data_science: ['σ² = μ / n', 'P(A∩B) = P(A) + P(B)', 'R² = −1'],
};

/** Ensures every question always has exactly 4 distinct options while preserving original correctIndex. */
export function ensureFourOptions(
  q: { prompt: string; options: string[]; correctIndex: number; explanation: string },
  subjectId: SubjectId,
  seedOffset = 0,
  lang: LanguageCode = 'es'
): { prompt: string; options: string[]; correctIndex: number; explanation: string } {
  if (q.options.length >= 4) {
    return {
      ...q,
      options: q.options.slice(0, 4),
      correctIndex: Math.min(3, Math.max(0, q.correctIndex)),
    };
  }
  const pool = FOURTH_OPTION_FALLBACKS[subjectId][lang];
  const existingNorm = new Set(q.options.map((o) => o.trim().toLowerCase()));
  let extra = pool[seedOffset % pool.length];
  for (let i = 0; i < pool.length; i++) {
    const candidate = pool[(seedOffset + i) % pool.length];
    if (!existingNorm.has(candidate.toLowerCase())) {
      extra = candidate;
      break;
    }
  }
  const opts = [...q.options];
  while (opts.length < 4) {
    opts.push(extra);
  }
  return {
    ...q,
    options: opts.slice(0, 4),
    correctIndex: Math.min(3, Math.max(0, q.correctIndex)),
  };
}

/** Deterministic 0..3 index from a string so correct answer position varies cleanly. */
function hashIdx(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 4;
}

function wrapInlineMath(expr: string): string {
  const cleaned = expr.replace(/\s*\n\s*/g, ' ').replace(/\$/g, '').trim();
  return cleaned ? `$${cleaned}$` : cleaned;
}

function buildAutoQ3(
  title: string,
  summary: string,
  formula: string,
  id: string,
  subjectId: SubjectId,
  lang: LanguageCode
) {
  const distractors = DISTRACTOR_FORMULAS[subjectId]
    .filter((f) => f.trim().toLowerCase() !== formula.trim().toLowerCase())
    .map(wrapInlineMath);
  const padDistractors = [
    ...distractors,
    wrapInlineMath('k = 0 · x'),
    wrapInlineMath('R = 1 / 0'),
    lang === 'en' ? '$f(x) = 0$ (null constant)' : '$f(x) = 0$ (constante nula)',
  ].slice(0, 3);
  const wrappedFormula = wrapInlineMath(formula);
  const targetIdx = hashIdx(`${id}:q3`);
  const options = [...padDistractors];
  options.splice(targetIdx, 0, wrappedFormula);
  return {
    prompt:
      lang === 'en'
        ? `Which key expression or relation represents "${title}"?`
        : `¿Qué expresión o relación clave representa el concepto de «${title}»?`,
    options: options.slice(0, 4),
    correctIndex: targetIdx,
    explanation:
      lang === 'en'
        ? `The core relation for "${title}" is: ${wrappedFormula}. ${summary}`
        : `La relación fundamental de «${title}» es: ${wrappedFormula}. ${summary}`,
  };
}

function buildAutoQ4(
  title: string,
  problem: string,
  steps: string[],
  answer: string,
  id: string,
  subjectId: SubjectId,
  lang: LanguageCode
) {
  const extraDefaults =
    lang === 'en'
      ? ['Cannot be determined from the given data', '0 units (null result)']
      : ['No puede determinarse con los datos del problema', '0 unidades (resultado nulo)'];
  const pool = [...FOURTH_OPTION_FALLBACKS[subjectId][lang], ...extraDefaults].filter(
    (d) => d.trim().toLowerCase() !== answer.trim().toLowerCase()
  );
  const targetIdx = hashIdx(`${id}:q4`);
  const options = pool.slice(0, 3);
  options.splice(targetIdx, 0, answer);
  return {
    prompt:
      lang === 'en'
        ? `Worked application (${title}): ${problem}`
        : `Aplicación resuelta (${title}): ${problem}`,
    options: options.slice(0, 4),
    correctIndex: targetIdx,
    explanation: `${steps.join(' → ')} ⇒ ${answer}`,
  };
}

function resolveQuestionSeed(
  q: SubtopicQuestionSeed,
  lang: LanguageCode
): { prompt: string; options: string[]; correctIndex: number; explanation: string } {
  return {
    prompt: resolveLocalizedText(q.prompt, lang),
    options: q.options.map((opt) => resolveLocalizedText(opt, lang)),
    correctIndex: q.correctIndex,
    explanation: resolveLocalizedText(q.explanation, lang),
  };
}

export function buildBranch(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  seed: TopicSeed,
  lang: LanguageCode = 'es'
): CourseBranch {
  const gameMeta = DEFAULT_MINIGAME_META[seed.minigameId];
  const lessons: InteractiveLesson[] = seed.subtopics.map((s, idx) => {
    const title = resolveLocalizedText(s.title, lang);
    const summary = resolveLocalizedText(s.summary, lang);
    const formula = resolveLocalizedText(s.formula, lang);
    const steps = s.steps.map((st) => resolveLocalizedText(st, lang));
    const problem = resolveLocalizedText(s.example.problem, lang);
    const exSteps = s.example.steps.map((st) => resolveLocalizedText(st, lang));
    const answer = resolveLocalizedText(s.example.answer, lang);

    const q1 = ensureFourOptions(resolveQuestionSeed(s.q1, lang), subjectId, idx, lang);
    const q2 = ensureFourOptions(resolveQuestionSeed(s.q2, lang), subjectId, idx + 1, lang);
    const q3 = ensureFourOptions(
      s.q3
        ? resolveQuestionSeed(s.q3, lang)
        : buildAutoQ3(title, summary, formula, s.id, subjectId, lang),
      subjectId,
      idx + 2,
      lang
    );
    const q4 = ensureFourOptions(
      s.q4
        ? resolveQuestionSeed(s.q4, lang)
        : buildAutoQ4(title, problem, exSteps, answer, s.id, subjectId, lang),
      subjectId,
      idx + 3,
      lang
    );

    const questions: LessonCheckQuestion[] = [
      { id: `${s.id}-q1`, ...q1 },
      { id: `${s.id}-q2`, ...q2 },
      { id: `${s.id}-q3`, ...q3 },
      { id: `${s.id}-q4`, ...q4 },
    ];
    return {
      id: s.id,
      title,
      durationMin: s.durationMin ?? 6,
      summary,
      conceptSteps: steps,
      workedExample: { problem, steps: exSteps, answer },
      widgetId: s.widgetId,
      widgetPrompt: s.widgetPrompt
        ? resolveLocalizedText(s.widgetPrompt, lang)
        : DEFAULT_WIDGET_PROMPT[s.widgetId][lang],
      formula,
      sourceTag: s.sourceTag,
      questions,
    };
  });

  return {
    id: seed.id,
    levelId,
    subjectId,
    blockLabel: seed.blockLabel ? resolveLocalizedText(seed.blockLabel, lang) : undefined,
    title: resolveLocalizedText(seed.title, lang),
    description: resolveLocalizedText(seed.description, lang),
    minigameId: seed.minigameId,
    minigameTitle: seed.minigameTitle
      ? resolveLocalizedText(seed.minigameTitle, lang)
      : gameMeta.title[lang],
    minigameDescription: seed.minigameDescription
      ? resolveLocalizedText(seed.minigameDescription, lang)
      : gameMeta.desc[lang],
    lessons,
  };
}

/**
 * Compact tuple for authoring rich, full-depth subtopics (supporting both legacy strings and bilingual { es, en }):
 * [id, title, summary, steps[3], [exProblem, exSteps, exAnswer], formula, widgetId, q1Tuple, q2Tuple, sourceTag?, q3Tuple?, q4Tuple?]
 */
export type QTuple = [LocalizedText, LocalizedText[], number, LocalizedText];
export type SubTuple = [
  string,
  LocalizedText,
  LocalizedText,
  [LocalizedText, LocalizedText, LocalizedText],
  [LocalizedText, LocalizedText[], LocalizedText],
  LocalizedText,
  LessonWidgetId,
  QTuple,
  QTuple,
  (string | QTuple)?,
  QTuple?,
  QTuple?,
];

export type TopicTuple = [
  string, // id
  LocalizedText, // blockLabel
  LocalizedText, // title
  LocalizedText, // description
  ModuleId, // minigameId
  SubTuple[],
];

export function buildTopicsFromTuples(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  tuples: TopicTuple[],
  defaultSource: string,
  lang: LanguageCode = 'es'
): CourseBranch[] {
  return tuples.map(([id, blockLabel, title, description, minigameId, subs]) =>
    buildBranch(
      levelId,
      subjectId,
      {
        id,
        blockLabel,
        title,
        description,
        minigameId,
        subtopics: subs.map(
          ([
            sid,
            stitle,
            summary,
            steps,
            [problem, exSteps, answer],
            formula,
            widgetId,
            q1,
            q2,
            arg9,
            arg10,
            arg11,
          ]) => {
            const hasImplicitQ3 = Array.isArray(arg9);
            const src = hasImplicitQ3 ? defaultSource : (arg9 ?? defaultSource);
            const q3 = hasImplicitQ3 ? (arg9 as QTuple) : arg10;
            const q4 = hasImplicitQ3 ? arg10 : arg11;
            return {
              id: sid,
              title: stitle,
              summary,
              steps,
              example: { problem, steps: exSteps, answer },
              formula,
              widgetId,
              sourceTag: src,
              q1: { prompt: q1[0], options: q1[1], correctIndex: q1[2], explanation: q1[3] },
              q2: { prompt: q2[0], options: q2[1], correctIndex: q2[2], explanation: q2[3] },
              q3: q3
                ? { prompt: q3[0], options: q3[1], correctIndex: q3[2], explanation: q3[3] }
                : undefined,
              q4: q4
                ? { prompt: q4[0], options: q4[1], correctIndex: q4[2], explanation: q4[3] }
                : undefined,
            };
          }
        ),
      },
      lang
    )
  );
}
