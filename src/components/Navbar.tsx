import { BookMarked, EyeOff, Globe, GraduationCap, Menu, Moon, Search, Shield, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import type { LanguageCode, TranslationKey } from '../locales/translations';
import type { AudioPrefs } from '../services/soundEngine';
import type { AcademicLevelId, RouteId, UserAccount } from '../types';
import { KinetiaLogo } from './KinetiaLogo';
import { UserAvatar } from './UserAvatar';
import { FocusModeWidget } from './FocusModeWidget';

interface NavbarProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  academicLevel: AcademicLevelId;
  onChangeAcademicLevel: (level: AcademicLevelId) => void;
  onOpenSearch: () => void;
  onOpenNotebook?: () => void;
  notebookCount?: number;
  xp: number;
  coins: number;
  account: UserAccount;
  onOpenAuth: () => void;
  audioPrefs: AudioPrefs;
  onUpdateAudioPrefs: (next: AudioPrefs) => void;
  studentPreviewMode?: boolean;
  onExitStudentPreview?: () => void;
  onOpenFeedback?: () => void;
}

const NAV_ITEMS: { id: RouteId; labelKey: TranslationKey }[] = [
  { id: 'landing', labelKey: 'nav.home' },
  { id: 'courses', labelKey: 'nav.courses' },
  { id: 'labs', labelKey: 'nav.labs' },
  { id: 'exams', labelKey: 'nav.exams' },
  { id: 'arcade', labelKey: 'nav.arcade' },
  { id: 'ranking', labelKey: 'nav.ranking' },
  { id: 'profile', labelKey: 'nav.profile' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  theme,
  onToggleTheme,
  academicLevel,
  onChangeAcademicLevel,
  onOpenSearch,
  onOpenNotebook,
  notebookCount = 0,
  xp,
  coins,
  account,
  onOpenAuth,
  audioPrefs,
  onUpdateAudioPrefs,
  studentPreviewMode = false,
  onExitStudentPreview,
  onOpenFeedback,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, languages, t, stageText } = useLanguage();

  const handleNav = (id: RouteId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Zone 1: Brand SVG Logo + Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          aria-label={t('nav.homeLogoAria')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg py-1 shrink-0 cursor-pointer"
        >
          <KinetiaLogo size={26} />
        </button>

        {/* Zone 2: 6 clean single-line navigation links */}
        <nav aria-label={t('nav.mainAria')} className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          {NAV_ITEMS.map((item) => {
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-semibold transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer ${
                  active
                    ? 'text-sky-700 dark:text-sky-400 border-sky-600 dark:border-sky-400'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {t(item.labelKey)}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Academic Stage + Language + Search + Notebook + Focus + Theme + Account */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Global Academic Level Selector (Desktop) */}
          <div className="hidden sm:flex items-center gap-1 px-2 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
            <GraduationCap className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <label htmlFor="nav-academic-level" className="sr-only">
              {t('nav.levelAria')}
            </label>
            <select
              id="nav-academic-level"
              data-testid="nav-level-select"
              value={academicLevel}
              onChange={(e) => onChangeAcademicLevel(e.target.value as AcademicLevelId)}
              className="bg-transparent text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer max-w-[98px]"
            >
              {ACADEMIC_LEVELS.map((lvl) => (
                <option key={lvl.id} value={lvl.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                  {stageText(lvl.id).shortLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Compact Multi-Language Selector (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-1 px-2 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
            <Globe className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
            <label htmlFor="nav-lang-select" className="sr-only">
              {t('nav.languageAria')}
            </label>
            <select
              id="nav-lang-select"
              data-testid="nav-lang-select"
              aria-label={t('nav.languageAria')}
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
            >
              {languages.map((opt) => (
                <option
                  key={opt.code}
                  value={opt.code}
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                >
                  {opt.shortLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Global Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            data-testid="nav-search-btn"
            aria-label={t('nav.searchAria')}
            className="inline-flex items-center justify-center gap-1.5 w-9 2xl:w-auto 2xl:px-2.5 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden 2xl:inline text-xs font-medium">{t('nav.search')}</span>
            <kbd className="hidden 2xl:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          {/* Study Notebook Trigger */}
          {onOpenNotebook && (
            <button
              type="button"
              onClick={onOpenNotebook}
              data-testid="nav-notebook-btn"
              aria-label={t('nav.notebookAria')}
              className="relative w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 grid place-items-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
            >
              <BookMarked className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {notebookCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold grid place-items-center">
                  {notebookCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav('profile')}
            aria-label={t('nav.progressAria', { xp, coins })}
            className="hidden 2xl:inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 px-1.5 cursor-pointer"
          >
            <span className="font-bold text-slate-900 dark:text-white">{xp} XP</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">{coins}★</span>
          </button>

          <FocusModeWidget
            audioPrefs={audioPrefs}
            onUpdateAudioPrefs={onUpdateAudioPrefs}
          />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t('nav.themeLight') : t('nav.themeDark')}
            className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 grid place-items-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {account.role === 'admin' && !studentPreviewMode && (
            <button
              type="button"
              data-testid="nav-admin-btn"
              onClick={() => handleNav('admin')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeRoute === 'admin'
                  ? 'bg-indigo-700 text-white ring-2 ring-indigo-400/50'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">{t('nav.adminPanel')}</span>
            </button>
          )}

          {account.role === 'admin' && studentPreviewMode && onExitStudentPreview && (
            <button
              type="button"
              data-testid="nav-exit-student-preview"
              onClick={onExitStudentPreview}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('nav.studentPreviewExit')}</span>
            </button>
          )}

          {account.isGuest ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center px-3 h-9 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
            >
              {t('nav.signIn')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('profile')}
              aria-label={account.displayName}
              className={`hidden sm:inline-flex items-center gap-2 h-9 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors shrink-0 cursor-pointer ${
                account.role === 'admin' ? 'px-1' : 'pl-1 pr-2.5'
              }`}
            >
              <UserAvatar avatar={account.avatar} size="sm" />
              <span
                className={`text-xs font-bold text-slate-800 dark:text-slate-100 max-w-[78px] truncate ${
                  account.role === 'admin' ? 'hidden 2xl:inline pr-1.5' : 'hidden xl:inline'
                }`}
              >
                {account.displayName}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            data-testid="mobile-menu-btn"
            className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 grid place-items-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label={t('nav.mobileAria')}
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-3"
        >
          {/* Mobile Language Switcher */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('nav.languageAria')}
            </p>
            <div data-testid="mobile-lang-switcher" className="grid grid-cols-2 gap-1.5">
              {languages.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    data-testid={`mobile-lang-${opt.code}`}
                    onClick={() => setLang(opt.code)}
                    aria-pressed={active}
                    className={`py-2 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Academic Stage Switcher */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('nav.levelAria')}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {ACADEMIC_LEVELS.map((lvl) => {
                const st = stageText(lvl.id);
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => onChangeAcademicLevel(lvl.id)}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold text-left transition-colors cursor-pointer ${
                      academicLevel === lvl.id
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div>{st.shortLabel}</div>
                    <div className="text-[10px] font-normal opacity-75">{st.ageRange}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
            {onOpenNotebook && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenNotebook();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 cursor-pointer"
              >
                {t('nav.notebook')} ({notebookCount})
              </button>
            )}
            {account.role === 'admin' && !studentPreviewMode && (
              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-xl text-sm font-extrabold bg-indigo-600 text-white cursor-pointer"
              >
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>{t('nav.adminPanel')}</span>
              </button>
            )}
            {account.role === 'admin' && studentPreviewMode && onExitStudentPreview && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onExitStudentPreview();
                }}
                className="w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-xl text-sm font-extrabold bg-amber-500 text-slate-950 cursor-pointer"
              >
                <EyeOff className="w-4 h-4" aria-hidden="true" />
                <span>{t('nav.studentPreviewExit')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNav('references')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              {t('footer.references')}
            </button>
            {onOpenFeedback && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenFeedback();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer"
              >
                {lang === 'en' ? 'Suggest improvement / Report bug' : 'Sugerir mejora / Reportar error'}
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
              {xp} XP · {coins}★
            </span>
            {account.isGuest ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="px-3.5 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold cursor-pointer"
              >
                {t('nav.signInOrCreate')}
              </button>
            ) : (
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                @{account.username}
              </span>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
