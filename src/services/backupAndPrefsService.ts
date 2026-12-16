import { ALL_SUBJECT_IDS, type AcademicLevelId, type SubjectId, type UserAccount, type UserProgress } from '../types';
import type { StudyToolsState } from './studyToolsService';
import type { IssuedCertificate } from './certificatesService';
import { sanitizeCertificates } from './certificatesService';
import { createDefaultProgress } from '../engine/progress';

export interface AccessibilityPrefs {
  highContrast: boolean;
  highReadability: boolean;
}

export interface CreatorProfileLinks {
  creatorName: string;
  role: string;
  websiteUrl: string;
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export const A11Y_STORAGE_KEY = 'kinetia_a11y_v1';
export const CREATOR_LINKS_STORAGE_KEY = 'kinetia_creator_links_v1';

export const DEFAULT_A11Y_PREFS: AccessibilityPrefs = {
  highContrast: false,
  highReadability: false,
};

export const DEFAULT_CREATOR_LINKS: CreatorProfileLinks = {
  creatorName: 'DeltaV Labs',
  role: 'Ingeniería Full-Stack · Educación STEM Interactiva',
  websiteUrl: 'https://delta-v-labs.vercel.app/',
  contactEmail: 'deltavlabs.dev@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/company/deltav-labs',
  githubUrl: 'https://github.com/deltavlabs',
};

const LEGACY_CREATOR_NAME = 'Equipo & Creador de Kinetia';

function sanitizeContactEmail(raw: string, fallback: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return trimmed.slice(0, 120);
  }
  return fallback;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Only allows safe http(s) URLs — rejects javascript: or malformed schemes */
export function sanitizeExternalUrl(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function loadAccessibilityPrefs(): AccessibilityPrefs {
  if (typeof window === 'undefined') return { ...DEFAULT_A11Y_PREFS };
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_A11Y_PREFS };
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return { ...DEFAULT_A11Y_PREFS };
    return {
      highContrast: Boolean(parsed.highContrast),
      highReadability: Boolean(parsed.highReadability),
    };
  } catch {
    return { ...DEFAULT_A11Y_PREFS };
  }
}

export function saveAccessibilityPrefs(prefs: AccessibilityPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function applyAccessibilityClasses(prefs: AccessibilityPrefs): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('a11y-high-contrast', prefs.highContrast);
  root.classList.toggle('a11y-high-readability', prefs.highReadability);
}

export function loadCreatorLinks(): CreatorProfileLinks {
  if (typeof window === 'undefined') return { ...DEFAULT_CREATOR_LINKS };
  try {
    const raw = window.localStorage.getItem(CREATOR_LINKS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CREATOR_LINKS };
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return { ...DEFAULT_CREATOR_LINKS };
    const rawName = typeof parsed.creatorName === 'string' ? parsed.creatorName.trim() : '';
    const creatorName =
      !rawName || rawName === LEGACY_CREATOR_NAME
        ? DEFAULT_CREATOR_LINKS.creatorName
        : rawName.slice(0, 80);
    return {
      creatorName,
      role:
        typeof parsed.role === 'string' && parsed.role.trim()
          ? parsed.role.trim().slice(0, 100)
          : DEFAULT_CREATOR_LINKS.role,
      websiteUrl: sanitizeExternalUrl(
        typeof parsed.websiteUrl === 'string' ? parsed.websiteUrl : '',
        DEFAULT_CREATOR_LINKS.websiteUrl
      ),
      contactEmail: sanitizeContactEmail(
        typeof parsed.contactEmail === 'string' ? parsed.contactEmail : '',
        DEFAULT_CREATOR_LINKS.contactEmail
      ),
      linkedinUrl: sanitizeExternalUrl(
        typeof parsed.linkedinUrl === 'string' ? parsed.linkedinUrl : '',
        DEFAULT_CREATOR_LINKS.linkedinUrl
      ),
      githubUrl: sanitizeExternalUrl(
        typeof parsed.githubUrl === 'string' ? parsed.githubUrl : '',
        DEFAULT_CREATOR_LINKS.githubUrl
      ),
    };
  } catch {
    return { ...DEFAULT_CREATOR_LINKS };
  }
}

