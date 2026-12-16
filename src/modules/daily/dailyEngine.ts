/**
 * Pure deterministic engine for Kinetia Daily (Wordle-style 5-question STEM challenge).
 * Every user worldwide gets the exact same 5 cross-subject questions for a given YYYY-MM-DD date.
 */

import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseDb } from '../../services/firebaseConfig';
import { pickDeterministicQuestions, type QuestionBankItem } from '../../data/curriculum';

const DAILY_STORAGE_KEY = 'kinetia_daily_challenge_v1';
const EPOCH_DATE_MS = Date.UTC(2026, 0, 1); // Kinetia Daily #1 = 2026-01-01

export interface DailyCompletionRecord {
  dateIso: string; // YYYY-MM-DD
  puzzleNumber: number;
  results: boolean[]; // length 5
  score: number; // 0..5
  completedAt: string;
}

export interface DailyChallengeStorage {
  streak: number;
  bestStreak: number;
  lastCompletedDate: string | null;
  history: Record<string, DailyCompletionRecord>;
}

export function getTodayDateIso(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateIso(dateIso: string): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getDailyPuzzleNumber(dateIso: string): number {
  const [y, m, d] = dateIso.split('-').map(Number);
  const utc = Date.UTC(y, m - 1, d);
  const diffDays = Math.floor((utc - EPOCH_DATE_MS) / 86_400_000);
  return Math.max(1, diffDays + 1);
}

export function getDailyQuestions(
  dateIso: string,
  lang: 'es' | 'en' = 'es'
): QuestionBankItem[] {
  return pickDeterministicQuestions(`kinetia-daily-${dateIso}`, 5, {
    crossSubject: true,
    lang,
  });
}

export function buildDailyShareText(
  puzzleNumber: number,
  results: boolean[],
  streak: number,
  lang: 'es' | 'en' = 'es'
): string {
  const squares = results.map((ok) => (ok ? '🟩' : '🟥')).join('');
  const score = results.filter(Boolean).length;
  const streakLabel =
    streak > 1 ? (lang === 'en' ? ` · ${streak}d Streak` : ` · Racha ${streak}d`) : '';
  return `Kinetia Daily #${puzzleNumber} ${squares} 🔥 ${score}/${results.length}${streakLabel} — https://kinetia-edu.vercel.app`;
}

export function loadDailyStorage(): DailyChallengeStorage {
  try {
    const raw = window.localStorage.getItem(DAILY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DailyChallengeStorage;
      if (parsed && typeof parsed === 'object' && parsed.history) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    streak: 0,
    bestStreak: 0,
    lastCompletedDate: null,
    history: {},
  };
}

export function recordDailyCompletion(
  prev: DailyChallengeStorage,
  dateIso: string,
  results: boolean[]
): DailyChallengeStorage {
  const score = results.filter(Boolean).length;
  const puzzleNumber = getDailyPuzzleNumber(dateIso);
  const alreadyDone = Boolean(prev.history[dateIso]);
  const yesterday = getYesterdayDateIso(dateIso);

  let nextStreak = prev.streak;
  if (!alreadyDone) {
    if (prev.lastCompletedDate === yesterday) {
      nextStreak = prev.streak + 1;
    } else {
      nextStreak = 1;
    }
  }

  const nextState: DailyChallengeStorage = {
    streak: nextStreak,
    bestStreak: Math.max(prev.bestStreak, nextStreak),
    lastCompletedDate: dateIso,
    history: {
      ...prev.history,
      [dateIso]: {
        dateIso,
        puzzleNumber,
        results,
        score,
        completedAt: new Date().toISOString(),
      },
    },
  };

  try {
    window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // ignore storage quota
  }

  return nextState;
}

export async function syncDailyStateToCloud(
  uid: string | null | undefined,
  state: DailyChallengeStorage
): Promise<void> {
  if (!uid || uid.startsWith('guest_')) return;
  try {
    const db = getFirebaseDb();
    if (!db) return;
    await setDoc(
      doc(db, 'users', uid, 'meta', 'daily_challenge'),
      { ...state, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  } catch {
    // non-fatal offline fallback
  }
}

export async function loadDailyStateFromCloud(
  uid: string | null | undefined
): Promise<DailyChallengeStorage | null> {
  if (!uid || uid.startsWith('guest_')) return null;
  try {
    const db = getFirebaseDb();
    if (!db) return null;
    const snap = await getDoc(doc(db, 'users', uid, 'meta', 'daily_challenge'));
    if (!snap.exists()) return null;
    const data = snap.data() as DailyChallengeStorage;
    if (data && data.history) return data;
    return null;
  } catch {
    return null;
  }
}
