import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Check,
  Coins,
  Database,
  Eye,
  Flame,
  Megaphone,
  MessageSquare,
  Palette,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Trash2,
  Unlock,
  Users,
  Zap,
} from 'lucide-react';
import {
  fetchAllFeedbackReports,
  updateFeedbackReportStatus,
  type FeedbackReport,
} from '../services/feedbackService';
import type { AcademicLevelId, RouteId, SubjectId, UserAccount, UserProgress } from '../types';
import {
  getLocalizedCertificateTitle,
  type IssuedCertificate,
} from '../services/certificatesService';
import type { CertificateData } from '../components/CertificateModal';
import type { PlayerProfile } from '../services/socialService';
import {
  AnnouncementTone,
  computePlatformAnalytics,
  getAllSubjectsForStage,
  GlobalAnnouncement,
  SHOP_THEMES,
} from '../services/adminService';
import {
  listLocalRegisteredAccounts,
  removeLocalRegisteredAccount,
} from '../services/authService';
import { getSyncBackendStatus } from '../services/firebaseConfig';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { useLanguage } from '../context/LanguageContext';

interface AdminDashboardViewProps {
  account: UserAccount;
  progress: UserProgress;
  issuedCertificates: IssuedCertificate[];
  failedQuestionsCount: number;
  announcement: GlobalAnnouncement;
  managedPlayers: PlayerProfile[];
  unlockedShopThemes: string[];
  studentPreviewMode: boolean;
  onUnlockAllProgress: () => void;
  onGrantCoins: (amount: number) => void;
  onGrantXp: (amount: number) => void;
  onUnlockAllShopThemes: () => void;
  onSimulateStreakDay: () => void;
  onResetTestProgress: () => void;
  onToggleStudentPreview: (enabled: boolean) => void;
  onPreviewCertificate: (cert: CertificateData) => void;
  onUpdateAnnouncement: (next: GlobalAnnouncement) => void;
  onUpdateManagedPlayer: (playerId: string, xp: number, coins: number) => void;
  onRemoveManagedPlayer: (playerId: string) => void;
  onResetManagedPlayers: () => void;
  onRevokeCertificate: (certId: string) => void;
  onNavigate: (route: RouteId) => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  account,
  progress,
  issuedCertificates,
  failedQuestionsCount,
  announcement,
  managedPlayers,
  unlockedShopThemes,
  studentPreviewMode,
  onUnlockAllProgress,
  onGrantCoins,
  onGrantXp,
  onUnlockAllShopThemes,
  onSimulateStreakDay,
  onResetTestProgress,
  onToggleStudentPreview,
  onPreviewCertificate,
  onUpdateAnnouncement,
  onUpdateManagedPlayer,
  onRemoveManagedPlayer,
  onResetManagedPlayers,
  onRevokeCertificate,
  onNavigate,
}) => {
  const { lang, t, stageText, subjectName } = useLanguage();
  const isEn = lang === 'en';

  // Analytics & Backend status
  const analytics = useMemo(() => computePlatformAnalytics(), []);
  const syncStatus = useMemo(() => getSyncBackendStatus(), []);

  // Certificate generator form state
  const [certTier, setCertTier] = useState<'subject' | 'stage'>('subject');
  const [certStage, setCertStage] = useState<AcademicLevelId>('bachillerato');
  const [certSubject, setCertSubject] = useState<SubjectId>('fisica');
  const [certStudentName, setCertStudentName] = useState('Ada Lovelace');

  // Announcement form state
  const [bannerMessage, setBannerMessage] = useState(announcement.message);
  const [bannerTone, setBannerTone] = useState<AnnouncementTone>(announcement.tone);
  const [bannerActive, setBannerActive] = useState(announcement.active);
  const [bannerSavedMsg, setBannerSavedMsg] = useState(false);

  // God mode toast & safe 2-step reset
  const [godToast, setGodToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Users & Ranking management state
  const [userSearch, setUserSearch] = useState('');
  const [localAccounts, setLocalAccounts] = useState<UserAccount[]>(() =>
    listLocalRegisteredAccounts()
  );
  const [draftStats, setDraftStats] = useState<Record<string, { xp: string; coins: string }>>({});
  const [savedPlayerId, setSavedPlayerId] = useState<string | null>(null);

  // Feedback & Reports inbox state
  const [feedbackReports, setFeedbackReports] = useState<FeedbackReport[]>([]);
  const [feedbackFilter, setFeedbackFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [loadingFeedback, setLoadingFeedback] = useState(false);

  const loadFeedback = async () => {
    setLoadingFeedback(true);
    const list = await fetchAllFeedbackReports();
    setFeedbackReports(list);
    setLoadingFeedback(false);
  };

  useEffect(() => {
    if (account.role === 'admin') {
      void loadFeedback();
    }
  }, [account.role]);

  const handleToggleFeedbackStatus = async (report: FeedbackReport) => {
    const nextStatus = report.status === 'resolved' ? 'open' : 'resolved';
    await updateFeedbackReportStatus(report.id, nextStatus);
    setFeedbackReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: nextStatus } : r))
    );
  };

  const filteredFeedback = useMemo(() => {
    if (feedbackFilter === 'all') return feedbackReports;
    return feedbackReports.filter((r) => r.status === feedbackFilter);
  }, [feedbackReports, feedbackFilter]);

  const stageSubjects = useMemo(() => getAllSubjectsForStage(certStage), [certStage]);

  const showGodToast = (msg: string) => {
    setGodToast(msg);
    window.setTimeout(() => {
      setGodToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Guard: non-admins cannot access
  if (account.role !== 'admin') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {t('admin.accessDeniedTitle')}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {t('admin.accessDeniedDesc')}
        </p>
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          {t('nav.home')}
        </button>
      </div>
    );
  }

  const handleGenerateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = certStudentName.trim() || (isEn ? 'Sample Student' : 'Estudiante de Prueba');
    const stageMeta = stageText(certStage);
    const matchedSubject =
      stageSubjects.find((s) => s.id === certSubject) ?? stageSubjects[0];
    const resolvedSubjectId = matchedSubject?.id ?? certSubject;
    const subjectTitle = subjectName(resolvedSubjectId);

    if (certTier === 'stage') {
      onPreviewCertificate({
        tier: 'stage',
        studentName: safeName,
        title: isEn
          ? `Complete STEM Diploma — ${stageMeta.label}`
          : `Diploma Completo STEM — ${stageMeta.label}`,
        academicLevel: certStage,
        subjectsCompleted: stageSubjects.map((s) => subjectName(s.id)),
        isDemo: false,
      });
    } else {
      onPreviewCertificate({
        tier: 'subject',
        studentName: safeName,
        title: `${subjectTitle} — ${stageMeta.label}`,
        subjectId: resolvedSubjectId,
        subjectTitle,
        academicLevel: certStage,
        isDemo: false,
      });
    }
  };

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAnnouncement({
      active: bannerActive,
      message: bannerMessage,
      tone: bannerTone,
      updatedAt: new Date().toISOString(),
    });
    setBannerSavedMsg(true);
    window.setTimeout(() => setBannerSavedMsg(false), 2600);
  };

  const normalizedQuery = userSearch.trim().toLowerCase();
  const filteredPlayers = managedPlayers.filter(
    (p) =>
      !normalizedQuery ||
      p.displayName.toLowerCase().includes(normalizedQuery) ||
      p.username.toLowerCase().includes(normalizedQuery) ||
      p.friendCode.toLowerCase().includes(normalizedQuery)
  );
  const filteredLocalAccounts = localAccounts.filter(
    (a) =>
      !normalizedQuery ||
      a.displayName.toLowerCase().includes(normalizedQuery) ||
      a.username.toLowerCase().includes(normalizedQuery) ||
      a.email.toLowerCase().includes(normalizedQuery)
  );

  const getDraft = (p: PlayerProfile) =>
    draftStats[p.id] ?? { xp: String(p.xp), coins: String(p.coins) };

  const handleSavePlayerRow = (p: PlayerProfile) => {
    const d = getDraft(p);
    onUpdateManagedPlayer(p.id, Number(d.xp), Number(d.coins));
    setSavedPlayerId(p.id);
    window.setTimeout(() => {
      setSavedPlayerId((cur) => (cur === p.id ? null : cur));
    }, 1800);
  };

  const handleDeleteLocalAccount = (id: string) => {
    removeLocalRegisteredAccount(id);
    setLocalAccounts(listLocalRegisteredAccounts());
  };

  return (
    <div
      data-testid="admin-dashboard"
      className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl sm:flex-row sm:items-center dark:border-indigo-900/60">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                {t('admin.title')}
              </h1>
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                ROLE: ADMIN
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {t('admin.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid="admin-student-preview-toggle"
            onClick={() => {
              const next = !studentPreviewMode;
              onToggleStudentPreview(next);
              if (next) onNavigate('courses');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
              studentPreviewMode
                ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                : 'bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20'
            }`}
          >
            <Eye className="h-4 w-4" />
            {studentPreviewMode ? t('admin.exitStudentPreview') : t('admin.studentPreviewBtn')}
          </button>
        </div>
      </div>

      {/* Section 5 (Top Strip): System Summary & Local Analytics */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t('admin.analyticsTitle')}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span
              data-testid="admin-sync-status"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                syncStatus.mode === 'firebase'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {syncStatus.mode === 'firebase'
                ? `${t('admin.syncFirebase')} (${syncStatus.projectId})`
                : t('admin.syncLocal')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {[
            { label: t('admin.statStages'), value: analytics.totalStages },
            { label: t('admin.statSubjects'), value: analytics.totalSubjects },
            { label: t('admin.statTopics'), value: analytics.totalTopics },
            { label: t('admin.statSubtopics'), value: analytics.totalSubtopics },
            { label: t('admin.statExams'), value: analytics.totalExams },
            { label: t('admin.statQuestions'), value: analytics.totalQuestions },
            { label: t('admin.statCerts'), value: issuedCertificates.length },
            { label: t('admin.statErrors'), value: failedQuestionsCount },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-center dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
                {kpi.value}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main 2-Column Grid: God Mode + Diploma Generator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Section 2: God Mode / Testing Controls */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {t('admin.godModeTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('admin.godModeDesc')}
                </p>
              </div>
            </div>
          </div>

          {/* Live admin telemetry readout */}
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center text-xs dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-400">XP</span>
              <span data-testid="admin-current-xp" className="font-mono text-sm font-black text-indigo-600 dark:text-indigo-400">
                {progress.xp.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-400">Coins</span>
              <span data-testid="admin-current-coins" className="font-mono text-sm font-black text-amber-600 dark:text-amber-400">
                {progress.coins.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-400">{t('nav.streak')}</span>
              <span data-testid="admin-current-streak" className="font-mono text-sm font-black text-orange-600 dark:text-orange-400">
                {progress.streakDays}d
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              data-testid="admin-unlock-all"
              onClick={() => {
                onUnlockAllProgress();
                showGodToast(t('admin.toastUnlockedAll'));
              }}
              className="flex items-center gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50 px-3.5 py-3 text-left text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200"
            >
              <Unlock className="h-4 w-4 shrink-0" />
              <span>{t('admin.unlockAllBtn')}</span>
            </button>

            <button
              type="button"
              data-testid="admin-grant-coins"
              onClick={() => {
                onGrantCoins(10000);
                showGodToast('+10,000 Coins');
              }}
              className="flex items-center gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-left text-xs font-extrabold text-amber-800 transition hover:bg-amber-100 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <Coins className="h-4 w-4 shrink-0" />
              <span>{t('admin.addCoinsBtn')}</span>
            </button>

            <button
              type="button"
              data-testid="admin-grant-xp"
              onClick={() => {
                onGrantXp(5000);
                showGodToast('+5,000 XP');
              }}
              className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-left text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
            >
              <Zap className="h-4 w-4 shrink-0" />
              <span>{t('admin.addXpBtn')}</span>
            </button>

            <button
              type="button"
              data-testid="admin-unlock-themes"
              onClick={() => {
                onUnlockAllShopThemes();
                showGodToast(t('admin.toastThemesUnlocked'));
              }}
              className="flex items-center justify-between gap-2 rounded-2xl border border-violet-200 bg-violet-50 px-3.5 py-3 text-left text-xs font-extrabold text-violet-800 transition hover:bg-violet-100 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-200"
            >
              <span className="flex items-center gap-2">
                <Palette className="h-4 w-4 shrink-0" />
                {t('admin.unlockThemesBtn')}
              </span>
              <span className="rounded-md bg-violet-600/15 px-1.5 py-0.5 font-mono text-[10px]">
                {unlockedShopThemes.length}/{SHOP_THEMES.length}
              </span>
            </button>

            <button
              type="button"
              data-testid="admin-add-streak"
              onClick={() => {
                onSimulateStreakDay();
                showGodToast('+1 Streak');
              }}
              className="flex items-center gap-2.5 rounded-2xl border border-orange-200 bg-orange-50 px-3.5 py-3 text-left text-xs font-extrabold text-orange-800 transition hover:bg-orange-100 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-200"
            >
              <Flame className="h-4 w-4 shrink-0" />
              <span>{t('admin.simStreakBtn')}</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                data-testid="admin-reset-progress"
                onClick={() => setConfirmReset(true)}
                className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-left text-xs font-extrabold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>{t('admin.resetProgressBtn')}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 rounded-2xl border border-rose-400 bg-rose-50 p-2 dark:bg-rose-950/50">
                <button
                  type="button"
                  data-testid="admin-reset-confirm"
                  onClick={() => {
                    onResetTestProgress();
                    setConfirmReset(false);
                    showGodToast(t('admin.toastResetDone'));
                  }}
                  className="flex-1 rounded-xl bg-rose-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-rose-700"
                >
                  {t('admin.confirmResetBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {t('common.cancel')}
                </button>
              </div>
            )}
          </div>

          {godToast && (
            <div
              data-testid="admin-god-toast"
              className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <Check className="h-4 w-4 shrink-0" />
              {godToast}
            </div>
          )}
        </section>

        {/* Section 1: Diploma & Certificate Previewer / Generator */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t('admin.certGenTitle')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('admin.certGenDesc')}
              </p>
            </div>
          </div>

          <form onSubmit={handleGenerateCertificate} className="mt-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCertTier('subject')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  certTier === 'subject'
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-200'
                    : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                {t('certs.tier1Label')}
              </button>
              <button
                type="button"
                onClick={() => setCertTier('stage')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  certTier === 'stage'
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                {t('certs.tier2Label')}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {t('admin.certStageLabel')}
                </span>
                <select
                  value={certStage}
                  onChange={(e) => setCertStage(e.target.value as AcademicLevelId)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {ACADEMIC_LEVELS.map((lvl) => (
                    <option key={lvl.id} value={lvl.id}>
                      {stageText(lvl.id).label}
                    </option>
                  ))}
                </select>
              </label>

              {certTier === 'subject' && (
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {t('admin.certSubjectLabel')}
                  </span>
                  <select
                    value={certSubject}
                    onChange={(e) => setCertSubject(e.target.value as SubjectId)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {stageSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {subjectName(s.id)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <label className="block">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {t('admin.certNameLabel')}
              </span>
              <input
                type="text"
                data-testid="admin-cert-name-input"
                value={certStudentName}
                onChange={(e) => setCertStudentName(e.target.value)}
                placeholder="Ada Lovelace"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </label>

            <button
              type="submit"
              data-testid="admin-cert-preview-btn"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
            >
              <Award className="h-4 w-4" />
              {t('admin.certGenerateBtn')}
            </button>
          </form>
        </section>
      </div>

      {/* Section 4: Global Announcement Banner */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t('admin.bannerTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('admin.bannerDesc')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveAnnouncement} className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <input
              type="text"
              data-testid="admin-announcement-input"
              value={bannerMessage}
              onChange={(e) => setBannerMessage(e.target.value)}
              maxLength={240}
              placeholder={t('admin.bannerPlaceholder')}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 lg:col-span-3">
            {(['info', 'success', 'warning'] as const).map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setBannerTone(tone)}
                className={`flex-1 rounded-xl border py-2 text-xs font-bold capitalize transition ${
                  bannerTone === tone
                    ? tone === 'success'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : tone === 'warning'
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                {t(`admin.tone.${tone}` as Parameters<typeof t>[0])}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 lg:col-span-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                data-testid="admin-announcement-active"
                checked={bannerActive}
                onChange={(e) => setBannerActive(e.target.checked)}
                className="h-4 w-4 rounded accent-indigo-600"
              />
              {t('admin.bannerActiveLabel')}
            </label>

            <button
              type="submit"
              data-testid="admin-announcement-save"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-700"
            >
              {bannerSavedMsg ? t('admin.savedLabel') : t('admin.saveBtn')}
            </button>
          </div>
        </form>
      </section>

      {/* Section 3: Users, Ranking & Issued Certificates Management */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t('admin.usersRankingTitle')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('admin.usersRankingDesc')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder={t('admin.searchPlaceholder')}
                className="w-48 rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                onResetManagedPlayers();
                setDraftStats({});
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t('admin.restoreRankingBtn')}
            </button>
          </div>
        </div>

        {/* Ranking Players Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:border-slate-800">
                <th className="py-2.5 pr-3">{t('admin.colUser')}</th>
                <th className="px-3 py-2.5">{t('admin.colCode')}</th>
                <th className="px-3 py-2.5">XP</th>
                <th className="px-3 py-2.5">Coins</th>
                <th className="py-2.5 pl-3 text-right">{t('admin.colActions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredPlayers.map((p) => {
                const draft = getDraft(p);
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="py-2.5 pr-3">
                      <div className="font-bold text-slate-900 dark:text-white">{p.displayName}</div>
                      <div className="text-[11px] text-slate-400">@{p.username}</div>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                      {p.friendCode}
                    </td>
                    <td className="px-3 py-2.5">
                      <input
                        type="number"
                        min={0}
                        value={draft.xp}
                        onChange={(e) =>
                          setDraftStats((prev) => ({
                            ...prev,
                            [p.id]: { ...draft, xp: e.target.value },
                          }))
                        }
                        className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </td>
                    <td className="px-3 py-2.5">
                      <input
                        type="number"
                        min={0}
                        value={draft.coins}
                        onChange={(e) =>
                          setDraftStats((prev) => ({
                            ...prev,
                            [p.id]: { ...draft, coins: e.target.value },
                          }))
                        }
                        className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSavePlayerRow(p)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                            savedPlayerId === p.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                          {savedPlayerId === p.id ? t('admin.savedLabel') : t('admin.saveBtn')}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveManagedPlayer(p.id)}
                          aria-label={t('admin.deleteBtn')}
                          className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Local Accounts + Issued Certificates sub-grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 lg:grid-cols-2 dark:border-slate-800">
          {/* Local registered accounts */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              {t('admin.localAccountsTitle')} ({filteredLocalAccounts.length})
            </h3>
            {filteredLocalAccounts.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400 dark:border-slate-800">
                {t('admin.noLocalAccounts')}
              </p>
            ) : (
              <div className="space-y-2">
                {filteredLocalAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-bold text-slate-900 dark:text-white">
                        {acc.displayName}{' '}
                        <span className="font-mono text-[10px] text-indigo-500">
                          ({acc.provider || 'email'})
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-slate-400">
                        @{acc.username} · {acc.email}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLocalAccount(acc.id)}
                      className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400"
                    >
                      {t('admin.deleteBtn')}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Issued Certificates Registry */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Award className="h-4 w-4 text-emerald-500" />
              {t('admin.issuedCertsTitle')} ({issuedCertificates.length})
            </h3>
            {issuedCertificates.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400 dark:border-slate-800">
                {t('admin.noIssuedCerts')}
              </p>
            ) : (
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {issuedCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                          {cert.id}
                        </span>
                        <span className="truncate font-bold text-slate-800 dark:text-slate-200">
                          {cert.studentName}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {getLocalizedCertificateTitle(cert, lang)} · {cert.issuedAt}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRevokeCertificate(cert.id)}
                      className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400"
                    >
                      {t('admin.revokeCertBtn')}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feedback & Bug Reports Inbox */}
      <section
        data-testid="admin-feedback-section"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 grid place-items-center">
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {isEn
                  ? `Feedback & Reports (${feedbackReports.length})`
                  : `Feedback y Reportes (${feedbackReports.length})`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Messages sent from the Kinetia inbox (Cloud Firestore + local copy).'
                  : 'Mensajes enviados desde el buzón de Kinetia (Cloud Firestore + copia local).'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'open', 'resolved'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFeedbackFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  feedbackFilter === f
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {f === 'all'
                  ? isEn
                    ? 'All'
                    : 'Todos'
                  : f === 'open'
                  ? isEn
                    ? 'Open'
                    : 'Pendientes'
                  : isEn
                  ? 'Resolved'
                  : 'Resueltos'}
              </button>
            ))}
            <button
              type="button"
              onClick={() => void loadFeedback()}
              disabled={loadingFeedback}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingFeedback ? 'animate-spin' : ''}`} />
              <span>{isEn ? 'Refresh' : 'Actualizar'}</span>
            </button>
          </div>
        </div>

        {filteredFeedback.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
            {isEn ? 'No reports in this category yet.' : 'No hay reportes en esta categoría todavía.'}
          </p>
        ) : (
          <div className="space-y-3">
            {filteredFeedback.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                  item.status === 'resolved'
                    ? 'border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold uppercase tracking-wider text-[10px] ${
                        item.type === 'bug'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          : item.type === 'content'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {item.userName || (isEn ? 'User' : 'Usuario')}
                    </span>
                    {item.email && (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {item.email}
                      </span>
                    )}
                    <span className="font-mono text-[11px] text-slate-400">
                      · {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {item.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleToggleFeedbackStatus(item)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    item.status === 'resolved'
                      ? 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {item.status === 'resolved'
                      ? isEn
                        ? 'Reopen'
                        : 'Reabrir'
                      : isEn
                      ? 'Mark as resolved'
                      : 'Marcar como resuelto'}
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
