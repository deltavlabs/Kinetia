import type { Difficulty } from '../types';

export interface ElementTile {
  symbol: string;
  name: string;
  atomicNumber: number;
  atomicMass: number;
  valence: number;
  category: 'no-metal' | 'metal' | 'halogeno';
  color: string;
  textColor: string;
}

export const PERIODIC_ELEMENTS: ElementTile[] = [
  { symbol: 'H', name: 'Hidrógeno', atomicNumber: 1, atomicMass: 1.008, valence: 1, category: 'no-metal', color: '#0284C7', textColor: '#FFFFFF' },
  { symbol: 'C', name: 'Carbono', atomicNumber: 6, atomicMass: 12.011, valence: 4, category: 'no-metal', color: '#334155', textColor: '#FFFFFF' },
  { symbol: 'N', name: 'Nitrógeno', atomicNumber: 7, atomicMass: 14.007, valence: 3, category: 'no-metal', color: '#4F46E5', textColor: '#FFFFFF' },
  { symbol: 'O', name: 'Oxígeno', atomicNumber: 8, atomicMass: 15.999, valence: 2, category: 'no-metal', color: '#DC2626', textColor: '#FFFFFF' },
  { symbol: 'Na', name: 'Sodio', atomicNumber: 11, atomicMass: 22.99, valence: 1, category: 'metal', color: '#D97706', textColor: '#FFFFFF' },
  { symbol: 'S', name: 'Azufre', atomicNumber: 16, atomicMass: 32.06, valence: 2, category: 'no-metal', color: '#CA8A04', textColor: '#FFFFFF' },
  { symbol: 'Cl', name: 'Cloro', atomicNumber: 17, atomicMass: 35.45, valence: 1, category: 'halogeno', color: '#059669', textColor: '#FFFFFF' },
  { symbol: 'Fe', name: 'Hierro', atomicNumber: 26, atomicMass: 55.845, valence: 3, category: 'metal', color: '#B45309', textColor: '#FFFFFF' },
];

export interface MoleculeChallenge {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  name: string;
  formulaDisplay: string;
  targetCounts: Record<string, number>;
  bondType: string;
  brief: string;
  hint: string;
  explanation: string;
}

export const MOLECULE_CHALLENGES: MoleculeChallenge[] = [
  {
    id: 'chemistry-1',
    number: 1,
    difficulty: 'facil',
    name: 'Agua',
    formulaDisplay: 'H₂O',
    targetCounts: { H: 2, O: 1 },
    bondType: 'Covalente polar',
    brief: 'Combina átomos de la Tabla Periódica para construir una molécula estable de Agua (H₂O).',
    hint: 'El Oxígeno (O) necesita 2 enlaces y cada Hidrógeno (H) aporta 1 enlace.',
    explanation: 'Dos átomos de Hidrógeno comparten electrones con un Oxígeno formando una molécula angular de H₂O.',
  },
  {
    id: 'chemistry-2',
    number: 2,
    difficulty: 'medio',
    name: 'Dióxido de carbono',
    formulaDisplay: 'CO₂',
    targetCounts: { C: 1, O: 2 },
    bondType: 'Covalente doble (O=C=O)',
    brief: 'Ensambla el gas de las burbujas y la respiración: Dióxido de carbono (CO₂).',
    hint: 'Un átomo de Carbono (valencia 4) se enlaza doblemente con dos átomos de Oxígeno (valencia 2).',
    explanation: 'El carbono forma dos dobles enlaces lineales con dos oxígenos, completando el octeto de los tres átomos.',
  },
  {
    id: 'chemistry-3',
    number: 3,
    difficulty: 'reto',
    name: 'Amoníaco',
    formulaDisplay: 'NH₃',
    targetCounts: { N: 1, H: 3 },
    bondType: 'Covalente piramidal',
    brief: 'Forma una molécula de Amoníaco (NH₃), clave en fertilizantes y química industrial.',
    hint: 'El Nitrógeno tiene valencia 3, así que se rodea de tres átomos de Hidrógeno.',
    explanation: 'Un átomo de Nitrógeno comparte 3 pares de electrones con 3 Hidrógenos adoptando geometría piramidal.',
  },
];

