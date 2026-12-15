/**
 * Pure, deterministic, unit-testable physics, electronics, logic, calculus,
 * and symbolic formula engines powering Kinetia's 5 Interactive STEM Labs.
 */

// ============================================================================
// 1. SIMULADOR ORBITAL "DeltaV"
// ============================================================================

export type PlanetId = 'earth' | 'moon' | 'mars';

export interface PlanetConfig {
  id: PlanetId;
  name: string;
  radiusKm: number;
  muKm3s2: number; // GM in km^3 / s^2
  atmosphereKm: number;
  surfaceColor: string;
  atmosphereColor: string;
  accentColor: string;
  defaultAltitudeKm: number;
  defaultSpeedKms: number;
}

export const PLANETS: Record<PlanetId, PlanetConfig> = {
  earth: {
    id: 'earth',
    name: 'Tierra',
    radiusKm: 6371,
    muKm3s2: 398600.44,
    atmosphereKm: 120,
    surfaceColor: '#0284C7',
    atmosphereColor: 'rgba(56, 189, 248, 0.35)',
    accentColor: '#10B981',
    defaultAltitudeKm: 500,
    defaultSpeedKms: 7.61,
  },
  moon: {
    id: 'moon',
    name: 'Luna',
    radiusKm: 1737.4,
    muKm3s2: 4902.8,
    atmosphereKm: 0,
    surfaceColor: '#94A3B8',
    atmosphereColor: 'rgba(148, 163, 184, 0.12)',
    accentColor: '#CBD5E1',
    defaultAltitudeKm: 200,
    defaultSpeedKms: 1.59,
  },
  mars: {
    id: 'mars',
    name: 'Marte',
    radiusKm: 3389.5,
    muKm3s2: 42828.37,
    atmosphereKm: 80,
    surfaceColor: '#EA580C',
    atmosphereColor: 'rgba(251, 146, 60, 0.28)',
    accentColor: '#FDBA74',
    defaultAltitudeKm: 350,
    defaultSpeedKms: 3.38,
  },
};

export interface OrbitalState {
  xKm: number;
  yKm: number;
  vxKms: number;
  vyKms: number;
  timeSec: number;
}

export interface OrbitPrediction {
  points: Array<{ xKm: number; yKm: number }>;
  circularSpeedKms: number;
  escapeSpeedKms: number;
  apogeeKm: number; // altitude above surface (Infinity if escape)
  perigeeKm: number; // altitude above surface
  eccentricity: number;
  periodMin: number | null;
  status: 'orbit' | 'escape' | 'impact';
}

export function createInitialOrbitalState(
  planetId: PlanetId,
  altitudeKm: number,
  speedKms: number,
  injectionAngleDeg: number
): OrbitalState {
  const planet = PLANETS[planetId];
  const r0 = planet.radiusKm + Math.max(20, altitudeKm);
  // Start at top of planet (0, -r0) moving right (+x) tilted by injectionAngleDeg
  const rad = (injectionAngleDeg * Math.PI) / 180;
  return {
    xKm: 0,
    yKm: -r0,
    vxKms: speedKms * Math.cos(rad),
    vyKms: -speedKms * Math.sin(rad), // positive angle pitches outward (away from planet)
    timeSec: 0,
  };
}

export function stepOrbitalStateRK4(
  state: OrbitalState,
  muKm3s2: number,
  dtSec: number
): OrbitalState {
  const accel = (x: number, y: number) => {
    const r2 = x * x + y * y;
    const r = Math.sqrt(Math.max(r2, 1));
    const factor = -muKm3s2 / (r2 * r);
    return { ax: factor * x, ay: factor * y };
  };

  const a1 = accel(state.xKm, state.yKm);
  const k1x = state.vxKms;
  const k1y = state.vyKms;
  const k1vx = a1.ax;
  const k1vy = a1.ay;

  const x2 = state.xKm + 0.5 * dtSec * k1x;
  const y2 = state.yKm + 0.5 * dtSec * k1y;
  const vx2 = state.vxKms + 0.5 * dtSec * k1vx;
  const vy2 = state.vyKms + 0.5 * dtSec * k1vy;
  const a2 = accel(x2, y2);

  const x3 = state.xKm + 0.5 * dtSec * vx2;
  const y3 = state.yKm + 0.5 * dtSec * vy2;
  const vx3 = state.vxKms + 0.5 * dtSec * a2.ax;
  const vy3 = state.vyKms + 0.5 * dtSec * a2.ay;
  const a3 = accel(x3, y3);

  const x4 = state.xKm + dtSec * vx3;
  const y4 = state.yKm + dtSec * vy3;
  const vx4 = state.vxKms + dtSec * a3.ax;
  const vy4 = state.vyKms + dtSec * a3.ay;
  const a4 = accel(x4, y4);

  return {
    xKm: state.xKm + (dtSec / 6) * (k1x + 2 * vx2 + 2 * vx3 + vx4),
    yKm: state.yKm + (dtSec / 6) * (k1y + 2 * vy2 + 2 * vy3 + vy4),
    vxKms: state.vxKms + (dtSec / 6) * (k1vx + 2 * a2.ax + 2 * a3.ax + a4.ax),
    vyKms: state.vyKms + (dtSec / 6) * (k1vy + 2 * a2.ay + 2 * a3.ay + a4.ay),
    timeSec: state.timeSec + dtSec,
  };
}

