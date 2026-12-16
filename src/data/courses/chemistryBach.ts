import type { TopicTuple } from '../syllabusBuilder';

export const BACH_QUIM: TopicTuple[] = [
  [
    'bach-q-t1',
    { es: '2º Bach · Estructura Atómica', en: 'High School · Atomic Structure' },
    {
      es: '1. Números Cuánticos, Orbitales y Propiedades Periódicas',
      en: '1. Quantum Numbers, Orbitals & Periodic Properties',
    },
    {
      es: 'Configuración electrónica, Pauli/Hund, espectros de Bohr y tendencias periódicas.',
      en: 'Electron configuration, Pauli/Hund rules, Bohr spectra, and periodic trends.',
    },
    'chemistry',
    [
      [
        'bach-q-1-1',
        {
          es: 'Números cuánticos y configuración electrónica',
          en: 'Quantum Numbers & Electron Configuration',
        },
        {
          es: 'Cuatro números $(n, l, m_l, m_s)$ identifican cada electrón sin repetición.',
          en: 'Four quantum numbers $(n, l, m_l, m_s)$ uniquely identify each electron.',
        },
        [
          {
            es: 'n ≥ 1; l = 0..n−1; mₗ = −l..+l; mₛ = ±½.',
            en: 'n ≥ 1; l = 0..n−1; mₗ = −l..+l; mₛ = ±½.',
          },
          {
            es: 'Pauli: ningún par comparte los 4 números.',
            en: 'Pauli exclusion: no two electrons share all 4 quantum numbers.',
          },
          {
            es: 'Hund maximiza electrones desapareados.',
            en: 'Hund’s rule maximizes unpaired parallel-spin electrons.',
          },
        ],
        [
          {
            es: 'Configuración de Fe (Z=26) y Fe²⁺.',
            en: 'Electron configuration of Fe (Z=26) and Fe²⁺.',
          },
          [
            {
              es: 'Fe: [Ar] 4s² 3d⁶ ⇒ Fe²⁺ pierde 4s: [Ar] 3d⁶.',
              en: 'Fe: [Ar] 4s² 3d⁶ ⇒ Fe²⁺ loses 4s first: [Ar] 3d⁶.',
            },
          ],
          { es: 'Fe²⁺: [Ar] 3d⁶', en: 'Fe²⁺: [Ar] 3d⁶' },
        ],
        {
          es: 'n \\ge 1,\\; 0 \\le l \\le n - 1,\\; -l \\le m_l \\le +l,\\; m_s = \\pm\\frac{1}{2}',
          en: 'n \\ge 1,\\; 0 \\le l \\le n - 1,\\; -l \\le m_l \\le +l,\\; m_s = \\pm\\frac{1}{2}',
        },
        'atom_builder',
        [
          { es: 'Combinación IMPOSIBLE:', en: 'IMPOSSIBLE quantum-number tuple:' },
          [
            { es: '(3,2,−1,+½)', en: '(3,2,−1,+½)' },
            { es: '(2,2,0,+½)', en: '(2,2,0,+½)' },
            { es: '(4,0,0,−½)', en: '(4,0,0,−½)' },
          ],
          1,
          { es: 'Para n=2, l máximo es 1.', en: 'For n = 2, the maximum value of l is 1.' },
        ],
        [
          {
            es: 'Electrones máximos en subnivel p:',
            en: 'Maximum electrons in a p subshell:',
          },
          [{ es: '2', en: '2' }, { es: '6', en: '6' }, { es: '10', en: '10' }],
          1,
          { es: '3 orbitales × 2 = 6.', en: '3 orbitals × 2 = 6.' },
        ],
      ],
      [
        'bach-q-1-2',
        {
          es: 'Propiedades periódicas (radio, EI, EN)',
          en: 'Periodic Properties (Radius, IE, EN)',
        },
        {
          es: 'La carga nuclear efectiva Z* gobierna tamaños y energías de ionización.',
          en: 'Effective nuclear charge Z* governs atomic radii and ionization energies.',
        },
        [
          {
            es: 'Periodo (→): ↓Radio, ↑EI, ↑EN.',
            en: 'Across a period (→): ↓Radius, ↑IE, ↑EN.',
          },
          {
            es: 'Grupo (↓): ↑Radio, ↓EI, ↓EN.',
            en: 'Down a group (↓): ↑Radius, ↓IE, ↓EN.',
          },
          {
            es: 'Cationes < átomo neutro < aniones.',
            en: 'Cations < neutral atom < anions.',
          },
        ],
        [
          {
            es: 'Ordena por radio creciente: F, O, N.',
            en: 'Order by increasing atomic radius: F, O, N.',
          },
          [
            {
              es: 'Z sube N→O→F en igual capa ⇒ r(F) < r(O) < r(N).',
              en: 'Z increases N→O→F in the same shell ⇒ r(F) < r(O) < r(N).',
            },
          ],
          { es: 'r(F) < r(O) < r(N)', en: 'r(F) < r(O) < r(N)' },
        ],
        {
          es: '\\rightarrow:\\; \\downarrow r,\\; \\uparrow \\mathrm{EI},\\; \\uparrow \\mathrm{EN} \\quad|\\quad \\downarrow:\\; \\uparrow r,\\; \\downarrow \\mathrm{EI},\\; \\downarrow \\mathrm{EN}',
          en: '\\rightarrow:\\; \\downarrow r,\\; \\uparrow \\mathrm{IE},\\; \\uparrow \\mathrm{EN} \\quad|\\quad \\downarrow:\\; \\uparrow r,\\; \\downarrow \\mathrm{IE},\\; \\downarrow \\mathrm{EN}',
        },
        'atom_builder',
        [
          { es: 'Elemento más electronegativo:', en: 'Most electronegative element:' },
          [{ es: 'O', en: 'O' }, { es: 'F', en: 'F' }, { es: 'Cs', en: 'Cs' }],
          1,
          { es: 'Flúor (EN = 4.0).', en: 'Fluorine (EN = 4.0).' },
        ],
        [
          { es: '¿Por qué Na⁺ es más pequeño que Na?', en: 'Why is Na⁺ smaller than Na?' },
          [
            { es: 'Pierde capa 3s', en: 'It loses the 3s shell' },
            { es: 'Gana protones', en: 'It gains protons' },
            { es: 'Tiene más e⁻', en: 'It has more e⁻' },
          ],
          0,
          { es: 'Queda con 2 capas como Ne.', en: 'It is left with 2 shells like Ne.' },
        ],
      ],
      [
        'bach-q-1-3',
        { es: 'Espectros atómicos y Rydberg', en: 'Atomic Spectra & Rydberg Formula' },
        {
          es: 'Transiciones electrónicas discretas emiten fotones de longitud de onda característica.',
          en: 'Discrete electronic transitions emit photons of characteristic wavelength.',
        },
        [
          {
            es: 'Eₙ = −13.6/n² eV (H).',
            en: 'Eₙ = −13.6/n² eV (H atom).',
          },
          {
            es: 'ΔE = hν = hc/λ.',
            en: 'ΔE = hν = hc/λ.',
          },
          {
            es: '1/λ = R_H(1/n₁² − 1/n₂²).',
            en: '1/λ = R_H(1/n₁² − 1/n₂²).',
          },
        ],
        [
          { es: 'Salto n = 2 → n = 1 en H.', en: 'Transition n = 2 → n = 1 in H.' },
          [
            {
              es: 'ΔE = 13.6 − 3.4 = 10.2 eV.',
              en: 'ΔE = 13.6 − 3.4 = 10.2 eV.',
            },
          ],
          { es: '10.2 eV', en: '10.2 eV' },
        ],
        {
          es: '\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) \\;;\\; E_n = -\\frac{13.6}{n^2}\\,\\mathrm{eV}',
          en: '\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) \\;;\\; E_n = -\\frac{13.6}{n^2}\\,\\mathrm{eV}',
        },
        'atom_builder',
        [
          { es: 'Al caer de n=3 a n=2 el átomo:', en: 'When dropping from n=3 to n=2, the atom:' },
          [
            { es: 'Absorbe fotón', en: 'Absorbs a photon' },
            { es: 'Emite fotón', en: 'Emits a photon' },
            { es: 'Se fisiona', en: 'Undergoes fission' },
          ],
          1,
          { es: 'Libera la diferencia energética.', en: 'It releases the energy difference.' },
        ],
        [
          {
            es: 'Serie del H en el visible (n → 2):',
            en: 'Hydrogen spectral series in the visible range (n → 2):',
          },
          [
            { es: 'Lyman', en: 'Lyman' },
            { es: 'Balmer', en: 'Balmer' },
            { es: 'Paschen', en: 'Paschen' },
          ],
          1,
          { es: 'Serie de Balmer.', en: 'Balmer series.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t2',
    { es: '2º Bach · Enlace Químico', en: 'High School · Chemical Bonding' },
    {
      es: '2. Lewis, TRPECV, Hibridación y Fuerzas Intermoleculares',
      en: '2. Lewis Structures, VSEPR, Hybridization & Intermolecular Forces',
    },
    {
      es: 'Geometría molecular, polaridad, hibridación sp/sp²/sp³, energía reticular y puentes de H.',
      en: 'Molecular geometry, polarity, sp/sp²/sp³ hybridization, lattice energy, and hydrogen bonds.',
    },
    'chemistry',
    [
      [
        'bach-q-2-1',
        { es: 'Lewis, TRPECV y polaridad', en: 'Lewis, VSEPR & Polarity' },
        {
          es: 'La repulsión entre pares electrónicos fija la geometría 3D y el momento dipolar.',
          en: 'Electron-pair repulsion sets 3D molecular geometry and dipole moment.',
        },
        [
          {
            es: '4 enlaces: tetraédrica (CH₄); 3+1 libre: pirámide (NH₃).',
            en: '4 bonds: tetrahedral (CH₄); 3 bonds + 1 lone pair: trigonal pyramidal (NH₃).',
          },
          {
            es: '2+2 libres: angular (H₂O); 2 enlaces: lineal (CO₂).',
            en: '2 bonds + 2 lone pairs: bent (H₂O); 2 bonds: linear (CO₂).',
          },
          {
            es: 'Simetría total anula dipolos (CO₂ apolar).',
            en: 'Complete symmetry cancels bond dipoles (CO₂ is nonpolar).',
          },
        ],
        [
          { es: 'Compara CO₂ y H₂O.', en: 'Compare CO₂ and H₂O.' },
          [
            {
              es: 'CO₂ lineal apolar; H₂O angular polar.',
              en: 'CO₂ is linear and nonpolar; H₂O is bent and polar.',
            },
          ],
          { es: 'CO₂ apolar; H₂O polar', en: 'CO₂ nonpolar; H₂O polar' },
        ],
        {
          es: '\\text{TRPECV: libre-libre} > \\text{libre-enlace} > \\text{enlace-enlace}',
          en: '\\text{VSEPR: lone-lone} > \\text{lone-bond} > \\text{bond-bond}',
        },
        'atom_builder',
        [
          { es: 'Geometría de NH₃:', en: 'Molecular geometry of NH₃:' },
          [
            { es: 'Plana', en: 'Trigonal planar' },
            { es: 'Pirámide trigonal', en: 'Trigonal pyramidal' },
            { es: 'Lineal', en: 'Linear' },
          ],
          1,
          { es: '3 enlaces + 1 par libre.', en: '3 bonding pairs + 1 lone pair.' },
        ],
        [
          { es: 'CO₂ es apolar porque:', en: 'CO₂ is nonpolar because:' },
          [
            { es: 'Sus dipolos opuestos se anulan', en: 'Its opposing bond dipoles cancel out' },
            { es: 'Es iónico', en: 'It is ionic' },
            { es: 'No tiene O', en: 'It has no oxygen' },
          ],
          0,
          { es: 'Simetría lineal de 180°.', en: '180° linear symmetry.' },
        ],
      ],
      [
        'bach-q-2-2',
        {
          es: 'Hibridación sp³, sp², sp y enlaces σ/π',
          en: 'sp³, sp², sp Hybridization & σ/π Bonds',
        },
        {
          es: 'Explica geometría y multiplicidad de enlaces en química orgánica e inorgánica.',
          en: 'Explains molecular geometry and bond multiplicity in organic and inorganic chemistry.',
        },
        [
          { es: 'Simple: sp³ (1σ).', en: 'Single bond: sp³ (1σ).' },
          { es: 'Doble: sp² (1σ + 1π).', en: 'Double bond: sp² (1σ + 1π).' },
          { es: 'Triple: sp (1σ + 2π).', en: 'Triple bond: sp (1σ + 2π).' },
        ],
        [
          { es: 'Hibridación en CH₃–CH=CH₂.', en: 'Hybridization in CH₃–CH=CH₂.' },
          [
            {
              es: 'C1 sp³; C2 y C3 sp².',
              en: 'C1 is sp³; C2 and C3 are sp².',
            },
          ],
          { es: 'sp³, sp², sp²', en: 'sp³, sp², sp²' },
        ],
        {
          es: '\\text{Simple: } sp^3(\\sigma) \\;|\\; \\text{Doble: } sp^2(\\sigma+\\pi) \\;|\\; \\text{Triple: } sp(\\sigma+2\\pi)',
          en: '\\text{Single: } sp^3(\\sigma) \\;|\\; \\text{Double: } sp^2(\\sigma+\\pi) \\;|\\; \\text{Triple: } sp(\\sigma+2\\pi)',
        },
        'atom_builder',
        [
          {
            es: 'Hibridación de C en etino HC≡CH:',
            en: 'Hybridization of C in ethyne HC≡CH:',
          },
          [{ es: 'sp³', en: 'sp³' }, { es: 'sp²', en: 'sp²' }, { es: 'sp', en: 'sp' }],
          2,
          { es: '2 regiones de densidad.', en: '2 regions of electron density.' },
        ],
        [
          { es: 'Enlaces π en C=C:', en: 'Number of π bonds in C=C:' },
          [{ es: '0', en: '0' }, { es: '1', en: '1' }, { es: '2', en: '2' }],
          1,
          { es: 'Un doble enlace tiene 1σ + 1π.', en: 'A double bond consists of 1σ + 1π.' },
        ],
      ],
      [
        'bach-q-2-3',
        {
          es: 'Enlace iónico y puentes de hidrógeno',
          en: 'Ionic Lattice Energy & Hydrogen Bonding',
        },
        {
          es: 'Fuerzas intermoleculares determinan puntos de ebullición y solubilidad.',
          en: 'Intermolecular forces determine boiling points and solubility.',
        },
        [
          {
            es: 'Enlace de H: H unido a F, O o N.',
            en: 'Hydrogen bonding: H covalently bonded to F, O, or N.',
          },
          {
            es: 'Fuerzas de London crecen con masa molar.',
            en: 'London dispersion forces increase with molar mass.',
          },
          {
            es: 'Energía reticular $U \\propto |q_1 q_2| / r_0$.',
            en: 'Lattice energy $U \\propto |q_1 q_2| / r_0$.',
          },
        ],
        [
          {
            es: '¿Por qué H₂O hierve a 100 °C y H₂S a −60 °C?',
            en: 'Why does H₂O boil at 100 °C while H₂S boils at −60 °C?',
          },
          [
            {
              es: 'Puentes de hidrógeno fuertes en H₂O.',
              en: 'Strong hydrogen bonds between H₂O molecules.',
            },
          ],
          { es: 'Enlaces de hidrógeno', en: 'Hydrogen bonds' },
        ],
        {
          es: 'U \\propto -\\frac{q_1 q_2}{r_0} \\;;\\; \\text{Puente H: } \\mathrm{H-(F, O, N)}',
          en: 'U \\propto -\\frac{q_1 q_2}{r_0} \\;;\\; \\text{H-bond: } \\mathrm{H-(F, O, N)}',
        },
        'gas_piston',
        [
          { es: 'Mayor energía reticular:', en: 'Highest lattice energy:' },
          [{ es: 'MgO', en: 'MgO' }, { es: 'NaCl', en: 'NaCl' }, { es: 'KBr', en: 'KBr' }],
          0,
          { es: 'Cargas +2/−2 y radios pequeños.', en: 'Higher +2/−2 charges and small ionic radii.' },
        ],
        [
          { es: 'Forma enlaces de hidrógeno:', en: 'Forms hydrogen bonds:' },
          [{ es: 'CH₄', en: 'CH₄' }, { es: 'NH₃', en: 'NH₃' }, { es: 'CO₂', en: 'CO₂' }],
          1,
          { es: 'H enlazado a N.', en: 'H bonded to N.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t3',
    { es: '1º Bach · Estequiometría', en: 'High School · Stoichiometry' },
    {
      es: '3. Estequiometría, Gases Ideales y Disoluciones',
      en: '3. Stoichiometry, Ideal Gases & Solutions',
    },
    {
      es: 'Reactivo limitante, pureza, rendimiento, PV = nRT, Dalton y molaridad.',
      en: 'Limiting reactant, purity, percent yield, PV = nRT, Dalton’s law, and molarity.',
    },
    'chemistry',
    [
      [
        'bach-q-3-1',
        {
          es: 'Reactivo limitante, pureza y rendimiento',
          en: 'Limiting Reactant, Purity & Yield',
        },
        {
          es: 'El limitante se agota primero y fija el máximo rendimiento teórico.',
          en: 'The limiting reactant runs out first and sets the maximum theoretical yield.',
        },
        [
          { es: 'Pasa todo a moles: n = m/M.', en: 'Convert everything to moles: n = m/M.' },
          {
            es: 'Menor cociente n/coeficiente = limitante.',
            en: 'Smallest ratio (moles / stoichiometric coefficient) = limiting reactant.',
          },
          {
            es: '$m_{\\text{real}} = m_{\\text{teórica}} \\cdot (\\%\\text{rend}/100)$.',
            en: '$m_{\\text{actual}} = m_{\\text{theoretical}} \\cdot (\\%\\text{yield}/100)$.',
          },
        ],
        [
          {
            es: '2H₂ + O₂ → 2H₂O con 3 mol H₂ y 2 mol O₂.',
            en: '2H₂ + O₂ → 2H₂O with 3 mol H₂ and 2 mol O₂.',
          },
          [
            {
              es: '3/2=1.5 < 2/1=2 ⇒ limitante H₂; salen 3 mol H₂O.',
              en: '3/2 = 1.5 < 2/1 = 2 ⇒ limiting H₂; produces 3 mol H₂O.',
            },
          ],
          { es: 'Limitante H₂; 3 mol H₂O', en: 'Limiting H₂; 3 mol H₂O' },
        ],
        {
          es: 'n = \\frac{m}{M} \\;;\\; \\%\\text{Rend} = \\frac{n_{\\text{real}}}{n_{\\text{teórico}}} \\times 100',
          en: 'n = \\frac{m}{M} \\;;\\; \\%\\text{Yield} = \\frac{n_{\\text{actual}}}{n_{\\text{theoretical}}} \\times 100',
        },
        'gas_piston',
        [
          {
            es: 'Determina la cantidad de producto:',
            en: 'Determines the maximum amount of product formed:',
          },
          [
            { es: 'Exceso', en: 'Excess reactant' },
            { es: 'Reactivo limitante', en: 'Limiting reactant' },
            { es: 'Catalizador', en: 'Catalyst' },
          ],
          1,
          {
            es: 'Al agotarse para la reacción.',
            en: 'Once consumed, the reaction stops.',
          },
        ],
        [
          { es: '80% de 50 g teóricos:', en: '80% yield of 50 g theoretical:' },
          [{ es: '40 g', en: '40 g' }, { es: '62.5 g', en: '62.5 g' }, { es: '80 g', en: '80 g' }],
          0,
          { es: '50 × 0.80 = 40 g.', en: '50 × 0.80 = 40 g.' },
        ],
      ],
      [
        'bach-q-3-2',
        {
          es: 'Gases ideales y presiones parciales (Dalton)',
          en: 'Ideal Gases & Partial Pressures (Dalton)',
        },
        {
          es: 'Relaciona P, V, T y composición molar en mezclas gaseosas.',
          en: 'Relates P, V, T, and mole fraction in gas mixtures.',
        },
        [
          {
            es: 'PV = nRT (R = 0.082 atm·L/mol·K).',
            en: 'PV = nRT (R = 0.082 atm·L/mol·K).',
          },
          {
            es: '$P_i = \\chi_i \\cdot P_{\\text{total}}$.',
            en: '$P_i = \\chi_i \\cdot P_{\\text{total}}$.',
          },
          {
            es: '1 mol en CN (1 atm, 273 K) = 22.4 L.',
            en: '1 mole at STP (1 atm, 273 K) = 22.4 L.',
          },
        ],
        [
          {
            es: 'Volumen de 1 mol a 1 atm y 273.15 K.',
            en: 'Volume of 1 mole at 1 atm and 273.15 K.',
          },
          [
            {
              es: 'V = 0.08206·273.15 = 22.4 L.',
              en: 'V = 0.08206 × 273.15 = 22.4 L.',
            },
          ],
          { es: '22.4 L', en: '22.4 L' },
        ],
        {
          es: 'PV = nRT \\;;\\; P_i = \\chi_i \\cdot P_T',
          en: 'PV = nRT \\;;\\; P_i = \\chi_i \\cdot P_T',
        },
        'gas_piston',
        [
          { es: 'Unidad obligatoria de T en PV=nRT:', en: 'Mandatory unit for T in PV=nRT:' },
          [{ es: '°C', en: '°C' }, { es: 'Kelvin (K)', en: 'Kelvin (K)' }, { es: '°F', en: '°F' }],
          1,
          { es: 'Escala absoluta.', en: 'Absolute temperature scale.' },
        ],
        [
          {
            es: '20% molar O₂ a $P_T = 2\\text{ atm} \\Rightarrow P_{\\mathrm{O}_2} =$',
            en: '20 mol% O₂ at $P_T = 2\\text{ atm} \\Rightarrow P_{\\mathrm{O}_2} =$',
          },
          [{ es: '0.2 atm', en: '0.2 atm' }, { es: '0.4 atm', en: '0.4 atm' }, { es: '1 atm', en: '1 atm' }],
          1,
          { es: '0.20 × 2 = 0.4 atm.', en: '0.20 × 2 = 0.4 atm.' },
        ],
      ],
      [
        'bach-q-3-3',
        { es: 'Molaridad y diluciones', en: 'Molarity & Dilutions' },
        {
          es: 'Cálculo de concentraciones y preparación de disoluciones en laboratorio.',
          en: 'Concentration calculations and preparing laboratory dilutions.',
        },
        [
          { es: '$M = n_{\\text{soluto}} / V(\\text{L})$.', en: '$M = n_{\\text{solute}} / V(\\text{L})$.' },
          { es: 'Dilución: M₁V₁ = M₂V₂.', en: 'Dilution: M₁V₁ = M₂V₂.' },
          {
            es: 'Desde % masa y ρ: $M = (10 \\cdot \\% \\cdot \\rho)/M_{\\text{molar}}$.',
            en: 'From % mass and ρ: $M = (10 \\cdot \\% \\cdot \\rho)/M_{\\text{molar}}$.',
          },
        ],
        [
          {
            es: 'Volumen de HCl 6 M para 300 mL de 2 M.',
            en: 'Volume of 6 M HCl needed to make 300 mL of 2 M.',
          },
          [
            {
              es: '6·V₁ = 2·300 ⇒ V₁ = 100 mL.',
              en: '6·V₁ = 2·300 ⇒ V₁ = 100 mL.',
            },
          ],
          { es: '100 mL', en: '100 mL' },
        ],
        {
          es: 'M = \\frac{n}{V(\\mathrm{L})} \\;;\\; M_1 V_1 = M_2 V_2',
          en: 'M = \\frac{n}{V(\\mathrm{L})} \\;;\\; M_1 V_1 = M_2 V_2',
        },
        'ph_scale',
        [
          { es: 'Moles en 0.5 L de NaOH 2 M:', en: 'Moles in 0.5 L of 2 M NaOH:' },
          [{ es: '0.25', en: '0.25' }, { es: '1 mol', en: '1 mol' }, { es: '4', en: '4' }],
          1,
          { es: '2 × 0.5 = 1 mol.', en: '2 × 0.5 = 1 mol.' },
        ],
        [
          { es: 'En una dilución con agua se conserva:', en: 'When diluting with water, what is conserved?' },
          [
            { es: 'Molaridad', en: 'Molarity' },
            { es: 'Moles de soluto', en: 'Moles of solute' },
            { es: 'Volumen', en: 'Volume' },
          ],
          1,
          { es: 'n₁ = n₂.', en: 'n₁ = n₂.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t4',
    { es: '2º Bach · Termoquímica', en: 'High School · Thermochemistry' },
    {
      es: '4. Entalpía, Ley de Hess, Entropía y Gibbs',
      en: '4. Enthalpy, Hess’s Law, Entropy & Gibbs Free Energy',
    },
    {
      es: 'Calores de reacción, Ley de Hess, energías de enlace y criterio de espontaneidad ΔG.',
      en: 'Heats of reaction, Hess’s law, bond energies, and the ΔG spontaneity criterion.',
    },
    'thermo',
    [
      [
        'bach-q-4-1',
        { es: 'Entalpía de reacción y Ley de Hess', en: 'Reaction Enthalpy & Hess’s Law' },
        {
          es: 'ΔH es función de estado: depende solo de reactivos y productos.',
          en: 'ΔH is a state function: it depends only on reactants and products.',
        },
        [
          {
            es: '$\\Delta H^\\circ_r = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react})$.',
            en: '$\\Delta H^\\circ_r = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react})$.',
          },
          {
            es: 'ΔH < 0 exotérmica; ΔH > 0 endotérmica.',
            en: 'ΔH < 0 exothermic; ΔH > 0 endothermic.',
          },
          {
            es: 'Hess permite sumar ecuaciones termoquímicas.',
            en: 'Hess’s law allows adding thermochemical equations.',
          },
        ],
        [
          {
            es: 'Combustión de CH₄ con $\\Delta H^\\circ_f$ dadas.',
            en: 'Combustion of CH₄ using given $\\Delta H^\\circ_f$ values.',
          },
          [
            {
              es: '[−394 + 2(−286)] − (−75) = −891 kJ/mol.',
              en: '[−394 + 2(−286)] − (−75) = −891 kJ/mol.',
            },
          ],
          { es: '−891 kJ/mol', en: '−891 kJ/mol' },
        ],
        {
          es: '\\Delta H^\\circ_r = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react})',
          en: '\\Delta H^\\circ_r = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react})',
        },
        'gas_piston',
        [
          { es: '$\\Delta H^\\circ_f$ del O₂(g):', en: '$\\Delta H^\\circ_f$ of O₂(g):' },
          [{ es: '0 kJ/mol', en: '0 kJ/mol' }, { es: '−286', en: '−286' }, { es: '+100', en: '+100' }],
          0,
          { es: 'Elemento en estado estándar.', en: 'Element in its standard reference state.' },
        ],
        [
          { es: 'Al invertir una reacción, ΔH:', en: 'When reversing a reaction, ΔH:' },
          [
            { es: 'Igual', en: 'Stays the same' },
            { es: 'Cambia de signo', en: 'Flips sign' },
            { es: 'Se duplica', en: 'Doubles' },
          ],
          1,
          { es: 'Conservación de energía.', en: 'Conservation of energy.' },
        ],
      ],
      [
        'bach-q-4-2',
        { es: 'Energías de enlace', en: 'Bond Energies' },
        {
          es: 'Estima ΔH restando la energía liberada al formar enlaces a la gastada al romperlos.',
          en: 'Estimates ΔH by subtracting energy released on bond formation from energy spent breaking bonds.',
        },
        [
          {
            es: 'ΔH_r ≈ ∑E(rotos) − ∑E(formados).',
            en: 'ΔH_r ≈ ∑E(broken) − ∑E(formed).',
          },
          {
            es: 'Romper siempre es (+), formar siempre es (−).',
            en: 'Breaking bonds is always (+); forming bonds is always (−).',
          },
          { es: 'Útil en reacciones gaseosas.', en: 'Useful for gas-phase reactions.' },
        ],
        [
          {
            es: 'H₂ + Cl₂ → 2HCl (436, 243, 431 kJ/mol).',
            en: 'H₂ + Cl₂ → 2HCl (436, 243, 431 kJ/mol).',
          },
          [
            {
              es: '(436+243) − 2(431) = −183 kJ/mol.',
              en: '(436 + 243) − 2(431) = −183 kJ/mol.',
            },
          ],
          { es: '−183 kJ/mol', en: '−183 kJ/mol' },
        ],
        {
          es: '\\Delta H_r = \\sum E_{\\text{enlace}}(\\text{reactivos}) - \\sum E_{\\text{enlace}}(\\text{productos})',
          en: '\\Delta H_r = \\sum E_{\\text{bond}}(\\text{reactants}) - \\sum E_{\\text{bond}}(\\text{products})',
        },
        'gas_piston',
        [
          { es: 'Romper un enlace covalente es:', en: 'Breaking a covalent bond is:' },
          [
            { es: 'Endotérmico (+)', en: 'Endothermic (+)' },
            { es: 'Exotérmico (−)', en: 'Exothermic (−)' },
            { es: 'Neutro', en: 'Neutral' },
          ],
          0,
          { es: 'Absorbe energía.', en: 'It absorbs energy.' },
        ],
        [
          { es: 'Enlace más fuerte:', en: 'Strongest bond:' },
          [{ es: 'C–C', en: 'C–C' }, { es: 'C=C', en: 'C=C' }, { es: 'C≡C', en: 'C≡C' }],
          2,
          { es: 'Triple enlace.', en: 'Triple bond.' },
        ],
      ],
      [
        'bach-q-4-3',
        { es: 'Entropía y Energía Libre de Gibbs', en: 'Entropy & Gibbs Free Energy' },
        {
          es: 'ΔG = ΔH − TΔS determina la espontaneidad en función de la temperatura.',
          en: 'ΔG = ΔH − TΔS determines spontaneity as a function of temperature.',
        },
        [
          { es: 'Espontánea si ΔG < 0.', en: 'Spontaneous if ΔG < 0.' },
          {
            es: 'Pasa ΔS de J/K a kJ/K antes de operar.',
            en: 'Convert ΔS from J/K to kJ/K before computing.',
          },
          { es: '$T_{\\text{eq}} = \\Delta H / \\Delta S$.', en: '$T_{\\text{eq}} = \\Delta H / \\Delta S$.' },
        ],
        [
          {
            es: 'ΔH = +40 kJ, ΔS = +100 J/K. ¿Cuándo es espontánea?',
            en: 'ΔH = +40 kJ, ΔS = +100 J/K. When is it spontaneous?',
          },
          [
            {
              es: 'T > 40 / 0.1 = 400 K.',
              en: 'T > 40 / 0.1 = 400 K.',
            },
          ],
          { es: 'T > 400 K', en: 'T > 400 K' },
        ],
        {
          es: '\\Delta G = \\Delta H - T\\Delta S \\;;\\; \\Delta G < 0 \\Rightarrow \\text{Espontánea}',
          en: '\\Delta G = \\Delta H - T\\Delta S \\;;\\; \\Delta G < 0 \\Rightarrow \\text{Spontaneous}',
        },
        'gas_piston',
        [
          {
            es: 'Si ΔH > 0 y ΔS < 0, la reacción es:',
            en: 'If ΔH > 0 and ΔS < 0, the reaction is:',
          },
          [
            { es: 'Siempre espontánea', en: 'Always spontaneous' },
            { es: 'Nunca espontánea', en: 'Never spontaneous' },
            { es: 'Solo en frío', en: 'Spontaneous only when cold' },
          ],
          1,
          { es: 'ΔG > 0 para toda T.', en: 'ΔG > 0 at all temperatures T.' },
        ],
        [
          { es: 'De sólido a gas, ΔS es:', en: 'From solid to gas, ΔS is:' },
          [
            { es: 'Positiva (> 0)', en: 'Positive (> 0)' },
            { es: 'Negativa', en: 'Negative' },
            { es: 'Cero', en: 'Zero' },
          ],
          0,
          { es: 'Aumenta el desorden.', en: 'Disorder increases.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t5',
    { es: '2º Bach · Cinética', en: 'High School · Kinetics' },
    {
      es: '5. Cinética Química, Arrhenius y Catálisis',
      en: '5. Chemical Kinetics, Arrhenius Equation & Catalysis',
    },
    {
      es: 'Ecuación de velocidad, órdenes experimentales, energía de activación y catalizadores.',
      en: 'Rate law, experimental reaction orders, activation energy, and catalysts.',
    },
    'thermo',
    [
      [
        'bach-q-5-1',
        { es: 'Ecuación de velocidad y órdenes', en: 'Rate Law & Reaction Orders' },
        {
          es: '$v = k[A]^\\alpha[B]^\\beta$ se obtiene experimentalmente por velocidades iniciales.',
          en: '$v = k[A]^\\alpha[B]^\\beta$ is determined experimentally via initial rates.',
        },
        [
          { es: 'Orden global = α + β.', en: 'Overall order = α + β.' },
          {
            es: 'Unidades de k cambian con el orden.',
            en: 'The units of k depend on the overall order.',
          },
          {
            es: 'Solo coincide con estequiometría en etapas elementales.',
            en: 'Orders match stoichiometry only in elementary steps.',
          },
        ],
        [
          {
            es: 'Duplicar [A] cuadruplica v ⇒ halla α.',
            en: 'Doubling [A] quadruples v ⇒ find α.',
          },
          [{ es: '$2^\\alpha = 4 \\Rightarrow \\alpha = 2$.', en: '$2^\\alpha = 4 \\Rightarrow \\alpha = 2$.' }],
          { es: 'α = 2', en: 'α = 2' },
        ],
        {
          es: 'v = k \\cdot [A]^\\alpha [B]^\\beta',
          en: 'v = k \\cdot [A]^\\alpha [B]^\\beta',
        },
        'gas_piston',
        [
          { es: 'Orden global de v = k[A]²[B]:', en: 'Overall order of v = k[A]²[B]:' },
          [{ es: '2', en: '2' }, { es: '3', en: '3' }, { es: '1', en: '1' }],
          1,
          { es: '2 + 1 = 3.', en: '2 + 1 = 3.' },
        ],
        [
          {
            es: 'Los órdenes α, β en general son:',
            en: 'In general, reaction orders α and β are:',
          },
          [
            { es: 'Estequiométricos', en: 'Stoichiometric' },
            { es: 'Experimentales', en: 'Experimental' },
            { es: 'Siempre 1', en: 'Always 1' },
          ],
          1,
          { es: 'Dependen del mecanismo.', en: 'They depend on the reaction mechanism.' },
        ],
      ],
      [
        'bach-q-5-2',
        { es: 'Colisiones y Ecuación de Arrhenius', en: 'Collisions & Arrhenius Equation' },
        {
          es: 'Explica la fuerte aceleración de reacciones al elevar la temperatura.',
          en: 'Explains the steep acceleration of reactions as temperature rises.',
        },
        [
          { es: '$k = A \\cdot e^{-E_a/(RT)}$.', en: '$k = A \\cdot e^{-E_a/(RT)}$.' },
          {
            es: 'Choque eficaz exige orientación + $E \\ge E_a$.',
            en: 'An effective collision requires proper orientation + $E \\ge E_a$.',
          },
          {
            es: 'Menor $E_a$ ⇒ reacción más rápida.',
            en: 'Lower $E_a$ ⇒ faster reaction.',
          },
        ],
        [
          { es: 'Efecto de aumentar T sobre k.', en: 'Effect of increasing T on k.' },
          [
            {
              es: 'El exponente $-E_a/(RT)$ crece ⇒ k aumenta exponencialmente.',
              en: 'The exponent $-E_a/(RT)$ increases ⇒ k rises exponentially.',
            },
          ],
          { es: 'k aumenta', en: 'k increases' },
        ],
        {
          es: 'k = A \\cdot e^{-E_a / (RT)}',
          en: 'k = A \\cdot e^{-E_a / (RT)}',
        },
        'gas_piston',
        [
          { es: 'Barrera energética mínima de reacción:', en: 'Minimum energy barrier for reaction:' },
          [{ es: 'ΔH', en: 'ΔH' }, { es: '$E_a$', en: '$E_a$' }, { es: 'R', en: 'R' }],
          1,
          { es: 'Energía de activación.', en: 'Activation energy.' },
        ],
        [
          {
            es: '¿Depende k de las concentraciones?',
            en: 'Does the rate constant k depend on concentrations?',
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No, de T y catalizador', en: 'No, it depends on T and catalyst' },
            { es: 'Siempre', en: 'Always' },
          ],
          1,
          { es: 'k es constante a T fija.', en: 'k is constant at a fixed temperature T.' },
        ],
      ],
      [
        'bach-q-5-3',
        { es: 'Catalizadores', en: 'Catalysts' },
        {
          es: 'Aceleran la reacción rebajando $E_a$ por un camino alternativo sin consumirse.',
          en: 'Speed up reactions by lowering $E_a$ via an alternative pathway without being consumed.',
        },
        [
          {
            es: 'Reduce $E_a$ directa e inversa por igual.',
            en: 'Lowers forward and reverse $E_a$ equally.',
          },
          { es: 'No altera ΔH ni $K_c$.', en: 'Does not change ΔH or $K_c$.' },
          {
            es: 'Enzimas son catalizadores biológicos.',
            en: 'Enzymes are biological catalysts.',
          },
        ],
        [
          {
            es: 'Catalizador baja $E_a$ de 80 a 50 kJ (ΔH = −20). Nueva ΔH:',
            en: 'A catalyst lowers $E_a$ from 80 to 50 kJ (ΔH = −20). New ΔH:',
          },
          [{ es: 'No cambia: −20 kJ/mol.', en: 'Unchanged: −20 kJ/mol.' }],
          { es: 'ΔH = −20 kJ/mol', en: 'ΔH = −20 kJ/mol' },
        ],
        {
          es: '\\text{Catalizador: } \\downarrow E_a,\\; \\uparrow v,\\; \\Delta H = \\text{cte},\\; K_c = \\text{cte}',
          en: '\\text{Catalyst: } \\downarrow E_a,\\; \\uparrow v,\\; \\Delta H = \\text{const},\\; K_c = \\text{const}',
        },
        'gas_piston',
        [
          { es: '¿Altera un catalizador $K_c$?', en: 'Does a catalyst alter $K_c$?' },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No', en: 'No' },
            { es: 'La anula', en: 'It cancels it out' },
          ],
          1,
          {
            es: 'Solo acelera la llegada al equilibrio.',
            en: 'It only speeds up reaching equilibrium.',
          },
        ],
        [
          { es: 'Un inhibidor actúa:', en: 'An inhibitor acts by:' },
          [
            { es: 'Subiendo $E_a$', en: 'Raising $E_a$' },
            { es: 'Bajando $E_a$', en: 'Lowering $E_a$' },
            { es: 'Cambiando ΔH', en: 'Changing ΔH' },
          ],
          0,
          { es: 'Frena la reacción.', en: 'It slows down the reaction.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t6',
    { es: '2º Bach · Equilibrio (EBAU)', en: 'High School · Equilibrium' },
    {
      es: '6. Equilibrio Químico: Kc, Kp, α y Le Chatelier',
      en: '6. Chemical Equilibrium: Kc, Kp, α & Le Chatelier',
    },
    {
      es: 'Constantes de equilibrio, cociente Q, tablas ICE, grado α y desplazamientos.',
      en: 'Equilibrium constants, reaction quotient Q, ICE tables, degree α, and shifts.',
    },
    'chemistry',
    [
      [
        'bach-q-6-1',
        { es: 'Constantes Kc, Kp y cociente Q', en: 'Constants Kc, Kp & Quotient Q' },
        {
          es: 'Predice el sentido de evolución y la composición en equilibrio.',
          en: 'Predicts reaction direction and equilibrium composition.',
        },
        [
          {
            es: '$K_c$ excluye sólidos y líquidos puros.',
            en: '$K_c$ excludes pure solids and pure liquids.',
          },
          { es: '$K_p = K_c \\cdot (RT)^{\\Delta n}$.', en: '$K_p = K_c \\cdot (RT)^{\\Delta n}$.' },
          {
            es: '$Q < K_c \\rightarrow$ productos; $Q > K_c \\rightarrow$ reactivos.',
            en: '$Q < K_c \\rightarrow$ products; $Q > K_c \\rightarrow$ reactants.',
          },
        ],
        [
          {
            es: 'N₂ + 3H₂ ⇌ 2NH₃: relación Kp y Kc.',
            en: 'N₂ + 3H₂ ⇌ 2NH₃: relation between Kp and Kc.',
          },
          [
            {
              es: 'Δn = 2 − 4 = −2 ⇒ $K_p = K_c/(RT)^2$.',
              en: 'Δn = 2 − 4 = −2 ⇒ $K_p = K_c/(RT)^2$.',
            },
          ],
          { es: '$K_p = K_c/(RT)^2$', en: '$K_p = K_c/(RT)^2$' },
        ],
        {
          es: 'K_p = K_c \\cdot (RT)^{\\Delta n}',
          en: 'K_p = K_c \\cdot (RT)^{\\Delta n}',
        },
        'gas_piston',
        [
          { es: 'No entran en $K_c$:', en: 'Excluded from $K_c$:' },
          [
            { es: 'Gases', en: 'Gases' },
            { es: 'Sólidos y líquidos puros', en: 'Pure solids and pure liquids' },
            { es: 'Acuosos', en: 'Aqueous species' },
          ],
          1,
          { es: 'Actividad constante = 1.', en: 'Constant unit activity = 1.' },
        ],
        [
          { es: 'Si $Q > K_c$ evoluciona hacia:', en: 'If $Q > K_c$, the system shifts toward:' },
          [
            { es: 'Productos', en: 'Products' },
            { es: 'Reactivos', en: 'Reactants' },
            { es: 'Parado', en: 'Stopped' },
          ],
          1,
          { es: 'Exceso de productos.', en: 'Excess products drive reverse reaction.' },
        ],
      ],
      [
        'bach-q-6-2',
        { es: 'Tablas ICE y grado de disociación α', en: 'ICE Tables & Degree of Dissociation α' },
        {
          es: 'Método sistemático para resolver cualquier equilibrio químico.',
          en: 'Systematic method for solving any chemical equilibrium problem.',
        },
        [
          { es: 'α = x / n₀.', en: 'α = x / n₀.' },
          { es: 'Equilibrio: n₀(1 − α) sin disociar.', en: 'At equilibrium: n₀(1 − α) undissociated.' },
          {
            es: 'Introduce concentraciones (mol / V) en $K_c$.',
            en: 'Plug molar concentrations (mol / V) into $K_c$.',
          },
        ],
        [
          {
            es: '2 mol PCl₅ en 1 L, α = 50% en PCl₃ + Cl₂. $K_c$:',
            en: '2 mol PCl₅ in 1 L, α = 50% to PCl₃ + Cl₂. Find $K_c$:',
          },
          [
            {
              es: '[PCl₅]=1, [PCl₃]=1, [Cl₂]=1 ⇒ $K_c = 1$.',
              en: '[PCl₅]=1, [PCl₃]=1, [Cl₂]=1 ⇒ $K_c = 1$.',
            },
          ],
          { es: '$K_c = 1$', en: '$K_c = 1$' },
        ],
        {
          es: '\\alpha = \\frac{x}{n_0}',
          en: '\\alpha = \\frac{x}{n_0}',
        },
        'gas_piston',
        [
          {
            es: '4 mol con α = 0.25 dejan sin reaccionar:',
            en: '4 mol with α = 0.25 leaves unreacted:',
          },
          [{ es: '1 mol', en: '1 mol' }, { es: '3 mol', en: '3 mol' }, { es: '2 mol', en: '2 mol' }],
          1,
          { es: '4(1 − 0.25) = 3 mol.', en: '4(1 − 0.25) = 3 mol.' },
        ],
        [
          { es: '$K_c$ solo cambia al variar:', en: '$K_c$ changes only when changing:' },
          [
            { es: 'Presión', en: 'Pressure' },
            { es: 'Temperatura T', en: 'Temperature T' },
            { es: 'Volumen', en: 'Volume' },
          ],
          1,
          { es: 'Constante termodinámica de T.', en: 'Thermodynamic constant dependent only on T.' },
        ],
      ],
      [
        'bach-q-6-3',
        { es: 'Principio de Le Chatelier', en: 'Le Chatelier’s Principle' },
        {
          es: 'El equilibrio responde oponiéndose a cambios de P, T o concentración.',
          en: 'Equilibrium responds by opposing changes in P, T, or concentration.',
        },
        [
          { es: '↑P → lado con menos moles gaseosos.', en: '↑P → side with fewer gas moles.' },
          { es: '↑T → sentido endotérmico.', en: '↑T → endothermic direction.' },
          { es: 'Catalizador no desplaza.', en: 'A catalyst causes no shift.' },
        ],
        [
          {
            es: 'N₂ + 3H₂ ⇌ 2NH₃ (ΔH < 0) al subir P:',
            en: 'N₂ + 3H₂ ⇌ 2NH₃ (ΔH < 0) upon raising P:',
          },
          [
            {
              es: '4 mol → 2 mol ⇒ hacia NH₃.',
              en: '4 mol → 2 mol ⇒ shifts toward NH₃.',
            },
          ],
          { es: 'Hacia productos', en: 'Toward products' },
        ],
        {
          es: '\\uparrow P \\rightarrow \\text{menos moles gas} \\quad|\\quad \\uparrow T \\rightarrow \\text{endotérmico}',
          en: '\\uparrow P \\rightarrow \\text{fewer gas moles} \\quad|\\quad \\uparrow T \\rightarrow \\text{endothermic}',
        },
        'gas_piston',
        [
          {
            es: 'Subir T en reacción exotérmica desplaza hacia:',
            en: 'Raising T in an exothermic reaction shifts toward:',
          },
          [
            { es: 'Productos', en: 'Products' },
            { es: 'Reactivos', en: 'Reactants' },
            { es: 'No cambia', en: 'No shift' },
          ],
          1,
          {
            es: 'Favorece sentido inverso endotérmico.',
            en: 'Favors the endothermic reverse direction.',
          },
        ],
        [
          {
            es: 'En H₂ + I₂ ⇌ 2HI subir P:',
            en: 'In H₂ + I₂ ⇌ 2HI, raising P:',
          },
          [
            { es: 'Hacia HI', en: 'Shifts toward HI' },
            { es: 'No desplaza (Δn=0)', en: 'Does not shift (Δn = 0)' },
            { es: 'Hacia H₂', en: 'Shifts toward H₂' },
          ],
          1,
          { es: 'Mismos moles gaseosos.', en: 'Equal gas moles on both sides.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t7',
    { es: '2º Bach · Ácido-Base (EBAU)', en: 'High School · Acid-Base' },
    {
      es: '7. Ácido-Base, pH, Ka/Kb, Hidrólisis y Valoraciones',
      en: '7. Acids & Bases, pH, Ka/Kb, Hydrolysis & Titrations',
    },
    {
      es: 'Brønsted-Lowry, pH fuertes/débiles, hidrólisis salina y volumetrías de neutralización.',
      en: 'Brønsted-Lowry theory, strong/weak pH, salt hydrolysis, and acid-base titrations.',
    },
    'chemistry',
    [
      [
        'bach-q-7-1',
        { es: 'Brønsted-Lowry y escala de pH', en: 'Brønsted-Lowry & the pH Scale' },
        {
          es: 'Ácidos ceden H⁺, bases aceptan H⁺; a 25 °C pH + pOH = 14.',
          en: 'Acids donate H⁺, bases accept H⁺; at 25 °C, pH + pOH = 14.',
        },
        [
          { es: 'pH = −log[H₃O⁺]; $K_w = 10^{-14}$.', en: 'pH = −log[H₃O⁺]; $K_w = 10^{-14}$.' },
          { es: 'Fuertes: disociación 100%.', en: 'Strong acids/bases: 100% dissociation.' },
          {
            es: 'pH < 7 ácido, = 7 neutro, > 7 básico.',
            en: 'pH < 7 acidic, = 7 neutral, > 7 basic.',
          },
        ],
        [
          { es: 'pH de NaOH 0.01 M.', en: 'pH of 0.01 M NaOH.' },
          [{ es: 'pOH = 2 ⇒ pH = 12.', en: 'pOH = 2 ⇒ pH = 12.' }],
          { es: 'pH = 12', en: 'pH = 12' },
        ],
        {
          es: '\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}] \\quad|\\quad \\mathrm{pH} + \\mathrm{pOH} = 14',
          en: '\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}] \\quad|\\quad \\mathrm{pH} + \\mathrm{pOH} = 14',
        },
        'ph_scale',
        [
          { es: 'pH de HCl 0.001 M:', en: 'pH of 0.001 M HCl:' },
          [{ es: '1', en: '1' }, { es: '3', en: '3' }, { es: '11', en: '11' }],
          1,
          { es: '−log(10⁻³) = 3.', en: '−log(10⁻³) = 3.' },
        ],
        [
          { es: '[H₃O⁺] ×10 hace al pH:', en: 'Multiplying [H₃O⁺] by 10 makes pH:' },
          [
            { es: 'Bajar 1', en: 'Drop by 1' },
            { es: 'Subir 1', en: 'Rise by 1' },
            { es: '×10', en: '×10' },
          ],
          0,
          { es: 'Logaritmo negativo.', en: 'Negative base-10 logarithm.' },
        ],
      ],
      [
        'bach-q-7-2',
        { es: 'Ácidos/bases débiles (Ka, Kb y α)', en: 'Weak Acids & Bases (Ka, Kb & α)' },
        {
          es: 'Disociación parcial gobernada por $K_a = c\\alpha^2/(1 - \\alpha)$.',
          en: 'Partial dissociation governed by $K_a = c\\alpha^2/(1 - \\alpha)$.',
        },
        [
          {
            es: 'Si α < 5%, $[\\mathrm{H_3O^+}] \\approx \\sqrt{K_a c}$.',
            en: 'If α < 5%, $[\\mathrm{H_3O^+}] \\approx \\sqrt{K_a c}$.',
          },
          { es: '$K_a \\cdot K_b = K_w = 10^{-14}$.', en: '$K_a \\cdot K_b = K_w = 10^{-14}$.' },
          { es: 'Mayor $K_a$ ⇒ ácido más fuerte.', en: 'Larger $K_a$ ⇒ stronger acid.' },
        ],
        [
          {
            es: 'Ácido acético 0.1 M, $K_a = 1.8\\times 10^{-5}$.',
            en: '0.1 M acetic acid, $K_a = 1.8\\times 10^{-5}$.',
          },
          [
            {
              es: '[H₃O⁺] = 1.34×10⁻³ ⇒ pH ≈ 2.87.',
              en: '[H₃O⁺] = 1.34×10⁻³ ⇒ pH ≈ 2.87.',
            },
          ],
          { es: 'pH ≈ 2.87', en: 'pH ≈ 2.87' },
        ],
        {
          es: 'K_a = \\frac{c\\alpha^2}{1-\\alpha} \\quad|\\quad [\\mathrm{H_3O^+}] \\approx \\sqrt{K_a c}',
          en: 'K_a = \\frac{c\\alpha^2}{1-\\alpha} \\quad|\\quad [\\mathrm{H_3O^+}] \\approx \\sqrt{K_a c}',
        },
        'ph_scale',
        [
          {
            es: 'Más fuerte entre pKa 3.2 y 4.8:',
            en: 'Stronger acid between pKa 3.2 and 4.8:',
          },
          [
            { es: 'pKa 3.2', en: 'pKa 3.2' },
            { es: 'pKa 4.8', en: 'pKa 4.8' },
            { es: 'Iguales', en: 'Equal strength' },
          ],
          0,
          { es: 'Menor pKa = mayor Ka.', en: 'Smaller pKa = larger Ka.' },
        ],
        [
          { es: 'Al diluir un ácido débil, α:', en: 'When diluting a weak acid, α:' },
          [
            { es: 'Baja', en: 'Decreases' },
            { es: 'Aumenta (Ostwald)', en: 'Increases (Ostwald dilution law)' },
            { es: 'Igual', en: 'Stays the same' },
          ],
          1,
          { es: '$\\alpha \\approx \\sqrt{K_a / c}$.', en: '$\\alpha \\approx \\sqrt{K_a / c}$.' },
        ],
      ],
      [
        'bach-q-7-3',
        { es: 'Hidrólisis y valoraciones', en: 'Salt Hydrolysis & Titrations' },
        {
          es: 'Predice el pH de sales y determina concentraciones por neutralización.',
          en: 'Predicts salt solution pH and finds unknown concentrations by neutralization.',
        },
        [
          { es: 'Sal fuerte+fuerte (NaCl) ⇒ pH 7.', en: 'Strong+strong salt (NaCl) ⇒ pH 7.' },
          {
            es: 'Ácido débil+base fuerte (CH₃COONa) ⇒ pH > 7.',
            en: 'Weak acid + strong base salt (CH₃COONa) ⇒ pH > 7.',
          },
          {
            es: 'Equivalencia: $M_a V_a n_H = M_b V_b n_{OH}$.',
            en: 'Equivalence: $M_a V_a n_H = M_b V_b n_{OH}$.',
          },
        ],
        [
          {
            es: 'Volumen de NaOH 0.2 M para 25 mL de HCl 0.4 M.',
            en: 'Volume of 0.2 M NaOH for 25 mL of 0.4 M HCl.',
          },
          [{ es: '0.4·25 / 0.2 = 50 mL.', en: '0.4 × 25 / 0.2 = 50 mL.' }],
          { es: '50 mL', en: '50 mL' },
        ],
        {
          es: 'M_a V_a n_\\mathrm{H} = M_b V_b n_\\mathrm{OH}',
          en: 'M_a V_a n_\\mathrm{H} = M_b V_b n_\\mathrm{OH}',
        },
        'ph_scale',
        [
          { es: 'pH de disolución de NH₄Cl:', en: 'pH of an NH₄Cl solution:' },
          [
            { es: 'Ácido (<7)', en: 'Acidic (< 7)' },
            { es: 'Neutro', en: 'Neutral' },
            { es: 'Básico', en: 'Basic' },
          ],
          0,
          { es: 'NH₄⁺ cede H⁺ al agua.', en: 'NH₄⁺ donates H⁺ to water.' },
        ],
        [
          {
            es: 'pH en equivalencia HCl + NaOH:',
            en: 'pH at equivalence for HCl + NaOH:',
          },
          [{ es: '7', en: '7' }, { es: '4', en: '4' }, { es: '10', en: '10' }],
          0,
          { es: 'Sal neutra NaCl.', en: 'Neutral salt NaCl.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t8',
    { es: '2º Bach · Solubilidad', en: 'High School · Solubility' },
    {
      es: '8. Solubilidad, Precipitación (Kps) e Ion Común',
      en: '8. Solubility, Precipitation (Ksp) & Common-Ion Effect',
    },
    {
      es: 'Equilibrios heterogéneos de sales poco solubles, criterio $Q_{\\text{ps}}$ y efecto del ion común.',
      en: 'Heterogeneous equilibria of sparingly soluble salts, $Q_{\\text{sp}}$ criterion, and common-ion effect.',
    },
    'chemistry',
    [
      [
        'bach-q-8-1',
        { es: 'K_ps y solubilidad molar s', en: 'K_sp & Molar Solubility s' },
        {
          es: 'Relaciona la constante de solubilidad con los moles disueltos por litro.',
          en: 'Relates the solubility product constant to dissolved moles per liter.',
        },
        [
          { es: 'AB: $K_{\\text{ps}} = s^2$.', en: 'AB: $K_{\\text{sp}} = s^2$.' },
          { es: 'AB₂: $K_{\\text{ps}} = 4s^3$.', en: 'AB₂: $K_{\\text{sp}} = 4s^3$.' },
          { es: 'A₂B₃: $K_{\\text{ps}} = 108s^5$.', en: 'A₂B₃: $K_{\\text{sp}} = 108s^5$.' },
        ],
        [
          {
            es: 'AgCl con $K_{\\text{ps}} = 1.6\\times 10^{-10}$. Halla s.',
            en: 'AgCl with $K_{\\text{sp}} = 1.6\\times 10^{-10}$. Find s.',
          },
          [
            {
              es: 's = √(1.6×10⁻¹⁰) = 1.26×10⁻⁵ M.',
              en: 's = √(1.6×10⁻¹⁰) = 1.26×10⁻⁵ M.',
            },
          ],
          { es: '1.26×10⁻⁵ M', en: '1.26×10⁻⁵ M' },
        ],
        {
          es: '\\mathrm{AB}: K_{\\text{ps}} = s^2 \\quad|\\quad \\mathrm{AB}_2: K_{\\text{ps}} = 4s^3',
          en: '\\mathrm{AB}: K_{\\text{sp}} = s^2 \\quad|\\quad \\mathrm{AB}_2: K_{\\text{sp}} = 4s^3',
        },
        'ph_scale',
        [
          {
            es: '$K_{\\text{ps}}$ de CaF₂ en función de s:',
            en: '$K_{\\text{sp}}$ of CaF₂ in terms of s:',
          },
          [{ es: 's²', en: 's²' }, { es: '2s³', en: '2s³' }, { es: '4s³', en: '4s³' }],
          2,
          { es: 's·(2s)² = 4s³.', en: 's·(2s)² = 4s³.' },
        ],
        [
          { es: '¿Entra el sólido en $K_{\\text{ps}}$?', en: 'Does the solid enter $K_{\\text{sp}}$?' },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No', en: 'No' },
            { es: 'A veces', en: 'Sometimes' },
          ],
          1,
          { es: 'Actividad = 1.', en: 'Pure solid activity = 1.' },
        ],
      ],
      [
        'bach-q-8-2',
        {
          es: 'Criterio de precipitación (Q_ps vs K_ps)',
          en: 'Precipitation Criterion (Q_sp vs K_sp)',
        },
        {
          es: 'Decide si aparecerá precipitado al mezclar dos disoluciones.',
          en: 'Predicts whether a precipitate forms upon mixing two solutions.',
        },
        [
          { es: '$Q_{\\text{ps}} > K_{\\text{ps}} \\Rightarrow$ precipita.', en: '$Q_{\\text{sp}} > K_{\\text{sp}} \\Rightarrow$ precipitates.' },
          { es: '$Q_{\\text{ps}} = K_{\\text{ps}} \\Rightarrow$ saturada.', en: '$Q_{\\text{sp}} = K_{\\text{sp}} \\Rightarrow$ saturated.' },
          { es: '$Q_{\\text{ps}} < K_{\\text{ps}} \\Rightarrow$ no precipita.', en: '$Q_{\\text{sp}} < K_{\\text{sp}} \\Rightarrow$ no precipitate.' },
        ],
        [
          {
            es: '[Ag⁺]=10⁻⁴, [Cl⁻]=10⁻⁴ ($K_{\\text{ps}} = 1.6\\times 10^{-10}$).',
            en: '[Ag⁺]=10⁻⁴, [Cl⁻]=10⁻⁴ ($K_{\\text{sp}} = 1.6\\times 10^{-10}$).',
          },
          [
            {
              es: '$Q_{\\text{ps}} = 10^{-8} > K_{\\text{ps}} \\Rightarrow$ Precipita.',
              en: '$Q_{\\text{sp}} = 10^{-8} > K_{\\text{sp}} \\Rightarrow$ Precipitates.',
            },
          ],
          { es: 'Sí precipita', en: 'Yes, precipitates' },
        ],
        {
          es: 'Q_{\\text{ps}} > K_{\\text{ps}} \\Rightarrow \\text{Precipita}',
          en: 'Q_{\\text{sp}} > K_{\\text{sp}} \\Rightarrow \\text{Precipitates}',
        },
        'ph_scale',
        [
          { es: 'Si $Q_{\\text{ps}} < K_{\\text{ps}}$:', en: 'If $Q_{\\text{sp}} < K_{\\text{sp}}$:' },
          [
            { es: 'Precipita', en: 'Precipitates' },
            { es: 'No precipita', en: 'Does not precipitate' },
            { es: 'Hierve', en: 'Boils' },
          ],
          1,
          { es: 'Disolución insaturada.', en: 'Unsaturated solution.' },
        ],
        [
          {
            es: 'Mezclando volúmenes iguales, cada concentración inicial:',
            en: 'When mixing equal volumes, each initial concentration:',
          },
          [
            { es: 'Igual', en: 'Stays equal' },
            { es: 'Se reduce a la mitad', en: 'Is cut in half' },
            { es: 'Se duplica', en: 'Doubles' },
          ],
          1,
          { es: 'Volumen total ×2.', en: 'Total volume ×2.' },
        ],
      ],
      [
        'bach-q-8-3',
        { es: 'Efecto del ion común', en: 'Common-Ion Effect' },
        {
          es: 'Un ion compartido reduce drásticamente la solubilidad sin variar $K_{\\text{ps}}$.',
          en: 'A shared ion sharply lowers solubility without changing $K_{\\text{sp}}$.',
        },
        [
          {
            es: 'Por Le Chatelier desplaza hacia el sólido.',
            en: 'By Le Chatelier, equilibrium shifts toward the solid.',
          },
          {
            es: 'Aproxima $[\\text{ion común}] \\approx c_{\\text{sal soluble}}$.',
            en: 'Approximate $[\\text{common ion}] \\approx c_{\\text{soluble salt}}$.',
          },
          {
            es: '$K_{\\text{ps}}$ permanece invariable a T fija.',
            en: '$K_{\\text{sp}}$ stays constant at fixed T.',
          },
        ],
        [
          {
            es: 'AgCl (1.6×10⁻¹⁰) en NaCl 0.1 M.',
            en: 'AgCl (1.6×10⁻¹⁰) in 0.1 M NaCl.',
          },
          [
            {
              es: "s' ≈ 1.6×10⁻¹⁰ / 0.1 = 1.6×10⁻⁹ M.",
              en: "s' ≈ 1.6×10⁻¹⁰ / 0.1 = 1.6×10⁻⁹ M.",
            },
          ],
          { es: '1.6×10⁻⁹ M', en: '1.6×10⁻⁹ M' },
        ],
        {
          es: "\\text{Ion común: } \\downarrow s' \\; (K_{\\text{ps}}\\text{ constante})",
          en: "\\text{Common ion: } \\downarrow s' \\; (K_{\\text{sp}}\\text{ constant})",
        },
        'ph_scale',
        [
          {
            es: 'Añadir NaCl a AgCl hace que s:',
            en: 'Adding NaCl to AgCl causes s to:',
          },
          [
            { es: 'Suba', en: 'Increase' },
            { es: 'Baje', en: 'Decrease' },
            { es: 'Igual', en: 'Stay equal' },
          ],
          1,
          { es: 'Desplaza hacia precipitación.', en: 'Shifts toward precipitation.' },
        ],
        [
          {
            es: '¿Cambia $K_{\\text{ps}}$ con ion común?',
            en: 'Does $K_{\\text{sp}}$ change with a common ion?',
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No', en: 'No' },
            { es: 'Se duplica', en: 'It doubles' },
          ],
          1,
          { es: 'Solo depende de T.', en: 'It depends only on temperature T.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t9',
    { es: '2º Bach · Electroquímica (EBAU)', en: 'High School · Electrochemistry' },
    {
      es: '9. Redox, Pilas Galvánicas y Electrólisis (Faraday)',
      en: '9. Redox, Galvanic Cells & Electrolysis (Faraday)',
    },
    {
      es: 'Ajuste ion-electrón, potenciales estándar E°, pilas espontáneas y leyes de Faraday.',
      en: 'Half-reaction balancing, standard potentials E°, spontaneous cells, and Faraday’s laws.',
    },
    'circuits',
    [
      [
        'bach-q-9-1',
        { es: 'Método del ion-electrón', en: 'Ion-Electron Half-Reaction Method' },
        {
          es: 'Equilibra reacciones redox en medio ácido o básico conservando átomos y carga.',
          en: 'Balances redox equations in acidic or basic medium conserving atoms and charge.',
        },
        [
          {
            es: 'Oxidación pierde e⁻ (ánodo); reducción gana e⁻ (cátodo).',
            en: 'Oxidation loses e⁻ (anode); reduction gains e⁻ (cathode).',
          },
          {
            es: 'Medio ácido: O con H₂O, H con H⁺.',
            en: 'Acidic medium: balance O with H₂O, H with H⁺.',
          },
          {
            es: 'Iguala electrones en ambas semirreacciones.',
            en: 'Equalize electrons across both half-reactions.',
          },
        ],
        [
          { es: 'Zn + Cu²⁺ → Zn²⁺ + Cu.', en: 'Zn + Cu²⁺ → Zn²⁺ + Cu.' },
          [
            {
              es: 'Zn se oxida (reductor); Cu²⁺ se reduce (oxidante).',
              en: 'Zn is oxidized (reducing agent); Cu²⁺ is reduced (oxidizing agent).',
            },
          ],
          {
            es: 'Reductor Zn; Oxidante Cu²⁺',
            en: 'Reducing agent Zn; Oxidizing agent Cu²⁺',
          },
        ],
        {
          es: '\\text{Ánodo} = \\text{Oxidación} \\quad|\\quad \\text{Cátodo} = \\text{Reducción}',
          en: '\\text{Anode} = \\text{Oxidation} \\quad|\\quad \\text{Cathode} = \\text{Reduction}',
        },
        'ohm_slider',
        [
          { es: 'La especie que gana e⁻:', en: 'The species that gains electrons:' },
          [
            { es: 'Se oxida', en: 'Is oxidized' },
            { es: 'Se reduce (oxidante)', en: 'Is reduced (oxidizing agent)' },
            { es: 'No reacciona', en: 'Does not react' },
          ],
          1,
          { es: 'Baja su número de oxidación.', en: 'Its oxidation number decreases.' },
        ],
        [
          {
            es: 'En medio ácido, el O sobrante se ajusta con:',
            en: 'In acidic solution, excess O is balanced using:',
          },
          [
            { es: 'H₂O y H⁺', en: 'H₂O and H⁺' },
            { es: 'O₂', en: 'O₂' },
            { es: 'NaOH', en: 'NaOH' },
          ],
          0,
          { es: 'Regla estándar ion-electrón.', en: 'Standard half-reaction rule.' },
        ],
      ],
      [
        'bach-q-9-2',
        { es: 'Pilas galvánicas y E°_pila', en: 'Galvanic Cells & E°_cell' },
        {
          es: 'Transforman energía química en eléctrica cuando $E^\\circ_{\\text{pila}} > 0$.',
          en: 'Convert chemical energy into electrical work whenever $E^\\circ_{\\text{cell}} > 0$.',
        },
        [
          { es: 'Mayor E° actúa de cátodo.', en: 'Higher E° acts as the cathode.' },
          {
            es: '$E^\\circ_{\\text{pila}} = E^\\circ_{\\text{cátodo}} - E^\\circ_{\\text{ánodo}}$.',
            en: '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.',
          },
          { es: '$\\Delta G^\\circ = -n \\cdot F \\cdot E^\\circ_{\\text{pila}}$.', en: '$\\Delta G^\\circ = -n \\cdot F \\cdot E^\\circ_{\\text{cell}}$.' },
        ],
        [
          {
            es: 'Pila Daniell: Cu (+0.34 V) y Zn (−0.76 V).',
            en: 'Daniell cell: Cu (+0.34 V) and Zn (−0.76 V).',
          },
          [
            {
              es: 'E° = 0.34 − (−0.76) = +1.10 V.',
              en: 'E° = 0.34 − (−0.76) = +1.10 V.',
            },
          ],
          { es: '+1.10 V', en: '+1.10 V' },
        ],
        {
          es: 'E^\\circ_{\\text{pila}} = E^\\circ_{\\text{cát}} - E^\\circ_{\\text{án}} \\quad|\\quad \\Delta G^\\circ = -nFE^\\circ',
          en: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}} \\quad|\\quad \\Delta G^\\circ = -nFE^\\circ',
        },
        'ohm_slider',
        [
          {
            es: 'Los electrones circulan externamente:',
            en: 'Electrons flow through the external wire:',
          },
          [
            { es: 'Ánodo → Cátodo', en: 'Anode → Cathode' },
            { es: 'Cátodo → Ánodo', en: 'Cathode → Anode' },
            { es: 'Por puente salino', en: 'Through the salt bridge' },
          ],
          0,
          {
            es: 'Salen del ánodo hacia el cátodo.',
            en: 'They leave the anode toward the cathode.',
          },
        ],
        [
          {
            es: 'Si $E^\\circ_{\\text{pila}} < 0$ el proceso es:',
            en: 'If $E^\\circ_{\\text{cell}} < 0$, the process is:',
          },
          [
            { es: 'Espontáneo', en: 'Spontaneous' },
            { es: 'No espontáneo', en: 'Non-spontaneous' },
            { es: 'Explosivo', en: 'Explosive' },
          ],
          1,
          { es: 'ΔG° > 0.', en: 'ΔG° > 0.' },
        ],
      ],
      [
        'bach-q-9-3',
        { es: 'Electrólisis y leyes de Faraday', en: 'Electrolysis & Faraday’s Laws' },
        {
          es: 'Relaciona intensidad de corriente I y tiempo t con masa depositada.',
          en: 'Relates electric current I and time t to deposited mass.',
        },
        [
          {
            es: '$Q = I \\cdot t$; $n_e = Q / F$ ($F = 96\\,485\\text{ C/mol}$).',
            en: '$Q = I \\cdot t$; $n_e = Q / F$ ($F = 96\\,485\\text{ C/mol}$).',
          },
          { es: '$m = (M \\cdot I \\cdot t) / (z \\cdot F)$.', en: '$m = (M \\cdot I \\cdot t) / (z \\cdot F)$.' },
          {
            es: 'En cuba electrolítica el ánodo es + y el cátodo −.',
            en: 'In an electrolytic cell, the anode is + and the cathode is −.',
          },
        ],
        [
          {
            es: 'Masa de Cu (M=63.5, z=2) con 1 F.',
            en: 'Mass of Cu (M = 63.5, z = 2) with 1 F.',
          },
          [{ es: '63.5 / 2 = 31.75 g.', en: '63.5 / 2 = 31.75 g.' }],
          { es: '31.75 g Cu', en: '31.75 g Cu' },
        ],
        {
          es: 'm = \\frac{M \\cdot I \\cdot t}{z \\cdot F} \\quad|\\quad F = 96\\,485\\,\\mathrm{C/mol}',
          en: 'm = \\frac{M \\cdot I \\cdot t}{z \\cdot F} \\quad|\\quad F = 96\\,485\\,\\mathrm{C/mol}',
        },
        'ohm_slider',
        [
          { es: '1 Faraday equivale a:', en: '1 Faraday corresponds to:' },
          [
            { es: '1 mol e⁻', en: '1 mol e⁻' },
            { es: '2 mol e⁻', en: '2 mol e⁻' },
            { es: '1 A', en: '1 A' },
          ],
          0,
          { es: 'Carga de 1 mol de electrones.', en: 'Electric charge of 1 mole of electrons.' },
        ],
        [
          {
            es: 'Duplicando el tiempo a igual I, m:',
            en: 'Doubling time at constant current I causes m to:',
          },
          [{ es: '×2', en: '×2' }, { es: '÷2', en: '÷2' }, { es: 'Igual', en: 'Stay equal' }],
          0,
          { es: 'm ∝ I·t.', en: 'm ∝ I·t.' },
        ],
      ],
    ],
  ],
  [
    'bach-q-t10',
    { es: '2º Bach · Química Orgánica (EBAU)', en: 'High School · Organic Chemistry' },
    {
      es: '10. Formulación Orgánica, Isomería y Reacciones',
      en: '10. Organic Nomenclature, Isomerism & Reactions',
    },
    {
      es: 'Prioridad IUPAC, isomería estructural/óptica, Markovnikov, Saytzeff y polímeros.',
      en: 'IUPAC priority, structural/optical isomerism, Markovnikov, Zaitsev, and polymers.',
    },
    'chemistry',
    [
      [
        'bach-q-10-1',
        {
          es: 'Nomenclatura IUPAC y grupos funcionales',
          en: 'IUPAC Nomenclature & Functional Groups',
        },
        {
          es: 'Jerarquía de funciones para nombrar cualquier compuesto orgánico.',
          en: 'Priority hierarchy of functional groups to name any organic compound.',
        },
        [
          { es: '–COOH > –COOR > –CHO > –CO– > –OH > –NH₂.', en: '–COOH > –COOR > –CHO > –CO– > –OH > –NH₂.' },
          { es: 'Secundarios van como prefijos.', en: 'Lower-priority groups appear as prefixes.' },
          { es: 'Cada C siempre forma 4 enlaces.', en: 'Each carbon always forms 4 bonds.' },
        ],
        [
          { es: 'Nombra CH₃–CH(OH)–COOH.', en: 'Name CH₃–CH(OH)–COOH.' },
          [
            {
              es: 'Ácido de 3 C con –OH en C2.',
              en: '3-carbon carboxylic acid with –OH at C2.',
            },
          ],
          { es: 'Ácido 2-hidroxipropanoico', en: '2-hydroxypropanoic acid' },
        ],
        {
          es: '\\mathrm{-COOH} > \\mathrm{-COOR} > \\mathrm{-CHO} > \\mathrm{-CO-} > \\mathrm{-OH} > \\mathrm{-NH_2}',
          en: '\\mathrm{-COOH} > \\mathrm{-COOR} > \\mathrm{-CHO} > \\mathrm{-CO-} > \\mathrm{-OH} > \\mathrm{-NH_2}',
        },
        'atom_builder',
        [
          { es: 'Prioridad mayor:', en: 'Higher priority group:' },
          [
            { es: 'Aldehído', en: 'Aldehyde' },
            { es: 'Alcohol', en: 'Alcohol' },
            { es: 'Iguales', en: 'Equal' },
          ],
          0,
          { es: '–CHO precede a –OH.', en: '–CHO takes priority over –OH.' },
        ],
        [
          { es: 'Nombre de CH₃–CO–CH₃:', en: 'IUPAC name of CH₃–CO–CH₃:' },
          [
            { es: 'Propanal', en: 'Propanal' },
            { es: 'Propanona', en: 'Propanone' },
            { es: 'Propanol', en: 'Propanol' },
          ],
          1,
          { es: 'Cetona de 3 carbonos.', en: '3-carbon ketone.' },
        ],
      ],
      [
        'bach-q-10-2',
        {
          es: 'Isomería constitucional, geométrica y óptica',
          en: 'Constitutional, Geometric & Optical Isomerism',
        },
        {
          es: 'Distingue isómeros de cadena, posición, función, cis/trans y enantiómeros.',
          en: 'Distinguishes chain, position, functional, cis/trans isomers, and enantiomers.',
        },
        [
          {
            es: 'Función: igual fórmula, distinto grupo (aldehído vs cetona).',
            en: 'Functional: same formula, different functional group (aldehyde vs. ketone).',
          },
          {
            es: 'Geométrica: C=C con dos grupos distintos en cada C.',
            en: 'Geometric: C=C with two different groups on each carbon.',
          },
          {
            es: 'Óptica: carbono quiral C* con 4 sustituyentes diferentes.',
            en: 'Optical: chiral carbon C* bonded to 4 different substituents.',
          },
        ],
        [
          {
            es: '¿Tiene but-2-eno isomería cis/trans?',
            en: 'Does but-2-ene exhibit cis/trans isomerism?',
          },
          [
            {
              es: 'Sí: H y CH₃ en cada C del doble enlace.',
              en: 'Yes: each double-bond C carries H and CH₃.',
            },
          ],
          { es: 'Sí (cis y trans)', en: 'Yes (cis and trans)' },
        ],
        {
          es: '\\text{Carbono quiral } C^* = 4\\text{ sustituyentes distintos}',
          en: '\\text{Chiral carbon } C^* = 4\\text{ distinct substituents}',
        },
        'atom_builder',
        [
          { es: 'Propanal y propanona son isómeros de:', en: 'Propanal and propanone are:' },
          [
            { es: 'Cadena', en: 'Chain isomers' },
            { es: 'Función', en: 'Functional group isomers' },
            { es: 'Posición', en: 'Position isomers' },
          ],
          1,
          { es: 'Aldehído vs cetona.', en: 'Aldehyde vs. ketone.' },
        ],
        [
          { es: 'Requisito de carbono quiral:', en: 'Requirement for a chiral carbon:' },
          [
            { es: '4 grupos distintos', en: '4 different groups' },
            { es: 'Doble enlace', en: 'A double bond' },
            { es: 'Oxígeno', en: 'An oxygen atom' },
          ],
          0,
          { es: 'Asimetría tetraédrica.', en: 'Tetrahedral asymmetry.' },
        ],
      ],
      [
        'bach-q-10-3',
        { es: 'Reacciones orgánicas clave', en: 'Key Organic Reactions' },
        {
          es: 'Adición (Markovnikov), eliminación (Saytzeff), sustitución y esterificación.',
          en: 'Addition (Markovnikov), elimination (Zaitsev), substitution, and esterification.',
        },
        [
          {
            es: 'Markovnikov: H entra al C=C con más H.',
            en: 'Markovnikov: H adds to the C=C carbon with more H atoms.',
          },
          {
            es: 'Saytzeff: eliminación forma el alqueno más sustituido.',
            en: 'Zaitsev: elimination yields the more substituted alkene.',
          },
          { es: 'Ácido + Alcohol ⇌ Éster + H₂O.', en: 'Acid + Alcohol ⇌ Ester + H₂O.' },
        ],
        [
          {
            es: 'Propeno + HBr (producto mayoritario).',
            en: 'Propene + HBr (major product).',
          },
          [
            {
              es: 'H al CH₂, Br al CH central ⇒ 2-bromopropano.',
              en: 'H to CH₂, Br to the middle CH ⇒ 2-bromopropane.',
            },
          ],
          { es: '2-bromopropano', en: '2-bromopropane' },
        ],
        {
          es: "\\mathrm{R-COOH} + \\mathrm{R'-OH} \\rightleftharpoons \\mathrm{R-COOR'} + \\mathrm{H_2O}",
          en: "\\mathrm{R-COOH} + \\mathrm{R'-OH} \\rightleftharpoons \\mathrm{R-COOR'} + \\mathrm{H_2O}",
        },
        'atom_builder',
        [
          { es: 'Alcohol → Alqueno + H₂O es:', en: 'Alcohol → Alkene + H₂O is:' },
          [
            { es: 'Adición', en: 'Addition' },
            { es: 'Eliminación', en: 'Elimination' },
            { es: 'Esterificación', en: 'Esterification' },
          ],
          1,
          { es: 'Deshidratación.', en: 'Dehydration.' },
        ],
        [
          {
            es: 'Ácido etanoico + etanol produce:',
            en: 'Ethanoic acid + ethanol produces:',
          },
          [
            { es: 'Etanoato de etilo + H₂O', en: 'Ethyl ethanoate + H₂O' },
            { es: 'Butano', en: 'Butane' },
            { es: 'Propanona', en: 'Propanone' },
          ],
          0,
          { es: 'Esterificación clásica.', en: 'Classic esterification.' },
        ],
      ],
    ],
  ],
];
