import type {
  AcademicLevelId,
  BadgeDefinition,
  Difficulty,
  ModuleMeta,
  SubjectId,
  UserProgress,
} from '../types';
import { getSafeLocalStorage } from '../utils/safeStorage';

export const STORAGE_KEY = 'kinetia_progress_v1';

export const XP_BY_DIFFICULTY: Record<Difficulty, number> = {
  facil: 50,
  medio: 75,
  reto: 100,
};

export const COINS_BY_DIFFICULTY: Record<Difficulty, number> = {
  facil: 20,
  medio: 35,
  reto: 50,
};

export const MODULES_META: ModuleMeta[] = [
  {
    id: 'ballistics',
    title: 'El Laboratorio Balístico',
    titleEn: 'Ballistics Lab',
    subtitle: 'Física · Mecánica',
    subtitleEn: 'Physics · Mechanics',
    area: 'Cinemática y Arrastre',
    areaEn: 'Kinematics & Drag',
    description: 'Ajusta ángulo, velocidad, gravedad planetaria y resistencia del aire para acertar en la diana.',
    descriptionEn: 'Adjust angle, velocity, planetary gravity, and air drag to hit the target.',
    accent: 'sky',
    levelCount: 3,
    subject: 'fisica',
  },
  {
    id: 'chemistry',
    title: 'Laboratorio de Química',
    titleEn: 'Chemistry Lab',
    subtitle: 'Química · Moléculas y Estequiometría',
    subtitleEn: 'Chemistry · Molecules & Stoichiometry',
    area: 'Tabla Periódica y Reacciones',
    areaEn: 'Periodic Table & Reactions',
    description: 'Construye moléculas desde la Tabla Periódica o balancea ecuaciones y calcula reactivos limitantes.',
    descriptionEn: 'Build molecules from the Periodic Table or balance equations and calculate limiting reagents.',
    accent: 'rose',
    levelCount: 3,
    subject: 'quimica',
  },
  {
    id: 'thermo',
    title: 'Simulador de Termodinámica',
    titleEn: 'Thermodynamics Simulator',
    subtitle: 'Física y Química · Gases Ideales',
    subtitleEn: 'Physics & Chemistry · Ideal Gases',
    area: 'Pistón PV = nRT',
    areaEn: 'PV = nRT Piston',
    description: 'Controla Presión, Volumen y Temperatura viendo colisionar partículas reales a 60 FPS.',
    descriptionEn: 'Control Pressure, Volume, and Temperature while watching gas particles collide at 60 FPS.',
    accent: 'amber',
    levelCount: 3,
    subject: 'fisica',
  },
  {
    id: 'circuits',
    title: 'Taller de Corriente',
    titleEn: 'Current Workshop',
    subtitle: 'Ingeniería · Electrónica',
    subtitleEn: 'Engineering · Electronics',
    area: 'Ley de Ohm',
    areaEn: 'Ohm’s Law',
    description: 'Combina baterías, interruptores y resistencias para encender un LED sin quemarlo.',
    descriptionEn: 'Combine batteries, switches, and resistors to light an LED without burning it out.',
    accent: 'amber',
    levelCount: 3,
    subject: 'ingenieria',
  },
  {
    id: 'waves',
    title: 'Domando Ondas y Vectores',
    titleEn: 'Taming Waves & Vectors',
    subtitle: 'Física y Mates · Ondas',
    subtitleEn: 'Physics & Math · Waves',
    area: 'Señales y Fase',
    areaEn: 'Signals & Phase',
    description: 'Sincroniza amplitud, frecuencia y fase o cancela señales mediante interferencia destructiva.',
    descriptionEn: 'Match amplitude, frequency, and phase or cancel noise through destructive interference.',
    accent: 'emerald',
    levelCount: 3,
    subject: 'fisica',
  },
  {
    id: 'balance',
    title: 'Equilibrio de Vigas',
    titleEn: 'Beam Equilibrium',
    subtitle: 'Ingeniería · Estructuras',
    subtitleEn: 'Engineering · Structures',
    area: 'Estática y Momentos',
    areaEn: 'Statics & Torque',
    description: 'Coloca cargas sobre una palanca articulada hasta igualar los momentos de torsión.',
    descriptionEn: 'Place loads along a pivoted beam until the counteracting torques balance out.',
    accent: 'rose',
    levelCount: 3,
    subject: 'ingenieria',
  },
  {
    id: 'vectors',
    title: 'Desafío de Vectores',
    titleEn: 'Vector Challenge',
    subtitle: 'Matemáticas · Álgebra Visual',
    subtitleEn: 'Mathematics · Visual Algebra',
    area: 'Suma Vectorial',
    areaEn: 'Vector Addition',
    description: 'Combina vectores en el plano cartesiano para alcanzar la resultante exacta en magnitud y dirección.',
    descriptionEn: 'Combine vectors on the Cartesian plane to reach the exact resultant in magnitude and direction.',
    accent: 'indigo',
    levelCount: 3,
    subject: 'matematicas',
  },
  {
    id: 'quiz',
    title: 'Quiz Relámpago',
    titleEn: 'Lightning Quiz',
    subtitle: 'Reto Diario Visual',
    subtitleEn: 'Visual Daily Challenge',
    area: 'Lógica STEM',
    areaEn: 'STEM Logic',
    description: 'Resuelve 6 preguntas visuales cronometradas de ciencia e ingeniería con diagramas dinámicos.',
    descriptionEn: 'Solve 6 timed visual science and engineering questions with dynamic diagrams.',
    accent: 'indigo',
    levelCount: 1,
    subject: 'fisica',
  },
  {
    id: 'trivia',
    title: 'Kinetia Trivia',
    titleEn: 'Kinetia Trivia',
    subtitle: 'Multijugador por Turnos',
    subtitleEn: 'Turn-Based Multiplayer',
    area: '8 Personajes STEM',
    areaEn: '8 STEM Characters',
    description: 'Gira la ruleta de 8 asignaturas, encadena 3 aciertos y colecciona a Sigma, Newton, Alqui, Torque, Bit, Volt, Delta y Gauss.',
    descriptionEn: 'Spin the 8-subject wheel, chain 3 correct answers, and collect Sigma, Newton, Alqui, Torque, Bit, Volt, Delta, and Gauss.',
    accent: 'sky',
    levelCount: 1,
    subject: 'aerospace',
  },
  {
    id: 'daily',
    title: 'Kinetia Daily',
    titleEn: 'Kinetia Daily',
    subtitle: 'Reto Diario estilo Wordle',
    subtitleEn: 'Wordle-Style Daily Challenge',
    area: '5 Preguntas Globales',
    areaEn: '5 Global Questions',
    description: 'El mismo reto STEM de 5 preguntas para todo el mundo cada día. Mantén tu racha y comparte tu resultado.',
    descriptionEn: 'The same 5-question STEM challenge for everyone each day. Keep your streak alive and share your score.',
    accent: 'emerald',
    levelCount: 1,
    subject: 'matematicas',
  },
  {
    id: 'duel',
    title: 'Duelo 1v1 por Enlace',
    titleEn: '1v1 Link Duel',
    subtitle: 'Reto Cronometrado',
    subtitleEn: 'Timed Challenge',
    area: 'Comparte y Compite',
    areaEn: 'Share & Compete',
    description: 'Juega 5 preguntas con semilla fija y envía un enlace a un amigo para competir cara a cara en aciertos y tiempo.',
    descriptionEn: 'Play 5 fixed-seed questions and send a link to a friend to compete head-to-head on accuracy and speed.',
    accent: 'amber',
    levelCount: 1,
    subject: 'computer_science',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_spark',
    title: 'Primera Chispa',
    titleEn: 'First Spark',
    description: 'Completa tu primer reto o lección en Kinetia.',
    descriptionEn: 'Complete your first challenge or lesson in Kinetia.',
    accent: 'sky',
  },
  {
    id: 'theory_scholar',
    title: 'Mente Curiosa',
    titleEn: 'Curious Mind',
    description: 'Completa al menos 2 lecciones de teoría interactiva.',
    descriptionEn: 'Complete at least 2 interactive theory lessons.',
    accent: 'indigo',
  },
  {
    id: 'ballistics_master',
    title: 'Artillero Orbital',
    titleEn: 'Orbital Marksman',
    description: 'Supera los 3 niveles del Laboratorio Balístico.',
    descriptionEn: 'Complete all 3 levels of the Ballistics Lab.',
    moduleId: 'ballistics',
    accent: 'sky',
  },
  {
    id: 'chemistry_master',
    title: 'Alquimista Moderno',
    titleEn: 'Modern Alchemist',
    description: 'Supera los 3 niveles del Laboratorio de Química.',
    descriptionEn: 'Complete all 3 levels of the Chemistry Lab.',
    moduleId: 'chemistry',
    accent: 'rose',
  },
  {
    id: 'thermo_master',
    title: 'Maestro Térmico',
    titleEn: 'Thermal Master',
    description: 'Supera los 3 retos del Simulador de Termodinámica.',
    descriptionEn: 'Complete all 3 missions in the Thermodynamics Simulator.',
    moduleId: 'thermo',
    accent: 'amber',
  },
  {
    id: 'circuits_master',
    title: 'Maestro de Ohm',
    titleEn: 'Ohm Master',
    description: 'Supera los 3 niveles del Taller de Corriente.',
    descriptionEn: 'Complete all 3 levels of the Current Workshop.',
    moduleId: 'circuits',
    accent: 'amber',
  },
  {
    id: 'waves_master',
    title: 'Señor de las Ondas',
    titleEn: 'Wave Master',
    description: 'Supera los 3 niveles de Domando Ondas y Vectores.',
    descriptionEn: 'Complete all 3 levels of Taming Waves & Vectors.',
    moduleId: 'waves',
    accent: 'emerald',
  },
  {
    id: 'balance_master',
    title: 'Arquitecto en Equilibrio',
    titleEn: 'Equilibrium Architect',
    description: 'Supera los 3 niveles de Equilibrio de Vigas.',
    descriptionEn: 'Complete all 3 levels of Beam Equilibrium.',
    moduleId: 'balance',
    accent: 'rose',
  },
  {
    id: 'quiz_ace',
    title: 'Mente Relámpago',
    titleEn: 'Lightning Mind',
    description: 'Consigue al menos 450 puntos en el Quiz Relámpago.',
    descriptionEn: 'Score at least 450 points in the Lightning Quiz.',
    moduleId: 'quiz',
    accent: 'indigo',
  },
  {
    id: 'polymath',
    title: 'Polímata de Kinetia',
    titleEn: 'Kinetia Polymath',
    description: 'Completa los 12 niveles de los 4 laboratorios clásicos.',
    descriptionEn: 'Complete all 12 levels across the 4 classic labs.',
    accent: 'emerald',
  },
];

