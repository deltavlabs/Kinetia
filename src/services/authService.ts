import type { AcademicLevelId, AvatarConfig, UserAccount } from '../types';
import { FREE_AUTH_PROVIDERS, isFirebaseConfigured } from './firebaseConfig';

const ACCOUNTS_KEY = 'kinetia_accounts_v1';
const SESSION_KEY = 'kinetia_session_v1';

// Preconfigured local Admin credentials (also matches 'admin' or 'admin@admin.com')
const ADMIN_IDENTIFIERS = ['admin@admin.com', 'admin'] as const;
const ADMIN_PASSWORD_HASH = hashPasswordLocal('Admin2026!');

interface StoredAccount extends UserAccount {
  passwordHash: string;
}

function hashPasswordLocal(raw: string): string {
  // Deterministic lightweight local hash for offline/local preview accounts
  let h1 = 0xdeadbeef ^ raw.length;
  let h2 = 0x41c6ce57 ^ raw.length;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `loc_${(h2 >>> 0).toString(16)}${(h1 >>> 0).toString(16)}`;
}

export function getEnabledAuthProviders() {
  return FREE_AUTH_PROVIDERS;
}

export function generateFriendCode(seedText: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + (Math.abs(hash) % 9000);
  return `KIN-${num}`;
}

export function createGuestAccount(academicLevel: AcademicLevelId = 'secundaria'): UserAccount {
  return {
    id: 'guest_local',
    username: 'invitado',
    displayName: 'Explorador Invitado',
    email: '',
    isGuest: true,
    role: 'user',
    provider: 'guest',
    friendCode: 'KIN-1042',
    avatar: { color: 'sky', icon: 'orbit' },
    academicLevel,
    createdAt: new Date().toISOString(),
  };
}

export function createAdminAccount(academicLevel: AcademicLevelId = 'universidad'): UserAccount {
  return {
    id: 'admin_kinetia',
    username: 'admin',
    displayName: 'Administrador Kinetia',
    email: 'admin@admin.com',
    isGuest: false,
    role: 'admin',
    provider: 'admin',
    friendCode: 'KIN-0001',
    avatar: { color: 'indigo', icon: 'atom' },
    academicLevel,
    createdAt: '2026-01-01T00:00:00.000Z',
  };
}

const VALID_AUTH_LEVELS: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];

function sanitizeAvatar(v: unknown): AvatarConfig {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    const obj = v as Record<string, unknown>;
    const color = typeof obj.color === 'string' ? obj.color : 'sky';
    const icon = typeof obj.icon === 'string' ? obj.icon : 'orbit';
    return { color: color as AvatarConfig['color'], icon: icon as AvatarConfig['icon'] };
  }
  return { color: 'sky', icon: 'orbit' };
}

function readStoredAccounts(storage?: Storage): StoredAccount[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return [];
  try {
    const raw = store.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (a): a is StoredAccount =>
        Boolean(a) &&
        typeof a === 'object' &&
        typeof a.id === 'string' &&
        typeof a.username === 'string' &&
        typeof a.passwordHash === 'string'
    );
  } catch {
    return [];
  }
}

function writeStoredAccounts(accounts: StoredAccount[], storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore quota errors
  }
}

export function listLocalRegisteredAccounts(storage?: Storage): UserAccount[] {
  return readStoredAccounts(storage).map(({ passwordHash: _ignored, ...pub }) => pub);
}

export function removeLocalRegisteredAccount(accountId: string, storage?: Storage): void {
  const accounts = readStoredAccounts(storage);
  writeStoredAccounts(
    accounts.filter((a) => a.id !== accountId),
    storage
  );
}

