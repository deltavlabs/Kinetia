import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { normalizeToLatex, parseMathTextSegments } from '../../utils/mathLatex';
import {
  CURRICULUM_BY_LEVEL,
  SUBJECT_DIRECTORY,
  getQuestionBank,
  pickDeterministicQuestions,
} from '../../data/curriculum';
import {
  applyTriviaAnswer,
  createInitialTriviaMatch,
  getTargetCharactersForMode,
  simulateBotTurn,
  spinWheel,
} from '../trivia/triviaEngine';
import {
  LIVE_FORMULAS,
  PLANETS,
  buildTruthTable,
  compileSafeMathExpression,
  computeCircuitMetrics,
  computeRiemannIntegral,
  evaluateLogicGate,
  numericalDerivative,
  predictOrbitTrajectory,
  solveLiveFormula,
} from './labsEngines';
import {
  buildDailyShareText,
  getDailyPuzzleNumber,
  getDailyQuestions,
} from '../daily/dailyEngine';
import {
  compareDuelOutcome,
  decodeDuelPayload,
  encodeDuelPayload,
  getDuelQuestions,
} from '../duel/duelEngine';
import { searchCatalog } from '../../services/searchService';

test('KaTeX normalization & rendering produces zero errors across STEM flagship formulas', () => {
  const flagshipFormulas = [
    'η_Carnot = 1 − T_c / T_h',
    'PV^γ = cte',
    '∯ E · dS = Q_enc / ε₀',
    'u_E = ½ ε₀ E²',
    '∇ · D = ρ_libre',
    'E = k·Q/r² r̂',
    'ΔS_univ ≥ 0',
    '\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}',
    '\\oint_{\\partial V} \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}',
    'v_c = \\sqrt{\\frac{GM}{r}}',
  ];

  for (const raw of flagshipFormulas) {
    const latex = normalizeToLatex(raw);
    const html = katex.renderToString(latex, {
      throwOnError: true,
      strict: false,
      trust: false,
      displayMode: false,
    });
    assert.ok(html.includes('class="katex"'), `Expected katex output for ${raw}`);
    assert.ok(!html.includes('katex-error'), `Unexpected katex-error for ${raw}`);
  }
});

test('MathText parser handles inline $, block $$, and preserves plain Spanish prose & units', () => {
  const segs = parseMathTextSegments(
    'La eficiencia es $\\eta = 1 - \\frac{T_c}{T_h}$ a 25 m/s y $$F = m \\cdot a$$.'
  );
  assert.equal(segs.filter((s) => s.type === 'inline-math').length, 1);
  assert.equal(segs.filter((s) => s.type === 'block-math').length, 1);
  const prose = segs.find((s) => s.type === 'text' && s.value.includes('25 m/s'));
  assert.ok(prose, 'Expected units 25 m/s to remain intact in prose');
});

test('Phase 1 curriculum has 8 subjects, preserves legacy IDs, and >=4 four-option MCQs per lesson', () => {
  const subjectEntries = Object.values(SUBJECT_DIRECTORY);
  assert.equal(subjectEntries.length, 8);
  const expectedSubjects = [
    'matematicas',
    'fisica',
    'quimica',
    'ingenieria',
    'computer_science',
    'electronics',
    'aerospace',
    'data_science',
  ];
  for (const id of expectedSubjects) {
    assert.ok(
      subjectEntries.some((s) => s.id === id),
      `Missing subject ${id}`
    );
  }

  const allLessonIds = new Set<string>();
  for (const [levelId, subjects] of Object.entries(CURRICULUM_BY_LEVEL)) {
    for (const subj of subjects) {
      for (const br of subj.branches) {
        for (const lesson of br.lessons) {
          assert.ok(
            !allLessonIds.has(lesson.id),
            `Duplicate lesson id ${lesson.id} in ${levelId}`
          );
          allLessonIds.add(lesson.id);
          assert.ok(
            lesson.questions.length >= 4,
            `Lesson ${lesson.id} has fewer than 4 MCQs (${lesson.questions.length})`
          );
          for (const q of lesson.questions) {
            assert.equal(
              q.options.length,
              4,
              `Question in ${lesson.id} must have 4 options`
            );
            assert.ok(
              q.correctIndex >= 0 && q.correctIndex < 4,
              `Invalid correctIndex in ${lesson.id}`
            );
          }
        }
      }
    }
  }

  const bank = getQuestionBank();
  assert.ok(bank.length >= 250, `Expected large question bank, got ${bank.length}`);
  const sampleA = pickDeterministicQuestions('seed-2026', 5, { crossSubject: true });
  const sampleB = pickDeterministicQuestions('seed-2026', 5, { crossSubject: true });
  assert.deepEqual(
    sampleA.map((q) => q.id),
    sampleB.map((q) => q.id)
  );
});

