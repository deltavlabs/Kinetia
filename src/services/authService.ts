import {
  GithubAuthProvider,
  GoogleAuthProvider,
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
  getFirebaseAuth,
} from './firebaseConfig';
import { getSafeLocalStorage } from '../utils/safeStorage';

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

/**
 * Detects legacy simulated/mock OAuth sessions so they are automatically purged back to Guest.
 */
export function isLegacyMockAccount(record: {
  id?: unknown;
  username?: unknown;
  email?: unknown;
}): boolean {
  const id = typeof record.id === 'string' ? record.id.trim().toLowerCase() : '';
  const username = typeof record.username === 'string' ? record.username.trim().toLowerCase() : '';
  const email = typeof record.email === 'string' ? record.email.trim().toLowerCase() : '';
  return (
    username === 'google_student' ||
    username === 'github_dev' ||
    email === 'student.google@kinetia.edu' ||
    email === 'dev.github@kinetia.edu' ||
    id.startsWith('google_') ||
    id.startsWith('github_')
  );
}

function readCachedAccounts(storage?: Storage): UserAccount[] {
  const store = getSafeLocalStorage(storage);
  if (!store) return [];
  try {
    const raw = store.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (a): a is UserAccount =>
          Boolean(a) &&
          typeof a === 'object' &&
          typeof a.id === 'string' &&
          typeof a.username === 'string' &&
          !isLegacyMockAccount(a)
      )
      .map((a) => ({
        ...a,
        role: resolveAccountRole(a.email, Boolean(a.isGuest)),
      }));
  } catch {
    return [];
  }
}

function writeCachedAccounts(accounts: UserAccount[], storage?: Storage): void {
  const store = getSafeLocalStorage(storage);
  if (!store) return;
  try {
    store.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore quota errors
  }
}

function upsertCachedAccount(account: UserAccount, storage?: Storage): void {
  if (account.isGuest || isLegacyMockAccount(account)) return;
  const existing = readCachedAccounts(storage);
  const next = [account, ...existing.filter((a) => a.id !== account.id)].slice(0, 50);
  writeCachedAccounts(next, storage);
}

export function listLocalRegisteredAccounts(storage?: Storage): UserAccount[] {
  return readCachedAccounts(storage);
}

export function removeLocalRegisteredAccount(accountId: string, storage?: Storage): void {
  const accounts = readCachedAccounts(storage);
  writeCachedAccounts(
    accounts.filter((a) => a.id !== accountId),
    storage
  );
}

