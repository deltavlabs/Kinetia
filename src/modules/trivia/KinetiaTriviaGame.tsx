import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  Check,
  Clock,
  Copy,
  Crown,
  Flame,
  Play,
  RotateCw,
  Share2,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import type { AcademicLevelId, SubjectId, UserAccount } from '../../types';
import { getQuestionBank, type QuestionBankItem } from '../../data/curriculum';
import {
  TRIVIA_CHARACTERS,
  TRIVIA_CHARACTER_MAP,
  TriviaCharacterAvatar,
  getTriviaSubjectLabel,
} from '../../components/TriviaCharacters';
import { MathText } from '../../components/MathText';
import { useLanguage } from '../../context/LanguageContext';
import {
  TRIVIA_WHEEL_WEDGES,
  applyTriviaAnswer,
  computeTriviaRewards,
  getMissingCharacters,
  simulateBotTurn,
  spinWheel,
  type TriviaMatchMode,
  type TriviaMatchState,
  type TriviaWheelWedge,
} from './triviaEngine';
import {
  categorizeUserMatches,
  createFriendOnlineMatch,
  createLocalBotMatch,
  findOrCreateRandomOnlineMatch,
  joinOnlineMatchByCode,
  persistTriviaMatch,
  subscribeToOnlineTriviaMatch,
  subscribeToUserTriviaMatches,
} from '../../services/triviaService';
import type { NewFailedQuestionInput } from '../../services/failedQuestionsService';
import type { SfxType } from '../../services/soundEngine';

interface KinetiaTriviaGameProps {
  account?: UserAccount | null;
  academicLevel: AcademicLevelId;
  collectedCharacters: SubjectId[];
  initialRoomCode?: string | null;
  onClearInitialRoomCode?: () => void;
  onUnlockCharacters: (characters: SubjectId[], xp: number, coins: number) => void;
  onRecordFailedQuestion?: (item: NewFailedQuestionInput) => void;
  onPlaySfx?: (type: SfxType) => void;
  onBack: () => void;
}

const QUESTION_TIME_SEC = 20;

const WEDGE_COLORS: Record<TriviaWheelWedge, string> = {
  matematicas: '#2563EB',
  fisica: '#06B6D4',
  quimica: '#10B981',
  ingenieria: '#F59E0B',
  crown: '#FACC15',
  computer_science: '#6366F1',
  electronics: '#EAB308',
  aerospace: '#F97316',
  data_science: '#A855F7',
};

const WEDGE_SHORT_LABELS: Record<TriviaWheelWedge, string> = {
  matematicas: 'Sigma',
  fisica: 'Newton',
  quimica: 'Alqui',
  ingenieria: 'Torque',
  crown: 'CORONA',
  computer_science: 'Bit',
  electronics: 'Volt',
  aerospace: 'Delta',
  data_science: 'Gauss',
};

