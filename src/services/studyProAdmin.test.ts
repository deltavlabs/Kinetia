import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FREE_AUTH_PROVIDERS,
  createGoogleAuthProvider,
  getSyncBackendStatus,
  isFirebaseConfigured,
} from './firebaseConfig';
import {
  ADMIN_EMAIL,
  formatFirebaseAuthError,
  getCurrentSession,
  getEnabledAuthProviders,
  isAdminEmail,
  isLegacyMockAccount,
  loginWithFirebaseProvider,
  mapFirebaseUserToAccount,
  resolveAccountRole,
} from './authService';
import { DEFAULT_CREATOR_LINKS } from './backupAndPrefsService';
import {
  UNIT_CATEGORIES,
  compileMathFunction,
  convertEngineeringUnit,
  evaluateFunctionAtX,
} from './stemTools';
import { PERIODIC_ELEMENTS } from '../data/periodicTable';
import {
  recordFailedQuestion,
  resolveFailedQuestion,
  type FailedQuestionItem,
} from './failedQuestionsService';
import {
  buildGodModeUnlockedProgress,
  computePlatformAnalytics,
  loadGlobalAnnouncement,
  removeManagedPlayer,
  resetManagedPlayersToSeed,
  saveGlobalAnnouncement,
  updateManagedPlayerStats,
} from './adminService';
import { createDefaultProgress } from '../engine/progress';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

test('Firebase real project kinetia-7544a is configured with free providers, select_account prompt, and zero mock fallback', async () => {
  assert.equal(isFirebaseConfigured(), true);
  const status = getSyncBackendStatus();
  assert.equal(status.mode, 'firebase');
  assert.equal(status.projectId, 'kinetia-7544a');

  const providers = getEnabledAuthProviders();
  assert.deepEqual([...providers], ['google', 'github', 'email', 'guest']);
  assert.equal(FREE_AUTH_PROVIDERS.includes('apple' as never), false);

  // GoogleAuthProvider always forces account selection prompt
  const googleProvider = createGoogleAuthProvider();
  const customParams = (googleProvider as unknown as { customParameters?: Record<string, string> })
    .customParameters;
  assert.equal(customParams?.prompt, 'select_account');

  // Outside a browser DOM (Node test env), loginWithFirebaseProvider MUST fail cleanly (never mock!)
  const noDomRes = await loginWithFirebaseProvider('google', 'bachillerato');
  assert.equal(noDomRes.ok, false);
  if (!noDomRes.ok) {
    assert.ok(noDomRes.error.includes('auth/not-initialized'));
  }

  // Real Firebase Auth errors include exact error code for transparent UI diagnostics
  const unauthErr = formatFirebaseAuthError({ code: 'auth/unauthorized-domain' });
  assert.ok(unauthErr.includes('auth/unauthorized-domain'));
  const popupBlockedErr = formatFirebaseAuthError({ code: 'auth/popup-blocked' });
  assert.ok(popupBlockedErr.includes('auth/popup-blocked'));
  const opDisabledErr = formatFirebaseAuthError({ code: 'auth/operation-not-allowed' });
  assert.ok(opDisabledErr.includes('auth/operation-not-allowed'));

  // Legacy mock identifiers are detected and purged
  assert.equal(isLegacyMockAccount({ username: 'google_student' }), true);
  assert.equal(isLegacyMockAccount({ email: 'student.google@kinetia.edu' }), true);
  assert.equal(isLegacyMockAccount({ username: 'github_dev' }), true);
  assert.equal(isLegacyMockAccount({ id: 'fbUidReal123', email: 'deltavlabs.dev@gmail.com' }), false);
});

