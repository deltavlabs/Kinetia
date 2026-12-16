import type { AcademicLevelId, SubjectId } from '../types';
import { getCurriculumForLevel, isBranchCompleted, type CourseBranch } from '../data/curriculum';
import { getSafeLocalStorage } from '../utils/safeStorage';

export type FavoriteKind = 'lesson' | 'exam';

export interface FavoriteItem {
  id: string; // e.g. 'lesson:<lessonId>' or 'exam:<examId>'
  kind: FavoriteKind;
  targetId: string;
  title: string;
  subtitle: string;
  levelId?: AcademicLevelId;
  subjectId?: SubjectId;
  branchId?: string;
  addedAt: string;
}

export interface StudyNote {
  id: string; // matches item key, e.g. 'lesson:<id>' or 'exam:<id>' or 'general:<ts>'
  kind: FavoriteKind | 'general';
  targetId: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface PlannedExam {
  id: string;
  title: string;
  subjectId: SubjectId;
  levelId: AcademicLevelId;
  dateIso: string; // YYYY-MM-DD
}

export interface StudyToolsState {
  favorites: Record<string, FavoriteItem>;
  notes: Record<string, StudyNote>;
  plannedExams: PlannedExam[];
}

export const STUDY_TOOLS_KEY = 'kinetia_study_tools_v1';

export function createDefaultStudyToolsState(): StudyToolsState {
  return {
    favorites: {},
    notes: {},
    plannedExams: [],
  };
}

const VALID_STUDY_LEVELS: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
const VALID_STUDY_SUBJECTS: SubjectId[] = [
  'matematicas',
  'fisica',
  'quimica',
  'ingenieria',
  'computer_science',
  'electronics',
  'aerospace',
  'data_science',
];

function isPlainRec(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

export function loadStudyToolsState(storage?: Storage): StudyToolsState {
  const store = getSafeLocalStorage(storage);
  if (!store) return createDefaultStudyToolsState();
  try {
    const raw = store.getItem(STUDY_TOOLS_KEY);
    if (!raw) return createDefaultStudyToolsState();
    const parsed = JSON.parse(raw);
    if (!isPlainRec(parsed)) return createDefaultStudyToolsState();

    const favorites: Record<string, FavoriteItem> = {};
    if (isPlainRec(parsed.favorites)) {
      for (const [k, item] of Object.entries(parsed.favorites)) {
        if (
          isPlainRec(item) &&
          typeof item.id === 'string' &&
          (item.kind === 'lesson' || item.kind === 'exam') &&
          typeof item.targetId === 'string' &&
          typeof item.title === 'string'
        ) {
          favorites[k] = {
            id: item.id,
            kind: item.kind,
            targetId: item.targetId,
            title: item.title,
            subtitle: typeof item.subtitle === 'string' ? item.subtitle : '',
            levelId:
              typeof item.levelId === 'string' && VALID_STUDY_LEVELS.includes(item.levelId as AcademicLevelId)
                ? (item.levelId as AcademicLevelId)
                : undefined,
            subjectId:
              typeof item.subjectId === 'string' && VALID_STUDY_SUBJECTS.includes(item.subjectId as SubjectId)
                ? (item.subjectId as SubjectId)
                : undefined,
            branchId: typeof item.branchId === 'string' ? item.branchId : undefined,
            addedAt: typeof item.addedAt === 'string' ? item.addedAt : new Date().toISOString(),
          };
        }
      }
    }

    const notes: Record<string, StudyNote> = {};
    if (isPlainRec(parsed.notes)) {
      for (const [k, item] of Object.entries(parsed.notes)) {
        if (
          isPlainRec(item) &&
          typeof item.id === 'string' &&
          (item.kind === 'lesson' || item.kind === 'exam' || item.kind === 'general') &&
          typeof item.targetId === 'string' &&
          typeof item.title === 'string' &&
          typeof item.content === 'string'
        ) {
          notes[k] = {
            id: item.id,
            kind: item.kind,
            targetId: item.targetId,
            title: item.title,
            content: item.content,
            updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
          };
        }
      }
    }

    const plannedExams: PlannedExam[] = Array.isArray(parsed.plannedExams)
      ? parsed.plannedExams.filter(
          (e): e is PlannedExam =>
            isPlainRec(e) &&
            typeof e.id === 'string' &&
            typeof e.title === 'string' &&
            typeof e.dateIso === 'string' &&
            typeof e.subjectId === 'string' &&
            VALID_STUDY_SUBJECTS.includes(e.subjectId as SubjectId) &&
            typeof e.levelId === 'string' &&
            VALID_STUDY_LEVELS.includes(e.levelId as AcademicLevelId)
        )
      : [];

    return { favorites, notes, plannedExams };
  } catch {
    return createDefaultStudyToolsState();
  }
}

export function saveStudyToolsState(state: StudyToolsState, storage?: Storage): void {
  const store = getSafeLocalStorage(storage);
  if (!store) return;
  try {
    store.setItem(STUDY_TOOLS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function makeStudyItemKey(kind: FavoriteKind, targetId: string): string {
  return `${kind}:${targetId}`;
}

export function toggleFavoriteItem(
  state: StudyToolsState,
  item: Omit<FavoriteItem, 'id' | 'addedAt'>
): StudyToolsState {
  const key = makeStudyItemKey(item.kind, item.targetId);
  const nextFavorites = { ...state.favorites };
  if (nextFavorites[key]) {
    delete nextFavorites[key];
  } else {
    nextFavorites[key] = {
      ...item,
      id: key,
      addedAt: new Date().toISOString(),
    };
  }
  return { ...state, favorites: nextFavorites };
}

export function upsertStudyNote(
  state: StudyToolsState,
  note: {
    kind: FavoriteKind | 'general';
    targetId: string;
    title: string;
    content: string;
  }
): StudyToolsState {
  const key = note.kind === 'general' ? `general:${note.targetId}` : makeStudyItemKey(note.kind, note.targetId);
  const trimmed = note.content.trim();
  const nextNotes = { ...state.notes };
  if (!trimmed) {
    delete nextNotes[key];
  } else {
    nextNotes[key] = {
      id: key,
      kind: note.kind,
      targetId: note.targetId,
      title: note.title,
      content: trimmed,
      updatedAt: new Date().toISOString(),
    };
  }
  return { ...state, notes: nextNotes };
}

export function deleteStudyNote(state: StudyToolsState, noteId: string): StudyToolsState {
  const nextNotes = { ...state.notes };
  delete nextNotes[noteId];
  return { ...state, notes: nextNotes };
}

export function addPlannedExam(
  state: StudyToolsState,
  exam: Omit<PlannedExam, 'id'>
): StudyToolsState {
  const title = exam.title.trim();
  if (!title || !exam.dateIso) return state;
  const newItem: PlannedExam = {
    ...exam,
    title,
    id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  const nextList = [...state.plannedExams, newItem].sort((a, b) =>
    a.dateIso.localeCompare(b.dateIso)
  );
  return { ...state, plannedExams: nextList };
}

export function removePlannedExam(state: StudyToolsState, examId: string): StudyToolsState {
  return {
    ...state,
    plannedExams: state.plannedExams.filter((e) => e.id !== examId),
  };
}

export function computeDaysRemaining(dateIso: string, todayIso?: string): number {
  const baseStr = todayIso ?? new Date().toISOString().slice(0, 10);
  const [ty, tm, td] = baseStr.split('-').map(Number);
  const [ey, em, ed] = dateIso.split('-').map(Number);
  if (!ty || !ey) return 0;
  const tUtc = Date.UTC(ty, (tm || 1) - 1, td || 1);
  const eUtc = Date.UTC(ey, (em || 1) - 1, ed || 1);
  return Math.round((eUtc - tUtc) / (1000 * 60 * 60 * 24));
}

export function getRecommendedTopicsForExam(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  completedLessons: Record<string, boolean>,
  maxSuggestions = 4,
  lang: 'es' | 'en' = 'es'
): { pendingBranches: CourseBranch[]; completedCount: number; totalCount: number } {
  const subjects = getCurriculumForLevel(levelId, lang);
  const subj = subjects.find((s) => s.id === subjectId) ?? subjects[0];
  if (!subj) {
    return { pendingBranches: [], completedCount: 0, totalCount: 0 };
  }
  const totalCount = subj.branches.length;
  const completedCount = subj.branches.filter((b) => isBranchCompleted(b, completedLessons)).length;
  const pendingBranches = subj.branches
    .filter((b) => !isBranchCompleted(b, completedLessons))
    .slice(0, maxSuggestions);
  return { pendingBranches, completedCount, totalCount };
}

export interface SimulacroGradeResult {
  score: number;
  maxScore: number;
  normalizedOutOf10: number;
  gradeLabel: string;
  passed: boolean;
}

export function computeSimulacroScore(
  exercises: { id: string; points: number }[],
  selfGrades: Record<string, number>, // 0, 0.25, 0.5, 0.75, 1
  lang: 'es' | 'en' = 'es'
): SimulacroGradeResult {
  const isEn = lang === 'en';
  const maxScore = exercises.reduce((acc, ex) => acc + ex.points, 0) || 10;
  const rawScore = exercises.reduce((acc, ex) => {
    const ratio = Math.max(0, Math.min(1, selfGrades[ex.id] ?? 0));
    return acc + ex.points * ratio;
  }, 0);
  const normalizedOutOf10 = Math.round((rawScore / maxScore) * 100) / 10;
  let gradeLabel = isEn ? 'Needs review' : 'Necesita repaso';
  if (normalizedOutOf10 >= 9) gradeLabel = isEn ? 'Outstanding' : 'Sobresaliente';
  else if (normalizedOutOf10 >= 7) gradeLabel = isEn ? 'Very Good' : 'Notable';
  else if (normalizedOutOf10 >= 6) gradeLabel = isEn ? 'Good' : 'Bien';
  else if (normalizedOutOf10 >= 5) gradeLabel = isEn ? 'Pass' : 'Suficiente';

  return {
    score: Math.round(rawScore * 100) / 100,
    maxScore: Math.round(maxScore * 100) / 100,
    normalizedOutOf10,
    gradeLabel,
    passed: normalizedOutOf10 >= 5,
  };
}
