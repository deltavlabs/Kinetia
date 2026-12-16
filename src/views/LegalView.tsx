import { ArrowLeft } from 'lucide-react';
import type { LegalPageId, RouteId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface LegalViewProps {
  page: LegalPageId;
  onNavigate: (route: RouteId) => void;
  onOpenCookieConfig: () => void;
}

export function LegalView({ page, onNavigate, onOpenCookieConfig }: LegalViewProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
  const tabs: { id: LegalPageId; route: RouteId; label: string }[] = [
    { id: 'about', route: 'legal-about', label: t('legal.about') },
    { id: 'terms', route: 'legal-terms', label: t('legal.terms') },
    { id: 'privacy', route: 'legal-privacy', label: t('legal.privacy') },
    { id: 'cookies', route: 'legal-cookies', label: t('legal.cookies') },
  ];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t('common.back')}
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          {tabs.map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              onClick={() => onNavigate(tabItem.route)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                tabItem.id === page
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {tabItem.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 space-y-5 shadow-xs text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {page === 'about' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.about')}
            </h1>
            {isEn ? (
              <>
                <p>
                  <strong>Kinetia</strong> is an open educational initiative developed by{' '}
                  <strong>DeltaV Labs</strong> with the conviction that physics, mathematics, and
                  engineering should never be a wall of intimidating formulas, but an interactive
                  visual playground accessible to everyone. Direct contact:{' '}
                  <a
                    href="mailto:deltavlabs.dev@gmail.com"
                    className="font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    deltavlabs.dev@gmail.com
                  </a>
                  .
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  Our Pedagogical Philosophy
                </h2>
                <p>
                  We combine four proven pillars of modern STEM education: concise hands-on
                  explanations where you touch the phenomenon first, real-time 60 FPS physics
                  simulators, progressive subject learning paths, and healthy gamification based on
                  streaks, daily missions, and friendly leagues.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  Open and Free Forever
                </h2>
                <p>
                  All core Kinetia content runs directly in the browser without requiring expensive
                  hardware or downloads, on both desktop and mobile devices, so students, teachers,
                  and families can use it in class or at home.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Kinetia</strong> es una iniciativa educativa abierta desarrollada por{' '}
                  <strong>DeltaV Labs</strong> con la convicción de que la física, las matemáticas y la
                  ingeniería no deberían ser un muro de fórmulas incomprensibles, sino un patio de
                  experimentación visual accesible para cualquier persona. Contacto directo:{' '}
                  <a
                    href="mailto:deltavlabs.dev@gmail.com"
                    className="font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    deltavlabs.dev@gmail.com
                  </a>
                  .
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  Nuestra filosofía pedagógica
                </h2>
                <p>
                  Combinamos cuatro pilares probados de la educación moderna: explicaciones breves y
                  táctiles donde primero tocas el fenómeno, simuladores físicos en tiempo real a 60 FPS,
                  rutas progresivas por asignaturas y gamificación sana basada en rachas, misiones
                  diarias y ligas amistosas.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  Abierto y gratuito para siempre
                </h2>
                <p>
                  Todo el contenido fundamental de Kinetia funciona directamente en el navegador sin
                  requerir hardware costoso ni descargas, tanto en ordenador como en teléfono móvil, para
                  que estudiantes, docentes y familias puedan usarlo en el aula o en casa.
                </p>
              </>
            )}
          </>
        )}

        {page === 'terms' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.terms')}
            </h1>
            {isEn ? (
              <>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Last updated: December 2026
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  1. Use of the Educational Platform
                </h2>
                <p>
                  Kinetia provides interactive simulators, visual lessons, and engineering
                  challenges strictly for educational and outreach purposes. You may use the
                  platform free of charge for personal study or academic settings.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  2. Accounts, Display Names, and Fair Play
                </h2>
                <p>
                  When creating an account or choosing a display name for leaderboards and friends,
                  you agree to use respectful identifiers and not to maliciously tamper with the
                  operation of the application.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  3. Accuracy of Simulations
                </h2>
                <p>
                  Kinetia simulators use rigorous physical and mathematical models with pedagogical
                  simplifications (for example, neglecting air drag in basic projectile motion).
                  They must not be used as calculation tools for real-world structural or electrical
                  design without certified professional supervision.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Última actualización: diciembre de 2026
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  1. Uso de la plataforma educativa
                </h2>
                <p>
                  Kinetia ofrece simuladores interactivos, lecciones visuales y retos de ingeniería con
                  fines estrictamente educativos y divulgativos. Puedes utilizar la plataforma de forma
                  gratuita para aprendizaje personal o en entornos académicos.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  2. Cuentas, apodos y convivencia en el ranking
                </h2>
                <p>
                  Al crear una cuenta o elegir un nombre visible para el ranking y el sistema de amigos,
                  te comprometes a utilizar identificadores respetuosos y a no alterar de forma
                  maliciosa el funcionamiento de la aplicación.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  3. Precisión de las simulaciones
                </h2>
                <p>
                  Los simuladores de Kinetia emplean modelos físicos y matemáticos rigurosos con
                  simplificaciones pedagógicas (por ejemplo, ausencia de rozamiento del aire en tiro
                  parabólico básico). No deben emplearse como herramienta de cálculo para diseño
                  estructural o eléctrico real sin supervisión profesional certificada.
                </p>
              </>
            )}
          </>
        )}

        {page === 'privacy' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.privacy')}
            </h1>
            {isEn ? (
              <>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Data minimization commitment (GDPR)
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  1. What Data We Store
                </h2>
                <p>
                  At Kinetia (DeltaV Labs), your academic progress (XP, coins, completed levels,
                  daily missions, badges, and certificates) is stored locally in{' '}
                  <code>localStorage</code> in guest mode and, if you choose to sign in with Google,
                  GitHub, or email, securely synced to Cloud Firestore so you can keep it across
                  devices. We never sell or share personal data with third parties. For privacy
                  inquiries write to{' '}
                  <a
                    href="mailto:deltavlabs.dev@gmail.com"
                    className="font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    deltavlabs.dev@gmail.com
                  </a>
                  .
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  2. Controlling and Deleting Your Data
                </h2>
                <p>
                  You can update your display name and avatar anytime from the Profile section, sign
                  out to return to guest mode, or wipe all local progress with one click using
                  “Reset local progress”.
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  3. Child & Student Safety
                </h2>
                <p>
                  Kinetia is designed to be safe for children and students: it contains no open
                  chat with strangers and no intrusive advertising.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Compromiso de minimización de datos (RGPD / GDPR)
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  1. Qué datos almacenamos
                </h2>
                <p>
                  En Kinetia (DeltaV Labs), tu progreso académico (XP, monedas, niveles superados,
                  misiones diarias, medallas y certificados) se guarda de forma local en{' '}
                  <code>localStorage</code> en modo invitado y, si decides iniciar sesión con Google,
                  GitHub o correo electrónico, se sincroniza de forma segura en Cloud Firestore para que
                  puedas conservarlo entre dispositivos. No vendemos ni cedemos datos personales a
                  terceros. Para consultas de privacidad escribe a{' '}
                  <a
                    href="mailto:deltavlabs.dev@gmail.com"
                    className="font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    deltavlabs.dev@gmail.com
                  </a>
                  .
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  2. Control y borrado de tus datos
                </h2>
                <p>
                  Puedes modificar tu nombre visible y avatar en cualquier momento desde la sección
                  Perfil, cerrar sesión para volver al modo invitado o eliminar por completo todo tu
                  progreso local con un clic en «Reiniciar progreso local».
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  3. Seguridad de menores
                </h2>
                <p>
                  Kinetia está diseñada para ser segura para niños y estudiantes: no incluye chats
                  abiertos con desconocidos ni publicidad invasiva.
                </p>
              </>
            )}
          </>
        )}

        {page === 'cookies' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.cookies')}
            </h1>
            {isEn ? (
              <>
                <p>
                  To provide a smooth experience without mandatory registration, Kinetia uses local
                  browser storage equivalent to technical cookies:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Essential (always active):</strong> preserves your level progress,
                    session state, daily missions, and your privacy notice preference.
                  </li>
                  <li>
                    <strong>Preferences:</strong> remembers your Light / Dark Mode selection,
                    language, and last explored subject.
                  </li>
                  <li>
                    <strong>Optional pedagogical metrics:</strong> enabled only with your explicit
                    consent to help identify which challenges are hardest.
                  </li>
                </ul>
              </>
            ) : (
              <>
                <p>
                  Para ofrecerte una experiencia fluida sin necesidad de registro obligatorio, Kinetia
                  utiliza almacenamiento local del navegador equivalente a cookies técnicas:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Esenciales (siempre activas):</strong> conservan tu progreso de niveles,
                    estado de sesión, misiones diarias y tu decisión sobre este aviso de privacidad.
                  </li>
                  <li>
                    <strong>Preferencias:</strong> recuerdan tu elección de Modo Claro / Modo Oscuro y
                    la última asignatura explorada.
                  </li>
                  <li>
                    <strong>Métricas pedagógicas opcionales:</strong> solo se activan si otorgas tu
                    consentimiento expreso para evaluar qué retos resultan más difíciles.
                  </li>
                </ul>
              </>
            )}
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenCookieConfig}
                className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                {t('legal.manageCookies')}
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
