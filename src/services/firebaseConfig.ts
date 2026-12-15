/**
 * Zero-cost Firebase Auth & Firestore adapter with automatic localStorage fallback.
 * Only 100% free authentication providers are supported:
 * Google, GitHub, Email/Password, and Guest mode.
 */

export type FreeAuthProvider = 'google' | 'github' | 'email' | 'guest';

export interface FirebaseEnvConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

function readEnv(key: string): string {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    return typeof env?.[key] === 'string' ? env[key]!.trim() : '';
  } catch {
    return '';
  }
}

export const FREE_AUTH_PROVIDERS: readonly FreeAuthProvider[] = [
  'google',
  'github',
  'email',
  'guest',
] as const;

export function getFirebaseConfig(): FirebaseEnvConfig {
  return {
    apiKey: readEnv('VITE_FIREBASE_API_KEY'),
    authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
    storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET'),
    messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
    appId: readEnv('VITE_FIREBASE_APP_ID'),
  };
}

export function isFirebaseConfigured(): boolean {
  const cfg = getFirebaseConfig();
  return Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
}

export interface SyncStatusInfo {
  mode: 'firebase' | 'local';
  projectId: string | null;
  providers: readonly FreeAuthProvider[];
  localStorageAvailable: boolean;
}

export function getSyncBackendStatus(): SyncStatusInfo {
  const cfg = getFirebaseConfig();
  const configured = isFirebaseConfigured();
  let localStorageAvailable = false;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const probe = '__kinetia_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      localStorageAvailable = true;
    }
  } catch {
    localStorageAvailable = false;
  }

  return {
    mode: configured ? 'firebase' : 'local',
    projectId: configured ? cfg.projectId : null,
    providers: FREE_AUTH_PROVIDERS,
    localStorageAvailable,
  };
}
