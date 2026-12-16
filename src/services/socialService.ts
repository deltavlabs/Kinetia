import type { AvatarConfig, LeagueId, UserAccount } from '../types';
import { getSafeLocalStorage } from '../utils/safeStorage';

const SOCIAL_STATE_KEY = 'kinetia_social_v1';

export interface PlayerProfile {
  id: string;
  username: string;
  displayName: string;
  friendCode: string;
  xp: number;
  streakDays: number;
  coins: number;
  avatar: AvatarConfig;
  favoriteSubject: string;
  isCurrentUser?: boolean;
}

export interface FriendRequest {
  id: string;
  fromPlayerId: string;
  createdAt: string;
}

export interface SocialState {
  friendIds: string[];
  incomingRequests: FriendRequest[];
  sentRequestIds: string[];
}

export interface LeagueMeta {
  id: LeagueId;
  name: string;
  nameEn: string;
  minXp: number;
  description: string;
  descriptionEn: string;
}

export const LEAGUES: LeagueMeta[] = [
  {
    id: 'bronce',
    name: 'Liga Bronce',
    nameEn: 'Bronze League',
    minXp: 0,
    description: 'Primeros pasos en física e ingeniería',
    descriptionEn: 'First steps in physics and engineering',
  },
  {
    id: 'plata',
    name: 'Liga Plata',
    nameEn: 'Silver League',
    minXp: 300,
    description: 'Constancia en teoría y simuladores',
    descriptionEn: 'Consistency in theory and simulators',
  },
  {
    id: 'oro',
    name: 'Liga Oro',
    nameEn: 'Gold League',
    minXp: 800,
    description: 'Dominio avanzado en varias ramas',
    descriptionEn: 'Advanced mastery across multiple tracks',
  },
  {
    id: 'diamante',
    name: 'Liga Diamante',
    nameEn: 'Diamond League',
    minXp: 1500,
    description: 'Élite STEM de Kinetia',
    descriptionEn: 'Kinetia STEM elite',
  },
];

export function localizeSocialSubject(subject: string, lang: 'es' | 'en' = 'es'): string {
  if (lang !== 'en') return subject;
  switch (subject) {
    case 'Física':
      return 'Physics';
    case 'Ingeniería':
      return 'Engineering';
    case 'Matemáticas':
      return 'Mathematics';
    case 'Química':
      return 'Chemistry';
    default:
      return subject;
  }
}

export function localizeRequestTime(createdAt: string, lang: 'es' | 'en' = 'es'): string {
  if (lang !== 'en') return createdAt;
  if (createdAt === 'Hace 2 h') return '2h ago';
  if (createdAt === 'Ayer') return 'Yesterday';
  return createdAt;
}

export function getLeagueForXp(xp: number): LeagueMeta {
  let current = LEAGUES[0];
  for (const l of LEAGUES) {
    if (xp >= l.minXp) current = l;
  }
  return current;
}

