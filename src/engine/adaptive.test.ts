import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  EQUATION_CHALLENGES,
  MOLECULE_CHALLENGES,
  computeLimitingReagent,
  evaluateEquationBalance,
  evaluateMoleculeAssembly,
} from './chemistry';
import { THERMO_MISSIONS, checkThermoMission, evaluateIdealGas } from './thermo';
import { BALLISTICS_LEVELS, simulateTrajectory } from './ballistics';
import { PLACEMENT_QUESTIONS, evaluatePlacementTest } from '../data/placementTest';
import { searchCatalog } from '../services/searchService';
import { getCurriculumForLevel } from '../data/curriculum';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { getFlashcards } from '../data/flashcards';

describe('Chemistry Engine', () => {
  it('validates molecule assembly for H2O, CO2, and NH3', () => {
    const h2o = MOLECULE_CHALLENGES[0];
    assert.equal(evaluateMoleculeAssembly({ H: 2, O: 1 }, h2o.targetCounts).matched, true);
    assert.equal(evaluateMoleculeAssembly({ H: 1, O: 1 }, h2o.targetCounts).matched, false);

    const co2 = MOLECULE_CHALLENGES[1];
    assert.equal(evaluateMoleculeAssembly({ C: 1, O: 2 }, co2.targetCounts).matched, true);

    const nh3 = MOLECULE_CHALLENGES[2];
    assert.equal(evaluateMoleculeAssembly({ N: 1, H: 3 }, nh3.targetCounts).matched, true);
  });

  it('balances stoichiometric equations and detects minimal coefficients', () => {
    for (const eq of EQUATION_CHALLENGES) {
      const exact = evaluateEquationBalance(eq, eq.expectedCoeffs);
      assert.equal(exact.balanced, true, `${eq.title} should be balanced`);
      assert.equal(exact.isMinimal, true, `${eq.title} should be minimal`);

      const doubled = evaluateEquationBalance(eq, eq.expectedCoeffs.map((c) => c * 2));
      assert.equal(doubled.balanced, true);
      assert.equal(doubled.isMinimal, false);

      const ones = evaluateEquationBalance(eq, eq.expectedCoeffs.map(() => 1));
      assert.equal(ones.balanced, false);
    }
  });

  it('computes limiting reagent and product moles accurately', () => {
    for (const eq of EQUATION_CHALLENGES) {
      const rCoeffs = eq.expectedCoeffs.slice(0, eq.reactants.length);
      const pCoeff = eq.expectedCoeffs[eq.reactants.length];
      const res = computeLimitingReagent(rCoeffs, eq.limitingProblem.givenMoles, pCoeff);
      assert.equal(res.limitingIndex, eq.limitingProblem.expectedLimitingIndex);
      assert.equal(res.productMoles, eq.limitingProblem.expectedProductMoles);
    }
  });
});

describe('Thermodynamics Ideal Gas Engine', () => {
  it('computes PV = nRT pressure in atm and kPa and internal energy', () => {
    const st = evaluateIdealGas(1.0, 300, 8.2057);
    assert.ok(Math.abs(st.pressureAtm - 3.0) < 0.01);
    assert.ok(Math.abs(st.pressureKpa - 303.975) < 1.0);
    assert.ok(st.internalEnergyKj > 3.7 && st.internalEnergyKj < 3.8);
  });

  it('validates all 3 thermodynamics missions including thermal limit on mission 3', () => {
    const m1 = THERMO_MISSIONS[0];
    assert.equal(checkThermoMission(m1, evaluateIdealGas(1, 300, 8.2)).solved, true);

    const m2 = THERMO_MISSIONS[1];
    assert.equal(checkThermoMission(m2, evaluateIdealGas(1.5, 487, 12.0)).solved, true);

    const m3 = THERMO_MISSIONS[2];
    // Too hot (>= 450 K) should fail thermal violation even if P matches 6.5 atm
    const hotFail = checkThermoMission(m3, evaluateIdealGas(1.0, 500, 6.31));
    assert.equal(hotFail.tempViolation, true);
    assert.equal(hotFail.solved, false);

    // Safe temperature (< 450 K) matching 6.5 atm
    const safePass = checkThermoMission(m3, evaluateIdealGas(2.0, 350, 8.83));
    assert.equal(safePass.tempViolation, false);
    assert.equal(safePass.solved, true);
  });
});

describe('Adaptive Ballistics Air Drag', () => {
  it('reduces projectile range when aerodynamic drag coefficient is positive', () => {
    const lvl = BALLISTICS_LEVELS[0];
    const vacuum = simulateTrajectory(lvl, 45, 24, 9.81, 0.02, 15, 0);
    const withDrag = simulateTrajectory(lvl, 45, 24, 9.81, 0.02, 15, 0.015);
    assert.ok(withDrag.impactPoint.x < vacuum.impactPoint.x - 5);
  });
});

describe('Placement Test, Search & 4-Stage Curriculum', () => {
  it('recommends all 4 academic stages appropriately', () => {
    assert.equal(evaluatePlacementTest({}).recommendedLevel, 'primaria');
    assert.equal(
      evaluatePlacementTest({ 'pt-1': 0, 'pt-2': 0 }).recommendedLevel,
      'secundaria'
    );
    assert.equal(
      evaluatePlacementTest({ 'pt-1': 0, 'pt-2': 0, 'pt-4': 0 }).recommendedLevel,
      'bachillerato'
    );
    const allCorrect = Object.fromEntries(
      PLACEMENT_QUESTIONS.map((q) => [q.id, q.correctIndex])
    );
    assert.equal(evaluatePlacementTest(allCorrect).recommendedLevel, 'universidad');
  });

  it('searches lessons, formulas, flashcards, and simulators without accent sensitivity', () => {
    assert.ok(searchCatalog('Ohm', 'secundaria').length > 0);
    assert.ok(searchCatalog('Derivadas', 'bachillerato').length > 0);
    assert.ok(searchCatalog('atomo', 'primaria').length > 0);
    assert.ok(searchCatalog('Átomo', 'secundaria').length > 0);
    assert.ok(searchCatalog('PV = nRT', 'universidad').length > 0);
  });

  it('provides complete curriculum and flashcards for all 4 stages', () => {
    for (const lvl of ACADEMIC_LEVELS) {
      const subjects = getCurriculumForLevel(lvl.id);
      assert.ok(subjects.length >= 3, `${lvl.id} should have at least 3 subjects`);
      for (const subj of subjects) {
        assert.ok(subj.branches.length >= 2, `${lvl.id}/${subj.id} should have branches`);
        assert.ok(getFlashcards(lvl.id, subj.id).length >= 3, `${lvl.id}/${subj.id} should have flashcards`);
        for (const br of subj.branches) {
          assert.ok(br.lessons.length >= 2, `${br.id} should have 2 lessons`);
        }
      }
    }
  });
});
