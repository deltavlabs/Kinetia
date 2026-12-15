import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import type { AcademicLevelId, AvatarConfig, UserAccount } from '../types';
import {
  FREE_AUTH_PROVIDERS,
  createGitHubAuthProvider,
  createGoogleAuthProvider,
  getFirebaseAuth,
  isFirebaseConfigured,
} from './firebaseConfig';

const ACCOUNTS_KEY = 'kinetia_accounts_v1';
const SESSION_KEY = 'kinetia_session_v1';

/**
 * Only accounts authenticated with this email receive the Admin role and Panel Admin access.
 * Zero hardcoded passwords exist anywhere in the codebase.
 */
export const ADMIN_EMAIL = 'deltavlabs.dev@gmail.com';

export function isAdminEmail(email?: string | null): boolean {
  return typeof email === 'string' && email.trim().toLowerCase() === ADMIN_EMAIL;
}

export function resolveAccountRole(email?: string | null, isGuest = false): 'admin' | 'user' {
  if (isGuest) return 'user';
  return isAdminEmail(email) ? 'admin' : 'user';
}

interface StoredAccount extends UserAccount {
  passwordHash: string;
}

function hashPasswordLocal(raw: string): string {
  // Deterministic lightweight local hash for offline/local-only fallback accounts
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
  return readStoredAccounts(storage).map(({ passwordHash: _ignored, ...pub }) => ({
    ...pub,
    role: resolveAccountRole(pub.email, pub.isGuest),
  }));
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

    const email = typeof parsed.email === 'string' ? parsed.email.trim().toLowerCase() : '';
    const isGuest = typeof parsed.isGuest === 'boolean' ? parsed.isGuest : true;
    const role = resolveAccountRole(email, isGuest);
    const validProviders = ['email', 'google', 'github', 'guest'];
    const provider =
      typeof parsed.provider === 'string' && validProviders.includes(parsed.provider)
        ? (parsed.provider as UserAccount['provider'])
        : isGuest
        ? 'guest'
        : 'email';

    return {
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : fallback.id,
      username: typeof parsed.username === 'string' && parsed.username ? parsed.username : fallback.username,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName
          ? parsed.displayName
          : fallback.displayName,
      email,
      isGuest,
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

export function saveSession(account: UserAccount, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(SESSION_KEY, JSON.stringify(account));
  } catch {
    // Ignore
  }
}

function inferProviderFromFirebaseUser(
  fbUser: FirebaseUser,
  override?: 'google' | 'github' | 'email'
): 'google' | 'github' | 'email' {
  if (override) return override;
  const pid = fbUser.providerData?.[0]?.providerId ?? '';
  if (pid.includes('google')) return 'google';
  if (pid.includes('github')) return 'github';
  return 'email';
}

export function mapFirebaseUserToAccount(
  fbUser: FirebaseUser,
  options?: {
    academicLevel?: AcademicLevelId;
    avatar?: AvatarConfig;
    displayName?: string;
    provider?: 'google' | 'github' | 'email';
    existingLocal?: UserAccount;
  }
): UserAccount {
  const email = (fbUser.email ?? '').trim().toLowerCase();
  const provider = inferProviderFromFirebaseUser(fbUser, options?.provider);
  const baseName =
    options?.displayName?.trim() ||
    fbUser.displayName?.trim() ||
    options?.existingLocal?.displayName ||
    (email ? email.split('@')[0] : 'Estudiante Kinetia');
  const cleanUser =
    baseName
      .toLowerCase()
      .replace(/[^a-z0-9_.-]/g, '')
      .slice(0, 24) || `usr_${fbUser.uid.slice(0, 8)}`;

  const defaultAvatar: AvatarConfig =
    provider === 'github'
      ? { color: 'violet', icon: 'rocket' }
      : isAdminEmail(email)
      ? { color: 'indigo', icon: 'atom' }
      : { color: 'sky', icon: 'orbit' };

  const existingSameUser =
    options?.existingLocal && options.existingLocal.id === fbUser.uid
      ? options.existingLocal
      : undefined;

  return {
    id: fbUser.uid,
    username: existingSameUser?.username || cleanUser,
    displayName: baseName,
    email,
    isGuest: false,
    role: resolveAccountRole(email, false),
    provider,
    friendCode: existingSameUser?.friendCode || generateFriendCode(fbUser.uid),
    avatar: options?.avatar ?? existingSameUser?.avatar ?? defaultAvatar,
    academicLevel:
      options?.academicLevel ?? existingSameUser?.academicLevel ?? 'secundaria',
    createdAt: fbUser.metadata?.creationTime || existingSameUser?.createdAt || new Date().toISOString(),
  };
}

function formatFirebaseAuthError(err: unknown): string {
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Credenciales incorrectas. Revisa tu correo y contraseña.';
    case 'auth/email-already-in-use':
      return 'Ya existe una cuenta registrada con ese correo electrónico.';
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres.';
    case 'auth/invalid-email':
      return 'Introduce un correo electrónico válido.';
    case 'auth/popup-closed-by-user':
      return 'Has cerrado la ventana de inicio de sesión antes de completar el acceso.';
    case 'auth/cancelled-popup-request':
      return 'Se canceló la solicitud anterior. Inténtalo de nuevo.';
    case 'auth/account-exists-with-different-credential':
      return 'Ya existe una cuenta con ese correo usando otro método de acceso (Google, GitHub o Email).';
    case 'auth/unauthorized-domain':
      return 'Este dominio aún no está autorizado en Firebase Auth (añádelo en Authentication → Settings → Authorized domains).';
    case 'auth/operation-not-allowed':
      return 'Activa este método de inicio de sesión en la consola de Firebase Authentication.';
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Espera unos minutos antes de volver a intentarlo.';
    case 'auth/network-request-failed':
      return 'Error de conexión con Firebase. Verifica tu red e inténtalo de nuevo.';
    default:
      return 'No se pudo completar la autenticación. Inténtalo de nuevo.';
  }
}

