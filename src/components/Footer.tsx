import type { RouteId, SubjectId } from '../types';
import { KinetiaLogo } from './KinetiaLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenSubject: (subject: SubjectId) => void;
  onOpenCookieConfig: () => void;
  onOpenFeedback?: () => void;
}

export function Footer({ onNavigate, onOpenSubject, onOpenCookieConfig, onOpenFeedback }: FooterProps) {
  const { lang, t, subjectName } = useLanguage();

  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <button type="button" onClick={() => onNavigate('landing')}>
            <KinetiaLogo size={28} />
          </button>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('footer.tagline')}
          </p>
          <div className="pt-1 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            <p className="font-bold text-slate-800 dark:text-slate-200">
              {t('footer.developedBy')}{' '}
              <a
                href="https://delta-v-labs.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 dark:text-sky-400 hover:underline"
              >
                DeltaV Labs
              </a>
            </p>
            <p>
              {t('footer.contactLabel')}:{' '}
              <a
                href="mailto:deltavlabs.dev@gmail.com"
                data-testid="footer-contact-email"
                className="font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                deltavlabs.dev@gmail.com
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs font-semibold">
              <a
                href="https://delta-v-labs.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
              >
                Web
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href="https://github.com/deltavlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href="https://www.linkedin.com/company/deltav-labs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-400 hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white">{t('footer.colPlatform')}</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <li>
              <button type="button" onClick={() => onNavigate('courses')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.coursesAndFormulas')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('labs')} className="font-semibold text-sky-700 dark:text-sky-400 hover:underline transition-colors cursor-pointer">
                {lang === 'en' ? 'STEM Labs' : `${t('nav.labs')} STEM`}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('exams')} className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline transition-colors cursor-pointer">
                {t('footer.officialExams')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('arcade')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.arcadeAndLabs')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('ranking')} className="hover:text-slate-900 dark:hover:text-white transition-colors">
                {t('footer.rankingAndFriends')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('profile')} className="hover:text-slate-900 dark:hover:text-white transition-colors">
                {t('footer.profileAndCerts')}
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white">{t('footer.colSubjects')}</h3>
          <ul className="grid grid-cols-1 gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {(
              [
                'matematicas',
                'fisica',
                'quimica',
                'ingenieria',
                'computer_science',
                'electronics',
                'aerospace',
                'data_science',
              ] as SubjectId[]
            ).map((subj) => (
              <li key={subj}>
                <button
                  type="button"
                  onClick={() => onOpenSubject(subj)}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left cursor-pointer"
                >
                  {subjectName(subj)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white">{t('footer.colLegal')}</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <li>
              <button
                type="button"
                data-testid="footer-verify-link"
                onClick={() => onNavigate('verify')}
                className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline transition-colors text-left cursor-pointer"
              >
                {t('footer.verifyCert')}
              </button>
            </li>
            <li>
              <button
                type="button"
                data-testid="footer-creator-link"
                onClick={() => onNavigate('about-creator')}
                className="font-semibold text-slate-800 dark:text-slate-200 hover:underline transition-colors text-left cursor-pointer"
              >
                {t('footer.aboutCreator')}
              </button>
            </li>
            <li>
              <button
                type="button"
                data-testid="footer-references-link"
                onClick={() => onNavigate('references')}
                className="font-bold text-sky-700 dark:text-sky-400 hover:underline transition-colors text-left cursor-pointer"
              >
                {t('footer.references')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('legal-about')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.about')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('legal-terms')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.terms')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('legal-privacy')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.privacy')}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCookieConfig} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                {t('footer.cookieConfig')}
              </button>
            </li>
            {onOpenFeedback && (
              <li>
                <button
                  type="button"
                  data-testid="footer-feedback-btn"
                  onClick={onOpenFeedback}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:underline transition-colors text-left cursor-pointer"
                >
                  {lang === 'en' ? 'Suggest improvement / Report bug' : 'Sugerir mejora / Reportar error'}
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>{t('footer.copyright')}</p>
          <button
            type="button"
            onClick={() => onNavigate('references')}
            className="font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            {t('footer.viewOpenSources')}
          </button>
        </div>
      </div>
    </footer>
  );
}