export function getTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayIso(now: Date = new Date()): string {
  const prev = new Date(now);
  prev.setDate(prev.getDate() - 1);
  return getTodayIso(prev);
}

export function createDefaultProgress(
  preferredTheme: 'light' | 'dark' = 'light',
  academicLevel: AcademicLevelId = 'secundaria'
): UserProgress {
  return {
    xp: 0,
    coins: 0,
    academicLevel,
    completedLevels: {},
    completedLessons: {},
    subjectXp: {
      matematicas: 0,
      fisica: 0,
      quimica: 0,
      ingenieria: 0,
      computer_science: 0,
      electronics: 0,
      aerospace: 0,
      data_science: 0,
    },
    streakDays: 0,
    lastActiveDate: null,
    quizBestScore: 0,
    quizTotalPlayed: 0,
    blitzBestScore: 0,
    dailyQuizCompletedDate: null,
    unlockedBadges: [],
    triviaCharacters: [],
    theme: preferredTheme,
  };
}

export function inferSubjectFromLevelKey(levelKey: string): SubjectId {
  if (levelKey.startsWith('ballistics') || levelKey.startsWith('thermo')) return 'fisica';
  if (levelKey.startsWith('chemistry')) return 'quimica';
  if (levelKey.startsWith('waves') || levelKey.startsWith('vectors')) return 'matematicas';
  if (levelKey.startsWith('circuits') || levelKey.startsWith('balance')) return 'ingenieria';
  return 'fisica';
}

