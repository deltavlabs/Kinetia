import test from 'node:test';
import assert from 'node:assert/strict';
import { BALLISTICS_LEVELS, PLANETS, evaluateProjectileAt, simulateTrajectory } from './ballistics';
import { CIRCUITS_LEVELS, evaluateCircuit, getResistorColorBands } from './circuits';
import { WAVES_LEVELS, evaluateWaveAt, evaluateWaveMatch } from './waves';
import { BALANCE_LEVELS, evaluateBeam } from './balance';
import { QUIZ_BANK, buildShareableSummary, calculateQuestionPoints, selectDailyQuestions } from './quiz';
import { createDefaultProgress, recordLevelCompletion, recordQuizResult, getRankInfo } from './progress';

test('Ballistics: kinematic math is accurate and guarded against zero gravity / NaN', () => {
  const s0 = evaluateProjectileAt(45, 20, 9.81, 2, 0);
  assert.equal(s0.x, 0);
  assert.equal(s0.y, 2);
  assert.ok(Math.abs(s0.vx - s0.vy) < 1e-6);

  const safeZeroG = evaluateProjectileAt(45, 20, 0, 2, 1);
  assert.ok(Number.isFinite(safeZeroG.y));
  const safeNaN = evaluateProjectileAt(Number.NaN, Number.NaN, Number.NaN, 2, Number.NaN);
  assert.ok(Number.isFinite(safeNaN.x) && Number.isFinite(safeNaN.y));
});

test('Ballistics: all 3 levels have valid solvable trajectories', () => {
  // Level 1 (Earth, target at x=60, y=2.8) -> v=25, angle=45
  const r1 = simulateTrajectory(BALLISTICS_LEVELS[0], 45, 24.5, PLANETS.earth.gravity);
  assert.equal(r1.hitTarget, true, 'Level 1 should be solvable at 45° and 24.5 m/s');

  // Level 2 (Mars, wall at x=42..47 h=26, target x=74, y=9)
  let l2Solved = false;
  for (let angle = 55; angle <= 75 && !l2Solved; angle += 1) {
    for (let v = 16; v <= 30 && !l2Solved; v += 0.5) {
      if (simulateTrajectory(BALLISTICS_LEVELS[1], angle, v, PLANETS.mars.gravity).hitTarget) {
        l2Solved = true;
      }
    }
  }
  assert.equal(l2Solved, true, 'Level 2 must have a solvable trajectory over the Mars wall');

  // Level 3 (Window gap between y=18 and y=31 at x=46..51, target x=82, y=16)
  let l3Solved = false;
  for (const planet of Object.values(PLANETS)) {
    for (let angle = 25; angle <= 65 && !l3Solved; angle += 2) {
      for (let v = 10; v <= 34 && !l3Solved; v += 1) {
        if (simulateTrajectory(BALLISTICS_LEVELS[2], angle, v, planet.gravity).hitTarget) {
          l3Solved = true;
        }
      }
    }
  }
  assert.equal(l3Solved, true, 'Level 3 must have a solvable trajectory through the window');
});

test('Circuits: Ohm law states (off, dim, lit, exploded) and zero-resistance protection', () => {
  const l1 = CIRCUITS_LEVELS[0]; // 9V, Vf=2V, safe 15-25 mA, burn >30 mA
  const off = evaluateCircuit(l1, { switchClosed: false, voltage: 9, r1: 330 });
  assert.equal(off.ledState, 'off');
  assert.equal(off.currentMa, 0);

  const dim = evaluateCircuit(l1, { switchClosed: true, voltage: 9, r1: 900 });
  assert.equal(dim.ledState, 'dim');
  assert.equal(dim.isSolved, false);

  const lit = evaluateCircuit(l1, { switchClosed: true, voltage: 9, r1: 350 });
  assert.equal(lit.ledState, 'lit');
  assert.equal(lit.isSolved, true);
  assert.equal(lit.currentMa, 20);

  const boom = evaluateCircuit(l1, { switchClosed: true, voltage: 9, r1: 0 });
  assert.equal(boom.ledState, 'exploded');
  assert.ok(Number.isFinite(boom.currentMa));

  // Level 3 series slots: 12V, Vf=2.2V -> 220 + 270 = 490 -> 9.8 / 490 = 20 mA
  const l3 = evaluateCircuit(CIRCUITS_LEVELS[2], { switchClosed: true, voltage: 12, r1: 220, r2: 270 });
  assert.equal(l3.isSolved, true);
  assert.equal(l3.currentMa, 20);

  const bands = getResistorColorBands(470);
  assert.equal(bands.length, 3);
});

