import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateScientificExpression } from './calculator';
import {
  continueAsGuest,
  getCurrentSession,
  mapFirebaseUserToAccount,
  saveSession,
  updateAccountProfile,
} from './authService';
import {
  acceptFriendRequest,
  addFriendByQuery,
  buildCurrentUserPlayer,
  createDefaultSocialState,
  declineFriendRequest,
  getFriendsLeaderboard,
  getGlobalLeaderboard,
  getLeagueForXp,
} from './socialService';
import {
  claimMissionReward,
  createDailyMissions,
  incrementMissionProgress,
} from './missionsService';
import { VECTOR_LEVELS, evaluateVectorChallenge } from '../engine/vectors';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

test('Scientific Calculator: arithmetic, trig DEG/RAD, sqrt, and division-by-zero protection', () => {
  const r1 = evaluateScientificExpression('2 + 3 * 4');
  assert.equal(r1.ok, true);
  if (r1.ok) assert.equal(r1.value, 14);

  const r2 = evaluateScientificExpression('sin(30)', 'deg');
  assert.equal(r2.ok, true);
  if (r2.ok) assert.ok(Math.abs(r2.value - 0.5) < 1e-6);

  const r3 = evaluateScientificExpression('sqrt(3^2 + 4^2)');
  assert.equal(r3.ok, true);
  if (r3.ok) assert.equal(r3.value, 5);

  const divZero = evaluateScientificExpression('10 / (5 - 5)');
  assert.equal(divZero.ok, false);
});

test('AuthService: guest session, real Firebase user mapping, legacy mock purge, and profile updates', () => {
  const store = createMemoryStorage();
  const guest = getCurrentSession(store);
  assert.equal(guest.isGuest, true);
  assert.equal(guest.provider, 'guest');

  // Legacy mock session stored in localStorage must be purged immediately back to Guest
  store.setItem(
    'kinetia_session_v1',
    JSON.stringify({
      id: 'google_12345',
      username: 'google_student',
      displayName: 'Estudiante Google',
      email: 'student.google@kinetia.edu',
      isGuest: false,
      role: 'user',
      provider: 'google',
    })
  );
  const purged = getCurrentSession(store);
  assert.equal(purged.isGuest, true);
  assert.equal(purged.provider, 'guest');
  assert.notEqual(purged.username, 'google_student');

  // Mapping a real Firebase user preserves UID, provider, friendCode, and profile edits
  const mapped = mapFirebaseUserToAccount(
    {
      uid: 'fbUidLucia99',
      email: 'lucia@kinetia.edu',
      displayName: 'Lucía STEM',
      providerData: [{ providerId: 'google.com', email: 'lucia@kinetia.edu' }] as never,
      metadata: { creationTime: '2026-01-15T10:00:00Z' } as never,
    },
    { academicLevel: 'bachillerato', provider: 'google' }
  );
  assert.equal(mapped.id, 'fbUidLucia99');
  assert.equal(mapped.isGuest, false);
  assert.equal(mapped.provider, 'google');
  assert.equal(mapped.role, 'user');
  assert.ok(mapped.friendCode.startsWith('KIN-'));

  saveSession(mapped, store);
  const updated = updateAccountProfile({ displayName: 'Lucía Física' }, store);
  assert.equal(updated.displayName, 'Lucía Física');

  continueAsGuest(store);
  assert.equal(getCurrentSession(store).isGuest, true);
});

test('SocialService: leagues, global ranking insertion, friend requests, and private friends ranking', () => {
  assert.equal(getLeagueForXp(100).id, 'bronce');
  assert.equal(getLeagueForXp(450).id, 'plata');
  assert.equal(getLeagueForXp(1000).id, 'oro');
  assert.equal(getLeagueForXp(1800).id, 'diamante');

  const store = createMemoryStorage();
  const guest = getCurrentSession(store);
  const player = buildCurrentUserPlayer(guest, 1200, 5, 200);
  const global = getGlobalLeaderboard(player, 'all');
  assert.ok(global.some((p) => p.isCurrentUser));
  assert.ok(global[0].xp >= global[global.length - 1].xp);

  let social = createDefaultSocialState();
  const initialFriends = social.friendIds.length;
  social = acceptFriendRequest(social, 'req_1');
  assert.equal(social.friendIds.length, initialFriends + 1);
  social = declineFriendRequest(social, 'req_2');
  assert.equal(social.incomingRequests.length, 0);

  const addRes = addFriendByQuery(social, 'diego_ohm', guest);
  assert.equal(addRes.ok, true);
  if (addRes.ok) {
    const friendsRank = getFriendsLeaderboard(player, addRes.state);
    assert.ok(friendsRank.some((p) => p.username === 'diego_ohm'));
    assert.ok(friendsRank.some((p) => p.isCurrentUser));
  }
});

test('MissionsService & Vectors Engine: mission claim once and vector puzzle solutions', () => {
  let mState = createDailyMissions('2026-12-14');
  assert.equal(mState.missions.length, 3);
  mState = incrementMissionProgress(mState, 'theory_lesson', 1);
  const theoryId = mState.missions[0].id;
  const firstClaim = claimMissionReward(mState, theoryId);
  assert.equal(firstClaim.rewardXp, 40);
  const secondClaim = claimMissionReward(firstClaim.state, theoryId);
  assert.equal(secondClaim.rewardXp, 0);

  const v1 = evaluateVectorChallenge(VECTOR_LEVELS[0], { x: 3, y: 4 });
  assert.equal(v1.isSolved, true);
  const v3 = evaluateVectorChallenge(VECTOR_LEVELS[2], { x: 6, y: -5 });
  assert.equal(v3.isSolved, true);
});
