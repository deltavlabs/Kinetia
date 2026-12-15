import type { AcademicLevelId, SubjectId } from '../types';
import { getCurriculumForLevel, isBranchCompleted } from '../data/curriculum';
import { getAcademicLevelMeta } from '../data/academicLevels';

export type CertificateTier = 'subject' | 'stage' | 'branch';

export interface IssuedCertificate {
  /** Unique verifiable ID, e.g. CERT-2026-FIS-8492 or HON-2026-BAC-4821 */
  id: string;
  tier: CertificateTier;
  studentName: string;
  title: string;
  academicLevel: AcademicLevelId;
  subjectId?: SubjectId;
  subjectTitle?: string;
  branchTitle?: string;
  /** For Level 2 Stage Honors diplomas: breakdown of all completed subjects */
  subjectsCompleted?: string[];
  issuedAt: string; // ISO date YYYY-MM-DD
  isDemo?: boolean;
}

export const CERTIFICATES_STORAGE_KEY = 'kinetia_certificates_v1';

const SUBJECT_CODES: Record<SubjectId, string> = {
  matematicas: 'MAT',
  fisica: 'FIS',
  quimica: 'QUI',
  ingenieria: 'ING',
};

const STAGE_CODES: Record<AcademicLevelId, string> = {
  primaria: 'PRI',
  secundaria: 'ESO',
  bachillerato: 'BAC',
  universidad: 'UNI',
};

