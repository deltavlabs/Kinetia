import type { AcademicLevelId, SubjectId } from '../types';
import { es, type TranslationDictionary, type TranslationKey } from './es';
import { en } from './en';

export type { TranslationDictionary, TranslationKey };

export type LanguageCode = 'es' | 'en';

export type LocalizedText = string | { es: string; en: string };

export function resolveLocalizedText(value: LocalizedText, lang: LanguageCode = 'es'): string {
  if (typeof value === 'string') return value;
  return value[lang] || value.es || value.en || '';
}

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  flag: string;
  htmlLang: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', flag: '🇪🇸', htmlLang: 'es' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', flag: '🇬🇧', htmlLang: 'en' },
];

export const VALID_LANGUAGE_CODES: LanguageCode[] = ['es', 'en'];
export const LANGUAGE_STORAGE_KEY = 'kinetia_lang_v1';

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  es,
  en,
};

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === 'string' && VALID_LANGUAGE_CODES.includes(value as LanguageCode);
}

/**
 * Pure, testable language detector:
 * 1) Persisted language in localStorage (if valid).
 * 2) Browser preferred languages matching ES or EN.
 * 3) Clean fallback to Spanish ('es').
 */
export function detectInitialLanguage(
  storage?: Storage,
  navigatorLangs?: readonly string[]
): LanguageCode {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (store) {
    try {
      const saved = store.getItem(LANGUAGE_STORAGE_KEY);
      if (isLanguageCode(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
  }

  const langs: readonly string[] =
    navigatorLangs ??
    (typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);

  for (const raw of langs) {
    if (typeof raw !== 'string') continue;
    const prefix = raw.trim().toLowerCase().split(/[-_]/)[0];
    if (isLanguageCode(prefix)) return prefix;
  }

  return 'es';
}

export function saveLanguagePreference(lang: LanguageCode, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Resolves a translation key with automatic fallback to ES then EN,
 * ensuring no empty strings or raw keys like "nav.home" ever leak to the UI.
 */
export function translateKey(
  lang: LanguageCode,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.es;
  let template = dict[key] || TRANSLATIONS.es[key] || TRANSLATIONS.en[key] || '';
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      template = template.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return template;
}

export function getLocalizedStage(lang: LanguageCode, levelId: AcademicLevelId) {
  return {
    shortLabel: translateKey(lang, `level.${levelId}.short` as TranslationKey),
    label: translateKey(lang, `level.${levelId}.label` as TranslationKey),
    ageRange: translateKey(lang, `level.${levelId}.age` as TranslationKey),
    tagline: translateKey(lang, `level.${levelId}.tagline` as TranslationKey),
    pedagogyNote: translateKey(lang, `level.${levelId}.note` as TranslationKey),
  };
}

export function getLocalizedSubjectName(lang: LanguageCode, subjectId: SubjectId): string {
  return translateKey(lang, `subject.${subjectId}` as TranslationKey);
}

const LEAGUE_NAMES: Record<string, Record<LanguageCode, string>> = {
  bronce: { es: 'Bronce', en: 'Bronze' },
  plata: { es: 'Plata', en: 'Silver' },
  oro: { es: 'Oro', en: 'Gold' },
  diamante: { es: 'Diamante', en: 'Diamond' },
};

export function getLocalizedLeagueName(lang: LanguageCode, leagueIdOrName: string): string {
  const normalized = leagueIdOrName.trim().toLowerCase().replace(/^liga\s+/, '');
  return LEAGUE_NAMES[normalized]?.[lang] ?? leagueIdOrName;
}

/**
 * Resolves topic titles cleanly without regex/word-by-word replacement (zero Spanglish).
 * Bilingual { es, en } titles translate cleanly; legacy single-string Spanish titles stay intact as canonical text.
 */
export function translateTopicTitle(
  lang: LanguageCode,
  title: LocalizedText
): { text: string; isFallback: boolean } {
  if (typeof title !== 'string') {
    return {
      text: resolveLocalizedText(title, lang),
      isFallback: false,
    };
  }
  return {
    text: title,
    isFallback: lang !== 'es',
  };
}
