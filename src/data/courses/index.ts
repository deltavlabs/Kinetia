import type { LanguageCode } from '../../locales/translations';
import type { AcademicLevelId, LabId, SubjectId } from '../../types';
import type { SubjectCourse } from '../curriculumTypes';
import { MATH_COURSES_BY_LEVEL } from './math';
import { PHYSICS_COURSES_BY_LEVEL } from './physics';
import { CHEMISTRY_COURSES_BY_LEVEL } from './chemistry';
import { ENGINEERING_COURSES_BY_LEVEL } from './engineering';
import { getComputerScienceCoursesByLevel } from './computerScience';
import { ELECTRONICS_COURSES_BY_LEVEL } from './electronics';
import { getAerospaceCoursesByLevel } from './aerospace';
import { DATA_SCIENCE_COURSES_BY_LEVEL } from './dataScience';

export interface SubjectDirectoryMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  colorHex: string;
  labId: LabId;
  stages: AcademicLevelId[];
}

export const SUBJECT_DIRECTORY: Record<SubjectId, SubjectDirectoryMeta> = {
  matematicas: {
    id: 'matematicas',
    label: 'Matemáticas',
    shortLabel: 'Mates',
    colorHex: '#2563EB',
    labId: 'grapher',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  fisica: {
    id: 'fisica',
    label: 'Física',
    shortLabel: 'Física',
    colorHex: '#06B6D4',
    labId: 'formulas',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  quimica: {
    id: 'quimica',
    label: 'Química',
    shortLabel: 'Química',
    colorHex: '#10B981',
    labId: 'formulas',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  ingenieria: {
    id: 'ingenieria',
    label: 'Ingeniería',
    shortLabel: 'Ingeniería',
    colorHex: '#F59E0B',
    labId: 'circuits',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  computer_science: {
    id: 'computer_science',
    label: 'Programación y Lógica',
    shortLabel: 'Programación',
    colorHex: '#6366F1',
    labId: 'logic',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  electronics: {
    id: 'electronics',
    label: 'Tecnología y Electrónica',
    shortLabel: 'Electrónica',
    colorHex: '#EAB308',
    labId: 'circuits',
    stages: ['secundaria', 'bachillerato', 'universidad'],
  },
  aerospace: {
    id: 'aerospace',
    label: 'Astronomía y Aeroespacial',
    shortLabel: 'Aeroespacial',
    colorHex: '#F97316',
    labId: 'orbital',
    stages: ['primaria', 'secundaria', 'bachillerato', 'universidad'],
  },
  data_science: {
    id: 'data_science',
    label: 'Estadística y Datos',
    shortLabel: 'Datos',
    colorHex: '#A855F7',
    labId: 'grapher',
    stages: ['bachillerato', 'universidad'],
  },
};

export const SUBJECT_TO_LAB_ID: Record<SubjectId, LabId> = {
  matematicas: 'grapher',
  fisica: 'formulas',
  quimica: 'formulas',
  ingenieria: 'circuits',
  computer_science: 'logic',
  electronics: 'circuits',
  aerospace: 'orbital',
  data_science: 'grapher',
};

function compactCourses(list: (SubjectCourse | undefined)[]): SubjectCourse[] {
  return list.filter((item): item is SubjectCourse => Boolean(item));
}

function buildCoursesMapForLang(lang: LanguageCode): Record<AcademicLevelId, SubjectCourse[]> {
  const cs = getComputerScienceCoursesByLevel(lang);
  const aero = getAerospaceCoursesByLevel(lang);
  return {
    primaria: compactCourses([
      MATH_COURSES_BY_LEVEL.primaria,
      PHYSICS_COURSES_BY_LEVEL.primaria,
      CHEMISTRY_COURSES_BY_LEVEL.primaria,
      ENGINEERING_COURSES_BY_LEVEL.primaria,
      cs.primaria,
      aero.primaria,
    ]),
    secundaria: compactCourses([
      MATH_COURSES_BY_LEVEL.secundaria,
      PHYSICS_COURSES_BY_LEVEL.secundaria,
      CHEMISTRY_COURSES_BY_LEVEL.secundaria,
      ENGINEERING_COURSES_BY_LEVEL.secundaria,
      cs.secundaria,
      ELECTRONICS_COURSES_BY_LEVEL.secundaria,
      aero.secundaria,
    ]),
    bachillerato: compactCourses([
      MATH_COURSES_BY_LEVEL.bachillerato,
      PHYSICS_COURSES_BY_LEVEL.bachillerato,
      CHEMISTRY_COURSES_BY_LEVEL.bachillerato,
      ENGINEERING_COURSES_BY_LEVEL.bachillerato,
      cs.bachillerato,
      ELECTRONICS_COURSES_BY_LEVEL.bachillerato,
      aero.bachillerato,
      DATA_SCIENCE_COURSES_BY_LEVEL.bachillerato,
    ]),
    universidad: compactCourses([
      MATH_COURSES_BY_LEVEL.universidad,
      PHYSICS_COURSES_BY_LEVEL.universidad,
      CHEMISTRY_COURSES_BY_LEVEL.universidad,
      ENGINEERING_COURSES_BY_LEVEL.universidad,
      cs.universidad,
      ELECTRONICS_COURSES_BY_LEVEL.universidad,
      aero.universidad,
      DATA_SCIENCE_COURSES_BY_LEVEL.universidad,
    ]),
  };
}

const COURSES_CACHE: Partial<Record<LanguageCode, Record<AcademicLevelId, SubjectCourse[]>>> = {};

export function getCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse[]> {
  const cached = COURSES_CACHE[lang];
  if (cached) return cached;
  const built = buildCoursesMapForLang(lang);
  COURSES_CACHE[lang] = built;
  return built;
}

export const COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse[]> = getCoursesByLevel('es');

export interface QuestionBankItem {
  id: string;
  subjectId: SubjectId;
  levelId: AcademicLevelId;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  formula?: string;
}

const cachedQuestionsByLang: Partial<Record<LanguageCode, QuestionBankItem[]>> = {};

function buildAllQuestions(lang: LanguageCode = 'es'): QuestionBankItem[] {
  const existing = cachedQuestionsByLang[lang];
  if (existing) return existing;
  const out: QuestionBankItem[] = [];
  const levels: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
  const coursesMap = getCoursesByLevel(lang);
  for (const levelId of levels) {
    for (const subject of coursesMap[levelId]) {
      for (const branch of subject.branches) {
        for (const lesson of branch.lessons) {
          lesson.questions.forEach((q, idx) => {
            if (Array.isArray(q.options) && q.options.length >= 2) {
              out.push({
                id: `${lesson.id}__q${idx}`,
                subjectId: subject.id,
                levelId,
                topic: `${subject.title} · ${branch.title}`,
                prompt: q.prompt,
                options: [...q.options],
                correctIndex: q.correctIndex,
                explanation: q.explanation,
                formula: lesson.formula,
              });
            }
          });
        }
      }
    }
  }
  cachedQuestionsByLang[lang] = out;
  return out;
}

export function getQuestionBank(filter?: {
  subjectId?: SubjectId;
  levelId?: AcademicLevelId;
  lang?: LanguageCode;
}): QuestionBankItem[] {
  const all = buildAllQuestions(filter?.lang ?? 'es');
  if (!filter || (!filter.subjectId && !filter.levelId)) return all;
  return all.filter((q) => {
    if (filter.subjectId && q.subjectId !== filter.subjectId) return false;
    if (filter.levelId && q.levelId !== filter.levelId) return false;
    return true;
  });
}

export function hashStringToSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickDeterministicQuestions(
  seedString: string,
  count: number,
  options?: {
    subjectId?: SubjectId;
    levelId?: AcademicLevelId;
    crossSubject?: boolean;
    lang?: LanguageCode;
  }
): QuestionBankItem[] {
  const lang = options?.lang ?? 'es';
  const rng = mulberry32(hashStringToSeed(seedString));
  let pool = getQuestionBank({
    subjectId: options?.subjectId,
    levelId: options?.levelId,
    lang,
  });

  // Fallback to all levels if a subject does not exist in the selected stage (e.g. data_science in primaria)
  if (pool.length < count && options?.subjectId) {
    pool = getQuestionBank({ subjectId: options.subjectId, lang });
  }
  if (pool.length === 0) {
    pool = getQuestionBank({ lang });
  }

  if (options?.crossSubject && !options?.subjectId) {
    const bySubject = new Map<SubjectId, QuestionBankItem[]>();
    for (const q of pool) {
      const list = bySubject.get(q.subjectId) ?? [];
      list.push(q);
      bySubject.set(q.subjectId, list);
    }
    const subjects = deterministicShuffle(Array.from(bySubject.keys()), rng);
    const selected: QuestionBankItem[] = [];
    const usedIds = new Set<string>();

    let pass = 0;
    while (selected.length < count && pass < 8) {
      for (const subj of subjects) {
        if (selected.length >= count) break;
        const bucket = bySubject.get(subj) ?? [];
        if (bucket.length === 0) continue;
        const shuffledBucket = deterministicShuffle(bucket, rng);
        const pick = shuffledBucket.find((item) => !usedIds.has(item.id));
        if (pick) {
          usedIds.add(pick.id);
          selected.push(pick);
        }
      }
      pass += 1;
    }
    return selected.slice(0, count);
  }

  return deterministicShuffle(pool, rng).slice(0, Math.min(count, pool.length));
}
