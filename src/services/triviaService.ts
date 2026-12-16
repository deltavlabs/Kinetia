import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { getFirebaseDb } from './firebaseConfig';
import type { AcademicLevelId } from '../types';
import {
  createInitialTriviaMatch,
  generateRoomCode,
  type TriviaMatchMode,
  type TriviaMatchState,
} from '../modules/trivia/triviaEngine';

const LOCAL_TRIVIA_MATCHES_KEY = 'kinetia_trivia_matches_v1';
const COLLECTION_NAME = 'trivia_matches';

export function loadLocalTriviaMatches(): TriviaMatchState[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_TRIVIA_MATCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TriviaMatchState[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalTriviaMatch(match: TriviaMatchState): TriviaMatchState[] {
  const existing = loadLocalTriviaMatches();
  const next = [match, ...existing.filter((m) => m.id !== match.id)].slice(0, 20);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_TRIVIA_MATCHES_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}

export function createLocalBotMatch(params: {
  uid: string;
  name: string;
  mode: TriviaMatchMode;
  levelId: AcademicLevelId;
  lang?: 'es' | 'en';
}): TriviaMatchState {
  const isEn = params.lang === 'en';
  const roomCode = generateRoomCode();
  const match = createInitialTriviaMatch({
    id: `bot-${Date.now()}-${roomCode}`,
    roomCode,
    kind: 'bot',
    mode: params.mode,
    levelId: params.levelId,
    host: { uid: params.uid, name: params.name },
    opponent: { uid: 'kinetia-bot', name: isEn ? 'Kinetia AI Bot' : 'Kinetia Bot IA', isBot: true },
    isPublic: false,
    lang: params.lang,
  });
  saveLocalTriviaMatch(match);
  return match;
}

interface FirestoreMatchDoc extends TriviaMatchState {
  participantUids: string[];
}

function toFirestoreDoc(match: TriviaMatchState): FirestoreMatchDoc {
  const participantUids = [match.players[0].uid];
  if (match.players[1]) participantUids.push(match.players[1].uid);
  return {
    ...match,
    participantUids,
  };
}

export async function createFriendOnlineMatch(params: {
  uid: string;
  name: string;
  mode: TriviaMatchMode;
  levelId: AcademicLevelId;
  lang?: 'es' | 'en';
}): Promise<{ match: TriviaMatchState; isCloud: boolean }> {
  const roomCode = generateRoomCode();
  const match = createInitialTriviaMatch({
    id: roomCode,
    roomCode,
    kind: 'friend',
    mode: params.mode,
    levelId: params.levelId,
    host: { uid: params.uid, name: params.name },
    opponent: null,
    isPublic: false,
    lang: params.lang,
  });

  const db = getFirebaseDb();
  if (!db) {
    saveLocalTriviaMatch(match);
    return { match, isCloud: false };
  }

  try {
    await setDoc(doc(db, COLLECTION_NAME, roomCode), toFirestoreDoc(match));
    saveLocalTriviaMatch(match);
    return { match, isCloud: true };
  } catch {
    saveLocalTriviaMatch(match);
    return { match, isCloud: false };
  }
}

export async function findOrCreateRandomOnlineMatch(params: {
  uid: string;
  name: string;
  mode: TriviaMatchMode;
  levelId: AcademicLevelId;
  lang?: 'es' | 'en';
}): Promise<{ match: TriviaMatchState; matchedImmediately: boolean; isCloud: boolean }> {
  const isEn = params.lang === 'en';
  const db = getFirebaseDb();
  if (!db) {
    // Graceful fallback to Bot if Firebase unavailable
    const botMatch = createLocalBotMatch(params);
    return { match: botMatch, matchedImmediately: true, isCloud: false };
  }

  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('status', '==', 'waiting'),
      where('isPublic', '==', true)
    );
    const snap = await getDocs(q);
    for (const d of snap.docs) {
      const candidate = d.data() as TriviaMatchState;
      if (candidate.players?.[0]?.uid && candidate.players[0].uid !== params.uid && candidate.mode === params.mode) {
        const joined: TriviaMatchState = {
          ...candidate,
          status: 'active',
          players: [
            candidate.players[0],
            {
              uid: params.uid,
              name: params.name,
              characters: [],
              correctTotal: 0,
              answeredTotal: 0,
            },
          ],
          lastEventText: isEn
            ? `${params.name} joined! ${candidate.players[0].name}’s turn.`
            : `¡${params.name} se ha unido! Turno de ${candidate.players[0].name}.`,
          updatedAt: new Date().toISOString(),
        };
        await setDoc(doc(db, COLLECTION_NAME, joined.id), toFirestoreDoc(joined), { merge: true });
        saveLocalTriviaMatch(joined);
        return { match: joined, matchedImmediately: true, isCloud: true };
      }
    }

    // No open match found -> create waiting public room
    const roomCode = generateRoomCode();
    const created = createInitialTriviaMatch({
      id: roomCode,
      roomCode,
      kind: 'random',
      mode: params.mode,
      levelId: params.levelId,
      host: { uid: params.uid, name: params.name },
      opponent: null,
      isPublic: true,
      lang: params.lang,
    });
    await setDoc(doc(db, COLLECTION_NAME, roomCode), toFirestoreDoc(created));
    saveLocalTriviaMatch(created);
    return { match: created, matchedImmediately: false, isCloud: true };
  } catch {
    const botMatch = createLocalBotMatch(params);
    return { match: botMatch, matchedImmediately: true, isCloud: false };
  }
}