export function getCurrentSession(storage?: Storage): UserAccount {
  const store = getSafeLocalStorage(storage);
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

    // Automatically purge any leftover legacy mock session back to Guest
    if (isLegacyMockAccount(parsed)) {
      const guest = createGuestAccount();
      store.setItem(SESSION_KEY, JSON.stringify(guest));
      return guest;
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
  const store = getSafeLocalStorage(storage);
  if (!store) return;
  try {
    store.setItem(SESSION_KEY, JSON.stringify(account));
  } catch {
    // Ignore storage quota errors
  }
}

function inferProviderFromFirebaseUser(
  fbUser: Pick<FirebaseUser, 'providerData'>,
  override?: 'google' | 'github' | 'email'
): 'google' | 'github' | 'email' {
  if (override) return override;
  const pid = fbUser.providerData?.[0]?.providerId ?? '';
  if (pid.includes('google')) return 'google';
  if (pid.includes('github')) return 'github';
  return 'email';
}

export function mapFirebaseUserToAccount(
  fbUser: Pick<FirebaseUser, 'uid' | 'email' | 'displayName' | 'providerData' | 'metadata'>,
  options?: {
    academicLevel?: AcademicLevelId;
    avatar?: AvatarConfig;
    displayName?: string;
    provider?: 'google' | 'github' | 'email';
    existingLocal?: UserAccount;
  }
): UserAccount {
  const providerEmail =
    fbUser.providerData?.find((p) => typeof p?.email === 'string' && p.email.trim().length > 0)
      ?.email ?? '';
  const email = (fbUser.email || providerEmail).trim().toLowerCase();
  const provider = inferProviderFromFirebaseUser(fbUser, options?.provider);
  const existingSameUser =
    options?.existingLocal && options.existingLocal.id === fbUser.uid
      ? options.existingLocal
      : undefined;

  const baseName =
    options?.displayName?.trim() ||
    fbUser.displayName?.trim() ||
    existingSameUser?.displayName ||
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

/**
 * Formats real Firebase Authentication errors with their exact error code
 * so failures are always transparent and actionable (never silently mocked).
 */
export function formatFirebaseAuthError(err: unknown, lang: 'es' | 'en' = 'es'): string {
  const isEn = lang === 'en';
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code ?? '').trim()
      : '';
  const rawMessage =
    err && typeof err === 'object' && 'message' in err
      ? String((err as { message?: unknown }).message ?? '').trim()
      : '';
  const host =
    typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : isEn
      ? 'this domain'
      : 'este dominio';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return isEn
        ? `Invalid credentials (${code}). Check your email and password.`
        : `Credenciales incorrectas (${code}). Revisa tu correo y contraseña.`;
    case 'auth/email-already-in-use':
      return isEn
        ? `An account with that email already exists (${code}).`
        : `Ya existe una cuenta registrada con ese correo electrónico (${code}).`;
    case 'auth/weak-password':
      return isEn
        ? `Password must be at least 6 characters long (${code}).`
        : `La contraseña debe tener al menos 6 caracteres (${code}).`;
    case 'auth/invalid-email':
      return isEn
        ? `Please enter a valid email address (${code}).`
        : `Introduce un correo electrónico válido (${code}).`;
    case 'auth/popup-blocked':
      return isEn
        ? `The browser blocked the sign-in popup (${code}). Allow popups for ${host} and try again.`
        : `El navegador bloqueó la ventana emergente de inicio de sesión (${code}). Permite ventanas emergentes para ${host} e inténtalo de nuevo.`;
    case 'auth/popup-closed-by-user':
      return isEn
        ? `You closed the account selection popup before completing sign-in (${code}).`
        : `Has cerrado la ventana de selección de cuenta antes de completar el acceso (${code}).`;
    case 'auth/cancelled-popup-request':
      return isEn
        ? `Previous popup sign-in request was cancelled (${code}). Click again to retry.`
        : `Se canceló la solicitud emergente anterior (${code}). Pulsa de nuevo para intentarlo.`;
    case 'auth/account-exists-with-different-credential':
      return isEn
        ? `An account already exists with that email using another sign-in provider (${code}).`
        : `Ya existe una cuenta con ese correo usando otro método de acceso (${code}).`;
    case 'auth/unauthorized-domain':
      return isEn
        ? `Unauthorized domain in Firebase (${code}): add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`
        : `Dominio no autorizado en Firebase (${code}): añade "${host}" en Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/operation-not-allowed':
      return isEn
        ? `Sign-in method not enabled in Firebase (${code}): enable this provider in Firebase Console → Authentication → Sign-in method.`
        : `Método de acceso no habilitado en Firebase (${code}): activa este proveedor en Firebase Console → Authentication → Sign-in method.`;
    case 'auth/too-many-requests':
      return isEn
        ? `Too many attempts (${code}). Wait a few minutes before trying again.`
        : `Demasiados intentos (${code}). Espera unos minutos antes de volver a intentarlo.`;
    case 'auth/network-request-failed':
      return isEn
        ? `Network error connecting to Firebase (${code}). Check your internet connection and try again.`
        : `Error de red al conectar con Firebase (${code}). Verifica tu conexión e inténtalo de nuevo.`;
    case 'auth/internal-error':
      return isEn
        ? `Internal Firebase Auth error (${code}). Check provider configuration in Firebase Console.`
        : `Error interno de Firebase Auth (${code}). Comprueba la configuración del proveedor en Firebase Console.`;
    default: {
      if (code && rawMessage) {
        return isEn
          ? `Authentication error (${code}): ${rawMessage}`
          : `Error de autenticación (${code}): ${rawMessage}`;
      }
      if (code) {
        return isEn
          ? `Authentication error (${code}). Could not sign in.`
          : `Error de autenticación (${code}). No se pudo iniciar sesión.`;
      }
      if (rawMessage) {
        return isEn ? `Authentication error: ${rawMessage}` : `Error de autenticación: ${rawMessage}`;
      }
      return isEn
        ? 'Could not complete Firebase authentication. Please try again.'
        : 'No se pudo completar la autenticación con Firebase. Inténtalo de nuevo.';
    }
  }
}

/**
 * Real Firebase Auth Email/Password registration (no local mock fallback).
 */
export async function registerWithFirebaseEmail(params: {
  username: string;
  email: string;
  password: string;
  avatar?: AvatarConfig;
  academicLevel?: AcademicLevelId;
  lang?: 'es' | 'en';
}): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const isEn = params.lang === 'en';
  const cleanName = params.username.trim();
  const cleanEmail = params.email.trim().toLowerCase();
  if (cleanName.length < 3) {
    return {
      ok: false,
      error: isEn
        ? 'Username must be at least 3 characters long.'
        : 'El nombre de usuario debe tener al menos 3 caracteres.',
    };
  }
  if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    return {
      ok: false,
      error: isEn ? 'Please enter a valid email address.' : 'Introduce un correo electrónico válido.',
    };
  }
  if (params.password.length < 6) {
    return {
      ok: false,
      error: isEn
        ? 'Password must be at least 6 characters long.'
        : 'La contraseña debe tener al menos 6 caracteres.',
    };
  }

  const fbAuth = getFirebaseAuth();
  if (!fbAuth) {
    const err = new Error('Firebase Auth is not initialized in the browser.');
    console.error('[Kinetia Auth] registerWithFirebaseEmail:', err);
    return {
      ok: false,
      error: isEn
        ? 'Configuration error (auth/not-initialized): Firebase Auth could not be initialized.'
        : 'Error de configuración (auth/not-initialized): Firebase Auth no pudo inicializarse.',
    };
  }

  try {
    const cred = await createUserWithEmailAndPassword(fbAuth, cleanEmail, params.password);
    try {
      await updateProfile(cred.user, { displayName: cleanName });
    } catch (profileErr) {
      console.error('[Kinetia Auth] updateProfile warning:', profileErr);
    }
    const account = mapFirebaseUserToAccount(cred.user, {
      displayName: cleanName,
      avatar: params.avatar,
      academicLevel: params.academicLevel,
      provider: 'email',
    });
    saveSession(account);
    upsertCachedAccount(account);
    return { ok: true, account };
  } catch (err) {
    console.error('[Kinetia Auth] createUserWithEmailAndPassword error:', err);
    return { ok: false, error: formatFirebaseAuthError(err, params.lang) };
  }
}

/**
 * Real Firebase Auth Email/Password sign-in (no local mock fallback).
 */
export async function loginWithFirebaseEmail(params: {
  identifier: string;
  password: string;
  lang?: 'es' | 'en';
}): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const isEn = params.lang === 'en';
  const email = params.identifier.trim().toLowerCase();
  if (!email || !params.password) {
    return {
      ok: false,
      error: isEn
        ? 'Enter your email address and password.'
        : 'Introduce tu correo electrónico y tu contraseña.',
    };
  }
  if (!email.includes('@')) {
    return {
      ok: false,
      error: isEn
        ? 'Enter a valid email address to sign in.'
        : 'Introduce un correo electrónico válido para iniciar sesión.',
    };
  }

  const fbAuth = getFirebaseAuth();
  if (!fbAuth) {
    const err = new Error('Firebase Auth is not initialized in the browser.');
    console.error('[Kinetia Auth] loginWithFirebaseEmail:', err);
    return {
      ok: false,
      error: isEn
        ? 'Configuration error (auth/not-initialized): Firebase Auth could not be initialized.'
        : 'Error de configuración (auth/not-initialized): Firebase Auth no pudo inicializarse.',
    };
  }

  try {
    const cred = await signInWithEmailAndPassword(fbAuth, email, params.password);
    const existingLocal = getCurrentSession();
    const account = mapFirebaseUserToAccount(cred.user, {
      provider: 'email',
      existingLocal,
    });
    saveSession(account);
    upsertCachedAccount(account);
    return { ok: true, account };
  } catch (err) {
    console.error('[Kinetia Auth] signInWithEmailAndPassword error:', err);
    return { ok: false, error: formatFirebaseAuthError(err, params.lang) };
  }
}

/**
 * Real Firebase Auth OAuth popup sign-in for Google and GitHub.
 * NEVER falls back to simulated/mock accounts.
 * Google provider ALWAYS enforces `prompt: 'select_account'`.
 */
export async function loginWithFirebaseProvider(
  provider: 'google' | 'github',
  academicLevel: AcademicLevelId = 'secundaria',
  lang: 'es' | 'en' = 'es'
): Promise<
  | { ok: true; account: UserAccount; syncedVia: 'firebase' }
  | { ok: false; error: string }
> {
  const isEn = lang === 'en';
  const fbAuth = getFirebaseAuth();
  if (!fbAuth) {
    const err = new Error('Firebase Auth is not initialized in the browser.');
    console.error(`[Kinetia Auth] loginWithFirebaseProvider(${provider}):`, err);
    return {
      ok: false,
      error: isEn
        ? 'Configuration error (auth/not-initialized): Firebase Auth could not be initialized.'
        : 'Error de configuración (auth/not-initialized): Firebase Auth no pudo inicializarse.',
    };
  }

  try {
    let oauthProvider: GoogleAuthProvider | GithubAuthProvider;
    if (provider === 'google') {
      const googleProvider = new GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      oauthProvider = googleProvider;
    } else {
      const githubProvider = new GithubAuthProvider();
      githubProvider.addScope('read:user');
      githubProvider.addScope('user:email');
      oauthProvider = githubProvider;
    }

    const cred = await signInWithPopup(fbAuth, oauthProvider);
    const existingLocal = getCurrentSession();
    const account = mapFirebaseUserToAccount(cred.user, {
      academicLevel,
      provider,
      existingLocal,
    });
    saveSession(account);
    upsertCachedAccount(account);
    return { ok: true, account, syncedVia: 'firebase' };
  } catch (err) {
    console.error(`[Kinetia Auth] signInWithPopup(${provider}) error:`, err);
    return { ok: false, error: formatFirebaseAuthError(err, lang) };
  }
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
    upsertCachedAccount(mapped);
    onUser(mapped);
  });
}

export async function logoutAccount(storage?: Storage): Promise<UserAccount> {
  const fbAuth = getFirebaseAuth();
  if (fbAuth) {
    try {
      await signOut(fbAuth);
    } catch (err) {
      console.error('[Kinetia Auth] signOut error:', err);
    }
  }
  return continueAsGuest(storage);
}

/**
 * Explicit offline/local mode — the ONLY non-Firebase mode in Kinetia.
 */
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
    upsertCachedAccount(next, storage);
  }
  return next;
}
