import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { getFirebaseDb } from './firebaseConfig';
import type { UserAccount, UserProgress } from '../types';
import type { StudyToolsState } from './studyToolsService';
import type { IssuedCertificate } from './certificatesService';
import type { FailedQuestionItem } from './failedQuestionsService';
import type { DailyMissionsState } from './missionsService';
import type { GlobalAnnouncement } from './adminService';

export interface CloudUserSnapshot {
  profile?: {
    displayName: string;
    username: string;
    email: string;
    friendCode: string;
    academicLevel: UserAccount['academicLevel'];
    avatar: UserAccount['avatar'];
    provider?: UserAccount['provider'];
  };
  progress?: UserProgress;
  studyTools?: StudyToolsState;
  certificates?: IssuedCertificate[];
  failedQuestions?: FailedQuestionItem[];
  missionsState?: DailyMissionsState;
  updatedAt?: unknown;
}

/** Recursively strips `undefined` properties so Cloud Firestore writes never reject. */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

export async function loadUserCloudData(uid: string): Promise<CloudUserSnapshot | null> {
  if (!uid || uid === 'guest_local') return null;
  const firestore = getFirebaseDb();
  if (!firestore) return null;

  try {
    const snap = await getDoc(doc(firestore, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data() as CloudUserSnapshot;
    return data ?? null;
  } catch {
    return null;
  }
}

export async function saveUserCloudData(
  uid: string,
  payload: Omit<CloudUserSnapshot, 'updatedAt'>
): Promise<boolean> {
  if (!uid || uid === 'guest_local') return false;
  const firestore = getFirebaseDb();
  if (!firestore) return false;

  try {
    const clean = stripUndefined(payload);
    await setDoc(
      doc(firestore, 'users', uid),
      {
        ...clean,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch {
    return false;
  }
}

export async function loadCloudAnnouncement(): Promise<GlobalAnnouncement | null> {
  const firestore = getFirebaseDb();
  if (!firestore) return null;
  try {
    const snap = await getDoc(doc(firestore, 'platform', 'announcement'));
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<GlobalAnnouncement>;
    if (typeof data.message !== 'string') return null;
    const tone =
      data.tone === 'warning' || data.tone === 'success' || data.tone === 'info'
        ? data.tone
        : 'info';
    return {
      active: Boolean(data.active),
      message: data.message,
      tone,
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function saveCloudAnnouncement(announcement: GlobalAnnouncement): Promise<boolean> {
  const firestore = getFirebaseDb();
  if (!firestore) return false;
  try {
    await setDoc(
      doc(firestore, 'platform', 'announcement'),
      {
        active: Boolean(announcement.active),
        message: announcement.message.trim(),
        tone: announcement.tone,
        updatedAt: announcement.updatedAt || new Date().toISOString(),
        serverUpdatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch {
    return false;
  }
}