export function saveCreatorLinks(links: CreatorProfileLinks): CreatorProfileLinks {
  const sanitized: CreatorProfileLinks = {
    creatorName: links.creatorName.trim().slice(0, 80) || DEFAULT_CREATOR_LINKS.creatorName,
    role: links.role.trim().slice(0, 100) || DEFAULT_CREATOR_LINKS.role,
    websiteUrl: sanitizeExternalUrl(links.websiteUrl, DEFAULT_CREATOR_LINKS.websiteUrl),
    contactEmail: sanitizeContactEmail(links.contactEmail, DEFAULT_CREATOR_LINKS.contactEmail),
    linkedinUrl: sanitizeExternalUrl(links.linkedinUrl, DEFAULT_CREATOR_LINKS.linkedinUrl),
    githubUrl: sanitizeExternalUrl(links.githubUrl, DEFAULT_CREATOR_LINKS.githubUrl),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CREATOR_LINKS_STORAGE_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore quota errors
    }
  }
  return sanitized;
}

export interface KinetiaBackupPayload {
  schema: 'kinetia-backup-v1';
  exportedAt: string;
  progress: UserProgress;
  studyTools: StudyToolsState;
  certificates: IssuedCertificate[];
  a11y: AccessibilityPrefs;
  accountDisplayName?: string;
}

export function buildBackupPayload(params: {
  progress: UserProgress;
  studyTools: StudyToolsState;
  certificates: IssuedCertificate[];
  a11y: AccessibilityPrefs;
  account: UserAccount;
}): KinetiaBackupPayload {
  return {
    schema: 'kinetia-backup-v1',
    exportedAt: new Date().toISOString(),
    progress: params.progress,
    studyTools: params.studyTools,
    certificates: params.certificates,
    a11y: params.a11y,
    accountDisplayName: params.account.displayName,
  };
}

function safeNonNegNum(val: unknown, fallback = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? val : fallback;
}

function sanitizeBoolMap(raw: unknown): Record<string, boolean> {
  if (!isPlainObject(raw)) return {};
  const res: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === 'boolean') res[k] = v;
  }
  return res;
}

