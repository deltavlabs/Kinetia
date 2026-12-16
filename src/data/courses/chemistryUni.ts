import type { TopicTuple } from '../syllabusBuilder';

export const CHEMISTRY_UNI: TopicTuple[] = [
  [
    'uni-c-01',
    { es: 'Química Física', en: 'Physical Chemistry' },
    {
      es: 'Tema 1: Química Cuántica y Orbitales Moleculares',
      en: 'Topic 1: Quantum Chemistry & Molecular Orbitals',
    },
    {
      es: 'Teoría de orbitales moleculares (TOM), orden de enlace, hibridación y propiedades magnéticas.',
      en: 'Molecular orbital theory (MOT), bond order, hybridization, and magnetic properties.',
    },
    'chemistry',
    [
      [
        'uni-c-01-1',
        {
          es: 'Orbitales Atómicos y Reglas de Llenado',
          en: 'Atomic Orbitals & Filling Rules',
        },
        {
          es: 'Funciones de onda radiales/angulares, apantallamiento y carga nuclear efectiva $Z_{\\text{eff}}$.',
          en: 'Radial/angular wavefunctions, shielding, and effective nuclear charge $Z_{\\text{eff}}$.',
        },
        [
          {
            es: 'Los orbitales s son esféricos, los p bilobulados y los d tetralobulados.',
            en: 's orbitals are spherical, p orbitals are dumbbell-shaped, and d orbitals are four-lobed.',
          },
          {
            es: '$Z_{\\text{eff}} = Z - S$ explica las contracciones de radio y energías de ionización.',
            en: '$Z_{\\text{eff}} = Z - S$ explains atomic radius contraction and ionization energies.',
          },
          {
            es: 'Hund maximiza el espín paralelo en orbitales degenerados.',
            en: 'Hund’s rule maximizes parallel spin across degenerate orbitals.',
          },
        ],
        [
          {
            es: 'Explica por qué la primera energía de ionización del N (2p³) supera a la del O (2p⁴).',
            en: 'Explain why the first ionization energy of N (2p³) is higher than that of O (2p⁴).',
          },
          [
            {
              es: 'N tiene subcapa 2p semillena (máxima estabilidad de intercambio).',
              en: 'N has a half-filled 2p subshell (maximum exchange stabilization).',
            },
            {
              es: 'En O, el 4º electrón debe aparearse generando repulsión electrón-electrón.',
              en: 'In O, the 4th electron must pair up, creating electron-electron repulsion.',
            },
          ],
          {
            es: 'Estabilidad semillena en N + repulsión de apareamiento en O',
            en: 'Half-filled stability in N + pairing repulsion in O',
          },
        ],
        {
          es: 'Z_{\\text{eff}} = Z - S',
          en: 'Z_{\\text{eff}} = Z - S',
        },
        'atom_builder',
        [
          {
            es: '¿Cuántos orbitales existen en el nivel n = 3?',
            en: 'How many orbitals exist in the n = 3 shell?',
          },
          [{ es: '3', en: '3' }, { es: '9 (n²)', en: '9 (n²)' }, { es: '18', en: '18' }],
          1,
          {
            es: '1 (3s) + 3 (3p) + 5 (3d) = 9 orbitales (18 electrones máx.).',
            en: '1 (3s) + 3 (3p) + 5 (3d) = 9 orbitals (18 electrons max).',
          },
        ],
        [
          {
            es: 'El principio de exclusión de Pauli prohíbe que dos electrones compartan:',
            en: 'The Pauli exclusion principle forbids two electrons from sharing:',
          },
          [
            {
              es: 'Los cuatro números cuánticos $(n, l, m_l, m_s)$',
              en: 'All four quantum numbers $(n, l, m_l, m_s)$',
            },
            { es: 'El mismo nivel n', en: 'The same shell n' },
            { es: 'El mismo espín', en: 'The same spin' },
          ],
          0,
          {
            es: 'Cada orbital aloja como máximo dos electrones de espín opuesto.',
            en: 'Each orbital holds at most two electrons with opposite spins.',
          },
        ],
      ],
      [
        'uni-c-01-2',
        {
          es: 'Teoría de Orbitales Moleculares (TOM)',
          en: 'Molecular Orbital Theory (MOT)',
        },
        {
          es: 'Combinación lineal de orbitales atómicos (CLOA), orbitales enlazantes/antienlazantes y paramagnetismo.',
          en: 'Linear combination of atomic orbitals (LCAO), bonding/antibonding orbitals, and paramagnetism.',
        },
        [
          {
            es: 'Orden de enlace $\\text{OE} = \\frac{1}{2}(n_{\\text{enlazantes}} - n_{\\text{antienlazantes}})$.',
            en: 'Bond order $\\text{BO} = \\frac{1}{2}(n_{\\text{bonding}} - n_{\\text{antibonding}})$.',
          },
          {
            es: 'Si OE = 0 (como en He₂), la molécula no es estable.',
            en: 'If BO = 0 (as in He₂), the molecule is not stable.',
          },
          {
            es: 'TOM explica el paramagnetismo del O₂ (dos electrones desapareados en π*2p).',
            en: 'MO theory explains why O₂ is paramagnetic (two unpaired electrons in π*2p).',
          },
        ],
        [
          {
            es: 'Calcula el orden de enlace del N₂ (10 electrones de valencia: σ2s² σ*2s² π2p⁴ σ2p²).',
            en: 'Calculate the bond order of N₂ (10 valence electrons: σ2s² σ*2s² π2p⁴ σ2p²).',
          },
          [
            {
              es: 'Enlazantes = 8, antienlazantes = 2.',
              en: 'Bonding = 8, antibonding = 2.',
            },
            {
              es: 'OE = (8 − 2)/2 = 3 (triple enlace muy fuerte).',
              en: 'BO = (8 − 2)/2 = 3 (very strong triple bond).',
            },
          ],
          { es: 'OE(N₂) = 3 (diamagnético)', en: 'BO(N₂) = 3 (diamagnetic)' },
        ],
        {
          es: '\\mathrm{OE} = \\frac{1}{2}(N_e - N_a^*)',
          en: '\\mathrm{BO} = \\frac{1}{2}(N_b - N_a^*)',
        },
        'atom_builder',
        [
          {
            es: 'Según la TOM, el dioxígeno O₂ es paramagnético porque tiene:',
            en: 'According to MO theory, dioxygen O₂ is paramagnetic because it has:',
          },
          [
            {
              es: '2 electrones desapareados en orbitales π*2p',
              en: '2 unpaired electrons in π*2p orbitals',
            },
            { es: 'Enlace simple', en: 'A single bond' },
            { es: 'Carga neta +2', en: 'A net +2 charge' },
          ],
          0,
          {
            es: 'Lewis no predecía el paramagnetismo de O₂; TOM lo explica con exactitud.',
            en: 'Lewis structures failed to predict O₂ paramagnetism; MO theory explains it cleanly.',
          },
        ],
        [
          {
            es: 'Al pasar de O₂ (OE = 2) a O₂⁺ (se quita un electrón antienlazante π*), el enlace:',
            en: 'Going from O₂ (BO = 2) to O₂⁺ (removing one π* antibonding electron), the bond:',
          },
          [
            { es: 'Se debilita', en: 'Weakens' },
            {
              es: 'Se fortalece (OE = 2,5) y se acorta',
              en: 'Strengthens (BO = 2.5) and shortens',
            },
            { es: 'Se rompe', en: 'Breaks' },
          ],
          1,
          {
            es: 'Eliminar electrones antienlazantes incrementa el orden de enlace.',
            en: 'Removing antibonding electrons increases the bond order.',
          },
        ],
      ],
      [
        'uni-c-01-3',
        { es: 'Hibridación y Conjugación π', en: 'Hybridization & π Conjugation' },
        {
          es: 'Geometría sp, sp², sp³ y deslocalización electrónica en sistemas conjugados.',
          en: 'sp, sp², sp³ geometry and electron delocalization in conjugated systems.',
        },
        [
          {
            es: 'sp³ (109,5° tetraédrica), sp² (120° trigonal plana), sp (180° lineal).',
            en: 'sp³ (109.5° tetrahedral), sp² (120° trigonal planar), sp (180° linear).',
          },
          {
            es: 'En el benceno C₆H₆ los 6 electrones π se deslocalizan en un anillo aromático (regla de Hückel 4n+2).',
            en: 'In benzene C₆H₆, the 6 π electrons delocalize across an aromatic ring (Hückel 4n+2 rule).',
          },
          {
            es: 'La conjugación reduce la brecha HOMO-LUMO y desplaza la absorción hacia el visible.',
            en: 'Conjugation narrows the HOMO-LUMO gap and shifts absorption toward visible light.',
          },
        ],
        [
          {
            es: '¿Es aromático el ciclopentadienuro C₅H₅⁻?',
            en: 'Is the cyclopentadienyl anion C₅H₅⁻ aromatic?',
          },
          [
            {
              es: 'Anillo plano, conjugado y cíclico con 6 electrones π.',
              en: 'Planar, cyclic, conjugated ring with 6 π electrons.',
            },
            {
              es: '4n + 2 = 6 se cumple para n = 1 ⇒ aromático.',
              en: '4n + 2 = 6 holds for n = 1 ⇒ aromatic.',
            },
          ],
          {
            es: 'Sí, cumple la regla de Hückel (6 e⁻ π)',
            en: 'Yes, it satisfies Hückel’s rule (6 π e⁻)',
          },
        ],
        {
          es: '\\text{Regla de Hückel: } 4n + 2\\text{ electrones }\\pi',
          en: '\\text{Hückel Rule: } 4n + 2\\;\\pi\\text{ electrons}',
        },
        'atom_builder',
        [
          {
            es: '¿Qué hibridación tienen los carbonos de un alquino (−C≡C−)?',
            en: 'What hybridization do the carbons in an alkyne (−C≡C−) have?',
          },
          [{ es: 'sp³', en: 'sp³' }, { es: 'sp²', en: 'sp²' }, { es: 'sp', en: 'sp' }],
          2,
          {
            es: 'Un enlace σ y dos π corresponden a hibridación lineal sp.',
            en: 'One σ bond and two π bonds correspond to linear sp hybridization.',
          },
        ],
        [
          {
            es: 'Todos los enlaces C−C del benceno tienen la misma longitud debido a:',
            en: 'All C−C bonds in benzene have identical length due to:',
          },
          [
            {
              es: 'Deslocalización resonante de electrones π',
              en: 'Resonance delocalization of π electrons',
            },
            { es: 'Hibridación sp³', en: 'sp³ hybridization' },
            { es: 'Enlace iónico', en: 'Ionic bonding' },
          ],
          0,
          {
            es: 'Tienen un orden de enlace intermedio de 1,5.',
            en: 'They have an intermediate bond order of 1.5.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-02',
    { es: 'Química Física', en: 'Physical Chemistry' },
    {
      es: 'Tema 2: Termoquímica y Energía Libre de Gibbs',
      en: 'Topic 2: Thermochemistry & Gibbs Free Energy',
    },
    {
      es: 'Ley de Kirchhoff, espontaneidad, potencial químico y ecuación de Clausius-Clapeyron.',
      en: 'Kirchhoff’s law, spontaneity, chemical potential, and the Clausius-Clapeyron equation.',
    },
    'thermo',
    [
      [
        'uni-c-02-1',
        {
          es: 'Entalpía de Reacción y Ley de Kirchhoff',
          en: 'Reaction Enthalpy & Kirchhoff’s Law',
        },
        {
          es: 'Dependencia de ΔH° con la temperatura y energías de enlace.',
          en: 'Temperature dependence of ΔH° and bond dissociation energies.',
        },
        [
          {
            es: '$\\Delta H^\\circ_r = \\sum \\nu \\Delta H^\\circ_f(\\text{prod}) - \\sum \\nu \\Delta H^\\circ_f(\\text{react})$.',
            en: '$\\Delta H^\\circ_r = \\sum \\nu \\Delta H^\\circ_f(\\text{prod}) - \\sum \\nu \\Delta H^\\circ_f(\\text{react})$.',
          },
          {
            es: 'Ley de Kirchhoff: $\\Delta H(T_2) = \\Delta H(T_1) + \\int_{T_1}^{T_2} \\Delta C_p\\,dT$.',
            en: 'Kirchhoff’s law: $\\Delta H(T_2) = \\Delta H(T_1) + \\int_{T_1}^{T_2} \\Delta C_p\\,dT$.',
          },
          {
            es: 'A volumen constante se mide ΔU (bomba calorimétrica): $\\Delta H = \\Delta U + \\Delta n_g RT$.',
            en: 'At constant volume, ΔU is measured (bomb calorimeter): $\\Delta H = \\Delta U + \\Delta n_g RT$.',
          },
        ],
        [
          {
            es: 'Para N₂(g) + 3H₂(g) → 2NH₃(g), calcula ΔH − ΔU a 300 K.',
            en: 'For N₂(g) + 3H₂(g) → 2NH₃(g), compute ΔH − ΔU at 300 K.',
          },
          [
            {
              es: '$\\Delta n_g = 2 - (1 + 3) = -2\\text{ mol}$.',
              en: '$\\Delta n_g = 2 - (1 + 3) = -2\\text{ mol}$.',
            },
            {
              es: '$\\Delta H - \\Delta U = \\Delta n_g RT = (-2)(8.314)(300) \\approx -4.99\\text{ kJ/mol}$.',
              en: '$\\Delta H - \\Delta U = \\Delta n_g RT = (-2)(8.314)(300) \\approx -4.99\\text{ kJ/mol}$.',
            },
          ],
          { es: 'ΔH − ΔU ≈ −5,0 kJ/mol', en: 'ΔH − ΔU ≈ −5.0 kJ/mol' },
        ],
        {
          es: '\\Delta H = \\Delta U + \\Delta n_g RT',
          en: '\\Delta H = \\Delta U + \\Delta n_g RT',
        },
        'gas_piston',
        [
          {
            es: 'En una bomba calorimétrica rígida (V = cte), el calor medido equivale a:',
            en: 'In a rigid bomb calorimeter (constant V), the heat measured equals:',
          },
          [{ es: 'ΔH', en: 'ΔH' }, { es: 'ΔU', en: 'ΔU' }, { es: 'ΔG', en: 'ΔG' }],
          1,
          {
            es: 'Sin trabajo PΔV, $Q_v = \\Delta U$.',
            en: 'With no PΔV work, $Q_v = \\Delta U$.',
          },
        ],
        [
          {
            es: 'La ley de Kirchhoff permite calcular ΔH a otra temperatura conociendo:',
            en: 'Kirchhoff’s law gives ΔH at a different temperature when we know:',
          },
          [
            { es: '$\\Delta C_p$ de la reacción', en: '$\\Delta C_p$ of the reaction' },
            { es: 'Solo el volumen', en: 'Only the volume' },
            { es: 'La constante de Planck', en: 'Planck’s constant' },
          ],
          0,
          {
            es: 'Integra la diferencia de capacidades caloríficas entre T₁ y T₂.',
            en: 'It integrates the heat capacity difference between T₁ and T₂.',
          },
        ],
      ],
      [
        'uni-c-02-2',
        {
          es: 'Energía Libre de Gibbs y Equilibrio',
          en: 'Gibbs Free Energy & Equilibrium',
        },
        {
          es: 'Relación fundamental ΔG° = −RT ln K y criterio de espontaneidad.',
          en: 'Fundamental relation ΔG° = −RT ln K and the spontaneity criterion.',
        },
        [
          {
            es: 'ΔG = ΔG° + RT ln Q; en el equilibrio ΔG = 0 ⇒ ΔG° = −RT ln K.',
            en: 'ΔG = ΔG° + RT ln Q; at equilibrium ΔG = 0 ⇒ ΔG° = −RT ln K.',
          },
          {
            es: 'Si Q < K ⇒ ΔG < 0 (avanza hacia productos).',
            en: 'If Q < K ⇒ ΔG < 0 (proceeds toward products).',
          },
          {
            es: 'Ecuación de van ’t Hoff: ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁).',
            en: 'Van ’t Hoff equation: ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁).',
          },
        ],
        [
          {
            es: 'Si ΔG° = −5,71 kJ/mol a 298 K, calcula K.',
            en: 'If ΔG° = −5.71 kJ/mol at 298 K, calculate K.',
          },
          [
            {
              es: 'ln K = −ΔG°/(RT) = 5710 / (8,314·298) ≈ 2,305.',
              en: 'ln K = −ΔG°/(RT) = 5710 / (8.314 × 298) ≈ 2.305.',
            },
            {
              es: 'K = e^(2,305) ≈ 10.',
              en: 'K = e^(2.305) ≈ 10.',
            },
          ],
          { es: 'K ≈ 10', en: 'K ≈ 10' },
        ],
        {
          es: '\\Delta G^\\circ = -RT\\ln K \\;;\\; \\Delta G = \\Delta G^\\circ + RT\\ln Q',
          en: '\\Delta G^\\circ = -RT\\ln K \\;;\\; \\Delta G = \\Delta G^\\circ + RT\\ln Q',
        },
        'gas_piston',
        [
          {
            es: 'Si ΔG° = 0 a una temperatura T, la constante de equilibrio K vale:',
            en: 'If ΔG° = 0 at temperature T, the equilibrium constant K equals:',
          },
          [{ es: '0', en: '0' }, { es: '1', en: '1' }, { es: '∞', en: '∞' }],
          1,
          { es: 'ln(1) = 0 ⇒ ΔG° = 0.', en: 'ln(1) = 0 ⇒ ΔG° = 0.' },
        ],
        [
          {
            es: 'Según van ’t Hoff, en una reacción exotérmica (ΔH° < 0), subir T hace que K:',
            en: 'By van ’t Hoff, in an exothermic reaction (ΔH° < 0), raising T causes K to:',
          },
          [
            { es: 'Aumente', en: 'Increase' },
            { es: 'Disminuya', en: 'Decrease' },
            { es: 'No varíe', en: 'Stay constant' },
          ],
          1,
          {
            es: 'Concuerda cuantitativamente con el principio de Le Chatelier.',
            en: 'Agrees quantitatively with Le Chatelier’s principle.',
          },
        ],
      ],
      [
        'uni-c-02-3',
        {
          es: 'Equilibrio de Fases y Clausius-Clapeyron',
          en: 'Phase Equilibria & Clausius-Clapeyron',
        },
        {
          es: 'Diagramas de fases, regla de las fases de Gibbs y presión de vapor.',
          en: 'Phase diagrams, Gibbs phase rule, and vapor pressure.',
        },
        [
          {
            es: 'Regla de las fases: F = C − P + 2 (grados de libertad).',
            en: 'Phase rule: F = C − P + 2 (degrees of freedom).',
          },
          {
            es: 'Clausius-Clapeyron: $\\ln(P_2/P_1) = -(\\Delta H_{\\text{vap}}/R)(1/T_2 - 1/T_1)$.',
            en: 'Clausius-Clapeyron: $\\ln(P_2/P_1) = -(\\Delta H_{\\text{vap}}/R)(1/T_2 - 1/T_1)$.',
          },
          {
            es: 'En el punto triple coexisten sólido, líquido y gas (F = 0).',
            en: 'At the triple point, solid, liquid, and gas coexist (F = 0).',
          },
        ],
        [
          {
            es: '¿Cuántos grados de libertad tiene el agua pura en equilibrio líquido-vapor?',
            en: 'How many degrees of freedom does pure water have in liquid-vapor equilibrium?',
          },
          [
            { es: 'C = 1 componente, P = 2 fases.', en: 'C = 1 component, P = 2 phases.' },
            {
              es: 'F = 1 − 2 + 2 = 1 (fijada T, queda fija $P_{\\text{vap}}$).',
              en: 'F = 1 − 2 + 2 = 1 (fixing T fixes $P_{\\text{vap}}$).',
            },
          ],
          { es: 'F = 1 grado de libertad', en: 'F = 1 degree of freedom' },
        ],
        {
          es: '\\ln\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)',
          en: '\\ln\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)',
        },
        'gas_piston',
        [
          {
            es: 'En el punto triple de una sustancia pura (C=1, P=3), F vale:',
            en: 'At the triple point of a pure substance (C = 1, P = 3), F equals:',
          },
          [{ es: '0 (T y P únicos)', en: '0 (unique T and P)' }, { es: '1', en: '1' }, { es: '2', en: '2' }],
          0,
          {
            es: 'Es un punto invariante en el diagrama P-T.',
            en: 'It is an invariant point on the P-T phase diagram.',
          },
        ],
        [
          {
            es: 'Por encima de la temperatura crítica $T_c$, un gas:',
            en: 'Above the critical temperature $T_c$, a gas:',
          },
          [
            {
              es: 'No puede licuarse por compresión',
              en: 'Cannot be liquefied by compression alone',
            },
            { es: 'Se solidifica al instante', en: 'Solidifies instantaneously' },
            { es: 'Tiene presión cero', en: 'Has zero pressure' },
          ],
          0,
          {
            es: 'Se forma un fluido supercrítico sin distinción líquido/gas.',
            en: 'A supercritical fluid forms with no distinct liquid/gas boundary.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-03',
    { es: 'Cinética Química', en: 'Chemical Kinetics' },
    {
      es: 'Tema 3: Cinética Química, Mecanismos y Catálisis',
      en: 'Topic 3: Chemical Kinetics, Mechanisms & Catalysis',
    },
    {
      es: 'Leyes integradas de orden 0, 1 y 2, Arrhenius, aproximación del estado estacionario y Michaelis-Menten.',
      en: 'Integrated rate laws of orders 0, 1, and 2, Arrhenius, steady-state approximation, and Michaelis-Menten.',
    },
    'chemistry',
    [
      [
        'uni-c-03-1',
        {
          es: 'Leyes Integradas y Tiempo de Vida Media',
          en: 'Integrated Rate Laws & Half-Life',
        },
        {
          es: 'Determinación experimental del orden de reacción y vida media t₁/₂.',
          en: 'Experimental determination of reaction order and half-life t₁/₂.',
        },
        [
          {
            es: 'Orden 1: ln[A] = ln[A]₀ − kt ⇒ t₁/₂ = ln(2)/k (independiente de [A]₀).',
            en: '1st order: ln[A] = ln[A]₀ − kt ⇒ t₁/₂ = ln(2)/k (independent of [A]₀).',
          },
          {
            es: 'Orden 2: 1/[A] = 1/[A]₀ + kt ⇒ t₁/₂ = 1/(k[A]₀).',
            en: '2nd order: 1/[A] = 1/[A]₀ + kt ⇒ t₁/₂ = 1/(k[A]₀).',
          },
          {
            es: 'Orden 0: [A] = [A]₀ − kt.',
            en: '0th order: [A] = [A]₀ − kt.',
          },
        ],
        [
          {
            es: 'Una descomposición de 1º orden tiene k = 0,0693 s⁻¹. Halla t₁/₂.',
            en: 'A first-order decomposition has k = 0.0693 s⁻¹. Find t₁/₂.',
          },
          [
            {
              es: 't₁/₂ = 0,693 / 0,0693 = 10 s.',
              en: 't₁/₂ = 0.693 / 0.0693 = 10 s.',
            },
          ],
          { es: 't₁/₂ = 10 s', en: 't₁/₂ = 10 s' },
        ],
        {
          es: '\\text{Orden 1: } [A] = [A]_0 e^{-kt} \\;;\\; t_{1/2} = \\frac{\\ln 2}{k}',
          en: '\\text{Order 1: } [A] = [A]_0 e^{-kt} \\;;\\; t_{1/2} = \\frac{\\ln 2}{k}',
        },
        'slope_tangent',
        [
          {
            es: 'Si graficar 1/[A] frente al tiempo da una recta, el orden es:',
            en: 'If plotting 1/[A] versus time yields a straight line, the reaction order is:',
          },
          [{ es: '0', en: '0' }, { es: '1', en: '1' }, { es: '2', en: '2' }],
          2,
          {
            es: 'La forma integrada 1/[A] = 1/[A]₀ + kt es lineal en t.',
            en: 'The integrated law 1/[A] = 1/[A]₀ + kt is linear in t.',
          },
        ],
        [
          {
            es: 'En una reacción de 1º orden, tras 3 vidas medias queda de reactivo:',
            en: 'In a first-order reaction, after 3 half-lives the remaining reactant fraction is:',
          },
          [
            { es: '1/3', en: '1/3' },
            { es: '1/8 (12,5 %)', en: '1/8 (12.5%)' },
            { es: '1/6', en: '1/6' },
          ],
          1,
          { es: '(1/2)³ = 1/8.', en: '(1/2)³ = 1/8.' },
        ],
      ],
      [
        'uni-c-03-2',
        {
          es: 'Ecuación de Arrhenius y Teoría de Colisiones',
          en: 'Arrhenius Equation & Collision Theory',
        },
        {
          es: 'Energía de activación $E_a$, factor preexponencial A y estado de transición.',
          en: 'Activation energy $E_a$, pre-exponential factor A, and transition-state theory.',
        },
        [
          {
            es: '$k = A \\cdot e^{-E_a / (RT)} \\Rightarrow \\ln k = \\ln A - (E_a/R)(1/T)$.',
            en: '$k = A \\cdot e^{-E_a / (RT)} \\Rightarrow \\ln k = \\ln A - (E_a/R)(1/T)$.',
          },
          {
            es: 'La pendiente de $\\ln k$ frente a $1/T$ es $-E_a / R$.',
            en: 'The slope of $\\ln k$ versus $1/T$ equals $-E_a / R$.',
          },
          {
            es: 'Un catalizador ofrece un camino alternativo con menor $E_a$ sin alterar ΔG° ni K.',
            en: 'A catalyst provides an alternative pathway with lower $E_a$ without altering ΔG° or K.',
          },
        ],
        [
          {
            es: 'Si la pendiente de ln k vs 1/T es −6000 K, calcula $E_a$.',
            en: 'If the slope of ln k vs. 1/T is −6000 K, calculate $E_a$.',
          },
          [
            {
              es: '$-E_a / R = -6000 \\Rightarrow E_a = 6000 \\cdot 8.314 \\approx 49.9\\text{ kJ/mol}$.',
              en: '$-E_a / R = -6000 \\Rightarrow E_a = 6000 \\times 8.314 \\approx 49.9\\text{ kJ/mol}$.',
            },
          ],
          { es: '$E_a \\approx 50\\text{ kJ/mol}$', en: '$E_a \\approx 50\\text{ kJ/mol}$' },
        ],
        {
          es: 'k = A \\cdot \\exp\\left(-\\frac{E_a}{RT}\\right)',
          en: 'k = A \\cdot \\exp\\left(-\\frac{E_a}{RT}\\right)',
        },
        'gas_piston',
        [
          {
            es: 'Un catalizador modifica:',
            en: 'A catalyst alters:',
          },
          [
            { es: 'La energía de activación $E_a$ y k', en: 'The activation energy $E_a$ and k' },
            { es: 'La constante de equilibrio K', en: 'The equilibrium constant K' },
            { es: 'La entalpía ΔH°', en: 'The enthalpy ΔH°' },
          ],
          0,
          {
            es: 'Acelera por igual la reacción directa e inversa sin mover el equilibrio.',
            en: 'It speeds up forward and reverse rates equally without shifting equilibrium.',
          },
        ],
        [
          {
            es: 'Al aumentar la temperatura T, la constante cinética k:',
            en: 'As temperature T increases, the rate constant k:',
          },
          [
            { es: 'Aumenta exponencialmente', en: 'Increases exponentially' },
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'Permanece fija', en: 'Remains constant' },
          ],
          0,
          {
            es: 'Crece la fracción de moléculas con energía $\\ge E_a$.',
            en: 'The fraction of molecules with energy $\\ge E_a$ grows rapidly.',
          },
        ],
      ],
      [
        'uni-c-03-3',
        {
          es: 'Mecanismos, Estado Estacionario y Enzimas',
          en: 'Mechanisms, Steady-State & Enzymes',
        },
        {
          es: 'Etapa limitante, intermedios reactivos y cinética enzimática de Michaelis-Menten.',
          en: 'Rate-determining step, reactive intermediates, and Michaelis-Menten enzyme kinetics.',
        },
        [
          {
            es: 'Aproximación del estado estacionario: d[I]/dt ≈ 0 para intermedios muy reactivos.',
            en: 'Steady-state approximation: d[I]/dt ≈ 0 for highly reactive intermediates.',
          },
          {
            es: 'Michaelis-Menten: $v = V_{\\max}[S] / (K_m + [S])$.',
            en: 'Michaelis-Menten: $v = V_{\\max}[S] / (K_m + [S])$.',
          },
          {
            es: 'Cuando $[S] = K_m$, la velocidad alcanza exactamente $V_{\\max} / 2$.',
            en: 'When $[S] = K_m$, the reaction rate reaches exactly $V_{\\max} / 2$.',
          },
        ],
        [
          {
            es: 'Una enzima tiene $V_{\\max} = 100\\,\\mu\\text{M/s}$ y $K_m = 5\\text{ mM}$. Calcula v para $[S] = 15\\text{ mM}$.',
            en: 'An enzyme has $V_{\\max} = 100\\,\\mu\\text{M/s}$ and $K_m = 5\\text{ mM}$. Find v at $[S] = 15\\text{ mM}$.',
          },
          [
            {
              es: 'v = 100 · 15 / (5 + 15) = 1500 / 20 = 75 μM/s.',
              en: 'v = 100 × 15 / (5 + 15) = 1500 / 20 = 75 μM/s.',
            },
          ],
          { es: 'v = 75 μM/s', en: 'v = 75 μM/s' },
        ],
        {
          es: 'v = \\frac{V_{\\max}[S]}{K_m + [S]}',
          en: 'v = \\frac{V_{\\max}[S]}{K_m + [S]}',
        },
        'slope_tangent',
        [
          {
            es: 'A concentraciones saturantes ($[S] \\gg K_m$), la cinética enzimática se comporta como:',
            en: 'At saturating substrate concentrations ($[S] \\gg K_m$), enzyme kinetics behaves as:',
          },
          [
            { es: 'Orden 0 ($v \\approx V_{\\max}$)', en: 'Zero order ($v \\approx V_{\\max}$)' },
            { es: 'Orden 2', en: 'Second order' },
            { es: 'Velocidad nula', en: 'Zero velocity' },
          ],
          0,
          {
            es: 'Todos los centros activos están ocupados.',
            en: 'All enzyme active sites are saturated.',
          },
        ],
        [
          {
            es: 'Un valor bajo de $K_m$ indica respecto al sustrato:',
            en: 'A low $K_m$ value indicates, with respect to the substrate:',
          },
          [
            { es: 'Alta afinidad enzima-sustrato', en: 'High enzyme-substrate affinity' },
            { es: 'Baja afinidad', en: 'Low affinity' },
            { es: 'Inhibición irreversible', en: 'Irreversible inhibition' },
          ],
          0,
          {
            es: 'Se requiere poca concentración de sustrato para alcanzar $V_{\\max}/2$.',
            en: 'A small substrate concentration suffices to reach half-maximal velocity.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-04',
    { es: 'Equilibrio Avanzado', en: 'Advanced Equilibrium' },
    {
      es: 'Tema 4: Equilibrios Ácido-Base, Tampones y Solubilidad',
      en: 'Topic 4: Acid-Base Equilibria, Buffers & Solubility',
    },
    {
      es: 'Ecuación de Henderson-Hasselbalch, curvas de valoración, $K_{\\text{ps}}$ y precipitación selectiva.',
      en: 'Henderson-Hasselbalch equation, titration curves, $K_{\\text{sp}}$, and selective precipitation.',
    },
    'chemistry',
    [
      [
        'uni-c-04-1',
        {
          es: 'Disoluciones Reguladoras (Tampones)',
          en: 'Buffer Solutions',
        },
        {
          es: 'Diseño de buffers con Henderson-Hasselbalch y capacidad amortiguadora.',
          en: 'Designing buffers with Henderson-Hasselbalch and buffer capacity.',
        },
        [
          {
            es: '$\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A}^-]/[\\mathrm{HA}])$.',
            en: '$\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A}^-]/[\\mathrm{HA}])$.',
          },
          {
            es: 'La máxima capacidad tamponadora ocurre cuando $[\\mathrm{A}^-] = [\\mathrm{HA}]$ ($\\mathrm{pH} = \\mathrm{p}K_a$).',
            en: 'Maximum buffering capacity occurs when $[\\mathrm{A}^-] = [\\mathrm{HA}]$ ($\\mathrm{pH} = \\mathrm{p}K_a$).',
          },
          {
            es: 'Rango útil de un tampón: $\\mathrm{p}K_a \\pm 1$.',
            en: 'Effective buffer range: $\\mathrm{p}K_a \\pm 1$.',
          },
        ],
        [
          {
            es: 'Calcula el pH de un tampón con [CH₃COOH] = 0,2 M y [CH₃COO⁻] = 0,4 M ($\\mathrm{p}K_a = 4.76$).',
            en: 'Calculate the pH of a buffer with [CH₃COOH] = 0.2 M and [CH₃COO⁻] = 0.4 M ($\\mathrm{p}K_a = 4.76$).',
          },
          [
            {
              es: 'pH = 4,76 + log(0,4 / 0,2) = 4,76 + 0,30 = 5,06.',
              en: 'pH = 4.76 + log(0.4 / 0.2) = 4.76 + 0.30 = 5.06.',
            },
          ],
          { es: 'pH = 5,06', en: 'pH = 5.06' },
        ],
        {
          es: '\\mathrm{pH} = \\mathrm{p}K_a + \\log\\left(\\frac{[\\text{Base}]}{[\\text{Ácido}]}\\right)',
          en: '\\mathrm{pH} = \\mathrm{p}K_a + \\log\\left(\\frac{[\\text{Base}]}{[\\text{Acid}]}\\right)',
        },
        'ph_scale',
        [
          {
            es: 'Para preparar un tampón a pH = 7,2 conviene elegir un ácido con $\\mathrm{p}K_a$ próximo a:',
            en: 'To prepare a buffer at pH = 7.2, pick an acid with $\\mathrm{p}K_a$ close to:',
          },
          [{ es: '2,0', en: '2.0' }, { es: '7,2', en: '7.2' }, { es: '11,5', en: '11.5' }],
          1,
          {
            es: 'El tampón es más eficaz alrededor de $\\mathrm{pH} = \\mathrm{p}K_a$.',
            en: 'A buffer is most effective centered at $\\mathrm{pH} = \\mathrm{p}K_a$.',
          },
        ],
        [
          {
            es: 'En la semivaloración de un ácido débil con base fuerte se cumple:',
            en: 'At the half-equivalence point of titrating a weak acid with a strong base:',
          },
          [
            { es: 'pH = 7', en: 'pH = 7' },
            { es: '$\\mathrm{pH} = \\mathrm{p}K_a$', en: '$\\mathrm{pH} = \\mathrm{p}K_a$' },
            { es: 'pH = 14', en: 'pH = 14' },
          ],
          1,
          {
            es: 'Al neutralizar la mitad del ácido, [A⁻] = [HA] ⇒ log(1) = 0.',
            en: 'Halfway to equivalence, [A⁻] = [HA] ⇒ log(1) = 0.',
          },
        ],
      ],
      [
        'uni-c-04-2',
        {
          es: 'Curvas de Valoración y Ácidos Polipróticos',
          en: 'Titration Curves & Polyprotic Acids',
        },
        {
          es: 'Punto de equivalencia, hidrólisis de sales y especies predominantes según el pH.',
          en: 'Equivalence point, salt hydrolysis, and predominant species as a function of pH.',
        },
        [
          {
            es: 'Valoración ácido débil + base fuerte: punto de equivalencia básico (pH > 7) por hidrólisis de A⁻.',
            en: 'Weak acid + strong base titration: basic equivalence point (pH > 7) due to A⁻ hydrolysis.',
          },
          {
            es: 'Valoración base débil + ácido fuerte: punto de equivalencia ácido (pH < 7).',
            en: 'Weak base + strong acid titration: acidic equivalence point (pH < 7).',
          },
          {
            es: 'Ácidos polipróticos (H₃PO₄) presentan múltiples saltos según $\\mathrm{p}K_{a1}, \\mathrm{p}K_{a2}, \\mathrm{p}K_{a3}$.',
            en: 'Polyprotic acids (H₃PO₄) show multiple equivalence breaks governed by $\\mathrm{p}K_{a1}, \\mathrm{p}K_{a2}, \\mathrm{p}K_{a3}$.',
          },
        ],
        [
          {
            es: '¿Qué indicador elegirías para valorar CH₃COOH con NaOH ($\\mathrm{pH}_{\\text{eq}} \\approx 8.7$)?',
            en: 'Which indicator would you pick to titrate CH₃COOH with NaOH ($\\mathrm{pH}_{\\text{eq}} \\approx 8.7$)?',
          },
          [
            {
              es: 'El viraje debe coincidir con el salto brusco alrededor de 8,7.',
              en: 'Its color transition must fall inside the steep rise around pH 8.7.',
            },
            {
              es: 'Fenolftaleína (viraje 8,2–10,0) es ideal; naranja de metilo (3,1–4,4) no sirve.',
              en: 'Phenolphthalein (8.2–10.0) is ideal; methyl orange (3.1–4.4) is unsuitable.',
            },
          ],
          { es: 'Fenolftaleína', en: 'Phenolphthalein' },
        ],
        {
          es: 'K_a \\cdot K_b = K_w = 10^{-14} \\; (25^\\circ\\mathrm{C})',
          en: 'K_a \\cdot K_b = K_w = 10^{-14} \\; (25^\\circ\\mathrm{C})',
        },
        'ph_scale',
        [
          {
            es: 'El pH en el punto de equivalencia de NH₃ (base débil) valorado con HCl (ácido fuerte) es:',
            en: 'The equivalence-point pH of NH₃ (weak base) titrated with HCl (strong acid) is:',
          },
          [{ es: '< 7', en: '< 7' }, { es: '= 7', en: '= 7' }, { es: '> 7', en: '> 7' }],
          0,
          {
            es: 'Se forma NH₄⁺ que cede protones al agua acidificando el medio.',
            en: 'NH₄⁺ forms and donates protons to water, making the solution acidic.',
          },
        ],
        [
          {
            es: 'Si $\\mathrm{p}K_a(\\mathrm{HA}) = 4.8$, el $\\mathrm{p}K_b$ de su base conjugada A⁻ a 25 °C es:',
            en: 'If $\\mathrm{p}K_a(\\mathrm{HA}) = 4.8$, the $\\mathrm{p}K_b$ of its conjugate base A⁻ at 25 °C is:',
          },
          [{ es: '9,2', en: '9.2' }, { es: '4,8', en: '4.8' }, { es: '14', en: '14' }],
          0,
          {
            es: '$\\mathrm{p}K_a + \\mathrm{p}K_b = 14 \\Rightarrow 14 - 4.8 = 9.2$.',
            en: '$\\mathrm{p}K_a + \\mathrm{p}K_b = 14 \\Rightarrow 14 - 4.8 = 9.2$.',
          },
        ],
      ],
      [
        'uni-c-04-3',
        {
          es: 'Producto de Solubilidad y Efecto del Ion Común',
          en: 'Solubility Product & Common-Ion Effect',
        },
        {
          es: 'Equilibrios heterogéneos, precipitación fraccionada y solubilidad dependiente del pH.',
          en: 'Heterogeneous equilibria, fractional precipitation, and pH-dependent solubility.',
        },
        [
          {
            es: 'Para $A_m B_n(s) \\rightleftharpoons m A^{n+} + n B^{m-}$: $K_{\\text{ps}} = [A^{n+}]^m [B^{m-}]^n$.',
            en: 'For $A_m B_n(s) \\rightleftharpoons m A^{n+} + n B^{m-}$: $K_{\\text{sp}} = [A^{n+}]^m [B^{m-}]^n$.',
          },
          {
            es: 'Si $Q_{\\text{ps}} > K_{\\text{ps}}$ precipita; si $Q_{\\text{ps}} < K_{\\text{ps}}$ permanece disuelto.',
            en: 'If $Q_{\\text{sp}} > K_{\\text{sp}}$, precipitation occurs; if $Q_{\\text{sp}} < K_{\\text{sp}}$, it remains dissolved.',
          },
          {
            es: 'Añadir un ion común desplaza el equilibrio hacia el sólido reduciendo la solubilidad.',
            en: 'Adding a common ion shifts equilibrium toward the solid, lowering solubility.',
          },
        ],
        [
          {
            es: 'Calcula la solubilidad molar s del AgCl ($K_{\\text{ps}} = 1.8\\times 10^{-10}$) en agua pura.',
            en: 'Find the molar solubility s of AgCl ($K_{\\text{sp}} = 1.8\\times 10^{-10}$) in pure water.',
          },
          [
            {
              es: '$K_{\\text{ps}} = s^2 \\Rightarrow s = \\sqrt{1.8\\times 10^{-10}} \\approx 1.34\\times 10^{-5}\\text{ M}$.',
              en: '$K_{\\text{sp}} = s^2 \\Rightarrow s = \\sqrt{1.8\\times 10^{-10}} \\approx 1.34\\times 10^{-5}\\text{ M}$.',
            },
          ],
          { es: 's ≈ 1,34×10⁻⁵ mol/L', en: 's ≈ 1.34×10⁻⁵ mol/L' },
        ],
        {
          es: 'K_{\\text{ps}} = [A^{n+}]^m [B^{m-}]^n',
          en: 'K_{\\text{sp}} = [A^{n+}]^m [B^{m-}]^n',
        },
        'ph_scale',
        [
          {
            es: 'Al añadir NaCl a una disolución saturada de AgCl, la solubilidad del AgCl:',
            en: 'Adding NaCl to a saturated AgCl solution causes the solubility of AgCl to:',
          },
          [
            { es: 'Aumenta', en: 'Increase' },
            { es: 'Disminuye drásticamente', en: 'Drop sharply' },
            { es: 'No cambia', en: 'Stay unchanged' },
          ],
          1,
          {
            es: 'El ion común Cl⁻ desplaza el equilibrio hacia el precipitado AgCl(s).',
            en: 'The common ion Cl⁻ shifts equilibrium toward solid AgCl(s).',
          },
        ],
        [
          {
            es: 'La solubilidad de CaCO₃ en medio ácido respecto al agua pura:',
            en: 'The solubility of CaCO₃ in acidic solution compared with pure water:',
          },
          [
            {
              es: 'Aumenta (CO₃²⁻ reacciona con H⁺)',
              en: 'Increases (CO₃²⁻ reacts with H⁺)',
            },
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'Es cero', en: 'Is zero' },
          ],
          0,
          {
            es: 'Al retirarse CO₃²⁻ como HCO₃⁻/CO₂, se disuelve más CaCO₃.',
            en: 'Removing CO₃²⁻ as HCO₃⁻/CO₂ drives more CaCO₃ to dissolve.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-05',
    { es: 'Electroquímica', en: 'Electrochemistry' },
    {
      es: 'Tema 5: Electroquímica, Nernst y Corrosión',
      en: 'Topic 5: Electrochemistry, Nernst & Corrosion',
    },
    {
      es: 'Celdas galvánicas, ecuación de Nernst, electrólisis, leyes de Faraday y baterías.',
      en: 'Galvanic cells, Nernst equation, electrolysis, Faraday’s laws, and batteries.',
    },
    'circuits',
    [
      [
        'uni-c-05-1',
        {
          es: 'Potenciales Estándar y Relación con ΔG°',
          en: 'Standard Cell Potentials & ΔG°',
        },
        {
          es: 'Ánodo (oxidación), cátodo (reducción) y espontaneidad redox.',
          en: 'Anode (oxidation), cathode (reduction), and redox spontaneity.',
        },
        [
          {
            es: '$E^\\circ_{\\text{celda}} = E^\\circ_{\\text{cátodo}} - E^\\circ_{\\text{ánodo}}$.',
            en: '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.',
          },
          {
            es: '$\\Delta G^\\circ = -n \\cdot F \\cdot E^\\circ_{\\text{celda}}$ ($F = 96485\\text{ C/mol}$).',
            en: '$\\Delta G^\\circ = -n \\cdot F \\cdot E^\\circ_{\\text{cell}}$ ($F = 96485\\text{ C/mol}$).',
          },
          {
            es: 'Reacción espontánea en condiciones estándar si $E^\\circ_{\\text{celda}} > 0$.',
            en: 'Spontaneous reaction under standard conditions when $E^\\circ_{\\text{cell}} > 0$.',
          },
        ],
        [
          {
            es: 'Calcula E° de la pila Daniell: Zn | Zn²⁺ || Cu²⁺ | Cu ($E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $E^\\circ_{\\text{Zn}} = -0.76\\text{ V}$).',
            en: 'Compute E° for the Daniell cell: Zn | Zn²⁺ || Cu²⁺ | Cu ($E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $E^\\circ_{\\text{Zn}} = -0.76\\text{ V}$).',
          },
          [
            {
              es: 'Cu²⁺ se reduce (cátodo) y Zn se oxida (ánodo).',
              en: 'Cu²⁺ is reduced (cathode) and Zn is oxidized (anode).',
            },
            {
              es: 'E° = 0,34 − (−0,76) = +1,10 V.',
              en: 'E° = 0.34 − (−0.76) = +1.10 V.',
            },
          ],
          { es: 'E° = +1,10 V', en: 'E° = +1.10 V' },
        ],
        {
          es: 'E^\\circ_{\\text{celda}} = E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}} \\;;\\; \\Delta G^\\circ = -nFE^\\circ',
          en: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}} \\;;\\; \\Delta G^\\circ = -nFE^\\circ',
        },
        'ohm_slider',
        [
          {
            es: 'En cualquier celda (galvánica o electrolítica), la oxidación ocurre siempre en el:',
            en: 'In any electrochemical cell (galvanic or electrolytic), oxidation always takes place at the:',
          },
          [
            { es: 'Ánodo', en: 'Anode' },
            { es: 'Cátodo', en: 'Cathode' },
            { es: 'Puente salino', en: 'Salt bridge' },
          ],
          0,
          {
            es: 'Regla universal: Ánodo = Oxidación, Cátodo = Reducción.',
            en: 'Universal rule: Anode = Oxidation, Cathode = Reduction.',
          },
        ],
        [
          {
            es: 'Si $E^\\circ_{\\text{celda}} > 0$, entonces ΔG° es:',
            en: 'If $E^\\circ_{\\text{cell}} > 0$, then ΔG° is:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Negativo (espontáneo)', en: 'Negative (spontaneous)' },
            { es: 'Cero', en: 'Zero' },
          ],
          1,
          {
            es: 'ΔG° = −nFE° tiene signo opuesto a E°.',
            en: 'ΔG° = −nFE° has the opposite sign of E°.',
          },
        ],
      ],
      [
        'uni-c-05-2',
        {
          es: 'Ecuación de Nernst y Pilas de Concentración',
          en: 'Nernst Equation & Concentration Cells',
        },
        {
          es: 'Potencial fuera de condiciones estándar y sensores electroquímicos (pH-metro).',
          en: 'Non-standard cell potentials and electrochemical sensors (pH meters).',
        },
        [
          {
            es: 'E = E° − (RT / nF) ln Q ≈ E° − (0,0592 / n) log Q a 298 K.',
            en: 'E = E° − (RT / nF) ln Q ≈ E° − (0.0592 / n) log Q at 298 K.',
          },
          {
            es: 'En el equilibrio de la pila, E = 0 y Q = K.',
            en: 'At cell equilibrium, E = 0 and Q = K.',
          },
          {
            es: 'Una pila de concentración genera voltaje únicamente por diferencia de concentraciones.',
            en: 'A concentration cell generates voltage purely from a difference in ion concentrations.',
          },
        ],
        [
          {
            es: 'En la pila Daniell (n=2, E°=1,10 V), calcula E si [Zn²⁺] = 1 M y [Cu²⁺] = 0,01 M a 25 °C.',
            en: 'In the Daniell cell (n=2, E°=1.10 V), compute E when [Zn²⁺] = 1 M and [Cu²⁺] = 0.01 M at 25 °C.',
          },
          [
            {
              es: 'Q = [Zn²⁺]/[Cu²⁺] = 100 ⇒ log Q = 2.',
              en: 'Q = [Zn²⁺]/[Cu²⁺] = 100 ⇒ log Q = 2.',
            },
            {
              es: 'E = 1,10 − (0,0592/2)·2 ≈ 1,04 V.',
              en: 'E = 1.10 − (0.0592/2)·2 ≈ 1.04 V.',
            },
          ],
          { es: 'E ≈ 1,04 V', en: 'E ≈ 1.04 V' },
        ],
        {
          es: 'E = E^\\circ - \\frac{0.0592}{n}\\log Q \\; (25^\\circ\\mathrm{C})',
          en: 'E = E^\\circ - \\frac{0.0592}{n}\\log Q \\; (25^\\circ\\mathrm{C})',
        },
        'ohm_slider',
        [
          {
            es: 'Cuando una batería se agota completamente, su potencial E llega a:',
            en: 'When a battery is completely drained, its cell potential E reaches:',
          },
          [
            { es: 'E°', en: 'E°' },
            { es: '0 V (alcanza el equilibrio Q = K)', en: '0 V (reaches equilibrium Q = K)' },
            { es: 'Infinito', en: 'Infinity' },
          ],
          1,
          { es: 'Al agotarse ΔG = 0 ⇒ E = 0.', en: 'When spent, ΔG = 0 ⇒ E = 0.' },
        ],
        [
          {
            es: 'Si aumentamos la concentración de reactivos en la reacción de la pila, E:',
            en: 'If we increase the reactant concentration in the cell reaction, E:',
          },
          [
            { es: 'Aumenta', en: 'Increases' },
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'No cambia', en: 'Remains unchanged' },
          ],
          0,
          {
            es: 'Q disminuye ⇒ −log Q se hace positivo y aumenta E.',
            en: 'Q decreases ⇒ −log Q increases, raising E.',
          },
        ],
      ],
      [
        'uni-c-05-3',
        {
          es: 'Electrólisis, Leyes de Faraday y Corrosión',
          en: 'Electrolysis, Faraday’s Laws & Corrosion',
        },
        {
          es: 'Cálculo de masa depositada, galvanoplastia y protección catódica.',
          en: 'Calculating deposited mass, electroplating, and cathodic protection.',
        },
        [
          {
            es: 'Carga Q = I · t; moles de electrones $n_e = Q / F$.',
            en: 'Charge Q = I · t; moles of electrons $n_e = Q / F$.',
          },
          {
            es: 'Masa depositada m = (I · t · M) / (z · F).',
            en: 'Deposited mass m = (I · t · M) / (z · F).',
          },
          {
            es: 'Protección catódica: conectar un ánodo de sacrificio (Zn o Mg) protege estructuras de acero.',
            en: 'Cathodic protection: attaching a sacrificial anode (Zn or Mg) protects steel structures.',
          },
        ],
        [
          {
            es: '¿Cuántos gramos de Cu (M = 63,5 g/mol, z = 2) depositan 2 A durante 965 s?',
            en: 'How many grams of Cu (M = 63.5 g/mol, z = 2) are plated by 2 A over 965 s?',
          },
          [
            {
              es: 'Q = 2 · 965 = 1930 C ⇒ $n_e = 1930 / 96485 \\approx 0.02\\text{ mol }e^-$.',
              en: 'Q = 2 × 965 = 1930 C ⇒ $n_e = 1930 / 96485 \\approx 0.02\\text{ mol }e^-$.',
            },
            {
              es: '$n_{\\text{Cu}} = 0.01\\text{ mol} \\Rightarrow m = 0.635\\text{ g}$.',
              en: '$n_{\\text{Cu}} = 0.01\\text{ mol} \\Rightarrow m = 0.635\\text{ g}$.',
            },
          ],
          { es: 'm ≈ 0,635 g de Cu', en: 'm ≈ 0.635 g of Cu' },
        ],
        {
          es: 'm = \\frac{I \\cdot t \\cdot M}{z \\cdot F}',
          en: 'm = \\frac{I \\cdot t \\cdot M}{z \\cdot F}',
        },
        'ohm_slider',
        [
          {
            es: 'Para depositar 1 mol de Al³⁺ (z = 3) se necesitan:',
            en: 'To plate 1 mole of Al³⁺ (z = 3), one needs:',
          },
          [
            { es: '1 Faraday', en: '1 Faraday' },
            { es: '3 Faradays', en: '3 Faradays' },
            { es: '9 Faradays', en: '9 Faradays' },
          ],
          1,
          {
            es: 'Cada mol de Al³⁺ exige 3 moles de electrones.',
            en: 'Each mole of Al³⁺ requires 3 moles of electrons.',
          },
        ],
        [
          {
            es: 'En los barcos de acero se fijan bloques de Zn porque:',
            en: 'Zinc blocks are bolted onto steel ship hulls because:',
          },
          [
            {
              es: 'El Zn es más barato que la pintura',
              en: 'Zn is cheaper than marine paint',
            },
            {
              es: 'El Zn tiene menor E° y se oxida preferentemente protegiendo al hierro',
              en: 'Zn has a lower E° and oxidizes preferentially to protect the iron',
            },
            { es: 'El Zn es aislante', en: 'Zn is an electrical insulator' },
          ],
          1,
          {
            es: 'Actúa como ánodo de sacrificio en protección catódica.',
            en: 'It acts as a sacrificial anode in cathodic protection.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-06',
    { es: 'Química Inorgánica', en: 'Inorganic Chemistry' },
    {
      es: 'Tema 6: Química de Coordinación y Campo Cristalino',
      en: 'Topic 6: Coordination Chemistry & Crystal Field Theory',
    },
    {
      es: 'Complejos de metales de transición, ligandos, teoría del campo cristalino, color y magnetismo.',
      en: 'Transition-metal complexes, ligands, crystal field splitting, color, and magnetism.',
    },
    'chemistry',
    [
      [
        'uni-c-06-1',
        {
          es: 'Complejos, Número de Coordinación y Quelatos',
          en: 'Complexes, Coordination Number & Chelates',
        },
        {
          es: 'Enlace coordinado metal-ligando, geometrías y efecto quelato.',
          en: 'Coordinate metal-ligand bonding, coordination geometries, and the chelate effect.',
        },
        [
          {
            es: 'Los ligandos actúan como bases de Lewis donando pares electrónicos al metal (ácido de Lewis).',
            en: 'Ligands act as Lewis bases donating electron pairs to the metal center (Lewis acid).',
          },
          {
            es: 'Ligandos polidentados (EDTA, etilendiamina) forman quelatos termodinámicamente muy estables.',
            en: 'Polydentate ligands (EDTA, ethylenediamine) form thermodynamically very stable chelates.',
          },
          {
            es: 'El efecto quelato es de origen entrópico (libera varias moléculas de agua).',
            en: 'The chelate effect is entropic in origin (it releases multiple bound water molecules).',
          },
        ],
        [
          {
            es: 'Indica el estado de oxidación del Fe y el número de coordinación en [Fe(CN)₆]⁴⁻.',
            en: 'Determine the oxidation state of Fe and coordination number in [Fe(CN)₆]⁴⁻.',
          },
          [
            {
              es: '6 ligandos monodentados CN⁻ ⇒ NC = 6 (octaédrico).',
              en: '6 monodentate CN⁻ ligands ⇒ CN = 6 (octahedral).',
            },
            {
              es: 'x + 6(−1) = −4 ⇒ x = +2 (Fe²⁺).',
              en: 'x + 6(−1) = −4 ⇒ x = +2 (Fe²⁺).',
            },
          ],
          { es: 'Fe(II), NC = 6', en: 'Fe(II), CN = 6' },
        ],
        {
          es: 'M(\\text{ácido Lewis}) + n\\,L(\\text{base Lewis}) \\rightarrow [ML_n]',
          en: 'M(\\text{Lewis acid}) + n\\,L(\\text{Lewis base}) \\rightarrow [ML_n]',
        },
        'atom_builder',
        [
          {
            es: 'El efecto quelato se debe principalmente a un aumento de:',
            en: 'The chelate effect is primarily driven by an increase in:',
          },
          [
            { es: 'Entropía ΔS > 0', en: 'Entropy ΔS > 0' },
            { es: 'Masa atómica', en: 'Atomic mass' },
            { es: 'Presión', en: 'Pressure' },
          ],
          0,
          {
            es: 'Sustituir n ligandos monodentados por uno polidentado aumenta el número de partículas libres.',
            en: 'Replacing n monodentate ligands with one polydentate ligand increases free particle count.',
          },
        ],
        [
          {
            es: 'La geometría típica de un complejo con número de coordinación 6 es:',
            en: 'The typical geometry for a coordination number of 6 is:',
          },
          [
            { es: 'Lineal', en: 'Linear' },
            { es: 'Octaédrica', en: 'Octahedral' },
            { es: 'Tetraédrica', en: 'Tetrahedral' },
          ],
          1,
          {
            es: 'Seis ligandos se sitúan en los vértices de un octaedro.',
            en: 'Six ligands sit at the vertices of an octahedron.',
          },
        ],
      ],
      [
        'uni-c-06-2',
        {
          es: 'Teoría del Campo Cristalino (TCC)',
          en: 'Crystal Field Theory (CFT)',
        },
        {
          es: 'Desdoblamiento de orbitales d ($t_{2g}$ y $e_g$), energía Δ₀ y complejos de alto/bajo espín.',
          en: 'd-orbital splitting ($t_{2g}$ and $e_g$), splitting energy Δ₀, and high/low-spin complexes.',
        },
        [
          {
            es: 'En campo octaédrico los 5 orbitales d se dividen en $t_{2g}$ (menor energía) y $e_g$ (mayor energía).',
            en: 'In an octahedral field, the 5 d orbitals split into lower-energy $t_{2g}$ and higher-energy $e_g$.',
          },
          {
            es: 'Ligandos de campo fuerte (CN⁻, CO) generan gran Δ₀ → complejos de bajo espín.',
            en: 'Strong-field ligands (CN⁻, CO) produce large Δ₀ → low-spin complexes.',
          },
          {
            es: 'La absorción de luz visible por transiciones d-d explica el color de los complejos.',
            en: 'Visible-light absorption via d-d transitions explains the color of transition complexes.',
          },
        ],
        [
          {
            es: 'Un complejo absorbe luz naranja (~600 nm). ¿De qué color lo percibimos?',
            en: 'A complex absorbs orange light (~600 nm). What color do we observe?',
          },
          [
            {
              es: 'Percibimos el color complementario al absorbido.',
              en: 'We perceive the color complementary to the absorbed wavelength.',
            },
            {
              es: 'El complementario del naranja es el azul.',
              en: 'The complement of orange is blue.',
            },
          ],
          { es: 'Azul', en: 'Blue' },
        ],
        {
          es: '\\Delta_0 = \\frac{h c}{\\lambda_{\\text{abs}}}',
          en: '\\Delta_0 = \\frac{h c}{\\lambda_{\\text{abs}}}',
        },
        'wave_phasor',
        [
          {
            es: 'En la serie espectroquímica, un ligando de campo fuerte como CN⁻ produce:',
            en: 'In the spectrochemical series, a strong-field ligand like CN⁻ produces:',
          },
          [
            { es: 'Δ₀ grande (bajo espín)', en: 'Large Δ₀ (low spin)' },
            { es: 'Δ₀ pequeño (alto espín)', en: 'Small Δ₀ (high spin)' },
            { es: 'Ausencia de color', en: 'Zero color' },
          ],
          0,
          {
            es: 'Cuando Δ₀ > energía de apareamiento P, los electrones se aparean en $t_{2g}$.',
            en: 'When Δ₀ > pairing energy P, electrons pair up in the $t_{2g}$ orbitals.',
          },
        ],
        [
          {
            es: 'Los compuestos de Zn²⁺ (d¹⁰) suelen ser incoloros porque:',
            en: 'Zn²⁺ (d¹⁰) complexes are typically colorless because:',
          },
          [
            {
              es: 'No absorben luz al tener la capa d llena (sin transiciones d-d)',
              en: 'Their d subshell is completely full, allowing no d-d transitions',
            },
            { es: 'No tienen electrones', en: 'They have no electrons' },
            { es: 'Son gases', en: 'They are gases' },
          ],
          0,
          {
            es: 'Sin huecos en orbitales d no hay transiciones d-d permitidas.',
            en: 'With no vacancies in d orbitals, d-d electronic transitions cannot occur.',
          },
        ],
      ],
      [
        'uni-c-06-3',
        {
          es: 'Catálisis Organometálica y Bioinorgánica',
          en: 'Organometallic & Bioinorganic Catalysis',
        },
        {
          es: 'Regla de los 18 electrones, hemoglobina y catalizadores homogéneos.',
          en: 'The 18-electron rule, hemoglobin, and homogeneous catalysis.',
        },
        [
          {
            es: 'Muchos complejos organometálicos estables alcanzan 18 electrones de valencia.',
            en: 'Many stable organometallic complexes satisfy the 18-valence-electron rule.',
          },
          {
            es: 'En la hemoglobina, un centro Fe(II)-porfirina une O₂ reversiblemente.',
            en: 'In hemoglobin, an Fe(II)-porphyrin center reversibly binds O₂.',
          },
          {
            es: 'Catalizadores de Pd, Rh y Ru permiten síntesis farmacéuticas selectivas.',
            en: 'Pd, Rh, and Ru catalysts enable selective pharmaceutical synthesis.',
          },
        ],
        [
          {
            es: 'Cuenta los electrones de valencia del Cr(CO)₆ (Cr: grupo 6; cada CO aporta 2 e⁻).',
            en: 'Count the valence electrons in Cr(CO)₆ (Cr: group 6; each CO donates 2 e⁻).',
          },
          [
            {
              es: '6 + 6·2 = 18 electrones ⇒ muy estable.',
              en: '6 + 6 × 2 = 18 electrons ⇒ very stable.',
            },
          ],
          { es: '18 electrones', en: '18 electrons' },
        ],
        {
          es: 'N_{\\text{val}} = e^-(M) + \\sum e^-(\\text{ligandos}) = 18',
          en: 'N_{\\text{val}} = e^-(M) + \\sum e^-(\\text{ligands}) = 18',
        },
        'atom_builder',
        [
          {
            es: '¿Qué metal central transporta el oxígeno en la hemoglobina humana?',
            en: 'Which central metal ion carries oxygen in human hemoglobin?',
          },
          [{ es: 'Cu', en: 'Cu' }, { es: 'Fe', en: 'Fe' }, { es: 'Mg', en: 'Mg' }],
          1,
          {
            es: 'El hierro(II) del grupo hemo coordina reversiblemente el O₂.',
            en: 'Iron(II) in the heme group reversibly coordinates O₂.',
          },
        ],
        [
          {
            es: 'La clorofila contiene en el centro de su anillo porfirínico un ion de:',
            en: 'Chlorophyll holds at the center of its porphyrin-like ring an ion of:',
          },
          [{ es: 'Fe²⁺', en: 'Fe²⁺' }, { es: 'Mg²⁺', en: 'Mg²⁺' }, { es: 'Zn²⁺', en: 'Zn²⁺' }],
          1,
          {
            es: 'El magnesio coordina el anillo de clorina para captar fotones.',
            en: 'Magnesium coordinates the chlorin ring to harvest photons.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-07',
    { es: 'Química Orgánica', en: 'Organic Chemistry' },
    {
      es: 'Tema 7: Estructura Orgánica y Estereoquímica',
      en: 'Topic 7: Organic Structure & Stereochemistry',
    },
    {
      es: 'Conformaciones, quiralidad, configuración R/S, enantiómeros, diastereoisómeros y actividad óptica.',
      en: 'Conformations, chirality, R/S configuration, enantiomers, diastereomers, and optical activity.',
    },
    'chemistry',
    [
      [
        'uni-c-07-1',
        {
          es: 'Análisis Conformacional de Alcanos y Ciclohexano',
          en: 'Conformational Analysis of Alkanes & Cyclohexane',
        },
        {
          es: 'Proyecciones de Newman, conformación silla y sustituyentes axiales vs ecuatoriales.',
          en: 'Newman projections, chair conformation, and axial vs. equatorial substituents.',
        },
        [
          {
            es: 'En etano/butano la conformación alternada anti es la más estable.',
            en: 'In ethane/butane, the anti staggered conformation is lowest in energy.',
          },
          {
            es: 'El ciclohexano adopta conformación silla libre de tensión angular.',
            en: 'Cyclohexane adopts a chair conformation free of angle strain.',
          },
          {
            es: 'Sustituyentes voluminosos prefieren posición ecuatorial para evitar repulsiones 1,3-diaxiales.',
            en: 'Bulky substituents prefer equatorial positions to avoid 1,3-diaxial steric clash.',
          },
        ],
        [
          {
            es: '¿Por qué el terc-butilciclohexano permanece casi 100 % con el grupo −tBu en ecuatorial?',
            en: 'Why does tert-butylcyclohexane remain almost 100% with −tBu equatorial?',
          },
          [
            {
              es: 'En posición axial sufre intensas repulsiones estéricas 1,3-diaxiales con los H axiales (~20 kJ/mol).',
              en: 'In the axial position it suffers severe 1,3-diaxial steric repulsion with axial H atoms (~20 kJ/mol).',
            },
          ],
          {
            es: 'Bloqueo conformacional en posición ecuatorial',
            en: 'Conformational lock in the equatorial position',
          },
        ],
        {
          es: '\\Delta G^\\circ_{\\text{eq}\\rightarrow\\text{ax}} > 0 \\; (\\text{preferencia ecuatorial})',
          en: '\\Delta G^\\circ_{\\text{eq}\\rightarrow\\text{ax}} > 0 \\; (\\text{equatorial preference})',
        },
        'atom_builder',
        [
          {
            es: 'La conformación más estable del ciclohexano es:',
            en: 'The most stable conformation of cyclohexane is:',
          },
          [
            { es: 'Bote', en: 'Boat' },
            { es: 'Silla', en: 'Chair' },
            { es: 'Plana', en: 'Planar' },
          ],
          1,
          {
            es: 'La silla tiene ángulos de 109,5° y todos los enlaces alternados.',
            en: 'The chair has 109.5° tetrahedral angles and all staggered bonds.',
          },
        ],
        [
          {
            es: 'Las repulsiones estéricas críticas en el ciclohexano ocurren entre sustituyentes:',
            en: 'Critical steric clashes on a cyclohexane ring occur between substituents that are:',
          },
          [
            { es: 'Ecuatoriales', en: 'Equatorial' },
            { es: '1,3-diaxiales', en: '1,3-diaxial' },
            { es: '1,4-diecuatoriales', en: '1,4-diequatorial' },
          ],
          1,
          {
            es: 'Dos grupos axiales en el mismo lado del anillo chocan espacialmente.',
            en: 'Two axial groups on the same face of the ring clash sterically.',
          },
        ],
      ],
      [
        'uni-c-07-2',
        {
          es: 'Quiralidad y Reglas CIP (R / S)',
          en: 'Chirality & Cahn-Ingold-Prelog (R / S) Rules',
        },
        {
          es: 'Centros estereogénicos, prioridades por número atómico y mezclas racémicas.',
          en: 'Stereogenic centers, atomic-number priorities, and racemic mixtures.',
        },
        [
          {
            es: 'Un carbono unido a 4 grupos distintos es un centro quiral.',
            en: 'A carbon bonded to 4 different groups is a chiral stereocenter.',
          },
          {
            es: 'Reglas de Cahn-Ingold-Prelog: mayor número atómico Z tiene mayor prioridad (1 → 4).',
            en: 'Cahn-Ingold-Prelog rules: higher atomic number Z gets higher priority (1 → 4).',
          },
          {
            es: 'Los enantiómeros rotan la luz polarizada en ángulos iguales y signos opuestos.',
            en: 'Enantiomers rotate plane-polarized light by equal magnitudes and opposite signs.',
          },
        ],
        [
          {
            es: 'Ordena por prioridad CIP los sustituyentes de un carbono quiral: −OH, −CH₃, −H, −Br.',
            en: 'Rank the chiral carbon substituents by CIP priority: −OH, −CH₃, −H, −Br.',
          },
          [
            {
              es: 'Átomos directos: Br (Z=35) > O (Z=8) > C (Z=6) > H (Z=1).',
              en: 'Directly attached atoms: Br (Z=35) > O (Z=8) > C (Z=6) > H (Z=1).',
            },
          ],
          {
            es: '1: −Br > 2: −OH > 3: −CH₃ > 4: −H',
            en: '1: −Br > 2: −OH > 3: −CH₃ > 4: −H',
          },
        ],
        {
          es: '\\text{Máximo de estereoisómeros} = 2^n',
          en: '\\text{Max stereoisomers} = 2^n',
        },
        'atom_builder',
        [
          {
            es: 'Una mezcla 50:50 de dos enantiómeros (racemato) presenta rotación óptica:',
            en: 'A 50:50 mixture of two enantiomers (racemate) exhibits an optical rotation of:',
          },
          [
            { es: 'Positiva', en: 'Positive' },
            { es: 'Nula (0°)', en: 'Zero (0°)' },
            { es: 'Negativa', en: 'Negative' },
          ],
          1,
          {
            es: 'Las rotaciones opuestas de ambos enantiómeros se cancelan exactamente.',
            en: 'Opposite optical rotations of the two enantiomers cancel out completely.',
          },
        ],
        [
          {
            es: 'Dos estereoisómeros que NO son imágenes especulares entre sí se llaman:',
            en: 'Two stereoisomers that are NOT mirror images of each other are called:',
          },
          [
            { es: 'Enantiómeros', en: 'Enantiomers' },
            { es: 'Diastereoisómeros', en: 'Diastereomers' },
            { es: 'Isótopos', en: 'Isotopes' },
          ],
          1,
          {
            es: 'Los diastereoisómeros tienen propiedades físicas distintas (punto de fusión, solubilidad).',
            en: 'Diastereomers have distinct physical properties (melting point, solubility).',
          },
        ],
      ],
      [
        'uni-c-07-3',
        { es: 'Compuestos Meso e Isomería E/Z', en: 'Meso Compounds & E/Z Isomerism' },
        {
          es: 'Planos de simetría internos y estereoquímica de alquenos.',
          en: 'Internal mirror planes and alkene stereochemistry.',
        },
        [
          {
            es: 'Un compuesto meso tiene centros quirales pero es aquiral por poseer un plano de simetría interno.',
            en: 'A meso compound has chiral centers yet is achiral due to an internal plane of symmetry.',
          },
          {
            es: 'En alquenos: grupos de mayor prioridad en lados opuestos = E (entgegen); mismo lado = Z (zusammen).',
            en: 'In alkenes: top-priority groups on opposite sides = E (entgegen); same side = Z (zusammen).',
          },
          {
            es: 'La quiralidad es decisiva en farmacología porque las enzimas son quirales.',
            en: 'Chirality is crucial in pharmacology because biological enzymes are chiral.',
          },
        ],
        [
          {
            es: 'Asigna E o Z al 2-buteno con ambos −CH₃ al mismo lado del doble enlace.',
            en: 'Assign E or Z to 2-butene with both −CH₃ groups on the same side of the double bond.',
          },
          [
            {
              es: 'En cada carbono: −CH₃ (prioridad 1) > −H (prioridad 2).',
              en: 'On each carbon: −CH₃ (priority 1) > −H (priority 2).',
            },
            {
              es: 'Al estar ambos grupos 1 al mismo lado ⇒ configuración Z.',
              en: 'Since both priority-1 groups lie on the same side ⇒ Z configuration.',
            },
          ],
          { es: '(Z)-2-buteno', en: '(Z)-2-butene' },
        ],
        {
          es: 'Z = \\text{mismo lado} \\;;\\; E = \\text{lados opuestos}',
          en: 'Z = \\text{same side} \\;;\\; E = \\text{opposite sides}',
        },
        'atom_builder',
        [
          {
            es: 'El ácido meso-tartárico, pese a tener 2 carbonos quirales, es:',
            en: 'Meso-tartaric acid, despite having 2 chiral carbons, is:',
          },
          [
            { es: 'Ópticamente activo', en: 'Optically active' },
            { es: 'Ópticamente inactivo (aquiral)', en: 'Optically inactive (achiral)' },
            { es: 'Un alqueno', en: 'An alkene' },
          ],
          1,
          {
            es: 'Su plano de simetría interno hace que sea superponible con su imagen especular.',
            en: 'Its internal mirror plane makes it superimposable on its mirror image.',
          },
        ],
        [
          {
            es: 'La isomería E/Z en alquenos existe porque el doble enlace C=C:',
            en: 'E/Z isomerism in alkenes exists because the C=C double bond:',
          },
          [
            { es: 'No puede rotar libremente', en: 'Cannot rotate freely' },
            { es: 'Es iónico', en: 'Is ionic' },
            { es: 'Tiene hibridación sp³', en: 'Has sp³ hybridization' },
          ],
          0,
          {
            es: 'Romper el enlace π exigiría gran energía (~260 kJ/mol).',
            en: 'Breaking the π bond would require high energy (~260 kJ/mol).',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-08',
    { es: 'Química Orgánica', en: 'Organic Chemistry' },
    {
      es: 'Tema 8: Mecanismos de Reacción y Síntesis Orgánica',
      en: 'Topic 8: Reaction Mechanisms & Organic Synthesis',
    },
    {
      es: 'Sustitución nucleófila SN1/SN2, eliminación E1/E2, adición electrófila y sustitución aromática.',
      en: 'Nucleophilic substitution SN1/SN2, elimination E1/E2, electrophilic addition, and aromatic substitution.',
    },
    'chemistry',
    [
      [
        'uni-c-08-1',
        {
          es: 'Sustitución Nucleófila: SN2 frente a SN1',
          en: 'Nucleophilic Substitution: SN2 vs. SN1',
        },
        {
          es: 'Cinética, estereoquímica (inversión de Walden vs racemización) y papel del disolvente.',
          en: 'Kinetics, stereochemistry (Walden inversion vs. racemization), and solvent effects.',
        },
        [
          {
            es: 'SN2: 1 etapa concertada, v = k[RX][Nu], inversión de configuración, favorecida en RX primarios y disolventes apróticos polares.',
            en: 'SN2: 1 concerted step, v = k[RX][Nu], inversion of configuration, favored by primary RX and polar aprotic solvents.',
          },
          {
            es: 'SN1: 2 etapas vía carbocatión, v = k[RX], racemización, favorecida en RX terciarios y disolventes próticos.',
            en: 'SN1: 2 steps via carbocation, v = k[RX], racemization, favored by tertiary RX and protic solvents.',
          },
          {
            es: 'Estabilidad de carbocationes: 3º > 2º > 1º > CH₃⁺.',
            en: 'Carbocation stability: 3° > 2° > 1° > CH₃⁺.',
          },
        ],
        [
          {
            es: 'Predice el mecanismo dominante de CH₃CH₂Br + NaCN en DMSO.',
            en: 'Predict the dominant mechanism for CH₃CH₂Br + NaCN in DMSO.',
          },
          [
            {
              es: 'Sustrato primario + nucleófilo fuerte (CN⁻) + disolvente polar aprótico (DMSO).',
              en: 'Primary substrate + strong nucleophile (CN⁻) + polar aprotic solvent (DMSO).',
            },
            {
              es: 'Mecanismo SN2 limpio generando propanonitrilo.',
              en: 'Clean SN2 pathway yielding propanenitrile.',
            },
          ],
          { es: 'SN2 → CH₃CH₂CN', en: 'SN2 → CH₃CH₂CN' },
        ],
        {
          es: '\\mathrm{SN2}: v = k[\\mathrm{RX}][\\mathrm{Nu}] \\;;\\; \\mathrm{SN1}: v = k[\\mathrm{RX}]',
          en: '\\mathrm{SN2}: v = k[\\mathrm{RX}][\\mathrm{Nu}] \\;;\\; \\mathrm{SN1}: v = k[\\mathrm{RX}]',
        },
        'atom_builder',
        [
          {
            es: 'El mecanismo SN2 produce siempre:',
            en: 'An SN2 reaction always proceeds with:',
          },
          [
            { es: 'Racemización completa', en: 'Complete racemization' },
            {
              es: 'Inversión de configuración (Walden)',
              en: 'Inversion of configuration (Walden)',
            },
            { es: 'Retención', en: 'Retention' },
          ],
          1,
          {
            es: 'El nucleófilo ataca por la cara opuesta al grupo saliente (180°).',
            en: 'The nucleophile attacks from the backside 180° opposite the leaving group.',
          },
        ],
        [
          {
            es: '¿Qué haluro de alquilo reacciona más rápido por vía SN1?',
            en: 'Which alkyl halide reacts fastest via the SN1 pathway?',
          },
          [
            { es: 'CH₃Br', en: 'CH₃Br' },
            { es: 'CH₃CH₂Br', en: 'CH₃CH₂Br' },
            { es: '(CH₃)₃CBr (terciario)', en: '(CH₃)₃CBr (tertiary)' },
          ],
          2,
          {
            es: 'Forma un carbocatión terciario muy estabilizado por hiperconjugación.',
            en: 'It forms a tertiary carbocation strongly stabilized by hyperconjugation.',
          },
        ],
      ],
      [
        'uni-c-08-2',
        {
          es: 'Eliminación E1/E2 y Adición a Alquenos',
          en: 'E1/E2 Elimination & Alkene Addition',
        },
        {
          es: 'Regla de Zaitsev, adición de Markovnikov y competencia sustitución/eliminación.',
          en: 'Zaitsev’s rule, Markovnikov addition, and substitution vs. elimination competition.',
        },
        [
          {
            es: 'E2: concertada anti-periplanar con base fuerte; da el alqueno más sustituido (Zaitsev) salvo con bases voluminosas (Hofmann).',
            en: 'E2: concerted anti-periplanar with strong base; gives the more substituted alkene (Zaitsev) unless bulky base (Hofmann).',
          },
          {
            es: 'En adición electrófila de HX a alquenos, H⁺ se une al carbono con más H para formar el carbocatión más estable (Markovnikov).',
            en: 'In electrophilic addition of HX to alkenes, H⁺ adds to the carbon with more H atoms to yield the more stable carbocation (Markovnikov).',
          },
          {
            es: 'El calor favorece la eliminación frente a la sustitución (ΔS > 0).',
            en: 'Heat favors elimination over substitution (ΔS > 0).',
          },
        ],
        [
          {
            es: 'Predice el producto mayoritario de propeno (CH₃−CH=CH₂) + HBr.',
            en: 'Predict the major product of propene (CH₃−CH=CH₂) + HBr.',
          },
          [
            {
              es: 'H⁺ se añade al C1 formando el carbocatión secundario CH₃−CH⁺−CH₃.',
              en: 'H⁺ adds to C1 forming the secondary carbocation CH₃−CH⁺−CH₃.',
            },
            {
              es: 'Br⁻ ataca el C2 dando 2-bromopropano.',
              en: 'Br⁻ attacks C2 to yield 2-bromopropane.',
            },
          ],
          { es: '2-bromopropano (Markovnikov)', en: '2-bromopropane (Markovnikov)' },
        ],
        {
          es: '\\text{Base fuerte} + \\text{calor} \\rightarrow \\mathrm{E2}\\;(\\text{alqueno Zaitsev})',
          en: '\\text{Strong base} + \\text{heat} \\rightarrow \\mathrm{E2}\\;(\\text{Zaitsev alkene})',
        },
        'atom_builder',
        [
          {
            es: 'La regla de Zaitsev predice que la eliminación forma mayoritariamente el alqueno:',
            en: 'Zaitsev’s rule predicts that elimination predominantly yields the alkene that is:',
          },
          [
            { es: 'Menos sustituido', en: 'Less substituted' },
            { es: 'Más sustituido (más estable)', en: 'More substituted (more stable)' },
            { es: 'Cíclico', en: 'Cyclic' },
          ],
          1,
          {
            es: 'Los grupos alquilo estabilizan el doble enlace por hiperconjugación.',
            en: 'Alkyl groups stabilize the double bond via hyperconjugation.',
          },
        ],
        [
          {
            es: 'Una base muy voluminosa como terc-butóxido de potasio favorece:',
            en: 'A sterically bulky base like potassium tert-butoxide favors:',
          },
          [
            {
              es: 'Producto Hofmann (alqueno menos impedido)',
              en: 'Hofmann product (less hindered alkene)',
            },
            { es: 'SN2', en: 'SN2' },
            { es: 'Polimerización', en: 'Polymerization' },
          ],
          0,
          {
            es: 'El impedimento estérico hace que abstraiga el protón más accesible.',
            en: 'Steric hindrance makes it abstract the most accessible proton.',
          },
        ],
      ],
      [
        'uni-c-08-3',
        {
          es: 'Compuestos Carbonílicos y Sustitución Aromática (SEAr)',
          en: 'Carbonyl Compounds & Electrophilic Aromatic Substitution (EAS)',
        },
        {
          es: 'Adición nucleófila a aldehídos/cetonas, condensación aldólica y orientación orto/para/meta.',
          en: 'Nucleophilic addition to aldehydes/ketones, aldol condensation, and ortho/para/meta directing effects.',
        },
        [
          {
            es: 'El carbono carbonílico C=O es electrófilo y reacciona con nucleófilos (reactivos de Grignard, NaBH₄).',
            en: 'The carbonyl carbon C=O is electrophilic and reacts with nucleophiles (Grignard reagents, NaBH₄).',
          },
          {
            es: 'En el benceno, la SEAr preserva la aromaticidad (nitración, halogenación, Friedel-Crafts).',
            en: 'In benzene, EAS preserves aromaticity (nitration, halogenation, Friedel-Crafts).',
          },
          {
            es: 'Grupos donadores (−OH, −CH₃) activan y orientan orto/para; aceptores (−NO₂) desactivan y orientan meta.',
            en: 'Electron donors (−OH, −CH₃) activate and direct ortho/para; withdrawers (−NO₂) deactivate and direct meta.',
          },
        ],
        [
          {
            es: '¿Qué producto da la nitración (HNO₃/H₂SO₄) del nitrobenceno?',
            en: 'What product is formed by nitration (HNO₃/H₂SO₄) of nitrobenzene?',
          },
          [
            {
              es: '−NO₂ es un grupo desactivante fuerte y orientador meta.',
              en: '−NO₂ is a strongly deactivating meta-directing group.',
            },
          ],
          { es: '1,3-dinitrobenceno (meta)', en: '1,3-dinitrobenzene (meta)' },
        ],
        {
          es: '\\mathrm{Ar-H} + \\mathrm{E}^+ \\rightarrow \\mathrm{Ar-E} + \\mathrm{H}^+ \\;(\\mathrm{SEAr})',
          en: '\\mathrm{Ar-H} + \\mathrm{E}^+ \\rightarrow \\mathrm{Ar-E} + \\mathrm{H}^+ \\;(\\mathrm{EAS})',
        },
        'atom_builder',
        [
          {
            es: 'Al reducir una cetona con NaBH₄ se obtiene:',
            en: 'Reducing a ketone with NaBH₄ produces:',
          },
          [
            { es: 'Un alcohol primario', en: 'A primary alcohol' },
            { es: 'Un alcohol secundario', en: 'A secondary alcohol' },
            { es: 'Un ácido carboxílico', en: 'A carboxylic acid' },
          ],
          1,
          {
            es: 'El hidruro H⁻ ataca el carbonilo formando un alcohol secundario.',
            en: 'Hydride H⁻ attacks the carbonyl to yield a secondary alcohol.',
          },
        ],
        [
          {
            es: '¿Qué grupo es activante y orientador orto/para en el benceno?',
            en: 'Which group is activating and ortho/para-directing on benzene?',
          },
          [{ es: '−NO₂', en: '−NO₂' }, { es: '−OH', en: '−OH' }, { es: '−CN', en: '−CN' }],
          1,
          {
            es: 'El par libre del oxígeno estabiliza por resonancia el intermedio orto/para.',
            en: 'Oxygen’s lone pair resonance-stabilizes the ortho/para Wheland intermediate.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-09',
    { es: 'Análisis Instrumental', en: 'Instrumental Analysis' },
    {
      es: 'Tema 9: Espectroscopía (IR, RMN y Masas)',
      en: 'Topic 9: Spectroscopy (IR, NMR & Mass Spectrometry)',
    },
    {
      es: 'Elucidación estructural mediante espectroscopía infrarroja, resonancia magnética nuclear y masas.',
      en: 'Structure elucidation using infrared spectroscopy, nuclear magnetic resonance, and mass spectrometry.',
    },
    'waves',
    [
      [
        'uni-c-09-1',
        {
          es: 'Espectroscopía Infrarroja (IR)',
          en: 'Infrared (IR) Spectroscopy',
        },
        {
          es: 'Vibraciones moleculares de tensión y flexión para identificar grupos funcionales.',
          en: 'Molecular stretching and bending vibrations to identify functional groups.',
        },
        [
          {
            es: 'La frecuencia de tensión sigue aproximadamente la ley de Hooke: $\\tilde{\\nu} \\propto \\sqrt{k/\\mu}$.',
            en: 'Stretching wavenumber approximately follows Hooke’s law: $\\tilde{\\nu} \\propto \\sqrt{k/\\mu}$.',
          },
          {
            es: 'Bandas diagnósticas: O−H (~3300 cm⁻¹ ancha), C=O (~1715 cm⁻¹ intensa), C≡N (~2250 cm⁻¹).',
            en: 'Diagnostic bands: O−H (~3300 cm⁻¹ broad), C=O (~1715 cm⁻¹ strong), C≡N (~2250 cm⁻¹).',
          },
          {
            es: 'Solo absorben en IR las vibraciones que cambian el momento dipolar.',
            en: 'Only vibrations that change the molecular dipole moment are IR-active.',
          },
        ],
        [
          {
            es: 'Un compuesto C₃H₆O muestra una banda muy intensa en 1715 cm⁻¹ y ausencia de banda en 3300 cm⁻¹. ¿Qué grupo funcional posee?',
            en: 'A compound C₃H₆O shows a strong band at 1715 cm⁻¹ and no band around 3300 cm⁻¹. Which functional group is present?',
          },
          [
            {
              es: '1715 cm⁻¹ indica carbonilo C=O; ausencia de 3300 cm⁻¹ descarta alcohol −OH.',
              en: '1715 cm⁻¹ indicates a C=O carbonyl; absence at 3300 cm⁻¹ rules out an −OH alcohol.',
            },
          ],
          { es: 'Cetona o aldehído (C=O)', en: 'Ketone or aldehyde (C=O)' },
        ],
        {
          es: '\\tilde{\\nu} = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}',
          en: '\\tilde{\\nu} = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}',
        },
        'wave_phasor',
        [
          {
            es: '¿Por qué el N₂ no absorbe radiación infrarroja?',
            en: 'Why does N₂ not absorb infrared radiation?',
          },
          [
            {
              es: 'Su vibración simétrica no altera el momento dipolar',
              en: 'Its symmetric stretch does not change the dipole moment',
            },
            { es: 'Es demasiado pesado', en: 'It is too heavy' },
            { es: 'No tiene enlaces', en: 'It has no chemical bonds' },
          ],
          0,
          {
            es: 'Las moléculas homonucleares diatómicas son inactivas en IR.',
            en: 'Homonuclear diatomic molecules are IR-inactive.',
          },
        ],
        [
          {
            es: 'Una banda intensa y estrecha alrededor de 1710–1740 cm⁻¹ en IR indica:',
            en: 'A strong sharp absorption around 1710–1740 cm⁻¹ in an IR spectrum indicates:',
          },
          [
            { es: 'Enlace C−C simple', en: 'Single C−C bond' },
            { es: 'Grupo carbonilo C=O', en: 'Carbonyl C=O group' },
            { es: 'Alcano saturado', en: 'Saturated alkane' },
          ],
          1,
          {
            es: 'Es la señal más característica de aldehídos, cetonas, ésteres y ácidos.',
            en: 'It is the signature band of aldehydes, ketones, esters, and carboxylic acids.',
          },
        ],
      ],
      [
        'uni-c-09-2',
        {
          es: 'Resonancia Magnética Nuclear (¹H-RMN y ¹³C-RMN)',
          en: 'Nuclear Magnetic Resonance (¹H-NMR & ¹³C-NMR)',
        },
        {
          es: 'Desplazamiento químico δ, integración y desdoblamiento espín-espín (regla n + 1).',
          en: 'Chemical shift δ, peak integration, and spin-spin splitting (n + 1 rule).',
        },
        [
          {
            es: 'El número de señales indica los entornos químicamente distintos; el área da el nº de protones.',
            en: 'Number of signals tells chemically distinct environments; peak area gives proton count.',
          },
          {
            es: 'Regla n + 1: un grupo con n protones vecinos equivalentes se desdobla en n + 1 picos.',
            en: 'n + 1 rule: a group with n equivalent neighboring protons splits into n + 1 peaks.',
          },
          {
            es: 'Protones aromáticos aparecen a δ ≈ 6,5–8 ppm; aldehídos a δ ≈ 9–10 ppm.',
            en: 'Aromatic protons appear at δ ≈ 6.5–8 ppm; aldehyde protons at δ ≈ 9–10 ppm.',
          },
        ],
        [
          {
            es: 'Describe el espectro ¹H-RMN del grupo etilo (−CH₂−CH₃).',
            en: 'Describe the ¹H-NMR splitting pattern of an ethyl group (−CH₂−CH₃).',
          },
          [
            {
              es: 'El −CH₃ tiene 2 vecinos ⇒ triplete (3H).',
              en: 'The −CH₃ has 2 neighbors ⇒ triplet (3H).',
            },
            {
              es: 'El −CH₂− tiene 3 vecinos ⇒ cuadruplete (2H).',
              en: 'The −CH₂− has 3 neighbors ⇒ quartet (2H).',
            },
          ],
          { es: 'Triplete (3H) + Cuadruplete (2H)', en: 'Triplet (3H) + Quartet (2H)' },
        ],
        {
          es: '\\text{Multiplicidad} = n + 1',
          en: '\\text{Multiplicity} = n + 1',
        },
        'wave_phasor',
        [
          {
            es: 'En ¹H-RMN, un protón con 3 protones vecinos equivalentes aparece como:',
            en: 'In ¹H-NMR, a proton with 3 equivalent neighboring protons splits into a:',
          },
          [
            { es: 'Singlete', en: 'Singlet' },
            { es: 'Triplete', en: 'Triplet' },
            { es: 'Cuadruplete', en: 'Quartet' },
          ],
          2,
          {
            es: 'n + 1 = 3 + 1 = 4 picos (cuadruplete).',
            en: 'n + 1 = 3 + 1 = 4 peaks (quartet).',
          },
        ],
        [
          {
            es: 'El compuesto de referencia usado para fijar δ = 0 ppm en RMN es:',
            en: 'The reference standard used to define δ = 0 ppm in NMR is:',
          },
          [
            { es: 'Agua', en: 'Water' },
            { es: 'TMS (tetrametilsilano)', en: 'TMS (tetramethylsilane)' },
            { es: 'Benceno', en: 'Benzene' },
          ],
          1,
          {
            es: 'El silicio apantalla mucho sus 12 protones equivalentes.',
            en: 'Silicon strongly shields all 12 of its equivalent protons.',
          },
        ],
      ],
      [
        'uni-c-09-3',
        {
          es: 'Espectrometría de Masas y UV-Visible',
          en: 'Mass Spectrometry & UV-Vis Spectroscopy',
        },
        {
          es: 'Ion molecular M⁺•, patrón isotópico y ley de Lambert-Beer A = ε·l·c.',
          en: 'Molecular ion M⁺•, isotope patterns, and Beer-Lambert law A = ε·l·c.',
        },
        [
          {
            es: 'La espectrometría de masas mide relaciones masa/carga (m/z) para hallar masa molar y fórmula.',
            en: 'Mass spectrometry measures mass-to-charge ratios (m/z) to determine molar mass and formula.',
          },
          {
            es: 'La presencia de Br da doble pico M / M+2 en proporción 1:1; Cl en proporción 3:1.',
            en: 'Bromine gives an M / M+2 doublet in a 1:1 ratio; chlorine gives a 3:1 ratio.',
          },
          {
            es: 'Ley de Lambert-Beer: A = ε · l · c permite cuantificar concentraciones por absorbancia.',
            en: 'Beer-Lambert law: A = ε · l · c quantifies concentration from absorbance.',
          },
        ],
        [
          {
            es: 'Una disolución en cubeta de l = 1 cm da A = 0,60 con ε = 1200 M⁻¹cm⁻¹. Halla c.',
            en: 'A solution in a cuvette of l = 1 cm gives A = 0.60 with ε = 1200 M⁻¹cm⁻¹. Find c.',
          },
          [
            {
              es: 'c = A / (ε·l) = 0,60 / 1200 = 5×10⁻⁴ M = 0,5 mM.',
              en: 'c = A / (ε·l) = 0.60 / 1200 = 5×10⁻⁴ M = 0.5 mM.',
            },
          ],
          { es: 'c = 0,5 mM', en: 'c = 0.5 mM' },
        ],
        {
          es: 'A = \\varepsilon \\cdot l \\cdot c',
          en: 'A = \\varepsilon \\cdot l \\cdot c',
        },
        'fraction_visual',
        [
          {
            es: 'En espectrometría de masas, un patrón M : M+2 de 3 : 1 indica presencia de:',
            en: 'In mass spectrometry, a 3:1 M : M+2 isotope peak ratio indicates the presence of:',
          },
          [
            { es: 'Cloro (³⁵Cl / ³⁷Cl)', en: 'Chlorine (³⁵Cl / ³⁷Cl)' },
            { es: 'Bromo', en: 'Bromine' },
            { es: 'Flúor', en: 'Fluorine' },
          ],
          0,
          {
            es: 'La abundancia natural ³⁵Cl (75 %) vs ³⁷Cl (25 %) genera la razón 3:1.',
            en: 'Natural abundance ³⁵Cl (75%) vs. ³⁷Cl (25%) yields the 3:1 ratio.',
          },
        ],
        [
          {
            es: 'Según Lambert-Beer, si duplicamos la concentración c (en rango lineal), la absorbancia A:',
            en: 'According to Beer-Lambert, doubling concentration c (in the linear regime) makes absorbance A:',
          },
          [
            { es: 'Se duplica', en: 'Double' },
            { es: 'Se reduce a la mitad', en: 'Drop by half' },
            { es: 'Se cuadruplica', en: 'Quadruple' },
          ],
          0,
          {
            es: 'A es directamente proporcional a la concentración.',
            en: 'A is directly proportional to concentration.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-c-10',
    { es: 'Química de Materiales', en: 'Materials Chemistry' },
    {
      es: 'Tema 10: Estado Sólido, Polímeros y Catálisis Industrial',
      en: 'Topic 10: Solid State, Polymers & Industrial Catalysis',
    },
    {
      es: 'Redes cristalinas, semiconductores de bandas, polimerización y procesos industriales sostenibles.',
      en: 'Crystal lattices, band-theory semiconductors, polymerization, and green industrial processes.',
    },
    'chemistry',
    [
      [
        'uni-c-10-1',
        {
          es: 'Sólidos Cristalinos y Teoría de Bandas',
          en: 'Crystalline Solids & Band Theory',
        },
        {
          es: 'Celdas unitarias BCC/FCC, ley de Bragg y conductores, semiconductores y aislantes.',
          en: 'BCC/FCC unit cells, Bragg’s law, and conductors, semiconductors, and insulators.',
        },
        [
          {
            es: 'Difracción de rayos X (Bragg): nλ = 2d·sinθ determina distancias interplanares.',
            en: 'X-ray diffraction (Bragg): nλ = 2d·sinθ determines interplanar spacings.',
          },
          {
            es: 'En metales la banda de valencia y conducción se solapan; en semiconductores $E_g \\approx 0.5\\text{–}3\\text{ eV}$.',
            en: 'In metals, valence and conduction bands overlap; in semiconductors $E_g \\approx 0.5\\text{–}3\\text{ eV}$.',
          },
          {
            es: 'El dopaje tipo n (P en Si) añade electrones; el tipo p (B en Si) añade huecos.',
            en: 'n-type doping (P in Si) adds extra electrons; p-type doping (B in Si) adds holes.',
          },
        ],
        [
          {
            es: 'Calcula el ángulo θ de primer orden (n=1) para λ = 0,154 nm y d = 0,308 nm.',
            en: 'Calculate the first-order Bragg angle θ (n=1) for λ = 0.154 nm and d = 0.308 nm.',
          },
          [
            {
              es: 'sinθ = λ/(2d) = 0,154 / 0,616 = 0,25 ⇒ θ ≈ 14,5°.',
              en: 'sinθ = λ/(2d) = 0.154 / 0.616 = 0.25 ⇒ θ ≈ 14.5°.',
            },
          ],
          { es: 'θ ≈ 14,5°', en: 'θ ≈ 14.5°' },
        ],
        {
          es: 'n\\lambda = 2d\\sin\\theta',
          en: 'n\\lambda = 2d\\sin\\theta',
        },
        'interference_demo',
        [
          {
            es: 'Al aumentar la temperatura de un semiconductor intrínseco como el Si, su conductividad:',
            en: 'When temperature rises in an intrinsic semiconductor like Si, its conductivity:',
          },
          [
            { es: 'Disminuye', en: 'Decreases' },
            {
              es: 'Aumenta (más electrones saltan la banda prohibida)',
              en: 'Increases (more electrons cross the band gap)',
            },
            { es: 'No cambia', en: 'Stays unchanged' },
          ],
          1,
          {
            es: 'A diferencia de los metales, más portadores se excitan térmicamente.',
            en: 'Unlike metals, more charge carriers are thermally excited across the gap.',
          },
        ],
        [
          {
            es: 'Dopar silicio (grupo 14) con fósforo (grupo 15) crea un semiconductor:',
            en: 'Doping silicon (group 14) with phosphorus (group 15) creates what type of semiconductor:',
          },
          [
            { es: 'Tipo n', en: 'n-type' },
            { es: 'Tipo p', en: 'p-type' },
            { es: 'Aislante', en: 'Insulator' },
          ],
          0,
          {
            es: 'El fósforo aporta un electrón extra (portador negativo).',
            en: 'Phosphorus contributes an extra electron (negative charge carrier).',
          },
        ],
      ],
      [
        'uni-c-10-2',
        {
          es: 'Polímeros: Síntesis y Propiedades Mecánicas',
          en: 'Polymers: Synthesis & Mechanical Properties',
        },
        {
          es: 'Polimerización por adición y condensación, temperatura vítrea $T_g$ y elastómeros.',
          en: 'Addition and condensation polymerization, glass transition temperature $T_g$, and elastomers.',
        },
        [
          {
            es: 'Termoplásticos (PE, PET) se funden y reciclan; termoestables están reticulados y no funden.',
            en: 'Thermoplastics (PE, PET) melt and recycle; thermosets are cross-linked and do not melt.',
          },
          {
            es: 'Por debajo de $T_g$ un polímero amorfo es rígido/vítreo; por encima es flexible.',
            en: 'Below $T_g$, an amorphous polymer is rigid/glassy; above $T_g$, it becomes rubbery.',
          },
          {
            es: 'La masa molar media determina viscosidad y resistencia a tracción.',
            en: 'Average molar mass governs viscosity and tensile strength.',
          },
        ],
        [
          {
            es: '¿Cómo se obtiene nailon-6,6 a partir de un diácido y una diamina?',
            en: 'How is nylon-6,6 synthesized from a diacid and a diamine?',
          },
          [
            {
              es: 'Cada enlace amida libera una molécula de H₂O.',
              en: 'Each amide bond releases one molecule of H₂O.',
            },
            {
              es: 'Es una polimerización por condensación (paso a paso).',
              en: 'It is a step-growth condensation polymerization.',
            },
          ],
          {
            es: 'Polimerización por condensación formando poliamida',
            en: 'Condensation polymerization forming a polyamide',
          },
        ],
        {
          es: 'n\\,\\text{Monómero} \\rightarrow -[-\\text{Monómero}-]_n-',
          en: 'n\\,\\text{Monomer} \\rightarrow -[-\\text{Monomer}-]_n-',
        },
        'atom_builder',
        [
          {
            es: '¿Qué distingue a un plástico termoestable de un termoplástico?',
            en: 'What distinguishes a thermoset plastic from a thermoplastic?',
          },
          [
            {
              es: 'Enlaces covalentes cruzados entre cadenas (reticulación)',
              en: 'Covalent cross-links between polymer chains',
            },
            { es: 'Menor densidad', en: 'Lower density' },
            { es: 'Ausencia de carbono', en: 'Absence of carbon' },
          ],
          0,
          {
            es: 'El entrecruzamiento impide que las cadenas fluyan al calentarse.',
            en: 'Cross-linking prevents chains from sliding past one another when heated.',
          },
        ],
        [
          {
            es: 'El caucho vulcanizado gana elasticidad y resistencia gracias a puentes de:',
            en: 'Vulcanized rubber gains elasticity and durability through cross-links of:',
          },
          [
            { es: 'Azufre (−S−S−)', en: 'Sulfur (−S−S−)' },
            { es: 'Helio', en: 'Helium' },
            { es: 'Sodio', en: 'Sodium' },
          ],
          0,
          {
            es: 'Goodyear descubrió que el azufre entrecruza las cadenas de poliisopreno.',
            en: 'Goodyear discovered that sulfur cross-links polyisoprene chains.',
          },
        ],
      ],
      [
        'uni-c-10-3',
        {
          es: 'Química Verde y Procesos Industriales',
          en: 'Green Chemistry & Industrial Processes',
        },
        {
          es: 'Economía atómica, Haber-Bosch, pilas de combustible de H₂ y captura de CO₂.',
          en: 'Atom economy, Haber-Bosch, H₂ fuel cells, and CO₂ capture.',
        },
        [
          {
            es: 'Economía atómica = (Masa producto deseado / Masa total reactivos) × 100 %.',
            en: 'Atom economy = (Mass of desired product / Total mass of reactants) × 100%.',
          },
          {
            es: 'Haber-Bosch sintetiza NH₃ (N₂ + 3H₂ ⇌ 2NH₃) con catalizador de Fe a alta P y T moderada.',
            en: 'Haber-Bosch synthesizes NH₃ (N₂ + 3H₂ ⇌ 2NH₃) with an Fe catalyst at high P and moderate T.',
          },
          {
            es: 'Las pilas PEMFC generan electricidad desde H₂ y O₂ emitiendo únicamente agua.',
            en: 'PEM fuel cells generate electricity from H₂ and O₂ while emitting only water.',
          },
        ],
        [
          {
            es: '¿Por qué Haber-Bosch no se opera a temperatura ambiente aunque ΔH < 0 favorezca el equilibrio?',
            en: 'Why isn’t Haber-Bosch run at room temperature even though ΔH < 0 favors equilibrium?',
          },
          [
            {
              es: 'El triple enlace N≡N exige gran energía de activación.',
              en: 'The N≡N triple bond imposes a huge activation energy barrier.',
            },
            {
              es: 'A temperatura ambiente la cinética sería prácticamente nula; se usa ~450 °C + catalizador de Fe.',
              en: 'At room temperature the rate would be near zero; ~450 °C + Fe catalyst is used instead.',
            },
          ],
          {
            es: 'Compromiso óptimo entre cinética y termodinámica',
            en: 'Optimal compromise between kinetics and thermodynamics',
          },
        ],
        {
          es: '\\mathrm{EA}(\\%) = \\frac{M_{\\text{deseado}}}{\\sum M_{\\text{reactivos}}} \\times 100',
          en: '\\mathrm{AE}(\\%) = \\frac{M_{\\text{desired}}}{\\sum M_{\\text{reactants}}} \\times 100',
        },
        'gas_piston',
        [
          {
            es: 'Una reacción de adición A + B → C sin subproductos tiene economía atómica del:',
            en: 'An addition reaction A + B → C with no byproducts has an atom economy of:',
          },
          [{ es: '50 %', en: '50%' }, { es: '100 %', en: '100%' }, { es: '0 %', en: '0%' }],
          1,
          {
            es: 'Todos los átomos de los reactivos se incorporan al producto deseado.',
            en: 'Every atom from the reactants ends up in the desired product.',
          },
        ],
        [
          {
            es: 'El único subproducto de una pila de combustible de hidrógeno es:',
            en: 'The only byproduct of a hydrogen fuel cell is:',
          },
          [{ es: 'CO₂', en: 'CO₂' }, { es: 'H₂O', en: 'H₂O' }, { es: 'NO₂', en: 'NO₂' }],
          1,
          {
            es: '2H₂ + O₂ → 2H₂O + energía eléctrica.',
            en: '2H₂ + O₂ → 2H₂O + electrical energy.',
          },
        ],
      ],
    ],
  ],
];
