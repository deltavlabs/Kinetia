import { CURRICULUM_BY_LEVEL } from '../data/curriculum';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { OFFICIAL_EXAMS } from '../data/examenes';
import { QUIZ_BANK } from '../engine/quiz';
import { BADGES, MODULES_META } from '../engine/progress';
import { GLOBAL_PLAYERS_SEED, type PlayerProfile } from './socialService';
import type { AcademicLevelId, SubjectId, UserProgress } from '../types';

export const ANNOUNCEMENT_STORAGE_KEY = 'kinetia_announcement_v1';
export const ADMIN_PLAYERS_STORAGE_KEY = 'kinetia_admin_players_v1';
export const UNLOCKED_SHOP_STORAGE_KEY = 'kinetia_shop_themes_v1';

export type AnnouncementTone = 'info' | 'success' | 'warning';

export interface GlobalAnnouncement {
  active: boolean;
  message: string;
  tone: AnnouncementTone;
  updatedAt: string;
}

export const SHOP_THEMES = [
  { id: 'theme_classic', name: 'Kinetia Clásico', cost: 0 },
  { id: 'theme_nebula', name: 'Nebulosa Cuántica', cost: 250 },
  { id: 'theme_blueprint', name: 'Plano de Ingeniería', cost: 400 },
  { id: 'theme_solar', name: 'Órbita Solar', cost: 600 },
  { id: 'theme_cyber', name: 'Laboratorio Neon', cost: 850 },
] as const;

export function createDefaultAnnouncement(): GlobalAnnouncement {
  return {
    active: false,
    message: '',
    tone: 'info',
    updatedAt: new Date().toISOString(),
  };
}

export function loadGlobalAnnouncement(storage?: Storage): GlobalAnnouncement {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return createDefaultAnnouncement();
  try {
    const raw = store.getItem(ANNOUNCEMENT_STORAGE_KEY);
    if (!raw) return createDefaultAnnouncement();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return createDefaultAnnouncement();
    }
    const tone: AnnouncementTone =
      parsed.tone === 'success' || parsed.tone === 'warning' ? parsed.tone : 'info';
    return {
      active: Boolean(parsed.active),
      message: typeof parsed.message === 'string' ? parsed.message.slice(0, 240) : '',
      tone,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return createDefaultAnnouncement();
  }
}

export function saveGlobalAnnouncement(
  announcement: GlobalAnnouncement,
  storage?: Storage
): GlobalAnnouncement {
  const clean: GlobalAnnouncement = {
    active: Boolean(announcement.active) && announcement.message.trim().length > 0,
    message: announcement.message.trim().slice(0, 240),
    tone: announcement.tone,
    updatedAt: new Date().toISOString(),
  };
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (store) {
    try {
      store.setItem(ANNOUNCEMENT_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore quota errors
    }
  }
  return clean;
}

export function loadUnlockedShopThemes(storage?: Storage): string[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return ['theme_classic'];
  try {
    const raw = store.getItem(UNLOCKED_SHOP_STORAGE_KEY);
    if (!raw) return ['theme_classic'];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return ['theme_classic'];
    const valid = parsed.filter((id): id is string => typeof id === 'string');
    return valid.length > 0 ? valid : ['theme_classic'];
  } catch {
    return ['theme_classic'];
  }
}

export function saveUnlockedShopThemes(ids: string[], storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(UNLOCKED_SHOP_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // Ignore
  }
}

export function unlockAllShopThemes(storage?: Storage): string[] {
  const all = SHOP_THEMES.map((t) => t.id);
  saveUnlockedShopThemes(all, storage);
  return all;
}

/** God Mode helper: unlock every single lesson, lab level, and badge across all 4 stages */
export function buildGodModeUnlockedProgress(current: UserProgress): UserProgress {
  const completedLessons: Record<string, boolean> = { ...current.completedLessons };
  for (const lvl of ACADEMIC_LEVELS) {
    for (const subj of CURRICULUM_BY_LEVEL[lvl.id]) {
      for (const br of subj.branches) {
        for (const lesson of br.lessons) {
          completedLessons[lesson.id] = true;
        }
      }
    }
  }

  const completedLevels: Record<string, boolean> = { ...current.completedLevels };
  for (const mod of MODULES_META) {
    if (mod.id === 'quiz' || mod.id === 'trivia' || mod.id === 'daily' || mod.id === 'duel') continue;
    for (let i = 1; i <= mod.levelCount; i++) {
      completedLevels[`${mod.id}-${i}`] = true;
    }
  }

  return {
    ...current,
    completedLessons,
    completedLevels,
    subjectXp: {
      matematicas: Math.max(current.subjectXp.matematicas ?? 0, 450),
      fisica: Math.max(current.subjectXp.fisica ?? 0, 450),
      quimica: Math.max(current.subjectXp.quimica ?? 0, 450),
      ingenieria: Math.max(current.subjectXp.ingenieria ?? 0, 450),
      computer_science: Math.max(current.subjectXp.computer_science ?? 0, 450),
      electronics: Math.max(current.subjectXp.electronics ?? 0, 450),
      aerospace: Math.max(current.subjectXp.aerospace ?? 0, 450),
      data_science: Math.max(current.subjectXp.data_science ?? 0, 450),
    },
    triviaCharacters: [
      'matematicas',
      'fisica',
      'quimica',
      'ingenieria',
      'computer_science',
      'electronics',
      'aerospace',
      'data_science',
    ],
    unlockedBadges: BADGES.map((b) => b.id),
  };
}

/** Managed global ranking players (seeded + persisted overrides so Admin can edit/delete/reset) */
export function loadManagedRankingPlayers(storage?: Storage): PlayerProfile[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return [...GLOBAL_PLAYERS_SEED];
  try {
    const raw = store.getItem(ADMIN_PLAYERS_STORAGE_KEY);
    if (!raw) return [...GLOBAL_PLAYERS_SEED];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...GLOBAL_PLAYERS_SEED];
    return parsed.filter(
      (p): p is PlayerProfile =>
        Boolean(p) &&
        typeof p === 'object' &&
        typeof p.id === 'string' &&
        typeof p.username === 'string' &&
        typeof p.xp === 'number'
    );
  } catch {
    return [...GLOBAL_PLAYERS_SEED];
  }
}

