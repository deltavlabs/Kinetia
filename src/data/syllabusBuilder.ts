import type { AcademicLevelId, ModuleId, SubjectId } from '../types';
import type {
  CourseBranch,
  InteractiveLesson,
  LessonCheckQuestion,
  LessonWidgetId,
  WorkedExample,
} from './curriculumTypes';

export interface SubtopicSeed {
  id: string;
  title: string;
  durationMin?: number;
  summary: string;
  steps: [string, string, string];
  example: WorkedExample;
  formula: string;
  widgetId: LessonWidgetId;
  widgetPrompt?: string;
  sourceTag?: string;
  q1: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  };
  q2: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  };
}

export interface TopicSeed {
  id: string;
  blockLabel?: string;
  title: string;
  description: string;
  minigameId: ModuleId;
  minigameTitle?: string;
  minigameDescription?: string;
  subtopics: SubtopicSeed[];
}

const DEFAULT_MINIGAME_META: Record<ModuleId, { title: string; desc: string }> = {
  ballistics: {
    title: 'Laboratorio Balístico',
    desc: 'Lanza proyectiles ajustando ángulo, velocidad, gravedad y arrastre aéreo.',
  },
  circuits: {
    title: 'Taller de Corriente',
    desc: 'Resuelve circuitos con Ley de Ohm, divisores y protección de LEDs.',
  },
  waves: {
    title: 'Domando Ondas y Vectores',
    desc: 'Sintoniza amplitud, frecuencia, fase e interferencia constructiva/destructiva.',
  },
  balance: {
    title: 'Equilibrio de Vigas',
    desc: 'Equilibra momentos y fuerzas sobre una estructura articulada.',
  },
  vectors: {
    title: 'Desafío de Vectores',
    desc: 'Combina vectores en el plano cartesiano hasta alcanzar la resultante exacta.',
  },
  chemistry: {
    title: 'Laboratorio de Química',
    desc: 'Construye moléculas, ajusta ecuaciones estequiométricas y calcula el reactivo limitante.',
  },
  thermo: {
    title: 'Simulador de Termodinámica',
    desc: 'Manipula P, V, T y moles en una cámara cinética de gas ideal a 60 FPS.',
  },
  quiz: {
    title: 'Quiz Relámpago STEM',
    desc: 'Pon a prueba tus reflejos conceptuales en preguntas rápidas.',
  },
  blitz: {
    title: 'Contrarreloj STEM',
    desc: 'Resuelve cálculos rápidos antes de que se agote el cronómetro.',
  },
};

const DEFAULT_WIDGET_PROMPT: Record<LessonWidgetId, string> = {
  ballistic_decomp: 'Ajusta el ángulo y observa la descomposición vectorial y el alcance.',
  gravity_compare: 'Compara el efecto de la gravedad en Tierra, Marte y Luna.',
  wave_phasor: 'Modifica frecuencia y fase para ver cómo evoluciona la onda.',
  interference_demo: 'Desplaza la fase relativa entre ondas y observa su superposición.',
  ohm_slider: 'Regula voltaje y resistencia para comprobar la corriente instantánea.',
  torque_lever: 'Mueve las masas y distancias para verificar el equilibrio de momentos.',
  vector_sum: 'Manipula las componentes para visualizar la resultante vectorial.',
  slope_tangent: 'Desliza el punto x₀ para inspeccionar la pendiente de la recta tangente.',
  fraction_visual: 'Cambia numerador y denominador para visualizar la proporción exacta.',
  atom_builder: 'Añade protones y electrones para observar número atómico y carga.',
  gas_piston: 'Comprime o calienta el pistón y observa cómo responde la presión.',
  ph_scale: 'Explora la escala de pH y la concentración [H⁺] de disoluciones reales.',
  matrix_scale: 'Modifica los parámetros de la matriz 2×2 y comprueba su determinante.',
};

export function buildBranch(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  seed: TopicSeed
): CourseBranch {
  const gameMeta = DEFAULT_MINIGAME_META[seed.minigameId];
  const lessons: InteractiveLesson[] = seed.subtopics.map((s) => {
    const questions: LessonCheckQuestion[] = [
      { id: `${s.id}-q1`, ...s.q1 },
      { id: `${s.id}-q2`, ...s.q2 },
    ];
    return {
      id: s.id,
      title: s.title,
      durationMin: s.durationMin ?? 6,
      summary: s.summary,
      conceptSteps: s.steps,
      workedExample: s.example,
      widgetId: s.widgetId,
      widgetPrompt: s.widgetPrompt ?? DEFAULT_WIDGET_PROMPT[s.widgetId],
      formula: s.formula,
      sourceTag: s.sourceTag,
      questions,
    };
  });

  return {
    id: seed.id,
    levelId,
    subjectId,
    blockLabel: seed.blockLabel,
    title: seed.title,
    description: seed.description,
    minigameId: seed.minigameId,
    minigameTitle: seed.minigameTitle ?? gameMeta.title,
    minigameDescription: seed.minigameDescription ?? gameMeta.desc,
    lessons,
  };
}

/**
 * Compact tuple for authoring rich, full-depth subtopics without repetitive key boilerplate:
 * [id, title, summary, steps[3], [exProblem, exSteps, exAnswer], formula, widgetId, q1Tuple, q2Tuple, sourceTag?]
 */
export type QTuple = [string, [string, string, string], 0 | 1 | 2, string];
export type SubTuple = [
  string,
  string,
  string,
  [string, string, string],
  [string, string[], string],
  string,
  LessonWidgetId,
  QTuple,
  QTuple,
  string?,
];

export type TopicTuple = [
  string, // id
  string, // blockLabel
  string, // title
  string, // description
  ModuleId, // minigameId
  SubTuple[],
];

export function buildTopicsFromTuples(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  tuples: TopicTuple[],
  defaultSource: string
): CourseBranch[] {
  return tuples.map(([id, blockLabel, title, description, minigameId, subs]) =>
    buildBranch(levelId, subjectId, {
      id,
      blockLabel,
      title,
      description,
      minigameId,
      subtopics: subs.map(
        ([sid, stitle, summary, steps, [problem, exSteps, answer], formula, widgetId, q1, q2, src]) => ({
          id: sid,
          title: stitle,
          summary,
          steps,
          example: { problem, steps: exSteps, answer },
          formula,
          widgetId,
          sourceTag: src ?? defaultSource,
          q1: { prompt: q1[0], options: q1[1], correctIndex: q1[2], explanation: q1[3] },
          q2: { prompt: q2[0], options: q2[1], correctIndex: q2[2], explanation: q2[3] },
        })
      ),
    })
  );
}

