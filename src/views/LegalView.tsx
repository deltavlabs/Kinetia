import { ArrowLeft } from 'lucide-react';
import type { LegalPageId, RouteId } from '../types';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';

interface LegalViewProps {
  page: LegalPageId;
  onNavigate: (route: RouteId) => void;
  onOpenCookieConfig: () => void;
}

export function LegalView({ page, onNavigate, onOpenCookieConfig }: LegalViewProps) {
  const { t } = useLanguage();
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
          <ContentFallbackNotice />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 space-y-5 shadow-xs text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {page === 'about' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.about')}
            </h1>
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

        {page === 'terms' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.terms')}
            </h1>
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

        {page === 'privacy' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.privacy')}
            </h1>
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

        {page === 'cookies' && (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('legal.cookies')}
            </h1>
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