/**
 * Local/offline email registration (also used by deterministic unit tests).
 * Automatically assigns Admin role ONLY when email matches ADMIN_EMAIL.
 */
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
    role: resolveAccountRole(cleanEmail, false),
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

/**
 * Local/offline email or username login (no hardcoded admin credentials).
 */
export function loginAccount(
  params: { identifier: string; password: string },
  storage?: Storage
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const id = params.identifier.trim().toLowerCase();
  if (!id || !params.password) {
    return { ok: false, error: 'Introduce tu correo y tu contraseña.' };
  }

  const accounts = readStoredAccounts(storage);
  const found = accounts.find((a) => a.username === id || a.email === id);
  if (!found || found.passwordHash !== hashPasswordLocal(params.password)) {
    return { ok: false, error: 'Credenciales incorrectas. Revisa tu usuario y contraseña.' };
  }

  const { passwordHash: _ignored, ...publicAccount } = found;
  const normalized: UserAccount = {
    ...publicAccount,
    role: resolveAccountRole(publicAccount.email, false),
    academicLevel: publicAccount.academicLevel ?? 'secundaria',
  };
  saveSession(normalized, storage);
  return { ok: true, account: normalized };
}

/**
 * Real Firebase Auth Email/Password registration with local fallback when offline/unconfigured.
 */
export async function registerWithFirebaseEmail(params: {
  username: string;
  email: string;
  password: string;
  avatar?: AvatarConfig;
  academicLevel?: AcademicLevelId;
}): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const cleanName = params.username.trim();
  const cleanEmail = params.email.trim().toLowerCase();
  if (cleanName.length < 3) {
    return { ok: false, error: 'El nombre de usuario debe tener al menos 3 caracteres.' };
  }
  if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    return { ok: false, error: 'Introduce un correo electrónico válido.' };
  }
  if (params.password.length < 6) {
    return { ok: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
  }

  const fbAuth = getFirebaseAuth();
  if (!fbAuth || !isFirebaseConfigured()) {
    return registerAccount(params);
  }

  try {
    const cred = await createUserWithEmailAndPassword(fbAuth, cleanEmail, params.password);
    try {
      await updateProfile(cred.user, { displayName: cleanName });
    } catch {
      // Display name update is best-effort
    }
    const account = mapFirebaseUserToAccount(cred.user, {
      displayName: cleanName,
      avatar: params.avatar,
      academicLevel: params.academicLevel,
      provider: 'email',
    });
    saveSession(account);
    return { ok: true, account };
  } catch (err) {
    return { ok: false, error: formatFirebaseAuthError(err) };
  }
}

