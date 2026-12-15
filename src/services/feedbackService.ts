/**
 * Feedback & Bug Report Inbox service.
 * Writes reports to Cloud Firestore (`feedback` collection) + localStorage mirror
 * so admin (deltavlabs.dev@gmail.com) can review and resolve them in AdminDashboardView.
 */

import { collection, doc, getDocs, orderBy, query, setDoc, updateDoc } from 'firebase/firestore';
import { getFirebaseDb } from './firebaseConfig';

const FEEDBACK_STORAGE_KEY = 'kinetia_feedback_reports_v1';

export type FeedbackCategory = 'bug' | 'suggestion' | 'content';
export type FeedbackStatus = 'open' | 'resolved';

export interface FeedbackReport {
  id: string;
  type: FeedbackCategory;
  message: string;
  email?: string;
  status: FeedbackStatus;
  createdAt: string;
  userUid?: string;
  userName?: string;
  route?: string;
}

export function loadLocalFeedbackReports(): FeedbackReport[] {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as FeedbackReport[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function saveLocalFeedbackReports(items: FeedbackReport[]): void {
  try {
    window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // ignore storage errors
  }
}

export async function submitFeedbackReport(input: {
  type: FeedbackCategory;
  message: string;
  email?: string;
  userUid?: string;
  userName?: string;
  route?: string;
}): Promise<FeedbackReport> {
  const report: FeedbackReport = {
    id: `fb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type: input.type,
    message: input.message.trim(),
    email: input.email?.trim() || undefined,
    status: 'open',
    createdAt: new Date().toISOString(),
    userUid: input.userUid,
    userName: input.userName,
    route: input.route,
  };

  // Save locally first so offline/guest works instantly
  const prev = loadLocalFeedbackReports();
  saveLocalFeedbackReports([report, ...prev]);

  // Persist to Cloud Firestore `feedback` collection
  try {
    const db = getFirebaseDb();
    if (db) {
      await setDoc(doc(db, 'feedback', report.id), {
        ...report,
        email: report.email ?? null,
        userUid: report.userUid ?? null,
        userName: report.userName ?? null,
        route: report.route ?? null,
      });
    }
  } catch {
    // Non-fatal fallback if offline or Firestore rules reject anonymous write
  }

  return report;
}

export async function fetchAllFeedbackReports(): Promise<FeedbackReport[]> {
  const local = loadLocalFeedbackReports();
  try {
    const db = getFirebaseDb();
    if (!db) return local;
    const snap = await getDocs(query(collection(db, 'feedback'), orderBy('createdAt', 'desc')));
    const cloud: FeedbackReport[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Partial<FeedbackReport>;
      if (data.message) {
        cloud.push({
          id: data.id || docSnap.id,
          type: (data.type as FeedbackCategory) || 'suggestion',
          message: data.message,
          email: data.email || undefined,
          status: (data.status as FeedbackStatus) || 'open',
          createdAt: data.createdAt || new Date().toISOString(),
          userUid: data.userUid || undefined,
          userName: data.userName || undefined,
          route: data.route || undefined,
        });
      }
    });
    // Merge unique by ID (cloud wins on status)
    const map = new Map<string, FeedbackReport>();
    for (const item of local) map.set(item.id, item);
    for (const item of cloud) map.set(item.id, item);
    const merged = Array.from(map.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    saveLocalFeedbackReports(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function updateFeedbackReportStatus(
  reportId: string,
  status: FeedbackStatus
): Promise<FeedbackReport[]> {
  const local = loadLocalFeedbackReports().map((r) =>
    r.id === reportId ? { ...r, status } : r
  );
  saveLocalFeedbackReports(local);

  try {
    const db = getFirebaseDb();
    if (db) {
      await updateDoc(doc(db, 'feedback', reportId), { status });
    }
  } catch {
    // non-fatal
  }
  return local;
}