function describeWedgePath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export const KinetiaTriviaGame: React.FC<KinetiaTriviaGameProps> = ({
  account,
  academicLevel,
  collectedCharacters,
  initialRoomCode,
  onUnlockCharacters,
  onRecordFailedQuestion,
  onPlaySfx,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const userIdentity = useMemo(
    () => ({
      uid: account?.id || `guest_${account?.username || 'local'}`,
      name: account?.displayName || (isEn ? 'Student' : 'Estudiante'),
    }),
    [account?.id, account?.username, account?.displayName, isEn]
  );

  const [mode, setMode] = useState<TriviaMatchMode>('quick');
  const [stage, setStage] = useState<AcademicLevelId>(academicLevel);
  const [joinCodeInput, setJoinCodeInput] = useState(initialRoomCode ?? '');
  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [lobbyBusy, setLobbyBusy] = useState(false);

  const [userMatches, setUserMatches] = useState<TriviaMatchState[]>([]);
  const [activeMatch, setActiveMatch] = useState<TriviaMatchState | null>(null);

  // Wheel & Question state
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState<{
    item: QuestionBankItem;
    isCrownChallenge: boolean;
    challengeSubject: SubjectId;
  } | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SEC);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<{
    correct: boolean;
    unlockedChar: SubjectId | null;
    explanation: string;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [rewardsClaimedMatchId, setRewardsClaimedMatchId] = useState<string | null>(null);
  const botTimerRef = useRef<number | null>(null);

  // Subscribe to all user's active matches
  useEffect(() => {
    const unsub = subscribeToUserTriviaMatches(userIdentity.uid, setUserMatches);
    return () => unsub();
  }, [userIdentity.uid]);

  // Auto-join if opened with initialRoomCode
  useEffect(() => {
    if (!initialRoomCode) return;
    let active = true;
    (async () => {
      const res = await joinOnlineMatchByCode(initialRoomCode, userIdentity, lang);
      if (active && res.ok) {
        setActiveMatch(res.match);
      } else if (active && !res.ok) {
        setLobbyError(res.error);
      }
    })();
    return () => {
      active = false;
    };
  }, [initialRoomCode, userIdentity, lang]);

  // Live onSnapshot subscription for currently open online match
  useEffect(() => {
    if (!activeMatch || activeMatch.kind === 'bot') return;
    const unsub = subscribeToOnlineTriviaMatch(activeMatch.id, (updated) => {
      setActiveMatch(updated);
    });
    return () => unsub();
  }, [activeMatch?.id, activeMatch?.kind]);

  // Bot turn auto-execution when it's Bot's turn
  useEffect(() => {
    if (!activeMatch) return;
    if (
      activeMatch.kind === 'bot' &&
      activeMatch.status === 'active' &&
      activeMatch.currentTurnUid === 'kinetia-bot' &&
      !activeQuestion
    ) {
      botTimerRef.current = window.setTimeout(() => {
        const { nextMatch } = simulateBotTurn(activeMatch, Math.random, lang);
        setActiveMatch(nextMatch);
        void persistTriviaMatch(nextMatch);
      }, 950);
    }
    return () => {
      if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    };
  }, [activeMatch, activeQuestion, lang]);

  // 20s question countdown timer
  useEffect(() => {
    if (!activeQuestion || selectedOption !== null) return;
    if (timeLeft <= 0) {
      handleResolveOption(-1);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuestion, selectedOption, timeLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  // Award XP, coins, and unlock characters when match finishes
  useEffect(() => {
    if (!activeMatch || activeMatch.status !== 'finished') return;
    if (rewardsClaimedMatchId === activeMatch.id) return;
    const me =
      activeMatch.players[0].uid === userIdentity.uid
        ? activeMatch.players[0]
        : activeMatch.players[1];
    if (!me) return;
    const won = activeMatch.winnerUid === userIdentity.uid;
    const { xp, coins } = computeTriviaRewards(won, me.correctTotal, me.characters.length);
    setRewardsClaimedMatchId(activeMatch.id);
    onUnlockCharacters(me.characters, xp, coins);
    if (won) onPlaySfx?.('levelUp');
  }, [activeMatch, rewardsClaimedMatchId, userIdentity.uid, onUnlockCharacters, onPlaySfx]);

  const categorized = useMemo(
    () => categorizeUserMatches(userMatches, userIdentity.uid),
    [userMatches, userIdentity.uid]
  );

  const pickQuestionForSubject = (
    subjectId: SubjectId,
    levelId: AcademicLevelId,
    usedIds: string[]
  ): QuestionBankItem => {
    let pool = getQuestionBank({ subjectId, levelId, lang });
    if (pool.length === 0) pool = getQuestionBank({ subjectId, lang });
    if (pool.length === 0) pool = getQuestionBank({ lang });
    const fresh = pool.filter((q) => !usedIds.includes(q.id));
    const list = fresh.length > 0 ? fresh : pool;
    return list[Math.floor(Math.random() * list.length)];
  };

  const handleStartBot = () => {
    setLobbyError(null);
    const match = createLocalBotMatch({
      uid: userIdentity.uid,
      name: userIdentity.name,
      mode,
      levelId: stage,
      lang,
    });
    setActiveMatch(match);
  };

  const handleStartRandom = async () => {
    setLobbyError(null);
    setLobbyBusy(true);
    const res = await findOrCreateRandomOnlineMatch({
      uid: userIdentity.uid,
      name: userIdentity.name,
      mode,
      levelId: stage,
      lang,
    });
    setLobbyBusy(false);
    setActiveMatch(res.match);
  };

  const handleCreateFriendRoom = async () => {
    setLobbyError(null);
    setLobbyBusy(true);
    const res = await createFriendOnlineMatch({
      uid: userIdentity.uid,
      name: userIdentity.name,
      mode,
      levelId: stage,
      lang,
    });
    setLobbyBusy(false);
    setActiveMatch(res.match);
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setLobbyError(null);
    setLobbyBusy(true);
    const res = await joinOnlineMatchByCode(joinCodeInput, userIdentity, lang);
    setLobbyBusy(false);
    if (!res.ok) {
      setLobbyError(res.error);
      return;
    }
    setActiveMatch(res.match);
    setJoinCodeInput('');
  };

  const handleSpin = () => {
    if (!activeMatch || spinning || activeQuestion) return;
    if (activeMatch.status !== 'active' || activeMatch.currentTurnUid !== userIdentity.uid) return;
    if (activeMatch.pendingCrownPick) return;

    setSpinning(true);
    const { wedgeIndex, wedge } = spinWheel();
    const sliceDeg = 360 / TRIVIA_WHEEL_WEDGES.length;
    const centerOfWedge = wedgeIndex * sliceDeg + sliceDeg / 2;
    const targetMod = (360 - centerOfWedge) % 360;
    const nextAngle = wheelAngle + 1440 + ((targetMod - (wheelAngle % 360) + 360) % 360);
    setWheelAngle(nextAngle);

    window.setTimeout(() => {
      setSpinning(false);
      if (wedge === 'crown') {
        const updated: TriviaMatchState = {
          ...activeMatch,
          pendingCrownPick: true,
          lastEventText: isEn
            ? 'Crown wedge! Choose which character you want to play for.'
            : '¡Casilla Corona! Elige por qué personaje quieres jugar.',
        };
        setActiveMatch(updated);
        void persistTriviaMatch(updated);
      } else {
        const q = pickQuestionForSubject(wedge, activeMatch.levelId, activeMatch.usedQuestionIds);
        setActiveQuestion({ item: q, isCrownChallenge: false, challengeSubject: wedge });
        setSelectedOption(null);
        setAnswerFeedback(null);
        setTimeLeft(QUESTION_TIME_SEC);
      }
    }, 1550);
  };

  const handlePickCrownCharacter = (subjectId: SubjectId) => {
    if (!activeMatch) return;
    const q = pickQuestionForSubject(subjectId, activeMatch.levelId, activeMatch.usedQuestionIds);
    setActiveQuestion({ item: q, isCrownChallenge: true, challengeSubject: subjectId });
    setSelectedOption(null);
    setAnswerFeedback(null);
    setTimeLeft(QUESTION_TIME_SEC);
  };

  const handleResolveOption = (optionIdx: number) => {
    if (!activeMatch || !activeQuestion || selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === activeQuestion.item.correctIndex;
    onPlaySfx?.(isCorrect ? 'correct' : 'wrong');

    if (!isCorrect && onRecordFailedQuestion) {
      onRecordFailedQuestion({
        id: `trivia:${activeQuestion.item.id}`,
        source: 'trivia',
        topic: activeQuestion.item.topic,
        prompt: activeQuestion.item.prompt,
        options: activeQuestion.item.options,
        correctIndex: activeQuestion.item.correctIndex,
        explanation: activeQuestion.item.explanation,
        formula: activeQuestion.item.formula,
      });
    }

    const outcome = applyTriviaAnswer(activeMatch, {
      playerUid: userIdentity.uid,
      isCorrect,
      isCrownChallenge: activeQuestion.isCrownChallenge,
      challengeSubject: activeQuestion.challengeSubject,
      questionId: activeQuestion.item.id,
      lang,
    });

    setAnswerFeedback({
      correct: isCorrect,
      unlockedChar: outcome.unlockedCharacter,
      explanation: activeQuestion.item.explanation,
    });

    if (outcome.unlockedCharacter) {
      onUnlockCharacters([outcome.unlockedCharacter], 25, 15);
    }

    setActiveMatch(outcome.nextMatch);
    void persistTriviaMatch(outcome.nextMatch);
  };

  const handleContinueAfterQuestion = () => {
    setActiveQuestion(null);
    setSelectedOption(null);
    setAnswerFeedback(null);
  };

  const handleCopyInviteLink = async (roomCode: string) => {
    const shareUrl = `${window.location.origin}/?trivia=${encodeURIComponent(roomCode)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  // =========================================================================
  // LOBBY VIEW
  // =========================================================================
  if (!activeMatch) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {isEn ? 'Back to Arcade' : 'Volver al Arcade'}
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
              <Crown className="w-7 h-7 text-amber-500" />
              Kinetia Trivia
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {isEn
                ? 'Spin the 8-subject wheel, chain 3 correct answers, and collect all 8 STEM characters.'
                : 'Gira la ruleta de 8 asignaturas, encadena 3 aciertos y colecciona a los 8 personajes STEM.'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            {isEn ? 'Unlocked collection:' : 'Colección desbloqueada:'}{' '}
            <span className="font-mono text-sky-600 dark:text-sky-400">
              {collectedCharacters.length}/8 {isEn ? 'characters' : 'personajes'}
            </span>
          </div>
        </div>

        {/* 8 Collectible SVG Characters Showcase */}
        <section
          data-testid="trivia-characters-showcase"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isEn ? 'The 8 Collectible Kinetia Characters' : 'Los 8 Personajes Coleccionables de Kinetia'}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {TRIVIA_CHARACTERS.map((char) => {
              const owned = collectedCharacters.includes(char.id);
              return (
                <div
                  key={char.id}
                  data-testid={`trivia-char-${char.id}`}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 flex flex-col items-center text-center gap-1.5"
                >
                  <TriviaCharacterAvatar subjectId={char.id} size={56} locked={false} />
                  <div className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                    {char.name}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-tight">
                    {getTriviaSubjectLabel(char.id, lang)}
                  </div>
                  {owned && (
                    <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400">
                      {isEn ? 'Unlocked' : 'Desbloqueado'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Match Setup + 3 Matchmaking Modes */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isEn ? 'Length:' : 'Duración:'}
              </span>
              <button
                type="button"
                onClick={() => setMode('quick')}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold border transition-colors cursor-pointer ${
                  mode === 'quick'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {isEn ? 'Quick (4 characters)' : 'Rápida (4 personajes)'}
              </button>
              <button
                type="button"
                onClick={() => setMode('classic')}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold border transition-colors cursor-pointer ${
                  mode === 'classic'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {isEn ? 'Classic (8 characters)' : 'Clásica (8 personajes)'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="trivia-stage" className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isEn ? 'Stage:' : 'Etapa:'}
              </label>
              <select
                id="trivia-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value as AcademicLevelId)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-100"
              >
                <option value="primaria">{isEn ? 'Primary' : 'Primaria'}</option>
                <option value="secundaria">{isEn ? 'Middle School' : 'Secundaria / ESO'}</option>
                <option value="bachillerato">{isEn ? 'High School' : 'Bachillerato'}</option>
                <option value="universidad">{isEn ? 'University' : 'Universidad'}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              disabled={lobbyBusy}
              data-testid="trivia-play-random"
              onClick={handleStartRandom}
              className="rounded-2xl border-2 border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 hover:border-sky-500 p-5 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white grid place-items-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {isEn ? 'Random Online Opponent' : 'Rival Aleatorio Online'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Turn-based matchmaking via Cloud Firestore against another real student.'
                  : 'Emparejamiento en Cloud Firestore contra otro estudiante real por turnos.'}
              </p>
            </button>

            <button
              type="button"
              disabled={lobbyBusy}
              data-testid="trivia-create-friend"
              onClick={handleCreateFriendRoom}
              className="rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/30 hover:border-indigo-500 p-5 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white grid place-items-center">
                <UserPlus className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {isEn ? 'Challenge a Friend' : 'Retar a un Amigo'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Generate a short code (e.g. KIN-4829) and direct invite link for turn-based play.'
                  : 'Genera un código corto (ej. KIN-4829) y enlace directo para jugar por turnos.'}
              </p>
            </button>

            <button
              type="button"
              disabled={lobbyBusy}
              data-testid="trivia-play-bot"
              onClick={handleStartBot}
              className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 hover:border-emerald-500 p-5 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white grid place-items-center">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {isEn ? 'Practice vs AI Bot' : 'Practicar vs Bot IA'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Instant match with zero wait (ideal for guest mode or solo training).'
                  : 'Partida instantánea sin espera (ideal para modo invitado o entrenar solo).'}
              </p>
            </button>
          </div>

          {/* Join by room code */}
          <form onSubmit={handleJoinRoom} className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
              placeholder={isEn ? 'Have a room code? E.g.: KIN-4829' : '¿Tienes un código de sala? Ej: KIN-4829'}
              className="flex-1 min-w-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono uppercase text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={lobbyBusy || !joinCodeInput.trim()}
              className="rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2.5 text-xs font-extrabold cursor-pointer disabled:opacity-50"
            >
              {isEn ? 'Join by code' : 'Unirse por código'}
            </button>
          </form>

          {lobbyError && (
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{lobbyError}</p>
          )}
        </section>

        {/* Active Matches Panel */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-black text-slate-900 dark:text-white">
            {isEn ? 'My Active Matches' : 'Mis Partidas Activas'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: isEn ? 'Your turn' : 'Tu turno', items: categorized.yourTurn, tone: 'text-emerald-600 dark:text-emerald-400' },
              { title: isEn ? 'Waiting for opponent' : 'Esperando rival', items: categorized.waitingOpponent, tone: 'text-amber-600 dark:text-amber-400' },
              { title: isEn ? 'Finished' : 'Terminadas', items: categorized.finished, tone: 'text-slate-500 dark:text-slate-400' },
            ].map((col) => (
              <div key={col.title} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 p-4 space-y-2.5">
                <div className={`text-xs font-extrabold uppercase tracking-wider ${col.tone}`}>
                  {col.title} ({col.items.length})
                </div>
                {col.items.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'No matches in this section.' : 'Sin partidas en esta sección.'}
                  </p>
                ) : (
                  col.items.slice(0, 5).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMatch(m)}
                      className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sky-400 p-3 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {m.players[0].name} vs {m.players[1]?.name ?? (isEn ? 'Waiting...' : 'Esperando...')}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {m.roomCode} · {m.players[0].characters.length}-{m.players[1]?.characters.length ?? 0} / {m.targetCharacters}
                        </div>
                      </div>
                      <Play className="w-4 h-4 text-sky-600 shrink-0" />
                    </button>
                  ))
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE MATCH VIEW
  // =========================================================================
  const me =
    activeMatch.players[0].uid === userIdentity.uid
      ? activeMatch.players[0]
      : activeMatch.players[1] ?? activeMatch.players[0];
  const opp =
    activeMatch.players[0].uid === userIdentity.uid
      ? activeMatch.players[1]
      : activeMatch.players[0];
  const isMyTurn = activeMatch.status === 'active' && activeMatch.currentTurnUid === userIdentity.uid;
  const missingMine = getMissingCharacters(me);
  const sliceDeg = 360 / TRIVIA_WHEEL_WEDGES.length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Match Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setActiveMatch(null);
            setActiveQuestion(null);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isEn ? 'Trivia Lobby' : 'Lobby de Trivia'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-mono text-xs font-extrabold text-slate-700 dark:text-slate-200">
            {isEn ? 'Room:' : 'Sala:'} {activeMatch.roomCode}
          </span>
          {activeMatch.kind !== 'bot' && (
            <button
              type="button"
              onClick={() => handleCopyInviteLink(activeMatch.roomCode)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              {copiedCode ? (isEn ? 'Link copied' : 'Enlace copiado') : (isEn ? 'Invite friend' : 'Invitar amigo')}
            </button>
          )}
        </div>
      </div>

      {/* Players Scoreboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: isEn ? 'You' : 'Tú', player: me, highlight: activeMatch.currentTurnUid === me.uid },
          { label: isEn ? 'Opponent' : 'Rival', player: opp, highlight: Boolean(opp && activeMatch.currentTurnUid === opp.uid) },
        ].map(({ label, player, highlight }) => (
          <div
            key={label}
            className={`rounded-2xl border-2 p-4 space-y-3 transition-colors ${
              highlight
                ? 'border-sky-500 bg-sky-50/40 dark:bg-sky-950/25'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {label}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {player ? player.name : (isEn ? 'Waiting for opponent...' : 'Esperando rival...')}
                </h3>
              </div>
              <div className="font-mono text-sm font-black text-sky-600 dark:text-sky-400">
                {player ? `${player.characters.length} / ${activeMatch.targetCharacters}` : `0 / ${activeMatch.targetCharacters}`}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {TRIVIA_CHARACTERS.map((ch) => (
                <TriviaCharacterAvatar
                  key={ch.id}
                  subjectId={ch.id}
                  size={34}
                  locked={!player?.characters.includes(ch.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Status Event Ribbon */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between gap-3">
        <span>{activeMatch.lastEventText}</span>
        {activeMatch.status === 'active' && (
          <div className="flex items-center gap-1.5 shrink-0">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-mono font-extrabold">
              {isEn ? 'Streak:' : 'Racha:'} {activeMatch.currentStreak}/3
            </span>
            <div className="flex items-center gap-1 ml-1">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`w-3.5 h-2 rounded-full ${
                    idx < activeMatch.currentStreak
                      ? 'bg-amber-400'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* WAITING FOR FRIEND */}
      {activeMatch.status === 'waiting' && (
        <div className="rounded-2xl border border-dashed border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20 p-8 text-center space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {isEn ? 'Waiting for your opponent...' : 'Esperando a tu oponente...'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isEn ? (
              <>
                Share code <strong className="font-mono text-indigo-600 dark:text-indigo-400">{activeMatch.roomCode}</strong> or the direct link. The match will start live automatically.
              </>
            ) : (
              <>
                Comparte el código <strong className="font-mono text-indigo-600 dark:text-indigo-400">{activeMatch.roomCode}</strong> o el enlace directo. La partida empezará en vivo automáticamente.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => handleCopyInviteLink(activeMatch.roomCode)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedCode
              ? (isEn ? 'Link copied!' : '¡Enlace copiado!')
              : (isEn ? 'Copy invite link' : 'Copiar enlace de invitación')}
          </button>
        </div>
      )}

      {/* VICTORY / FINISHED SUMMARY */}
      {activeMatch.status === 'finished' && (
        <div className="rounded-2xl border-2 border-emerald-400 dark:border-emerald-600 bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-emerald-950/40 dark:to-sky-950/30 p-8 text-center space-y-4">
          <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {activeMatch.winnerUid === userIdentity.uid
              ? (isEn ? 'Victory in Kinetia Trivia!' : '¡Victoria en Kinetia Trivia!')
              : (isEn ? `${opp?.name ?? 'Your opponent'} won` : `Ganó ${opp?.name ?? 'tu rival'}`)}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isEn
              ? `You unlocked ${me.characters.length} character(s) and answered ${me.correctTotal} correctly. Your XP and coin rewards have been saved!`
              : `Conseguiste ${me.characters.length} personaje(s) y ${me.correctTotal} aciertos. ¡Tus recompensas de XP y monedas se han guardado!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2 py-2">
            {me.characters.map((ch) => (
              <TriviaCharacterAvatar key={ch} subjectId={ch} size={54} celebrate />
            ))}
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleStartBot}
              className="rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
            >
              {isEn ? 'Play rematch vs Bot' : 'Jugar revancha vs Bot'}
            </button>
            <button
              type="button"
              onClick={() => setActiveMatch(null)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {isEn ? 'Back to Lobby' : 'Volver al Lobby'}
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE QUESTION VIEW */}
      {activeMatch.status === 'active' && activeQuestion && (
        <div
          data-testid="trivia-question-card"
          className="rounded-2xl border-2 border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TriviaCharacterAvatar subjectId={activeQuestion.challengeSubject} size={48} />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {activeQuestion.isCrownChallenge
                    ? (isEn
                        ? `Character Challenge: ${TRIVIA_CHARACTER_MAP[activeQuestion.challengeSubject].name}!`
                        : `¡Reto de Personaje: ${TRIVIA_CHARACTER_MAP[activeQuestion.challengeSubject].name}!`)
                    : getTriviaSubjectLabel(activeQuestion.challengeSubject, lang)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeQuestion.item.topic}
                </div>
              </div>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-sm font-black ${
                timeLeft <= 5
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
            <MathText text={activeQuestion.item.prompt} />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeQuestion.item.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isRight = idx === activeQuestion.item.correctIndex;
              let btnClass =
                'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 text-slate-800 dark:text-slate-100 hover:border-sky-500';
              if (selectedOption !== null) {
                if (isRight) {
                  btnClass =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-extrabold';
                } else if (isChosen && !isRight) {
                  btnClass =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOption !== null}
                  data-testid={`trivia-option-${idx}`}
                  onClick={() => handleResolveOption(idx)}
                  className={`text-left rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${btnClass}`}
                >
                  <span className="font-mono font-black mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>

          {answerFeedback && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                answerFeedback.correct
                  ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-rose-300 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-950/30'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  {answerFeedback.unlockedChar && <Sparkles className="w-4 h-4 text-amber-500" />}
                  {answerFeedback.unlockedChar
                    ? (isEn
                        ? `You unlocked ${TRIVIA_CHARACTER_MAP[answerFeedback.unlockedChar].name}!`
                        : `¡Desbloqueaste a ${TRIVIA_CHARACTER_MAP[answerFeedback.unlockedChar].name}!`)
                    : answerFeedback.correct
                    ? (isEn ? 'Correct! You keep your turn.' : '¡Correcto! Mantienes tu turno.')
                    : (isEn ? 'Incorrect. Saved to "My Mistakes" and turn passes.' : 'Incorrecto. Se guarda en "Mis Fallos" y pasa el turno.')}
                </span>
                <button
                  type="button"
                  data-testid="trivia-continue-btn"
                  onClick={handleContinueAfterQuestion}
                  className="rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  {isEn ? 'Continue' : 'Continuar'}
                </button>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <MathText text={answerFeedback.explanation} />
              </p>
            </div>
          )}
        </div>
      )}

      {/* CROWN CHARACTER PICKER */}
      {activeMatch.status === 'active' && !activeQuestion && isMyTurn && activeMatch.pendingCrownPick && (
        <div
          data-testid="trivia-crown-picker"
          className="rounded-2xl border-2 border-amber-400 bg-amber-50/70 dark:bg-amber-950/30 p-6 space-y-4 text-center"
        >
          <Crown className="w-10 h-10 text-amber-500 mx-auto" />
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {isEn ? 'Choose your target character!' : '¡Elige tu personaje objetivo!'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isEn
              ? 'Answer their question correctly to add them to your collection.'
              : 'Responde correctamente a su pregunta y añádelo a tu colección.'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {missingMine.map((subjId) => {
              const char = TRIVIA_CHARACTER_MAP[subjId];
              return (
                <button
                  key={subjId}
                  type="button"
                  onClick={() => handlePickCrownCharacter(subjId)}
                  className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-amber-500 p-3 flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <TriviaCharacterAvatar subjectId={subjId} size={52} />
                  <span className="text-xs font-black text-slate-900 dark:text-white">{char.name}</span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    {getTriviaSubjectLabel(subjId, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ROULETTE WHEEL */}
      {activeMatch.status === 'active' && !activeQuestion && !activeMatch.pendingCrownPick && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col items-center gap-5">
          <div className="relative flex items-center justify-center">
            {/* Pointer arrow */}
            <div
              className="absolute -top-3 z-10 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-slate-900 dark:border-t-white"
              aria-hidden="true"
            />
            <div
              className="w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] rounded-full shadow-lg"
              style={{
                transform: `rotate(${wheelAngle}deg)`,
                transition: spinning ? 'transform 1.5s cubic-bezier(0.17, 0.67, 0.21, 0.99)' : 'none',
              }}
            >
              <svg viewBox="0 0 300 300" className="w-full h-full">
                {TRIVIA_WHEEL_WEDGES.map((wedge, idx) => {
                  const startDeg = idx * sliceDeg;
                  const endDeg = startDeg + sliceDeg;
                  const midRad = (((startDeg + endDeg) / 2 - 90) * Math.PI) / 180;
                  const tx = 150 + 96 * Math.cos(midRad);
                  const ty = 150 + 96 * Math.sin(midRad);
                  const rot = startDeg + sliceDeg / 2;
                  return (
                    <g key={wedge}>
                      <path
                        d={describeWedgePath(150, 150, 146, startDeg, endDeg)}
                        fill={WEDGE_COLORS[wedge]}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={tx}
                        y={ty}
                        fill={wedge === 'crown' || wedge === 'electronics' ? '#0F172A' : '#FFFFFF'}
                        fontSize="11"
                        fontWeight="900"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${rot} ${tx} ${ty})`}
                      >
                        {wedge === 'crown' ? (isEn ? 'CROWN' : 'CORONA') : WEDGE_SHORT_LABELS[wedge]}
                      </text>
                    </g>
                  );
                })}
                <circle cx="150" cy="150" r="30" fill="#0F172A" stroke="#FFFFFF" strokeWidth="4" />
                <text x="150" y="152" fill="#FFFFFF" fontSize="11" fontWeight="900" textAnchor="middle" dominantBaseline="middle">
                  KINETIA
                </text>
              </svg>
            </div>
          </div>

          {isMyTurn ? (
            <button
              type="button"
              data-testid="trivia-spin-btn"
              disabled={spinning}
              onClick={handleSpin}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white px-8 py-3.5 text-base font-black shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              <RotateCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
              {spinning
                ? (isEn ? 'Spinning wheel...' : 'Girando ruleta...')
                : (isEn ? 'Spin the Wheel!' : '¡Girar Ruleta!')}
            </button>
          ) : (
            <div className="text-sm font-bold text-slate-600 dark:text-slate-300">
              {activeMatch.kind === 'bot'
                ? (isEn ? 'Kinetia AI Bot is playing its turn...' : 'Kinetia Bot IA está jugando su turno...')
                : (isEn
                    ? `Waiting for ${opp?.name ?? 'your opponent'}'s turn...`
                    : `Esperando el turno de ${opp?.name ?? 'tu rival'}...`)}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
