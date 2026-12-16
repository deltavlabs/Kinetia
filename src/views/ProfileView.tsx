import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Award,
  BookMarked,
  BrainCircuit,
  CheckCircle2,
  Coins,
  Compass,
  Contrast,
  Crown,
  Download,
  Flame,
  GraduationCap,
  Lock,
  LogIn,
  LogOut,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { BADGES, getRankInfo } from '../engine/progress';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { getCurriculumForLevel, isBranchCompleted } from '../data/curriculum';
import { getLeagueForXp } from '../services/socialService';
import type { DailyMissionsState } from '../services/missionsService';
import type { StudyToolsState } from '../services/studyToolsService';
import {
  getLocalizedCertificateTitle,
  getStageCompletionStats,
  type IssuedCertificate,
} from '../services/certificatesService';
import type { AccessibilityPrefs } from '../services/backupAndPrefsService';
import type { AcademicLevelId, AvatarConfig, SubjectId, UserAccount, UserProgress } from '../types';
import { AVATAR_COLORS, AVATAR_ICONS, UserAvatar } from '../components/UserAvatar';
import { DailyMissionsPanel } from '../components/DailyMissionsPanel';
import { ExamPlannerWidget } from '../components/ExamPlannerWidget';
import type { CertificateData } from '../components/CertificateModal';
import { TRIVIA_CHARACTERS, TriviaCharacterAvatar } from '../components/TriviaCharacters';
import { ProfileShareCardModal } from '../components/ProfileShareCardModal';
import { useLanguage } from '../context/LanguageContext';

interface ProfileViewProps {
  account: UserAccount;
  progress: UserProgress;
  missionsState: DailyMissionsState;
  studyTools: StudyToolsState;
  onClaimMission: (missionId: string) => void;
  onUpdateProfile: (updates: { displayName?: string; avatar?: AvatarConfig }) => void;
  onChangeAcademicLevel: (level: AcademicLevelId) => void;
  onOpenPlacementTest: () => void;
  onOpenCertificate: (cert: CertificateData) => void;
  onOpenAuth: () => void;
  onSignOutToGuest: () => void;
  onResetProgress: () => void;
  onAddPlannedExam: (exam: {
    title: string;
    subjectId: SubjectId;
    levelId: AcademicLevelId;
    dateIso: string;
  }) => void;
  onRemovePlannedExam: (examId: string) => void;
  onStudyPlannedTopic: (subjectId: SubjectId, branchId: string, firstLessonId: string) => void;
  onOpenNotebook: () => void;
  issuedCertificates: IssuedCertificate[];
  onPreviewDemoCertificate: (tier: 'subject' | 'stage') => void;
  onOpenVerifier: (certId?: string) => void;
  a11yPrefs: AccessibilityPrefs;
  onUpdateA11yPrefs: (next: AccessibilityPrefs) => void;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => { ok: true; xp: number; certs: number } | { ok: false };
  failedQuestionsCount?: number;
  onOpenErrorBank?: () => void;
}