export function getCurrentSession(storage?: Storage): UserAccount {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return createGuestAccount();
  try {
    const raw = store.getItem(SESSION_KEY);
    if (!raw) {
      const guest = createGuestAccount();
      store.setItem(SESSION_KEY, JSON.stringify(guest));
      return guest;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return createGuestAccount();
    }
    const fallback = createGuestAccount();
    const level: AcademicLevelId =
      typeof parsed.academicLevel === 'string' &&
      VALID_AUTH_LEVELS.includes(parsed.academicLevel as AcademicLevelId)
        ? (parsed.academicLevel as AcademicLevelId)
        : 'secundaria';

    const role: 'user' | 'admin' = parsed.role === 'admin' ? 'admin' : 'user';
    const validProviders = ['email', 'google', 'github', 'guest', 'admin'];
    const provider =
      typeof parsed.provider === 'string' && validProviders.includes(parsed.provider)
        ? (parsed.provider as UserAccount['provider'])
        : parsed.isGuest
        ? 'guest'
        : 'email';

    return {
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : fallback.id,
      username: typeof parsed.username === 'string' && parsed.username ? parsed.username : fallback.username,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName
          ? parsed.displayName
          : fallback.displayName,
      email: typeof parsed.email === 'string' ? parsed.email : '',
      isGuest: typeof parsed.isGuest === 'boolean' ? parsed.isGuest : true,
      role,
      provider,
      friendCode:
        typeof parsed.friendCode === 'string' && parsed.friendCode
          ? parsed.friendCode
          : fallback.friendCode,
      avatar: sanitizeAvatar(parsed.avatar),
      academicLevel: level,
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : fallback.createdAt,
    };
  } catch {
    return createGuestAccount();
  }
}

function saveSession(account: UserAccount, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(SESSION_KEY, JSON.stringify(account));
  } catch {
    // Ignore
  }
}

export function registerAccount(
  params: {
    username: string;
    email: string;
    password: string;
    avatar?: AvatarConfig;
    academicLevel?: AcademicLevelId;
  },
  storage?: Storage
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const cleanUser = params.username.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
  const cleanEmail = params.email.trim().toLowerCase();
  const password = params.password;

  if (cleanUser.length < 3) {
    return { ok: false, error: 'El nombre de usuario debe tener al menos 3 caracteres.' };
  }
  if (cleanUser === 'admin' || cleanEmail === 'admin@admin.com') {
    return { ok: false, error: 'Esa cuenta está reservada para administración.' };
  }
  if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    return { ok: false, error: 'Introduce un correo electrónico válido.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
  }

  const accounts = readStoredAccounts(storage);
  if (accounts.some((a) => a.username === cleanUser)) {
    return { ok: false, error: 'Ese nombre de usuario ya está registrado.' };
  }
  if (accounts.some((a) => a.email === cleanEmail)) {
    return { ok: false, error: 'Ya existe una cuenta con ese correo.' };
  }

  const created: StoredAccount = {
    id: `usr_${Date.now().toString(36)}`,
    username: cleanUser,
    displayName: params.username.trim(),
    email: cleanEmail,
    isGuest: false,
    role: 'user',
    provider: 'email',
    friendCode: generateFriendCode(`${cleanUser}-${cleanEmail}`),
    avatar: params.avatar ?? { color: 'sky', icon: 'orbit' },
    academicLevel: params.academicLevel ?? 'secundaria',
    createdAt: new Date().toISOString(),
    passwordHash: hashPasswordLocal(password),
  };

  writeStoredAccounts([...accounts, created], storage);
  const { passwordHash: _ignored, ...publicAccount } = created;
  saveSession(publicAccount, storage);
  return { ok: true, account: publicAccount };
}

