import { ArrowLeft, BookOpenCheck, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { ACADEMIC_REFERENCES } from '../data/references';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';

interface ReferencesViewProps {
  onBack: () => void;
}

export function ReferencesView({ onBack }: ReferencesViewProps) {
  const { t } = useLanguage();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t('common.back')}
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          <span>{t('footer.colLegal')}</span>
          <ContentFallbackNotice />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('references.title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {t('references.subtitle')}
        </p>
      </div>

      {/* Institutional Reference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ACADEMIC_REFERENCES.map((ref) => (
          <article
            key={ref.id}
            data-testid={`reference-card-${ref.id}`}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    {ref.program}
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {ref.institution}
                  </h2>
                </div>
                <GraduationCap className="w-5 h-5 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {ref.description}
              </p>

              <div className="space-y-1.5 text-xs">
                <p className="text-slate-700 dark:text-slate-200">
                  <span className="font-bold">Áreas cubiertas:</span> {ref.areas.join(', ')}
                </p>
                <p className="text-slate-500 dark:text-slate-400 font-mono">
                  Licencia / acceso: {ref.licenseNote}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 dark:text-sky-400 hover:underline"
              >
                <span>{t('references.visit')} · {ref.institution}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Educational Credits Notice */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-5 sm:p-6 space-y-2.5">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>Créditos Educativos y Transparencia</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Kinetia es una plataforma educativa independiente y gratuita. Todas las simulaciones numéricas (tiro parabólico
          con arrastre cuadrático, circuitos de Ohm, ondas estacionarias, balance estequiométrico y gases ideales
          PV = nRT) se ejecutan localmente en el navegador con fines pedagógicos. Las menciones a NASA, University of
          Cambridge (NRICH / Isaac Physics), MIT OpenCourseWare, OpenStax, PhET Interactive Simulations y CERN corresponden
          a referencias bibliográficas abiertas y no implican afiliación oficial ni patrocinio institucional.
        </p>
      </div>
    </section>
  );
}
