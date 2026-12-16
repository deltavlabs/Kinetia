import type { Difficulty } from '../types';

export interface ElementTile {
  symbol: string;
  name: string;
  nameEn: string;
  atomicNumber: number;
  atomicMass: number;
  valence: number;
  category: 'no-metal' | 'metal' | 'halogeno';
  color: string;
  textColor: string;
}

export const PERIODIC_ELEMENTS: ElementTile[] = [
  { symbol: 'H', name: 'Hidrógeno', nameEn: 'Hydrogen', atomicNumber: 1, atomicMass: 1.008, valence: 1, category: 'no-metal', color: '#0284C7', textColor: '#FFFFFF' },
  { symbol: 'C', name: 'Carbono', nameEn: 'Carbon', atomicNumber: 6, atomicMass: 12.011, valence: 4, category: 'no-metal', color: '#334155', textColor: '#FFFFFF' },
  { symbol: 'N', name: 'Nitrógeno', nameEn: 'Nitrogen', atomicNumber: 7, atomicMass: 14.007, valence: 3, category: 'no-metal', color: '#4F46E5', textColor: '#FFFFFF' },
  { symbol: 'O', name: 'Oxígeno', nameEn: 'Oxygen', atomicNumber: 8, atomicMass: 15.999, valence: 2, category: 'no-metal', color: '#DC2626', textColor: '#FFFFFF' },
  { symbol: 'Na', name: 'Sodio', nameEn: 'Sodium', atomicNumber: 11, atomicMass: 22.99, valence: 1, category: 'metal', color: '#D97706', textColor: '#FFFFFF' },
  { symbol: 'S', name: 'Azufre', nameEn: 'Sulfur', atomicNumber: 16, atomicMass: 32.06, valence: 2, category: 'no-metal', color: '#CA8A04', textColor: '#FFFFFF' },
  { symbol: 'Cl', name: 'Cloro', nameEn: 'Chlorine', atomicNumber: 17, atomicMass: 35.45, valence: 1, category: 'halogeno', color: '#059669', textColor: '#FFFFFF' },
  { symbol: 'Fe', name: 'Hierro', nameEn: 'Iron', atomicNumber: 26, atomicMass: 55.845, valence: 3, category: 'metal', color: '#B45309', textColor: '#FFFFFF' },
];

export interface MoleculeChallenge {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  name: string;
  nameEn: string;
  formulaDisplay: string;
  targetCounts: Record<string, number>;
  bondType: string;
  bondTypeEn: string;
  brief: string;
  briefEn: string;
  hint: string;
  hintEn: string;
  explanation: string;
  explanationEn: string;
}

export const MOLECULE_CHALLENGES: MoleculeChallenge[] = [
  {
    id: 'chemistry-1',
    number: 1,
    difficulty: 'facil',
    name: 'Agua',
    nameEn: 'Water',
    formulaDisplay: 'H₂O',
    targetCounts: { H: 2, O: 1 },
    bondType: 'Covalente polar',
    bondTypeEn: 'Polar covalent',
    brief: 'Combina átomos de la Tabla Periódica para construir una molécula estable de Agua (H₂O).',
    briefEn: 'Combine atoms from the Periodic Table to build a stable Water molecule (H₂O).',
    hint: 'El Oxígeno (O) necesita 2 enlaces y cada Hidrógeno (H) aporta 1 enlace.',
    hintEn: 'Oxygen (O) needs 2 bonds and each Hydrogen (H) forms 1 bond.',
    explanation: 'Dos átomos de Hidrógeno comparten electrones con un Oxígeno formando una molécula angular de H₂O.',
    explanationEn: 'Two Hydrogen atoms share electrons with one Oxygen atom, forming a bent H₂O molecule.',
  },
  {
    id: 'chemistry-2',
    number: 2,
    difficulty: 'medio',
    name: 'Dióxido de carbono',
    nameEn: 'Carbon Dioxide',
    formulaDisplay: 'CO₂',
    targetCounts: { C: 1, O: 2 },
    bondType: 'Covalente doble (O=C=O)',
    bondTypeEn: 'Double covalent (O=C=O)',
    brief: 'Ensambla el gas de las burbujas y la respiración: Dióxido de carbono (CO₂).',
    briefEn: 'Assemble the gas in bubbles and respiration: Carbon Dioxide (CO₂).',
    hint: 'Un átomo de Carbono (valencia 4) se enlaza doblemente con dos átomos de Oxígeno (valencia 2).',
    hintEn: 'One Carbon atom (valence 4) forms double bonds with two Oxygen atoms (valence 2).',
    explanation: 'El carbono forma dos dobles enlaces lineales con dos oxígenos, completando el octeto de los tres átomos.',
    explanationEn: 'Carbon forms two linear double bonds with two Oxygens, completing the octet for all three atoms.',
  },
  {
    id: 'chemistry-3',
    number: 3,
    difficulty: 'reto',
    name: 'Amoníaco',
    nameEn: 'Ammonia',
    formulaDisplay: 'NH₃',
    targetCounts: { N: 1, H: 3 },
    bondType: 'Covalente piramidal',
    bondTypeEn: 'Trigonal pyramidal covalent',
    brief: 'Forma una molécula de Amoníaco (NH₃), clave en fertilizantes y química industrial.',
    briefEn: 'Build an Ammonia molecule (NH₃), essential in fertilizers and industrial chemistry.',
    hint: 'El Nitrógeno tiene valencia 3, así que se rodea de tres átomos de Hidrógeno.',
    hintEn: 'Nitrogen has valence 3, so it bonds with three Hydrogen atoms.',
    explanation: 'Un átomo de Nitrógeno comparte 3 pares de electrones con 3 Hidrógenos adoptando geometría piramidal.',
    explanationEn: 'One Nitrogen atom shares 3 electron pairs with 3 Hydrogens, adopting a trigonal pyramidal geometry.',
  },
];