test('Phase 2 Kinetia Trivia engine: wheel spin, 3-streak crown, Quick 4 victory & Bot turn', () => {
  assert.equal(getTargetCharactersForMode('quick'), 4);
  assert.equal(getTargetCharactersForMode('classic'), 8);
  const spin = spinWheel(() => 0.1);
  assert.ok(spin.wedge);

  let match = createInitialTriviaMatch({
    id: 'test-match',
    roomCode: 'TEST01',
    mode: 'quick',
    kind: 'bot',
    levelId: 'bachillerato',
    host: { uid: 'u1', name: 'Ada' },
    opponent: { uid: 'kinetia_bot', name: 'Kinetia Bot', isBot: true },
  });

  // 3 consecutive correct answers trigger crown pick
  for (let i = 0; i < 3; i++) {
    const res = applyTriviaAnswer(match, {
      playerUid: 'u1',
      challengeSubject: 'fisica',
      isCrownChallenge: false,
      isCorrect: true,
    });
    match = res.nextMatch;
    if (i < 2) {
      assert.equal(res.triggeredCrownPick, false);
    } else {
      assert.equal(res.triggeredCrownPick, true);
    }
  }

  // Crown win unlocks character
  const crownRes = applyTriviaAnswer(match, {
    playerUid: 'u1',
    challengeSubject: 'aerospace',
    isCrownChallenge: true,
    isCorrect: true,
  });
  assert.equal(crownRes.unlockedCharacter, 'aerospace');
  assert.ok(crownRes.nextMatch.players[0].characters.includes('aerospace'));

  // Wrong answer passes turn to Bot and Bot plays back to user
  const miss = applyTriviaAnswer(crownRes.nextMatch, {
    playerUid: 'u1',
    challengeSubject: 'matematicas',
    isCrownChallenge: false,
    isCorrect: false,
  });
  assert.equal(miss.turnPassed, true);
  assert.equal(miss.nextMatch.currentTurnUid, 'kinetia_bot');

  const botResult = simulateBotTurn(miss.nextMatch, () => 0.99); // Bot misses on 0.99
  assert.equal(botResult.nextMatch.currentTurnUid, 'u1');
});

