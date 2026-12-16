export interface ExamExerciseEn {
  title: string;
  topicTag: string;
  statement: string;
  subquestions: string[];
  hint: string;
  formulasUsed?: string[];
  solutionSteps: string[];
  finalAnswer: string;
}

export interface OfficialExamEn {
  subjectLabel: string;
  title: string;
  institution: string;
  institutionShort?: string;
  callLabel: string;
  instructions: string;
  sourceReference: string;
  exercises: Record<string, ExamExerciseEn>;
}

export interface OfficialExamRepositoryEn {
  title: string;
  institution: string;
  stageLabel: string;
  description: string;
}

export const OFFICIAL_EXAMS_EN: Record<string, OfficialExamEn> = {
  'pau-ucm-mat-2024': {
    subjectLabel: 'Mathematics II',
    title: 'EvAU / PAU Mathematics II — Full Model Exam',
    institution: 'Complutense University of Madrid (UCM)',
    callLabel: 'Regular Session (June)',
    instructions:
      'Answer all 4 blocks with full reasoning (2.5 points each). Rigor in setup, mathematical notation, and interpretation of results will be graded.',
    sourceReference: 'Madrid District EvAU Model (UCM)',
    exercises: {
      'ucm-mat24-1': {
        title: 'Linear system discussion with parameter (Rouché–Capelli)',
        topicTag: 'Linear Algebra',
        statement:
          'Consider the linear system depending on the real parameter m:\n  x + y + m·z = 1\n  x + m·y + z = m\n  m·x + y + z = m²',
        subquestions: [
          'a) Classify the system according to the real values of m (1.5 points).',
          'b) Solve the system for m = 0 (1 point).',
        ],
        hint: 'First compute det(A) and factor it in terms of (m − 1) and (m + 2). Analyze the critical values m = 1 and m = −2 separately.',
        formulasUsed: [
          'det(A) = −(m − 1)²(m + 2)',
          'Rouché–Capelli Theorem: rank(A) = rank(A*) = n ⇒ Unique solution',
        ],
        solutionSteps: [
          'Write the coefficient matrix A = [[1,1,m],[1,m,1],[m,1,1]] and compute det(A) = m + m + m − m³ − 1 − 1 = −m³ + 3m − 2.',
          'Factor the polynomial: det(A) = −(m − 1)²(m + 2). It vanishes at m = 1 and m = −2.',
          'Case m ≠ 1 and m ≠ −2: det(A) ≠ 0 ⇒ rank(A) = rank(A*) = 3 ⇒ Consistent & Determined (unique solution).',
          'Case m = 1: all three equations are identical (x + y + z = 1) ⇒ rank(A) = rank(A*) = 1 < 3 ⇒ Consistent & Indeterminate (2 free parameters).',
          'Case m = −2: adding all 3 rows gives 0 = 1 − 2 + 4 = 3 (contradiction) ⇒ rank(A) = 2 ≠ rank(A*) = 3 ⇒ Inconsistent (no solution).',
          'For m = 0: x + y = 1 ; x + z = 0 ; y + z = 0 ⇒ z = −x, y = x ⇒ 2x = 1 ⇒ x = 1/2, y = 1/2, z = −1/2.',
        ],
        finalAnswer:
          'm ∉ {1, −2}: Unique solution · m = 1: Infinitely many · m = −2: No solution · For m = 0: (x, y, z) = (1/2, 1/2, −1/2)',
      },
      'ucm-mat24-2': {
        title: '3D Geometry: Point-to-plane distance and perpendicular line',
        topicTag: 'Analytic Geometry',
        statement: 'Given the point P(2, −1, 3) and the plane π: 2x − y + 2z − 5 = 0:',
        subquestions: [
          'a) Compute the distance from point P to plane π (1 point).',
          'b) Find the coordinates of point P′, the orthogonal projection of P onto π (1.5 points).',
        ],
        hint: 'The normal vector n = (2, −1, 2) serves as the direction vector of the perpendicular line passing through P.',
        formulasUsed: [
          'd(P, π) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)',
          'Perpendicular line: (x, y, z) = P + t·n',
        ],
        solutionSteps: [
          'Evaluate the numerator: |2(2) − (−1) + 2(3) − 5| = |4 + 1 + 6 − 5| = 6.',
          'Magnitude of the normal vector: |n| = √(2² + (−1)² + 2²) = √9 = 3.',
          'Distance: d(P, π) = 6 / 3 = 2 units.',
          'Perpendicular line r through P with direction n: x = 2 + 2t, y = −1 − t, z = 3 + 2t.',
          'Substitute r into π: 2(2+2t) − (−1−t) + 2(3+2t) − 5 = 0 ⇒ 4 + 4t + 1 + t + 6 + 4t − 5 = 0 ⇒ 9t + 6 = 0 ⇒ t = −2/3.',
          'Substitute t = −2/3: P′ = (2 − 4/3, −1 + 2/3, 3 − 4/3) = (2/3, −1/3, 5/3).',
        ],
        finalAnswer: 'd(P, π) = 2 units · Orthogonal projection P′ = (2/3, −1/3, 5/3)',
      },
      'ucm-mat24-3': {
        title: 'Optimization of a rational function',
        topicTag: 'Calculus / Derivatives',
        statement:
          'A closed cylindrical sheet-metal tank must be manufactured with fixed volume V = 16π m³. Determine the radius r and height h that minimize the total surface area of sheet metal used.',
        subquestions: [
          'a) Express the total surface area S(r) as a function of a single variable r (1 point).',
          'b) Find the optimal dimensions and justify that they correspond to a minimum (1.5 points).',
        ],
        hint: 'Solve for h = 16/r² from V = πr²h and substitute it into S = 2πr² + 2πrh.',
        formulasUsed: ['V = πr²h', 'S = 2πr² + 2πrh', 'S′(r) = 0 and S″(r) > 0'],
        solutionSteps: [
          'From V = πr²h = 16π we solve h = 16 / r² (with r > 0).',
          'Total surface area (two lids + lateral wall): S(r) = 2πr² + 2πr·(16/r²) = 2πr² + 32π/r.',
          'Differentiate: S′(r) = 4πr − 32π/r² = 0 ⇒ 4πr³ = 32π ⇒ r³ = 8 ⇒ r = 2 m.',
          'Second derivative: S″(r) = 4π + 64π/r³. At r = 2, S″(2) = 12π > 0 ⇒ global minimum.',
          'Optimal height: h = 16 / 2² = 4 m (note h = 2r, diameter equals height).',
        ],
        finalAnswer: 'Radius r = 2 m, Height h = 4 m (Minimum area S = 24π m²)',
      },
      'ucm-mat24-4': {
        title: 'Area enclosed between two curves',
        topicTag: 'Integral Calculus',
        statement:
          'Compute the area of the bounded region enclosed between the parabola f(x) = 4 − x² and the line g(x) = x + 2.',
        subquestions: [
          'a) Find the intersection points of both graphs (0.75 points).',
          'b) Set up and evaluate the definite integral that gives the area (1.75 points).',
        ],
        hint: 'Set 4 − x² = x + 2 to obtain the integration limits and check which curve lies on top over that interval.',
        formulasUsed: ['A = ∫ₐᵇ |f(x) − g(x)| dx', 'Fundamental Theorem of Calculus'],
        solutionSteps: [
          'Intersection: 4 − x² = x + 2 ⇒ x² + x − 2 = 0 ⇒ (x + 2)(x − 1) = 0 ⇒ x = −2 and x = 1.',
          'At x = 0 ∈ (−2, 1): f(0) = 4 > g(0) = 2, so the parabola lies above the line.',
          'A = ∫_(−2)¹ [(4 − x²) − (x + 2)] dx = ∫_(−2)¹ (2 − x − x²) dx.',
          'Antiderivative: F(x) = 2x − x²/2 − x³/3.',
          'F(1) = 2 − 1/2 − 1/3 = 7/6 ; F(−2) = −4 − 2 + 8/3 = −10/3 = −20/6.',
          'Area = 7/6 − (−20/6) = 27/6 = 9/2 = 4.5 sq units.',
        ],
        finalAnswer: 'Area = 9/2 = 4.5 sq units',
      },
    },
  },

  'pau-ugr-fis-2024': {
    subjectLabel: 'Physics',
    title: 'PEvAU Physics — Regular Session',
    institution: 'University of Granada (UGR / Andalusian Unified District)',
    callLabel: 'Regular Session (June)',
    instructions:
      'Complete 4 exercises (2.5 points each). Constants: G = 6.67×10⁻¹¹ N·m²/kg², M_E = 5.97×10²⁴ kg, R_E = 6370 km, h = 6.63×10⁻³⁴ J·s, c = 3×10⁸ m/s, e = 1.6×10⁻¹⁹ C.',
    sourceReference: 'Official PEvAU Andalusia Model (UGR)',
    exercises: {
      'ugr-fis24-1': {
        title: 'Satellite in circular orbit and orbital energy',
        topicTag: 'Gravitational Field',
        statement:
          'An 800 kg weather satellite follows a circular orbit at altitude h = 630 km above Earth’s surface.',
        subquestions: [
          'a) Compute its orbital speed and orbital period (1.25 points).',
          'b) Compute the total mechanical energy of the satellite in orbit (1.25 points).',
        ],
        hint: 'Add Earth’s radius to the altitude: r = R_E + h = 7000 km = 7×10⁶ m.',
        formulasUsed: ['v = √(GM_E / r)', 'T = 2πr / v', 'E_m = −G·M_E·m / (2r)'],
        solutionSteps: [
          'Orbital radius: r = 6370 km + 630 km = 7000 km = 7.0×10⁶ m.',
          'Orbital speed: v = √[(6.67×10⁻¹¹ · 5.97×10²⁴) / 7×10⁶] = √(5.688×10⁷) ≈ 7542 m/s.',
          'Period: T = 2π·(7×10⁶) / 7542 ≈ 5831 s ≈ 97.2 minutes.',
          'Mechanical energy in circular orbit: E_m = −G·M_E·m / (2r) = −(6.67×10⁻¹¹ · 5.97×10²⁴ · 800) / (1.4×10⁷).',
          'E_m ≈ −2.275×10¹⁰ J = −22.75 GJ (negative because it is a bound system).',
        ],
        finalAnswer: 'v ≈ 7542 m/s · T ≈ 5831 s (97.2 min) · E_m ≈ −2.28×10¹⁰ J',
      },
      'ugr-fis24-2': {
        title: 'Velocity selector and cyclotron radius',
        topicTag: 'Electromagnetism',
        statement:
          'A proton (m = 1.67×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C) enters perpendicular to a uniform magnetic field B = 0.2 T at speed v = 4×10⁵ m/s.',
        subquestions: [
          'a) Determine the radius of the circular trajectory and the cyclotron frequency (1.5 points).',
          'b) What perpendicular electric field must be added so it continues in a straight line? (1 point).',
        ],
        hint: 'Equate qvB = mv²/R for the radius and qE = qvB to cancel the Lorentz force.',
        solutionSteps: [
          'Orbit radius: R = (1.67×10⁻²⁷ · 4×10⁵) / (1.6×10⁻¹⁹ · 0.2) = 6.68×10⁻²² / 3.2×10⁻²⁰ ≈ 0.0209 m = 2.09 cm.',
          'Cyclotron frequency: f = (1.6×10⁻¹⁹ · 0.2) / (2π · 1.67×10⁻²⁷) ≈ 3.05×10⁶ Hz = 3.05 MHz.',
          'For straight-line motion: F_E + F_B = 0 ⇒ qE = qvB ⇒ E = v·B.',
          'E = (4×10⁵) · 0.2 = 8×10⁴ V/m perpendicular to both v and B.',
        ],
        finalAnswer: 'R ≈ 2.09 cm · f ≈ 3.05 MHz · E = 8×10⁴ V/m',
      },
      'ugr-fis24-3': {
        title: 'Image formation in a converging lens',
        topicTag: 'Geometric Optics',
        statement:
          'A luminous object 4 cm tall is placed 30 cm in front of a thin converging lens with focal length f′ = +20 cm.',
        subquestions: [
          'a) Calculate the position and size of the image using the DIN sign convention (1.5 points).',
          'b) State whether the image is real or virtual, upright or inverted (1 point).',
        ],
        hint: 'In the DIN convention, an object on the left has s = −30 cm and f′ = +20 cm.',
        solutionSteps: [
          'DIN data: y = +4 cm, s = −30 cm, f′ = +20 cm.',
          '1/s′ = 1/f′ + 1/s = 1/20 + 1/(−30) = (3 − 2)/60 = +1/60 ⇒ s′ = +60 cm.',
          'Lateral magnification: β = s′/s = 60 / (−30) = −2.',
          'Image height: y′ = β · y = −2 · 4 = −8 cm.',
          'Since s′ > 0 the image is REAL; since y′ < 0 it is INVERTED and twice as large.',
        ],
        finalAnswer: 's′ = +60 cm · y′ = −8 cm (Real, inverted, magnified image)',
      },
      'ugr-fis24-4': {
        title: 'Photoelectric effect on cesium',
        topicTag: 'Quantum Physics',
        statement:
          'A cesium plate with work function W₀ = 2.1 eV is illuminated with ultraviolet light of wavelength λ = 300 nm.',
        subquestions: [
          'a) Compute the energy of the incident photons in eV and joules (1 point).',
          'b) Find the maximum kinetic energy of the photoelectrons and the stopping potential V₀ (1.5 points).',
        ],
        hint: 'Convert W₀ = 2.1 eV to joules by multiplying by 1.6×10⁻¹⁹ J/eV before applying Einstein’s equation.',
        formulasUsed: ['E_f = h·c / λ', 'E_k,max = E_f − W₀', 'e·V₀ = E_k,max'],
        solutionSteps: [
          'E_f = (6.63×10⁻³⁴ · 3×10⁸) / (300×10⁻⁹) = 6.63×10⁻¹⁹ J.',
          'In eV: E_f = 6.63×10⁻¹⁹ / 1.6×10⁻¹⁹ ≈ 4.14 eV.',
          'Since E_f (4.14 eV) > W₀ (2.1 eV), photoelectric emission occurs.',
          'E_k,max = 4.14 − 2.1 = 2.04 eV = 3.26×10⁻¹⁹ J.',
          'Stopping potential: V₀ = E_k,max / e = 2.04 V.',
        ],
        finalAnswer: 'E_f = 4.14 eV · E_k,max = 2.04 eV (3.26×10⁻¹⁹ J) · V₀ = 2.04 V',
      },
    },
  },

  'pau-ub-qui-2024': {
    subjectLabel: 'Chemistry',
    title: 'PAU Chemistry — University Entrance Exam',
    institution: 'University of Barcelona (UB / Generalitat)',
    callLabel: 'Regular Session (June)',
    instructions:
      'Solve all 4 problems showing full justification. Constants: R = 0.082 atm·L/(mol·K), E°(Cu²⁺/Cu) = +0.34 V, E°(Zn²⁺/Zn) = −0.76 V.',
    sourceReference: 'Catalonia PAU Model (UB)',
    exercises: {
      'ub-qui24-1': {
        title: 'Gas-phase chemical equilibrium (Kc and Kp)',
        topicTag: 'Chemical Equilibrium',
        statement:
          '0.5 mol of PCl₅(g) is placed in a 2 L flask at 400 K, establishing the equilibrium:\n  PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)\nAt equilibrium, 40% of the initial PCl₅ has dissociated.',
        subquestions: [
          'a) Compute the equilibrium moles of each species and the value of Kc (1.5 points).',
          'b) Compute Kp at 400 K and the total pressure in the flask (1 point).',
        ],
        hint: 'Build an ICE table with n₀ = 0.5 and x = 0.40 × 0.5 = 0.20 mol.',
        solutionSteps: [
          'x = 0.40 · 0.50 = 0.20 mol dissociated.',
          'Equilibrium moles: n(PCl₅) = 0.30; n(PCl₃) = 0.20; n(Cl₂) = 0.20 ⇒ n_total = 0.70 mol.',
          'Concentrations (V = 2 L): [PCl₅] = 0.15 M; [PCl₃] = 0.10 M; [Cl₂] = 0.10 M.',
          'Kc = (0.10 · 0.10) / 0.15 = 0.0667 mol/L.',
          'Δn = (1 + 1) − 1 = +1 ⇒ Kp = 0.0667 · (0.082 · 400)¹ ≈ 2.19 atm.',
          'Total pressure: P = (0.70 · 0.082 · 400) / 2 ≈ 11.48 atm.',
        ],
        finalAnswer: 'Kc = 0.067 · Kp = 2.19 · P_total = 11.48 atm',
      },
      'ub-qui24-2': {
        title: 'Acid-base equilibrium of a weak acid',
        topicTag: 'Acid-Base',
        statement:
          'Consider a 0.10 M aqueous solution of acetic acid (CH₃COOH), with Ka = 1.8×10⁻⁵ at 25 °C.',
        subquestions: [
          'a) Calculate the pH and degree of dissociation α (1.5 points).',
          'b) Calculate the volume of 0.20 M NaOH required to neutralize 50 mL of this acid (1 point).',
        ],
        hint: 'Since Ka ≪ c₀, you can approximate [H₃O⁺] ≈ √(Ka · c₀) and verify that α < 5%.',
        solutionSteps: [
          'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺.',
          '[H₃O⁺] ≈ √(1.8×10⁻⁵ · 0.10) = √(1.8×10⁻⁶) = 1.34×10⁻³ M.',
          'Degree of dissociation: α = 1.34×10⁻³ / 0.10 = 0.0134 (1.34% < 5%, approximation valid).',
          'pH = −log(1.34×10⁻³) ≈ 2.87.',
          '1:1 neutralization: n_acid = 0.050 L · 0.10 M = 0.005 mol ⇒ V_NaOH = 0.005 / 0.20 = 0.025 L = 25 mL.',
        ],
        finalAnswer: 'pH = 2.87 · α = 1.34% · V(NaOH) = 25 mL',
      },
      'ub-qui24-3': {
        title: 'Galvanic cell and redox spontaneity',
        topicTag: 'Electrochemistry',
        statement:
          'A galvanic cell is built under standard conditions using Zn in 1 M Zn²⁺ and Cu in 1 M Cu²⁺ electrodes.',
        subquestions: [
          'a) Write the anode and cathode half-reactions, overall equation, and cell notation (1.5 points).',
          'b) Calculate the standard cell emf E° and ΔG° of the reaction (F = 96485 C/mol) (1 point).',
        ],
        hint: 'The species with the higher E° (+0.34 V) is reduced at the cathode.',
        formulasUsed: ['E°_cell = E°_cat − E°_an', 'ΔG° = −n·F·E°'],
        solutionSteps: [
          'Cathode (reduction, higher E°): Cu²⁺(aq) + 2e⁻ → Cu(s).',
          'Anode (oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻.',
          'Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Notation: Zn(s) | Zn²⁺(1M) || Cu²⁺(1M) | Cu(s).',
          'E° = 0.34 − (−0.76) = +1.10 V (spontaneous).',
          'ΔG° = −(2)(96485)(1.10) = −212,267 J/mol ≈ −212.3 kJ/mol.',
        ],
        finalAnswer: 'E° = +1.10 V · ΔG° = −212.3 kJ/mol',
      },
      'ub-qui24-4': {
        title: 'Organic chemistry: isomerism and reactions',
        topicTag: 'Organic Chemistry',
        statement: 'Consider the organic compound A: CH₃−CH=CH₂ (propene).',
        subquestions: [
          'a) Write the formula and IUPAC name of the major product when A reacts with HBr (Markovnikov’s rule) (1.25 points).',
          'b) Write two functional-group isomers with molecular formula C₃H₆O and name them (1.25 points).',
        ],
        hint: 'In HBr addition to unsymmetrical alkenes, H attaches to the carbon with more hydrogens.',
        formulasUsed: ['Markovnikov’s rule', 'Aldehyde ↔ Ketone isomerism'],
        solutionSteps: [
          'CH₃−CH=CH₂ + HBr → CH₃−CHBr−CH₃ (2-bromopropane) as major product via the secondary carbocation.',
          'For C₃H₆O, an aldehyde isomer is propanal: CH₃−CH₂−CHO.',
          'Its ketone functional isomer is propanone (acetone): CH₃−CO−CH₃.',
        ],
        finalAnswer: 'a) 2-bromopropane · b) Propanal and propanone (acetone)',
      },
    },
  },

  'pau-upm-tec-2023': {
    subjectLabel: 'Technology & Engineering II',
    title: 'EvAU Technology & Engineering II — Extra Session',
    institution: 'Technical University of Madrid (UPM)',
    callLabel: 'Extraordinary Session (July)',
    instructions:
      'Solve all 4 technical blocks clearly stating SI units at every step.',
    sourceReference: 'Madrid EvAU Model — UPM Engineering School',
    exercises: {
      'upm-tec23-1': {
        title: 'Tensile test on a steel specimen',
        topicTag: 'Materials',
        statement:
          'A cylindrical steel specimen with cross-section S₀ = 100 mm² and initial length L₀ = 50 mm carries an elastic load F = 21 kN, elongating by ΔL = 0.05 mm.',
        subquestions: [
          'a) Compute the normal stress σ in MPa and unit strain ε (1.25 points).',
          'b) Determine Young’s modulus E in GPa (1.25 points).',
        ],
        hint: 'Remember that 1 N/mm² = 1 MPa.',
        solutionSteps: [
          'σ = 21,000 N / 100 mm² = 210 N/mm² = 210 MPa.',
          'ε = 0.05 mm / 50 mm = 0.001 = 10⁻³ (dimensionless).',
          'E = 210 MPa / 10⁻³ = 210,000 MPa = 210 GPa (characteristic of structural steel).',
        ],
        finalAnswer: 'σ = 210 MPa · ε = 10⁻³ · E = 210 GPa',
      },
      'upm-tec23-2': {
        title: 'Refrigeration machine and coefficient of performance (COP)',
        topicTag: 'Engineering Thermodynamics',
        statement:
          'A cold storage chamber maintains its interior at T_c = −3 °C in a room at T_h = 27 °C, extracting 3600 kJ/h using a 0.4 kW compressor.',
        subquestions: [
          'a) Compute the actual COP and maximum Carnot COP (1.5 points).',
          'b) Determine the heat rejected to the room each hour (1 point).',
        ],
        hint: 'Convert temperatures to Kelvin (270 K and 300 K) and convert 3600 kJ/h to kW by dividing by 3600 s/h.',
        formulasUsed: [
          'COP_actual = Q̇_c / Ẇ',
          'COP_Carnot = T_c / (T_h − T_c)',
          'Q̇_h = Q̇_c + Ẇ',
        ],
        solutionSteps: [
          'T_c = 270 K ; T_h = 300 K.',
          'Cooling rate: Q̇_c = 3600 kJ / 3600 s = 1.0 kW.',
          'COP_actual = 1.0 / 0.4 = 2.5.',
          'COP_Carnot = 270 / (300 − 270) = 270 / 30 = 9.0.',
          'Heat rejection rate: Q̇_h = 1.0 + 0.4 = 1.4 kW ⇒ 5040 kJ rejected in 1 hour.',
        ],
        finalAnswer: 'COP_actual = 2.5 · COP_Carnot = 9.0 · Q_h = 5040 kJ/h',
      },
      'upm-tec23-3': {
        title: 'Logic simplification via Karnaugh Map',
        topicTag: 'Digital Electronics',
        statement:
          'An industrial safety system with 3 sensors (A, B, C) triggers alarm F = 1 for minterms m(1, 3, 5, 7) and m(6).',
        subquestions: [
          'a) Build the truth table and Karnaugh map (1 point).',
          'b) Obtain the minimal sum-of-products logic expression for F (1.5 points).',
        ],
        hint: 'Minterms 1, 3, 5, and 7 correspond to all odd rows (C = 1).',
        formulasUsed: ['Group of 4 ones ⇒ eliminates 2 variables', 'Group of 2 ones ⇒ eliminates 1 variable'],
        solutionSteps: [
          'Minterms 1(001), 3(011), 5(101), 7(111) form a 4-cell group where C = 1 always ⇒ term C.',
          'Minterm 6(110) pairs with 7(111) where A = 1 and B = 1 ⇒ term A·B.',
          'Simplified function: F(A, B, C) = C + A·B (requires only 1 AND gate and 1 OR gate).',
        ],
        finalAnswer: 'F(A, B, C) = C + A·B',
      },
      'upm-tec23-4': {
        title: 'Block diagram and closed-loop control',
        topicTag: 'Automatic Control',
        statement:
          'A speed control system has plant G(s) = 4 / (s + 2) and negative feedback sensor H(s) = 0.5.',
        subquestions: [
          'a) Obtain the closed-loop transfer function M(s) = Y(s)/R(s) (1.5 points).',
          'b) Analyze its stability and compute the DC gain M(0) (1 point).',
        ],
        hint: 'Apply the negative feedback formula M(s) = G(s) / [1 + G(s)H(s)].',
        formulasUsed: ['M(s) = G / (1 + G·H)', 'Stability: poles with Re(s) < 0'],
        solutionSteps: [
          'G(s)·H(s) = [4/(s+2)]·0.5 = 2/(s+2).',
          'M(s) = [4/(s+2)] / [1 + 2/(s+2)] = 4 / (s + 4).',
          'Single pole at s = −4 < 0 (left half-plane) ⇒ asymptotically stable system.',
          'DC gain: M(0) = 4 / 4 = 1.',
        ],
        finalAnswer: 'M(s) = 4 / (s + 4) · Stable (pole s = −4) · M(0) = 1',
      },
    },
  },

  'pau-ugr-mat-2023': {
    subjectLabel: 'Mathematics II',
    title: 'PEvAU Mathematics II — Extra Session',
    institution: 'University of Granada (UGR / Andalusian Unified District)',
    callLabel: 'Extraordinary Session (July)',
    instructions: 'Answer all 4 exercises detailing the theorems applied.',
    sourceReference: 'PEvAU Andalusia Model (UGR)',
    exercises: {
      'ugr-mat23-1': {
        title: 'Limit via L’Hôpital’s rule and continuity',
        topicTag: 'Limits & Continuity',
        statement: 'Let f(x) = (eˣ − e⁻ˣ − 2x) / x³ for x ≠ 0 and f(0) = k.',
        subquestions: [
          'a) Determine the value of k so that f is continuous at x = 0 (2.5 points).',
        ],
        hint: 'Apply L’Hôpital’s rule three consecutive times, checking the 0/0 indeterminate form at each step.',
        formulasUsed: ['lim(x→0) f(x) = f(0)', 'L’Hôpital’s Rule'],
        solutionSteps: [
          '0/0 indeterminate form. 1st L’Hôpital: lim (eˣ + e⁻ˣ − 2) / (3x²) (still 0/0).',
          '2nd L’Hôpital: lim (eˣ − e⁻ˣ) / (6x) (still 0/0).',
          '3rd L’Hôpital: lim (eˣ + e⁻ˣ) / 6 = (1 + 1) / 6 = 2/6 = 1/3.',
          'For continuity at x = 0 we must set k = 1/3.',
        ],
        finalAnswer: 'k = 1/3',
      },
      'ugr-mat23-2': {
        title: 'Matrix equation and inverse matrix',
        topicTag: 'Matrices',
        statement:
          'Given A = [[2, 1], [1, 1]] and B = [[3, 0], [1, 2]], solve the matrix equation A·X + B = 2·I.',
        subquestions: [
          'a) Verify that A is invertible and compute A⁻¹ (1.25 points).',
          'b) Isolate X and compute its entries (1.25 points).',
        ],
        hint: 'Left-multiply by A⁻¹: X = A⁻¹·(2I − B).',
        solutionSteps: [
          'det(A) = 2·1 − 1·1 = 1 ≠ 0 ⇒ A⁻¹ exists: A⁻¹ = [[1, −1], [−1, 2]].',
          '2I − B = [[2,0],[0,2]] − [[3,0],[1,2]] = [[−1, 0], [−1, 0]].',
          'X = [[1, −1], [−1, 2]] · [[−1, 0], [−1, 0]] = [[0, 0], [−1, 0]].',
        ],
        finalAnswer: 'A⁻¹ = [[1, −1], [−1, 2]] · X = [[0, 0], [−1, 0]]',
      },
      'ugr-mat23-3': {
        title: 'Integration by parts',
        topicTag: 'Integrals',
        statement: 'Evaluate the definite integral I = ∫₁ᵉ x · ln(x) dx.',
        subquestions: [
          'a) Find an antiderivative using integration by parts (1.5 points).',
          'b) Evaluate between x = 1 and x = e (1 point).',
        ],
        hint: 'Choose u = ln(x) and dv = x dx (LIATE rule).',
        solutionSteps: [
          'u = ln(x) ⇒ du = (1/x)dx ; dv = x dx ⇒ v = x²/2.',
          '∫ x ln(x) dx = (x²/2)ln(x) − ∫ (x/2) dx = (x²/2)ln(x) − x²/4.',
          'At x = e: e²/2 − e²/4 = e²/4. At x = 1: 0 − 1/4 = −1/4.',
          'I = e²/4 − (−1/4) = (e² + 1) / 4 ≈ 2.097.',
        ],
        finalAnswer: 'I = (e² + 1) / 4 ≈ 2.097',
      },
      'ugr-mat23-4': {
        title: 'Law of Total Probability and Bayes’ Theorem',
        topicTag: 'Probability',
        statement:
          'A factory runs two lines: A (60% of output, 2% defective) and B (40% of output, 5% defective).',
        subquestions: [
          'a) Probability that a randomly chosen part is defective (1.25 points).',
          'b) Given that it is defective, what is the probability it came from line B? (1.25 points).',
        ],
        hint: 'Draw a probability tree and apply Total Probability followed by Bayes’ theorem.',
        solutionSteps: [
          'P(D) = 0.60·0.02 + 0.40·0.05 = 0.012 + 0.020 = 0.032 (3.2%).',
          'P(B|D) = 0.020 / 0.032 = 20 / 32 = 5/8 = 0.625 (62.5%).',
        ],
        finalAnswer: 'a) P(D) = 0.032 (3.2%) · b) P(B|D) = 0.625 (62.5%)',
      },
    },
  },

  'uni-mit-calc1-2024': {
    subjectLabel: 'Calculus I (18.01)',
    title: 'Final Exam — Single Variable Calculus (18.01)',
    institution: 'MIT OpenCourseWare',
    callLabel: 'Undergraduate Final Exam',
    instructions:
      'Complete university Single Variable Calculus exam inspired by the MIT OCW 18.01 syllabus. Justify every step.',
    sourceReference: 'MIT OpenCourseWare — 18.01 Single Variable Calculus',
    exercises: {
      'mit-c1-1': {
        title: 'Taylor expansion and limit evaluation',
        topicTag: 'Taylor Series',
        statement:
          'Obtain the 4th-order Maclaurin polynomial of cos(x) and use it to evaluate lim(x→0) [cos(x) − 1 + x²/2] / x⁴.',
        subquestions: [
          'a) Derive P₄(x) for cos(x) (1 point).',
          'b) Compute the exact limit using O(x⁶) remainder analysis (1.5 points).',
        ],
        hint: 'Substitute cos(x) = 1 − x²/2! + x⁴/4! + O(x⁶) directly into the numerator.',
        solutionSteps: [
          'Derivatives at 0: cos(0)=1, −sin(0)=0, −cos(0)=−1, sin(0)=0, cos(0)=1 ⇒ P₄(x) = 1 − x²/2 + x⁴/24.',
          'Numerator: [1 − x²/2 + x⁴/24 + O(x⁶)] − 1 + x²/2 = x⁴/24 + O(x⁶).',
          'Dividing by x⁴ and letting x → 0 yields 1/24.',
        ],
        finalAnswer: 'P₄(x) = 1 − x²/2 + x⁴/24 · Limit = 1/24',
      },
      'mit-c1-2': {
        title: 'Fundamental Theorem of Calculus & chain rule',
        topicTag: 'Integral Calculus',
        statement: 'Let F(x) = ∫ₓ^(x²) e^(−t²) dt for x > 0. Find F′(x) and the critical points of F on (0, ∞).',
        subquestions: [
          'a) Compute F′(x) using the First Fundamental Theorem (1.5 points).',
          'b) Solve F′(x) = 0 for x > 0 (1 point).',
        ],
        hint: 'Split the integral into ∫ₓ⁰ + ∫₀^(x²) and differentiate both limits with the chain rule.',
        solutionSteps: [
          'F′(x) = e^(−(x²)²)·(2x) − e^(−x²)·(1) = 2x·e^(−x⁴) − e^(−x²).',
          'Critical points on (0, ∞): 2x·e^(−x⁴) = e^(−x²) ⇒ 2x = e^(x⁴ − x²).',
          'Let h(x) = 2x − e^(x⁴ − x²). As x → 0⁺, h(x) → −1 < 0; at x = 1, h(1) = 2 − 1 = +1 > 0; at x = 2, h(2) = 4 − e¹² < 0.',
          'By the Intermediate Value Theorem, there are exactly two positive critical points: x₁ ≈ 0.430 (local min) and x₂ ≈ 1.258 (local max).',
        ],
        finalAnswer: 'F′(x) = 2x·e^(−x⁴) − e^(−x²) · Critical points on (0, ∞): x₁ ≈ 0.430 and x₂ ≈ 1.258',
      },
      'mit-c1-3': {
        title: 'Improper integral and convergence',
        topicTag: 'Improper Integrals',
        statement: 'Determine whether the improper integral I = ∫₁^∞ [ln(x) / x²] dx converges and, if so, find its exact value.',
        subquestions: [
          'a) Find an antiderivative via integration by parts (1.5 points).',
          'b) Evaluate the limit as b → ∞ (1 point).',
        ],
        hint: 'Choose u = ln(x) and dv = x⁻² dx.',
        solutionSteps: [
          'u = ln(x) ⇒ du = dx/x ; dv = x⁻²dx ⇒ v = −1/x.',
          'Antiderivative: −ln(x)/x + ∫ x⁻²dx = −(ln x + 1)/x.',
          'Evaluating on [1, b]: [−(ln b + 1)/b] − [−1/1].',
          'By L’Hôpital’s rule, lim(b→∞) (ln b)/b = 0 ⇒ I = 0 + 1 = 1 (convergent).',
        ],
        finalAnswer: 'Convergent · I = 1',
      },
      'mit-c1-4': {
        title: 'Radius and interval of convergence of a power series',
        topicTag: 'Power Series',
        statement: 'Find the radius of convergence R and interval of convergence of ∑(n=1..∞) [(x − 2)ⁿ / (n · 3ⁿ)].',
        subquestions: [
          'a) Apply the Ratio Test to find R (1.5 points).',
          'b) Test both endpoints of the interval (1 point).',
        ],
        hint: 'Test x = 5 (harmonic series) and x = −1 (alternating harmonic series) separately.',
        solutionSteps: [
          '|aₙ₊₁/aₙ| = [|x−2|/3] · [n/(n+1)] → |x−2|/3 < 1 ⇒ |x−2| < 3 ⇒ R = 3 (open interval (−1, 5)).',
          'Endpoint x = 5: ∑ 1/n (harmonic series, DIVERGES).',
          'Endpoint x = −1: ∑ (−1)ⁿ / n (alternating series, CONVERGES).',
        ],
        finalAnswer: 'R = 3 · Interval of convergence: [−1, 5)',
      },
    },
  },

  'uni-mit-linalg-2023': {
    subjectLabel: 'Linear Algebra (18.06)',
    title: 'Final Exam — Linear Algebra (18.06)',
    institution: 'MIT OpenCourseWare',
    callLabel: 'Undergraduate Final Exam',
    instructions: 'Classic Linear Algebra problems inspired by Gilbert Strang / MIT 18.06.',
    sourceReference: 'MIT OpenCourseWare — 18.06 Linear Algebra',
    exercises: {
      'mit-la-1': {
        title: 'The four fundamental subspaces',
        topicTag: 'Vector Spaces',
        statement: 'Let A = [[1, 2, 3], [2, 4, 6]] (2×3 matrix). Find a basis and dimension for Col(A) and Null(A).',
        subquestions: [
          'a) Find the rank and a basis for Col(A) (1 point).',
          'b) Find a basis for Null(A) and verify the Rank–Nullity Theorem (1.5 points).',
        ],
        hint: 'Row 2 is twice Row 1 ⇒ rank = 1 and there are 2 free variables.',
        formulasUsed: ['dim(Col A) + dim(Null A) = n'],
        solutionSteps: [
          'Gaussian elimination: [[1, 2, 3], [0, 0, 0]] ⇒ 1 pivot ⇒ rank(A) = 1.',
          'Basis for Col(A) = {(1, 2)ᵀ}, dim = 1.',
          'x₁ + 2x₂ + 3x₃ = 0 ⇒ x₁ = −2x₂ − 3x₃. Basis for Null(A) = {(−2, 1, 0)ᵀ, (−3, 0, 1)ᵀ}, dim = 2.',
          'Verification: 1 + 2 = 3 = number of columns.',
        ],
        finalAnswer: 'rank(A) = 1 · dim(Null A) = 2 · Null basis = {(−2,1,0), (−3,0,1)}',
      },
      'mit-la-2': {
        title: 'Least-squares linear regression',
        topicTag: 'Orthogonality',
        statement: 'Fit the best line y = C + D·t by least squares to the points (0, 1), (1, 1), and (2, 4).',
        subquestions: [
          'a) Set up the normal equations AᵀA x̂ = Aᵀb (1.25 points).',
          'b) Solve for C and D (1.25 points).',
        ],
        hint: 'A = [[1,0],[1,1],[1,2]] and b = [1, 1, 4]ᵀ.',
        solutionSteps: [
          'AᵀA = [[3, 3], [3, 5]] ; Aᵀb = [6, 9]ᵀ.',
          'System: 3C + 3D = 6 ⇒ C + D = 2 ; 3C + 5D = 9.',
          'Subtracting 3(C+D)=6 from 3C+5D=9 gives 2D = 3 ⇒ D = 1.5 ; C = 0.5.',
        ],
        finalAnswer: 'Best-fit line: y = 0.5 + 1.5·t',
      },
      'mit-la-3': {
        title: 'Diagonalization and powers Aⁿ',
        topicTag: 'Eigenvalues',
        statement: 'Diagonalize the Markov matrix A = [[0.8 , 0.3], [0.2 , 0.7]] and find lim(k→∞) Aᵏ.',
        subquestions: [
          'a) Compute the eigenvalues and eigenvectors (1.5 points).',
          'b) Determine the steady state as k → ∞ (1 point).',
        ],
        hint: 'For any column-stochastic Markov matrix, λ₁ = 1 is always an eigenvalue and tr(A) = λ₁ + λ₂.',
        solutionSteps: [
          'Columns sum to 1 ⇒ λ₁ = 1. Trace = 1.5 ⇒ λ₂ = 0.5.',
          'Eigenvector for λ₁ = 1: (−0.2)x + 0.3y = 0 ⇒ v₁ = (3, 2)ᵀ (probability-normalized: (0.6, 0.4)ᵀ).',
          'Since λ₂ = 0.5 ⇒ 0.5ᵏ → 0 as k → ∞, every column of A^∞ converges to the steady-state vector.',
        ],
        finalAnswer: 'λ₁ = 1, λ₂ = 0.5 · A^∞ = [[0.6 , 0.6], [0.4 , 0.4]]',
      },
      'mit-la-4': {
        title: 'Singular values (SVD) of a matrix',
        topicTag: 'SVD & Spectral Theorem',
        statement: 'Compute the singular values σ₁, σ₂ of A = [[3, 0], [0, −4]].',
        subquestions: [
          'a) Form AᵀA and compute its eigenvalues (1.25 points).',
          'b) Order the singular values σ₁ ≥ σ₂ ≥ 0 (1.25 points).',
        ],
        hint: 'Singular values are always NON-negative: σᵢ = √λᵢ(AᵀA).',
        solutionSteps: [
          'AᵀA = [[9, 0], [0, 16]] ⇒ eigenvalues are 16 and 9.',
          'Ordered singular values: σ₁ = √16 = 4, σ₂ = √9 = 3.',
        ],
        finalAnswer: 'σ₁ = 4, σ₂ = 3 (even though one eigenvalue of A was −4)',
      },
    },
  },

  'uni-upm-em-2024': {
    subjectLabel: 'Electromagnetism',
    title: 'Final Exam — Physics II (Electromagnetism & Waves)',
    institution: 'Technical University of Madrid (UPM)',
    callLabel: 'Regular Session (Engineering Degree)',
    instructions: 'Standard 1st/2nd year Industrial & Telecommunications Engineering exam (UPM).',
    sourceReference: 'UPM OpenCourseWare — Physics II',
    exercises: {
      'upm-em24-1': {
        title: 'Gauss’s Law in a charged insulating sphere',
        topicTag: 'Electrostatics',
        statement:
          'A solid insulating sphere of radius R carries uniform volume charge density ρ. Find E(r) for r < R and r > R.',
        subquestions: [
          'a) Apply Gauss’s Law inside the sphere (r < R) (1.25 points).',
          'b) Obtain the exterior field (r > R) and verify continuity at r = R (1.25 points).',
        ],
        hint: 'For r < R, the enclosed charge is only Q_enc = ρ · (4/3)πr³.',
        solutionSteps: [
          'Interior (r < R): E·(4πr²) = [ρ·(4/3)πr³] / ε₀ ⇒ E(r) = ρ·r / (3ε₀) (grows linearly).',
          'Exterior (r > R): Q_total = ρ·(4/3)πR³ ⇒ E(r) = ρR³ / (3ε₀r²) = Q_total / (4πε₀r²).',
          'At r = R both formulas give ρR / (3ε₀) ⇒ continuous.',
        ],
        finalAnswer: 'r < R: E = ρr/(3ε₀) · r > R: E = ρR³/(3ε₀r²)',
      },
      'upm-em24-2': {
        title: 'Ampère’s Law in a coaxial cable',
        topicTag: 'Magnetostatics',
        statement:
          'A coaxial cable carries current I along the inner conductor (radius a) and returns −I along the outer shield (radius b > a). Find B(r) for a < r < b and r > b.',
        subquestions: [
          'a) Compute B in the dielectric region between conductors (1.25 points).',
          'b) Compute B outside the coaxial cable for r > b (1.25 points).',
        ],
        hint: 'Apply ∮ B·dl = μ₀·I_enc along circles centered on the cable axis.',
        solutionSteps: [
          'For a < r < b: I_enc = I ⇒ B(r) = μ₀I / (2πr).',
          'For r > b: I_enc = I − I = 0 ⇒ B(r) = 0 (coaxial cable completely confines the magnetic field, preventing interference).',
        ],
        finalAnswer: 'a < r < b: B = μ₀I/(2πr) · r > b: B = 0',
      },
      'upm-em24-3': {
        title: 'Electromagnetic induction on a sliding rod',
        topicTag: 'Faraday’s Law',
        statement:
          'A metal rod of length L = 0.5 m slides at v = 4 m/s along conducting rails with R = 2 Ω in a perpendicular field B = 0.8 T.',
        subquestions: [
          'a) Compute the induced emf and current I (1.25 points).',
          'b) Compute the external force required to maintain constant velocity (1.25 points).',
        ],
        hint: 'ε = B·L·v and the magnetic braking force is F = I·L·B.',
        solutionSteps: [
          'ε = 0.8 · 0.5 · 4 = 1.6 V.',
          'I = 1.6 / 2 = 0.8 A.',
          'F = I·L·B = 0.8 · 0.5 · 0.8 = 0.32 N (mechanical power F·v = 1.28 W = I²R dissipated power).',
        ],
        finalAnswer: 'ε = 1.6 V · I = 0.8 A · F_ext = 0.32 N',
      },
      'upm-em24-4': {
        title: 'Plane electromagnetic wave and Poynting vector',
        topicTag: 'Maxwell’s Equations',
        statement: 'A plane EM wave in vacuum has E(x,t) = 600·cos(kx − ωt) ĵ (V/m).',
        subquestions: [
          'a) Find the amplitude and direction of the magnetic field B (1.25 points).',
          'b) Compute the average intensity I = ⟨S⟩ (μ₀ = 4π×10⁻⁷) (1.25 points).',
        ],
        hint: 'E₀ = c·B₀ and the propagation direction is E × B = +î.',
        solutionSteps: [
          'B₀ = 600 / (3×10⁸) = 2×10⁻⁶ T = 2 μT.',
          'Since propagation is +î and E points along +ĵ, ĵ × k̂ = +î requires B along +k̂.',
          'I = 600² / (2 · 4π×10⁻⁷ · 3×10⁸) ≈ 477.5 W/m².',
        ],
        finalAnswer: 'B₀ = 2 μT (+k̂ direction) · I ≈ 477.5 W/m²',
      },
    },
  },

  'uni-upm-est-2023': {
    subjectLabel: 'Mechanics of Materials',
    title: 'Final Exam — Statics & Mechanics of Materials',
    institution: 'Technical University of Madrid (UPM)',
    callLabel: 'Final Exam (Mechanical / Civil Engineering)',
    instructions: 'Always draw the free-body diagram before writing equilibrium equations.',
    sourceReference: 'UPM — Structural Mechanics & Strength of Materials',
    exercises: {
      'upm-est23-1': {
        title: 'Simply supported beam under uniform load',
        topicTag: 'Shear & Moment Diagrams',
        statement: 'A simply supported beam of span L = 6 m carries a uniformly distributed load q = 8 kN/m.',
        subquestions: [
          'a) Compute support reactions at A and B (1 point).',
          'b) Determine expressions for V(x), M(x), and maximum bending moment (1.5 points).',
        ],
        hint: 'Total load Q = q·L = 48 kN is symmetric; M_max occurs at midspan x = L/2.',
        solutionSteps: [
          'By symmetry R_A = R_B = (8 · 6)/2 = 24 kN.',
          'V(x) = 24 − 8x (vanishes at x = 3 m).',
          'M(x) = 24x − 4x² ⇒ M_max = M(3) = 72 − 36 = 36 kN·m (also qL²/8 = 8·36/8 = 36 kN·m).',
        ],
        finalAnswer: 'R_A = R_B = 24 kN · M_max = 36 kN·m at x = 3 m',
      },
      'upm-est23-2': {
        title: 'Bending design (Navier flexure formula)',
        topicTag: 'Bending',
        statement:
          'The previous beam (M_max = 36 kN·m) has a rectangular cross-section of width b = 10 cm and depth h = 24 cm.',
        subquestions: [
          'a) Compute the moment of inertia I_z = bh³/12 (1 point).',
          'b) Compute maximum normal stress σ_max and check whether it satisfies σ_adm = 40 MPa (1.5 points).',
        ],
        hint: 'Use meters (b = 0.10 m, h = 0.24 m, y_max = h/2 = 0.12 m).',
        solutionSteps: [
          'I_z = 0.10 · (0.24)³ / 12 = 1.152×10⁻⁴ m⁴.',
          'σ_max = (36×10³ · 0.12) / (1.152×10⁻⁴) = 37.5×10⁶ Pa = 37.5 MPa.',
          'Since 37.5 MPa ≤ 40 MPa, the section PASSES safely.',
        ],
        finalAnswer: 'I_z = 1.152×10⁻⁴ m⁴ · σ_max = 37.5 MPa ≤ 40 MPa (PASS)',
      },
      'upm-est23-3': {
        title: 'Torsion in a transmission shaft',
        topicTag: 'Torsion',
        statement: 'A solid circular shaft of diameter d = 40 mm transmits a torque T = 500 N·m.',
        subquestions: [
          'a) Compute the polar moment of inertia J = πd⁴/32 (1 point).',
          'b) Obtain the maximum shear stress τ_max in MPa (1.5 points).',
        ],
        hint: 'r = d/2 = 0.02 m.',
        solutionSteps: [
          'J = π · (0.04)⁴ / 32 ≈ 2.513×10⁻⁷ m⁴.',
          'τ_max = (500 · 0.02) / (2.513×10⁻⁷) ≈ 39.8 MPa.',
        ],
        finalAnswer: 'J ≈ 2.51×10⁻⁷ m⁴ · τ_max ≈ 39.8 MPa',
      },
      'upm-est23-4': {
        title: 'Euler critical buckling load',
        topicTag: 'Buckling',
        statement:
          'A pinned-pinned steel column (E = 200 GPa) has length L = 4 m and minimum moment of inertia I = 2×10⁻⁶ m⁴.',
        subquestions: [
          'a) Compute the Euler critical load P_cr (1.5 points).',
          'b) If both ends were fixed (L_eff = L/2), by what factor would P_cr increase? (1 point).',
        ],
        hint: 'P_cr = π²EI / (L_eff)².',
        solutionSteps: [
          'Pinned-pinned (L_eff = L = 4 m): P_cr = π² · (200×10⁹) · (2×10⁻⁶) / 16 ≈ 246.7 kN.',
          'Fixed-fixed (L_eff = L/2): dividing the denominator by 4 multiplies P_cr by 4 (≈ 987 kN).',
        ],
        finalAnswer: 'P_cr ≈ 246.7 kN · Fixed-fixed: ×4 (≈ 987 kN)',
      },
    },
  },

  'uni-ub-qfis-2024': {
    subjectLabel: 'Physical Chemistry',
    title: 'Final Exam — Chemical Thermodynamics & Kinetics',
    institution: 'University of Barcelona (UB)',
    callLabel: 'Regular Session (Chemistry Degree)',
    instructions: 'Constants: R = 8.314 J/(mol·K), F = 96485 C/mol.',
    sourceReference: 'Faculty of Chemistry — University of Barcelona',
    exercises: {
      'ub-qf24-1': {
        title: 'Gibbs free energy and equilibrium temperature',
        topicTag: 'Chemical Thermodynamics',
        statement:
          'A reaction has ΔH° = −40.0 kJ/mol and ΔS° = −100 J/(mol·K) (assumed constant with T).',
        subquestions: [
          'a) Compute ΔG° at 298 K and state whether it is spontaneous under standard conditions (1.25 points).',
          'b) Find the equilibrium temperature T_eq above which it stops being spontaneous (1.25 points).',
        ],
        hint: 'Watch units carefully: convert ΔS° to −0.100 kJ/(mol·K).',
        solutionSteps: [
          'ΔG°(298 K) = −40.0 − 298·(−0.100) = −40.0 + 29.8 = −10.2 kJ/mol < 0 ⇒ spontaneous.',
          'ΔG° = 0 ⇒ T_eq = (−40.0) / (−0.100) = 400 K (126.85 °C). Above 400 K, ΔG° > 0.',
        ],
        finalAnswer: 'ΔG°(298 K) = −10.2 kJ/mol (spontaneous) · T_eq = 400 K',
      },
      'ub-qf24-2': {
        title: 'First-order kinetics and half-life',
        topicTag: 'Kinetics',
        statement: 'The decomposition of N₂O₅ follows first-order kinetics with k = 3.465×10⁻⁴ s⁻¹ at 300 K.',
        subquestions: [
          'a) Compute the half-life t₁/₂ in minutes (1.25 points).',
          'b) What percentage of N₂O₅ remains unreacted after 100 minutes? (1.25 points).',
        ],
        hint: 't₁/₂ = ln(2) / k and [A]/[A]₀ = e^(−kt).',
        solutionSteps: [
          't₁/₂ = 0.693 / (3.465×10⁻⁴) = 2000 s = 33.33 minutes.',
          '100 minutes corresponds to exactly 3 half-lives (100 / 33.33 = 3).',
          'Remaining fraction: (1/2)³ = 1/8 = 12.5%.',
        ],
        finalAnswer: 't₁/₂ = 33.3 min · Remaining after 100 min = 12.5%',
      },
      'ub-qf24-3': {
        title: 'Buffer solution (Henderson–Hasselbalch)',
        topicTag: 'Acid-Base Equilibrium',
        statement: '1 L of buffer is prepared with 0.30 mol NH₃ and 0.20 mol NH₄Cl (pK_a of NH₄⁺ = 9.25).',
        subquestions: [
          'a) Compute the initial pH of the buffer (1.25 points).',
          'b) Compute the pH after adding 0.05 mol HCl with no volume change (1.25 points).',
        ],
        hint: 'Strong HCl reacts quantitatively with NH₃ converting it into NH₄⁺.',
        formulasUsed: ['pH = pK_a + log([Base]/[Acid])'],
        solutionSteps: [
          'pH_initial = 9.25 + log(0.30 / 0.20) = 9.25 + 0.176 = 9.43.',
          'After adding 0.05 mol HCl: n(NH₃) = 0.25 mol; n(NH₄⁺) = 0.25 mol.',
          'pH_final = 9.25 + log(0.25 / 0.25) = 9.25 (dropped by only 0.18 units).',
        ],
        finalAnswer: 'pH_initial = 9.43 · pH_final = 9.25',
      },
      'ub-qf24-4': {
        title: 'Nernst equation in a concentration cell',
        topicTag: 'Electrochemistry',
        statement: 'Compute the cell potential E at 25 °C for the concentration cell Ag | Ag⁺(0.01 M) || Ag⁺(1.0 M) | Ag.',
        subquestions: [
          'a) Identify which half-cell acts as the cathode and compute E (2.5 points).',
        ],
        hint: 'E° = 0 V, n = 1, and the spontaneous process equalizes concentrations (reduction in the more concentrated side).',
        formulasUsed: ['E = E° − (0.0592 / n) log([dilute]/[concentrated])'],
        solutionSteps: [
          'Cathode: 1.0 M half-cell (Ag⁺ is reduced). Anode: 0.01 M half-cell.',
          'Q = 0.01 / 1.0 = 10⁻² ⇒ log Q = −2.',
          'E = 0 − (0.0592 / 1)·(−2) = +0.1184 V ≈ 118 mV.',
        ],
        finalAnswer: 'Cathode: 1.0 M · E = +0.118 V',
      },
    },
  },

  'eso-mat-4-2024': {
    subjectLabel: 'Secondary Mathematics (Grade 10)',
    title: 'Comprehensive Final Exam — Academic Mathematics (Grade 10)',
    institution: 'Official Secondary Curriculum (National Model)',
    institutionShort: 'Secondary',
    callLabel: 'Regular Final Assessment',
    instructions: 'Solve all 4 exercises showing every intermediate calculation.',
    sourceReference: 'Official Secondary Curriculum (Grade 10)',
    exercises: {
      'eso-m24-1': {
        title: 'Quadratic equations and linear systems',
        topicTag: 'Algebra',
        statement: 'a) Solve 2x² − 7x + 3 = 0.\nb) Solve the system: 2x + y = 9 ; x − y = 3.',
        subquestions: [
          'a) Quadratic equation (1.25 points).',
          'b) 2×2 linear system (1.25 points).',
        ],
        hint: 'In the system, add the two equations directly to eliminate y.',
        solutionSteps: [
          'Δ = (−7)² − 4(2)(3) = 49 − 24 = 25 ⇒ x = (7 ± 5)/4 ⇒ x₁ = 3, x₂ = 1/2.',
          'Adding both equations: 3x = 12 ⇒ x = 4. Then 4 − y = 3 ⇒ y = 1.',
        ],
        finalAnswer: 'a) x = 3 and x = 1/2 · b) x = 4, y = 1',
      },
      'eso-m24-2': {
        title: 'Trigonometry applied to heights',
        topicTag: 'Trigonometry',
        statement:
          'From a point on the ground 30 m away from the base of a communications tower, the top is observed at an elevation angle of 60°.',
        subquestions: [
          'a) Calculate the exact and approximate height of the tower (1.5 points).',
          'b) Calculate the length of a straight guy-wire from that point to the top (1 point).',
        ],
        hint: 'tan(60°) = √3 ≈ 1.732 and cos(60°) = 0.5.',
        solutionSteps: [
          'h = 30 · tan(60°) = 30√3 ≈ 51.96 m.',
          'L = 30 / cos(60°) = 30 / 0.5 = 60 m.',
        ],
        finalAnswer: 'Height h ≈ 51.96 m · Guy-wire L = 60 m',
      },
      'eso-m24-3': {
        title: 'Parabola analysis',
        topicTag: 'Functions',
        statement: 'Given the quadratic function f(x) = x² − 4x + 3:',
        subquestions: [
          'a) Find the vertex coordinates and state whether it is a maximum or minimum (1.25 points).',
          'b) Find the X- and Y-axis intercepts (1.25 points).',
        ],
        hint: 'x_v = −b/(2a) and since a = 1 > 0 the parabola opens upward.',
        solutionSteps: [
          'x_v = 4/2 = 2; y_v = 4 − 8 + 3 = −1 ⇒ Vertex (2, −1), global minimum.',
          'Y-intercept: (0, 3). X-intercepts: x² − 4x + 3 = 0 ⇒ (1, 0) and (3, 0).',
        ],
        finalAnswer: 'Vertex (2, −1) minimum · Intercepts: (0,3), (1,0), (3,0)',
      },
      'eso-m24-4': {
        title: 'Compound probability without replacement',
        topicTag: 'Probability',
        statement: 'An urn contains 3 red balls and 5 blue balls. Two balls are drawn successively without replacement.',
        subquestions: [
          'a) Probability that both are red (1.25 points).',
          'b) Probability that they are of different colors (1.25 points).',
        ],
        hint: 'After drawing the first ball, 7 balls remain in the urn.',
        solutionSteps: [
          'P(RR) = (3/8)·(2/7) = 6/56 = 3/28 ≈ 10.7%.',
          'P(RB) + P(BR) = (3/8)(5/7) + (5/8)(3/7) = 30/56 = 15/28 ≈ 53.6%.',
        ],
        finalAnswer: 'a) 3/28 (10.7%) · b) 15/28 (53.6%)',
      },
    },
  },

  'eso-fq-4-2024': {
    subjectLabel: 'Physics & Chemistry (Grade 10)',
    title: 'Comprehensive Final Exam — Physics & Chemistry (Grade 10)',
    institution: 'Official Secondary Curriculum (National Model)',
    institutionShort: 'Secondary',
    callLabel: 'Regular Final Assessment',
    instructions: 'Use g = 9.8 m/s². Express all answers in SI units.',
    sourceReference: 'Official Secondary Curriculum (Grade 10)',
    exercises: {
      'eso-fq24-1': {
        title: 'Vehicle braking (Uniformly Accelerated Motion)',
        topicTag: 'Kinematics',
        statement:
          'A car travels at 72 km/h and brakes with constant acceleration a = −4 m/s² until coming to a stop.',
        subquestions: [
          'a) How long does it take to stop? (1.25 points).',
          'b) What distance does it travel while braking? (1.25 points).',
        ],
        hint: 'First convert 72 km/h to m/s by dividing by 3.6.',
        solutionSteps: [
          'v₀ = 72 / 3.6 = 20 m/s ; v_f = 0.',
          '0 = 20 − 4t ⇒ t = 5 s.',
          'Δx = 20·5 + ½(−4)(5²) = 100 − 50 = 50 m.',
        ],
        finalAnswer: 't = 5 s · Braking distance = 50 m',
      },
      'eso-fq24-2': {
        title: 'Newton’s 2nd Law with friction',
        topicTag: 'Dynamics',
        statement:
          'A 20 kg crate is pulled horizontally by a force F = 100 N across a floor with friction coefficient μ = 0.2.',
        subquestions: [
          'a) Compute the friction force F_r (1.25 points).',
          'b) Compute the acceleration of the crate (1.25 points).',
        ],
        hint: 'On a horizontal surface with no vertical applied forces, N = m·g.',
        solutionSteps: [
          'N = 20 · 9.8 = 196 N ⇒ F_r = 0.2 · 196 = 39.2 N.',
          'a = (100 − 39.2) / 20 = 60.8 / 20 = 3.04 m/s².',
        ],
        finalAnswer: 'F_r = 39.2 N · a = 3.04 m/s²',
      },
      'eso-fq24-3': {
        title: 'Series-parallel circuit and Ohm’s Law',
        topicTag: 'Electricity',
        statement:
          'A 12 V battery powers a resistor R₁ = 4 Ω in series with a parallel pair R₂ = 6 Ω and R₃ = 3 Ω.',
        subquestions: [
          'a) Calculate the total equivalent resistance of the circuit (1.25 points).',
          'b) Calculate the total current I and power delivered by the battery (1.25 points).',
        ],
        hint: 'First solve the 6 Ω ‖ 3 Ω parallel pair and add the result to R₁.',
        solutionSteps: [
          '1/R_p = 1/6 + 1/3 = 3/6 ⇒ R_p = 2 Ω.',
          'R_eq = 4 + 2 = 6 Ω.',
          'I = 12 / 6 = 2 A ; P = 12 · 2 = 24 W.',
        ],
        finalAnswer: 'R_eq = 6 Ω · I = 2 A · P = 24 W',
      },
      'eso-fq24-4': {
        title: 'Methane combustion stoichiometry',
        topicTag: 'Chemistry / Stoichiometry',
        statement:
          'In the complete combustion of 32 g of methane CH₄ (M = 16 g/mol) with excess oxygen:\n  CH₄ + 2 O₂ → CO₂ + 2 H₂O',
        subquestions: [
          'a) How many moles of CH₄ react? (1 point).',
          'b) How many grams of water H₂O (M = 18 g/mol) are produced? (1.5 points).',
        ],
        hint: 'Every 1 mol of CH₄ yields 2 mol of H₂O.',
        solutionSteps: [
          'n(CH₄) = 32 / 16 = 2 moles.',
          '1:2 ratio ⇒ n(H₂O) = 4 moles.',
          'm(H₂O) = 4 · 18 = 72 g of water.',
        ],
        finalAnswer: 'a) 2 mol CH₄ · b) 72 g of H₂O',
      },
    },
  },

  'pau-ucm-fis-2023': {
    subjectLabel: 'Physics',
    title: 'EvAU Physics — Regular Session',
    institution: 'Complutense University of Madrid (UCM)',
    callLabel: 'Regular Session (June)',
    instructions: 'Solve all 4 problems covering Waves, Induction, Gravitation, and Optics.',
    sourceReference: 'Madrid EvAU Model (UCM)',
    exercises: {
      'ucm-fis23-1': {
        title: 'Traveling harmonic wave on a string',
        topicTag: 'Waves',
        statement:
          'A transverse wave follows the equation y(x,t) = 0.04 · sin(10π·t − 2π·x) in SI units.',
        subquestions: [
          'a) Determine amplitude, frequency, wavelength, and propagation speed (1.5 points).',
          'b) Compute the maximum transverse vibration speed of a point on the string (1 point).',
        ],
        hint: 'Compare directly with A·sin(ωt − kx) where ω = 2πf and k = 2π/λ.',
        solutionSteps: [
          'A = 0.04 m; ω = 10π rad/s ⇒ f = 5 Hz.',
          'k = 2π rad/m ⇒ λ = 1 m; v = λ·f = 5 m/s (+X direction).',
          'v_y,max = A·ω = 0.04 · 10π ≈ 1.26 m/s.',
        ],
        finalAnswer: 'A = 0.04 m · f = 5 Hz · λ = 1 m · v = 5 m/s · v_y,max ≈ 1.26 m/s',
      },
      'ucm-fis23-2': {
        title: 'Faraday’s Law in a rotating coil',
        topicTag: 'Electromagnetic Induction',
        statement: 'A coil with N = 50 turns and area S = 0.02 m² rotates at ω = 100 rad/s in a field B = 0.4 T.',
        subquestions: [
          'a) Express the magnetic flux Φ(t) and induced emf ε(t) (1.5 points).',
          'b) Compute the peak induced emf (1 point).',
        ],
        hint: 'Φ(t) = N·B·S·cos(ωt) and ε(t) = −dΦ/dt.',
        solutionSteps: [
          'Φ(t) = 50 · 0.4 · 0.02 · cos(100t) = 0.4 · cos(100t) Wb.',
          'ε(t) = −dΦ/dt = 40 · sin(100t) V ⇒ ε_max = 40 V.',
        ],
        finalAnswer: 'ε(t) = 40·sin(100t) V · ε_max = 40 V',
      },
      'ucm-fis23-3': {
        title: 'Escape velocity on Mars',
        topicTag: 'Gravitation',
        statement: 'Mars has mass M = 6.42×10²³ kg and radius R = 3390 km.',
        subquestions: [
          'a) Compute the surface gravitational acceleration g on Mars (1.25 points).',
          'b) Determine the escape velocity from the Martian surface (1.25 points).',
        ],
        hint: 'v_esc = √(2GM/R) = √(2gR).',
        solutionSteps: [
          'g = (6.67×10⁻¹¹ · 6.42×10²³) / (3.39×10⁶)² = 3.726 m/s² ≈ 3.73 m/s².',
          'v_esc = √(2GM/R) = √[(2 · 6.67×10⁻¹¹ · 6.42×10²³) / (3.39×10⁶)] ≈ 5026 m/s ≈ 5.03 km/s.',
        ],
        finalAnswer: 'g_Mars ≈ 3.73 m/s² · v_esc ≈ 5.03 km/s',
      },
      'ucm-fis23-4': {
        title: 'Critical angle in an optical fiber',
        topicTag: 'Wave Optics',
        statement: 'An optical fiber has a core refractive index n₁ = 1.52 and cladding index n₂ = 1.44.',
        subquestions: [
          'a) Compute the critical angle for total internal reflection (1.5 points).',
          'b) Compute the speed of light inside the core (1 point).',
        ],
        hint: 'sin(θ_c) = n₂ / n₁.',
        formulasUsed: ['sin θ_c = n₂ / n₁', 'v = c / n₁'],
        solutionSteps: [
          'sin θ_c = 1.44 / 1.52 ≈ 0.9474 ⇒ θ_c ≈ 71.3°.',
          'v = 3×10⁸ / 1.52 ≈ 1.97×10⁸ m/s.',
        ],
        finalAnswer: 'θ_c ≈ 71.3° · v_core ≈ 1.97×10⁸ m/s',
      },
    },
  },
};

