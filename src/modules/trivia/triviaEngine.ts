import { ALL_SUBJECT_IDS, type AcademicLevelId, type SubjectId } from '../../types';

export type TriviaWheelWedge = SubjectId | 'crown';
export type TriviaMatchMode = 'quick' | 'classic';
export type TriviaMatchKind = 'bot' | 'friend' | 'random';
export type TriviaMatchStatus = 'waiting' | 'active' | 'finished';

export const TRIVIA_WHEEL_WEDGES: TriviaWheelWedge[] = [
  'matematicas',
  'fisica',
  'quimica',
  'ingenieria',
  'crown',
  'computer_science',
  'electronics',
  'aerospace',
  'data_science',
];

export interface TriviaPlayerState {
  uid: string;
  name: string;
  isBot?: boolean;
  characters: SubjectId[];
  correctTotal: number;
  answeredTotal: number;
}

export interface TriviaMatchState {
  id: string;
  roomCode: string;
  kind: TriviaMatchKind;
  mode: TriviaMatchMode;
  targetCharacters: number;
  levelId: AcademicLevelId;
  status: TriviaMatchStatus;
  isPublic: boolean;
  players: [TriviaPlayerState, TriviaPlayerState | null];
  currentTurnUid: string;
  currentStreak: number; // 0, 1, 2 -> at 3 triggers character challenge
  pendingCrownPick: boolean;
  winnerUid: string | null;
  lastEventText: string;
  usedQuestionIds: string[];
  createdAt: string;
  updatedAt: string;
}

export function getTargetCharactersForMode(mode: TriviaMatchMode): number {
  return mode === 'quick' ? 4 : 8;
}

export function generateRoomCode(rng: () => number = Math.random): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(rng() * alphabet.length)];
  }
  return `KIN-${suffix}`;
}

export function spinWheel(rng: () => number = Math.random): {
  wedgeIndex: number;
  wedge: TriviaWheelWedge;
} {
  const wedgeIndex = Math.floor(rng() * TRIVIA_WHEEL_WEDGES.length);
  return {
    wedgeIndex,
    wedge: TRIVIA_WHEEL_WEDGES[wedgeIndex],
  };
}

export function getMissingCharacters(player: TriviaPlayerState): SubjectId[] {
  return ALL_SUBJECT_IDS.filter((id) => !player.characters.includes(id));
}

export function createInitialTriviaMatch(params: {
  id: string;
  roomCode: string;
  kind: TriviaMatchKind;
  mode: TriviaMatchMode;
  levelId: AcademicLevelId;
  host: { uid: string; name: string };
  opponent?: { uid: string; name: string; isBot?: boolean } | null;
  isPublic?: boolean;
  lang?: 'es' | 'en';
}): TriviaMatchState {
  const isEn = params.lang === 'en';
  const now = new Date().toISOString();
  const hostState: TriviaPlayerState = {
    uid: params.host.uid,
    name: params.host.name,
    characters: [],
    correctTotal: 0,
    answeredTotal: 0,
  };
  const oppState: TriviaPlayerState | null = params.opponent
    ? {
        uid: params.opponent.uid,
        name: params.opponent.name,
        isBot: params.opponent.isBot,
        characters: [],
        correctTotal: 0,
        answeredTotal: 0,
      }
    : null;

  return {
    id: params.id,
    roomCode: params.roomCode,
    kind: params.kind,
    mode: params.mode,
    targetCharacters: getTargetCharactersForMode(params.mode),
    levelId: params.levelId,
    status: oppState ? 'active' : 'waiting',
    isPublic: Boolean(params.isPublic),
    players: [hostState, oppState],
    currentTurnUid: hostState.uid,
    currentStreak: 0,
    pendingCrownPick: false,
    winnerUid: null,
    lastEventText: oppState
      ? (isEn ? `Match started! ${hostState.name}’s turn.` : `¡Comienza la partida! Turno de ${hostState.name}.`)
      : (isEn ? `Room ${params.roomCode} created. Waiting for opponent...` : `Sala ${params.roomCode} creada. Esperando oponente...`),
    usedQuestionIds: [],
    createdAt: now,
    updatedAt: now,
  };
}