export function ProfileView({
  account,
  progress,
  missionsState,
  studyTools,
  onClaimMission,
  onUpdateProfile,
  onChangeAcademicLevel,
  onOpenPlacementTest,
  onOpenCertificate,
  onOpenAuth,
  onSignOutToGuest,
  onResetProgress,
  onAddPlannedExam,
  onRemovePlannedExam,
  onStudyPlannedTopic,
  onOpenNotebook,
  issuedCertificates,
  onPreviewDemoCertificate,
  onOpenVerifier,
  a11yPrefs,
  onUpdateA11yPrefs,
  onExportBackup,
  onImportBackup,
  failedQuestionsCount = 0,
  onOpenErrorBank,
}: ProfileViewProps) {
  const { lang, t, stageText, subjectName, leagueName, topicTitle } = useLanguage();
  const [confirmReset, setConfirmReset] = useState(false);
  const [shareCardOpen, setShareCardOpen] = useState(false);
  const [editingName, setEditingName] = useState(
    account.isGuest && account.displayName === 'Explorador Invitado' && lang === 'en'
      ? 'Guest Explorer'
      : account.displayName
  );
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const localized =
      account.isGuest && account.displayName === 'Explorador Invitado' && lang === 'en'
        ? 'Guest Explorer'
        : account.displayName;
    setEditingName((prev) =>
      prev === 'Explorador Invitado' || prev === 'Guest Explorer' || prev === account.displayName
        ? localized
        : prev
    );
  }, [account.displayName, account.isGuest, lang]);
  const [backupFeedback, setBackupFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stageStats = useMemo(
    () => getStageCompletionStats(progress.academicLevel, progress.completedLessons),
    [progress.academicLevel, progress.completedLessons]
  );

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = onImportBackup(text);
      if (res.ok) {
        setBackupFeedback({
          kind: 'ok',
          text: t('backup.importSuccess', { xp: res.xp, certs: res.certs }),
        });
      } else {
        setBackupFeedback({ kind: 'err', text: t('backup.importError') });
      }
    } catch {
      setBackupFeedback({ kind: 'err', text: t('backup.importError') });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const isEn = lang === 'en';
  const displayStudentName =
    account.isGuest && account.displayName === 'Explorador Invitado' && isEn
      ? 'Guest Explorer'
      : account.displayName;
  const displayUsername =
    account.isGuest && account.username === 'invitado' && isEn ? 'guest' : account.username;
  const rank = getRankInfo(progress.xp, lang);
  const league = getLeagueForXp(progress.xp);
  const unlockedSet = new Set(progress.unlockedBadges);

  const completedBranches = useMemo(() => {
    const list: { branchId: string; branchTitle: string; subjectTitle: string; level: AcademicLevelId }[] = [];
    for (const lvl of ACADEMIC_LEVELS) {
      for (const subj of getCurriculumForLevel(lvl.id, lang)) {
        for (const br of subj.branches) {
          if (isBranchCompleted(br, progress.completedLessons)) {
            list.push({
              branchId: br.id,
              branchTitle: br.title,
              subjectTitle: subj.title,
              level: lvl.id,
            });
          }
        }
      }
    }
    return list;
  }, [progress.completedLessons, lang]);

  // 8-subject mastery percentages (normalized to 300 XP per subject)
  const masteryItems = [
    { id: 'fisica', label: subjectName('fisica'), xp: progress.subjectXp?.fisica ?? 0, bar: 'bg-sky-600 dark:bg-sky-400' },
    { id: 'matematicas', label: subjectName('matematicas'), xp: progress.subjectXp?.matematicas ?? 0, bar: 'bg-emerald-600 dark:bg-emerald-400' },
    { id: 'quimica', label: subjectName('quimica'), xp: progress.subjectXp?.quimica ?? 0, bar: 'bg-teal-600 dark:bg-teal-400' },
    { id: 'ingenieria', label: subjectName('ingenieria'), xp: progress.subjectXp?.ingenieria ?? 0, bar: 'bg-amber-500 dark:bg-amber-400' },
    { id: 'computer_science', label: subjectName('computer_science'), xp: progress.subjectXp?.computer_science ?? 0, bar: 'bg-indigo-600 dark:bg-indigo-400' },
    { id: 'electronics', label: subjectName('electronics'), xp: progress.subjectXp?.electronics ?? 0, bar: 'bg-yellow-500 dark:bg-yellow-400' },
    { id: 'aerospace', label: subjectName('aerospace'), xp: progress.subjectXp?.aerospace ?? 0, bar: 'bg-orange-500 dark:bg-orange-400' },
    { id: 'data_science', label: subjectName('data_science'), xp: progress.subjectXp?.data_science ?? 0, bar: 'bg-pink-500 dark:bg-pink-400' },
  ].map((item) => ({
    ...item,
    pct: Math.min(100, Math.round((item.xp / 300) * 100)),
  }));
  const collectedChars = progress.triviaCharacters ?? [];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingName.trim()) return;
    onUpdateProfile({ displayName: editingName.trim() });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top Profile Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <UserAvatar avatar={account.avatar} size="lg" />
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                {t('common.level')} {rank.level} · {leagueName(league.id)}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {displayStudentName}
              </h1>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                @{displayUsername} · {t('social.yourCode')}: <strong>{account.friendCode}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="profile-share-card-btn"
              onClick={() => setShareCardOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Share PNG Card' : 'Compartir Tarjeta PNG'}</span>
            </button>
            {account.isGuest ? (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{t('profile.signInCta')}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignOutToGuest}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>{t('profile.signOut')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Core Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 font-mono tabular-nums">
          <div>
            <p className="text-xs font-sans text-slate-500 dark:text-slate-400">{t('profile.totalXp')}</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{progress.xp}</p>
          </div>
          <div>
            <p className="text-xs font-sans text-slate-500 dark:text-slate-400">{t('profile.coins')}</p>
            <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1.5">
              <Coins className="w-5 h-5" aria-hidden="true" />
              {progress.coins}
            </p>
          </div>
          <div>
            <p className="text-xs font-sans text-slate-500 dark:text-slate-400">{t('profile.streak')}</p>
            <p className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5">
              <Flame className="w-5 h-5" aria-hidden="true" />
              {progress.streakDays}d
            </p>
          </div>
          <div>
            <p className="text-xs font-sans text-slate-500 dark:text-slate-400">{t('profile.badgesTitle')}</p>
            <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {progress.unlockedBadges.length}/{BADGES.length}
            </p>
          </div>
        </div>

        {/* Level progress bar */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
            <span>{t('profile.nextLevelProgress')}</span>
            <span>
              {progress.xp} / {rank.nextLevelXp} XP
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-all duration-300"
              style={{ width: `${rank.progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Academic Level Selector Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('profile.academicLevel')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPlacementTest}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{t('profile.placementBtn')}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ACADEMIC_LEVELS.map((lvl) => {
            const active = progress.academicLevel === lvl.id;
            const loc = stageText(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChangeAcademicLevel(lvl.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  active
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-950 dark:text-sky-100'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">{loc.shortLabel}</span>
                  <span className="text-[11px] font-mono opacity-75">{loc.ageRange}</span>
                </div>
                <p className="mt-1 text-xs opacity-80 leading-snug">{loc.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mastery Chart + Avatar Customizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual 4-Subject Mastery Chart (Física, Matemáticas, Química, Ingeniería) */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t('profile.subjectMasteryTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('profile.subjectMasteryDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* 4-Axis Diamond Radar SVG */}
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 190 190" className="w-44 h-44" role="img" aria-label={t('profile.subjectMasteryAria')}>
                <polygon
                  points="95,24 166,95 95,166 24,95"
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-700"
                  strokeWidth="1.5"
                />
                <polygon
                  points="95,59 131,95 95,131 59,95"
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
                <line x1="95" y1="24" x2="95" y2="166" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="1" />
                <line x1="24" y1="95" x2="166" y2="95" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="1" />
                {(() => {
                  const rF = 14 + (masteryItems[0].pct / 100) * 56;
                  const rM = 14 + (masteryItems[1].pct / 100) * 56;
                  const rQ = 14 + (masteryItems[2].pct / 100) * 56;
                  const rI = 14 + (masteryItems[3].pct / 100) * 56;
                  const cx = 95;
                  const cy = 95;
                  const pts = `${cx},${cy - rF} ${cx + rM},${cy} ${cx},${cy + rQ} ${cx - rI},${cy}`;
                  return (
                    <polygon
                      points={pts}
                      fill="rgba(2, 132, 199, 0.24)"
                      stroke="#0284C7"
                      strokeWidth="2.5"
                    />
                  );
                })()}
                <text x="95" y="15" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" className="fill-sky-700 dark:fill-sky-400" fontWeight="700">
                  {subjectName('fisica').slice(0, 6)}
                </text>
                <text x="172" y="98" textAnchor="start" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" className="fill-emerald-700 dark:fill-emerald-400" fontWeight="700">
                  {subjectName('matematicas').slice(0, 4)}
                </text>
                <text x="95" y="183" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" className="fill-teal-700 dark:fill-teal-400" fontWeight="700">
                  {subjectName('quimica').slice(0, 7)}
                </text>
                <text x="18" y="98" textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" className="fill-amber-700 dark:fill-amber-400" fontWeight="700">
                  {subjectName('ingenieria').slice(0, 4)}
                </text>
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-3.5">
              {masteryItems.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">{item.label}</span>
                    <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {item.xp} XP · {item.pct}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.bar}`}
                      style={{ width: `${Math.max(4, item.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Avatar & Name Customizer */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {t('profile.editProfile')}
          </h2>

          <form onSubmit={handleSaveName} className="space-y-3">
            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t('auth.username')}
              </label>
              <div className="flex gap-2">
                <input
                  id="profile-name"
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  {t('common.save')}
                </button>
              </div>
              {savedNotice && (
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  {isEn ? 'Name updated.' : 'Nombre actualizado.'}
                </p>
              )}
            </div>
          </form>

          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
              {isEn ? 'Avatar color' : 'Color del avatar'}
            </p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={isEn ? `Choose color ${c.labelEn}` : `Elegir color ${c.label}`}
                  onClick={() => onUpdateProfile({ avatar: { ...account.avatar, color: c.id } })}
                  className={`w-8 h-8 rounded-full ${c.bg} transition-transform ${
                    account.avatar.color === c.id
                      ? 'ring-2 ring-offset-2 ring-sky-500 dark:ring-offset-slate-900 scale-105'
                      : 'hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
              {isEn ? 'STEM emblem' : 'Emblema STEM'}
            </p>
            <div className="grid grid-cols-6 gap-2">
              {AVATAR_ICONS.map((ic) => (
                <button
                  key={ic.id}
                  type="button"
                  aria-label={isEn ? `Choose emblem ${ic.labelEn}` : `Elegir emblema ${ic.label}`}
                  onClick={() => onUpdateProfile({ avatar: { ...account.avatar, icon: ic.id } })}
                  className={`py-2.5 rounded-xl border grid place-items-center transition-colors ${
                    account.avatar.icon === ic.id
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <ic.Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exam Planner + Study Notebook Shortcut */}
      <ExamPlannerWidget
        academicLevel={progress.academicLevel}
        plannedExams={studyTools.plannedExams}
        completedLessons={progress.completedLessons}
        onAddExam={onAddPlannedExam}
        onRemoveExam={onRemovePlannedExam}
        onStudyTopic={onStudyPlannedTopic}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 grid place-items-center shrink-0">
              <BookMarked className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t('profile.notebookCardTitle')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('profile.notebookCardDesc', {
                  favs: Object.keys(studyTools.favorites).length,
                  notes: Object.keys(studyTools.notes).length,
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenNotebook}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            {t('profile.openNotebook')}
          </button>
        </div>

        {onOpenErrorBank && (
          <div
            data-testid="profile-error-bank-card"
            className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs ${
              failedQuestionsCount > 0
                ? 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/25'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 grid place-items-center shrink-0">
                <BrainCircuit className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {t('errorBank.cardTitle')}
                  </h2>
                  <span
                    data-testid="profile-error-bank-count"
                    className="rounded-lg bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-extrabold text-amber-800 dark:text-amber-200"
                  >
                    {t('errorBank.pendingCount', { count: failedQuestionsCount })}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {failedQuestionsCount > 0
                    ? t('errorBank.cardDesc', { count: failedQuestionsCount })
                    : t('errorBank.cardZeroDesc')}
                </p>
              </div>
            </div>
            <button
              type="button"
              data-testid="profile-open-error-bank"
              onClick={onOpenErrorBank}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition-colors cursor-pointer"
            >
              {failedQuestionsCount > 0 ? t('errorBank.cardBtn') : t('errorBank.cardEmptyBtn')}
            </button>
          </div>
        )}
      </div>

      {/* Daily Missions */}
      <DailyMissionsPanel missionsState={missionsState} onClaim={onClaimMission} />

      {/* Official Certificates & Diplomas Hub (Level 1 Subject + Level 2 Stage Honors + Demo Preview) */}
      <div
        data-testid="profile-certificates-section"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-xs"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t('certs.sectionTitle')}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {t('certs.sectionSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenVerifier()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{t('footer.verifyCert')}</span>
          </button>
        </div>

        {/* Level 2: Academic Stage Honors Diploma */}
        <div className="rounded-2xl border-2 border-amber-300/80 dark:border-amber-700/70 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/40 dark:from-amber-950/30 dark:via-slate-900 dark:to-amber-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
              <Crown className="w-4 h-4" aria-hidden="true" />
              <span>{t('certs.tier2Label')}</span>
            </p>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {stageText(progress.academicLevel).label} ({stageText(progress.academicLevel).ageRange})
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-mono">
              {t('certs.progressStage', {
                done: stageStats.completedSubjects,
                total: stageStats.totalSubjects,
              })}{' '}
              · {stageStats.pct}%
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {stageStats.isComplete ? (
              <button
                type="button"
                onClick={() => {
                  const found = issuedCertificates.find(
                    (c) => c.tier === 'stage' && !c.isDemo && c.academicLevel === progress.academicLevel
                  );
                  onOpenCertificate({
                    id: found?.id,
                    tier: 'stage',
                    studentName: displayStudentName,
                    title:
                      found
                        ? getLocalizedCertificateTitle(found, lang)
                        : isEn
                        ? `Full STEM Diploma — ${stageText(progress.academicLevel).label}`
                        : `Diploma Completo STEM — ${stageText(progress.academicLevel).label}`,
                    academicLevel: progress.academicLevel,
                    subjectsCompleted: stageStats.subjectStats.map((s) => subjectName(s.subjectId)),
                    completedDate: found?.issuedAt,
                  });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
              >
                <Crown className="w-4 h-4" aria-hidden="true" />
                <span>{t('certs.viewDiploma')}</span>
              </button>
            ) : (
              <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                {t('certs.lockedBadge')}
              </span>
            )}
          </div>
        </div>

        {/* Level 1: Subject Certificates Grid for Current Stage */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('certs.tier1Label')} · {stageText(progress.academicLevel).shortLabel}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {stageStats.subjectStats.map((st) => {
              const earnedCert = issuedCertificates.find(
                (c) =>
                  c.tier === 'subject' &&
                  !c.isDemo &&
                  c.academicLevel === progress.academicLevel &&
                  c.subjectId === st.subjectId
              );
              return (
                <div
                  key={st.subjectId}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                    st.isComplete
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {subjectName(st.subjectId)}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                        {st.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          st.isComplete ? 'bg-emerald-500' : 'bg-sky-600 dark:bg-sky-400'
                        }`}
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {t('certs.progressSubject', {
                        done: st.completedTopics,
                        total: st.totalTopics,
                        pct: st.pct,
                      })}
                    </p>
                  </div>

                  {st.isComplete ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCertificate({
                          id: earnedCert?.id,
                          tier: 'subject',
                          studentName: displayStudentName,
                          title: `${subjectName(st.subjectId)} — ${stageText(progress.academicLevel).label}`,
                          subjectId: st.subjectId,
                          subjectTitle: subjectName(st.subjectId),
                          academicLevel: progress.academicLevel,
                          completedDate: earnedCert?.issuedAt,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('certs.viewDiploma')}</span>
                    </button>
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {t('certs.lockedBadge')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Discreet Demo Preview Bar so anyone can inspect Level 1 & Level 2 diplomas + verifier */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>{t('certs.demoPreviewTitle')}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('certs.demoPreviewDesc')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="demo-subject-cert-btn"
              onClick={() => onPreviewDemoCertificate('subject')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('certs.demoSubjectBtn')}</span>
            </button>
            <button
              type="button"
              data-testid="demo-stage-cert-btn"
              onClick={() => onPreviewDemoCertificate('stage')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('certs.demoStageBtn')}</span>
            </button>
          </div>
        </div>

        {/* Issued Credentials Vault (all earned + demo verifiable IDs) */}
        {issuedCertificates.length > 0 && (
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('verify.yourCertsTitle')} ({issuedCertificates.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {issuedCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
                      {cert.id}
                      {cert.isDemo ? ` · ${t('certs.demoTag')}` : ''}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {getLocalizedCertificateTitle(cert, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCertificate({
                        id: cert.id,
                        tier: cert.tier,
                        studentName: cert.studentName,
                        title: getLocalizedCertificateTitle(cert, lang),
                        subjectId: cert.subjectId,
                        subjectTitle: cert.subjectTitle,
                        branchTitle: cert.branchTitle,
                        academicLevel: cert.academicLevel,
                        subjectsCompleted: cert.subjectsCompleted,
                        completedDate: cert.issuedAt,
                        isDemo: cert.isDemo,
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold shrink-0 cursor-pointer"
                  >
                    {t('certs.viewDiploma')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Topics quick certificates (legacy branch level) */}
        {completedBranches.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {completedBranches.map((item) => (
              <div
                key={item.branchId}
                className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    {item.subjectTitle} · {stageText(item.level).shortLabel}
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {topicTitle(item.branchTitle).text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCertificate({
                      tier: 'branch',
                      studentName: displayStudentName,
                      title: item.branchTitle,
                      branchTitle: item.branchTitle,
                      subjectTitle: item.subjectTitle,
                      academicLevel: item.level,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('courses.getCertificate')}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Accessibility Quick Panel & JSON Backup/Restore */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accessibility Controls */}
        <div
          data-testid="a11y-panel"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xs"
        >
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {t('a11y.title')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {t('a11y.subtitle')}
            </p>
          </div>

          <div className="space-y-3">
            {/* High Contrast Switch */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-3.5">
              <div className="flex items-start gap-3">
                <Contrast className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {t('a11y.highContrastLabel')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t('a11y.highContrastDesc')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                data-testid="toggle-high-contrast"
                aria-checked={a11yPrefs.highContrast}
                aria-label={t('a11y.highContrastLabel')}
                onClick={() =>
                  onUpdateA11yPrefs({ ...a11yPrefs, highContrast: !a11yPrefs.highContrast })
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  a11yPrefs.highContrast ? 'bg-sky-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    a11yPrefs.highContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* High Readability Font Switch */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-3.5">
              <div className="flex items-start gap-3">
                <Type className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {t('a11y.highReadabilityLabel')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t('a11y.highReadabilityDesc')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                data-testid="toggle-high-readability"
                aria-checked={a11yPrefs.highReadability}
                aria-label={t('a11y.highReadabilityLabel')}
                onClick={() =>
                  onUpdateA11yPrefs({ ...a11yPrefs, highReadability: !a11yPrefs.highReadability })
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  a11yPrefs.highReadability ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    a11yPrefs.highReadability ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Backup / Restore JSON */}
        <div
          data-testid="backup-panel"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 shadow-xs"
        >
          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {t('backup.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('backup.subtitle')}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="backup-export-btn"
                onClick={() => {
                  onExportBackup();
                  setBackupFeedback({ kind: 'ok', text: t('backup.exportSuccess') });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t('backup.exportBtn')}</span>
              </button>

              <button
                type="button"
                data-testid="backup-import-btn"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{t('backup.importBtn')}</span>
              </button>
              <input
                ref={fileInputRef}
                data-testid="backup-import-input"
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="sr-only"
              />
            </div>

            {backupFeedback && (
              <p
                data-testid="backup-feedback"
                role="status"
                className={`text-xs font-bold ${
                  backupFeedback.kind === 'ok'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {backupFeedback.text}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Badges Gallery */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {t('profile.badgesTitle')} ({progress.unlockedBadges.length}/{BADGES.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div
                    className={`w-10 h-10 rounded-xl grid place-items-center ${
                      unlocked
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                  {unlocked && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {isEn ? 'Earned' : 'Lograda'}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {isEn ? badge.titleEn : badge.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn ? badge.descriptionEn : badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kinetia Trivia 8-Character Collection */}
      <div
        data-testid="profile-trivia-collection"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === 'en'
                ? `Kinetia Trivia Collection (${collectedChars.length}/${TRIVIA_CHARACTERS.length})`
                : `Colección Kinetia Trivia (${collectedChars.length}/${TRIVIA_CHARACTERS.length})`}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Unlock all 8 STEM characters by winning crowns in Kinetia Trivia inside Arcade.'
                : 'Desbloquea los 8 personajes STEM ganando coronas en Kinetia Trivia dentro del Arcade.'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {TRIVIA_CHARACTERS.map((char) => {
            const owned = collectedChars.includes(char.id);
            return (
              <div
                key={char.id}
                className={`rounded-2xl border p-3 flex flex-col items-center text-center gap-1.5 transition-all ${
                  owned
                    ? 'border-sky-300 dark:border-sky-700 bg-sky-50/50 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 opacity-60'
                }`}
              >
                <TriviaCharacterAvatar subjectId={char.id} size={52} locked={!owned} />
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">{char.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                  {subjectName(char.id)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safe 2-step reset */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('profile.dangerZone')}
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            {t('profile.dangerZone')}
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {t('profile.resetConfirm')}
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
            >
              {t('profile.resetBtn')}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {t('common.cancel')}
            </button>
          </div>
        )}
      </div>

      <ProfileShareCardModal
        open={shareCardOpen}
        onClose={() => setShareCardOpen(false)}
        displayName={displayStudentName}
        levelNumber={rank.level}
        leagueName={leagueName(league.id)}
        totalXp={progress.xp}
        streakDays={progress.streakDays}
        completedLessonsCount={Object.keys(progress.completedLessons).length}
        collectedCharacters={collectedChars}
      />
    </section>
  );
}
