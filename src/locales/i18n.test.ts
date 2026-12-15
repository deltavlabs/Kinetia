import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  VALID_LANGUAGE_CODES,
  detectInitialLanguage,
  getLocalizedLeagueName,
  getLocalizedStage,
  getLocalizedSubjectName,
  saveLanguagePreference,
  translateKey,
  translateTopicTitle,
  type LanguageCode,
  type TranslationKey,
} from './translations';
import { STORAGE_KEY as PROGRESS_KEY, loadProgress } from '../engine/progress';
import { COOKIE_STORAGE_KEY, loadCookiePreferences } from '../components/CookieBanner';
import { STUDY_TOOLS_KEY, loadStudyToolsState } from '../services/studyToolsService';
import { loadSocialState } from '../services/socialService';
import { getCurrentSession } from '../services/authService';
import { loadDailyMissions } from '../services/missionsService';

function createMemoryStorage(initial: Record<string, string> = {}): Storage {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? (map.get(key) as string) : null;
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

test('All 5 locales have 100% key parity and zero empty values', () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 5);
  assert.deepEqual(VALID_LANGUAGE_CODES, ['es', 'en', 'fr', 'de', 'pt']);

  const canonicalKeys = Object.keys(TRANSLATIONS.es).sort();
  assert.ok(canonicalKeys.length >= 200, 'Expected rich translation dictionary');

  for (const lang of VALID_LANGUAGE_CODES) {
    const dict = TRANSLATIONS[lang];
    const keys = Object.keys(dict).sort();
    assert.deepEqual(
      keys,
      canonicalKeys,
      `Locale "${lang}" must have exact key parity with canonical "es"`
    );
    for (const k of canonicalKeys as TranslationKey[]) {
      const val = dict[k];
      assert.equal(typeof val, 'string', `Locale "${lang}" key "${k}" must be string`);
      assert.ok(val.trim().length > 0, `Locale "${lang}" key "${k}" must not be empty`);
      assert.notEqual(val.trim(), k, `Locale "${lang}" key "${k}" must not equal raw key`);
    }
  }
});

test('detectInitialLanguage prioritizes storage, then navigator languages, then ES fallback', () => {
  // 1. Saved preference wins over browser language
  const storedFr = createMemoryStorage({ [LANGUAGE_STORAGE_KEY]: 'fr' });
  assert.equal(detectInitialLanguage(storedFr, ['en-US', 'de-DE']), 'fr');

  // 2. Corrupted storage value falls through to browser language
  const badStored = createMemoryStorage({ [LANGUAGE_STORAGE_KEY]: 'xx-invalid' });
  assert.equal(detectInitialLanguage(badStored, ['de-AT']), 'de');

  // 3. Regional variants map to their 2-letter supported code
  const empty = createMemoryStorage();
  assert.equal(detectInitialLanguage(empty, ['en-GB']), 'en');
  assert.equal(detectInitialLanguage(empty, ['fr-CA']), 'fr');
  assert.equal(detectInitialLanguage(empty, ['de-CH']), 'de');
  assert.equal(detectInitialLanguage(empty, ['pt-BR']), 'pt');
  assert.equal(detectInitialLanguage(empty, ['es-MX']), 'es');

  // 4. Unsupported browser languages fall back cleanly to Spanish ('es')
  assert.equal(detectInitialLanguage(empty, ['ja-JP', 'ko-KR']), 'es');
  assert.equal(detectInitialLanguage(empty, []), 'es');

  // 5. Persistence round-trip
  saveLanguagePreference('pt', empty);
  assert.equal(empty.getItem(LANGUAGE_STORAGE_KEY), 'pt');
  assert.equal(detectInitialLanguage(empty, ['en-US']), 'pt');
});

test('translateKey interpolates variables and helper functions localize across all 5 languages', () => {
  assert.equal(translateKey('en', 'nav.home'), 'Home');
  assert.equal(translateKey('fr', 'nav.exams'), 'Examens');
  assert.equal(translateKey('de', 'nav.courses'), 'Kurse');
  assert.equal(translateKey('pt', 'nav.ranking'), 'Ranking');

  assert.equal(
    translateKey('en', 'exams.showingCount', { shown: 4, total: 10 }),
    'Showing 4 of 10 solved official exams'
  );

  assert.equal(getLocalizedStage('en', 'universidad').shortLabel, 'University');
  assert.equal(getLocalizedStage('de', 'secundaria').shortLabel, 'Sekundarstufe');
  assert.equal(getLocalizedSubjectName('fr', 'quimica'), 'Chimie');
  assert.equal(getLocalizedSubjectName('pt', 'ingenieria'), 'Engenharia');

  assert.equal(getLocalizedLeagueName('en', 'oro'), 'Gold');
  assert.equal(getLocalizedLeagueName('fr', 'Plata'), 'Argent');
  assert.equal(getLocalizedLeagueName('de', 'Liga Plata'), 'Silber');
  assert.equal(getLocalizedLeagueName('pt', 'oro'), 'Ouro');

  const enTopic = translateTopicTitle('en', 'Tema 3: Derivadas y Aplicaciones');
  assert.equal(enTopic.text, 'Topic 3: Derivatives & Applications');
  assert.equal(enTopic.isFallback, false);

  const esTopic = translateTopicTitle('es', 'Tema 3: Derivadas y Aplicaciones');
  assert.equal(esTopic.text, 'Tema 3: Derivadas y Aplicaciones');
  assert.equal(esTopic.isFallback, false);
});

test('Corrupted or malformed localStorage never crashes any Kinetia persistence store', () => {
  const corruptPayloads = ['null', '123', '[]', '""', '{broken json', '{"xp":"NaN","completedLevels":null}'];

  for (const payload of corruptPayloads) {
    const store = createMemoryStorage({
      [PROGRESS_KEY]: payload,
      [COOKIE_STORAGE_KEY]: payload,
      [STUDY_TOOLS_KEY]: payload,
      kinetia_social_v1: payload,
      kinetia_accounts_v1: payload,
      kinetia_session_v1: payload,
      kinetia_missions_v1: payload,
    });

    const progress = loadProgress(store);
    assert.equal(typeof progress.xp, 'number');
    assert.ok(Number.isFinite(progress.xp));
    assert.ok(typeof progress.completedLevels === 'object' && progress.completedLevels !== null);

    const cookies = loadCookiePreferences(store);
    assert.equal(cookies, null);

    const tools = loadStudyToolsState(store);
    assert.ok(Array.isArray(tools.plannedExams));
    assert.equal(typeof tools.favorites, 'object');
    assert.equal(typeof tools.notes, 'object');

    const social = loadSocialState(store);
    assert.ok(Array.isArray(social.friendIds));
    assert.ok(Array.isArray(social.incomingRequests));

    const session = getCurrentSession(store);
    assert.equal(session.isGuest, true);
    assert.ok(session.friendCode.startsWith('KIN-'));

    const missions = loadDailyMissions('2026-12-15', store);
    assert.equal(missions.dateIso, '2026-12-15');
    assert.equal(missions.missions.length, 3);
  }
});

test('All 5 languages have valid htmlLang metadata', () => {
  const expected: Record<LanguageCode, string> = {
    es: 'es',
    en: 'en',
    fr: 'fr',
    de: 'de',
    pt: 'pt',
  };
  for (const opt of SUPPORTED_LANGUAGES) {
    assert.equal(opt.htmlLang, expected[opt.code]);
  }
});