export function getRankInfo(
  xp: number,
  lang: 'es' | 'en' = 'es'
): { level: number; title: string; nextLevelXp: number; progressPct: number } {
  const ranks = [
    { minXp: 0, title: 'Aprendiz de Taller', titleEn: 'Workshop Apprentice' },
    { minXp: 150, title: 'Técnico de Campo', titleEn: 'Field Technician' },
    { minXp: 350, title: 'Ingeniero Junior', titleEn: 'Junior Engineer' },
    { minXp: 650, title: 'Diseñador de Sistemas', titleEn: 'Systems Designer' },
    { minXp: 1000, title: 'Ingeniero Jefe', titleEn: 'Chief Engineer' },
    { minXp: 1500, title: 'Arquitecto STEM', titleEn: 'STEM Architect' },
  ];

  let currentIdx = 0;
  for (let i = 0; i < ranks.length; i++) {
    if (xp >= ranks[i].minXp) {
      currentIdx = i;
    }
  }

  const current = ranks[currentIdx];
  const next = ranks[currentIdx + 1];
  const resolvedTitle = lang === 'en' ? current.titleEn : current.title;
  if (!next) {
    return {
      level: ranks.length,
      title: resolvedTitle,
      nextLevelXp: current.minXp,
      progressPct: 100,
    };
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));

  return {
    level: currentIdx + 1,
    title: resolvedTitle,
    nextLevelXp: next.minXp,
    progressPct,
  };
}