export interface TriviaAnswerOutcome {
  nextMatch: TriviaMatchState;
  unlockedCharacter: SubjectId | null;
  triggeredCrownPick: boolean;
  turnPassed: boolean;
  matchWonByUid: string | null;
}

export function applyTriviaAnswer(
  match: TriviaMatchState,
  params: {
    playerUid: string;
    isCorrect: boolean;
    isCrownChallenge: boolean;
    challengeSubject: SubjectId;
    questionId?: string;
    lang?: 'es' | 'en';
  }
): TriviaAnswerOutcome {
  const isEn = params.lang === 'en';
  if (match.status !== 'active') {
    return {
      nextMatch: match,
      unlockedCharacter: null,
      triggeredCrownPick: false,
      turnPassed: false,
      matchWonByUid: match.winnerUid,
    };
  }

  const playerIdx = match.players[0].uid === params.playerUid ? 0 : match.players[1]?.uid === params.playerUid ? 1 : -1;
  if (playerIdx === -1) {
    return {
      nextMatch: match,
      unlockedCharacter: null,
      triggeredCrownPick: false,
      turnPassed: false,
      matchWonByUid: null,
    };
  }

  const otherIdx = playerIdx === 0 ? 1 : 0;
  const activePlayer = match.players[playerIdx]!;
  const opponent = match.players[otherIdx];

  const updatedPlayer: TriviaPlayerState = {
    ...activePlayer,
    answeredTotal: activePlayer.answeredTotal + 1,
    correctTotal: activePlayer.correctTotal + (params.isCorrect ? 1 : 0),
    characters: [...activePlayer.characters],
  };

  let unlockedCharacter: SubjectId | null = null;
  let triggeredCrownPick = false;
  let turnPassed = false;
  let nextStreak = match.currentStreak;
  let nextPendingCrown = false;
  let nextTurnUid = match.currentTurnUid;
  let nextStatus: TriviaMatchStatus = match.status;
  let winnerUid: string | null = match.winnerUid;
  let lastEventText = '';

  if (params.isCorrect) {
    if (params.isCrownChallenge) {
      if (!updatedPlayer.characters.includes(params.challengeSubject)) {
        updatedPlayer.characters.push(params.challengeSubject);
        unlockedCharacter = params.challengeSubject;
      }
      nextStreak = 0;
      nextPendingCrown = false;
      if (updatedPlayer.characters.length >= match.targetCharacters) {
        nextStatus = 'finished';
        winnerUid = updatedPlayer.uid;
        lastEventText = isEn
          ? `${updatedPlayer.name} won the match with ${updatedPlayer.characters.length} characters!`
          : `¡${updatedPlayer.name} ha ganado la partida con ${updatedPlayer.characters.length} personajes!`;
      } else {
        lastEventText = isEn
          ? `${updatedPlayer.name} unlocked a new character and keeps their turn!`
          : `¡${updatedPlayer.name} consiguió un nuevo personaje y conserva el turno!`;
      }
    } else {
      nextStreak = match.currentStreak + 1;
      if (nextStreak >= 3) {
        nextPendingCrown = true;
        triggeredCrownPick = true;
        lastEventText = isEn
          ? `3/3 streak! ${updatedPlayer.name} can choose a character to unlock.`
          : `¡Racha de 3/3! ${updatedPlayer.name} puede elegir un personaje para desbloquear.`;
      } else {
        lastEventText = isEn
          ? `Correct! ${updatedPlayer.name} is on a ${nextStreak}/3 streak.`
          : `¡Respuesta correcta! ${updatedPlayer.name} lleva ${nextStreak}/3 en racha.`;
      }
    }
  } else {
    nextStreak = 0;
    nextPendingCrown = false;
    turnPassed = true;
    if (opponent) {
      nextTurnUid = opponent.uid;
      lastEventText = isEn
        ? `${updatedPlayer.name} missed. Now it is ${opponent.name}’s turn.`
        : `${updatedPlayer.name} falló. Ahora es el turno de ${opponent.name}.`;
    } else {
      lastEventText = isEn
        ? `${updatedPlayer.name} missed and the streak reset to 0.`
        : `${updatedPlayer.name} falló y la racha volvió a 0.`;
    }
  }

  const nextPlayers: [TriviaPlayerState, TriviaPlayerState | null] = [
    playerIdx === 0 ? updatedPlayer : match.players[0],
    playerIdx === 1 ? updatedPlayer : match.players[1],
  ];

  const usedQuestionIds = params.questionId
    ? Array.from(new Set([...match.usedQuestionIds, params.questionId])).slice(-120)
    : match.usedQuestionIds;

  return {
    nextMatch: {
      ...match,
      players: nextPlayers,
      status: nextStatus,
      currentTurnUid: nextTurnUid,
      currentStreak: nextStreak,
      pendingCrownPick: nextPendingCrown,
      winnerUid,
      lastEventText,
      usedQuestionIds,
      updatedAt: new Date().toISOString(),
    },
    unlockedCharacter,
    triggeredCrownPick,
    turnPassed,
    matchWonByUid: winnerUid,
  };
}