export interface ChemicalSpecies {
  formula: string;
  name: string;
  atoms: Record<string, number>;
  molarMass: number;
}

export interface EquationChallenge {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  brief: string;
  reactants: ChemicalSpecies[];
  products: ChemicalSpecies[];
  expectedCoeffs: number[]; // minimal positive integers matching [...reactants, ...products]
  limitingProblem: {
    givenMoles: number[]; // moles available for each reactant
    expectedLimitingIndex: number;
    expectedProductMoles: number; // moles of products[0]
    prompt: string;
  };
  formulaHint: string;
  explanation: string;
}

export const EQUATION_CHALLENGES: EquationChallenge[] = [
  {
    id: 'chemistry-1',
    number: 1,
    difficulty: 'facil',
    title: 'Síntesis del agua',
    brief: 'Ajusta los coeficientes enteros para que el número de átomos de H y O coincida en reactivos y productos.',
    reactants: [
      { formula: 'H₂', name: 'Hidrógeno', atoms: { H: 2 }, molarMass: 2.016 },
      { formula: 'O₂', name: 'Oxígeno', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'H₂O', name: 'Agua', atoms: { H: 2, O: 1 }, molarMass: 18.015 },
    ],
    expectedCoeffs: [2, 1, 2],
    limitingProblem: {
      givenMoles: [3, 2],
      expectedLimitingIndex: 0,
      expectedProductMoles: 3,
      prompt: 'Si dispones de 3 mol de H₂ y 2 mol de O₂, ¿cuál es el reactivo limitante y cuántos moles de H₂O se producen?',
    },
    formulaHint: '2 H₂ + 1 O₂ → 2 H₂O  |  Conservación: 4 H y 2 O en ambos lados.',
    explanation: 'Cada molécula de O₂ aporta 2 oxígenos y necesita 2 moléculas de H₂ para producir 2 moléculas de H₂O.',
  },
  {
    id: 'chemistry-2',
    number: 2,
    difficulty: 'medio',
    title: 'Combustión completa del metano',
    brief: 'Balancea la combustión de gas natural (CH₄) con oxígeno para producir CO₂ y vapor de agua.',
    reactants: [
      { formula: 'CH₄', name: 'Metano', atoms: { C: 1, H: 4 }, molarMass: 16.043 },
      { formula: 'O₂', name: 'Oxígeno', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'CO₂', name: 'Dióxido de carbono', atoms: { C: 1, O: 2 }, molarMass: 44.009 },
      { formula: 'H₂O', name: 'Agua', atoms: { H: 2, O: 1 }, molarMass: 18.015 },
    ],
    expectedCoeffs: [1, 2, 1, 2],
    limitingProblem: {
      givenMoles: [2, 3],
      expectedLimitingIndex: 1,
      expectedProductMoles: 1.5,
      prompt: 'Con 2 mol de CH₄ y 3 mol de O₂, ¿qué reactivo limita la combustión y cuántos moles de CO₂ salen?',
    },
    formulaHint: '1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O  |  1 C, 4 H y 4 O a cada lado.',
    explanation: 'El metano tiene 4 H (genera 2 H₂O) y 1 C (genera 1 CO₂), requiriendo en total 4 átomos de O = 2 O₂.',
  },
  {
    id: 'chemistry-3',
    number: 3,
    difficulty: 'reto',
    title: 'Oxidación del hierro (Hematita)',
    brief: 'Ajusta la formación de óxido de hierro(III) con coeficientes enteros mínimos.',
    reactants: [
      { formula: 'Fe', name: 'Hierro', atoms: { Fe: 1 }, molarMass: 55.845 },
      { formula: 'O₂', name: 'Oxígeno', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'Fe₂O₃', name: 'Óxido de hierro(III)', atoms: { Fe: 2, O: 3 }, molarMass: 159.687 },
    ],
    expectedCoeffs: [4, 3, 2],
    limitingProblem: {
      givenMoles: [4, 5],
      expectedLimitingIndex: 0,
      expectedProductMoles: 2,
      prompt: 'Con 4 mol de Fe y 5 mol de O₂, ¿cuál es el reactivo limitante y cuántos moles de Fe₂O₃ se forman?',
    },
    formulaHint: '4 Fe + 3 O₂ → 2 Fe₂O₃  |  Mínimo común múltiplo de 2 y 3 oxígenos es 6.',
    explanation: 'Como Fe₂O₃ lleva 3 oxígenos y O₂ viene en pares, el mínimo común múltiplo es 6 O: 3 O₂ y 2 Fe₂O₃ (4 Fe).',
  },
];