/** Realistic seeded global learners (structured for drop-in Firestore/Supabase replacement) */
export const GLOBAL_PLAYERS_SEED: PlayerProfile[] = [
  { id: 'p_01', username: 'valeria_orbital', displayName: 'Valeria Méndez', friendCode: 'KIN-8841', xp: 2420, streakDays: 29, coins: 980, avatar: { color: 'indigo', icon: 'rocket' }, favoriteSubject: 'Física' },
  { id: 'p_02', username: 'diego_ohm', displayName: 'Diego Castillo', friendCode: 'KIN-7310', xp: 1960, streakDays: 18, coins: 760, avatar: { color: 'amber', icon: 'bolt' }, favoriteSubject: 'Ingeniería' },
  { id: 'p_03', username: 'clara_fourier', displayName: 'Clara Morales', friendCode: 'KIN-6294', xp: 1680, streakDays: 22, coins: 690, avatar: { color: 'emerald', icon: 'wave' }, favoriteSubject: 'Matemáticas' },
  { id: 'p_04', username: 'mateo_truss', displayName: 'Mateo Herrera', friendCode: 'KIN-5108', xp: 1390, streakDays: 14, coins: 540, avatar: { color: 'rose', icon: 'compass' }, favoriteSubject: 'Ingeniería' },
  { id: 'p_05', username: 'sofia_newton', displayName: 'Sofía Vargas', friendCode: 'KIN-4492', xp: 1180, streakDays: 11, coins: 480, avatar: { color: 'sky', icon: 'orbit' }, favoriteSubject: 'Física' },
  { id: 'p_06', username: 'lucas_euler', displayName: 'Lucas Navarro', friendCode: 'KIN-3915', xp: 940, streakDays: 9, coins: 390, avatar: { color: 'violet', icon: 'atom' }, favoriteSubject: 'Matemáticas' },
  { id: 'p_07', username: 'elena_volt', displayName: 'Elena Ruiz', friendCode: 'KIN-2783', xp: 820, streakDays: 7, coins: 330, avatar: { color: 'amber', icon: 'bolt' }, favoriteSubject: 'Ingeniería' },
  { id: 'p_08', username: 'pablo_vector', displayName: 'Pablo Giménez', friendCode: 'KIN-9124', xp: 670, streakDays: 6, coins: 270, avatar: { color: 'emerald', icon: 'wave' }, favoriteSubject: 'Matemáticas' },
  { id: 'p_09', username: 'nora_kepler', displayName: 'Nora Ibáñez', friendCode: 'KIN-5531', xp: 520, streakDays: 5, coins: 220, avatar: { color: 'sky', icon: 'rocket' }, favoriteSubject: 'Física' },
  { id: 'p_10', username: 'hugo_tesla', displayName: 'Hugo Serrano', friendCode: 'KIN-4019', xp: 410, streakDays: 4, coins: 185, avatar: { color: 'indigo', icon: 'bolt' }, favoriteSubject: 'Ingeniería' },
  { id: 'p_11', username: 'martina_sin', displayName: 'Martina Gil', friendCode: 'KIN-3306', xp: 340, streakDays: 3, coins: 150, avatar: { color: 'violet', icon: 'wave' }, favoriteSubject: 'Matemáticas' },
  { id: 'p_12', username: 'alex_gauss', displayName: 'Álex Romero', friendCode: 'KIN-2190', xp: 245, streakDays: 3, coins: 115, avatar: { color: 'rose', icon: 'atom' }, favoriteSubject: 'Física' },
  { id: 'p_13', username: 'ines_palanca', displayName: 'Inés Delgado', friendCode: 'KIN-1874', xp: 175, streakDays: 2, coins: 90, avatar: { color: 'emerald', icon: 'compass' }, favoriteSubject: 'Ingeniería' },
  { id: 'p_14', username: 'javi_quantum', displayName: 'Javi Ortega', friendCode: 'KIN-6027', xp: 110, streakDays: 2, coins: 60, avatar: { color: 'sky', icon: 'orbit' }, favoriteSubject: 'Física' },
  { id: 'p_15', username: 'alba_pi', displayName: 'Alba Cruz', friendCode: 'KIN-7745', xp: 65, streakDays: 1, coins: 35, avatar: { color: 'amber', icon: 'atom' }, favoriteSubject: 'Matemáticas' },
];

export function createDefaultSocialState(): SocialState {
  return {
    friendIds: ['p_05', 'p_09', 'p_12'], // 3 realistic starter friends
    incomingRequests: [
      { id: 'req_1', fromPlayerId: 'p_08', createdAt: 'Hace 2 h' },
      { id: 'req_2', fromPlayerId: 'p_13', createdAt: 'Ayer' },
    ],
    sentRequestIds: [],
  };
}