test('Admin role is granted exclusively to deltavlabs.dev@gmail.com via real Firebase Auth (Google/GitHub/Email)', () => {
  assert.equal(ADMIN_EMAIL, 'deltavlabs.dev@gmail.com');
  assert.equal(isAdminEmail('deltavlabs.dev@gmail.com'), true);
  assert.equal(isAdminEmail('  DeltaVLabs.Dev@gmail.com '), true);
  assert.equal(isAdminEmail('admin@admin.com'), false);
  assert.equal(resolveAccountRole('deltavlabs.dev@gmail.com', false), 'admin');
  assert.equal(resolveAccountRole('deltavlabs.dev@gmail.com', true), 'user');
  assert.equal(resolveAccountRole('student@example.com', false), 'user');

  const mem = createMemoryStorage();

  // Tampering role:'admin' in localStorage for a non-admin email is stripped
  mem.setItem(
    'kinetia_session_v1',
    JSON.stringify({
      id: 'spoofedUid123',
      username: 'spoof',
      displayName: 'Spoof',
      email: 'attacker@example.com',
      isGuest: false,
      role: 'admin',
      provider: 'email',
    })
  );
  const restored = getCurrentSession(mem);
  assert.equal(restored.role, 'user');

  // Google sign-in with regular Gmail receives 'user' role
  const studentGoogle = mapFirebaseUserToAccount(
    {
      uid: 'googleUidStudent01',
      email: 'ada.student@gmail.com',
      displayName: 'Ada Student',
      providerData: [{ providerId: 'google.com', email: 'ada.student@gmail.com' }] as never,
      metadata: { creationTime: '2026-02-01T00:00:00Z' } as never,
    },
    { provider: 'google', academicLevel: 'bachillerato' }
  );
  assert.equal(studentGoogle.role, 'user');
  assert.equal(studentGoogle.provider, 'google');

  // Google sign-in with deltavlabs.dev@gmail.com automatically receives 'admin' role
  const ownerGoogle = mapFirebaseUserToAccount(
    {
      uid: 'googleUidOwner01',
      email: 'deltavlabs.dev@gmail.com',
      displayName: 'DeltaV Labs',
      providerData: [{ providerId: 'google.com', email: 'deltavlabs.dev@gmail.com' }] as never,
      metadata: { creationTime: '2026-02-01T00:00:00Z' } as never,
    },
    { provider: 'google', academicLevel: 'universidad' }
  );
  assert.equal(ownerGoogle.role, 'admin');
  assert.equal(ownerGoogle.isGuest, false);
  assert.equal(ownerGoogle.provider, 'google');

  // DeltaV Labs creator defaults
  assert.equal(DEFAULT_CREATOR_LINKS.creatorName, 'DeltaV Labs');
  assert.equal(DEFAULT_CREATOR_LINKS.contactEmail, 'deltavlabs.dev@gmail.com');
});

test('Safe recursive-descent function grapher compiles and evaluates math expressions', () => {
  const quad = compileMathFunction('x^2 - 4');
  assert.equal(quad.ok, true);
  if (quad.ok) {
    assert.equal(quad.fn(3), 5);
    assert.equal(quad.fn(-2), 0);
  }

  const trig = evaluateFunctionAtX('sin(x) + 2*x', Math.PI / 2);
  assert.equal(trig.ok, true);
  if (trig.ok) {
    assert.ok(Math.abs(trig.y - (1 + Math.PI)) < 1e-6);
  }

  const invalid = compileMathFunction('2 * (x +');
  assert.equal(invalid.ok, false);
});

test('Engineering unit converter handles all 7 STEM categories accurately', () => {
  assert.equal(UNIT_CATEGORIES.length, 7);

  const kmToM = convertEngineeringUnit(1, 'length', 'km', 'm');
  assert.ok(kmToM !== null && Math.abs(kmToM - 1000) < 1e-6);

  const kgToLb = convertEngineeringUnit(1, 'mass', 'kg', 'lb');
  assert.ok(kgToLb !== null && Math.abs(kgToLb - 2.2046226) < 1e-3);

  const nToLbf = convertEngineeringUnit(100, 'force', 'N', 'lbf');
  assert.ok(nToLbf !== null && Math.abs(nToLbf - 22.4809) < 1e-2);

  const atmToPa = convertEngineeringUnit(1, 'pressure', 'atm', 'Pa');
  assert.ok(atmToPa !== null && Math.abs(atmToPa - 101325) < 1);

  const kwhToJ = convertEngineeringUnit(1, 'energy', 'kWh', 'J');
  assert.ok(kwhToJ !== null && Math.abs(kwhToJ - 3_600_000) < 1);

  const kmhToMs = convertEngineeringUnit(36, 'velocity', 'kmh', 'ms');
  assert.ok(kmhToMs !== null && Math.abs(kmhToMs - 10) < 1e-6);

  const degToRad = convertEngineeringUnit(180, 'angle', 'deg', 'rad');
  assert.ok(degToRad !== null && Math.abs(degToRad - Math.PI) < 1e-6);
});