export function predictOrbitTrajectory(
  planetId: PlanetId,
  altitudeKm: number,
  speedKms: number,
  injectionAngleDeg: number
): OrbitPrediction {
  const planet = PLANETS[planetId];
  const r0 = planet.radiusKm + Math.max(20, altitudeKm);
  const circularSpeedKms = Math.sqrt(planet.muKm3s2 / r0);
  const escapeSpeedKms = Math.sqrt((2 * planet.muKm3s2) / r0);

  const init = createInitialOrbitalState(planetId, altitudeKm, speedKms, injectionAngleDeg);
  // Specific orbital energy ε = v^2 / 2 - μ / r
  const v2 = init.vxKms * init.vxKms + init.vyKms * init.vyKms;
  const energy = v2 / 2 - planet.muKm3s2 / r0;
  // Specific angular momentum h = x * vy - y * vx
  const h = init.xKm * init.vyKms - init.yKm * init.vxKms;
  const eSq = Math.max(0, 1 + (2 * energy * h * h) / (planet.muKm3s2 * planet.muKm3s2));
  const eccentricity = Math.sqrt(eSq);

  const isEscape = energy >= 0;
  let semiMajorAxisKm = Infinity;
  let apogeeKm = Infinity;
  let perigeeKm = 0;
  let periodMin: number | null = null;

  if (!isEscape) {
    semiMajorAxisKm = -planet.muKm3s2 / (2 * energy);
    const rApo = semiMajorAxisKm * (1 + eccentricity);
    const rPeri = semiMajorAxisKm * (1 - eccentricity);
    apogeeKm = rApo - planet.radiusKm;
    perigeeKm = rPeri - planet.radiusKm;
    const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(semiMajorAxisKm, 3) / planet.muKm3s2);
    periodMin = periodSec / 60;
  } else {
    // Hyperbolic / parabolic periapsis: p / (1 + e) where p = h^2 / μ
    const p = (h * h) / planet.muKm3s2;
    const rPeri = p / (1 + eccentricity);
    perigeeKm = rPeri - planet.radiusKm;
  }

  const impactThresholdKm = planet.radiusKm + planet.atmosphereKm * 0.5;
  let status: 'orbit' | 'escape' | 'impact' = isEscape ? 'escape' : 'orbit';

  // Integrate trajectory for visualization
  const points: Array<{ xKm: number; yKm: number }> = [{ xKm: init.xKm, yKm: init.yKm }];
  let cur = init;
  const totalSteps = 260;
  const basePeriodSec = periodMin ? Math.min(periodMin * 60, 40000) : 7200;
  const dt = Math.max(4, basePeriodSec / totalSteps);

  for (let i = 0; i < totalSteps; i++) {
    cur = stepOrbitalStateRK4(cur, planet.muKm3s2, dt);
    const r = Math.hypot(cur.xKm, cur.yKm);
    points.push({ xKm: cur.xKm, yKm: cur.yKm });
    if (r <= impactThresholdKm) {
      status = 'impact';
      break;
    }
    if (r > planet.radiusKm * 12) {
      break;
    }
  }

  if (status !== 'impact' && !isEscape && perigeeKm <= planet.atmosphereKm * 0.5) {
    status = 'impact';
  }

  return {
    points,
    circularSpeedKms,
    escapeSpeedKms,
    apogeeKm,
    perigeeKm,
    eccentricity,
    periodMin,
    status,
  };
}

// ============================================================================
// 2. LABORATORIO DE CIRCUITOS Y OSCILOSCOPIO EN VIVO
// ============================================================================

export type CircuitTopology = 'series' | 'parallel' | 'rc';

export interface CircuitInputs {
  topology: CircuitTopology;
  voltageV: number;
  r1Ohm: number;
  r2Ohm: number;
  capacitanceUf: number; // microfarads (μF)
}

export interface CircuitMetrics {
  rEqOhm: number;
  totalCurrentA: number;
  current1A: number;
  current2A: number;
  vDrop1V: number;
  vDrop2V: number;
  powerW: number;
  tauSec: number; // RC time constant
}