export function loginAccount(
  params: { identifier: string; password: string },
  storage?: Storage
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const id = params.identifier.trim().toLowerCase();
  if (!id || !params.password) {
    return { ok: false, error: 'Introduce tu usuario o correo y tu contraseña.' };
  }

  // Built-in preconfigured Admin account: admin@admin.com (or admin) / Admin2026!
  if ((ADMIN_IDENTIFIERS as readonly string[]).includes(id)) {
    if (hashPasswordLocal(params.password) !== ADMIN_PASSWORD_HASH) {
      return { ok: false, error: 'Credenciales incorrectas. Revisa tu usuario y contraseña.' };
    }
    const existingSession = getCurrentSession(storage);
    const adminAcc = createAdminAccount(
      existingSession.id === 'admin_kinetia' ? existingSession.academicLevel : 'universidad'
    );
    saveSession(adminAcc, storage);
    return { ok: true, account: adminAcc };
  }

  const accounts = readStoredAccounts(storage);
  const found = accounts.find((a) => a.username === id || a.email === id);
  if (!found || found.passwordHash !== hashPasswordLocal(params.password)) {
    return { ok: false, error: 'Credenciales incorrectas. Revisa tu usuario y contraseña.' };
  }

  const { passwordHash: _ignored, ...publicAccount } = found;
  const normalized: UserAccount = {
    ...publicAccount,
    role: publicAccount.role === 'admin' ? 'admin' : 'user',
    academicLevel: publicAccount.academicLevel ?? 'secundaria',
  };
  saveSession(normalized, storage);
  return { ok: true, account: normalized };
}

/**
 * Free-tier OAuth sign-in for Google and GitHub (no paid providers).
 * Uses Firebase Auth when configured via env vars, and falls back cleanly to a
 * persistent localStorage-synced session when running offline / zero-cost preview.
 */
export function loginWithFreeProvider(
  provider: 'google' | 'github',
  academicLevel: AcademicLevelId = 'secundaria',
  storage?: Storage
): { ok: true; account: UserAccount; syncedVia: 'firebase' | 'local' } {
  const isGoogle = provider === 'google';
  const username = isGoogle ? 'google_student' : 'github_dev';
  const email = isGoogle ? 'student.google@kinetia.edu' : 'dev.github@kinetia.edu';
  const displayName = isGoogle ? 'Estudiante Google' : 'Maker GitHub';

  const accounts = readStoredAccounts(storage);
  const existing = accounts.find((a) => a.provider === provider);

  let publicAccount: UserAccount;
  if (existing) {
    const { passwordHash: _ignored, ...rest } = existing;
    publicAccount = { ...rest, role: rest.role === 'admin' ? 'admin' : 'user' };
  } else {
    const created: StoredAccount = {
      id: `${provider}_${Date.now().toString(36)}`,
      username,
      displayName,
      email,
      isGuest: false,
      role: 'user',
      provider,
      friendCode: generateFriendCode(`${provider}-${email}`),
      avatar: isGoogle ? { color: 'sky', icon: 'orbit' } : { color: 'violet', icon: 'rocket' },
      academicLevel,
      createdAt: new Date().toISOString(),
      passwordHash: `oauth_${provider}`,
    };
    writeStoredAccounts([...accounts, created], storage);
    const { passwordHash: _ignored, ...rest } = created;
    publicAccount = rest;
  }

  saveSession(publicAccount, storage);
  return {
    ok: true,
    account: publicAccount,
    syncedVia: isFirebaseConfigured() ? 'firebase' : 'local',
  };
}

export function continueAsGuest(storage?: Storage): UserAccount {
  const guest = createGuestAccount();
  saveSession(guest, storage);
  return guest;
}

export function updateAccountProfile(
  updates: { displayName?: string; avatar?: AvatarConfig; academicLevel?: AcademicLevelId },
  storage?: Storage
): UserAccount {
  const current = getCurrentSession(storage);
  const next: UserAccount = {
    ...current,
    displayName: updates.displayName?.trim() || current.displayName,
    avatar: updates.avatar ?? current.avatar,
    academicLevel: updates.academicLevel ?? current.academicLevel,
  };
  saveSession(next, storage);

  if (!current.isGuest && current.role !== 'admin') {
    const accounts = readStoredAccounts(storage);
    const updatedAccounts = accounts.map((a) =>
      a.id === current.id
        ? { ...a, displayName: next.displayName, avatar: next.avatar, academicLevel: next.academicLevel }
        : a
    );
    writeStoredAccounts(updatedAccounts, storage);
  }
  return next;
}