/**
 * Simulates an entire Bot turn (until the Bot misses or wins the match).
 * Keeps games against the Bot lively and completely deterministic when given a seeded rng.
 */
export function simulateBotTurn(
  match: TriviaMatchState,
  rng: () => number = Math.random,
  lang: 'es' | 'en' = 'es'
): { nextMatch: TriviaMatchState; summary: string } {
  const isEn = lang === 'en';
  const bot = match.players[1];
  if (!bot || !bot.isBot || match.status !== 'active' || match.currentTurnUid !== bot.uid) {
    return { nextMatch: match, summary: '' };
  }

  let current = match;
  let botCorrectInTurn = 0;
  const botCharactersEarned: SubjectId[] = [];
  let safety = 0;

  while (current.status === 'active' && current.currentTurnUid === bot.uid && safety < 12) {
    safety += 1;
    const isCrown = current.pendingCrownPick;
    const activeBot = current.players[1]!;
    const missing = getMissingCharacters(activeBot);
    let subject: SubjectId;
    let crownAttempt = isCrown;

    if (isCrown && missing.length > 0) {
      subject = missing[Math.floor(rng() * missing.length)];
    } else {
      const spin = spinWheel(rng);
      if (spin.wedge === 'crown' && missing.length > 0) {
        crownAttempt = true;
        subject = missing[Math.floor(rng() * missing.length)];
      } else {
        subject = spin.wedge === 'crown' ? ALL_SUBJECT_IDS[0] : spin.wedge;
      }
    }

    // Bot accuracy ~62% on standard questions, ~55% on character challenges
    const isCorrect = rng() < (crownAttempt ? 0.55 : 0.62);
    const outcome = applyTriviaAnswer(current, {
      playerUid: bot.uid,
      isCorrect,
      isCrownChallenge: crownAttempt,
      challengeSubject: subject,
      lang,
    });
    current = outcome.nextMatch;
    if (isCorrect) botCorrectInTurn += 1;
    if (outcome.unlockedCharacter) botCharactersEarned.push(outcome.unlockedCharacter);
  }

  const summary =
    current.status === 'finished'
      ? (isEn
          ? `${bot.name} answered ${botCorrectInTurn} question(s) correctly and won the match.`
          : `${bot.name} acertó ${botCorrectInTurn} pregunta(s) y ganó la partida.`)
      : botCharactersEarned.length > 0
      ? (isEn
          ? `${bot.name} got ${botCorrectInTurn} right and earned ${botCharactersEarned.length} character(s). Your turn!`
          : `${bot.name} acertó ${botCorrectInTurn} y ganó ${botCharactersEarned.length} personaje(s). ¡Es tu turno!`)
      : (isEn
          ? `${bot.name} got ${botCorrectInTurn} right before missing. Your turn!`
          : `${bot.name} acertó ${botCorrectInTurn} antes de fallar. ¡Es tu turno!`);

  return {
    nextMatch: {
      ...current,
      lastEventText: summary,
    },
    summary,
  };
}

export function computeTriviaRewards(won: boolean, correctCount: number, charsEarned: number): {
  xp: number;
  coins: number;
} {
  const xp = (won ? 80 : 30) + correctCount * 10 + charsEarned * 25;
  const coins = (won ? 40 : 15) + correctCount * 5 + charsEarned * 15;
  return { xp, coins };
}