export interface ChemicalSpecies {
  formula: string;
  name: string;
  nameEn: string;
  atoms: Record<string, number>;
  molarMass: number;
}

export interface EquationChallenge {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  reactants: ChemicalSpecies[];
  products: ChemicalSpecies[];
  expectedCoeffs: number[]; // minimal positive integers matching [...reactants, ...products]
  limitingProblem: {
    givenMoles: number[]; // moles available for each reactant
    expectedLimitingIndex: number;
    expectedProductMoles: number; // moles of products[0]
    prompt: string;
    promptEn: string;
  };
  formulaHint: string;
  formulaHintEn: string;
  explanation: string;
  explanationEn: string;
}

export const EQUATION_CHALLENGES: EquationChallenge[] = [
  {
    id: 'chemistry-1',
    number: 1,
    difficulty: 'facil',
    title: 'Síntesis del agua',
    titleEn: 'Water Synthesis',
    brief: 'Ajusta los coeficientes enteros para que el número de átomos de H y O coincida en reactivos y productos.',
    briefEn: 'Adjust the integer coefficients so the number of H and O atoms matches on both sides.',
    reactants: [
      { formula: 'H₂', name: 'Hidrógeno', nameEn: 'Hydrogen', atoms: { H: 2 }, molarMass: 2.016 },
      { formula: 'O₂', name: 'Oxígeno', nameEn: 'Oxygen', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'H₂O', name: 'Agua', nameEn: 'Water', atoms: { H: 2, O: 1 }, molarMass: 18.015 },
    ],
    expectedCoeffs: [2, 1, 2],
    limitingProblem: {
      givenMoles: [3, 2],
      expectedLimitingIndex: 0,
      expectedProductMoles: 3,
      prompt: 'Si dispones de 3 mol de H₂ y 2 mol de O₂, ¿cuál es el reactivo limitante y cuántos moles de H₂O se producen?',
      promptEn: 'Given 3 mol of H₂ and 2 mol of O₂, which is the limiting reagent and how many moles of H₂O are produced?',
    },
    formulaHint: '2 H₂ + 1 O₂ → 2 H₂O  |  Conservación: 4 H y 2 O en ambos lados.',
    formulaHintEn: '2 H₂ + 1 O₂ → 2 H₂O  |  Conservation: 4 H and 2 O on both sides.',
    explanation: 'Cada molécula de O₂ aporta 2 oxígenos y necesita 2 moléculas de H₂ para producir 2 moléculas de H₂O.',
    explanationEn: 'Each O₂ molecule supplies 2 oxygens and requires 2 H₂ molecules to form 2 H₂O molecules.',
  },
  {
    id: 'chemistry-2',
    number: 2,
    difficulty: 'medio',
    title: 'Combustión completa del metano',
    titleEn: 'Complete Combustion of Methane',
    brief: 'Balancea la combustión de gas natural (CH₄) con oxígeno para producir CO₂ y vapor de agua.',
    briefEn: 'Balance the combustion of natural gas (CH₄) with oxygen to yield CO₂ and water vapor.',
    reactants: [
      { formula: 'CH₄', name: 'Metano', nameEn: 'Methane', atoms: { C: 1, H: 4 }, molarMass: 16.043 },
      { formula: 'O₂', name: 'Oxígeno', nameEn: 'Oxygen', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'CO₂', name: 'Dióxido de carbono', nameEn: 'Carbon Dioxide', atoms: { C: 1, O: 2 }, molarMass: 44.009 },
      { formula: 'H₂O', name: 'Agua', nameEn: 'Water', atoms: { H: 2, O: 1 }, molarMass: 18.015 },
    ],
    expectedCoeffs: [1, 2, 1, 2],
    limitingProblem: {
      givenMoles: [2, 3],
      expectedLimitingIndex: 1,
      expectedProductMoles: 1.5,
      prompt: 'Con 2 mol de CH₄ y 3 mol de O₂, ¿qué reactivo limita la combustión y cuántos moles de CO₂ salen?',
      promptEn: 'With 2 mol of CH₄ and 3 mol of O₂, which reagent limits combustion and how many moles of CO₂ form?',
    },
    formulaHint: '1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O  |  1 C, 4 H y 4 O a cada lado.',
    formulaHintEn: '1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O  |  1 C, 4 H, and 4 O on each side.',
    explanation: 'El metano tiene 4 H (genera 2 H₂O) y 1 C (genera 1 CO₂), requiriendo en total 4 átomos de O = 2 O₂.',
    explanationEn: 'Methane has 4 H (making 2 H₂O) and 1 C (making 1 CO₂), needing 4 O atoms total = 2 O₂.',
  },
  {
    id: 'chemistry-3',
    number: 3,
    difficulty: 'reto',
    title: 'Oxidación del hierro (Hematita)',
    titleEn: 'Iron Oxidation (Hematite)',
    brief: 'Ajusta la formación de óxido de hierro(III) con coeficientes enteros mínimos.',
    briefEn: 'Balance the formation of iron(III) oxide using the smallest whole-number coefficients.',
    reactants: [
      { formula: 'Fe', name: 'Hierro', nameEn: 'Iron', atoms: { Fe: 1 }, molarMass: 55.845 },
      { formula: 'O₂', name: 'Oxígeno', nameEn: 'Oxygen', atoms: { O: 2 }, molarMass: 31.998 },
    ],
    products: [
      { formula: 'Fe₂O₃', name: 'Óxido de hierro(III)', nameEn: 'Iron(III) Oxide', atoms: { Fe: 2, O: 3 }, molarMass: 159.687 },
    ],
    expectedCoeffs: [4, 3, 2],
    limitingProblem: {
      givenMoles: [4, 5],
      expectedLimitingIndex: 0,
      expectedProductMoles: 2,
      prompt: 'Con 4 mol de Fe y 5 mol de O₂, ¿cuál es el reactivo limitante y cuántos moles de Fe₂O₃ se forman?',
      promptEn: 'With 4 mol of Fe and 5 mol of O₂, which is the limiting reagent and how many moles of Fe₂O₃ form?',
    },
    formulaHint: '4 Fe + 3 O₂ → 2 Fe₂O₃  |  Mínimo común múltiplo de 2 y 3 oxígenos es 6.',
    formulaHintEn: '4 Fe + 3 O₂ → 2 Fe₂O₃  |  Least common multiple of 2 and 3 oxygens is 6.',
    explanation: 'Como Fe₂O₃ lleva 3 oxígenos y O₂ viene en pares, el mínimo común múltiplo es 6 O: 3 O₂ y 2 Fe₂O₃ (4 Fe).',
    explanationEn: 'Since Fe₂O₃ has 3 oxygens and O₂ comes in pairs, the LCM is 6 O: 3 O₂ and 2 Fe₂O₃ (4 Fe).',
  },
];

export function evaluateMoleculeAssembly(
  assembled: Record<string, number>,
  target: Record<string, number>,
  lang: 'es' | 'en' = 'es'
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
      if (cur < req) {
        diffs.push(lang === 'en' ? `Missing ${req - cur} ${sym}` : `Faltan ${req - cur} de ${sym}`);
      } else {
        diffs.push(lang === 'en' ? `${cur - req} extra ${sym}` : `Sobran ${cur - req} de ${sym}`);
      }
    }
  }

  return {
    matched,
    totalAtoms,
    missingText: matched
      ? (lang === 'en' ? 'Stable molecule completed!' : '¡Molécula estable completada!')
      : diffs.join(' · '),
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