test('Periodic table contains all 118 elements with valid atomic numbers and symbols', () => {
  assert.equal(PERIODIC_ELEMENTS.length, 118);
  const seenSymbols = new Set<string>();
  PERIODIC_ELEMENTS.forEach((el, idx) => {
    assert.equal(el.z, idx + 1);
    assert.ok(el.symbol.length >= 1 && el.symbol.length <= 2);
    assert.ok(!seenSymbols.has(el.symbol));
    seenSymbols.add(el.symbol);
    assert.ok(el.mass.length > 0);
    assert.ok(el.config.length > 0);
  });
  assert.equal(PERIODIC_ELEMENTS[0].symbol, 'H');
  assert.equal(PERIODIC_ELEMENTS[25].symbol, 'Fe');
  assert.equal(PERIODIC_ELEMENTS[78].symbol, 'Au');
  assert.equal(PERIODIC_ELEMENTS[117].symbol, 'Og');
});

test('Smart Error Bank records, deduplicates, increments attempts, and resolves questions', () => {
  let bank: FailedQuestionItem[] = [];
  bank = recordFailedQuestion(bank, {
    id: 'lesson:l1:q1',
    source: 'lesson',
    topic: 'Cinemática',
    prompt: '¿Cuál es la unidad SI de fuerza?',
    options: ['Julio', 'Newton', 'Vatio'],
    correctIndex: 1,
    explanation: 'La fuerza se mide en Newtons (N).',
  });
  assert.equal(bank.length, 1);
  assert.equal(bank[0].attempts, 1);

  // Recording same question increments attempts rather than duplicating
  bank = recordFailedQuestion(bank, {
    id: 'lesson:l1:q1',
    source: 'lesson',
    topic: 'Cinemática',
    prompt: '¿Cuál es la unidad SI de fuerza?',
    options: ['Julio', 'Newton', 'Vatio'],
    correctIndex: 1,
    explanation: 'La fuerza se mide en Newtons (N).',
  });
  assert.equal(bank.length, 1);
  assert.equal(bank[0].attempts, 2);

  // Resolving removes it from bank
  bank = resolveFailedQuestion(bank, 'lesson:l1:q1');
  assert.equal(bank.length, 0);
});

test('Admin helpers manage announcements, God Mode unlock, ranking edits, and analytics', () => {
  const mem = createMemoryStorage();
  saveGlobalAnnouncement(
    {
      active: true,
      message: 'Mantenimiento programado a las 23:00',
      tone: 'warning',
      updatedAt: '',
    },
    mem
  );
  const loaded = loadGlobalAnnouncement(mem);
  assert.equal(loaded.active, true);
  assert.equal(loaded.tone, 'warning');
  assert.equal(loaded.message, 'Mantenimiento programado a las 23:00');

  const unlocked = buildGodModeUnlockedProgress(createDefaultProgress('light', 'bachillerato'));
  assert.ok(Object.keys(unlocked.completedLessons).length > 100);
  assert.ok(Object.keys(unlocked.completedLevels).length >= 18);

  const analytics = computePlatformAnalytics();
  assert.equal(analytics.totalStages, 4);
  assert.ok(analytics.totalTopics > 50);
  assert.ok(analytics.totalExams >= 8);
  assert.ok(analytics.totalQuestions > 100);

  const seed = resetManagedPlayersToSeed();
  const target = seed[0];
  const updated = updateManagedPlayerStats(seed, target.id, 9999, 7777);
  assert.equal(updated[0].xp, 9999);
  assert.equal(updated[0].coins, 7777);
  const pruned = removeManagedPlayer(updated, target.id);
  assert.equal(pruned.length, seed.length - 1);
});