test('Waves: exact match and 180-degree destructive interference cancellation', () => {
  const val = evaluateWaveAt({ amplitude: 2, frequency: 1, phaseDeg: 90 }, 0);
  assert.ok(Math.abs(val - 2) < 1e-6);

  const match1 = evaluateWaveMatch(WAVES_LEVELS[0], WAVES_LEVELS[0].target);
  assert.equal(match1.isSolved, true);
  assert.equal(match1.accuracyPct, 100);

  const mismatch1 = evaluateWaveMatch(WAVES_LEVELS[0], WAVES_LEVELS[0].initial);
  assert.equal(mismatch1.isSolved, false);

  // Level 3 destructive interference: same A, f, phase +180
  const cancel3 = evaluateWaveMatch(WAVES_LEVELS[2], {
    amplitude: WAVES_LEVELS[2].target.amplitude,
    frequency: WAVES_LEVELS[2].target.frequency,
    phaseDeg: 180,
  });
  assert.equal(cancel3.isSolved, true);
  assert.equal(cancel3.rmsError, 0);
});

test('Balance: static equilibrium moments and all 3 levels solvable', () => {
  // Level 1: fixed 4kg at -3 (12 kg·m) -> user places 3kg at +4
  const b1 = evaluateBeam(
    [...BALANCE_LEVELS[0].fixedWeights, { id: 'u1', mass: 3, position: 4 }],
    BALANCE_LEVELS[0].minPlacedToWin
  );
  assert.equal(b1.isBalanced, true);
  assert.equal(b1.netTorqueKgM, 0);
  assert.equal(b1.targetAngleDeg, 0);

  // Level 3: left = 5*5 + 3*2 = 31; right fixed = 4*3 = 12; need +19 with >=2 weights -> 3kg@+5 (15) + 2kg@+2 (4) = 19
  const b3 = evaluateBeam(
    [
      ...BALANCE_LEVELS[2].fixedWeights,
      { id: 'u3a', mass: 3, position: 5 },
      { id: 'u3b', mass: 2, position: 2 },
    ],
    BALANCE_LEVELS[2].minPlacedToWin
  );
  assert.equal(b3.isBalanced, true);
  assert.equal(b3.leftTorqueKgM, 31);
  assert.equal(b3.rightTorqueKgM, 31);
});

test('Quiz & Progress: deterministic daily selection, scoring, XP, streaks and badges', () => {
  const qA = selectDailyQuestions('2026-12-14');
  const qB = selectDailyQuestions('2026-12-14');
  assert.equal(qA.length, 6);
  assert.deepEqual(
    qA.map((q) => q.id),
    qB.map((q) => q.id)
  );
  assert.ok(QUIZ_BANK.length >= 10);

  assert.equal(calculateQuestionPoints(false, 15), 0);
  assert.equal(calculateQuestionPoints(true, 10), 90);

  const summary = buildShareableSummary('2026-12-14', 520, [true, true, false, true, true, true]);
  assert.ok(summary.includes('520 pts (5/6)'));

  const base = createDefaultProgress('light');
  const step1 = recordLevelCompletion(base, 'ballistics-1', 'facil', new Date('2026-12-14T10:00:00'));
  assert.equal(step1.xpAwarded, 50);
  assert.equal(step1.next.streakDays, 1);
  assert.ok(step1.next.unlockedBadges.includes('first_spark'));

  const step2 = recordQuizResult(step1.next, 500, 5, new Date('2026-12-15T10:00:00'));
  assert.equal(step2.next.streakDays, 2);
  assert.ok(step2.next.unlockedBadges.includes('quiz_ace'));
  assert.ok(getRankInfo(step2.next.xp).level >= 2);
});
