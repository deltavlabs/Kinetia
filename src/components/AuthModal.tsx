import { useState } from 'react';
import { AlertCircle, Loader2, X } from 'lucide-react';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import type { AcademicLevelId, AvatarConfig, UserAccount } from '../types';
import { AVATAR_COLORS, AVATAR_ICONS, UserAvatar } from './UserAvatar';
import { KinetiaLogo } from './KinetiaLogo';
import { useLanguage } from '../context/LanguageContext';

type AuthResult = { ok: true; account: UserAccount } | { ok: false; error: string };

interface AuthModalProps {
  open: boolean;
  initialAcademicLevel?: AcademicLevelId;
  onClose: () => void;
  onRegister: (params: {
    username: string;
    email: string;
    password: string;
    avatar: AvatarConfig;
    academicLevel: AcademicLevelId;
  }) => Promise<AuthResult> | AuthResult;
  onLogin: (params: {
    identifier: string;
    password: string;
  }) => Promise<AuthResult> | AuthResult;
  onProviderLogin?: (
    provider: 'google' | 'github',
    academicLevel: AcademicLevelId
  ) => Promise<AuthResult> | AuthResult;
  onContinueGuest: () => void;
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A11.99 11.99 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function AuthModal({
  open,
  initialAcademicLevel = 'secundaria',
  onClose,
  onRegister,
  onLogin,
  onProviderLogin,
  onContinueGuest,
}: AuthModalProps) {
  const { lang, t, stageText } = useLanguage();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState<AvatarConfig>({ color: 'sky', icon: 'orbit' });
  const [academicLevel, setAcademicLevel] = useState<AcademicLevelId>(initialAcademicLevel);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res =
        mode === 'register'
          ? await onRegister({ username, email, password, avatar, academicLevel })
          : await onLogin({ identifier, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onClose();
    } catch (err) {
      console.error('[Kinetia AuthModal] Email auth unexpected error:', err);
      setError(
        err instanceof Error
          ? err.message
          : lang === 'en'
          ? 'Unexpected error while signing in.'
          : 'Error inesperado al iniciar sesión.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOAuthClick = async (provider: 'google' | 'github') => {
    if (!onProviderLogin || submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await onProviderLogin(provider, academicLevel);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onClose();
    } catch (err) {
      console.error(`[Kinetia AuthModal] OAuth (${provider}) unexpected error:`, err);
      setError(
        err instanceof Error
          ? err.message
          : lang === 'en'
          ? 'Unexpected error while opening the sign-in popup.'
          : 'Error inesperado al abrir la ventana de inicio de sesión.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <KinetiaLogo size={28} />
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label={t('common.close')}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            data-testid="auth-tab-login"
            disabled={submitting}
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t('auth.tabLogin')}
          </button>
          <button
            type="button"
            data-testid="auth-tab-register"
            disabled={submitting}
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t('auth.tabRegister')}
          </button>
        </div>

        <h2 id="auth-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white">
          {mode === 'register' ? t('auth.titleRegister') : t('auth.titleLogin')}
        </h2>

        {/* 100% Free Firebase OAuth Providers: Google & GitHub only */}
        {onProviderLogin && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                data-testid="auth-google-btn"
                disabled={submitting}
                onClick={() => handleOAuthClick('google')}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                <GoogleIcon />
                <span>{t('auth.googleBtn')}</span>
              </button>
              <button
                type="button"
                data-testid="auth-github-btn"
                disabled={submitting}
                onClick={() => handleOAuthClick('github')}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                <GitHubIcon />
                <span>{t('auth.githubBtn')}</span>
              </button>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
              <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t('auth.orEmail')}
              </span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            data-testid="auth-error-banner"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300 break-words"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' ? (
            <>
              <div className="flex items-center gap-4">
                <UserAvatar avatar={avatar} size="lg" />
                <div className="space-y-2 flex-1">
                  <div className="flex gap-1.5">
                    {AVATAR_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={lang === 'en' ? `Color ${c.labelEn}` : `Color ${c.label}`}
                        onClick={() => setAvatar((a) => ({ ...a, color: c.id }))}
                        className={`w-6 h-6 rounded-full ${c.bg} cursor-pointer ${
                          avatar.color === c.id ? 'ring-2 ring-offset-2 ring-sky-500 dark:ring-offset-slate-900' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    {AVATAR_ICONS.map((ic) => (
                      <button
                        key={ic.id}
                        type="button"
                        aria-label={lang === 'en' ? `Icon ${ic.labelEn}` : `Icono ${ic.label}`}
                        onClick={() => setAvatar((a) => ({ ...a, icon: ic.id }))}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          avatar.icon === ic.id
                            ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-500'
                        }`}
                      >
                        <ic.Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="reg-username" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.username')}
                </label>
                <input
                  id="reg-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="lucia_physics"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.email')}
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <p className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('auth.stage')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ACADEMIC_LEVELS.map((lvl) => {
                    const loc = stageText(lvl.id);
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setAcademicLevel(lvl.id)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          academicLevel === lvl.id
                            ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <div className="text-xs font-bold">{loc.shortLabel}</div>
                        <div className="text-[10px] opacity-75">{loc.ageRange}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="login-id" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('auth.email')}
              </label>
              <input
                id="login-id"
                data-testid="auth-login-identifier"
                type="email"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="name@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {t('auth.password')}
            </label>
            <input
              id="auth-password"
              data-testid="auth-password-input"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            data-testid="auth-submit-btn"
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{mode === 'register' ? t('auth.submitRegister') : t('auth.submitLogin')}</span>
          </button>
        </form>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-center space-y-1.5">
          <button
            type="button"
            disabled={submitting}
            data-testid="auth-guest-btn"
            onClick={() => {
              onContinueGuest();
              onClose();
            }}
            className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            {t('auth.guestBtn')}
          </button>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {t('auth.freeSyncNote')}
          </p>
        </div>
      </div>
    </div>
  );
}