export function saveManagedRankingPlayers(players: PlayerProfile[], storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(ADMIN_PLAYERS_STORAGE_KEY, JSON.stringify(players));
  } catch {
    // Ignore
  }
}

export function updateManagedPlayerStats(
  players: PlayerProfile[],
  playerId: string,
  xp: number,
  coins: number
): PlayerProfile[] {
  const safeXp = Math.max(0, Math.round(Number.isFinite(xp) ? xp : 0));
  const safeCoins = Math.max(0, Math.round(Number.isFinite(coins) ? coins : 0));
  return players.map((p) => (p.id === playerId ? { ...p, xp: safeXp, coins: safeCoins } : p));
}

export function removeManagedPlayer(players: PlayerProfile[], playerId: string): PlayerProfile[] {
  return players.filter((p) => p.id !== playerId);
}

export function resetManagedPlayersToSeed(): PlayerProfile[] {
  return [...GLOBAL_PLAYERS_SEED];
}

export interface PlatformAnalyticsSummary {
  totalStages: number;
  totalSubjects: number;
  totalTopics: number;
  totalSubtopics: number;
  totalExams: number;
  totalQuestions: number;
}

export function computePlatformAnalytics(): PlatformAnalyticsSummary {
  let totalSubjects = 0;
  let totalTopics = 0;
  let totalSubtopics = 0;
  let lessonQuestions = 0;

  for (const lvl of ACADEMIC_LEVELS) {
    const subjects = CURRICULUM_BY_LEVEL[lvl.id];
    totalSubjects += subjects.length;
    for (const subj of subjects) {
      totalTopics += subj.branches.length;
      for (const br of subj.branches) {
        totalSubtopics += br.lessons.length;
        for (const lesson of br.lessons) {
          lessonQuestions += lesson.questions.length;
        }
      }
    }
  }

  const examProblems = OFFICIAL_EXAMS.reduce((acc, ex) => acc + ex.exercises.length, 0);

  return {
    totalStages: ACADEMIC_LEVELS.length,
    totalSubjects,
    totalTopics,
    totalSubtopics,
    totalExams: OFFICIAL_EXAMS.length,
    totalQuestions: lessonQuestions + QUIZ_BANK.length + examProblems,
  };
}

export function getAllSubjectsForStage(level: AcademicLevelId): { id: SubjectId; title: string }[] {
  return CURRICULUM_BY_LEVEL[level].map((s) => ({ id: s.id, title: s.title }));
}
