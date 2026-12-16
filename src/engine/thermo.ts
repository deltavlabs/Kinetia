import type { Difficulty } from '../types';

export const GAS_CONSTANT_ATM = 0.082057; // L·atm / (mol·K)
export const GAS_CONSTANT_SI = 8.31446; // J / (mol·K)
export const ATM_TO_KPA = 101.325;

export interface GasState {
  n: number; // moles (0.5 - 4.0)
  temperatureK: number; // Kelvin (150 - 750)
  volumeL: number; // Liters (4 - 30)
  pressureAtm: number;
  pressureKpa: number;
  internalEnergyKj: number; // U = (3/2) n R T in kJ (monoatomic ideal gas)
  rmsSpeedNormalized: number; // proportional to sqrt(T)
}

export interface ThermoMission {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  lockedVar?: 'T' | 'V' | 'n';
  initialN: number;
  initialT: number;
  initialV: number;
  targetPressureAtm: number;
  toleranceAtm: number;
  formulaHint: string;
  formulaHintEn: string;
  successExplanation: string;
  successExplanationEn: string;
}

export const THERMO_MISSIONS: ThermoMission[] = [
  {
    id: 'thermo-1',
    number: 1,
    difficulty: 'facil',
    title: 'Compresión isotérmica (Ley de Boyle)',
    titleEn: "Isothermal Compression (Boyle's Law)",
    brief: 'A temperatura constante (T = 300 K) y n = 1.0 mol, comprime el pistón reduciendo el volumen V hasta alcanzar exactamente 3.00 atm.',
    briefEn: 'At constant temperature (T = 300 K) and n = 1.0 mol, compress the piston by reducing volume V until pressure reaches 3.00 atm.',
    lockedVar: 'T',
    initialN: 1.0,
    initialT: 300,
    initialV: 24.6,
    targetPressureAtm: 3.0,
    toleranceAtm: 0.15,
    formulaHint: 'P · V = n · R · T   →   V = (1 · 0.0821 · 300) / 3.0 ≈ 8.2 L',
    formulaHintEn: 'P · V = n · R · T   →   V = (1 · 0.0821 · 300) / 3.0 ≈ 8.2 L',
    successExplanation: 'Al reducir el volumen a temperatura constante, las mismas moléculas chocan con el pistón tres veces más seguido, elevando P a 3.0 atm.',
    successExplanationEn: 'Reducing volume at constant temperature makes the same molecules strike the piston three times more frequently, raising P to 3.0 atm.',
  },
  {
    id: 'thermo-2',
    number: 2,
    difficulty: 'medio',
    title: 'Calentamiento isocórico (Gay-Lussac)',
    titleEn: 'Isochoric Heating (Gay-Lussac)',
    brief: 'Con volumen fijo (V = 12.0 L) y n = 1.5 mol, eleva la temperatura T del gas hasta que la presión alcance 5.00 atm.',
    briefEn: 'With fixed volume (V = 12.0 L) and n = 1.5 mol, raise gas temperature T until pressure reaches 5.00 atm.',
    lockedVar: 'V',
    initialN: 1.5,
    initialT: 260,
    initialV: 12.0,
    targetPressureAtm: 5.0,
    toleranceAtm: 0.18,
    formulaHint: 'T = (P · V) / (n · R) = (5.0 × 12.0) / (1.5 × 0.0821) ≈ 487 K',
    formulaHintEn: 'T = (P · V) / (n · R) = (5.0 × 12.0) / (1.5 × 0.0821) ≈ 487 K',
    successExplanation: 'Aumentar la temperatura acelera la velocidad cuadrática media de las partículas (v_rms ∝ √T), multiplicando la fuerza de cada choque contra las paredes.',
    successExplanationEn: 'Raising temperature increases particles’ RMS speed (v_rms ∝ √T), multiplying the force of collisions against the cylinder walls.',
  },
  {
    id: 'thermo-3',
    number: 3,
    difficulty: 'reto',
    title: 'Diseño de reactor presurizado (PV = nRT)',
    titleEn: 'Pressurized Reactor Design (PV = nRT)',
    brief: 'Ajusta libremente n, V y T para presurizar la cámara a exactamente 6.50 atm (≈ 658.6 kPa) manteniendo la temperatura segura por debajo de 450 K.',
    briefEn: 'Freely tune n, V, and T to pressurize the chamber to 6.50 atm (≈ 658.6 kPa) while keeping temperature safely below 450 K.',
    initialN: 1.0,
    initialT: 320,
    initialV: 18.0,
    targetPressureAtm: 6.5,
    toleranceAtm: 0.2,
    formulaHint: 'PV = nRT  |  1 atm = 101.325 kPa  |  Energía interna U = (3/2)·n·R·T',
    formulaHintEn: 'PV = nRT  |  1 atm = 101.325 kPa  |  Internal energy U = (3/2)·n·R·T',
    successExplanation: 'Combinaste moles, volumen y temperatura en equilibrio para alcanzar 6.50 atm respetando el límite térmico de 450 K.',
    successExplanationEn: 'You balanced moles, volume, and temperature to hit 6.50 atm while respecting the 450 K thermal limit.',
  },
];

export function evaluateIdealGas(n: number, temperatureK: number, volumeL: number): GasState {
  const safeN = Math.max(0.2, Math.min(5, Number.isFinite(n) ? n : 1));
  const safeT = Math.max(100, Math.min(900, Number.isFinite(temperatureK) ? temperatureK : 300));
  const safeV = Math.max(3, Math.min(35, Number.isFinite(volumeL) ? volumeL : 15));

  const pressureAtm = (safeN * GAS_CONSTANT_ATM * safeT) / safeV;
  const pressureKpa = pressureAtm * ATM_TO_KPA;
  const internalEnergyKj = (1.5 * safeN * GAS_CONSTANT_SI * safeT) / 1000;
  const rmsSpeedNormalized = Math.sqrt(safeT / 300);

  return {
    n: safeN,
    temperatureK: safeT,
    volumeL: safeV,
    pressureAtm,
    pressureKpa,
    internalEnergyKj,
    rmsSpeedNormalized,
  };
}

export function checkThermoMission(mission: ThermoMission, state: GasState): {
  solved: boolean;
  errorAtm: number;
  tempViolation: boolean;
} {
  const errorAtm = Math.abs(state.pressureAtm - mission.targetPressureAtm);
  const tempViolation = mission.number === 3 && state.temperatureK >= 450;
  const solved = errorAtm <= mission.toleranceAtm && !tempViolation;
  return { solved, errorAtm, tempViolation };
}