export function parseAndValidateBackupJson(
  jsonText: string
): { ok: true; data: KinetiaBackupPayload } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'invalid_json' };
  }

  if (!isPlainObject(parsed) || parsed.schema !== 'kinetia-backup-v1' || !isPlainObject(parsed.progress)) {
    return { ok: false, error: 'invalid_schema' };
  }

  const p = parsed.progress;
  const validLevels: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
  const level: AcademicLevelId = validLevels.includes(p.academicLevel as AcademicLevelId)
    ? (p.academicLevel as AcademicLevelId)
    : 'secundaria';
  const rawSubjXp = isPlainObject(p.subjectXp) ? p.subjectXp : {};

  const progress: UserProgress = {
    ...createDefaultProgress(p.theme === 'dark' ? 'dark' : 'light', level),
    xp: safeNonNegNum(p.xp, 0),
    coins: safeNonNegNum(p.coins, 0),
    streakDays: safeNonNegNum(p.streakDays, 0),
    lastActiveDate: typeof p.lastActiveDate === 'string' ? p.lastActiveDate : null,
    dailyQuizCompletedDate: typeof p.dailyQuizCompletedDate === 'string' ? p.dailyQuizCompletedDate : null,
    completedLevels: sanitizeBoolMap(p.completedLevels),
    completedLessons: sanitizeBoolMap(p.completedLessons),
    subjectXp: {
      matematicas: safeNonNegNum(rawSubjXp.matematicas, 0),
      fisica: safeNonNegNum(rawSubjXp.fisica, 0),
      quimica: safeNonNegNum(rawSubjXp.quimica, 0),
      ingenieria: safeNonNegNum(rawSubjXp.ingenieria, 0),
      computer_science: safeNonNegNum(rawSubjXp.computer_science, 0),
      electronics: safeNonNegNum(rawSubjXp.electronics, 0),
      aerospace: safeNonNegNum(rawSubjXp.aerospace, 0),
      data_science: safeNonNegNum(rawSubjXp.data_science, 0),
    },
    quizBestScore: safeNonNegNum(p.quizBestScore, 0),
    quizTotalPlayed: safeNonNegNum(p.quizTotalPlayed, 0),
    blitzBestScore: safeNonNegNum(p.blitzBestScore, 0),
    unlockedBadges: Array.isArray(p.unlockedBadges)
      ? p.unlockedBadges.filter((b): b is string => typeof b === 'string')
      : [],
    triviaCharacters: Array.isArray(p.triviaCharacters)
      ? p.triviaCharacters.filter((c): c is SubjectId => ALL_SUBJECT_IDS.includes(c as SubjectId))
      : [],
  };

  const st = isPlainObject(parsed.studyTools) ? parsed.studyTools : {};
  const favorites: StudyToolsState['favorites'] = {};
  if (isPlainObject(st.favorites)) {
    for (const [k, v] of Object.entries(st.favorites)) {
      if (isPlainObject(v) && typeof v.title === 'string' && typeof v.targetId === 'string') {
        favorites[k] = {
          id: typeof v.id === 'string' ? v.id : k,
          kind: v.kind === 'exam' ? 'exam' : 'lesson',
          targetId: v.targetId,
          title: v.title,
          subtitle: typeof v.subtitle === 'string' ? v.subtitle : '',
          addedAt: typeof v.addedAt === 'string' ? v.addedAt : new Date().toISOString(),
        };
      }
    }
  }

  const notes: StudyToolsState['notes'] = {};
  if (isPlainObject(st.notes)) {
    for (const [k, v] of Object.entries(st.notes)) {
      if (isPlainObject(v) && typeof v.content === 'string' && typeof v.targetId === 'string') {
        notes[k] = {
          id: typeof v.id === 'string' ? v.id : k,
          kind: v.kind === 'exam' ? 'exam' : 'lesson',
          targetId: v.targetId,
          title: typeof v.title === 'string' ? v.title : v.targetId,
          content: v.content,
          updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : new Date().toISOString(),
        };
      }
    }
  }

  const plannedExams: StudyToolsState['plannedExams'] = [];
  if (Array.isArray(st.plannedExams)) {
    for (const ex of st.plannedExams) {
      const dateStr =
        isPlainObject(ex) && typeof ex.dateIso === 'string'
          ? ex.dateIso
          : isPlainObject(ex) && typeof ex.examDate === 'string'
          ? ex.examDate
          : null;
      if (isPlainObject(ex) && typeof ex.id === 'string' && typeof ex.title === 'string' && dateStr) {
        plannedExams.push({
          id: ex.id,
          title: ex.title,
          subjectId: ALL_SUBJECT_IDS.includes(ex.subjectId as SubjectId)
            ? (ex.subjectId as SubjectId)
            : 'fisica',
          levelId: validLevels.includes(ex.levelId as AcademicLevelId)
            ? (ex.levelId as AcademicLevelId)
            : level,
          dateIso: dateStr,
        });
      }
    }
  }

  const a11yRaw = isPlainObject(parsed.a11y) ? parsed.a11y : {};
  const a11y: AccessibilityPrefs = {
    highContrast: Boolean(a11yRaw.highContrast),
    highReadability: Boolean(a11yRaw.highReadability),
  };

  return {
    ok: true,
    data: {
      schema: 'kinetia-backup-v1',
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      progress,
      studyTools: { favorites, notes, plannedExams },
      certificates: sanitizeCertificates(parsed.certificates),
      a11y,
      accountDisplayName:
        typeof parsed.accountDisplayName === 'string' ? parsed.accountDisplayName.trim().slice(0, 60) : undefined,
    },
  };
}
