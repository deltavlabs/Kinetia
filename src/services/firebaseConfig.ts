import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  type Auth,
} from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

/**
 * Firebase Auth & Cloud Firestore configuration for Kinetia (DeltaV Labs).
 * Only 100% free authentication providers are supported:
 * Google, GitHub, Email/Password, and Guest mode (with automatic localStorage fallback).
 */

export type FreeAuthProvider = 'google' | 'github' | 'email' | 'guest';

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export const FREE_AUTH_PROVIDERS: readonly FreeAuthProvider[] = [
  'google',
  'github',
  'email',
  'guest',
] as const;

export const firebaseConfig: FirebaseWebConfig = {
  apiKey: 'AIzaSyA-dJAxVIdtwDlM6WESSmrK1PebPX-MQwI',
  authDomain: 'kinetia-7544a.firebaseapp.com',
  projectId: 'kinetia-7544a',
  storageBucket: 'kinetia-7544a.firebasestorage.app',
  messagingSenderId: '952545864827',
  appId: '1:952545864827:web:70ecff8131eb9198df06de',
  measurementId: 'G-YZTFQH6M4W',
};

function readEnv(key: string): string {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    return typeof env?.[key] === 'string' ? env[key]!.trim() : '';
  } catch {
    return '';
  }
}

export function getFirebaseConfig(): FirebaseWebConfig {
  return {
    apiKey: readEnv('VITE_FIREBASE_API_KEY') || firebaseConfig.apiKey,
    authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN') || firebaseConfig.authDomain,
    projectId: readEnv('VITE_FIREBASE_PROJECT_ID') || firebaseConfig.projectId,
    storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET') || firebaseConfig.storageBucket,
    messagingSenderId:
      readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID') || firebaseConfig.messagingSenderId,
    appId: readEnv('VITE_FIREBASE_APP_ID') || firebaseConfig.appId,
    measurementId: readEnv('VITE_FIREBASE_MEASUREMENT_ID') || firebaseConfig.measurementId,
  };
}

export function isFirebaseConfigured(): boolean {
  const cfg = getFirebaseConfig();
  return Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (cachedApp) return cachedApp;
  try {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(getFirebaseConfig());
    return cachedApp;
  } catch (err) {
    console.error('[Kinetia Firebase] Error inicializando Firebase App:', err);
    return null;
  }
}

export function getFirebaseAuth(): Auth | null {
  if (typeof window === 'undefined') return null;
  if (cachedAuth) return cachedAuth;
  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) return null;
  try {
    cachedAuth = getAuth(firebaseApp);
    return cachedAuth;
  } catch (err) {
    console.error('[Kinetia Firebase] Error inicializando Firebase Auth:', err);
    return null;
  }
}

export function getFirebaseDb(): Firestore | null {
  if (typeof window === 'undefined') return null;
  if (cachedDb) return cachedDb;
  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) return null;
  try {
    cachedDb = getFirestore(firebaseApp);
    return cachedDb;
  } catch (err) {
    console.error('[Kinetia Firebase] Error inicializando Cloud Firestore:', err);
    return null;
  }
}

export function createGoogleAuthProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

export function createGitHubAuthProvider(): GithubAuthProvider {
  const provider = new GithubAuthProvider();
  provider.addScope('read:user');
  provider.addScope('user:email');
  return provider;
}

export const app = typeof window !== 'undefined' ? getFirebaseApp() : null;
export const auth = typeof window !== 'undefined' ? getFirebaseAuth() : null;
export const db = typeof window !== 'undefined' ? getFirebaseDb() : null;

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