export function loadSocialState(storage?: Storage): SocialState {
  const store = getSafeLocalStorage(storage);
  if (!store) return createDefaultSocialState();
  try {
    const raw = store.getItem(SOCIAL_STATE_KEY);
    if (!raw) return createDefaultSocialState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return createDefaultSocialState();
    }
    return {
      friendIds: Array.isArray(parsed.friendIds)
        ? parsed.friendIds.filter((id: unknown): id is string => typeof id === 'string')
        : ['p_05', 'p_09', 'p_12'],
      incomingRequests: Array.isArray(parsed.incomingRequests)
        ? parsed.incomingRequests.filter(
            (r: unknown): r is FriendRequest =>
              Boolean(r) &&
              typeof r === 'object' &&
              typeof (r as FriendRequest).id === 'string' &&
              typeof (r as FriendRequest).fromPlayerId === 'string' &&
              typeof (r as FriendRequest).createdAt === 'string'
          )
        : [],
      sentRequestIds: Array.isArray(parsed.sentRequestIds)
        ? parsed.sentRequestIds.filter((id: unknown): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return createDefaultSocialState();
  }
}

export function saveSocialState(state: SocialState, storage?: Storage): void {
  const store = getSafeLocalStorage(storage);
  if (!store) return;
  try {
    store.setItem(SOCIAL_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function buildCurrentUserPlayer(
  account: UserAccount,
  xp: number,
  streakDays: number,
  coins: number
): PlayerProfile {
  return {
    id: account.id,
    username: account.username,
    displayName: account.displayName,
    friendCode: account.friendCode,
    xp,
    streakDays,
    coins,
    avatar: account.avatar,
    favoriteSubject: 'STEM',
    isCurrentUser: true,
  };
}

export function getGlobalLeaderboard(
  currentUser: PlayerProfile,
  leagueFilter: LeagueId | 'all' = 'all',
  playersPool: PlayerProfile[] = GLOBAL_PLAYERS_SEED
): PlayerProfile[] {
  const combined = [...playersPool.filter((p) => p.id !== currentUser.id), currentUser].sort(
    (a, b) => b.xp - a.xp
  );
  if (leagueFilter === 'all') return combined;
  return combined.filter((p) => getLeagueForXp(p.xp).id === leagueFilter);
}

export function getFriendsLeaderboard(
  currentUser: PlayerProfile,
  socialState: SocialState,
  playersPool: PlayerProfile[] = GLOBAL_PLAYERS_SEED
): PlayerProfile[] {
  const friendSet = new Set(socialState.friendIds);
  const friends = playersPool.filter((p) => friendSet.has(p.id) && p.id !== currentUser.id);
  return [...friends, currentUser].sort((a, b) => b.xp - a.xp);
}

export function acceptFriendRequest(state: SocialState, requestId: string): SocialState {
  const req = state.incomingRequests.find((r) => r.id === requestId);
  if (!req) return state;
  const friendIds = state.friendIds.includes(req.fromPlayerId)
    ? state.friendIds
    : [...state.friendIds, req.fromPlayerId];
  return {
    ...state,
    friendIds,
    incomingRequests: state.incomingRequests.filter((r) => r.id !== requestId),
  };
}

export function declineFriendRequest(state: SocialState, requestId: string): SocialState {
  return {
    ...state,
    incomingRequests: state.incomingRequests.filter((r) => r.id !== requestId),
  };
}

export function addFriendByQuery(
  state: SocialState,
  query: string,
  currentUser: UserAccount,
  lang: 'es' | 'en' = 'es'
): { ok: true; state: SocialState; addedPlayer: PlayerProfile } | { ok: false; error: string } {
  const isEn = lang === 'en';
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      ok: false,
      error: isEn
        ? 'Enter a username or KIN-XXXX friend code.'
        : 'Escribe un nombre de usuario o código KIN-XXXX.',
    };
  }
  if (q === currentUser.username.toLowerCase() || q === currentUser.friendCode.toLowerCase()) {
    return {
      ok: false,
      error: isEn
        ? 'That is your own username or friend code.'
        : 'Ese es tu propio usuario o código de amigo.',
    };
  }

  const found = GLOBAL_PLAYERS_SEED.find(
    (p) =>
      p.username.toLowerCase() === q ||
      p.friendCode.toLowerCase() === q ||
      p.displayName.toLowerCase().includes(q)
  );

  if (!found) {
    return {
      ok: false,
      error: isEn
        ? 'We could not find that user. Try "diego_ohm", "clara_fourier", or a KIN-XXXX code.'
        : 'No encontramos ese usuario. Prueba con "diego_ohm", "clara_fourier" o un código KIN-XXXX.',
    };
  }

  if (state.friendIds.includes(found.id)) {
    return {
      ok: false,
      error: isEn
        ? `${found.displayName} is already on your friends list.`
        : `${found.displayName} ya está en tu lista de amigos.`,
    };
  }

  return {
    ok: true,
    addedPlayer: found,
    state: {
      ...state,
      friendIds: [...state.friendIds, found.id],
      incomingRequests: state.incomingRequests.filter((r) => r.fromPlayerId !== found.id),
    },
  };
}

export function removeFriend(state: SocialState, playerId: string): SocialState {
  return {
    ...state,
    friendIds: state.friendIds.filter((id) => id !== playerId),
  };
}