export const OFFICIAL_EXAM_REPOSITORIES_EN: Record<string, OfficialExamRepositoryEn> = {
  'repo-ucm': {
    title: 'Official EvAU / PAU Madrid Archive',
    institution: 'Complutense University of Madrid (UCM)',
    stageLabel: 'High School / PAU',
    description:
      'Official exam papers, grading rubrics, and sample models across all Madrid entrance sessions.',
  },
  'repo-ugr': {
    title: 'Andalusian Unified District — PEvAU',
    institution: 'University of Granada / Regional Ministry',
    stageLabel: 'High School / PAU',
    description:
      'Public historical archive with official exams and guidelines for Physics, Mathematics, and Chemistry.',
  },
  'repo-cat': {
    title: 'PAU Exams & Grading Guidelines (Catalonia)',
    institution: 'Generalitat de Catalunya / UB',
    stageLabel: 'High School / PAU',
    description:
      'Complete official collection of PAU exams with downloadable PDF grading guidelines.',
  },
  'repo-upm': {
    title: 'UPM OpenCourseWare (OCW)',
    institution: 'Technical University of Madrid',
    stageLabel: 'University / Engineering',
    description:
      'Open undergraduate Engineering courses with worked problems and university final exams.',
  },
  'repo-mit': {
    title: 'MIT OpenCourseWare Exams Archive',
    institution: 'Massachusetts Institute of Technology',
    stageLabel: 'University / STEM',
    description:
      'Midterm and final exams with solutions for 18.01, 18.06, 8.01, 8.02, and engineering degrees.',
  },
  'repo-isaac': {
    title: 'Isaac Physics (University of Cambridge)',
    institution: 'University of Cambridge',
    stageLabel: 'High School & University',
    description:
      'Free problem bank for advanced Physics, Mathematics, and Chemistry with progressive hints.',
  },
};