export function computeUnlockedBadges(progress: UserProgress): string[] {
  const unlocked = new Set(progress.unlockedBadges);
  const completedKeys = Object.keys(progress.completedLevels).filter((k) => progress.completedLevels[k]);
  const completedLessonKeys = Object.keys(progress.completedLessons ?? {}).filter(
    (k) => progress.completedLessons[k]
  );

  if (completedKeys.length >= 1 || completedLessonKeys.length >= 1 || progress.quizTotalPlayed >= 1) {
    unlocked.add('first_spark');
  }

  if (completedLessonKeys.length >= 2) {
    unlocked.add('theory_scholar');
  }

  const hasAll = (prefix: string) =>
    Boolean(progress.completedLevels[`${prefix}-1`]) &&
    Boolean(progress.completedLevels[`${prefix}-2`]) &&
    Boolean(progress.completedLevels[`${prefix}-3`]);

  const bDone = hasAll('ballistics');
  const cDone = hasAll('circuits');
  const wDone = hasAll('waves');
  const balDone = hasAll('balance');
  const chemDone = hasAll('chemistry');
  const thermoDone = hasAll('thermo');

  if (bDone) unlocked.add('ballistics_master');
  if (chemDone) unlocked.add('chemistry_master');
  if (thermoDone) unlocked.add('thermo_master');
  if (cDone) unlocked.add('circuits_master');
  if (wDone) unlocked.add('waves_master');
  if (balDone) unlocked.add('balance_master');
  if (progress.quizBestScore >= 450) unlocked.add('quiz_ace');
  if (bDone && cDone && wDone && balDone) unlocked.add('polymath');

  return Array.from(unlocked);
}

export function applyStreakUpdate(progress: UserProgress, todayIso: string, yesterdayIso: string): UserProgress {
  if (progress.lastActiveDate === todayIso) {
    return progress;
  }
  const nextStreak = progress.lastActiveDate === yesterdayIso ? progress.streakDays + 1 : 1;
  return {
    ...progress,
    streakDays: nextStreak,
    lastActiveDate: todayIso,
  };
}

