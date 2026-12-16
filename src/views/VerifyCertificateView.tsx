import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  fetchCloudCertificateById,
  getLocalizedCertificateSubjects,
  getLocalizedCertificateTitle,
  verifyCertificateById,
  type IssuedCertificate,
} from '../services/certificatesService';
import type { CertificateData } from '../components/CertificateModal';
import { useLanguage } from '../context/LanguageContext';

interface VerifyCertificateViewProps {
  certificates: IssuedCertificate[];
  initialQueryId?: string | null;
  onBack: () => void;
  onGoToProfile: () => void;
  onOpenCertificate: (cert: CertificateData) => void;
}

export function VerifyCertificateView({
  certificates,
  initialQueryId,
  onBack,
  onGoToProfile,
  onOpenCertificate,
}: VerifyCertificateViewProps) {
  const { lang, t, stageText } = useLanguage();
  const [query, setQuery] = useState(initialQueryId ?? '');
  const [submittedCode, setSubmittedCode] = useState<string | null>(initialQueryId ?? null);
  const [verifiedCert, setVerifiedCert] = useState<IssuedCertificate | null>(() =>
    initialQueryId ? verifyCertificateById(certificates, initialQueryId) : null
  );
  const [checkingCloud, setCheckingCloud] = useState(false);

  const runVerification = async (code: string) => {
    const cleaned = code.trim();
    if (!cleaned) return;
    setSubmittedCode(cleaned);
    const localHit = verifyCertificateById(certificates, cleaned);
    if (localHit) {
      setVerifiedCert(localHit);
      setCheckingCloud(false);
      return;
    }
    setVerifiedCert(null);
    setCheckingCloud(true);
    const cloudHit = await fetchCloudCertificateById(cleaned);
    setVerifiedCert(cloudHit);
    setCheckingCloud(false);
  };

  useEffect(() => {
    if (initialQueryId) {
      setQuery(initialQueryId);
      void runVerification(initialQueryId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQueryId, certificates]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runVerification(query);
  };

  const handleQuickVerify = (id: string) => {
    setQuery(id);
    void runVerification(id);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <p className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
          {t('verify.eyebrow')}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          {t('verify.title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          {t('verify.subtitle')}
        </p>
      </div>

      {/* Verification Search Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-xs"
      >
        <label
          htmlFor="verify-cert-input"
          className="block text-sm font-bold text-slate-800 dark:text-slate-100"
        >
          {t('verify.inputLabel')}
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="verify-cert-input"
              data-testid="verify-cert-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('verify.inputPlaceholder')}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <button
            type="submit"
            data-testid="verify-cert-submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{t('verify.submitBtn')}</span>
          </button>
        </div>
      </form>

      {/* Verification Result */}
      {submittedCode && (
        checkingCloud ? (
          <div
            data-testid="verify-result-loading"
            className="rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/30 p-6 flex items-center gap-3 text-sm font-semibold text-sky-800 dark:text-sky-200"
          >
            <div className="w-5 h-5 rounded-full border-2 border-sky-600 dark:border-sky-400 border-t-transparent animate-spin shrink-0" />
            <span>
              {lang === 'en'
                ? `Verifying credential ${submittedCode.toUpperCase()} in the official registry...`
                : `Verificando credencial ${submittedCode.toUpperCase()} en el registro oficial...`}
            </span>
          </div>
        ) : verifiedCert ? (
          <div
            data-testid="verify-result-valid"
            className={`rounded-2xl border p-6 space-y-5 shadow-xs ${
              verifiedCert.tier === 'stage'
                ? 'border-amber-300 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20'
                : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 ${
                    verifiedCert.tier === 'stage'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {t('verify.validTitle')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {t('verify.validSub')}
                    {verifiedCert.isDemo ? ` (${t('certs.demoTag')})` : ''}
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                {verifiedCert.id}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('verify.holderLabel')}
                </dt>
                <dd className="font-bold text-slate-900 dark:text-white mt-0.5">
                  {verifiedCert.studentName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('verify.credentialLabel')}
                </dt>
                <dd className="font-bold text-slate-900 dark:text-white mt-0.5">
                  {getLocalizedCertificateTitle(verifiedCert, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('verify.tierLabel')}
                </dt>
                <dd className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                  {verifiedCert.tier === 'stage'
                    ? t('certs.tier2Label')
                    : t('certs.tier1Label')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('verify.stageLabel')}
                </dt>
                <dd className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                  {stageText(verifiedCert.academicLevel).label} ({stageText(verifiedCert.academicLevel).ageRange})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('verify.dateLabel')}
                </dt>
                <dd className="font-mono font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                  {verifiedCert.issuedAt}
                </dd>
              </div>
              {verifiedCert.subjectsCompleted && verifiedCert.subjectsCompleted.length > 0 && (
                <div>
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t('verify.subjectsLabel')}
                  </dt>
                  <dd className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {(getLocalizedCertificateSubjects(verifiedCert, lang) ?? []).join(' · ')}
                  </dd>
                </div>
              )}
            </dl>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onOpenCertificate({
                    id: verifiedCert.id,
                    tier: verifiedCert.tier,
                    studentName: verifiedCert.studentName,
                    title: verifiedCert.title,
                    subjectId: verifiedCert.subjectId,
                    subjectTitle: verifiedCert.subjectTitle,
                    branchTitle: verifiedCert.branchTitle,
                    academicLevel: verifiedCert.academicLevel,
                    subjectsCompleted: verifiedCert.subjectsCompleted,
                    completedDate: verifiedCert.issuedAt,
                    isDemo: verifiedCert.isDemo,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-bold hover:opacity-90 cursor-pointer"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>{t('certs.viewDiploma')}</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            data-testid="verify-result-invalid"
            className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/25 p-5 flex items-start gap-3"
          >
            <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold text-rose-900 dark:text-rose-200">
                {t('verify.invalidTitle')}
              </h2>
              <p className="text-sm text-rose-800/90 dark:text-rose-300 mt-1">
                {t('verify.invalidSub', { code: submittedCode })}
              </p>
            </div>
          </div>
        )
      )}

      {/* Local Issued Certificates Quick-Check List */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>{t('verify.yourCertsTitle')}</span>
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {certificates.length}
          </span>
        </div>

        {certificates.length === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-400">
            <p>{t('verify.noCertsYet')}</p>
            <button
              type="button"
              onClick={onGoToProfile}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
            >
              {t('verify.goToProfile')}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {getLocalizedCertificateTitle(cert, lang)}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {cert.id} · {cert.studentName} · {cert.issuedAt}
                    {cert.isDemo ? ` · ${t('certs.demoTag')}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickVerify(cert.id)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-sky-700 dark:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('certs.openVerifier')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
