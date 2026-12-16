import { useState } from 'react';
import { Cookie, SlidersHorizontal } from 'lucide-react';
import type { CookiePreferences } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getSafeLocalStorage } from '../utils/safeStorage';

export const COOKIE_STORAGE_KEY = 'kinetia_cookies_v1';

export function loadCookiePreferences(storage?: Storage): CookiePreferences | null {
  const store = getSafeLocalStorage(storage);
  if (!store) return null;
  try {
    const raw = store.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      typeof parsed.necessary !== 'boolean' ||
      typeof parsed.preferences !== 'boolean' ||
      typeof parsed.analytics !== 'boolean'
    ) {
      return null;
    }
    return {
      necessary: true,
      preferences: parsed.preferences,
      analytics: parsed.analytics,
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookiePreferences(prefs: CookiePreferences): void {
  const store = getSafeLocalStorage();
  if (!store) return;
  try {
    store.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

interface CookieBannerProps {
  visible: boolean;
  onSave: (prefs: CookiePreferences) => void;
  onOpenPolicy: () => void;
}

export function CookieBanner({ visible, onSave, onOpenPolicy }: CookieBannerProps) {
  const { t } = useLanguage();
  const [showConfig, setShowConfig] = useState(false);
  const [allowPreferences, setAllowPreferences] = useState(true);
  const [allowAnalytics, setAllowAnalytics] = useState(false);

  if (!visible) return null;

  const commit = (preferences: boolean, analytics: boolean) => {
    onSave({
      necessary: true,
      preferences,
      analytics,
      decidedAt: new Date().toISOString(),
    });
    setShowConfig(false);
  };

  return (
    <div
      role="region"
      aria-label={t('cookies.aria')}
      className="fixed bottom-4 left-4 right-4 md:right-auto md:max-w-xl z-40 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-2xl space-y-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 grid place-items-center shrink-0">
          <Cookie className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {t('cookies.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {t('cookies.desc')}{' '}
            <button
              type="button"
              onClick={onOpenPolicy}
              className="font-semibold text-sky-700 dark:text-sky-400 hover:underline"
            >
              {t('cookies.readPolicy')}
            </button>
          </p>
        </div>
      </div>

      {showConfig && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3.5 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{t('cookies.essentialTitle')}</p>
              <p className="text-slate-500 dark:text-slate-400">{t('cookies.essentialDesc')}</p>
            </div>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              {t('cookies.alwaysActive')}
            </span>
          </div>

          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{t('cookies.prefTitle')}</p>
              <p className="text-slate-500 dark:text-slate-400">{t('cookies.prefDesc')}</p>
            </div>
            <input
              type="checkbox"
              checked={allowPreferences}
              onChange={(e) => setAllowPreferences(e.target.checked)}
              className="w-4 h-4 accent-sky-600"
            />
          </label>

          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{t('cookies.analyticsTitle')}</p>
              <p className="text-slate-500 dark:text-slate-400">{t('cookies.analyticsDesc')}</p>
            </div>
            <input
              type="checkbox"
              checked={allowAnalytics}
              onChange={(e) => setAllowAnalytics(e.target.checked)}
              className="w-4 h-4 accent-sky-600"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => commit(true, true)}
          className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
        >
          {t('cookies.acceptAll')}
        </button>
        <button
          type="button"
          onClick={() => commit(false, false)}
          className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors"
        >
          {t('cookies.onlyNecessary')}
        </button>
        {showConfig ? (
          <button
            type="button"
            onClick={() => commit(allowPreferences, allowAnalytics)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            {t('cookies.saveConfig')}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowConfig(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('cookies.configure')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