/**
 * Real Firebase Auth Email/Password sign-in with local fallback when offline/unconfigured.
 */
export async function loginWithFirebaseEmail(params: {
  identifier: string;
  password: string;
}): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const email = params.identifier.trim().toLowerCase();
  if (!email || !params.password) {
    return { ok: false, error: 'Introduce tu correo y tu contraseña.' };
  }

  const fbAuth = getFirebaseAuth();
  if (!fbAuth || !isFirebaseConfigured()) {
    return loginAccount(params);
  }

  if (!email.includes('@')) {
    // Allow fallback to a locally created account if user typed a username
    const localTry = loginAccount(params);
    if (localTry.ok) return localTry;
    return { ok: false, error: 'Introduce tu correo electrónico para iniciar sesión en la nube.' };
  }

  try {
    const cred = await signInWithEmailAndPassword(fbAuth, email, params.password);
    const existingLocal = getCurrentSession();
    const account = mapFirebaseUserToAccount(cred.user, {
      provider: 'email',
      existingLocal,
    });
    saveSession(account);
    return { ok: true, account };
  } catch (err) {
    return { ok: false, error: formatFirebaseAuthError(err) };
  }
}

/**
 * Real Firebase Auth OAuth popup sign-in for Google and GitHub (100% free tier, no Apple).
 */
export async function loginWithFirebaseProvider(
  provider: 'google' | 'github',
  academicLevel: AcademicLevelId = 'secundaria'
): Promise<
  | { ok: true; account: UserAccount; syncedVia: 'firebase' | 'local' }
  | { ok: false; error: string }
> {
  const fbAuth = getFirebaseAuth();
  if (!fbAuth || !isFirebaseConfigured()) {
    return loginWithFreeProvider(provider, academicLevel);
  }

  try {
    const oauthProvider =
      provider === 'google' ? createGoogleAuthProvider() : createGitHubAuthProvider();
    const cred = await signInWithPopup(fbAuth, oauthProvider);
    const existingLocal = getCurrentSession();
    const account = mapFirebaseUserToAccount(cred.user, {
      academicLevel,
      provider,
      existingLocal,
    });
    saveSession(account);
    return { ok: true, account, syncedVia: 'firebase' };
  } catch (err) {
    return { ok: false, error: formatFirebaseAuthError(err) };
  }
}

/**
 * Local fallback OAuth helper (for offline/test environments without Firebase DOM auth).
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
    publicAccount = { ...rest, role: resolveAccountRole(rest.email, false) };
  } else {
    const created: StoredAccount = {
      id: `${provider}_${Date.now().toString(36)}`,
      username,
      displayName,
      email,
      isGuest: false,
      role: resolveAccountRole(email, false),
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

export function subscribeToFirebaseAuth(
  onUser: (account: UserAccount | null) => void
): () => void {
  const fbAuth = getFirebaseAuth();
  if (!fbAuth) return () => {};
  return onAuthStateChanged(fbAuth, (fbUser) => {
    if (!fbUser) {
      onUser(null);
      return;
    }
    const existingLocal = getCurrentSession();
    const mapped = mapFirebaseUserToAccount(fbUser, { existingLocal });
    saveSession(mapped);
    onUser(mapped);
  });
}

export async function logoutAccount(storage?: Storage): Promise<UserAccount> {
  const fbAuth = getFirebaseAuth();
  if (fbAuth) {
    try {
      await signOut(fbAuth);
    } catch {
      // Ignore signOut network errors and still switch to guest locally
    }
  }
  return continueAsGuest(storage);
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
    role: resolveAccountRole(current.email, current.isGuest),
  };
  saveSession(next, storage);

  if (!current.isGuest) {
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