export function computeCircuitMetrics(inputs: CircuitInputs): CircuitMetrics {
  const V = Math.max(0.1, inputs.voltageV);
  const R1 = Math.max(1, inputs.r1Ohm);
  const R2 = Math.max(1, inputs.r2Ohm);
  const C = Math.max(1, inputs.capacitanceUf) * 1e-6; // Farads

  if (inputs.topology === 'series') {
    const rEqOhm = R1 + R2;
    const totalCurrentA = V / rEqOhm;
    return {
      rEqOhm,
      totalCurrentA,
      current1A: totalCurrentA,
      current2A: totalCurrentA,
      vDrop1V: totalCurrentA * R1,
      vDrop2V: totalCurrentA * R2,
      powerW: V * totalCurrentA,
      tauSec: 0,
    };
  }

  if (inputs.topology === 'parallel') {
    const rEqOhm = (R1 * R2) / (R1 + R2);
    const current1A = V / R1;
    const current2A = V / R2;
    const totalCurrentA = current1A + current2A;
    return {
      rEqOhm,
      totalCurrentA,
      current1A,
      current2A,
      vDrop1V: V,
      vDrop2V: V,
      powerW: V * totalCurrentA,
      tauSec: 0,
    };
  }

  // RC circuit: R1 in series with C
  const tauSec = R1 * C;
  const peakCurrentA = V / R1;
  return {
    rEqOhm: R1,
    totalCurrentA: peakCurrentA,
    current1A: peakCurrentA,
    current2A: 0,
    vDrop1V: V, // initial resistor drop at t = 0
    vDrop2V: V, // steady-state capacitor voltage as t -> infinity
    powerW: V * peakCurrentA,
    tauSec,
  };
}

export function evaluateRcAtTime(
  voltageV: number,
  rOhm: number,
  capacitanceUf: number,
  timeSec: number,
  charging: boolean
): { vCap: number; vRes: number; currentA: number } {
  const tau = Math.max(1e-6, rOhm * capacitanceUf * 1e-6);
  const expTerm = Math.exp(-Math.max(0, timeSec) / tau);
  if (charging) {
    const vCap = voltageV * (1 - expTerm);
    const vRes = voltageV * expTerm;
    return { vCap, vRes, currentA: vRes / Math.max(1, rOhm) };
  }
  const vCap = voltageV * expTerm;
  return { vCap, vRes: -vCap, currentA: -vCap / Math.max(1, rOhm) };
}

// ============================================================================
// 3. SIMULADOR DE PUERTAS LÓGICAS Y ÁLGEBRA BOOLEANA
// ============================================================================

export type LogicGateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR';