const SUBJECT_LABELS_ES: Record<SubjectId, string> = {
  matematicas: 'Matemáticas',
  fisica: 'Física',
  quimica: 'Química',
  ingenieria: 'Ingeniería',
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Deterministic 4-digit verification checksum so IDs look official and stay consistent */
export function generateCertificateId(
  tier: CertificateTier,
  year: number,
  code: string,
  seed: string
): string {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + (Math.abs(hash) % 9000);
  const prefix = tier === 'stage' ? 'HON' : 'CERT';
  return `${prefix}-${year}-${code.toUpperCase()}-${num}`;
}

export interface SubjectCompletionStats {
  subjectId: SubjectId;
  subjectTitle: string;
  completedTopics: number;
  totalTopics: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  pct: number;
  isComplete: boolean;
}

export function getSubjectCompletionStats(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  completedLessons: Record<string, boolean>
): SubjectCompletionStats {
  const subject = getCurriculumForLevel(levelId).find((s) => s.id === subjectId);
  if (!subject) {
    return {
      subjectId,
      subjectTitle: SUBJECT_LABELS_ES[subjectId],
      completedTopics: 0,
      totalTopics: 0,
      completedLessonsCount: 0,
      totalLessonsCount: 0,
      pct: 0,
      isComplete: false,
    };
  }

  let completedTopics = 0;
  let completedLessonsCount = 0;
  let totalLessonsCount = 0;

  for (const br of subject.branches) {
    if (isBranchCompleted(br, completedLessons)) {
      completedTopics += 1;
    }
    for (const lesson of br.lessons) {
      totalLessonsCount += 1;
      if (completedLessons[lesson.id]) {
        completedLessonsCount += 1;
      }
    }
  }

  const totalTopics = subject.branches.length;
  const pct = totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;
  const isComplete = totalTopics > 0 && completedTopics === totalTopics;

  return {
    subjectId,
    subjectTitle: subject.title,
    completedTopics,
    totalTopics,
    completedLessonsCount,
    totalLessonsCount,
    pct,
    isComplete,
  };
}

export interface StageCompletionStats {
  levelId: AcademicLevelId;
  completedSubjects: number;
  totalSubjects: number;
  subjectStats: SubjectCompletionStats[];
  pct: number;
  isComplete: boolean;
}

export function getStageCompletionStats(
  levelId: AcademicLevelId,
  completedLessons: Record<string, boolean>
): StageCompletionStats {
  const subjects = getCurriculumForLevel(levelId);
  const subjectStats = subjects.map((s) =>
    getSubjectCompletionStats(levelId, s.id, completedLessons)
  );
  const completedSubjects = subjectStats.filter((st) => st.isComplete).length;
  const totalSubjects = subjectStats.length;
  const totalLessons = subjectStats.reduce((sum, st) => sum + st.totalLessonsCount, 0);
  const doneLessons = subjectStats.reduce((sum, st) => sum + st.completedLessonsCount, 0);
  const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

  return {
    levelId,
    completedSubjects,
    totalSubjects,
    subjectStats,
    pct,
    isComplete: totalSubjects > 0 && completedSubjects === totalSubjects,
  };
}

function getTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Synchronizes earned Level 1 (Subject) and Level 2 (Stage Honors) certificates
 * whenever a user finishes lessons. Existing certificates keep their original ID & date.
 */
export function syncEarnedCertificates(
  existing: IssuedCertificate[],
  studentName: string,
  completedLessons: Record<string, boolean>,
  now: Date = new Date()
): { certificates: IssuedCertificate[]; newlyIssued: IssuedCertificate[] } {
  const result = [...existing];
  const newlyIssued: IssuedCertificate[] = [];
  const today = getTodayIso(now);
  const year = now.getFullYear();
  const safeName = studentName.trim() || 'Estudiante de Kinetia';

  const stages: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];

  for (const levelId of stages) {
    const stageMeta = getAcademicLevelMeta(levelId);
    const stageStats = getStageCompletionStats(levelId, completedLessons);

    // Level 1: Subject Certificate (100% of topics in a subject)
    for (const subj of stageStats.subjectStats) {
      if (!subj.isComplete) continue;
      const alreadyExists = result.some(
        (c) =>
          c.tier === 'subject' &&
          !c.isDemo &&
          c.academicLevel === levelId &&
          c.subjectId === subj.subjectId
      );
      if (!alreadyExists) {
        const id = generateCertificateId(
          'subject',
          year,
          SUBJECT_CODES[subj.subjectId],
          `${levelId}:${subj.subjectId}:${safeName}:${today}`
        );
        const cert: IssuedCertificate = {
          id,
          tier: 'subject',
          studentName: safeName,
          title: `${subj.subjectTitle} — ${stageMeta.label}`,
          academicLevel: levelId,
          subjectId: subj.subjectId,
          subjectTitle: subj.subjectTitle,
          issuedAt: today,
          isDemo: false,
        };
        result.push(cert);
        newlyIssued.push(cert);
      }
    }

    // Level 2: Stage Honors Diploma (100% of all subjects in an academic stage)
    if (stageStats.isComplete) {
      const alreadyHonors = result.some(
        (c) => c.tier === 'stage' && !c.isDemo && c.academicLevel === levelId
      );
      if (!alreadyHonors) {
        const id = generateCertificateId(
          'stage',
          year,
          STAGE_CODES[levelId],
          `honors:${levelId}:${safeName}:${today}`
        );
        const cert: IssuedCertificate = {
          id,
          tier: 'stage',
          studentName: safeName,
          title: `Diploma Completo STEM — ${stageMeta.label}`,
          academicLevel: levelId,
          subjectsCompleted: stageStats.subjectStats.map((s) => s.subjectTitle),
          issuedAt: today,
          isDemo: false,
        };
        result.push(cert);
        newlyIssued.push(cert);
      }
    }
  }

  return { certificates: result, newlyIssued };
}

/** Creates (or returns existing) verifiable demo certificate so anyone can test diplomas & the verifier */
export function createOrGetDemoCertificate(
  existing: IssuedCertificate[],
  tier: 'subject' | 'stage',
  studentName: string,
  academicLevel: AcademicLevelId,
  subjectId: SubjectId = 'fisica',
  now: Date = new Date()
): { certificate: IssuedCertificate; certificates: IssuedCertificate[] } {
  const safeName = studentName.trim() || 'Estudiante de Kinetia';
  const stageMeta = getAcademicLevelMeta(academicLevel);
  const today = getTodayIso(now);
  const year = now.getFullYear();

  const found = existing.find(
    (c) =>
      c.isDemo &&
      c.tier === tier &&
      c.academicLevel === academicLevel &&
      (tier === 'stage' || c.subjectId === subjectId)
  );

  if (found) {
    const updated: IssuedCertificate = { ...found, studentName: safeName };
    return {
      certificate: updated,
      certificates: existing.map((c) => (c.id === found.id ? updated : c)),
    };
  }

  const subjectTitle = SUBJECT_LABELS_ES[subjectId];
  const subjectsForStage = getCurriculumForLevel(academicLevel).map((s) => s.title);

  const cert: IssuedCertificate =
    tier === 'stage'
      ? {
          id: generateCertificateId(
            'stage',
            year,
            STAGE_CODES[academicLevel],
            `demo:stage:${academicLevel}`
          ),
          tier: 'stage',
          studentName: safeName,
          title: `Diploma Completo STEM — ${stageMeta.label}`,
          academicLevel,
          subjectsCompleted: subjectsForStage,
          issuedAt: today,
          isDemo: true,
        }
      : {
          id: generateCertificateId(
            'subject',
            year,
            SUBJECT_CODES[subjectId],
            `demo:subject:${academicLevel}:${subjectId}`
          ),
          tier: 'subject',
          studentName: safeName,
          title: `${subjectTitle} — ${stageMeta.label}`,
          academicLevel,
          subjectId,
          subjectTitle,
          issuedAt: today,
          isDemo: true,
        };

  return {
    certificate: cert,
    certificates: [cert, ...existing],
  };
}

