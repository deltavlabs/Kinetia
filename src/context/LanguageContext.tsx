import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { AcademicLevelId, SubjectId } from '../types';
import {
  SUPPORTED_LANGUAGES,
  detectInitialLanguage,
  getLocalizedLeagueName,
  getLocalizedStage,
  getLocalizedSubjectName,
  saveLanguagePreference,
  translateKey,
  translateTopicTitle,
  type LanguageCode,
  type LanguageOption,
  type LocalizedText,
  type TranslationKey,
} from '../locales/translations';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (next: LanguageCode) => void;
  languages: LanguageOption[];
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  stageText: (levelId: AcademicLevelId) => ReturnType<typeof getLocalizedStage>;
  subjectName: (subjectId: SubjectId) => string;
  leagueName: (spanishLeagueName: string) => string;
  topicTitle: (title: LocalizedText) => { text: string; isFallback: boolean };
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => detectInitialLanguage());

  useEffect(() => {
    saveLanguagePreference(lang);
    const opt = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
    if (typeof document !== 'undefined' && opt) {
      document.documentElement.lang = opt.htmlLang;
    }
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
  }, []);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => translateKey(lang, key, vars),
    [lang]
  );

  const stageText = useCallback(
    (levelId: AcademicLevelId) => getLocalizedStage(lang, levelId),
    [lang]
  );

  const subjectName = useCallback(
    (subjectId: SubjectId) => getLocalizedSubjectName(lang, subjectId),
    [lang]
  );

  const leagueName = useCallback(
    (spanishLeagueName: string) => getLocalizedLeagueName(lang, spanishLeagueName),
    [lang]
  );

  const topicTitle = useCallback(
    (title: LocalizedText) => translateTopicTitle(lang, title),
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      languages: SUPPORTED_LANGUAGES,
      t,
      stageText,
      subjectName,
      leagueName,
      topicTitle,
    }),
    [lang, setLang, t, stageText, subjectName, leagueName, topicTitle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Graceful fallback if rendered outside provider (e.g. isolated test)
    return {
      lang: 'es',
      setLang: () => undefined,
      languages: SUPPORTED_LANGUAGES,
      t: (key, vars) => translateKey('es', key, vars),
      stageText: (levelId) => getLocalizedStage('es', levelId),
      subjectName: (subjectId) => getLocalizedSubjectName('es', subjectId),
      leagueName: (name) => getLocalizedLeagueName('es', name),
      topicTitle: (title) => translateTopicTitle('es', title),
    };
  }
  return ctx;
}

/**
 * Subtle, non-intrusive indicator shown only when long-form Spanish curriculum or
 * Spanish official exam statements are rendered while another UI language is selected.
 */
export const ContentFallbackNotice: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, t } = useLanguage();
  if (lang === 'es') return null;
  return (
    <span
      data-testid="content-fallback-badge"
      className={`inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 ${className}`}
    >
      {t('common.contentFallbackBadge')}
    </span>
  );
};
