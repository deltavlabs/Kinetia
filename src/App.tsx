import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from './context/LanguageContext';
import {
  BADGES,
  awardBonusRewards,
  createDefaultProgress,
  getRankInfo,
  loadProgress,
  recordLessonCompletion,
  recordLevelCompletion,
  recordQuizResult,
  saveProgress,
} from './engine/progress';
import {
  continueAsGuest,
  getCurrentSession,
  loginWithFirebaseEmail,
  loginWithFirebaseProvider,
  logoutAccount,
  registerWithFirebaseEmail,
  subscribeToFirebaseAuth,
  updateAccountProfile,
} from './services/authService';
import {
  loadCloudAnnouncement,
  loadUserCloudData,
  saveCloudAnnouncement,
  saveUserCloudData,
} from './services/cloudSyncService';
import {
  acceptFriendRequest,
  addFriendByQuery,
  declineFriendRequest,
  loadSocialState,
  removeFriend,
  saveSocialState,
  type PlayerProfile,
  type SocialState,
} from './services/socialService';
import {
  claimMissionReward,
  incrementMissionProgress,
  loadDailyMissions,
  saveDailyMissions,
  type DailyMissionsState,
} from './services/missionsService';
import {
  addPlannedExam,
  deleteStudyNote,
  loadStudyToolsState,
  removePlannedExam,
  saveStudyToolsState,
  toggleFavoriteItem,
  upsertStudyNote,
  type FavoriteItem,
  type StudyToolsState,
} from './services/studyToolsService';
import type { SearchResultItem } from './services/searchService';
import { CURRICULUM_BY_LEVEL } from './data/curriculum';
import { ACADEMIC_LEVELS } from './data/academicLevels';
import type {
  AcademicLevelId,
  AvatarConfig,
  CookiePreferences,
  Difficulty,
  LabId,
  ModuleId,
  RouteId,
  SubjectId,
  UserAccount,
  UserProgress,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConfettiBurst } from './components/ConfettiBurst';
import { FloatingToolbox } from './components/FloatingToolbox';
import {
  CookieBanner,
  loadCookiePreferences,
  saveCookiePreferences,
} from './components/CookieBanner';
import { AuthModal } from './components/AuthModal';
import { PlacementTestModal } from './components/PlacementTestModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { CertificateModal, type CertificateData } from './components/CertificateModal';
import { StudyNotebookModal } from './components/StudyNotebookModal';
import { FeedbackModal } from './components/FeedbackModal';
import { LandingView } from './views/LandingView';
import { CoursesView, type CourseDeepLinkTarget } from './views/CoursesView';
import { LabsView } from './views/LabsView';
import { ExamsView } from './views/ExamsView';
import { ArcadeView } from './views/ArcadeView';
import { SocialView } from './views/SocialView';
import { ProfileView } from './views/ProfileView';
import { LegalView } from './views/LegalView';
import { ReferencesView } from './views/ReferencesView';
import { VerifyCertificateView } from './views/VerifyCertificateView';
import { AboutCreatorView } from './views/AboutCreatorView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { WhiteboardOverlay } from './components/WhiteboardOverlay';
import { ErrorBankModal } from './components/ErrorBankModal';
import { GlobalAnnouncementBanner } from './components/GlobalAnnouncementBanner';
import {
  loadFailedQuestions,
  recordFailedQuestion,
  resolveFailedQuestion,
  type FailedQuestionItem,
  type NewFailedQuestionInput,
} from './services/failedQuestionsService';
import {
  loadAudioPrefs,
  playSfx,
  saveAudioPrefs,
  type AudioPrefs,
  type SfxType,
} from './services/soundEngine';
import {
  buildGodModeUnlockedProgress,
  loadGlobalAnnouncement,
  loadManagedRankingPlayers,
  loadUnlockedShopThemes,
  removeManagedPlayer,
  resetManagedPlayersToSeed,
  saveGlobalAnnouncement,
  saveManagedRankingPlayers,
  unlockAllShopThemes,
  updateManagedPlayerStats,
  type GlobalAnnouncement,
} from './services/adminService';
import {
  createOrGetDemoCertificate,
  loadIssuedCertificates,
  publishCertificateToCloud,
  saveIssuedCertificates,
  syncEarnedCertificates,
  type IssuedCertificate,
} from './services/certificatesService';
import {
  applyAccessibilityClasses,
  buildBackupPayload,
  loadAccessibilityPrefs,
  parseAndValidateBackupJson,
  saveAccessibilityPrefs,
  type AccessibilityPrefs,
} from './services/backupAndPrefsService';

const VALID_ROUTES: RouteId[] = [
  'landing',
  'courses',
  'labs',
  'exams',
  'arcade',
  'ranking',
  'profile',
  'admin',
  'references',
  'verify',
  'about-creator',
  'legal-about',
  'legal-terms',
  'legal-privacy',
  'legal-cookies',
];

function findLessonContext(lessonId: string): {
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  branchId: string;
} | null {
  for (const lvl of ACADEMIC_LEVELS) {
    for (const subj of CURRICULUM_BY_LEVEL[lvl.id]) {
      for (const br of subj.branches) {
        if (br.lessons.some((l) => l.id === lessonId)) {
          return { levelId: lvl.id, subjectId: subj.id, branchId: br.id };
        }
      }
    }
  }
  return null;
}