export function recordLevelCompletion(
  progress: UserProgress,
  levelKey: string,
  difficulty: Difficulty,
  now: Date = new Date()
): { next: UserProgress; xpAwarded: number; coinsAwarded: number; newlyUnlockedBadges: string[] } {
  const alreadyCompleted = Boolean(progress.completedLevels[levelKey]);
  const xpAwarded = alreadyCompleted ? 10 : XP_BY_DIFFICULTY[difficulty];
  const coinsAwarded = alreadyCompleted ? 5 : COINS_BY_DIFFICULTY[difficulty];
  const subject = inferSubjectFromLevelKey(levelKey);

  const withStreak = applyStreakUpdate(progress, getTodayIso(now), getYesterdayIso(now));
  const updated: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + xpAwarded,
    coins: (withStreak.coins ?? 0) + coinsAwarded,
    subjectXp: {
      ...withStreak.subjectXp,
      [subject]: (withStreak.subjectXp?.[subject] ?? 0) + xpAwarded,
    },
    completedLevels: {
      ...withStreak.completedLevels,
      [levelKey]: true,
    },
  };

  const nextBadges = computeUnlockedBadges(updated);
  const prevSet = new Set(progress.unlockedBadges);
  const newlyUnlockedBadges = nextBadges.filter((id) => !prevSet.has(id));

  return {
    next: { ...updated, unlockedBadges: nextBadges },
    xpAwarded,
    coinsAwarded,
    newlyUnlockedBadges,
  };
}

export function recordLessonCompletion(
  progress: UserProgress,
  lessonId: string,
  subject: SubjectId,
  now: Date = new Date()
): { next: UserProgress; xpAwarded: number; coinsAwarded: number; newlyUnlockedBadges: string[] } {
  const alreadyDone = Boolean(progress.completedLessons?.[lessonId]);
  const xpAwarded = alreadyDone ? 10 : 40;
  const coinsAwarded = alreadyDone ? 5 : 20;

  const withStreak = applyStreakUpdate(progress, getTodayIso(now), getYesterdayIso(now));
  const updated: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + xpAwarded,
    coins: (withStreak.coins ?? 0) + coinsAwarded,
    subjectXp: {
      ...withStreak.subjectXp,
      [subject]: (withStreak.subjectXp?.[subject] ?? 0) + xpAwarded,
    },
    completedLessons: {
      ...(withStreak.completedLessons ?? {}),
      [lessonId]: true,
    },
  };

  const nextBadges = computeUnlockedBadges(updated);
  const prevSet = new Set(progress.unlockedBadges);
  const newlyUnlockedBadges = nextBadges.filter((id) => !prevSet.has(id));

  return {
    next: { ...updated, unlockedBadges: nextBadges },
    xpAwarded,
    coinsAwarded,
    newlyUnlockedBadges,
  };
}

export function recordQuizResult(
  progress: UserProgress,
  score: number,
  correctCount: number,
  now: Date = new Date()
): { next: UserProgress; xpAwarded: number; coinsAwarded: number; newlyUnlockedBadges: string[] } {
  const todayIso = getTodayIso(now);
  const xpAwarded = Math.max(15, correctCount * 20);
  const coinsAwarded = Math.max(10, correctCount * 10);
  const withStreak = applyStreakUpdate(progress, todayIso, getYesterdayIso(now));

  const updated: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + xpAwarded,
    coins: (withStreak.coins ?? 0) + coinsAwarded,
    subjectXp: {
      ...withStreak.subjectXp,
      matematicas: (withStreak.subjectXp?.matematicas ?? 0) + Math.round(xpAwarded * 0.25),
      fisica: (withStreak.subjectXp?.fisica ?? 0) + Math.round(xpAwarded * 0.3),
      quimica: (withStreak.subjectXp?.quimica ?? 0) + Math.round(xpAwarded * 0.2),
      ingenieria: (withStreak.subjectXp?.ingenieria ?? 0) + Math.round(xpAwarded * 0.25),
      computer_science: withStreak.subjectXp?.computer_science ?? 0,
      electronics: withStreak.subjectXp?.electronics ?? 0,
      aerospace: withStreak.subjectXp?.aerospace ?? 0,
      data_science: withStreak.subjectXp?.data_science ?? 0,
    },
    quizBestScore: Math.max(withStreak.quizBestScore, score),
    quizTotalPlayed: withStreak.quizTotalPlayed + 1,
    dailyQuizCompletedDate: todayIso,
  };

  const nextBadges = computeUnlockedBadges(updated);
  const prevSet = new Set(progress.unlockedBadges);
  const newlyUnlockedBadges = nextBadges.filter((id) => !prevSet.has(id));

  return {
    next: { ...updated, unlockedBadges: nextBadges },
    xpAwarded,
    coinsAwarded,
    newlyUnlockedBadges,
  };
}