export function verifyCertificateById(
  certificates: IssuedCertificate[],
  rawQuery: string
): IssuedCertificate | null {
  const normalized = rawQuery.trim().toUpperCase().replace(/\s+/g, '');
  if (!normalized) return null;
  return certificates.find((c) => c.id.toUpperCase() === normalized) ?? null;
}

/**
 * Generates an authentic LinkedIn "Add to profile -> Licenses & Certifications" deep link
 * pre-filled with course title, Kinetia organization, issue date, verification ID, and verifier URL.
 */
export function buildLinkedInCertUrl(cert: IssuedCertificate, baseUrl?: string): string {
  const parts = cert.issuedAt.split('-');
  const issueYear = parts[0] || String(new Date().getFullYear());
  const issueMonth = String(Number(parts[1] || '1'));
  const origin =
    baseUrl ||
    (typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://kinetia.edu');
  const certUrl = `${origin}#/verify`;

  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: cert.title,
    organizationName: 'Kinetia STEM Academy',
    issueYear,
    issueMonth,
    certId: cert.id,
    certUrl,
  });

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function sanitizeCertificates(raw: unknown): IssuedCertificate[] {
  if (!Array.isArray(raw)) return [];
  const validTiers: CertificateTier[] = ['subject', 'stage', 'branch'];
  const validLevels: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
  const validSubjects: SubjectId[] = ['matematicas', 'fisica', 'quimica', 'ingenieria'];

  const out: IssuedCertificate[] = [];
  const seen = new Set<string>();

  for (const item of raw) {
    if (!isPlainObject(item)) continue;
    if (typeof item.id !== 'string' || !item.id.trim() || seen.has(item.id)) continue;
    if (typeof item.title !== 'string' || !item.title.trim()) continue;
    const tier = validTiers.includes(item.tier as CertificateTier)
      ? (item.tier as CertificateTier)
      : 'subject';
    const academicLevel = validLevels.includes(item.academicLevel as AcademicLevelId)
      ? (item.academicLevel as AcademicLevelId)
      : 'secundaria';
    const subjectId =
      typeof item.subjectId === 'string' && validSubjects.includes(item.subjectId as SubjectId)
        ? (item.subjectId as SubjectId)
        : undefined;

    seen.add(item.id);
    out.push({
      id: item.id.trim(),
      tier,
      studentName: typeof item.studentName === 'string' && item.studentName.trim()
        ? item.studentName.trim()
        : 'Estudiante de Kinetia',
      title: item.title.trim(),
      academicLevel,
      subjectId,
      subjectTitle: typeof item.subjectTitle === 'string' ? item.subjectTitle : undefined,
      branchTitle: typeof item.branchTitle === 'string' ? item.branchTitle : undefined,
      subjectsCompleted: Array.isArray(item.subjectsCompleted)
        ? item.subjectsCompleted.filter((s): s is string => typeof s === 'string')
        : undefined,
      issuedAt: typeof item.issuedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.issuedAt)
        ? item.issuedAt
        : getTodayIso(),
      isDemo: Boolean(item.isDemo),
    });
  }

  return out;
}

export function loadIssuedCertificates(): IssuedCertificate[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CERTIFICATES_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeCertificates(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveIssuedCertificates(certs: IssuedCertificate[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CERTIFICATES_STORAGE_KEY, JSON.stringify(certs));
  } catch {
    // Ignore storage quota errors
  }
}