export async function joinOnlineMatchByCode(
  rawCode: string,
  user: { uid: string; name: string },
  lang: 'es' | 'en' = 'es'
): Promise<{ ok: true; match: TriviaMatchState } | { ok: false; error: string }> {
  const isEn = lang === 'en';
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return {
      ok: false,
      error: isEn ? 'Enter a valid room code (e.g. KIN-4829).' : 'Introduce un código de sala válido (ej. KIN-4829).',
    };
  }

  const db = getFirebaseDb();
  if (!db) {
    return {
      ok: false,
      error: isEn ? 'Firestore is currently unavailable.' : 'Firestore no está disponible en este momento.',
    };
  }

  try {
    const ref = doc(db, COLLECTION_NAME, code);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return {
        ok: false,
        error: isEn ? `No match found with code ${code}.` : `No encontramos ninguna partida con el código ${code}.`,
      };
    }
    const existing = snap.data() as TriviaMatchState;

    // Already a participant -> resume
    if (existing.players[0]?.uid === user.uid || existing.players[1]?.uid === user.uid) {
      saveLocalTriviaMatch(existing);
      return { ok: true, match: existing };
    }

    if (existing.status !== 'waiting' || existing.players[1] !== null) {
      return {
        ok: false,
        error: isEn ? 'This match is already full or finished.' : 'Esta partida ya está llena o finalizada.',
      };
    }

    const joined: TriviaMatchState = {
      ...existing,
      status: 'active',
      players: [
        existing.players[0],
        {
          uid: user.uid,
          name: user.name,
          characters: [],
          correctTotal: 0,
          answeredTotal: 0,
        },
      ],
      lastEventText: isEn
        ? `${user.name} accepted the challenge! ${existing.players[0].name} goes first.`
        : `¡${user.name} aceptó el reto! Empieza ${existing.players[0].name}.`,
      updatedAt: new Date().toISOString(),
    };
    await setDoc(ref, toFirestoreDoc(joined), { merge: true });
    saveLocalTriviaMatch(joined);
    return { ok: true, match: joined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error
        ? err.message
        : (isEn ? 'Failed to join the room in Cloud Firestore.' : 'Error al unirte a la sala en Cloud Firestore.'),
    };
  }
}

export async function persistTriviaMatch(match: TriviaMatchState): Promise<void> {
  saveLocalTriviaMatch(match);
  if (match.kind === 'bot') return;
  const db = getFirebaseDb();
  if (!db) return;
  try {
    await setDoc(doc(db, COLLECTION_NAME, match.id), toFirestoreDoc(match), { merge: true });
  } catch {
    // Local copy already persisted
  }
}

export function subscribeToOnlineTriviaMatch(
  matchId: string,
  onUpdate: (match: TriviaMatchState) => void
): Unsubscribe {
  const db = getFirebaseDb();
  if (!db || matchId.startsWith('bot-')) {
    return () => undefined;
  }
  return onSnapshot(
    doc(db, COLLECTION_NAME, matchId),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() as TriviaMatchState;
        saveLocalTriviaMatch(data);
        onUpdate(data);
      }
    },
    () => {
      // Ignore permission/offline listener errors gracefully
    }
  );
}

export function subscribeToUserTriviaMatches(
  uid: string,
  onUpdate: (matches: TriviaMatchState[]) => void
): Unsubscribe {
  const mergeAndEmit = (cloudMatches: TriviaMatchState[]) => {
    const local = loadLocalTriviaMatches().filter(
      (m) => m.players[0]?.uid === uid || m.players[1]?.uid === uid
    );
    const byId = new Map<string, TriviaMatchState>();
    for (const m of local) byId.set(m.id, m);
    for (const m of cloudMatches) byId.set(m.id, m);
    const merged = Array.from(byId.values()).sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt)
    );
    onUpdate(merged);
  };

  mergeAndEmit([]);

  const db = getFirebaseDb();
  if (!db || uid.startsWith('guest_')) {
    return () => undefined;
  }

  const q = query(collection(db, COLLECTION_NAME), where('participantUids', 'array-contains', uid));
  return onSnapshot(
    q,
    (snap) => {
      const cloud = snap.docs.map((d) => d.data() as TriviaMatchState);
      mergeAndEmit(cloud);
    },
    () => {
      mergeAndEmit([]);
    }
  );
}

export function categorizeUserMatches(
  matches: TriviaMatchState[],
  uid: string
): {
  yourTurn: TriviaMatchState[];
  waitingOpponent: TriviaMatchState[];
  finished: TriviaMatchState[];
} {
  const yourTurn: TriviaMatchState[] = [];
  const waitingOpponent: TriviaMatchState[] = [];
  const finished: TriviaMatchState[] = [];

  for (const m of matches) {
    if (m.status === 'finished') {
      finished.push(m);
    } else if (m.status === 'active' && m.currentTurnUid === uid) {
      yourTurn.push(m);
    } else {
      waitingOpponent.push(m);
    }
  }
  return { yourTurn, waitingOpponent, finished };
}