function parseInitialUrlState(): {
  route: RouteId;
  verifyCode: string | null;
  duelToken: string | null;
  triviaCode: string | null;
} {
  if (typeof window === 'undefined') {
    return { route: 'landing', verifyCode: null, duelToken: null, triviaCode: null };
  }
  const params = new URLSearchParams(window.location.search);
  const duelToken = params.get('duel');
  const triviaCode = params.get('trivia');

  // Support public pathname /verify or /verify/:code
  const pathMatch = window.location.pathname.match(/^\/verify(?:\/([^/]+))?\/?$/i);
  if (pathMatch) {
    return {
      route: 'verify',
      verifyCode: pathMatch[1] ? decodeURIComponent(pathMatch[1]) : params.get('code'),
      duelToken: null,
      triviaCode: null,
    };
  }

  if (duelToken) {
    return { route: 'arcade', verifyCode: null, duelToken, triviaCode: null };
  }
  if (triviaCode) {
    return { route: 'arcade', verifyCode: null, duelToken: null, triviaCode };
  }

  const r = params.get('route') as RouteId | null;
  if (r && VALID_ROUTES.includes(r)) {
    return { route: r, verifyCode: params.get('code'), duelToken: null, triviaCode: null };
  }
  const hashClean = window.location.hash.replace(/^#\/?/, '');
  const hashVerify = hashClean.match(/^verify\/([^/?]+)/i);
  if (hashVerify) {
    return {
      route: 'verify',
      verifyCode: decodeURIComponent(hashVerify[1]),
      duelToken: null,
      triviaCode: null,
    };
  }
  const hash = hashClean as RouteId;
  if (hash && VALID_ROUTES.includes(hash)) {
    return { route: hash, verifyCode: params.get('code'), duelToken: null, triviaCode: null };
  }
  if (params.get('autostart') === '1') {
    return { route: 'courses', verifyCode: null, duelToken: null, triviaCode: null };
  }
  return { route: 'landing', verifyCode: null, duelToken: null, triviaCode: null };
}

export default function App() {
  const { lang, t, stageText, setLang } = useLanguage();
  const initialUrl = useRef(parseInitialUrlState()).current;
  const [route, setRoute] = useState<RouteId>(() => initialUrl.route);
  const [activeSubject, setActiveSubject] = useState<SubjectId>('fisica');
  const [activeLab, setActiveLab] = useState<LabId | null>(null);
  const [courseDeepLink, setCourseDeepLink] = useState<CourseDeepLinkTarget | null>(null);
  const [arcadeInitialGame, setArcadeInitialGame] = useState<ModuleId | null>(null);
  const [initialTriviaCode, setInitialTriviaCode] = useState<string | null>(() => initialUrl.triviaCode);
  const [initialDuelToken, setInitialDuelToken] = useState<string | null>(() => initialUrl.duelToken);
  const [toolboxCategory, setToolboxCategory] = useState<string>('fisica');

  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const progressRef = useRef<UserProgress>(progress);
  progressRef.current = progress;
  const [account, setAccount] = useState<UserAccount>(() => getCurrentSession());
  const [socialState, setSocialState] = useState<SocialState>(() => loadSocialState());
  const [missionsState, setMissionsState] = useState<DailyMissionsState>(() => loadDailyMissions());
  const [studyTools, setStudyTools] = useState<StudyToolsState>(() => loadStudyToolsState());
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [viewResetNonce, setViewResetNonce] = useState(0);
  const [issuedCertificates, setIssuedCertificates] = useState<IssuedCertificate[]>(() =>
    loadIssuedCertificates()
  );
  const [verifyInitialId, setVerifyInitialId] = useState<string | null>(() => initialUrl.verifyCode);
  const [a11yPrefs, setA11yPrefs] = useState<AccessibilityPrefs>(() => loadAccessibilityPrefs());

  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences | null>(() =>
    loadCookiePreferences()
  );
  const [forceShowCookies, setForceShowCookies] = useState(false);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [errorBankOpen, setErrorBankOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<CertificateData | null>(null);

  // Study Pro + Focus Audio + Admin state
  const [failedQuestions, setFailedQuestions] = useState<FailedQuestionItem[]>(() =>
    loadFailedQuestions()
  );
  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>(() => loadAudioPrefs());
  const audioMutedRef = useRef(audioPrefs.sfxMuted);
  audioMutedRef.current = audioPrefs.sfxMuted;
  const [announcement, setAnnouncement] = useState<GlobalAnnouncement>(() =>
    loadGlobalAnnouncement()
  );
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [managedPlayers, setManagedPlayers] = useState<PlayerProfile[]>(() =>
    loadManagedRankingPlayers()
  );
  const [unlockedShopThemes, setUnlockedShopThemes] = useState<string[]>(() =>
    loadUnlockedShopThemes()
  );
  const [studentPreviewMode, setStudentPreviewMode] = useState(false);

  const [confettiKey, setConfettiKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync theme class & persist progress
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveProgress(progress);
  }, [progress]);

  // Sync accessibility classes & persist
  useEffect(() => {
    applyAccessibilityClasses(a11yPrefs);
    saveAccessibilityPrefs(a11yPrefs);
  }, [a11yPrefs]);

  // Persist issued certificates
  useEffect(() => {
    saveIssuedCertificates(issuedCertificates);
  }, [issuedCertificates]);

  // Auto-issue Level 1 (Subject) & Level 2 (Stage Honors) certificates on lesson completion
  useEffect(() => {
    setIssuedCertificates((prev) => {
      const { certificates, newlyIssued } = syncEarnedCertificates(
        prev,
        account.displayName,
        progress.completedLessons
      );
      if (newlyIssued.length > 0) {
        for (const cert of newlyIssued) {
          void publishCertificateToCloud(cert);
        }
        setConfettiKey((k) => k + 1);
        setToastMessage(t('certs.toastNewCert', { id: newlyIssued[0].id }));
        return certificates;
      }
      return prev;
    });
  }, [progress.completedLessons, account.displayName, t]);

  // Persist social, missions & study tools
  useEffect(() => {
    saveSocialState(socialState);
  }, [socialState]);

  useEffect(() => {
    saveDailyMissions(missionsState);
  }, [missionsState]);

  useEffect(() => {
    saveStudyToolsState(studyTools);
  }, [studyTools]);

  useEffect(() => {
    saveAudioPrefs(audioPrefs);
  }, [audioPrefs]);

  useEffect(() => {
    saveManagedRankingPlayers(managedPlayers);
  }, [managedPlayers]);

  // Hydrate authenticated user state from Cloud Firestore
  const cloudHydratedUidRef = useRef<string | null>(null);
  const hydrateFromCloud = useCallback(async (uid: string) => {
    if (!uid || uid === 'guest_local' || cloudHydratedUidRef.current === uid) return;
    cloudHydratedUidRef.current = uid;
    const snap = await loadUserCloudData(uid);
    if (!snap) return;
    if (snap.progress && typeof snap.progress === 'object') {
      setProgress((prev) => {
        const cloudXp = typeof snap.progress?.xp === 'number' ? snap.progress.xp : 0;
        const mergedLessons = { ...prev.completedLessons, ...(snap.progress?.completedLessons ?? {}) };
        const mergedLevels = { ...prev.completedLevels, ...(snap.progress?.completedLevels ?? {}) };
        const base = cloudXp >= prev.xp ? { ...prev, ...snap.progress } : prev;
        return {
          ...base,
          completedLessons: mergedLessons,
          completedLevels: mergedLevels,
        };
      });
    }
    if (snap.studyTools && typeof snap.studyTools === 'object') {
      setStudyTools((prev) => ({
        favorites: { ...prev.favorites, ...(snap.studyTools?.favorites ?? {}) },
        notes: { ...prev.notes, ...(snap.studyTools?.notes ?? {}) },
        plannedExams:
          Array.isArray(snap.studyTools?.plannedExams) && snap.studyTools.plannedExams.length > 0
            ? snap.studyTools.plannedExams
            : prev.plannedExams,
      }));
    }
    if (Array.isArray(snap.certificates) && snap.certificates.length > 0) {
      setIssuedCertificates((prev) => {
        const byId = new Map<string, IssuedCertificate>();
        for (const c of prev) byId.set(c.id, c);
        for (const c of snap.certificates ?? []) {
          if (c && typeof c.id === 'string') byId.set(c.id, c);
        }
        return Array.from(byId.values());
      });
    }
    if (Array.isArray(snap.failedQuestions)) {
      setFailedQuestions((prev) => (prev.length === 0 ? snap.failedQuestions! : prev));
    }
    const cloudMissions = snap.missionsState;
    if (cloudMissions && typeof cloudMissions === 'object') {
      setMissionsState((prev) =>
        cloudMissions.dateIso === prev.dateIso ? cloudMissions : prev
      );
    }
  }, []);

  // Subscribe to Firebase Auth state & load platform announcement from Cloud Firestore
  useEffect(() => {
    const unsub = subscribeToFirebaseAuth((fbAccount) => {
      if (fbAccount) {
        setAccount(fbAccount);
        void hydrateFromCloud(fbAccount.id);
      } else {
        setAccount((prev) => (prev.isGuest ? prev : continueAsGuest()));
      }
    });
    void loadCloudAnnouncement().then((cloudAnn) => {
      if (cloudAnn) {
        const saved = saveGlobalAnnouncement(cloudAnn);
        setAnnouncement(saved);
      }
    });
    return () => unsub();
  }, [hydrateFromCloud]);

  // Debounced auto-sync to Cloud Firestore for authenticated non-guest accounts
  useEffect(() => {
    if (account.isGuest || !account.id || account.id === 'guest_local') return;
    const timer = window.setTimeout(() => {
      void saveUserCloudData(account.id, {
        profile: {
          displayName: account.displayName,
          username: account.username,
          email: account.email,
          friendCode: account.friendCode,
          academicLevel: account.academicLevel,
          avatar: account.avatar,
          provider: account.provider,
        },
        progress,
        studyTools,
        certificates: issuedCertificates,
        failedQuestions,
        missionsState,
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [account, progress, studyTools, issuedCertificates, failedQuestions, missionsState]);

  // Global Ctrl+K / Cmd+K shortcut for Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Support browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#/', '') as RouteId;
      if (next && VALID_ROUTES.includes(next)) {
        setRoute(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((text: string) => {
    setToastMessage(text);
    window.setTimeout(() => {
      setToastMessage((cur) => (cur === text ? null : cur));
    }, 3800);
  }, []);

  const handlePlaySfx = useCallback((type: SfxType) => {
    playSfx(type, audioMutedRef.current);
  }, []);

  const handleRecordFailedQuestion = useCallback((item: NewFailedQuestionInput) => {
    setFailedQuestions((prev) => recordFailedQuestion(prev, item));
  }, []);

  const handleResolveFailedQuestion = useCallback((id: string) => {
    setFailedQuestions((prev) => resolveFailedQuestion(prev, id));
    const prevRank = getRankInfo(progressRef.current.xp).level;
    const nextProgress = awardBonusRewards(progressRef.current, 25, 10);
    progressRef.current = nextProgress;
    setProgress(nextProgress);
    if (getRankInfo(nextProgress.xp).level > prevRank) {
      playSfx('levelUp', audioMutedRef.current);
      setConfettiKey((k) => k + 1);
    }
  }, []);

  const announceBadges = useCallback(
    (badgeIds: string[]) => {
      if (badgeIds.length === 0) return;
      const found = BADGES.find((b) => b.id === badgeIds[0]);
      if (found) {
        showToast(
          t('toast.badgeUnlocked', { title: lang === 'en' ? (found.titleEn ?? found.title) : found.title })
        );
      }
    },
    [lang, showToast, t]
  );

  const navigate = useCallback((nextRoute: RouteId) => {
    setRoute(nextRoute);
    if (nextRoute !== 'arcade') {
      setArcadeInitialGame(null);
    }
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#/${nextRoute}`);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, []);

  const handleNavbarNavigate = useCallback(
    (nextRoute: RouteId) => {
      if (nextRoute === 'arcade') {
        setArcadeInitialGame(null);
        setViewResetNonce((n) => n + 1);
      } else if (nextRoute === 'exams') {
        setSelectedExamId(null);
        setViewResetNonce((n) => n + 1);
      } else if (nextRoute === 'courses') {
        setCourseDeepLink(null);
        setViewResetNonce((n) => n + 1);
      }
      navigate(nextRoute);
    },
    [navigate]
  );

  const handleChangeAcademicLevel = useCallback(
    (level: AcademicLevelId) => {
      setProgress((prev) => ({ ...prev, academicLevel: level }));
      const nextAcc = updateAccountProfile({ academicLevel: level });
      setAccount(nextAcc);
      const stage = stageText(level);
      showToast(t('toast.levelAdapted', { label: stage.label, ageRange: stage.ageRange }));
    },
    [showToast, stageText, t]
  );

  const openSubject = useCallback(
    (subj: SubjectId) => {
      setActiveSubject(subj);
      setCourseDeepLink({ subjectId: subj, mode: 'branches', nonce: Date.now() });
      setToolboxCategory(subj);
      navigate('courses');
    },
    [navigate]
  );

  const handleOpenLab = useCallback(
    (labId: LabId) => {
      setActiveLab(labId);
      navigate('labs');
    },
    [navigate]
  );

  const handleSearchSelect = useCallback(
    (item: SearchResultItem) => {
      if (item.kind === 'lab' && item.labId) {
        setActiveLab(item.labId);
        navigate('labs');
        return;
      }

      if (item.kind === 'action' && item.route) {
        navigate(item.route);
        return;
      }

      if (item.kind === 'language' && item.languageCode) {
        setLang(item.languageCode);
        return;
      }

      if (item.kind === 'exam' && item.examId) {
        setSelectedExamId(item.examId);
        navigate('exams');
        return;
      }

      if (item.kind === 'minigame' && item.moduleId) {
        setArcadeInitialGame(item.moduleId);
        navigate('arcade');
        return;
      }

      if (item.academicLevel && item.academicLevel !== progress.academicLevel) {
        setProgress((prev) => ({ ...prev, academicLevel: item.academicLevel! }));
        const nextAcc = updateAccountProfile({ academicLevel: item.academicLevel });
        setAccount(nextAcc);
      }

      if (item.subjectId) {
        setActiveSubject(item.subjectId);
        setToolboxCategory(item.subjectId);
      }

      setCourseDeepLink({
        subjectId: item.subjectId,
        branchId: item.branchId,
        lessonId: item.lessonId,
        mode: item.kind === 'flashcard' ? 'flashcards' : 'branches',
        nonce: Date.now(),
      });
      navigate('courses');
    },
    [navigate, progress.academicLevel, setLang]
  );

  // Study Tools Handlers (Favorites, Notes, Exam Planner)
  const handleToggleFavoriteItem = useCallback(
    (item: Omit<FavoriteItem, 'id' | 'addedAt'>) => {
      setStudyTools((prev) => toggleFavoriteItem(prev, item));
    },
    []
  );

  const handleToggleFavoriteLesson = useCallback(
    (lesson: {
      lessonId: string;
      title: string;
      subtitle: string;
      levelId: AcademicLevelId;
      subjectId: SubjectId;
      branchId: string;
    }) => {
      setStudyTools((prev) =>
        toggleFavoriteItem(prev, {
          kind: 'lesson',
          targetId: lesson.lessonId,
          title: lesson.title,
          subtitle: lesson.subtitle,
          levelId: lesson.levelId,
          subjectId: lesson.subjectId,
          branchId: lesson.branchId,
        })
      );
    },
    []
  );

  const handleSaveStudyNote = useCallback(
    (note: { kind: 'lesson' | 'exam' | 'general'; targetId: string; title: string; content: string }) => {
      setStudyTools((prev) => upsertStudyNote(prev, note));
    },
    []
  );

  const handleDeleteStudyNote = useCallback((noteId: string) => {
    setStudyTools((prev) => deleteStudyNote(prev, noteId));
  }, []);

  const handleAddPlannedExam = useCallback(
    (exam: { title: string; subjectId: SubjectId; levelId: AcademicLevelId; dateIso: string }) => {
      setStudyTools((prev) => addPlannedExam(prev, exam));
      showToast(t('toast.examAdded', { title: exam.title }));
    },
    [showToast, t]
  );

  const handleRemovePlannedExam = useCallback((examId: string) => {
    setStudyTools((prev) => removePlannedExam(prev, examId));
  }, []);

  const handleJumpToLesson = useCallback(
    (lessonId: string) => {
      const ctx = findLessonContext(lessonId);
      if (!ctx) {
        navigate('courses');
        return;
      }
      if (ctx.levelId !== progress.academicLevel) {
        setProgress((prev) => ({ ...prev, academicLevel: ctx.levelId }));
        const nextAcc = updateAccountProfile({ academicLevel: ctx.levelId });
        setAccount(nextAcc);
      }
      setActiveSubject(ctx.subjectId);
      setToolboxCategory(ctx.subjectId);
      setCourseDeepLink({
        subjectId: ctx.subjectId,
        branchId: ctx.branchId,
        lessonId,
        mode: 'branches',
        nonce: Date.now(),
      });
      navigate('courses');
    },
    [navigate, progress.academicLevel]
  );

  const handleJumpToExam = useCallback(
    (examId: string) => {
      setSelectedExamId(examId);
      navigate('exams');
    },
    [navigate]
  );

  const handleStudyPlannedTopic = useCallback(
    (subjectId: SubjectId, branchId: string, firstLessonId: string) => {
      setActiveSubject(subjectId);
      setToolboxCategory(subjectId);
      setCourseDeepLink({
        subjectId,
        branchId,
        lessonId: firstLessonId || undefined,
        mode: 'branches',
        nonce: Date.now(),
      });
      navigate('courses');
    },
    [navigate]
  );

  const handleToggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const handleCompleteLevel = useCallback(
    (levelId: string, difficulty: Difficulty): number => {
      const prevRank = getRankInfo(progressRef.current.xp).level;
      const res = recordLevelCompletion(progressRef.current, levelId, difficulty);
      progressRef.current = res.next;
      setProgress(res.next);
      const finalXp = res.xpAwarded || (difficulty === 'facil' ? 50 : difficulty === 'medio' ? 75 : 100);
      setMissionsState((prev) => incrementMissionProgress(prev, 'minigame_xp', finalXp));
      setConfettiKey((k) => k + 1);
      playSfx(getRankInfo(res.next.xp).level > prevRank ? 'levelUp' : 'correct', audioMutedRef.current);
      if (res.newlyUnlockedBadges.length > 0) {
        window.setTimeout(() => announceBadges(res.newlyUnlockedBadges), 60);
      }
      return finalXp;
    },
    [announceBadges]
  );

  const handleCompleteLesson = useCallback(
    (lessonId: string, subject: SubjectId) => {
      const prevRank = getRankInfo(progressRef.current.xp).level;
      const res = recordLessonCompletion(progressRef.current, lessonId, subject);
      progressRef.current = res.next;
      setProgress(res.next);
      setMissionsState((prev) => incrementMissionProgress(prev, 'theory_lesson', 1));
      setConfettiKey((k) => k + 1);
      if (getRankInfo(res.next.xp).level > prevRank) {
        playSfx('levelUp', audioMutedRef.current);
      }
      if (res.newlyUnlockedBadges.length > 0) {
        window.setTimeout(() => announceBadges(res.newlyUnlockedBadges), 60);
      }
      return { xpAwarded: res.xpAwarded, coinsAwarded: res.coinsAwarded };
    },
    [announceBadges]
  );

  const handleFinishQuiz = useCallback(
    (score: number, correctCount: number): number => {
      const res = recordQuizResult(progressRef.current, score, correctCount);
      progressRef.current = res.next;
      setProgress(res.next);
      setMissionsState((prev) => incrementMissionProgress(prev, 'arcade_round', 1));
      if (correctCount >= 3) setConfettiKey((k) => k + 1);
      if (res.newlyUnlockedBadges.length > 0) {
        window.setTimeout(() => announceBadges(res.newlyUnlockedBadges), 60);
      }
      return res.xpAwarded;
    },
    [announceBadges]
  );

  const handleFinishBlitz = useCallback((score: number, hits: number) => {
    const xpAwarded = Math.max(15, hits * 10);
    const coinsAwarded = Math.max(10, hits * 6);
    setProgress((prev) => ({
      ...awardBonusRewards(prev, xpAwarded, coinsAwarded),
      blitzBestScore: Math.max(prev.blitzBestScore ?? 0, score),
    }));
    setMissionsState((prev) =>
      incrementMissionProgress(
        incrementMissionProgress(prev, 'arcade_round', 1),
        'minigame_xp',
        xpAwarded
      )
    );
    if (hits >= 3) setConfettiKey((k) => k + 1);
    return { xpAwarded, coinsAwarded };
  }, []);

  const handleUnlockTriviaCharacters = useCallback(
    (chars: SubjectId[], xpBonus: number, coinsBonus: number) => {
      setProgress((prev) => {
        const merged = Array.from(new Set([...(prev.triviaCharacters ?? []), ...chars]));
        return {
          ...awardBonusRewards(prev, xpBonus, coinsBonus),
          triviaCharacters: merged,
        };
      });
      setMissionsState((prev) => incrementMissionProgress(prev, 'arcade_round', 1));
      if (chars.length > 0 || xpBonus >= 60) {
        setConfettiKey((k) => k + 1);
      }
    },
    []
  );

  const handleCompleteDaily = useCallback((score: number, total: number) => {
    const xpAwarded = Math.max(20, score * 18);
    const coinsAwarded = Math.max(8, score * 6);
    setProgress((prev) => ({
      ...awardBonusRewards(prev, xpAwarded, coinsAwarded),
      dailyChallengeStreak: (prev.dailyChallengeStreak ?? 0) + 1,
    }));
    setMissionsState((prev) => incrementMissionProgress(prev, 'arcade_round', 1));
    if (score >= Math.ceil(total * 0.6)) {
      setConfettiKey((k) => k + 1);
    }
    return { xpAwarded, coinsAwarded };
  }, []);

  const handleCompleteDuel = useCallback((score: number, won: boolean) => {
    const xpAwarded = Math.max(15, score * 14 + (won ? 25 : 0));
    const coinsAwarded = Math.max(6, score * 5 + (won ? 12 : 0));
    setProgress((prev) => awardBonusRewards(prev, xpAwarded, coinsAwarded));
    setMissionsState((prev) => incrementMissionProgress(prev, 'arcade_round', 1));
    if (won) {
      setConfettiKey((k) => k + 1);
    }
    return { xpAwarded, coinsAwarded };
  }, []);

  const handleClaimMission = useCallback(
    (missionId: string) => {
      const res = claimMissionReward(missionsState, missionId);
      if (res.rewardXp > 0 || res.rewardCoins > 0) {
        setMissionsState(res.state);
        setProgress((prev) => awardBonusRewards(prev, res.rewardXp, res.rewardCoins));
        setConfettiKey((k) => k + 1);
        showToast(t('toast.missionClaimed', { xp: res.rewardXp, coins: res.rewardCoins }));
      }
    },
    [missionsState, showToast, t]
  );

  // Auth handlers (Real Firebase Auth: Google, GitHub, Email/Password + Guest fallback)
  const handleRegister = useCallback(
    async (params: {
      username: string;
      email: string;
      password: string;
      avatar: AvatarConfig;
      academicLevel: AcademicLevelId;
    }) => {
      const res = await registerWithFirebaseEmail({ ...params, lang });
      if (res.ok) {
        cloudHydratedUidRef.current = null;
        setAccount(res.account);
        setStudentPreviewMode(false);
        setProgress((prev) => ({ ...prev, academicLevel: params.academicLevel }));
        void saveUserCloudData(res.account.id, {
          profile: {
            displayName: res.account.displayName,
            username: res.account.username,
            email: res.account.email,
            friendCode: res.account.friendCode,
            academicLevel: params.academicLevel,
            avatar: res.account.avatar,
            provider: res.account.provider,
          },
          progress: { ...progressRef.current, academicLevel: params.academicLevel },
        });
        showToast(t('toast.welcome', { name: res.account.displayName }));
      }
      return res;
    },
    [lang, showToast, t]
  );

  const handleLogin = useCallback(
    async (params: { identifier: string; password: string }) => {
      const res = await loginWithFirebaseEmail({ ...params, lang });
      if (res.ok) {
        cloudHydratedUidRef.current = null;
        setAccount(res.account);
        setStudentPreviewMode(false);
        if (res.account.academicLevel) {
          setProgress((prev) => ({ ...prev, academicLevel: res.account.academicLevel }));
        }
        void hydrateFromCloud(res.account.id);
        showToast(t('toast.signedIn', { name: res.account.displayName }));
      }
      return res;
    },
    [hydrateFromCloud, lang, showToast, t]
  );

  const handleProviderLogin = useCallback(
    async (provider: 'google' | 'github', academicLevel: AcademicLevelId) => {
      const res = await loginWithFirebaseProvider(provider, academicLevel, lang);
      if (res.ok) {
        cloudHydratedUidRef.current = null;
        setAccount(res.account);
        setStudentPreviewMode(false);
        setProgress((prev) => ({ ...prev, academicLevel: res.account.academicLevel }));
        void hydrateFromCloud(res.account.id);
        showToast(t('toast.signedIn', { name: res.account.displayName }));
      }
      return res;
    },
    [hydrateFromCloud, lang, showToast, t]
  );

  const handleContinueGuest = useCallback(() => {
    cloudHydratedUidRef.current = null;
    void logoutAccount().then((guest) => {
      setAccount(guest);
      setStudentPreviewMode(false);
      if (route === 'admin') {
        navigate('landing');
      }
    });
  }, [route, navigate]);

  // Admin Dashboard handlers
  const handleUnlockAllProgress = useCallback(() => {
    setProgress((prev) => buildGodModeUnlockedProgress(prev));
    setConfettiKey((k) => k + 1);
    playSfx('levelUp', audioMutedRef.current);
  }, []);

  const handleGrantCoins = useCallback((amount: number) => {
    setProgress((prev) => awardBonusRewards(prev, 0, amount));
  }, []);

  const handleGrantXp = useCallback((amount: number) => {
    setProgress((prev) => awardBonusRewards(prev, amount, 0));
    playSfx('levelUp', audioMutedRef.current);
  }, []);

  const handleUnlockAllShopThemes = useCallback(() => {
    setUnlockedShopThemes(unlockAllShopThemes());
  }, []);

  const handleSimulateStreakDay = useCallback(() => {
    setProgress((prev) => ({ ...prev, streakDays: (prev.streakDays || 0) + 1 }));
  }, []);

  const handleUpdateAnnouncement = useCallback((next: GlobalAnnouncement) => {
    const saved = saveGlobalAnnouncement(next);
    setAnnouncement(saved);
    setAnnouncementDismissed(false);
    void saveCloudAnnouncement(saved);
  }, []);

  const handleUpdateManagedPlayer = useCallback((playerId: string, xp: number, coins: number) => {
    setManagedPlayers((prev) => updateManagedPlayerStats(prev, playerId, xp, coins));
  }, []);

  const handleRemoveManagedPlayer = useCallback((playerId: string) => {
    setManagedPlayers((prev) => removeManagedPlayer(prev, playerId));
  }, []);

  const handleResetManagedPlayers = useCallback(() => {
    setManagedPlayers(resetManagedPlayersToSeed());
  }, []);

  const handleRevokeCertificate = useCallback((certId: string) => {
    setIssuedCertificates((prev) => prev.filter((c) => c.id !== certId));
  }, []);

  const handleUpdateProfile = useCallback(
    (updates: { displayName?: string; avatar?: AvatarConfig }) => {
      const next = updateAccountProfile(updates);
      setAccount(next);
    },
    []
  );

  // Social handlers
  const handleAcceptRequest = useCallback(
    (requestId: string) => {
      setSocialState((prev) => acceptFriendRequest(prev, requestId));
      showToast(t('toast.friendAccepted'));
    },
    [showToast, t]
  );

  const handleDeclineRequest = useCallback((requestId: string) => {
    setSocialState((prev) => declineFriendRequest(prev, requestId));
  }, []);

  const handleAddFriend = useCallback(
    (query: string) => {
      const res = addFriendByQuery(socialState, query, account, lang);
      if (res.ok) {
        setSocialState(res.state);
        return {
          ok: true as const,
          message: t('toast.friendAdded', { name: res.addedPlayer.displayName }),
        };
      }
      return { ok: false as const, error: res.error };
    },
    [socialState, account, lang, t]
  );

  const handleRemoveFriend = useCallback((playerId: string) => {
    setSocialState((prev) => removeFriend(prev, playerId));
  }, []);

  const handleSaveCookies = useCallback((prefs: CookiePreferences) => {
    saveCookiePreferences(prefs);
    setCookiePrefs(prefs);
    setForceShowCookies(false);
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress((prev) => createDefaultProgress(prev.theme, prev.academicLevel));
    setIssuedCertificates([]);
  }, []);

  const handlePreviewDemoCertificate = useCallback(
    (tier: 'subject' | 'stage') => {
      const res = createOrGetDemoCertificate(
        issuedCertificates,
        tier,
        account.displayName,
        progress.academicLevel,
        'fisica'
      );
      setIssuedCertificates(res.certificates);
      const cert = res.certificate;
      void publishCertificateToCloud(cert);
      setActiveCertificate({
        id: cert.id,
        tier: cert.tier,
        studentName: cert.studentName,
        title: cert.title,
        subjectId: cert.subjectId,
        subjectTitle: cert.subjectTitle,
        academicLevel: cert.academicLevel,
        subjectsCompleted: cert.subjectsCompleted,
        completedDate: cert.issuedAt,
        isDemo: cert.isDemo,
      });
    },
    [issuedCertificates, account.displayName, progress.academicLevel]
  );

  const handleOpenVerifier = useCallback(
    (certId?: string) => {
      setVerifyInitialId(certId ?? null);
      navigate('verify');
    },
    [navigate]
  );

  const handleExportBackup = useCallback(() => {
    const payload = buildBackupPayload({
      progress,
      studyTools,
      certificates: issuedCertificates,
      a11y: a11yPrefs,
      account,
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kinetia-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [progress, studyTools, issuedCertificates, a11yPrefs, account]);

  const handleImportBackup = useCallback(
    (jsonText: string): { ok: true; xp: number; certs: number } | { ok: false } => {
      const parsed = parseAndValidateBackupJson(jsonText);
      if (!parsed.ok) return { ok: false };
      const data = parsed.data;
      setProgress(data.progress);
      setStudyTools(data.studyTools);
      setIssuedCertificates(data.certificates);
      setA11yPrefs(data.a11y);
      if (data.accountDisplayName) {
        const nextAcc = updateAccountProfile({
          displayName: data.accountDisplayName,
          academicLevel: data.progress.academicLevel,
        });
        setAccount(nextAcc);
      }
      showToast(
        t('backup.importSuccess', {
          xp: data.progress.xp,
          certs: data.certificates.length,
        })
      );
      return { ok: true, xp: data.progress.xp, certs: data.certificates.length };
    },
    [showToast, t]
  );

  const showToolbox =
    route === 'courses' || route === 'labs' || route === 'arcade' || route === 'exams';
  const notebookCount =
    Object.keys(studyTools.favorites).length + Object.keys(studyTools.notes).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <ConfettiBurst triggerKey={confettiKey} />

      <GlobalAnnouncementBanner
        announcement={announcement}
        dismissed={announcementDismissed}
        onDismiss={() => setAnnouncementDismissed(true)}
      />

      <Navbar
        activeRoute={route}
        onNavigate={handleNavbarNavigate}
        theme={progress.theme}
        onToggleTheme={handleToggleTheme}
        academicLevel={progress.academicLevel}
        onChangeAcademicLevel={handleChangeAcademicLevel}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenNotebook={() => setNotebookOpen(true)}
        notebookCount={notebookCount}
        xp={progress.xp}
        coins={progress.coins}
        account={account}
        onOpenAuth={() => setAuthModalOpen(true)}
        audioPrefs={audioPrefs}
        onUpdateAudioPrefs={setAudioPrefs}
        studentPreviewMode={studentPreviewMode}
        onExitStudentPreview={() => {
          setStudentPreviewMode(false);
          navigate('admin');
        }}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-50 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-600 text-white px-4 py-3 text-sm font-bold shadow-lg max-w-sm"
        >
          {toastMessage}
        </div>
      )}

      <main className="flex-1">
        {route === 'landing' && (
          <LandingView
            progress={progress}
            missionsState={missionsState}
            onClaimMission={handleClaimMission}
            onNavigate={navigate}
            onOpenSubject={openSubject}
            onOpenPlacementTest={() => setPlacementOpen(true)}
            onChangeAcademicLevel={handleChangeAcademicLevel}
          />
        )}

        {route === 'courses' && (
          <CoursesView
            key={`courses-${viewResetNonce}`}
            initialSubject={activeSubject}
            deepLinkTarget={courseDeepLink}
            studentName={account.displayName}
            progress={progress}
            missionsState={missionsState}
            onClaimMission={handleClaimMission}
            onCompleteLesson={handleCompleteLesson}
            onCompleteLevel={handleCompleteLevel}
            onSubjectContextChange={setToolboxCategory}
            onOpenReferences={() => navigate('references')}
            onOpenCertificate={(cert) => setActiveCertificate(cert)}
            onChangeAcademicLevel={handleChangeAcademicLevel}
            studyTools={studyTools}
            onToggleFavoriteLesson={handleToggleFavoriteLesson}
            onSaveLessonNote={(lessonId, title, content) =>
              handleSaveStudyNote({ kind: 'lesson', targetId: lessonId, title, content })
            }
            onOpenNotebook={() => setNotebookOpen(true)}
            issuedCertificates={issuedCertificates}
            failedQuestionsCount={failedQuestions.length}
            onOpenErrorBank={() => setErrorBankOpen(true)}
            onRecordFailedQuestion={handleRecordFailedQuestion}
            onPlaySfx={handlePlaySfx}
            onOpenLab={handleOpenLab}
          />
        )}

        {route === 'labs' && (
          <LabsView
            initialLab={activeLab}
            onClearInitialLab={() => setActiveLab(null)}
            onOpenCoursesSubject={openSubject}
          />
        )}

        {route === 'exams' && (
          <ExamsView
            key={`exams-${viewResetNonce}`}
            academicLevel={progress.academicLevel}
            initialExamId={selectedExamId}
            onClearInitialExam={() => setSelectedExamId(null)}
            studyTools={studyTools}
            onToggleFavorite={handleToggleFavoriteItem}
            onSaveNote={handleSaveStudyNote}
            onOpenNotebook={() => setNotebookOpen(true)}
            onRecordFailedQuestion={handleRecordFailedQuestion}
          />
        )}

        {route === 'arcade' && (
          <ArcadeView
            key={`arcade-${viewResetNonce}`}
            initialGame={arcadeInitialGame}
            initialTriviaCode={initialTriviaCode}
            onClearTriviaCode={() => setInitialTriviaCode(null)}
            initialDuelToken={initialDuelToken}
            onClearDuelToken={() => setInitialDuelToken(null)}
            account={account}
            progress={progress}
            onCompleteLevel={handleCompleteLevel}
            onFinishQuiz={handleFinishQuiz}
            onFinishBlitz={handleFinishBlitz}
            onUnlockTriviaCharacters={handleUnlockTriviaCharacters}
            onCompleteDaily={handleCompleteDaily}
            onCompleteDuel={handleCompleteDuel}
            onRecordFailedQuestion={handleRecordFailedQuestion}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {route === 'ranking' && (
          <SocialView
            account={account}
            progress={progress}
            socialState={socialState}
            managedPlayers={managedPlayers}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={handleDeclineRequest}
            onAddFriend={handleAddFriend}
            onRemoveFriend={handleRemoveFriend}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {route === 'profile' && (
          <ProfileView
            account={account}
            progress={progress}
            missionsState={missionsState}
            studyTools={studyTools}
            onClaimMission={handleClaimMission}
            onUpdateProfile={handleUpdateProfile}
            onChangeAcademicLevel={handleChangeAcademicLevel}
            onOpenPlacementTest={() => setPlacementOpen(true)}
            onOpenCertificate={(cert) => setActiveCertificate(cert)}
            onOpenAuth={() => setAuthModalOpen(true)}
            onSignOutToGuest={handleContinueGuest}
            onResetProgress={handleResetProgress}
            onAddPlannedExam={handleAddPlannedExam}
            onRemovePlannedExam={handleRemovePlannedExam}
            onStudyPlannedTopic={handleStudyPlannedTopic}
            onOpenNotebook={() => setNotebookOpen(true)}
            issuedCertificates={issuedCertificates}
            onPreviewDemoCertificate={handlePreviewDemoCertificate}
            onOpenVerifier={handleOpenVerifier}
            a11yPrefs={a11yPrefs}
            onUpdateA11yPrefs={setA11yPrefs}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            failedQuestionsCount={failedQuestions.length}
            onOpenErrorBank={() => setErrorBankOpen(true)}
          />
        )}

        {route === 'admin' && (
          <AdminDashboardView
            account={account}
            progress={progress}
            issuedCertificates={issuedCertificates}
            failedQuestionsCount={failedQuestions.length}
            announcement={announcement}
            managedPlayers={managedPlayers}
            unlockedShopThemes={unlockedShopThemes}
            studentPreviewMode={studentPreviewMode}
            onUnlockAllProgress={handleUnlockAllProgress}
            onGrantCoins={handleGrantCoins}
            onGrantXp={handleGrantXp}
            onUnlockAllShopThemes={handleUnlockAllShopThemes}
            onSimulateStreakDay={handleSimulateStreakDay}
            onResetTestProgress={handleResetProgress}
            onToggleStudentPreview={setStudentPreviewMode}
            onPreviewCertificate={(cert) => setActiveCertificate(cert)}
            onUpdateAnnouncement={handleUpdateAnnouncement}
            onUpdateManagedPlayer={handleUpdateManagedPlayer}
            onRemoveManagedPlayer={handleRemoveManagedPlayer}
            onResetManagedPlayers={handleResetManagedPlayers}
            onRevokeCertificate={handleRevokeCertificate}
            onNavigate={navigate}
          />
        )}

        {route === 'references' && <ReferencesView onBack={() => navigate('landing')} />}

        {route === 'verify' && (
          <VerifyCertificateView
            certificates={issuedCertificates}
            initialQueryId={verifyInitialId}
            onBack={() => navigate('landing')}
            onGoToProfile={() => navigate('profile')}
            onOpenCertificate={(cert) => setActiveCertificate(cert)}
          />
        )}

        {route === 'about-creator' && <AboutCreatorView onBack={() => navigate('landing')} />}

        {route === 'legal-about' && (
          <LegalView
            page="about"
            onNavigate={navigate}
            onOpenCookieConfig={() => setForceShowCookies(true)}
          />
        )}
        {route === 'legal-terms' && (
          <LegalView
            page="terms"
            onNavigate={navigate}
            onOpenCookieConfig={() => setForceShowCookies(true)}
          />
        )}
        {route === 'legal-privacy' && (
          <LegalView
            page="privacy"
            onNavigate={navigate}
            onOpenCookieConfig={() => setForceShowCookies(true)}
          />
        )}
        {route === 'legal-cookies' && (
          <LegalView
            page="cookies"
            onNavigate={navigate}
            onOpenCookieConfig={() => setForceShowCookies(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenSubject={openSubject}
        onOpenCookieConfig={() => setForceShowCookies(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {showToolbox && (
        <div className="no-print">
          <WhiteboardOverlay theme={progress.theme} />
          <FloatingToolbox
            defaultCategory={toolboxCategory}
            theme={progress.theme}
            academicLevel={progress.academicLevel}
          />
        </div>
      )}

      <div className="no-print">
        <CookieBanner
          visible={!cookiePrefs || forceShowCookies}
          onSave={handleSaveCookies}
          onOpenPolicy={() => {
            setForceShowCookies(false);
            navigate('legal-cookies');
          }}
        />
      </div>

      <AuthModal
        open={authModalOpen}
        initialAcademicLevel={progress.academicLevel}
        onClose={() => setAuthModalOpen(false)}
        onRegister={handleRegister}
        onLogin={handleLogin}
        onProviderLogin={handleProviderLogin}
        onContinueGuest={handleContinueGuest}
      />

      <PlacementTestModal
        open={placementOpen}
        onClose={() => setPlacementOpen(false)}
        onApplyLevel={(level) => {
          handleChangeAcademicLevel(level);
          navigate('courses');
        }}
      />

      <GlobalSearchModal
        open={searchOpen}
        academicLevel={progress.academicLevel}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchSelect}
      />

      <StudyNotebookModal
        open={notebookOpen}
        onClose={() => setNotebookOpen(false)}
        studyTools={studyTools}
        onRemoveFavorite={(fav) => handleToggleFavoriteItem(fav)}
        onSaveNote={handleSaveStudyNote}
        onDeleteNote={handleDeleteStudyNote}
        onJumpToLesson={handleJumpToLesson}
        onJumpToExam={handleJumpToExam}
      />

      <ErrorBankModal
        open={errorBankOpen}
        items={failedQuestions}
        onClose={() => setErrorBankOpen(false)}
        onResolveQuestion={handleResolveFailedQuestion}
        onPlaySfx={handlePlaySfx}
      />

      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        userUid={account.isGuest ? undefined : account.id}
        userName={account.displayName}
        userEmail={account.email || undefined}
        currentRoute={route}
      />

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
        onOpenVerifier={handleOpenVerifier}
      />
    </div>
  );
}