test('Phase 3 Interactive Labs engines: Orbital, Circuits, Logic Gates, Grapher, Live Formula Solver', () => {
  // 1. Orbital DeltaV: orbit vs escape vs impact
  const earth = PLANETS.earth;
  const r0 = earth.radiusKm + 400;
  const vCircular = Math.sqrt(earth.muKm3s2 / r0);
  const circ = predictOrbitTrajectory('earth', 400, vCircular, 0);
  assert.equal(circ.status, 'orbit');

  const esc = predictOrbitTrajectory('earth', 400, 12.5, 0);
  assert.equal(esc.status, 'escape');

  const crash = predictOrbitTrajectory('earth', 300, 2.0, -20);
  assert.equal(crash.status, 'impact');

  // 2. Circuits & Oscilloscope
  const series = computeCircuitMetrics({
    topology: 'series',
    voltageV: 12,
    r1Ohm: 200,
    r2Ohm: 400,
    capacitanceUf: 470,
  });
  assert.equal(series.rEqOhm, 600);
  assert.ok(Math.abs(series.totalCurrentA - 0.02) < 1e-6);

  const parallel = computeCircuitMetrics({
    topology: 'parallel',
    voltageV: 12,
    r1Ohm: 200,
    r2Ohm: 200,
    capacitanceUf: 470,
  });
  assert.equal(parallel.rEqOhm, 100);

  const rc = computeCircuitMetrics({
    topology: 'rc',
    voltageV: 10,
    r1Ohm: 1000,
    r2Ohm: 1000,
    capacitanceUf: 500,
  });
  assert.ok(Math.abs(rc.tauSec - 0.5) < 1e-6);

  // 3. Logic Gates
  assert.equal(evaluateLogicGate('AND', 1, 1), 1);
  assert.equal(evaluateLogicGate('AND', 1, 0), 0);
  assert.equal(evaluateLogicGate('XOR', 1, 1), 0);
  assert.equal(evaluateLogicGate('XOR', 1, 0), 1);
  assert.equal(evaluateLogicGate('NOT', 0, 0), 1);
  const tt = buildTruthTable('AND', true, 'XOR');
  assert.equal(tt.length, 8);

  // 4. Function Grapher + Calculus (pure AST parser — zero dynamic code execution)
  const compiled = compileSafeMathExpression('x^2');
  assert.ok(compiled !== null, 'Expected x^2 to compile');
  if (compiled) {
    const fn = (x: number) => compiled(x, 1, 1, 0);
    assert.ok(Math.abs(numericalDerivative(fn, 3) - 6) < 1e-4);
    const integral = computeRiemannIntegral(fn, 0, 3, 100);
    assert.ok(Math.abs(integral.area - 9) < 0.05);
  }
  const wave = compileSafeMathExpression('a*sin(b*x) + c');
  assert.ok(wave !== null, 'Expected parametric expression to compile');
  if (wave) {
    assert.ok(Math.abs(wave(Math.PI / 2, 2, 1, 0.5) - 2.5) < 1e-6);
  }
  const implicit = compileSafeMathExpression('2x + 3(x - 1)');
  assert.ok(implicit !== null, 'Expected implicit multiplication to compile');
  if (implicit) {
    assert.equal(implicit(4, 1, 1, 0), 17);
  }
  // Security: reject JS injection payloads and excessive nesting
  for (const malicious of [
    'alert(1)',
    'constructor.constructor("return process")()',
    'window.location',
    'x; console.log(1)',
    '((('.repeat(20) + 'x' + ')))'.repeat(20),
  ]) {
    assert.equal(compileSafeMathExpression(malicious), null, `Expected payload rejected: ${malicious}`);
  }

  // 5. Live Formula Solver (all formulas solve & produce valid KaTeX)
  for (const formula of LIVE_FORMULAS) {
    const values: Record<string, number> = {};
    const unitIndices: Record<string, number> = {};
    for (const v of formula.variables) {
      values[v.id] = v.defaultValue;
      unitIndices[v.id] = 0;
    }
    for (const target of formula.variables) {
      const solved = solveLiveFormula(formula.id, target.id, values, unitIndices);
      assert.ok(Number.isFinite(solved.resultInSelectedUnit), `Expected finite result for ${formula.id}/${target.id}`);
      const rendered = katex.renderToString(solved.rearrangedLatex, {
        throwOnError: true,
        strict: false,
      });
      assert.ok(rendered.includes('katex'));
    }
  }
});

test('Phase 4 Daily Challenge, 1v1 Link Duel, and Command Palette searchCatalog', () => {
  const q1 = getDailyQuestions('2026-06-15');
  const q2 = getDailyQuestions('2026-06-15');
  assert.equal(q1.length, 5);
  assert.deepEqual(
    q1.map((q) => q.id),
    q2.map((q) => q.id)
  );
  const num = getDailyPuzzleNumber('2026-06-15');
  assert.ok(num >= 1);
  const share = buildDailyShareText(num, [true, true, false, true, true], 3);
  assert.ok(share.includes('🟩🟩🟥🟩🟩'));
  assert.ok(share.includes('4/5'));

  const payload = {
    seed: 'abc123',
    levelId: 'bachillerato' as const,
    challengerName: 'María',
    score: 4,
    timeMs: 18400,
  };
  const token = encodeDuelPayload(payload);
  const decoded = decodeDuelPayload(token);
  assert.deepEqual(decoded, payload);
  const duelQs = getDuelQuestions(payload.seed, payload.levelId);
  assert.equal(duelQs.length, 5);
  assert.equal(compareDuelOutcome(5, 22000, 4, 18400), 'win');
  assert.equal(compareDuelOutcome(4, 15000, 4, 18400), 'win');
  assert.equal(compareDuelOutcome(3, 12000, 4, 18400), 'loss');

  const labHits = searchCatalog('orbital', 'bachillerato');
  assert.ok(labHits.some((r) => r.kind === 'lab' && r.labId === 'orbital'));
  const verifyHits = searchCatalog('verificar', 'bachillerato');
  assert.ok(verifyHits.some((r) => r.kind === 'action' && r.route === 'verify'));
  const langHits = searchCatalog('english', 'bachillerato');
  assert.ok(langHits.some((r) => r.kind === 'language' && r.languageCode === 'en'));
});
