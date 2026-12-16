import { getTodayIso } from '../engine/progress';
import { getSafeLocalStorage } from '../utils/safeStorage';

const MISSIONS_KEY = 'kinetia_missions_v1';

export type MissionKind = 'theory_lesson' | 'minigame_xp' | 'arcade_round';

export interface DailyMission {
  id: string;
  kind: MissionKind;
  title: string;
  target: number;
  current: number;
  rewardXp: number;
  rewardCoins: number;
  claimed: boolean;
}

export interface DailyMissionsState {
  dateIso: string;
  missions: DailyMission[];
}

export function getLocalizedMissionTitle(mission: Pick<DailyMission, 'kind' | 'title'>, lang: 'es' | 'en' = 'es'): string {
  if (lang !== 'en') return mission.title;
  switch (mission.kind) {
    case 'theory_lesson':
      return 'Complete 1 interactive theory lesson';
    case 'minigame_xp':
      return 'Earn 50 XP in labs or minigames';
    case 'arcade_round':
      return 'Play 1 round in the Arcade Zone or Quiz';
    default:
      return mission.title;
  }
}

export function createDailyMissions(dateIso: string = getTodayIso()): DailyMissionsState {
  return {
    dateIso,
    missions: [
      {
        id: `${dateIso}_theory`,
        kind: 'theory_lesson',
        title: 'Completa 1 lección de teoría interactiva',
        target: 1,
        current: 0,
        rewardXp: 40,
        rewardCoins: 25,
        claimed: false,
      },
      {
        id: `${dateIso}_xp`,
        kind: 'minigame_xp',
        title: 'Consigue 50 XP en laboratorios o minijuegos',
        target: 50,
        current: 0,
        rewardXp: 60,
        rewardCoins: 35,
        claimed: false,
      },
      {
        id: `${dateIso}_arcade`,
        kind: 'arcade_round',
        title: 'Juega 1 partida en la Zona Arcade o Quiz',
        target: 1,
        current: 0,
        rewardXp: 50,
        rewardCoins: 30,
        claimed: false,
      },
    ],
  };
}

export function loadDailyMissions(dateIso: string = getTodayIso(), storage?: Storage): DailyMissionsState {
  const store = getSafeLocalStorage(storage);
  if (!store) return createDailyMissions(dateIso);
  try {
    const raw = store.getItem(MISSIONS_KEY);
    if (!raw) return createDailyMissions(dateIso);
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      parsed.dateIso !== dateIso ||
      !Array.isArray(parsed.missions) ||
      parsed.missions.length === 0
    ) {
      return createDailyMissions(dateIso);
    }
    const validKinds: MissionKind[] = ['theory_lesson', 'minigame_xp', 'arcade_round'];
    const allValid = parsed.missions.every(
      (m: unknown) =>
        Boolean(m) &&
        typeof m === 'object' &&
        typeof (m as DailyMission).id === 'string' &&
        validKinds.includes((m as DailyMission).kind) &&
        typeof (m as DailyMission).title === 'string' &&
        typeof (m as DailyMission).target === 'number' &&
        Number.isFinite((m as DailyMission).target) &&
        (m as DailyMission).target > 0 &&
        typeof (m as DailyMission).current === 'number' &&
        Number.isFinite((m as DailyMission).current) &&
        typeof (m as DailyMission).rewardXp === 'number' &&
        typeof (m as DailyMission).rewardCoins === 'number' &&
        typeof (m as DailyMission).claimed === 'boolean'
    );
    if (!allValid) return createDailyMissions(dateIso);
    return parsed as DailyMissionsState;
  } catch {
    return createDailyMissions(dateIso);
  }
}

export function saveDailyMissions(state: DailyMissionsState, storage?: Storage): void {
  const store = getSafeLocalStorage(storage);
  if (!store) return;
  try {
    store.setItem(MISSIONS_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export function incrementMissionProgress(
  state: DailyMissionsState,
  kind: MissionKind,
  amount: number
): DailyMissionsState {
  return {
    ...state,
    missions: state.missions.map((m) =>
      m.kind === kind ? { ...m, current: Math.min(m.target, m.current + Math.max(0, amount)) } : m
    ),
  };
}

export function claimMissionReward(
  state: DailyMissionsState,
  missionId: string
): { state: DailyMissionsState; rewardXp: number; rewardCoins: number } {
  const target = state.missions.find((m) => m.id === missionId);
  if (!target || target.claimed || target.current < target.target) {
    return { state, rewardXp: 0, rewardCoins: 0 };
  }
  return {
    state: {
      ...state,
      missions: state.missions.map((m) => (m.id === missionId ? { ...m, claimed: true } : m)),
    },
    rewardXp: target.rewardXp,
    rewardCoins: target.rewardCoins,
  };
}