export function awardBonusRewards(
  progress: UserProgress,
  xp: number,
  coins: number
): UserProgress {
  return {
    ...progress,
    xp: progress.xp + Math.max(0, xp),
    coins: (progress.coins ?? 0) + Math.max(0, coins),
  };
}

export function countModuleCompleted(progress: UserProgress, moduleId: string): number {
  if (moduleId === 'quiz') {
    return progress.quizTotalPlayed > 0 ? 1 : 0;
  }
  if (moduleId === 'trivia') {
    return (progress.triviaCharacters?.length ?? 0) > 0 ? 1 : 0;
  }
  if (moduleId === 'daily' || moduleId === 'duel') {
    return progress.completedLevels[`${moduleId}-1`] ? 1 : 0;
  }
  return [1, 2, 3].filter((n) => Boolean(progress.completedLevels[`${moduleId}-${n}`])).length;
}

const VALID_LEVELS: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function safeNonNegNumber(v: unknown, fallback = 0): number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fallback;
}

function sanitizeBoolMap(v: unknown): Record<string, boolean> {
  if (!isPlainObject(v)) return {};
  const out: Record<string, boolean> = {};
  for (const [k, val] of Object.entries(v)) {
    if (typeof val === 'boolean') out[k] = val;
  }
  return out;
}

export function loadProgress(storage?: Storage): UserProgress {
  const store = getSafeLocalStorage(storage);
  if (!store) {
    return createDefaultProgress('light');
  }
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) {
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      return createDefaultProgress(prefersDark ? 'dark' : 'light');
    }
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) {
      return createDefaultProgress('light');
    }

    const level: AcademicLevelId =
      typeof parsed.academicLevel === 'string' &&
      VALID_LEVELS.includes(parsed.academicLevel as AcademicLevelId)
        ? (parsed.academicLevel as AcademicLevelId)
        : 'secundaria';

    const rawSubjXp = isPlainObject(parsed.subjectXp) ? parsed.subjectXp : {};

    return {
      ...createDefaultProgress('light'),
      academicLevel: level,
      xp: safeNonNegNumber(parsed.xp, 0),
      coins: safeNonNegNumber(parsed.coins, 0),
      streakDays: safeNonNegNumber(parsed.streakDays, 0),
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      dailyQuizCompletedDate:
        typeof parsed.dailyQuizCompletedDate === 'string' ? parsed.dailyQuizCompletedDate : null,
      completedLevels: sanitizeBoolMap(parsed.completedLevels),
      completedLessons: sanitizeBoolMap(parsed.completedLessons),
      subjectXp: {
        matematicas: safeNonNegNumber(rawSubjXp.matematicas, 0),
        fisica: safeNonNegNumber(rawSubjXp.fisica, 0),
        quimica: safeNonNegNumber(rawSubjXp.quimica, 0),
        ingenieria: safeNonNegNumber(rawSubjXp.ingenieria, 0),
        computer_science: safeNonNegNumber(rawSubjXp.computer_science, 0),
        electronics: safeNonNegNumber(rawSubjXp.electronics, 0),
        aerospace: safeNonNegNumber(rawSubjXp.aerospace, 0),
        data_science: safeNonNegNumber(rawSubjXp.data_science, 0),
      },
      quizBestScore: safeNonNegNumber(parsed.quizBestScore, 0),
      quizTotalPlayed: safeNonNegNumber(parsed.quizTotalPlayed, 0),
      blitzBestScore: safeNonNegNumber(parsed.blitzBestScore, 0),
      unlockedBadges: Array.isArray(parsed.unlockedBadges)
        ? parsed.unlockedBadges.filter((b): b is string => typeof b === 'string')
        : [],
      triviaCharacters: Array.isArray(parsed.triviaCharacters)
        ? parsed.triviaCharacters.filter((c): c is SubjectId => typeof c === 'string')
        : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return createDefaultProgress('light');
  }
}

export function saveProgress(progress: UserProgress): void {
  const store = getSafeLocalStorage();
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