export function evaluateMoleculeAssembly(
  assembled: Record<string, number>,
  target: Record<string, number>
): { matched: boolean; totalAtoms: number; missingText: string } {
  const keys = new Set([...Object.keys(assembled), ...Object.keys(target)]);
  let matched = true;
  let totalAtoms = 0;
  const diffs: string[] = [];

  for (const sym of keys) {
    const cur = assembled[sym] ?? 0;
    const req = target[sym] ?? 0;
    totalAtoms += cur;
    if (cur !== req) {
      matched = false;
      if (cur < req) diffs.push(`Faltan ${req - cur} de ${sym}`);
      else diffs.push(`Sobran ${cur - req} de ${sym}`);
    }
  }

  return {
    matched,
    totalAtoms,
    missingText: matched ? '¡Molécula estable completada!' : diffs.join(' · '),
  };
}

export interface AtomBalanceRow {
  element: string;
  left: number;
  right: number;
  balanced: boolean;
}

export function evaluateEquationBalance(
  challenge: EquationChallenge,
  coeffs: number[]
): { balanced: boolean; isMinimal: boolean; rows: AtomBalanceRow[] } {
  const leftCounts: Record<string, number> = {};
  const rightCounts: Record<string, number> = {};

  challenge.reactants.forEach((sp, i) => {
    const c = Math.max(0, Math.round(coeffs[i] ?? 0));
    for (const [el, n] of Object.entries(sp.atoms)) {
      leftCounts[el] = (leftCounts[el] ?? 0) + n * c;
    }
  });

  const offset = challenge.reactants.length;
  challenge.products.forEach((sp, i) => {
    const c = Math.max(0, Math.round(coeffs[offset + i] ?? 0));
    for (const [el, n] of Object.entries(sp.atoms)) {
      rightCounts[el] = (rightCounts[el] ?? 0) + n * c;
    }
  });

  const allElements = Array.from(new Set([...Object.keys(leftCounts), ...Object.keys(rightCounts)]));
  const allPositive = coeffs.length === challenge.expectedCoeffs.length && coeffs.every((c) => c >= 1);

  const rows: AtomBalanceRow[] = allElements.map((el) => {
    const l = leftCounts[el] ?? 0;
    const r = rightCounts[el] ?? 0;
    return { element: el, left: l, right: r, balanced: allPositive && l === r && l > 0 };
  });

  const balanced = allPositive && rows.length > 0 && rows.every((r) => r.balanced);
  const isMinimal =
    balanced && challenge.expectedCoeffs.every((exp, idx) => coeffs[idx] === exp);

  return { balanced, isMinimal, rows };
}

export function computeLimitingReagent(
  reactantCoeffs: number[],
  givenMoles: number[],
  productCoeff: number
): { limitingIndex: number; productMoles: number; ratios: number[] } {
  const ratios = reactantCoeffs.map((c, i) => (givenMoles[i] ?? 0) / Math.max(1, c));
  let limitingIndex = 0;
  for (let i = 1; i < ratios.length; i++) {
    if (ratios[i] < ratios[limitingIndex]) {
      limitingIndex = i;
    }
  }
  const productMoles = Number((ratios[limitingIndex] * productCoeff).toFixed(3));
  return { limitingIndex, productMoles, ratios };
}