export const LOGIC_GATE_TYPES: LogicGateType[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'];

export function evaluateLogicGate(gate: LogicGateType, a: 0 | 1, b: 0 | 1 = 0): 0 | 1 {
  switch (gate) {
    case 'AND':
      return a === 1 && b === 1 ? 1 : 0;
    case 'OR':
      return a === 1 || b === 1 ? 1 : 0;
    case 'NOT':
      return a === 1 ? 0 : 1;
    case 'NAND':
      return a === 1 && b === 1 ? 0 : 1;
    case 'NOR':
      return a === 1 || b === 1 ? 0 : 1;
    case 'XOR':
      return a !== b ? 1 : 0;
  }
}

export function gateToLatex(gate: LogicGateType, aSym: string, bSym: string): string {
  switch (gate) {
    case 'AND':
      return `${aSym} \\cdot ${bSym}`;
    case 'OR':
      return `${aSym} + ${bSym}`;
    case 'NOT':
      return `\\overline{${aSym}}`;
    case 'NAND':
      return `\\overline{${aSym} \\cdot ${bSym}}`;
    case 'NOR':
      return `\\overline{${aSym} + ${bSym}}`;
    case 'XOR':
      return `${aSym} \\oplus ${bSym}`;
  }
}

export interface TruthTableRow {
  a: 0 | 1;
  b?: 0 | 1;
  c?: 0 | 1;
  mid?: 0 | 1;
  out: 0 | 1;
}

export function buildTruthTable(
  gate1: LogicGateType,
  chained: boolean,
  gate2: LogicGateType
): TruthTableRow[] {
  const rows: TruthTableRow[] = [];
  if (!chained) {
    if (gate1 === 'NOT') {
      for (const a of [0, 1] as const) {
        rows.push({ a, out: evaluateLogicGate('NOT', a, 0) });
      }
      return rows;
    }
    for (const a of [0, 1] as const) {
      for (const b of [0, 1] as const) {
        rows.push({ a, b, out: evaluateLogicGate(gate1, a, b) });
      }
    }
    return rows;
  }

  // Two-stage chained circuit: mid = gate1(A, B), out = gate2(mid, C)
  const bVals: Array<0 | 1> = gate1 === 'NOT' ? [0] : [0, 1];
  const cVals: Array<0 | 1> = gate2 === 'NOT' ? [0] : [0, 1];
  for (const a of [0, 1] as const) {
    for (const b of bVals) {
      for (const c of cVals) {
        const mid = evaluateLogicGate(gate1, a, b);
        const out = evaluateLogicGate(gate2, mid, c);
        rows.push({
          a,
          b: gate1 === 'NOT' ? undefined : b,
          c: gate2 === 'NOT' ? undefined : c,
          mid,
          out,
        });
      }
    }
  }
  return rows;
}

// ============================================================================
// 4. GRAFICADORA INTERACTIVA DE FUNCIONES (MINI-DESMOS)
// ============================================================================

export interface FunctionPreset {
  id: string;
  label: string;
  expr: string;
  latexTemplate: string;
  defaultA: number;
  defaultB: number;
  defaultC: number;
}

export const FUNCTION_PRESETS: FunctionPreset[] = [
  {
    id: 'quadratic',
    label: 'Parábola',
    expr: 'a*x^2 + b*x + c',
    latexTemplate: 'f(x) = a x^2 + b x + c',
    defaultA: 0.5,
    defaultB: -1,
    defaultC: -1,
  },
  {
    id: 'sine',
    label: 'Onda Senoidal',
    expr: 'a*sin(b*x) + c',
    latexTemplate: 'f(x) = a \\sin(b x) + c',
    defaultA: 2,
    defaultB: 1,
    defaultC: 0,
  },
  {
    id: 'cubic',
    label: 'Cúbica',
    expr: 'a*x^3 + b*x + c',
    latexTemplate: 'f(x) = a x^3 + b x + c',
    defaultA: 0.2,
    defaultB: -1.5,
    defaultC: 0.5,
  },
  {
    id: 'gaussian',
    label: 'Campana Gaussiana',
    expr: 'a*exp(-b*x^2) + c',
    latexTemplate: 'f(x) = a e^{-b x^2} + c',
    defaultA: 3,
    defaultB: 0.4,
    defaultC: 0,
  },
  {
    id: 'rational',
    label: 'Curva de Lorentz',
    expr: 'a / (1 + b*x^2) + c',
    latexTemplate: 'f(x) = \\frac{a}{1 + b x^2} + c',
    defaultA: 3,
    defaultB: 0.5,
    defaultC: 0,
  },
];

/**
 * Safely compiles a restricted mathematical expression string into an evaluator.
 * Rejects arbitrary JS tokens and only allows pure math functions/operators.
 */
export function compileSafeMathExpression(
  rawExpr: string
): ((x: number, a: number, b: number, c: number) => number) | null {
  const cleaned = rawExpr
    .trim()
    .replace(/,/g, '.')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi');

  if (!cleaned || cleaned.length > 120) return null;

  // Reject dangerous characters
  if (/[^0-9a-zA-Z+\-*/^().\s]/.test(cleaned)) return null;

  // Verify every identifier is whitelisted
  const allowedIds = new Set([
    'x',
    'a',
    'b',
    'c',
    'sin',
    'cos',
    'tan',
    'asin',
    'acos',
    'atan',
    'abs',
    'sqrt',
    'exp',
    'ln',
    'log',
    'pi',
    'e',
  ]);
  const tokens = cleaned.match(/[a-zA-Z]+/g) ?? [];
  for (const tok of tokens) {
    if (!allowedIds.has(tok.toLowerCase())) return null;
  }

  // Insert implicit multiplication: 2x -> 2*x, 2sin -> 2*sin, x(x+1) -> x*(x+1), )x -> )*x
  let jsExpr = cleaned
    .replace(/(\d)([a-zA-Z(])/g, '$1*$2')
    .replace(/\)(\d|[a-zA-Z(])/g, ')*$1')
    .replace(/\b([xabc])(\()/gi, '$1*$2')
    .replace(/\^/g, '**');

  // Map math identifiers to Math.*
  jsExpr = jsExpr
    .replace(/\bpi\b/gi, 'Math.PI')
    .replace(/\be\b/g, 'Math.E')
    .replace(/\bln\b/gi, 'Math.log')
    .replace(/\blog\b/gi, 'Math.log10')
    .replace(/\b(sin|cos|tan|asin|acos|atan|abs|sqrt|exp)\b/gi, (_, fn: string) => `Math.${fn.toLowerCase()}`);

  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function('x', 'a', 'b', 'c', `"use strict"; return (${jsExpr});`) as (
      x: number,
      a: number,
      b: number,
      c: number
    ) => number;
    // Smoke test at x = 1
    const sample = fn(1, 1, 1, 0);
    if (typeof sample !== 'number') return null;
    return fn;
  } catch {
    return null;
  }
}

export function numericalDerivative(
  fn: (x: number) => number,
  x0: number,
  h = 1e-4
): number {
  const yPlus = fn(x0 + h);
  const yMinus = fn(x0 - h);
  if (!Number.isFinite(yPlus) || !Number.isFinite(yMinus)) return NaN;
  return (yPlus - yMinus) / (2 * h);
}

export interface RiemannResult {
  area: number;
  rectangles: Array<{ xLeft: number; width: number; height: number }>;
}

export function computeRiemannIntegral(
  fn: (x: number) => number,
  xStart: number,
  xEnd: number,
  nRectangles: number
): RiemannResult {
  const lo = Math.min(xStart, xEnd);
  const hi = Math.max(xStart, xEnd);
  const n = Math.max(1, Math.min(100, Math.round(nRectangles)));
  const dx = (hi - lo) / n;
  const rectangles: Array<{ xLeft: number; width: number; height: number }> = [];
  let sum = 0;

  for (let i = 0; i < n; i++) {
    const xLeft = lo + i * dx;
    const xMid = xLeft + dx / 2;
    const y = fn(xMid);
    const height = Number.isFinite(y) ? y : 0;
    rectangles.push({ xLeft, width: dx, height });
    sum += height * dx;
  }

  return { area: sum, rectangles };
}

// ============================================================================
// 5. FORMULARIO VIVO CON DESPEJE AUTOMÁTICO (KA-TEX SIMBÓLICO + UNIDADES)
// ============================================================================

export interface UnitOption {
  label: string;
  toSi: (v: number) => number;
  fromSi: (v: number) => number;
}

export interface FormulaVariableDef {
  id: string;
  symbolLatex: string;
  name: string;
  defaultValue: number;
  units: UnitOption[];
  minPositive?: boolean;
}

export interface LiveFormulaDef {
  id: string;
  title: string;
  subject: string;
  baseLatex: string;
  description: string;
  variables: FormulaVariableDef[];
  solveFor: Record<
    string,
    {
      rearrangedLatex: string;
      computeSi: (valsSi: Record<string, number>) => number;
      buildStepsLatex: (valsSi: Record<string, number>, resultSi: number) => string[];
    }
  >;
}

const fmtNum = (n: number): string => {
  if (!Number.isFinite(n)) return '\\text{indef.}';
  if (Math.abs(n) !== 0 && (Math.abs(n) >= 1e5 || Math.abs(n) < 1e-3)) {
    const [mant, exp] = n.toExponential(3).split('e');
    return `${mant} \\times 10^{${Number(exp)}}`;
  }
  return Number(n.toFixed(4)).toString();
};

const UNIT_IDENTITY = (label: string): UnitOption => ({
  label,
  toSi: (v) => v,
  fromSi: (v) => v,
});

const UNIT_SCALE = (label: string, factorToSi: number): UnitOption => ({
  label,
  toSi: (v) => v * factorToSi,
  fromSi: (v) => v / factorToSi,
});

export const LIVE_FORMULAS: LiveFormulaDef[] = [
  {
    id: 'newton_f_ma',
    title: 'Segunda Ley de Newton',
    subject: 'Física',
    baseLatex: 'F = m \\cdot a',
    description: 'Relación entre fuerza neta, masa inercial y aceleración.',
    variables: [
      { id: 'F', symbolLatex: 'F', name: 'Fuerza neta', defaultValue: 50, units: [UNIT_IDENTITY('N'), UNIT_SCALE('kN', 1000)] },
      { id: 'm', symbolLatex: 'm', name: 'Masa', defaultValue: 10, minPositive: true, units: [UNIT_IDENTITY('kg'), UNIT_SCALE('g', 0.001), UNIT_SCALE('t', 1000)] },
      { id: 'a', symbolLatex: 'a', name: 'Aceleración', defaultValue: 5, units: [UNIT_IDENTITY('m/s²'), UNIT_SCALE('g₀', 9.80665)] },
    ],
    solveFor: {
      F: {
        rearrangedLatex: 'F = m \\cdot a',
        computeSi: ({ m, a }) => m * a,
        buildStepsLatex: ({ m, a }, res) => [
          `F = (${fmtNum(m)}\\,\\text{kg}) \\cdot (${fmtNum(a)}\\,\\text{m/s}^2)`,
          `F = ${fmtNum(res)}\\,\\text{N}`,
        ],
      },
      m: {
        rearrangedLatex: 'm = \\frac{F}{a}',
        computeSi: ({ F, a }) => F / a,
        buildStepsLatex: ({ F, a }, res) => [
          `m = \\frac{${fmtNum(F)}\\,\\text{N}}{${fmtNum(a)}\\,\\text{m/s}^2}`,
          `m = ${fmtNum(res)}\\,\\text{kg}`,
        ],
      },
      a: {
        rearrangedLatex: 'a = \\frac{F}{m}',
        computeSi: ({ F, m }) => F / m,
        buildStepsLatex: ({ F, m }, res) => [
          `a = \\frac{${fmtNum(F)}\\,\\text{N}}{${fmtNum(m)}\\,\\text{kg}}`,
          `a = ${fmtNum(res)}\\,\\text{m/s}^2`,
        ],
      },
    },
  },
  {
    id: 'ideal_gas',
    title: 'Ley de los Gases Ideales',
    subject: 'Química',
    baseLatex: 'P \\cdot V = n \\cdot R \\cdot T',
    description: 'Ecuación de estado con R = 8.314 J/(mol·K).',
    variables: [
      { id: 'P', symbolLatex: 'P', name: 'Presión', defaultValue: 101325, minPositive: true, units: [UNIT_IDENTITY('Pa'), UNIT_SCALE('kPa', 1000), UNIT_SCALE('atm', 101325), UNIT_SCALE('bar', 1e5)] },
      { id: 'V', symbolLatex: 'V', name: 'Volumen', defaultValue: 0.0245, minPositive: true, units: [UNIT_IDENTITY('m³'), UNIT_SCALE('L', 0.001)] },
      { id: 'n', symbolLatex: 'n', name: 'Moles', defaultValue: 1, minPositive: true, units: [UNIT_IDENTITY('mol'), UNIT_SCALE('mmol', 0.001)] },
      {
        id: 'T',
        symbolLatex: 'T',
        name: 'Temperatura',
        defaultValue: 298.15,
        minPositive: true,
        units: [
          UNIT_IDENTITY('K'),
          { label: '°C', toSi: (c) => c + 273.15, fromSi: (k) => k - 273.15 },
        ],
      },
    ],
    solveFor: {
      P: {
        rearrangedLatex: 'P = \\frac{n R T}{V}',
        computeSi: ({ n, T, V }) => (n * 8.31446 * T) / V,
        buildStepsLatex: ({ n, T, V }, res) => [
          `P = \\frac{${fmtNum(n)} \\cdot 8.314 \\cdot ${fmtNum(T)}}{${fmtNum(V)}}`,
          `P = ${fmtNum(res)}\\,\\text{Pa}`,
        ],
      },
      V: {
        rearrangedLatex: 'V = \\frac{n R T}{P}',
        computeSi: ({ n, T, P }) => (n * 8.31446 * T) / P,
        buildStepsLatex: ({ n, T, P }, res) => [
          `V = \\frac{${fmtNum(n)} \\cdot 8.314 \\cdot ${fmtNum(T)}}{${fmtNum(P)}}`,
          `V = ${fmtNum(res)}\\,\\text{m}^3`,
        ],
      },
      n: {
        rearrangedLatex: 'n = \\frac{P V}{R T}',
        computeSi: ({ P, V, T }) => (P * V) / (8.31446 * T),
        buildStepsLatex: ({ P, V, T }, res) => [
          `n = \\frac{${fmtNum(P)} \\cdot ${fmtNum(V)}}{8.314 \\cdot ${fmtNum(T)}}`,
          `n = ${fmtNum(res)}\\,\\text{mol}`,
        ],
      },
      T: {
        rearrangedLatex: 'T = \\frac{P V}{n R}',
        computeSi: ({ P, V, n }) => (P * V) / (n * 8.31446),
        buildStepsLatex: ({ P, V, n }, res) => [
          `T = \\frac{${fmtNum(P)} \\cdot ${fmtNum(V)}}{${fmtNum(n)} \\cdot 8.314}`,
          `T = ${fmtNum(res)}\\,\\text{K}`,
        ],
      },
    },
  },
  {
    id: 'ohm_law',
    title: 'Ley de Ohm',
    subject: 'Electrónica',
    baseLatex: 'V = I \\cdot R',
    description: 'Relación entre tensión eléctrica, intensidad de corriente y resistencia.',
    variables: [
      { id: 'V', symbolLatex: 'V', name: 'Voltaje', defaultValue: 12, units: [UNIT_IDENTITY('V'), UNIT_SCALE('mV', 0.001)] },
      { id: 'I', symbolLatex: 'I', name: 'Corriente', defaultValue: 0.05, units: [UNIT_IDENTITY('A'), UNIT_SCALE('mA', 0.001)] },
      { id: 'R', symbolLatex: 'R', name: 'Resistencia', defaultValue: 240, minPositive: true, units: [UNIT_IDENTITY('Ω'), UNIT_SCALE('kΩ', 1000)] },
    ],
    solveFor: {
      V: {
        rearrangedLatex: 'V = I \\cdot R',
        computeSi: ({ I, R }) => I * R,
        buildStepsLatex: ({ I, R }, res) => [
          `V = (${fmtNum(I)}\\,\\text{A}) \\cdot (${fmtNum(R)}\\,\\Omega)`,
          `V = ${fmtNum(res)}\\,\\text{V}`,
        ],
      },
      I: {
        rearrangedLatex: 'I = \\frac{V}{R}',
        computeSi: ({ V, R }) => V / R,
        buildStepsLatex: ({ V, R }, res) => [
          `I = \\frac{${fmtNum(V)}\\,\\text{V}}{${fmtNum(R)}\\,\\Omega}`,
          `I = ${fmtNum(res)}\\,\\text{A}`,
        ],
      },
      R: {
        rearrangedLatex: 'R = \\frac{V}{I}',
        computeSi: ({ V, I }) => V / I,
        buildStepsLatex: ({ V, I }, res) => [
          `R = \\frac{${fmtNum(V)}\\,\\text{V}}{${fmtNum(I)}\\,\\text{A}}`,
          `R = ${fmtNum(res)}\\,\\Omega`,
        ],
      },
    },
  },
  {
    id: 'tsiolkovsky',
    title: 'Ecuación del Cohete de Tsiolkovski',
    subject: 'Aeroespacial',
    baseLatex: '\\Delta v = I_{\\text{sp}} \\, g_0 \\, \\ln\\!\\left(\\frac{m_0}{m_f}\\right)',
    description: 'Cálculo de presupuesto de impulso Δv con g₀ = 9.80665 m/s².',
    variables: [
      { id: 'dv', symbolLatex: '\\Delta v', name: 'Delta-v', defaultValue: 3200, units: [UNIT_IDENTITY('m/s'), UNIT_SCALE('km/s', 1000)] },
      { id: 'isp', symbolLatex: 'I_{\\text{sp}}', name: 'Impulso específico', defaultValue: 340, minPositive: true, units: [UNIT_IDENTITY('s')] },
      { id: 'm0', symbolLatex: 'm_0', name: 'Masa inicial', defaultValue: 50000, minPositive: true, units: [UNIT_IDENTITY('kg'), UNIT_SCALE('t', 1000)] },
      { id: 'mf', symbolLatex: 'm_f', name: 'Masa seca final', defaultValue: 19150, minPositive: true, units: [UNIT_IDENTITY('kg'), UNIT_SCALE('t', 1000)] },
    ],
    solveFor: {
      dv: {
        rearrangedLatex: '\\Delta v = I_{\\text{sp}} \\, g_0 \\, \\ln\\!\\left(\\frac{m_0}{m_f}\\right)',
        computeSi: ({ isp, m0, mf }) => isp * 9.80665 * Math.log(m0 / mf),
        buildStepsLatex: ({ isp, m0, mf }, res) => [
          `\\Delta v = ${fmtNum(isp)} \\cdot 9.807 \\cdot \\ln\\!\\left(\\frac{${fmtNum(m0)}}{${fmtNum(mf)}}\\right)`,
          `\\Delta v = ${fmtNum(res)}\\,\\text{m/s}`,
        ],
      },
      isp: {
        rearrangedLatex: 'I_{\\text{sp}} = \\frac{\\Delta v}{g_0 \\, \\ln(m_0 / m_f)}',
        computeSi: ({ dv, m0, mf }) => dv / (9.80665 * Math.log(m0 / mf)),
        buildStepsLatex: ({ dv, m0, mf }, res) => [
          `I_{\\text{sp}} = \\frac{${fmtNum(dv)}}{9.807 \\cdot \\ln(${fmtNum(m0 / mf)})}`,
          `I_{\\text{sp}} = ${fmtNum(res)}\\,\\text{s}`,
        ],
      },
      m0: {
        rearrangedLatex: 'm_0 = m_f \\, e^{\\frac{\\Delta v}{I_{\\text{sp}} g_0}}',
        computeSi: ({ mf, dv, isp }) => mf * Math.exp(dv / (isp * 9.80665)),
        buildStepsLatex: ({ mf, dv, isp }, res) => [
          `m_0 = ${fmtNum(mf)} \\cdot e^{\\frac{${fmtNum(dv)}}{${fmtNum(isp)} \\cdot 9.807}}`,
          `m_0 = ${fmtNum(res)}\\,\\text{kg}`,
        ],
      },
      mf: {
        rearrangedLatex: 'm_f = m_0 \\, e^{-\\frac{\\Delta v}{I_{\\text{sp}} g_0}}',
        computeSi: ({ m0, dv, isp }) => m0 * Math.exp(-dv / (isp * 9.80665)),
        buildStepsLatex: ({ m0, dv, isp }, res) => [
          `m_f = ${fmtNum(m0)} \\cdot e^{-\\frac{${fmtNum(dv)}}{${fmtNum(isp)} \\cdot 9.807}}`,
          `m_f = ${fmtNum(res)}\\,\\text{kg}`,
        ],
      },
    },
  },
  {
    id: 'kinetic_energy',
    title: 'Energía Cinética Traslacional',
    subject: 'Física',
    baseLatex: 'E_c = \\frac{1}{2} m v^2',
    description: 'Energía debida al movimiento de un cuerpo clásico.',
    variables: [
      { id: 'Ec', symbolLatex: 'E_c', name: 'Energía cinética', defaultValue: 500, minPositive: true, units: [UNIT_IDENTITY('J'), UNIT_SCALE('kJ', 1000)] },
      { id: 'm', symbolLatex: 'm', name: 'Masa', defaultValue: 10, minPositive: true, units: [UNIT_IDENTITY('kg'), UNIT_SCALE('g', 0.001)] },
      { id: 'v', symbolLatex: 'v', name: 'Velocidad', defaultValue: 10, minPositive: true, units: [UNIT_IDENTITY('m/s'), UNIT_SCALE('km/h', 1 / 3.6)] },
    ],
    solveFor: {
      Ec: {
        rearrangedLatex: 'E_c = \\frac{1}{2} m v^2',
        computeSi: ({ m, v }) => 0.5 * m * v * v,
        buildStepsLatex: ({ m, v }, res) => [
          `E_c = \\frac{1}{2} (${fmtNum(m)}) (${fmtNum(v)})^2`,
          `E_c = ${fmtNum(res)}\\,\\text{J}`,
        ],
      },
      m: {
        rearrangedLatex: 'm = \\frac{2 E_c}{v^2}',
        computeSi: ({ Ec, v }) => (2 * Ec) / (v * v),
        buildStepsLatex: ({ Ec, v }, res) => [
          `m = \\frac{2 \\cdot ${fmtNum(Ec)}}{(${fmtNum(v)})^2}`,
          `m = ${fmtNum(res)}\\,\\text{kg}`,
        ],
      },
      v: {
        rearrangedLatex: 'v = \\sqrt{\\frac{2 E_c}{m}}',
        computeSi: ({ Ec, m }) => Math.sqrt((2 * Ec) / m),
        buildStepsLatex: ({ Ec, m }, res) => [
          `v = \\sqrt{\\frac{2 \\cdot ${fmtNum(Ec)}}{${fmtNum(m)}}}`,
          `v = ${fmtNum(res)}\\,\\text{m/s}`,
        ],
      },
    },
  },
  {
    id: 'wave_speed',
    title: 'Velocidad de Propagación de Ondas',
    subject: 'Física',
    baseLatex: 'v = \\lambda \\cdot f',
    description: 'Relación fundamental entre rapidez de onda, longitud de onda y frecuencia.',
    variables: [
      { id: 'v', symbolLatex: 'v', name: 'Velocidad', defaultValue: 340, minPositive: true, units: [UNIT_IDENTITY('m/s'), UNIT_SCALE('km/s', 1000)] },
      { id: 'lam', symbolLatex: '\\lambda', name: 'Longitud de onda', defaultValue: 0.68, minPositive: true, units: [UNIT_IDENTITY('m'), UNIT_SCALE('cm', 0.01), UNIT_SCALE('nm', 1e-9)] },
      { id: 'f', symbolLatex: 'f', name: 'Frecuencia', defaultValue: 500, minPositive: true, units: [UNIT_IDENTITY('Hz'), UNIT_SCALE('kHz', 1000), UNIT_SCALE('MHz', 1e6)] },
    ],
    solveFor: {
      v: {
        rearrangedLatex: 'v = \\lambda \\cdot f',
        computeSi: ({ lam, f }) => lam * f,
        buildStepsLatex: ({ lam, f }, res) => [
          `v = (${fmtNum(lam)}\\,\\text{m}) \\cdot (${fmtNum(f)}\\,\\text{Hz})`,
          `v = ${fmtNum(res)}\\,\\text{m/s}`,
        ],
      },
      lam: {
        rearrangedLatex: '\\lambda = \\frac{v}{f}',
        computeSi: ({ v, f }) => v / f,
        buildStepsLatex: ({ v, f }, res) => [
          `\\lambda = \\frac{${fmtNum(v)}}{${fmtNum(f)}}`,
          `\\lambda = ${fmtNum(res)}\\,\\text{m}`,
        ],
      },
      f: {
        rearrangedLatex: 'f = \\frac{v}{\\lambda}',
        computeSi: ({ v, lam }) => v / lam,
        buildStepsLatex: ({ v, lam }, res) => [
          `f = \\frac{${fmtNum(v)}}{${fmtNum(lam)}}`,
          `f = ${fmtNum(res)}\\,\\text{Hz}`,
        ],
      },
    },
  },
];

export function solveLiveFormula(
  formulaId: string,
  targetVarId: string,
  rawValues: Record<string, number>,
  selectedUnitIdx: Record<string, number>
): {
  rearrangedLatex: string;
  resultInSelectedUnit: number;
  resultUnitLabel: string;
  stepsLatex: string[];
} {
  const def = LIVE_FORMULAS.find((f) => f.id === formulaId) ?? LIVE_FORMULAS[0];
  const solver = def.solveFor[targetVarId] ?? Object.values(def.solveFor)[0];

  const valsSi: Record<string, number> = {};
  for (const v of def.variables) {
    const uIdx = selectedUnitIdx[v.id] ?? 0;
    const unit = v.units[uIdx] ?? v.units[0];
    valsSi[v.id] = unit.toSi(rawValues[v.id] ?? v.defaultValue);
  }

  const resultSi = solver.computeSi(valsSi);
  const targetVar = def.variables.find((v) => v.id === targetVarId) ?? def.variables[0];
  const targetUnit = targetVar.units[selectedUnitIdx[targetVar.id] ?? 0] ?? targetVar.units[0];
  const resultInSelectedUnit = targetUnit.fromSi(resultSi);

  return {
    rearrangedLatex: solver.rearrangedLatex,
    resultInSelectedUnit,
    resultUnitLabel: targetUnit.label,
    stepsLatex: solver.buildStepsLatex(valsSi, resultSi),
  };
}
