import type { TopicTuple } from '../syllabusBuilder';

export const PHYSICS_UNI: TopicTuple[] = [
  [
    'uni-p-01',
    { es: 'Mecánica Clásica', en: 'Classical Mechanics' },
    {
      es: 'Tema 1: Cinemática Vectorial y Dinámica de Sistemas',
      en: 'Topic 1: Vector Kinematics & Systems of Particles',
    },
    {
      es: 'Sistemas de referencia no inerciales, Coriolis, centro de masas y sistemas de masa variable.',
      en: 'Non-inertial reference frames, Coriolis force, center of mass, and variable-mass systems.',
    },
    'ballistics',
    [
      [
        'uni-p-01-1',
        {
          es: 'Sistemas de Referencia No Inerciales y Coriolis',
          en: 'Non-Inertial Frames & the Coriolis Force',
        },
        {
          es: 'Fuerzas ficticias: centrífuga, de Coriolis y de Euler en marcos rotatorios.',
          en: 'Fictitious forces: centrifugal, Coriolis, and Euler terms in rotating frames.',
        },
        [
          {
            es: 'F_inercial = −m·a_arrastre − 2m(ω × v′) − m·ω × (ω × r′).',
            en: 'F_inertial = −m·a_frame − 2m(ω × v′) − m·ω × (ω × r′).',
          },
          {
            es: 'La fuerza de Coriolis −2m(ω × v′) desvía corrientes atmosféricas y péndulo de Foucault.',
            en: 'The Coriolis force −2m(ω × v′) deflects atmospheric winds and the Foucault pendulum.',
          },
          {
            es: 'La fuerza centrífuga apunta radialmente hacia fuera con magnitud mω²r⊥.',
            en: 'Centrifugal force points radially outward with magnitude mω²r⊥.',
          },
        ],
        [
          {
            es: 'Un proyectil se mueve hacia el norte en el hemisferio norte. ¿Hacia dónde lo desvía Coriolis?',
            en: 'A projectile moves northward in the Northern Hemisphere. Which way does Coriolis deflect it?',
          },
          [
            {
              es: 'ω apunta hacia el polo norte; v′ hacia el norte tangente a la Tierra.',
              en: 'ω points toward the North Pole; v′ points north tangent to Earth.',
            },
            {
              es: '−2m(ω × v′) apunta hacia la derecha (este).',
              en: '−2m(ω × v′) points to the right (eastward).',
            },
          ],
          { es: 'Desviación hacia el este (derecha)', en: 'Deflection to the east (right)' },
        ],
        '\\vec{F}_{\\text{Cor}} = -2m(\\vec{\\omega} \\times \\vec{v}^{\\prime}) \\; ; \\; \\vec{F}_{\\text{cf}} = -m\\,\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r}^{\\prime})',
        'vector_sum',
        [
          {
            es: 'La fuerza de Coriolis actúa solo si la partícula:',
            en: 'The Coriolis force acts only if the particle:',
          },
          [
            { es: 'Está en reposo en el marco rotatorio', en: 'Is at rest in the rotating frame' },
            {
              es: 'Se mueve respecto al marco rotatorio (v′ ≠ 0)',
              en: 'Moves relative to the rotating frame (v′ ≠ 0)',
            },
            { es: 'Tiene carga eléctrica', en: 'Carries electric charge' },
          ],
          1,
          {
            es: 'Si v′ = 0, el producto vectorial ω × v′ es nulo.',
            en: 'If v′ = 0, the cross product ω × v′ vanishes.',
          },
        ],
        [
          {
            es: 'En el hemisferio norte, los ciclones giran en sentido:',
            en: 'In the Northern Hemisphere, cyclones rotate:',
          },
          [
            { es: 'Antihorario', en: 'Counterclockwise' },
            { es: 'Horario', en: 'Clockwise' },
            { es: 'No giran', en: 'They do not spin' },
          ],
          0,
          {
            es: 'Coriolis desvía el aire entrante hacia la derecha creando giro antihorario.',
            en: 'Coriolis deflects inflowing air to the right, producing counterclockwise circulation.',
          },
        ],
      ],
      [
        'uni-p-01-2',
        {
          es: 'Centro de Masas y Teoremas de Conservación',
          en: 'Center of Mass & Conservation Theorems',
        },
        {
          es: 'Movimiento del CM, momento lineal total y energía cinética relativa (Teorema de König).',
          en: "CM motion, total linear momentum, and relative kinetic energy (König's theorem).",
        },
        [
          'R_CM = (1/M) ∑ mᵢ rᵢ; F_ext = M · a_CM.',
          {
            es: 'Teorema de König: E_k = ½ M v_CM² + E_k,rel.',
            en: "König's theorem: K = ½ M v_CM² + K_rel.",
          },
          {
            es: 'Si F_ext = 0, P_total = cte aunque existan explosiones o choques internos.',
            en: 'If F_ext = 0, P_total is constant even across internal collisions or explosions.',
          },
        ],
        [
          {
            es: 'Dos masas m₁ = 2 kg en x=0 y m₂ = 6 kg en x=4 m. Halla x_CM.',
            en: 'Two masses m₁ = 2 kg at x=0 and m₂ = 6 kg at x=4 m. Find x_CM.',
          },
          ['x_CM = (2·0 + 6·4) / (2 + 6) = 24 / 8 = 3 m.'],
          'x_CM = 3 m',
        ],
        '\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{CM}} \\; ; \\; K = \\frac{1}{2}Mv_{\\text{CM}}^2 + K_{\\text{rel}}',
        'torque_lever',
        [
          {
            es: 'Las fuerzas internas de un sistema pueden cambiar:',
            en: 'Internal forces within a system can change:',
          },
          [
            { es: 'El momento lineal total', en: 'Total linear momentum' },
            { es: 'La energía cinética interna', en: 'Internal kinetic energy' },
            { es: 'La aceleración del CM', en: 'Center-of-mass acceleration' },
          ],
          1,
          {
            es: 'Las fuerzas internas cancelan por 3ª ley de Newton, pero sí hacen trabajo interno.',
            en: "Internal forces cancel in pairs by Newton's 3rd law, yet still perform internal work.",
          },
        ],
        [
          {
            es: 'Un patinador encoge los brazos y gira más rápido porque:',
            en: 'A figure skater pulls in their arms and spins faster because:',
          },
          [
            {
              es: 'Se conserva L y disminuye I',
              en: 'Angular momentum L is conserved as I decreases',
            },
            { es: 'Aumenta su masa', en: 'Their mass increases' },
            { es: 'Hay un par externo', en: 'An external torque acts' },
          ],
          0,
          {
            es: 'L = I·ω = cte ⇒ menor I implica mayor ω.',
            en: 'L = I·ω = const ⇒ smaller I yields larger ω.',
          },
        ],
      ],
      [
        'uni-p-01-3',
        {
          es: 'Sistemas de Masa Variable: Ecuación del Cohete',
          en: 'Variable-Mass Systems: The Rocket Equation',
        },
        {
          es: 'Impulso específico y ecuación de Tsiolkovski en propulsión espacial.',
          en: 'Specific impulse and the Tsiolkovsky rocket equation in space propulsion.',
        },
        [
          {
            es: 'El empuje es F_empuje = v_e · |dm/dt|.',
            en: 'Thrust magnitude is F_thrust = v_e · |dm/dt|.',
          },
          {
            es: 'Ecuación de Tsiolkovski (sin gravedad): Δv = v_e · ln(m₀ / m_f).',
            en: 'Tsiolkovsky equation (gravity-free): Δv = v_e · ln(m₀ / m_f).',
          },
          {
            es: 'Lograr grandes Δv exige relaciones de masa exponenciales o cohetes multietapa.',
            en: 'Large Δv requires exponential mass ratios or multistage rockets.',
          },
        ],
        [
          {
            es: 'Un cohete con v_e = 3000 m/s reduce su masa de m₀ = 100 t a m_f = 36,8 t (e⁻¹). Halla Δv.',
            en: 'A rocket with v_e = 3000 m/s drops mass from m₀ = 100 t to m_f = 36.8 t (e⁻¹). Find Δv.',
          },
          [
            'ln(m₀ / m_f) = ln(e) = 1.',
            'Δv = 3000 · 1 = 3000 m/s.',
          ],
          'Δv = 3000 m/s',
        ],
        '\\Delta v = v_e \\ln\\!\\left(\\frac{m_0}{m_f}\\right)',
        'ballistic_decomp',
        [
          {
            es: 'Según Tsiolkovski, si duplicamos la velocidad de escape v_e, Δv:',
            en: 'According to Tsiolkovsky, doubling exhaust velocity v_e changes Δv by:',
          },
          [
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se cuadruplica', en: 'Quadruples' },
            { es: 'Aumenta en ln 2', en: 'Increases by ln 2' },
          ],
          0,
          {
            es: 'Δv es directamente proporcional a v_e.',
            en: 'Δv is directly proportional to v_e.',
          },
        ],
        [
          {
            es: 'La fuerza de empuje de un cohete en el vacío existe gracias a:',
            en: 'Rocket thrust in vacuum works because of:',
          },
          [
            { es: 'Empujar contra el aire', en: 'Pushing against outside air' },
            {
              es: 'Conservación del momento lineal con los gases expulsados',
              en: 'Momentum conservation with expelled exhaust gases',
            },
            { es: 'La gravedad solar', en: 'Solar gravity' },
          ],
          1,
          {
            es: 'El vacío mejora de hecho el rendimiento de la tobera.',
            en: 'Vacuum actually improves nozzle expansion performance.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-02',
    { es: 'Mecánica Clásica', en: 'Classical Mechanics' },
    {
      es: 'Tema 2: Dinámica del Sólido Rígido',
      en: 'Topic 2: Rigid Body Dynamics',
    },
    {
      es: 'Momento de inercia, teorema de Steiner, rodadura sin deslizamiento y precesión giroscópica.',
      en: 'Moment of inertia, parallel-axis theorem, rolling without slipping, and gyroscopic precession.',
    },
    'balance',
    [
      [
        'uni-p-02-1',
        {
          es: 'Tensor de Inercia y Teorema de Steiner',
          en: 'Inertia Tensor & Parallel-Axis Theorem',
        },
        {
          es: 'Distribución continua de masa I = ∫ r² dm y traslación de ejes paralelos.',
          en: 'Continuous mass distribution I = ∫ r² dm and parallel-axis shifts.',
        },
        [
          {
            es: 'I = ∫ r⊥² dm depende de la masa y de cómo está distribuida respecto al eje.',
            en: 'I = ∫ r⊥² dm depends on mass and how far it sits from the rotation axis.',
          },
          {
            es: 'Steiner (ejes paralelos): I = I_CM + M·d².',
            en: 'Parallel-axis theorem (Steiner): I = I_CM + M·d².',
          },
          {
            es: 'Disco sólido: ½MR²; esfera sólida: ⅖MR²; varilla por extremo: ⅓ML².',
            en: 'Solid disk: ½MR²; solid sphere: ⅖MR²; rod about end: ⅓ML².',
          },
        ],
        [
          {
            es: 'Calcula I de un disco (M = 4 kg, R = 0,5 m) respecto a un eje paralelo por su borde.',
            en: 'Find I of a solid disk (M = 4 kg, R = 0.5 m) about a parallel axis through its rim.',
          },
          [
            'I_CM = ½MR² = ½(4)(0.25) = 0.5 kg·m².',
            {
              es: 'Por Steiner (d = R): I = 0,5 + 4·0,25 = 1,5 kg·m².',
              en: 'By parallel-axis theorem (d = R): I = 0.5 + 4·0.25 = 1.5 kg·m².',
            },
          ],
          'I = 1.5 kg·m²',
        ],
        'I = I_{\\text{CM}} + M d^2',
        'torque_lever',
        [
          {
            es: '¿Qué objeto baja más rápido por una rampa rodando sin deslizar (igual M y R)?',
            en: 'Which object rolls fastest down a ramp without slipping (same M and R)?',
          },
          [
            { es: 'Aro hueco (I = MR²)', en: 'Hollow hoop (I = MR²)' },
            { es: 'Cilindro macizo (I = ½MR²)', en: 'Solid cylinder (I = ½MR²)' },
            { es: 'Esfera maciza (I = ⅖MR²)', en: 'Solid sphere (I = ⅖MR²)' },
          ],
          2,
          {
            es: 'Menor factor I/(MR²) deja más energía disponible para la traslación.',
            en: 'Smaller dimensionless ratio I/(MR²) leaves more energy for translation.',
          },
        ],
        [
          {
            es: 'Al alejar un eje paralelo una distancia d del CM, el momento de inercia:',
            en: 'Shifting a parallel axis a distance d away from the CM makes moment of inertia:',
          },
          [
            { es: 'Siempre aumenta en Md²', en: 'Always increase by Md²' },
            { es: 'Disminuye', en: 'Decrease' },
            { es: 'No cambia', en: 'Stay unchanged' },
          ],
          0,
          {
            es: 'I_CM es siempre el mínimo entre ejes paralelos.',
            en: 'I_CM is always the minimum among parallel axes.',
          },
        ],
      ],
      [
        'uni-p-02-2',
        { es: 'Rodadura sin Deslizamiento', en: 'Rolling Without Slipping' },
        {
          es: 'Acoplamiento cinemático v_CM = ωR y papel del rozamiento estático.',
          en: 'Kinematic coupling v_CM = ωR and the role of static friction.',
        },
        [
          {
            es: 'En rodadura pura el punto de contacto tiene velocidad instantánea nula: v_CM = ωR.',
            en: 'In pure rolling the contact point is instantaneously at rest: v_CM = ωR.',
          },
          {
            es: 'El rozamiento estático aporta el par pero NO disipa energía mecánica.',
            en: 'Static friction supplies the torque yet dissipates ZERO mechanical energy.',
          },
          'K = ½Mv_CM² + ½I_CM ω² = ½Mv_CM² [1 + I_CM/(MR²)].',
        ],
        [
          {
            es: 'Un cilindro macizo rueda sin deslizar bajando una altura h = 3 m. Halla v_CM.',
            en: 'A solid cylinder rolls without slipping down a height h = 3 m. Find v_CM.',
          },
          [
            'Mgh = ½Mv² + ½(½MR²)(v/R)² = ¾Mv².',
            'v = √(4gh/3) = √(4·9.8·3/3) ≈ 6.26 m/s.',
          ],
          'v_CM ≈ 6.26 m/s',
        ],
        'v_{\\text{CM}} = \\omega R \\; ; \\; K = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2',
        'torque_lever',
        [
          {
            es: 'En rodadura pura sin deslizamiento, el trabajo realizado por el rozamiento estático es:',
            en: 'In pure rolling without slipping, the work done by static friction is:',
          },
          [
            { es: 'Negativo', en: 'Negative' },
            { es: 'Cero', en: 'Zero' },
            { es: 'Positivo', en: 'Positive' },
          ],
          1,
          {
            es: 'El punto de aplicación del rozamiento tiene velocidad instantánea cero.',
            en: 'The point of contact has zero instantaneous velocity.',
          },
        ],
        [
          {
            es: 'La aceleración de un aro (I = MR²) bajando un plano inclinado θ es:',
            en: 'The acceleration of a hoop (I = MR²) rolling down an incline θ is:',
          },
          ['g·sinθ', '(1/2)g·sinθ', '(2/3)g·sinθ'],
          1,
          'a = g·sinθ / (1 + I/MR²) = g·sinθ / 2.',
        ],
      ],
      [
        'uni-p-02-3',
        { es: 'Momento Angular y Precesión Giroscópica', en: 'Angular Momentum & Gyroscopic Precession' },
        {
          es: 'Ecuación τ = dL/dt en 3D y dinámica de peonzas y giroscopios.',
          en: '3D torque equation τ = dL/dt and the dynamics of tops and gyroscopes.',
        },
        [
          {
            es: 'Un par perpendicular al momento angular L cambia su dirección sin cambiar su módulo.',
            en: 'A torque perpendicular to angular momentum L turns its direction without changing |L|.',
          },
          {
            es: 'Velocidad angular de precesión estacionaria: Ω_p = τ / L = Mgr / (Iω).',
            en: 'Steady precession angular rate: Ω_p = τ / L = Mgr / (Iω).',
          },
          {
            es: 'Los giroscopios se usan en navegación inercial y orientación de satélites.',
            en: 'Gyroscopes are used in inertial navigation and spacecraft attitude control.',
          },
        ],
        [
          {
            es: 'Una rueda gira con L = 20 kg·m²/s y recibe un par gravitatorio perpendicular τ = 4 N·m. Halla Ω_p.',
            en: 'A spinning wheel has L = 20 kg·m²/s under a perpendicular torque τ = 4 N·m. Find Ω_p.',
          },
          ['Ω_p = τ / L = 4 / 20 = 0.2 rad/s.'],
          'Ω_p = 0.2 rad/s',
        ],
        '\\vec{\\tau} = \\frac{d\\vec{L}}{dt} \\; ; \\; \\Omega_p = \\frac{Mgr}{I\\omega}',
        'vector_sum',
        [
          {
            es: 'Si un giroscopio gira más rápido (mayor ω), su velocidad de precesión Ω_p:',
            en: 'If a gyroscope spins faster (larger ω), its precession rate Ω_p:',
          },
          [
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'Aumenta', en: 'Increases' },
            { es: 'Se invierte', en: 'Reverses' },
          ],
          0,
          {
            es: 'Ω_p = Mgr/(Iω) es inversamente proporcional a ω.',
            en: 'Ω_p = Mgr/(Iω) is inversely proportional to spin speed ω.',
          },
        ],
        [
          {
            es: 'Para que haya precesión estacionaria, el par externo τ debe ser:',
            en: 'For steady precession, the external torque τ must be:',
          },
          [
            { es: 'Paralelo a L', en: 'Parallel to L' },
            { es: 'Perpendicular a L', en: 'Perpendicular to L' },
            { es: 'Nulo', en: 'Zero' },
          ],
          1,
          {
            es: 'dL = τ dt es perpendicular a L, produciendo rotación del vector L.',
            en: 'dL = τ dt is perpendicular to L, rotating vector L around the vertical.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-03',
    { es: 'Mecánica Analítica', en: 'Analytical Mechanics' },
    {
      es: 'Tema 3: Formalismo de Lagrange y Hamilton',
      en: 'Topic 3: Lagrangian & Hamiltonian Mechanics',
    },
    {
      es: 'Coordenadas generalizadas, ecuaciones de Euler-Lagrange, Teorema de Noether y espacio de fases.',
      en: "Generalized coordinates, Euler–Lagrange equations, Noether's theorem, and phase space.",
    },
    'balance',
    [
      [
        'uni-p-03-1',
        {
          es: 'Principio de Mínima Acción y Euler-Lagrange',
          en: 'Principle of Least Action & Euler–Lagrange',
        },
        {
          es: 'Formulación escalar de la mecánica mediante L = T − V.',
          en: 'Scalar formulation of mechanics via the Lagrangian L = T − V.',
        },
        [
          {
            es: 'La acción S = ∫ L(q, q̇, t) dt es estacionaria (δS = 0) en la trayectoria física.',
            en: 'The action S = ∫ L(q, q̇, t) dt is stationary (δS = 0) along the true path.',
          },
          {
            es: 'Ecuaciones de Euler-Lagrange: d/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = 0.',
            en: 'Euler–Lagrange equations: d/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = 0.',
          },
          {
            es: 'Elimina automáticamente las fuerzas de ligadura ideales.',
            en: 'Automatically eliminates ideal constraint forces.',
          },
        ],
        [
          {
            es: 'Obtén la ecuación del oscilador armónico desde L = ½mẋ² − ½kx².',
            en: 'Derive the harmonic oscillator equation from L = ½mẋ² − ½kx².',
          },
          [
            '∂L/∂ẋ = mẋ ⇒ d/dt(∂L/∂ẋ) = mẍ.',
            '∂L/∂x = −kx ⇒ mẍ + kx = 0.',
          ],
          'mẍ + kx = 0',
        ],
        'L = T - V \\; ; \\; \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0',
        'slope_tangent',
        [
          {
            es: 'La ventaja principal del formalismo lagrangiano es:',
            en: 'The chief advantage of the Lagrangian formalism is that it:',
          },
          [
            {
              es: 'Usa energías escalares y elimina ligaduras ideales',
              en: 'Uses scalar energies and eliminates ideal constraint forces',
            },
            { es: 'No requiere derivadas', en: 'Requires no derivatives' },
            { es: 'Solo sirve en 1D', en: 'Works only in 1D' },
          ],
          0,
          {
            es: 'Permite elegir coordenadas generalizadas (ángulos, etc.) sin calcular tensiones/normales.',
            en: 'Allows generalized coordinates (angles, etc.) without solving for tension or normal forces.',
          },
        ],
        [
          {
            es: 'El momento generalizado conjugado a qᵢ se define como:',
            en: 'The generalized momentum conjugate to qᵢ is defined as:',
          },
          ['pᵢ = ∂L / ∂q̇ᵢ', 'pᵢ = ∂L / ∂qᵢ', 'pᵢ = L / qᵢ'],
          0,
          {
            es: 'Para coordenadas cartesianas coincide con m·ẋ; para ángulos con el momento angular.',
            en: 'For Cartesian coordinates it equals m·ẋ; for angles it gives angular momentum.',
          },
        ],
      ],
      [
        'uni-p-03-2',
        { es: 'Coordenadas Cíclicas y Teorema de Noether', en: "Cyclic Coordinates & Noether's Theorem" },
        {
          es: 'Conexión profunda entre simetrías continuas y leyes de conservación.',
          en: 'The deep connection between continuous symmetries and conservation laws.',
        },
        [
          {
            es: 'Si qᵢ no aparece en L (coordenada cíclica), pᵢ = ∂L/∂q̇ᵢ se conserva.',
            en: 'If qᵢ does not appear explicitly in L (cyclic coordinate), pᵢ = ∂L/∂q̇ᵢ is conserved.',
          },
          {
            es: 'Invariancia temporal → conservación de la energía.',
            en: 'Time-translation invariance → conservation of energy.',
          },
          {
            es: 'Invariancia espacial → momento lineal; rotacional → momento angular.',
            en: 'Spatial translation → linear momentum; rotational symmetry → angular momentum.',
          },
        ],
        [
          {
            es: 'En un campo central V(r), L = ½m(ṙ² + r²θ̇²) − V(r). ¿Qué magnitud se conserva por simetría?',
            en: 'In a central potential V(r), L = ½m(ṙ² + r²θ̇²) − V(r). Which quantity is conserved by symmetry?',
          },
          [
            {
              es: 'θ no aparece en L (es cíclica).',
              en: 'θ does not appear in L (it is cyclic).',
            },
            {
              es: 'Por tanto p_θ = ∂L/∂θ̇ = mr²θ̇ = L_z es constante.',
              en: 'Hence p_θ = ∂L/∂θ̇ = mr²θ̇ = L_z stays constant.',
            },
          ],
          {
            es: 'Conservación del momento angular L_z = mr²θ̇',
            en: 'Conservation of angular momentum L_z = mr²θ̇',
          },
        ],
        {
          es: '\\frac{\\partial L}{\\partial q_i} = 0 \\; \\Rightarrow \\; p_i = \\frac{\\partial L}{\\partial \\dot{q}_i} = \\text{cte}',
          en: '\\frac{\\partial L}{\\partial q_i} = 0 \\; \\Rightarrow \\; p_i = \\frac{\\partial L}{\\partial \\dot{q}_i} = \\text{const}',
        },
        'torque_lever',
        [
          {
            es: 'Según el Teorema de Noether, la conservación de la energía nace de la simetría bajo:',
            en: "By Noether's theorem, energy conservation arises from symmetry under:",
          },
          [
            { es: 'Traslaciones espaciales', en: 'Spatial translations' },
            { es: 'Traslaciones temporales', en: 'Time translations' },
            { es: 'Rotaciones', en: 'Rotations' },
          ],
          1,
          {
            es: 'Si las leyes físicas no cambian con el tiempo (∂L/∂t = 0), la energía se conserva.',
            en: 'When physical laws do not vary explicitly with time (∂L/∂t = 0), energy is conserved.',
          },
        ],
        [
          {
            es: 'En coordenadas polares para un potencial central V(r), la coordenada cíclica es:',
            en: 'In polar coordinates for a central potential V(r), the cyclic coordinate is:',
          },
          ['r', 'θ', 't'],
          1,
          {
            es: 'L depende de θ̇ pero no de θ explícitamente.',
            en: 'L depends on θ̇ but not explicitly on θ.',
          },
        ],
      ],
      [
        'uni-p-03-3',
        { es: 'Hamiltoniano y Ecuaciones Canónicas', en: 'Hamiltonian & Canonical Equations' },
        {
          es: 'Transformada de Legendre H(q, p) = ∑ pᵢq̇ᵢ − L y puente hacia la mecánica cuántica.',
          en: 'Legendre transform H(q, p) = ∑ pᵢq̇ᵢ − L and the bridge to quantum mechanics.',
        },
        [
          {
            es: 'Ecuaciones de Hamilton: q̇ᵢ = ∂H/∂pᵢ y ṗᵢ = −∂H/∂qᵢ.',
            en: "Hamilton's equations: q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ.",
          },
          {
            es: 'En sistemas conservativos con ligaduras esclerónomas, H = T + V (energía total).',
            en: 'For conservative systems with time-independent constraints, H = T + V (total energy).',
          },
          {
            es: 'El teorema de Liouville establece que el volumen en el espacio de fases se conserva.',
            en: "Liouville's theorem states that phase-space volume is preserved under Hamiltonian flow.",
          },
        ],
        [
          {
            es: 'Escribe H(x, p) del oscilador armónico 1D y verifica las ecuaciones de Hamilton.',
            en: "Write H(x, p) for the 1D harmonic oscillator and check Hamilton's equations.",
          },
          [
            'p = mẋ ⇒ ẋ = p/m.',
            'H = p²/(2m) + ½kx² ⇒ ẋ = p/m, ṗ = −kx.',
          ],
          'H = p²/(2m) + ½kx²',
        ],
        '\\dot{q} = \\frac{\\partial H}{\\partial p} \\; ; \\; \\dot{p} = -\\frac{\\partial H}{\\partial q}',
        'wave_phasor',
        [
          {
            es: 'El Hamiltoniano H(q,p) convierte n EDOs de 2º orden en:',
            en: 'The Hamiltonian H(q,p) turns n second-order ODEs into:',
          },
          [
            { es: '2n EDOs de 1º orden', en: '2n first-order ODEs' },
            { es: '1 ecuación algebraica', en: '1 algebraic equation' },
            { es: 'n EDOs de 3º orden', en: 'n third-order ODEs' },
          ],
          0,
          {
            es: 'Evoluciona el estado en el espacio de fases (q, p) de dimensión 2n.',
            en: 'It evolves the state through 2n-dimensional phase space (q, p).',
          },
        ],
        [
          {
            es: 'El teorema de Liouville afirma que el flujo hamiltoniano:',
            en: "Liouville's theorem asserts that Hamiltonian flow:",
          },
          [
            { es: 'Contrae el volumen de fases', en: 'Shrinks phase-space volume' },
            {
              es: 'Preserva el volumen en el espacio de fases',
              en: 'Preserves phase-space volume',
            },
            { es: 'Disipa energía', en: 'Dissipates energy' },
          ],
          1,
          {
            es: 'El campo hamiltoniano en el espacio de fases tiene divergencia nula.',
            en: 'The Hamiltonian phase-space vector field is divergence-free.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-04',
    { es: 'Ondas', en: 'Waves' },
    {
      es: 'Tema 4: Oscilaciones Acopladas y Ecuación de Ondas',
      en: 'Topic 4: Coupled Oscillations & the Wave Equation',
    },
    {
      es: 'Modos normales, ecuación de D’Alembert, dispersión, velocidad de grupo y acústica.',
      en: "Normal modes, d'Alembert's wave equation, dispersion, group velocity, and acoustics.",
    },
    'waves',
    [
      [
        'uni-p-04-1',
        {
          es: 'Oscilador Amortiguado, Forzado y Modos Normales',
          en: 'Damped, Driven Oscillators & Normal Modes',
        },
        {
          es: 'Factor de calidad Q, resonancia y desacoplamiento en coordenadas normales.',
          en: 'Quality factor Q, resonance, and decoupling into normal coordinates.',
        },
        [
          'ẍ + 2γẋ + ω₀²x = (F₀/m)cos(ωt).',
          {
            es: 'Factor de calidad Q = ω₀ / (2γ): cuanto mayor es Q, más estrecho el pico de resonancia.',
            en: 'Quality factor Q = ω₀ / (2γ): larger Q yields a sharper resonance peak.',
          },
          {
            es: 'N osciladores acoplados poseen N modos normales independientes.',
            en: 'N coupled oscillators possess N independent normal modes.',
          },
        ],
        [
          {
            es: 'Un oscilador tiene ω₀ = 100 rad/s y γ = 2 s⁻¹. Calcula su factor de calidad Q.',
            en: 'An oscillator has ω₀ = 100 rad/s and γ = 2 s⁻¹. Calculate its quality factor Q.',
          },
          ['Q = ω₀ / (2γ) = 100 / 4 = 25.'],
          { es: 'Q = 25 (subamortiguado)', en: 'Q = 25 (underdamped)' },
        ],
        '\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = \\frac{F_0}{m}\\cos(\\omega t)',
        'wave_phasor',
        [
          {
            es: 'En un oscilador subamortiguado se cumple:',
            en: 'For an underdamped oscillator, which holds?',
          },
          ['γ < ω₀', 'γ = ω₀', 'γ > ω₀'],
          0,
          {
            es: 'Con amortiguamiento débil el sistema oscila con envolvente exponencial decreciente.',
            en: 'With light damping, the system oscillates inside a decaying exponential envelope.',
          },
        ],
        [
          {
            es: 'Dos péndulos idénticos unidos por un muelle tienen:',
            en: 'Two identical pendulums coupled by a spring have:',
          },
          [
            { es: '1 modo normal', en: '1 normal mode' },
            {
              es: '2 modos normales (en fase y en contrafase)',
              en: '2 normal modes (in-phase and out-of-phase)',
            },
            { es: 'Infinitos modos', en: 'Infinitely many modes' },
          ],
          1,
          {
            es: 'El número de modos normales iguala los grados de libertad.',
            en: 'The number of normal modes equals the number of degrees of freedom.',
          },
        ],
      ],
      [
        'uni-p-04-2',
        {
          es: 'Ecuación de Ondas y Separación de Variables',
          en: 'Wave Equation & Separation of Variables',
        },
        {
          es: 'Ecuación en derivadas parciales ∂²y/∂t² = v² ∂²y/∂x² y solución de D’Alembert.',
          en: "Partial differential equation ∂²y/∂t² = v² ∂²y/∂x² and d'Alembert's solution.",
        },
        [
          {
            es: 'Toda solución 1D es superposición de ondas viajeras: y(x,t) = f(x − vt) + g(x + vt).',
            en: 'Every 1D solution is a superposition of traveling waves: y(x,t) = f(x − vt) + g(x + vt).',
          },
          {
            es: 'En una cuerda tensa, v = √(T / μ).',
            en: 'On a taut string, wave speed is v = √(T / μ).',
          },
          {
            es: 'Con extremos fijos en [0, L], los modos estacionarios tienen kₙ = nπ/L.',
            en: 'With fixed ends on [0, L], standing-wave modes satisfy kₙ = nπ/L.',
          },
        ],
        [
          {
            es: 'Una cuerda de densidad lineal μ = 0,01 kg/m está tensada con T = 100 N. Halla v.',
            en: 'A string of linear density μ = 0.01 kg/m is under tension T = 100 N. Find v.',
          },
          ['v = √(T/μ) = √(100 / 0.01) = √10000 = 100 m/s.'],
          'v = 100 m/s',
        ],
        '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2} \\; ; \\; v = \\sqrt{\\frac{T}{\\mu}}',
        'interference_demo',
        [
          {
            es: 'En una cuerda con ambos extremos fijos de longitud L, la longitud de onda fundamental es:',
            en: 'On a string of length L fixed at both ends, the fundamental wavelength is:',
          },
          ['L/2', 'L', '2L'],
          2,
          {
            es: 'El modo n = 1 contiene medio ciclo: L = λ₁/2 ⇒ λ₁ = 2L.',
            en: 'The n = 1 mode spans half a cycle: L = λ₁/2 ⇒ λ₁ = 2L.',
          },
        ],
        [
          {
            es: 'La solución de D’Alembert muestra que en un medio no dispersivo los pulsos:',
            en: "D'Alembert's solution shows that in a non-dispersive medium, pulses:",
          },
          [
            { es: 'Se deforman al viajar', en: 'Distort as they travel' },
            {
              es: 'Mantienen su forma viajando a velocidad ±v',
              en: 'Preserve their shape traveling at speed ±v',
            },
            { es: 'Se detienen', en: 'Come to a stop' },
          ],
          1,
          {
            es: 'Todas las frecuencias viajan a la misma velocidad de fase v.',
            en: 'Every frequency travels at the exact same phase velocity v.',
          },
        ],
      ],
      [
        'uni-p-04-3',
        {
          es: 'Dispersión, Velocidad de Fase y Velocidad de Grupo',
          en: 'Dispersion, Phase Velocity & Group Velocity',
        },
        {
          es: 'Paquetes de ondas y propagación de energía e información en medios dispersivos.',
          en: 'Wave packets and energy/information transport in dispersive media.',
        },
        [
          {
            es: 'Velocidad de fase: v_p = ω / k; velocidad de grupo: v_g = dω / dk.',
            en: 'Phase velocity: v_p = ω / k; group velocity: v_g = dω / dk.',
          },
          {
            es: 'La energía y la información de un paquete de ondas viajan a v_g.',
            en: 'Wave-packet energy and information travel at the group velocity v_g.',
          },
          {
            es: 'Un medio es dispersivo si ω(k) no es lineal en k.',
            en: 'A medium is dispersive whenever ω(k) is nonlinear in k.',
          },
        ],
        [
          {
            es: 'Para ondas de agua profunda ω = √(gk). Calcula v_g en función de v_p.',
            en: 'For deep-water waves ω = √(gk). Express v_g in terms of v_p.',
          },
          [
            'v_p = ω/k = √(g/k).',
            'v_g = dω/dk = ½√(g/k) = ½ v_p.',
          ],
          'v_g = ½ v_p',
        ],
        'v_p = \\frac{\\omega}{k} \\; ; \\; v_g = \\frac{d\\omega}{dk}',
        'wave_phasor',
        [
          {
            es: '¿Qué velocidad describe el avance de la envolvente de un paquete de ondas?',
            en: 'Which velocity describes the motion of a wave packet envelope?',
          },
          [
            { es: 'Velocidad de fase', en: 'Phase velocity' },
            { es: 'Velocidad de grupo', en: 'Group velocity' },
            { es: 'Velocidad cuadrática media', en: 'Root-mean-square speed' },
          ],
          1,
          {
            es: 'v_g = dω/dk determina el transporte de señal y energía.',
            en: 'v_g = dω/dk governs signal and energy transport.',
          },
        ],
        [
          {
            es: 'Si ω = c·k (vacío electromagnético), entonces:',
            en: 'If ω = c·k (electromagnetic waves in vacuum), then:',
          },
          ['v_g = v_p = c', 'v_g = 0', 'v_g = 2c'],
          0,
          {
            es: 'Relación de dispersión lineal implica medio no dispersivo.',
            en: 'Linear dispersion implies a non-dispersive medium.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-05',
    { es: 'Termodinámica', en: 'Thermodynamics' },
    {
      es: 'Tema 5: Termodinámica, Entropía y Física Estadística',
      en: 'Topic 5: Thermodynamics, Entropy & Statistical Physics',
    },
    {
      es: 'Leyes de la termodinámica, ciclo de Carnot, potenciales termodinámicos y distribución de Boltzmann.',
      en: 'Laws of thermodynamics, Carnot cycle, thermodynamic potentials, and Boltzmann entropy.',
    },
    'thermo',
    [
      [
        'uni-p-05-1',
        {
          es: 'Primer Principio y Procesos Termodinámicos',
          en: 'First Law & Thermodynamic Processes',
        },
        {
          es: 'Energía interna U, entalpía H = U + PV y transformaciones isócoras, isobaras, isotermas y adiabáticas.',
          en: 'Internal energy U, enthalpy H = U + PV, and isochoric, isobaric, isothermal, and adiabatic processes.',
        },
        [
          {
            es: 'dU = δQ − δW = δQ − P dV (criterio de trabajo hecho por el gas).',
            en: 'dU = δQ − δW = δQ − P dV (with W = work done by the gas).',
          },
          {
            es: 'En un gas ideal, U depende solo de T: dU = n C_v dT y C_p − C_v = R.',
            en: 'For an ideal gas, U depends only on T: dU = n C_v dT and C_p − C_v = R.',
          },
          {
            es: 'En una adiabática reversible: P·V^γ = cte, donde γ = C_p / C_v.',
            en: 'Along a reversible adiabatic process: P·V^γ = const, where γ = C_p / C_v.',
          },
        ],
        [
          {
            es: 'Un mol de gas ideal se expande isotérmicamente a T = 300 K duplicando su volumen. Halla W.',
            en: 'One mole of ideal gas expands isothermally at T = 300 K, doubling its volume. Find W.',
          },
          [
            'W = nRT ln(V₂/V₁) = 1 · 8.314 · 300 · ln(2).',
            'W ≈ 1729 J.',
          ],
          'W ≈ 1.73 kJ (Q = W, ΔU = 0)',
        ],
        {
          es: 'dU = \\delta Q - P\\,dV \\quad ; \\quad PV^{\\gamma} = \\text{cte}',
          en: 'dU = \\delta Q - P\\,dV \\quad ; \\quad PV^{\\gamma} = \\text{const}',
        },
        'gas_piston',
        [
          {
            es: 'En una expansión isoterma de un gas ideal, ΔU vale:',
            en: 'In an isothermal expansion of an ideal gas, ΔU equals:',
          },
          ['0', 'nRT', '−W'],
          0,
          {
            es: 'La energía interna de un gas ideal solo depende de T.',
            en: 'Internal energy of an ideal gas depends solely on temperature T.',
          },
        ],
        [
          {
            es: 'La relación de Mayer para gases ideales establece:',
            en: "Mayer's relation for ideal gases states:",
          },
          ['C_p − C_v = R', 'C_p + C_v = R', 'C_p / C_v = R'],
          0,
          {
            es: 'A presión constante parte del calor se invierte en trabajo de expansión.',
            en: 'At constant pressure, part of added heat goes into expansion work.',
          },
        ],
      ],
      [
        'uni-p-05-2',
        {
          es: 'Segundo Principio, Entropía y Ciclo de Carnot',
          en: 'Second Law, Entropy & Carnot Cycle',
        },
        {
          es: 'Desigualdad de Clausius, irreversibilidad y rendimiento máximo teórico.',
          en: 'Clausius inequality, irreversibility, and theoretical maximum efficiency.',
        },
        [
          {
            es: 'dS ≥ δQ / T (igualdad en procesos reversibles).',
            en: 'dS ≥ δQ / T (equality holds for reversible processes).',
          },
          {
            es: 'En un sistema aislado, ΔS_universo ≥ 0.',
            en: 'For an isolated system, ΔS_universe ≥ 0.',
          },
          {
            es: 'Rendimiento máximo de una máquina térmica (Carnot): η_C = 1 − T_c / T_h.',
            en: 'Maximum heat-engine efficiency (Carnot): η_C = 1 − T_c / T_h.',
          },
        ],
        [
          {
            es: 'Una máquina térmica opera entre 600 K y 300 K. ¿Cuál es su rendimiento máximo?',
            en: 'A heat engine operates between 600 K and 300 K. What is its maximum efficiency?',
          },
          ['η_C = 1 − 300/600 = 0.5 = 50%.'],
          'η_max = 50%',
        ],
        '\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h} \\quad ; \\quad dS = \\frac{\\delta Q_{\\text{rev}}}{T}',
        'gas_piston',
        [
          {
            es: '¿Puede una máquina real entre 500 K y 300 K tener un rendimiento del 50 %?',
            en: 'Can any real engine operating between 500 K and 300 K achieve 50% efficiency?',
          },
          [
            { es: 'Sí, con buena lubricación', en: 'Yes, with low-friction bearings' },
            {
              es: 'No, el límite de Carnot es 40 %',
              en: 'No, the Carnot limit is 40%',
            },
            { es: 'Solo si usa gas noble', en: 'Only with a noble gas' },
          ],
          1,
          {
            es: '1 − 300/500 = 0,40 = 40 % es el tope absoluto impuesto por la 2ª ley.',
            en: '1 − 300/500 = 0.40 = 40% is the absolute ceiling set by the 2nd Law.',
          },
        ],
        [
          {
            es: 'La entropía S es una:',
            en: 'Entropy S is a:',
          },
          [
            { es: 'Función de estado', en: 'State function' },
            { es: 'Función de trayectoria', en: 'Path function' },
            { es: 'Constante universal', en: 'Universal constant' },
          ],
          0,
          {
            es: 'ΔS solo depende de los estados inicial y final.',
            en: 'ΔS depends solely on the initial and final equilibrium states.',
          },
        ],
      ],
      [
        'uni-p-05-3',
        {
          es: 'Potenciales Termodinámicos y Entropía de Boltzmann',
          en: 'Thermodynamic Potentials & Boltzmann Entropy',
        },
        {
          es: 'Energía libre de Helmholtz F, Gibbs G, relaciones de Maxwell y S = k_B ln Ω.',
          en: 'Helmholtz F and Gibbs G free energies, Maxwell relations, and S = k_B ln Ω.',
        },
        [
          {
            es: 'F = U − TS (procesos a T, V constantes); G = H − TS (a T, P constantes).',
            en: 'F = U − TS (constant T, V processes); G = H − TS (constant T, P processes).',
          },
          {
            es: 'Un proceso espontáneo a T y P constantes cumple ΔG < 0.',
            en: 'A spontaneous process at constant T and P satisfies ΔG < 0.',
          },
          {
            es: 'Boltzmann: S = k_B · ln Ω conecta macroestados con el número de microestados Ω.',
            en: 'Boltzmann formula: S = k_B · ln Ω links macrostates to microstate multiplicity Ω.',
          },
        ],
        [
          {
            es: 'Calcula ΔS al expandirse libremente 1 mol de gas al doble de volumen (Ω₂/Ω₁ = 2^(N_A)).',
            en: 'Compute ΔS when 1 mol of gas undergoes free expansion to double its volume (Ω₂/Ω₁ = 2^(N_A)).',
          },
          [
            'ΔS = k_B ln(2^(N_A)) = N_A k_B ln 2 = R ln 2.',
            'ΔS ≈ 5.76 J/K.',
          ],
          'ΔS = R·ln 2 ≈ 5.76 J/K',
        ],
        'G = H - TS \\quad ; \\quad S = k_B \\ln \\Omega',
        'gas_piston',
        [
          {
            es: 'La condición de equilibrio a T y P constantes es:',
            en: 'The equilibrium condition at constant T and P is:',
          },
          [
            { es: 'G mínimo (dG = 0)', en: 'Minimum G (dG = 0)' },
            { es: 'U máximo', en: 'Maximum U' },
            'S = 0',
          ],
          0,
          {
            es: 'Los sistemas espontáneos minimizan la energía libre de Gibbs a T, P fijos.',
            en: 'Spontaneous processes minimize Gibbs free energy at fixed T and P.',
          },
        ],
        [
          {
            es: 'En S = k_B ln Ω, la constante k_B es:',
            en: 'In S = k_B ln Ω, the constant k_B is:',
          },
          [
            { es: 'Constante de Planck', en: 'Planck constant' },
            {
              es: 'Constante de Boltzmann (1,38×10⁻²³ J/K)',
              en: 'Boltzmann constant (1.38×10⁻²³ J/K)',
            },
            { es: 'Constante de Rydberg', en: 'Rydberg constant' },
          ],
          1,
          {
            es: 'Es el puente entre temperatura y energía cinética microscópica.',
            en: 'It bridges macroscopic temperature and microscopic kinetic energy.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-06',
    { es: 'Electromagnetismo', en: 'Electromagnetism' },
    {
      es: 'Tema 6: Electrostática, Ley de Gauss y Potencial',
      en: "Topic 6: Electrostatics, Gauss's Law & Potential",
    },
    {
      es: 'Campo eléctrico continuo, ley de Gauss en forma diferencial e integral, condensadores y dieléctricos.',
      en: "Continuous E fields, integral & differential Gauss's law, capacitors, and dielectrics.",
    },
    'circuits',
    [
      [
        'uni-p-06-1',
        { es: 'Ley de Gauss y Forma Diferencial', en: "Gauss's Law & Differential Form" },
        {
          es: 'Cálculo de campos en simetría esférica, cilíndrica y plana y ecuación ∇·E = ρ/ε₀.',
          en: 'Fields in spherical, cylindrical, and planar symmetry plus ∇·E = ρ/ε₀.',
        },
        [
          {
            es: '∯ E·dS = Q_enc / ε₀; en forma local: ∇ · E = ρ / ε₀.',
            en: '∯ E·dS = Q_enc / ε₀; in differential form: ∇ · E = ρ / ε₀.',
          },
          {
            es: 'Un plano infinito con densidad σ genera E = σ / (2ε₀) uniforme.',
            en: 'An infinite sheet with surface charge σ creates uniform E = σ / (2ε₀).',
          },
          {
            es: 'En el interior de un conductor en equilibrio electrostático, E = 0.',
            en: 'Inside any conductor in electrostatic equilibrium, E = 0.',
          },
        ],
        [
          {
            es: 'Halla E a distancia r del eje de un hilo infinito con densidad lineal λ.',
            en: 'Find E at distance r from an infinite charged wire with linear density λ.',
          },
          [
            {
              es: 'Superficie gaussiana cilíndrica de radio r y longitud L: E·(2πrL) = λL / ε₀.',
              en: 'Cylindrical Gaussian surface of radius r and length L: E·(2πrL) = λL / ε₀.',
            },
            'E = λ / (2πε₀ r).',
          ],
          'E = λ / (2πε₀ r)',
        ],
        '\\oint \\vec{E} \\cdot d\\vec{S} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\quad ; \\quad \\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}',
        'vector_sum',
        [
          {
            es: 'Dentro de una corteza esférica hueca uniformemente cargada, E vale:',
            en: 'Inside a uniformly charged hollow spherical shell, electric field E equals:',
          },
          [
            { es: 'kQ/R² (constante)', en: 'kQ/R² (constant)' },
            '0',
            { es: 'kQ/r² (crece hacia el centro)', en: 'kQ/r² (grows toward the center)' },
          ],
          1,
          {
            es: 'Q_enc = 0 para r < R, por simetría E = 0 en el interior.',
            en: 'Q_enc = 0 for r < R, so by spherical symmetry E = 0 inside.',
          },
        ],
        [
          {
            es: 'La ecuación de Poisson para el potencial eléctrico es:',
            en: "Poisson's equation for electric potential V is:",
          },
          ['∇²V = −ρ / ε₀', '∇V = ρ', '∇×E = ρ'],
          0,
          {
            es: 'Combinando E = −∇V con ∇·E = ρ/ε₀ se obtiene ∇²V = −ρ/ε₀.',
            en: 'Combining E = −∇V with ∇·E = ρ/ε₀ yields ∇²V = −ρ/ε₀.',
          },
        ],
      ],
      [
        'uni-p-06-2',
        { es: 'Potencial Eléctrico, Energía y Conductores', en: 'Electric Potential, Energy & Conductors' },
        {
          es: 'Trabajo electrostático, densidad de energía u_E = ½ε₀E² y efecto punta.',
          en: 'Electrostatic work, field energy density u_E = ½ε₀E², and corona curvature.',
        },
        [
          'E = −∇V ⇒ ΔV = −∫ E·dr.',
          {
            es: 'La superficie de un conductor en equilibrio es equipotencial y E es perpendicular a ella.',
            en: 'The surface of a conductor in equilibrium is equipotential, with E perpendicular to it.',
          },
          {
            es: 'Densidad volumétrica de energía del campo eléctrico: u_E = ½ε₀E².',
            en: 'Electric-field energy density per unit volume: u_E = ½ε₀E².',
          },
        ],
        [
          {
            es: 'Si V(x,y) = 3x² − 2y, calcula E en el punto (1, 0).',
            en: 'If V(x,y) = 3x² − 2y, compute E at point (1, 0).',
          },
          ['E_x = −∂V/∂x = −6x = −6; E_y = −∂V/∂y = +2.'],
          'E(1,0) = (−6, 2) V/m',
        ],
        '\\vec{E} = -\\nabla V \\quad ; \\quad u_E = \\frac{1}{2}\\varepsilon_0 E^2',
        'ohm_slider',
        [
          {
            es: 'El campo eléctrico apunta siempre hacia donde el potencial V:',
            en: 'The electric field always points in the direction where potential V:',
          },
          [
            { es: 'Aumenta más rápido', en: 'Increases fastest' },
            { es: 'Disminuye más rápido', en: 'Decreases fastest' },
            { es: 'Es constante', en: 'Remains constant' },
          ],
          1,
          {
            es: 'El signo menos en E = −∇V indica sentido de máximo descenso de V.',
            en: 'The minus sign in E = −∇V points down the steepest drop in potential V.',
          },
        ],
        [
          {
            es: 'La energía almacenada en un condensador C cargado a tensión V es:',
            en: 'Energy stored in a capacitor C charged to voltage V is:',
          },
          ['½CV²', 'CV', '½C²V'],
          0,
          {
            es: 'Integrando ∫ (q/C)dq = Q²/(2C) = ½CV².',
            en: 'Integrating ∫ (q/C)dq gives Q²/(2C) = ½CV².',
          },
        ],
      ],
      [
        'uni-p-06-3',
        { es: 'Dieléctricos y Vector Desplazamiento D', en: 'Dielectrics & Electric Displacement D' },
        {
          es: 'Polarización P, permitividad relativa ε_r y ley de Gauss en medios materiales.',
          en: "Polarization P, relative permittivity ε_r, and Gauss's law in dielectric media.",
        },
        [
          {
            es: 'D = ε₀E + P = εE, donde ε = ε_r ε₀.',
            en: 'D = ε₀E + P = εE, where ε = ε_r ε₀.',
          },
          {
            es: '∇ · D = ρ_libre (solo depende de cargas libres).',
            en: '∇ · D = ρ_free (depends only on free charge density).',
          },
          {
            es: 'Introducir un dieléctrico de constante κ multiplica la capacidad por κ: C = κC₀.',
            en: 'Inserting a dielectric of constant κ multiplies capacitance by κ: C = κC₀.',
          },
        ],
        [
          {
            es: 'Un condensador de placas paralelas (C₀ = 10 nF) se rellena con dieléctrico κ = 4. Halla C.',
            en: 'A parallel-plate capacitor (C₀ = 10 nF) is filled with dielectric κ = 4. Find C.',
          },
          ['C = κ · C₀ = 4 · 10 nF = 40 nF.'],
          'C = 40 nF',
        ],
        {
          es: '\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} \\quad ; \\quad \\nabla \\cdot \\vec{D} = \\rho_{\\text{libre}}',
          en: '\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} \\quad ; \\quad \\nabla \\cdot \\vec{D} = \\rho_{\\text{free}}',
        },
        'ohm_slider',
        [
          {
            es: 'El campo eléctrico dentro de un dieléctrico (carga fija en placas) respecto al vacío:',
            en: 'Compared with vacuum, the electric field inside a dielectric (at fixed plate charge):',
          },
          [
            { es: 'Aumenta por κ', en: 'Increases by κ' },
            { es: 'Se reduce en un factor κ', en: 'Decreases by a factor κ' },
            { es: 'No cambia', en: 'Stays unchanged' },
          ],
          1,
          {
            es: 'Las cargas de polarización inducidas se oponen al campo externo.',
            en: 'Induced bound surface charges oppose the external electric field.',
          },
        ],
        [
          {
            es: 'El vector D tiene como fuente exclusiva en ∇·D:',
            en: 'The exclusive source of D in ∇·D is:',
          },
          [
            { es: 'Las cargas libres', en: 'Free charges' },
            { es: 'Las cargas ligadas', en: 'Bound charges' },
            { es: 'Las corrientes magnéticas', en: 'Magnetic currents' },
          ],
          0,
          {
            es: 'Por eso D simplifica el cálculo en medios con dieléctricos.',
            en: 'That is why D simplifies boundary problems with dielectric materials.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-07',
    { es: 'Electromagnetismo', en: 'Electromagnetism' },
    {
      es: 'Tema 7: Magnetostática, Biot-Savart y Ley de Ampère',
      en: "Topic 7: Magnetostatics, Biot–Savart & Ampère's Law",
    },
    {
      es: 'Fuerza de Lorentz, ley de Biot-Savart, ley de Ampère y magnetismo en la materia.',
      en: "Lorentz force, Biot–Savart law, Ampère's circuital law, and magnetism in matter.",
    },
    'circuits',
    [
      [
        'uni-p-07-1',
        { es: 'Fuerza de Lorentz y Ley de Biot-Savart', en: 'Lorentz Force & Biot–Savart Law' },
        {
          es: 'Interacción magnética sobre cargas/corrientes y generación de campo B.',
          en: 'Magnetic force on charges/currents and generation of magnetic field B.',
        },
        [
          {
            es: 'F = q(E + v × B); sobre un conductor dF = I(dl × B).',
            en: 'F = q(E + v × B); on a current element dF = I(dl × B).',
          },
          {
            es: 'Ley de Biot-Savart: dB = (μ₀/4π) · (I dl × r̂) / r².',
            en: 'Biot–Savart law: dB = (μ₀/4π) · (I dl × r̂) / r².',
          },
          {
            es: 'Una carga en un campo B uniforme describe una hélice con radio r = mv⊥ / (|q|B).',
            en: 'A charge in uniform B follows a helix of cyclotron radius r = mv⊥ / (|q|B).',
          },
        ],
        [
          {
            es: 'Calcula el campo B en el centro de una espira circular de radio R con corriente I.',
            en: 'Find magnetic field B at the center of a circular loop of radius R carrying current I.',
          },
          [
            {
              es: 'dl ⊥ r̂ y r = R constante: B = (μ₀I / 4πR²) · 2πR = μ₀I / (2R).',
              en: 'dl ⊥ r̂ with constant r = R: B = (μ₀I / 4πR²) · 2πR = μ₀I / (2R).',
            },
          ],
          'B = μ₀I / (2R)',
        ],
        'd\\vec{B} = \\frac{\\mu_0}{4\\pi}\\,\\frac{I\\,d\\vec{l} \\times \\hat{r}}{r^2}',
        'vector_sum',
        [
          {
            es: 'El trabajo realizado por la fuerza magnética q(v × B) sobre una carga libre es:',
            en: 'Work done by the magnetic force q(v × B) on a free moving charge is:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Siempre cero', en: 'Always zero' },
            { es: 'Negativo', en: 'Negative' },
          ],
          1,
          {
            es: 'Al ser F_B ⊥ v, la potencia instantánea F_B · v = 0.',
            en: 'Because F_B ⊥ v, instantaneous power F_B · v = 0.',
          },
        ],
        [
          {
            es: 'La frecuencia ciclotrónica ω_c = |q|B / m de una carga no relativista depende de:',
            en: 'The non-relativistic cyclotron frequency ω_c = |q|B / m depends on:',
          },
          [
            { es: 'Su velocidad', en: 'Its speed' },
            { es: 'Solo de q, m y B', en: 'Only q, m, and B' },
            { es: 'El radio de giro', en: 'Orbit radius' },
          ],
          1,
          {
            es: 'Al duplicar v se duplica el radio pero el periodo permanece constante.',
            en: 'Doubling speed v doubles the radius while the orbital period remains fixed.',
          },
        ],
      ],
      [
        'uni-p-07-2',
        { es: 'Ley de Ampère y Solenoides', en: "Ampère's Law & Solenoids" },
        {
          es: 'Circulación de B en simetrías cilíndricas, solenoides y toroides.',
          en: 'Circulation of B for cylindrical symmetry, ideal solenoids, and toroids.',
        },
        [
          {
            es: '∮ B·dl = μ₀ I_enc; en forma diferencial: ∇ × B = μ₀ J.',
            en: '∮ B·dl = μ₀ I_enc; differential form: ∇ × B = μ₀ J.',
          },
          {
            es: 'Hilo infinito: B = μ₀I / (2πr).',
            en: 'Infinite straight wire: B = μ₀I / (2πr).',
          },
          {
            es: 'Solenoide ideal de n espiras/metro: B = μ₀ n I uniforme en el interior.',
            en: 'Ideal solenoid with n turns/meter: uniform B = μ₀ n I inside.',
          },
        ],
        [
          {
            es: 'Un solenoide largo tiene 2000 espiras/m y lleva I = 3 A. Calcula B interior.',
            en: 'A long solenoid has 2000 turns/m and carries I = 3 A. Find interior B.',
          },
          ['B = μ₀ n I = (4π×10⁻⁷)(2000)(3) ≈ 7.54×10⁻³ T = 7.54 mT.'],
          'B ≈ 7.54 mT',
        ],
        '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}} \\quad ; \\quad \\nabla \\times \\vec{B} = \\mu_0 \\vec{J}',
        'ohm_slider',
        [
          {
            es: '¿Cuánto vale ∇ · B en cualquier punto del espacio?',
            en: 'What does ∇ · B equal at every point in space?',
          },
          [
            'μ₀ρ',
            {
              es: '0 (no existen monopolos magnéticos)',
              en: '0 (no magnetic monopoles exist)',
            },
            '−∂E/∂t',
          ],
          1,
          {
            es: 'Las líneas de campo magnético son siempre cerradas.',
            en: 'Magnetic field lines always form closed loops.',
          },
        ],
        [
          {
            es: 'Dos conductores paralelos con corrientes en el mismo sentido:',
            en: 'Two parallel wires carrying currents in the same direction:',
          },
          [
            { es: 'Se atraen', en: 'Attract each other' },
            { es: 'Se repelen', en: 'Repel each other' },
            { es: 'No interactúan', en: 'Do not interact' },
          ],
          0,
          {
            es: 'Por regla de la mano derecha, la fuerza mutua es atractiva.',
            en: 'By the right-hand rule, the mutual magnetic force is attractive.',
          },
        ],
      ],
      [
        'uni-p-07-3',
        { es: 'Materiales Magnéticos e Histéresis', en: 'Magnetic Materials & Hysteresis' },
        {
          es: 'Diamagnetismo, paramagnetismo, ferromagnetismo y campo auxiliar H.',
          en: 'Diamagnetism, paramagnetism, ferromagnetism, and the auxiliary field H.',
        },
        [
          'B = μ₀(H + M) = μ H.',
          {
            es: 'Ferromagnéticos (Fe, Ni, Co) presentan dominios magnéticos, saturación e histéresis.',
            en: 'Ferromagnets (Fe, Ni, Co) exhibit magnetic domains, saturation, and hysteresis.',
          },
          {
            es: 'El área del ciclo de histéresis equivale a la energía disipada por ciclo y unidad de volumen.',
            en: 'The hysteresis-loop area equals energy lost as heat per cycle per unit volume.',
          },
        ],
        [
          {
            es: '¿Por qué los núcleos de transformadores usan acero al silicio con ciclo de histéresis estrecho?',
            en: 'Why do transformer cores use silicon steel with a narrow hysteresis loop?',
          },
          [
            {
              es: 'A 50/60 Hz el núcleo recorre 50 ciclos por segundo.',
              en: 'At 50/60 Hz, the core sweeps the hysteresis loop 50–60 times every second.',
            },
            {
              es: 'Un ciclo estrecho minimiza las pérdidas térmicas por histéresis.',
              en: 'A narrow loop minimizes core heating and hysteresis losses.',
            },
          ],
          {
            es: 'Reduce pérdidas magnéticas y calentamiento',
            en: 'Minimizes magnetic hysteresis losses and heating',
          },
        ],
        {
          es: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) \\quad ; \\quad \\oint \\vec{H} \\cdot d\\vec{l} = I_{\\text{libre}}',
          en: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) \\quad ; \\quad \\oint \\vec{H} \\cdot d\\vec{l} = I_{\\text{free}}',
        },
        'ohm_slider',
        [
          {
            es: 'La susceptibilidad magnética χ_m de un material diamagnético es:',
            en: 'The magnetic susceptibility χ_m of a diamagnetic material is:',
          },
          [
            { es: 'Pequeña y negativa', en: 'Small and negative' },
            { es: 'Grande y positiva', en: 'Large and positive' },
            { es: 'Infinita', en: 'Infinite' },
          ],
          0,
          {
            es: 'Los diamagnéticos se oponen débilmente al campo aplicado.',
            en: 'Diamagnets weakly oppose the applied magnetic field.',
          },
        ],
        [
          {
            es: 'Por encima de la temperatura de Curie, un ferromagnético se vuelve:',
            en: 'Above its Curie temperature, a ferromagnet becomes:',
          },
          [
            { es: 'Superconductor', en: 'Superconducting' },
            { es: 'Paramagnético', en: 'Paramagnetic' },
            { es: 'Aislante', en: 'Insulating' },
          ],
          1,
          {
            es: 'La agitación térmica destruye el alineamiento espontáneo de dominios.',
            en: 'Thermal agitation disrupts spontaneous domain alignment.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-08',
    { es: 'Electromagnetismo', en: 'Electromagnetism' },
    {
      es: 'Tema 8: Inducción y Ecuaciones de Maxwell',
      en: "Topic 8: Induction & Maxwell's Equations",
    },
    {
      es: 'Faraday-Lenz, corriente de desplazamiento, ondas electromagnéticas y vector de Poynting.',
      en: 'Faraday–Lenz law, displacement current, EM waves, and the Poynting vector.',
    },
    'waves',
    [
      [
        'uni-p-08-1',
        { es: 'Inducción de Faraday-Lenz e Inductancia', en: 'Faraday–Lenz Induction & Inductance' },
        {
          es: 'Fuerza electromotriz inducida, autoinducción L y energía magnética ½LI².',
          en: 'Induced EMF, self-inductance L, and magnetic energy ½LI².',
        },
        [
          {
            es: 'ε = −dΦ_B / dt; forma local: ∇ × E = −∂B / ∂t.',
            en: 'ε = −dΦ_B / dt; local form: ∇ × E = −∂B / ∂t.',
          },
          {
            es: 'Autoinducción: ε = −L (dI/dt), energía U_B = ½LI², densidad u_B = B²/(2μ₀).',
            en: 'Self-induction: ε = −L (dI/dt), energy U_B = ½LI², density u_B = B²/(2μ₀).',
          },
          {
            es: 'En un circuito RL, la corriente evoluciona con constante de tiempo τ = L/R.',
            en: 'In an RL circuit, current evolves with time constant τ = L/R.',
          },
        ],
        [
          {
            es: 'Una bobina de L = 0,4 H experimenta dI/dt = 5 A/s. Calcula la fem autoinducida.',
            en: 'An inductor of L = 0.4 H experiences dI/dt = 5 A/s. Find the self-induced EMF.',
          },
          [
            {
              es: '|ε| = L·|dI/dt| = 0,4 · 5 = 2 V (oponiéndose al aumento de I).',
              en: '|ε| = L·|dI/dt| = 0.4 · 5 = 2 V (opposing the increase in I).',
            },
          ],
          '|ε| = 2 V',
        ],
        '\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t} \\; ; \\; U_B = \\frac{1}{2}LI^2',
        'ohm_slider',
        [
          {
            es: 'El signo negativo en la ley de Faraday-Lenz expresa:',
            en: "The minus sign in Faraday–Lenz's law expresses:",
          },
          [
            { es: 'Conservación de la energía', en: 'Conservation of energy' },
            { es: 'Que no hay corriente', en: 'Absence of current' },
            { es: 'Fuerza centrífuga', en: 'Centrifugal force' },
          ],
          0,
          {
            es: 'Si la fem reforzara el cambio de flujo, se crearía energía de la nada.',
            en: 'If induced EMF reinforced the flux change, energy would grow without bound.',
          },
        ],
        [
          {
            es: 'La constante de tiempo de un circuito RL serie es:',
            en: 'The time constant of a series RL circuit is:',
          },
          ['R·L', 'L / R', 'R / L'],
          1,
          {
            es: 'τ = L/R tiene unidades de segundos (H/Ω = s).',
            en: 'τ = L/R has units of seconds (H/Ω = s).',
          },
        ],
      ],
      [
        'uni-p-08-2',
        {
          es: 'Corriente de Desplazamiento y Síntesis de Maxwell',
          en: "Displacement Current & Maxwell's Synthesis",
        },
        {
          es: 'Las cuatro ecuaciones fundamentales que unifican electricidad, magnetismo y óptica.',
          en: 'The four fundamental equations unifying electricity, magnetism, and optics.',
        },
        [
          {
            es: 'Maxwell completó Ampère con J_d = ε₀ ∂E/∂t para garantizar la conservación de la carga.',
            en: "Maxwell completed Ampère's law with J_d = ε₀ ∂E/∂t to preserve charge conservation.",
          },
          '∇·E = ρ/ε₀ ; ∇·B = 0 ; ∇×E = −∂B/∂t ; ∇×B = μ₀J + μ₀ε₀ ∂E/∂t.',
          {
            es: 'De ellas se deduce la ecuación de ondas con velocidad c = 1 / √(μ₀ε₀).',
            en: 'Together they yield the electromagnetic wave equation with speed c = 1 / √(μ₀ε₀).',
          },
        ],
        [
          {
            es: 'Comprueba que 1/√(μ₀ε₀) tiene dimensiones de velocidad.',
            en: 'Verify that 1/√(μ₀ε₀) yields the speed of light.',
          },
          [
            'μ₀ = 4π×10⁻⁷ N/A²; ε₀ = 8.854×10⁻¹² C²/(N·m²).',
            '1/√(μ₀ε₀) ≈ 2.998×10⁸ m/s = c.',
          ],
          'c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s',
        ],
        '\\nabla \\times \\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\vec{E}}{\\partial t} \\; ; \\; c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}',
        'wave_phasor',
        [
          {
            es: 'La contribución decisiva de Maxwell a la ley de Ampère fue añadir:',
            en: "Maxwell's crucial addition to Ampère's law was:",
          },
          [
            { es: 'La fuerza de Coriolis', en: 'The Coriolis force' },
            {
              es: 'La corriente de desplazamiento ε₀∂E/∂t',
              en: 'The displacement current ε₀∂E/∂t',
            },
            { es: 'La constante de Planck', en: "Planck's constant" },
          ],
          1,
          {
            es: 'Un campo E variable genera B, permitiendo propagación autosostenida en el vacío.',
            en: 'A time-varying E field generates B, enabling self-sustaining waves in vacuum.',
          },
        ],
        [
          {
            es: 'En una onda EM plana en el vacío, E, B y k son:',
            en: 'In a plane EM wave in vacuum, E, B, and wavevector k are:',
          },
          [
            { es: 'Paralelos entre sí', en: 'Parallel to each other' },
            { es: 'Mutuamente perpendiculares', en: 'Mutually perpendicular' },
            { es: 'Independientes de c', en: 'Independent of c' },
          ],
          1,
          {
            es: 'Es una onda transversal con E = c·B.',
            en: 'It is a transverse wave satisfying E = c·B.',
          },
        ],
      ],
      [
        'uni-p-08-3',
        { es: 'Vector de Poynting y Presión de Radiación', en: 'Poynting Vector & Radiation Pressure' },
        {
          es: 'Flujo de energía electromagnética S = (1/μ₀)(E × B) e intensidad luminosa.',
          en: 'Electromagnetic energy flux S = (1/μ₀)(E × B) and light intensity.',
        },
        [
          {
            es: 'S = (1/μ₀)(E × B) da potencia por unidad de área (W/m²) y dirección de propagación.',
            en: 'S = (1/μ₀)(E × B) gives power per unit area (W/m²) and energy flow direction.',
          },
          {
            es: 'La intensidad media es I = ⟨S⟩ = E₀² / (2μ₀c).',
            en: 'Average intensity is I = ⟨S⟩ = E₀² / (2μ₀c).',
          },
          {
            es: 'La luz transporta momento p = U/c y ejerce presión P_rad = I/c (absorción).',
            en: 'Light carries momentum p = U/c and exerts pressure P_rad = I/c upon absorption.',
          },
        ],
        [
          {
            es: 'Un láser tiene intensidad I = 3000 W/m² absorbida por una placa negra. Halla la presión de radiación.',
            en: 'A laser with intensity I = 3000 W/m² is absorbed by a black plate. Find the radiation pressure.',
          },
          ['P_rad = I / c = 3000 / (3×10⁸) = 10⁻⁵ Pa.'],
          'P_rad = 10 μPa',
        ],
        '\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}) \\; ; \\; I = \\frac{E_0^2}{2\\mu_0 c}',
        'interference_demo',
        [
          {
            es: 'Las unidades en el SI del vector de Poynting S son:',
            en: 'The SI units of the Poynting vector S are:',
          },
          ['J/m³', 'W/m²', 'N·m'],
          1,
          {
            es: 'Representa densidad superficial de flujo de potencia.',
            en: 'It represents power flux per unit area.',
          },
        ],
        [
          {
            es: 'Un espejo perfecto recibe respecto a una superficie negra absorbente:',
            en: 'Compared with a perfectly absorbing black plate, a perfect mirror feels:',
          },
          [
            { es: 'La misma presión de radiación', en: 'The same radiation pressure' },
            { es: 'El doble de presión (2I/c)', en: 'Twice the pressure (2I/c)' },
            { es: 'La mitad', en: 'Half the pressure' },
          ],
          1,
          {
            es: 'Al reflejarse la luz se invierte su momento, duplicando Δp.',
            en: 'Reflection reverses photon momentum, doubling Δp transferred to the surface.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-09',
    { es: 'Óptica', en: 'Optics' },
    {
      es: 'Tema 9: Óptica Ondulatoria, Interferencia y Difracción',
      en: 'Topic 9: Wave Optics, Interference & Diffraction',
    },
    {
      es: 'Coherencia, interferómetro de Michelson, difracción de Fraunhofer y polarización.',
      en: 'Coherence, Michelson interferometer, Fraunhofer diffraction, and polarization.',
    },
    'waves',
    [
      [
        'uni-p-09-1',
        { es: 'Interferencia de Young y Láminas Delgadas', en: "Young's Interference & Thin Films" },
        {
          es: 'Diferencia de camino óptico, coherencia y recubrimientos antirreflejantes.',
          en: 'Optical path difference, coherence, and antireflection coatings.',
        },
        [
          {
            es: 'Máximos de Young: d·sinθ = m·λ (m ∈ ℤ).',
            en: 'Young double-slit maxima: d·sinθ = m·λ (m ∈ ℤ).',
          },
          {
            es: 'Reflexión en medio de mayor índice (n₂ > n₁) introduce desfase adicional de π (λ/2).',
            en: 'Reflection off a higher-index medium (n₂ > n₁) adds a π (λ/2) phase shift.',
          },
          {
            es: 'El interferómetro de Michelson mide desplazamientos menores que una longitud de onda (LIGO).',
            en: 'A Michelson interferometer detects displacements smaller than one wavelength (LIGO).',
          },
        ],
        [
          {
            es: '¿Qué espesor mínimo de MgF₂ (n = 1,38) elimina la reflexión de λ = 552 nm sobre vidrio (n = 1,5)?',
            en: 'What minimum thickness of MgF₂ (n = 1.38) cancels reflection of λ = 552 nm on glass (n = 1.5)?',
          },
          [
            {
              es: 'Ambas reflexiones sufren cambio de fase π ⇒ interferencia destructiva con 2n·t = λ/2.',
              en: 'Both reflections undergo a π phase shift ⇒ destructive interference when 2n·t = λ/2.',
            },
            't = λ / (4n) = 552 / (4·1.38) = 100 nm.',
          ],
          't = 100 nm',
        ],
        'd\\sin\\theta = m\\lambda \\; ; \\; t = \\frac{\\lambda}{4n}',
        'interference_demo',
        [
          {
            es: 'Al reflejarse luz desde aire hacia vidrio (n_aire < n_vidrio), la onda sufre un desfase de:',
            en: 'When light in air reflects off glass (n_air < n_glass), it acquires a phase shift of:',
          },
          ['0 rad', 'π rad', 'π/2 rad'],
          1,
          {
            es: 'La reflexión en interfaz ópticamente más densa invierte la onda.',
            en: 'Reflection from an optically denser medium inverts the wave.',
          },
        ],
        [
          {
            es: 'Si aumentamos la separación d entre las dos rendijas de Young, las franjas:',
            en: 'Increasing the slit separation d in a Young double-slit setup makes fringes:',
          },
          [
            { es: 'Se separan más', en: 'Spread farther apart' },
            { es: 'Se juntan más', en: 'Move closer together' },
            { es: 'Desaparecen', en: 'Vanish' },
          ],
          1,
          {
            es: 'Δy = λL/d es inversamente proporcional a d.',
            en: 'Fringe spacing Δy = λL/d is inversely proportional to d.',
          },
        ],
      ],
      [
        'uni-p-09-2',
        {
          es: 'Difracción de Fraunhofer y Criterio de Rayleigh',
          en: 'Fraunhofer Diffraction & Rayleigh Criterion',
        },
        {
          es: 'Difracción por rendija simple, redes de difracción y límite de resolución de telescopios.',
          en: 'Single-slit diffraction, diffraction gratings, and telescope resolution limits.',
        },
        [
          {
            es: 'Mínimos de rendija de anchura a: a·sinθ = m·λ (m = ±1, ±2…).',
            en: 'Single-slit minima (width a): a·sinθ = m·λ (m = ±1, ±2…).',
          },
          {
            es: 'Criterio de Rayleigh para apertura circular D: θ_min = 1,22 · λ / D.',
            en: 'Rayleigh criterion for circular aperture D: θ_min = 1.22 · λ / D.',
          },
          {
            es: 'Una red de difracción separa longitudes de onda con alta resolución espectral.',
            en: 'A diffraction grating separates wavelengths with high spectral resolving power.',
          },
        ],
        [
          {
            es: 'Calcula el límite de resolución angular de un telescopio de D = 2,4 m (Hubble) a λ = 500 nm.',
            en: 'Calculate the angular resolution limit of a D = 2.4 m telescope (Hubble) at λ = 500 nm.',
          },
          [
            {
              es: 'θ_min = 1,22 · (5×10⁻⁷) / 2,4 ≈ 2,54×10⁻⁷ rad ≈ 0,052 segundos de arco.',
              en: 'θ_min = 1.22 · (5×10⁻⁷) / 2.4 ≈ 2.54×10⁻⁷ rad ≈ 0.052 arcseconds.',
            },
          ],
          'θ_min ≈ 2.54×10⁻⁷ rad',
        ],
        '\\theta_{\\min} = 1.22\\,\\frac{\\lambda}{D}',
        'interference_demo',
        [
          {
            es: 'Para mejorar la resolución angular de un telescopio óptico conviene:',
            en: 'To sharpen the angular resolution of an optical telescope, you should:',
          },
          [
            { es: 'Aumentar el diámetro D del espejo', en: 'Increase primary mirror diameter D' },
            { es: 'Reducir D', en: 'Decrease D' },
            { es: 'Aumentar λ', en: 'Increase wavelength λ' },
          ],
          0,
          {
            es: 'θ_min ∝ λ/D disminuye con aperturas mayores.',
            en: 'θ_min ∝ λ/D shrinks for larger apertures.',
          },
        ],
        [
          {
            es: 'En la difracción por una rendija simple, el máximo central es:',
            en: 'In single-slit diffraction, the central maximum is:',
          },
          [
            { es: 'Igual de ancho que los laterales', en: 'Same width as side maxima' },
            {
              es: 'El doble de ancho que los máximos secundarios',
              en: 'Twice as wide as the secondary maxima',
            },
            { es: 'Oscuro', en: 'Dark' },
          ],
          1,
          {
            es: 'Se extiende desde m = −1 hasta m = +1.',
            en: 'It spans from m = −1 to m = +1.',
          },
        ],
      ],
      [
        'uni-p-09-3',
        {
          es: 'Polarización, Ley de Malus y Ángulo de Brewster',
          en: "Polarization, Malus's Law & Brewster's Angle",
        },
        {
          es: 'Polarización lineal y circular, filtros polarizadores y reflexión polarizada.',
          en: 'Linear and circular polarization, polarizers, and Brewster-angle reflection.',
        },
        [
          {
            es: 'Ley de Malus: I = I₀·cos²θ para luz linealmente polarizada atravesando un analizador.',
            en: "Malus's law: I = I₀·cos²θ for linearly polarized light passing through an analyzer.",
          },
          {
            es: 'Ángulo de Brewster: tan(θ_B) = n₂ / n₁ produce luz reflejada 100 % polarizada paralela a la interfaz.',
            en: "Brewster's angle: tan(θ_B) = n₂ / n₁ yields reflected light 100% polarized parallel to the surface.",
          },
          {
            es: 'Las láminas de cuarto de onda convierten polarización lineal en circular.',
            en: 'Quarter-wave plates convert linear polarization into circular polarization.',
          },
        ],
        [
          {
            es: 'Luz no polarizada de intensidad I₀ atraviesa dos polarizadores a 60° entre sí. Halla I_final.',
            en: 'Unpolarized light of intensity I₀ passes through two polarizers at 60° to each other. Find I_final.',
          },
          [
            { es: 'Tras el 1º: I₁ = I₀/2.', en: 'After the 1st polarizer: I₁ = I₀/2.' },
            {
              es: 'Tras el 2º (Malus): I₂ = (I₀/2)·cos²(60°) = (I₀/2)·(1/4) = I₀/8.',
              en: 'After the 2nd (Malus): I₂ = (I₀/2)·cos²(60°) = (I₀/2)·(1/4) = I₀/8.',
            },
          ],
          'I_final = I₀ / 8',
        ],
        'I = I_0\\cos^2\\theta \\; ; \\; \\tan\\theta_B = \\frac{n_2}{n_1}',
        'wave_phasor',
        [
          {
            es: 'Dos polarizadores cruzados a 90° dejan pasar una intensidad de:',
            en: 'Two crossed polarizers at 90° transmit an intensity of:',
          },
          ['I₀/2', '0', 'I₀/4'],
          1,
          {
            es: 'cos²(90°) = 0 bloquea completamente la transmisión.',
            en: 'cos²(90°) = 0 completely blocks light transmission.',
          },
        ],
        [
          {
            es: 'Las gafas de sol polarizadas reducen el deslumbramiento del agua porque:',
            en: 'Polarized sunglasses cut glare off water because:',
          },
          [
            {
              es: 'La luz reflejada cerca de θ_B está polarizada horizontalmente',
              en: 'Reflected glare near θ_B is horizontally polarized',
            },
            { es: 'Absorben solo luz azul', en: 'They absorb only blue light' },
            { es: 'Desvían la luz por gravedad', en: 'They bend light by gravity' },
          ],
          0,
          {
            es: 'Su eje de transmisión vertical bloquea la componente horizontal reflejada.',
            en: 'Their vertical transmission axis blocks horizontally polarized reflections.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-10',
    { es: 'Física Moderna', en: 'Modern Physics' },
    {
      es: 'Tema 10: Relatividad Especial',
      en: 'Topic 10: Special Relativity',
    },
    {
      es: 'Transformaciones de Lorentz, dilatación temporal, cuadrivectores y dinámica relativista.',
      en: 'Lorentz transformations, time dilation, spacetime intervals, and relativistic dynamics.',
    },
    'ballistics',
    [
      [
        'uni-p-10-1',
        {
          es: 'Postulados y Transformaciones de Lorentz',
          en: 'Postulates & Lorentz Transformations',
        },
        {
          es: 'Factor de Lorentz γ, simultaneidad relativa y composición de velocidades.',
          en: 'Lorentz factor γ, relativity of simultaneity, and relativistic velocity addition.',
        },
        [
          'γ = 1 / √(1 − v²/c²) ≥ 1.',
          'x′ = γ(x − vt), t′ = γ(t − vx/c²).',
          {
            es: 'Composición relativista: u = (u′ + v) / (1 + u′v/c²) garantiza que nada supera c.',
            en: 'Velocity addition u = (u′ + v) / (1 + u′v/c²) ensures no object ever exceeds c.',
          },
        ],
        [
          {
            es: 'Calcula γ para una partícula que viaja a v = 0,6c.',
            en: 'Compute γ for a particle traveling at v = 0.6c.',
          },
          [
            '1 − v²/c² = 1 − 0.36 = 0.64 ⇒ √0.64 = 0.8.',
            'γ = 1 / 0.8 = 1.25.',
          ],
          'γ = 1.25',
        ],
        '\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}',
        'slope_tangent',
        [
          {
            es: 'Si dos naves se acercan mutuamente a 0,8c respecto a la Tierra, la velocidad de una vista desde la otra es:',
            en: 'If two spacecraft approach each other at 0.8c relative to Earth, the speed of one seen from the other is:',
          },
          ['1.6c', '≈ 0.976c', 'c'],
          1,
          '(0.8+0.8)/(1+0.64) = 1.6/1.64 ≈ 0.976c < c.',
        ],
        [
          {
            es: 'La simultaneidad de dos eventos separados espacialmente es:',
            en: 'Simultaneity of two spatially separated events is:',
          },
          [
            { es: 'Absoluta', en: 'Absolute' },
            { es: 'Relativa al observador inercial', en: 'Relative to the inertial observer' },
            { es: 'Siempre nula', en: 'Always zero' },
          ],
          1,
          {
            es: 'El término −vx/c² en t′ hace que eventos simultáneos en S no lo sean en S′.',
            en: 'The −vx/c² term in t′ makes events simultaneous in S non-simultaneous in S′.',
          },
        ],
      ],
      [
        'uni-p-10-2',
        {
          es: 'Dilatación del Tiempo y Contracción de Lorentz',
          en: 'Time Dilation & Lorentz Contraction',
        },
        {
          es: 'Tiempo propio τ, longitud propia L₀ e invariancia del intervalo espacio-temporal.',
          en: 'Proper time τ, proper length L₀, and invariance of the spacetime interval.',
        },
        [
          {
            es: 'Δt = γ·Δt₀ (un reloj en movimiento marcha más lento).',
            en: 'Δt = γ·Δt₀ (a moving clock ticks more slowly).',
          },
          {
            es: 'L = L₀ / γ (las longitudes paralelas al movimiento se contraen).',
            en: 'L = L₀ / γ (lengths parallel to velocity contract).',
          },
          {
            es: 'El intervalo s² = c²Δt² − Δx² es invariante para todo observador inercial.',
            en: 'The spacetime interval s² = c²Δt² − Δx² is invariant for all inertial observers.',
          },
        ],
        [
          {
            es: 'Un muón (vida media propia τ₀ = 2,2 μs) entra a la atmósfera con γ = 10. ¿Qué vida media medimos?',
            en: 'A muon (proper lifetime τ₀ = 2.2 μs) enters the atmosphere with γ = 10. What lifetime do we measure?',
          },
          [
            'Δt = γ·τ₀ = 10 · 2.2 μs = 22 μs.',
            {
              es: 'Esto explica por qué los muones cósmicos alcanzan la superficie terrestre.',
              en: "This explains why cosmic-ray muons survive down to Earth's surface.",
            },
          ],
          'Δt = 22 μs',
        ],
        '\\Delta t = \\gamma\\,\\Delta t_0 \\; ; \\; L = \\frac{L_0}{\\gamma}',
        'gravity_compare',
        [
          {
            es: '¿Qué dimensión de una nave se contrae a velocidades relativistas?',
            en: 'Which dimension of a spaceship contracts at relativistic speed?',
          },
          [
            { es: 'Las tres dimensiones por igual', en: 'All three dimensions equally' },
            {
              es: 'Solo la dimensión paralela a la velocidad',
              en: 'Only the dimension parallel to velocity',
            },
            { es: 'Solo la altura', en: 'Height only' },
          ],
          1,
          {
            es: 'Las coordenadas transversales y′ = y, z′ = z no cambian.',
            en: 'Transverse coordinates y′ = y, z′ = z remain unchanged.',
          },
        ],
        [
          {
            es: 'El intervalo invariante entre dos eventos conectados por un rayo de luz vale:',
            en: 'The invariant spacetime interval between two events linked by a light ray is:',
          },
          ['0', 'c²', { es: 'Negativo', en: 'Negative' }],
          0,
          {
            es: 'Δx = cΔt ⇒ c²Δt² − Δx² = 0 (intervalo tipo luz).',
            en: 'Δx = cΔt ⇒ c²Δt² − Δx² = 0 (null / light-like interval).',
          },
        ],
      ],
      [
        'uni-p-10-3',
        {
          es: 'Energía, Momento y Cuadrivector Energía-Momento',
          en: 'Energy, Momentum & the Energy–Momentum 4-Vector',
        },
        {
          es: 'Equivalencia masa-energía E = γmc² y relación E² = (pc)² + (mc²)².',
          en: 'Mass–energy equivalence E = γmc² and invariant E² = (pc)² + (mc²)².',
        },
        [
          {
            es: 'p = γmv; energía total E = γmc²; energía cinética K = (γ − 1)mc².',
            en: 'p = γmv; total energy E = γmc²; kinetic energy K = (γ − 1)mc².',
          },
          {
            es: 'Relación invariante: E² = (pc)² + (mc²)².',
            en: 'Energy–momentum invariant: E² = (pc)² + (mc²)².',
          },
          {
            es: 'Para partículas sin masa (fotones, m = 0): E = p·c.',
            en: 'For massless particles (photons, m = 0): E = p·c.',
          },
        ],
        [
          {
            es: 'Un electrón (mc² = 0,511 MeV) tiene γ = 3. Calcula su energía cinética K.',
            en: 'An electron (mc² = 0.511 MeV) has γ = 3. Find its kinetic energy K.',
          },
          ['K = (γ − 1)mc² = (3 − 1)·0.511 = 1.022 MeV.'],
          'K = 1.022 MeV',
        ],
        'E^2 = (pc)^2 + (mc^2)^2 \\; ; \\; K = (\\gamma - 1)mc^2',
        'atom_builder',
        [
          {
            es: 'Para un fotón (m = 0), la relación entre energía E y momento p es:',
            en: 'For a photon (m = 0), the relation between energy E and momentum p is:',
          },
          ['E = p²/2m', 'E = p·c', 'E = 0'],
          1,
          {
            es: 'Haciendo m = 0 en E² = (pc)² + (mc²)² queda E = pc.',
            en: 'Setting m = 0 in E² = (pc)² + (mc²)² yields E = pc.',
          },
        ],
        [
          {
            es: 'Cuando v ≪ c, K = (γ−1)mc² se aproxima por Taylor a:',
            en: 'When v ≪ c, K = (γ − 1)mc² expands via Taylor series to:',
          },
          ['½mv²', 'mv²', 'mc²'],
          0,
          {
            es: 'γ ≈ 1 + ½(v/c)², recuperando la mecánica newtoniana.',
            en: 'γ ≈ 1 + ½(v/c)², recovering classical Newtonian kinetic energy.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-11',
    { es: 'Física Cuántica', en: 'Quantum Physics' },
    {
      es: 'Tema 11: Introducción a la Mecánica Cuántica',
      en: 'Topic 11: Introduction to Quantum Mechanics',
    },
    {
      es: 'Dualidad onda-corpúsculo, ecuación de Schrödinger, pozo infinito, efecto túnel e incertidumbre.',
      en: 'Wave–particle duality, Schrödinger equation, infinite square well, tunneling, and uncertainty.',
    },
    'waves',
    [
      [
        'uni-p-11-1',
        {
          es: 'Cuantización, De Broglie e Incertidumbre de Heisenberg',
          en: 'Quantization, de Broglie & Heisenberg Uncertainty',
        },
        {
          es: 'Fotones, longitud de onda de materia y límite fundamental Δx·Δp ≥ ħ/2.',
          en: 'Photons, matter wavelength, and the fundamental limit Δx·Δp ≥ ħ/2.',
        },
        [
          {
            es: 'Fotón: E = hν = ħω y p = h/λ. De Broglie extiende λ = h/p a toda partícula.',
            en: 'Photon: E = hν = ħω and p = h/λ. De Broglie extends λ = h/p to all matter.',
          },
          {
            es: 'Principio de incertidumbre: Δx · Δp ≥ ħ / 2 (no es un error instrumental, es propiedad de la onda).',
            en: 'Uncertainty principle: Δx · Δp ≥ ħ / 2 (a fundamental wave property, not instrument error).',
          },
          {
            es: 'La interpretación de Born identifica |ψ(x,t)|² como densidad de probabilidad.',
            en: "Born's rule identifies |ψ(x,t)|² as the probability density.",
          },
        ],
        [
          {
            es: 'Halla la longitud de onda de De Broglie de un electrón con p = 6,63×10⁻²⁵ kg·m/s.',
            en: 'Find the de Broglie wavelength of an electron with p = 6.63×10⁻²⁵ kg·m/s.',
          },
          ['λ = h / p = (6.63×10⁻³⁴) / (6.63×10⁻²⁵) = 10⁻⁹ m = 1 nm.'],
          'λ = 1 nm',
        ],
        '\\lambda = \\frac{h}{p} \\; ; \\; \\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}',
        'wave_phasor',
        [
          {
            es: 'Según Born, la integral ∫_(−∞)^∞ |ψ(x)|² dx debe valer:',
            en: "According to Born's normalization condition, ∫_(−∞)^∞ |ψ(x)|² dx must equal:",
          },
          [
            '0',
            { es: '1 (condición de normalización)', en: '1 (normalization condition)' },
            'ħ',
          ],
          1,
          {
            es: 'La probabilidad total de hallar la partícula en algún punto del espacio es 1.',
            en: 'Total probability of finding the particle somewhere in space is 1.',
          },
        ],
        [
          {
            es: 'Confinar una partícula en una región Δx muy pequeña provoca:',
            en: 'Confining a quantum particle to a very narrow region Δx causes:',
          },
          [
            { es: 'Menor dispersión de momento Δp', en: 'Smaller momentum spread Δp' },
            {
              es: 'Mayor dispersión de momento Δp y energía cinética mínima',
              en: 'Larger momentum spread Δp and zero-point kinetic energy',
            },
            { es: 'Velocidad cero', en: 'Zero velocity' },
          ],
          1,
          {
            es: 'Δp ≥ ħ/(2Δx) obliga a que exista energía de punto cero.',
            en: 'Δp ≥ ħ/(2Δx) enforces non-zero ground-state kinetic energy.',
          },
        ],
      ],
      [
        'uni-p-11-2',
        {
          es: 'Ecuación de Schrödinger y Pozo Infinito 1D',
          en: 'Schrödinger Equation & 1D Infinite Well',
        },
        {
          es: 'Estados estacionarios Ĥψ = Eψ y niveles discretos de energía.',
          en: 'Stationary states Ĥψ = Eψ and quantized discrete energy levels.',
        },
        [
          {
            es: 'Ecuación independiente del tiempo: −(ħ²/2m)(d²ψ/dx²) + V(x)ψ = Eψ.',
            en: 'Time-independent equation: −(ħ²/2m)(d²ψ/dx²) + V(x)ψ = Eψ.',
          },
          {
            es: 'En un pozo infinito [0, L]: ψₙ(x) = √(2/L)·sin(nπx/L) con n = 1, 2, 3…',
            en: 'Inside an infinite well [0, L]: ψₙ(x) = √(2/L)·sin(nπx/L) for n = 1, 2, 3…',
          },
          {
            es: 'Energías cuantizadas: Eₙ = n² π² ħ² / (2mL²).',
            en: 'Quantized energy levels: Eₙ = n² π² ħ² / (2mL²).',
          },
        ],
        [
          {
            es: 'Si el estado fundamental de un pozo infinito es E₁ = 2 eV, ¿cuánto vale E₃?',
            en: 'If the ground state of an infinite well is E₁ = 2 eV, what is E₃?',
          },
          ['Eₙ = n²·E₁ ⇒ E₃ = 3² · 2 eV = 18 eV.'],
          'E₃ = 18 eV',
        ],
        '-\\frac{\\hbar^2}{2m}\\psi^{\\prime\\prime} + V\\psi = E\\psi \\; ; \\; E_n = \\frac{n^2 h^2}{8mL^2}',
        'interference_demo',
        [
          {
            es: '¿Por qué el nivel n = 0 está prohibido en el pozo infinito?',
            en: 'Why is the n = 0 state forbidden in an infinite square well?',
          },
          [
            {
              es: 'Haría ψ(x) ≡ 0 (no hay partícula)',
              en: 'It gives ψ(x) ≡ 0 (particle cannot exist)',
            },
            { es: 'Tendría energía infinita', en: 'It would have infinite energy' },
            { es: 'Es inestable térmicamente', en: 'It is thermally unstable' },
          ],
          0,
          {
            es: 'sin(0) = 0 en todo el pozo no puede normalizarse a 1.',
            en: 'sin(0) = 0 everywhere cannot be normalized to 1.',
          },
        ],
        [
          {
            es: 'Si duplicamos la anchura L del pozo, la energía fundamental E₁:',
            en: 'Doubling the well width L changes ground-state energy E₁ by:',
          },
          [
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se divide por 4', en: 'Divides by 4' },
            { es: 'No cambia', en: 'Stays unchanged' },
          ],
          1,
          'E₁ ∝ 1/L².',
        ],
      ],
      [
        'uni-p-11-3',
        { es: 'Efecto Túnel y Átomo de Hidrógeno', en: 'Quantum Tunneling & the Hydrogen Atom' },
        {
          es: 'Penetración de barreras de potencial y números cuánticos (n, l, m_l, m_s).',
          en: 'Barrier penetration and atomic quantum numbers (n, l, m_l, m_s).',
        },
        [
          {
            es: 'Dentro de una barrera V₀ > E, ψ decae exponencialmente e^(−κx), permitiendo transmisión T > 0.',
            en: 'Inside a barrier V₀ > E, ψ decays exponentially e^(−κx), allowing nonzero transmission T > 0.',
          },
          {
            es: 'El efecto túnel explica la desintegración alfa, la fusión solar y el microscopio STM.',
            en: 'Quantum tunneling explains alpha decay, solar fusion, and scanning tunneling microscopes (STM).',
          },
          {
            es: 'En el átomo de hidrógeno: Eₙ = −13,6 / n² eV y los orbitales vienen etiquetados por (n, l, m_l).',
            en: 'In hydrogen: Eₙ = −13.6 / n² eV, with orbitals labeled by quantum numbers (n, l, m_l).',
          },
        ],
        [
          {
            es: 'Calcula la energía del fotón emitido cuando un electrón cae de n = 2 a n = 1 en hidrógeno.',
            en: 'Find the photon energy emitted when an electron drops from n = 2 to n = 1 in hydrogen.',
          },
          [
            'E₂ = −13.6/4 = −3.4 eV; E₁ = −13.6 eV.',
            {
              es: 'ΔE = E₂ − E₁ = 10,2 eV (serie de Lyman, UV).',
              en: 'ΔE = E₂ − E₁ = 10.2 eV (Lyman series, UV).',
            },
          ],
          { es: 'E_fotón = 10,2 eV', en: 'E_photon = 10.2 eV' },
        ],
        'E_n = -\\frac{13.6}{n^2}\\text{ eV} \\; ; \\; T \\approx e^{-2\\kappa a}',
        'atom_builder',
        [
          {
            es: 'El microscopio de efecto túnel (STM) logra resolución atómica porque la corriente túnel depende:',
            en: 'The scanning tunneling microscope (STM) reaches atomic resolution because tunneling current depends:',
          },
          [
            {
              es: 'Exponencialmente de la distancia punta-muestra',
              en: 'Exponentially on tip–sample gap distance',
            },
            { es: 'Linealmente de la temperatura', en: 'Linearly on temperature' },
            { es: 'De la gravedad', en: 'On gravity' },
          ],
          0,
          {
            es: 'Cambios de 0,1 nm en la altura alteran la corriente en órdenes de magnitud.',
            en: 'A 0.1 nm shift in tip height changes tunneling current by orders of magnitude.',
          },
        ],
        [
          {
            es: 'Para n = 3 en el átomo de hidrógeno, los valores permitidos de l son:',
            en: 'For n = 3 in the hydrogen atom, the allowed orbital quantum numbers l are:',
          },
          [
            { es: '0, 1, 2 (orbitales s, p, d)', en: '0, 1, 2 (s, p, d orbitals)' },
            '1, 2, 3',
            { es: 'Solo 0', en: '0 only' },
          ],
          0,
          {
            es: 'l recorre enteros desde 0 hasta n − 1.',
            en: 'l takes integer values from 0 up to n − 1.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-p-12',
    { es: 'Mecánica de Fluidos', en: 'Fluid Mechanics' },
    {
      es: 'Tema 12: Mecánica de Fluidos y Medios Continuos',
      en: 'Topic 12: Fluid Mechanics & Continuum Dynamics',
    },
    {
      es: 'Hidrostática, principio de Pascal, empuje de Arquímedes, continuidad, teorema de Bernoulli, viscosidad y Navier-Stokes.',
      en: "Hydrostatics, Pascal's principle, Archimedes' buoyancy, continuity, Bernoulli's theorem, viscosity, and Navier-Stokes.",
    },
    'thermo',
    [
      [
        'uni-p-12-1',
        {
          es: 'Hidrostática, Principio de Pascal y Empuje de Arquímedes',
          en: "Hydrostatics, Pascal's Principle & Archimedes' Buoyancy",
        },
        {
          es: 'Ecuación fundamental de la hidrostática, presión manométrica y equilibrio de cuerpos sumergidos.',
          en: 'Fundamental hydrostatic equation, gauge pressure, and equilibrium of submerged bodies.',
        },
        [
          {
            es: 'En equilibrio estático ∇P = ρ·g; para un fluido incompresible, P(h) = P₀ + ρgh.',
            en: 'In static equilibrium ∇P = ρ·g; for an incompressible fluid, P(h) = P₀ + ρgh.',
          },
          {
            es: 'Principio de Pascal: todo aumento ΔP en un fluido confinado se transmite íntegro (F₂/A₂ = F₁/A₁).',
            en: "Pascal's principle: any pressure increase ΔP in a confined fluid transmits undiminished (F₂/A₂ = F₁/A₁).",
          },
          {
            es: 'Empuje de Arquímedes: E = ρ_fl · V_sum · g, igual al peso del fluido desalojado.',
            en: "Archimedes' buoyancy force: F_B = ρ_fl · V_sub · g, equal to the weight of displaced fluid.",
          },
        ],
        [
          {
            es: 'Un bloque de hielo (ρ_h = 920 kg/m³) flota en agua de mar (ρ_m = 1025 kg/m³). ¿Qué fracción de su volumen queda sumergida?',
            en: 'An ice block (ρ_ice = 920 kg/m³) floats in seawater (ρ_sea = 1025 kg/m³). What fraction of its volume is submerged?',
          },
          [
            {
              es: 'En equilibrio, empuje = peso: ρ_m · V_sum · g = ρ_h · V · g.',
              en: 'At equilibrium, buoyancy = weight: ρ_sea · V_sub · g = ρ_ice · V · g.',
            },
            {
              es: 'V_sum / V = 920 / 1025 ≈ 0,898 (89,8%).',
              en: 'V_sub / V = 920 / 1025 ≈ 0.898 (89.8%).',
            },
          ],
          { es: 'V_sum / V ≈ 89,8%', en: 'V_sub / V ≈ 89.8%' },
        ],
        {
          es: 'P = P_0 + \\rho g h \\quad ; \\quad E = \\rho_{\\text{fl}} V_{\\text{sum}} g',
          en: 'P = P_0 + \\rho g h \\quad ; \\quad F_B = \\rho_{\\text{fl}} V_{\\text{sub}} g',
        },
        'gas_piston',
        [
          {
            es: 'En una prensa hidráulica con A₂ = 10·A₁, aplicar F₁ = 50 N genera en el pistón grande una fuerza F₂ de:',
            en: 'In a hydraulic press with A₂ = 10·A₁, applying F₁ = 50 N produces a force F₂ on the large piston of:',
          },
          ['5 N', '50 N', '500 N'],
          2,
          {
            es: 'Por Pascal, P₁ = P₂ ⇒ F₂ = F₁·(A₂/A₁) = 50·10 = 500 N.',
            en: "By Pascal's law, P₁ = P₂ ⇒ F₂ = F₁·(A₂/A₁) = 50·10 = 500 N.",
          },
        ],
        [
          {
            es: '¿Cuál es la presión manométrica a 10 m de profundidad en agua dulce (ρ = 1000 kg/m³, g = 9,8 m/s²)?',
            en: 'What is the gauge pressure at 10 m depth in freshwater (ρ = 1000 kg/m³, g = 9.8 m/s²)?',
          },
          ['9.8 kPa', '98 kPa', '980 kPa'],
          1,
          {
            es: 'ΔP = ρgh = 1000 · 9,8 · 10 = 98 000 Pa = 98 kPa.',
            en: 'ΔP = ρgh = 1000 · 9.8 · 10 = 98,000 Pa = 98 kPa.',
          },
        ],
      ],
      [
        'uni-p-12-2',
        {
          es: 'Ecuación de Continuidad, Teorema de Bernoulli y Efecto Venturi',
          en: "Continuity Equation, Bernoulli's Theorem & Venturi Effect",
        },
        {
          es: 'Conservación de masa y energía en flujo estacionario incompresible no viscoso y teorema de Torricelli.',
          en: "Mass and energy conservation in steady incompressible inviscid flow and Torricelli's theorem.",
        },
        [
          {
            es: 'Ecuación de continuidad (flujo incompresible): caudal Q = A₁v₁ = A₂v₂ = cte.',
            en: 'Continuity equation (incompressible flow): volumetric flow rate Q = A₁v₁ = A₂v₂ = const.',
          },
          {
            es: 'Teorema de Bernoulli a lo largo de una línea de corriente: P + ½ρv² + ρgy = cte.',
            en: "Bernoulli's equation along a streamline: P + ½ρv² + ρgy = const.",
          },
          {
            es: 'Efecto Venturi: al estrecharse el conducto aumenta v y desciende la presión estática P.',
            en: 'Venturi effect: narrowing a pipe raises speed v and lowers static pressure P.',
          },
        ],
        [
          {
            es: 'Agua (ρ = 1000 kg/m³) circula por un tubo horizontal con v₁ = 2 m/s y P₁ = 150 kPa hacia un estrechamiento A₂ = A₁/2. Halla v₂ y P₂.',
            en: 'Water (ρ = 1000 kg/m³) flows in a horizontal pipe at v₁ = 2 m/s and P₁ = 150 kPa into a constriction A₂ = A₁/2. Find v₂ and P₂.',
          },
          [
            {
              es: 'Por continuidad: v₂ = v₁·(A₁/A₂) = 2·2 = 4 m/s.',
              en: 'By continuity: v₂ = v₁·(A₁/A₂) = 2·2 = 4 m/s.',
            },
            {
              es: 'Por Bernoulli (y₁ = y₂): P₂ = P₁ + ½ρ(v₁² − v₂²) = 150 000 + 500·(4 − 16) = 144 kPa.',
              en: 'By Bernoulli (y₁ = y₂): P₂ = P₁ + ½ρ(v₁² − v₂²) = 150,000 + 500·(4 − 16) = 144 kPa.',
            },
          ],
          'v₂ = 4 m/s, P₂ = 144 kPa',
        ],
        {
          es: 'A_1 v_1 = A_2 v_2 \\quad ; \\quad P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{cte}',
          en: 'A_1 v_1 = A_2 v_2 \\quad ; \\quad P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{const}',
        },
        'wave_phasor',
        [
          {
            es: 'Según el teorema de Torricelli, la velocidad de salida por un pequeño orificio a profundidad h bajo la superficie libre es:',
            en: "By Torricelli's theorem, the efflux speed through a small orifice at depth h below the free surface is:",
          },
          ['v = √(gh)', 'v = √(2gh)', 'v = 2gh'],
          1,
          {
            es: 'Bernoulli entre la superficie libre y el orificio iguala ρgh = ½ρv² ⇒ v = √(2gh).',
            en: 'Bernoulli between the free surface and orifice yields ρgh = ½ρv² ⇒ v = √(2gh).',
          },
        ],
        [
          {
            es: 'En un tubo de Venturi horizontal, en la zona más estrecha la velocidad es mayor y la presión estática es:',
            en: 'In a horizontal Venturi tube, inside the narrowest section flow speed is higher and static pressure is:',
          },
          [
            { es: 'Mayor', en: 'Higher' },
            { es: 'Menor', en: 'Lower' },
            { es: 'Igual', en: 'Unchanged' },
          ],
          1,
          {
            es: 'La suma P + ½ρv² se conserva: al subir ½ρv², la presión estática P debe disminuir.',
            en: 'The sum P + ½ρv² is conserved: as ½ρv² rises, static pressure P must drop.',
          },
        ],
      ],
      [
        'uni-p-12-3',
        {
          es: 'Viscosidad, Ley de Poiseuille y Ecuaciones de Navier-Stokes',
          en: "Viscosity, Poiseuille's Law & Navier-Stokes Equations",
        },
        {
          es: 'Flujo laminar frente a turbulento, número de Reynolds y conservación del momento en fluidos viscosos.',
          en: 'Laminar vs. turbulent regimes, Reynolds number, and momentum balance in viscous fluids.',
        },
        [
          {
            es: 'Fluido newtoniano: el esfuerzo cortante es proporcional al gradiente de velocidad, τ = μ·(dv/dy).',
            en: 'Newtonian fluid: shear stress is proportional to velocity gradient, τ = μ·(dv/dy).',
          },
          {
            es: 'Número de Reynolds Re = ρvD/μ: en tuberías, Re < 2300 es régimen laminar y Re > 4000 es turbulento.',
            en: 'Reynolds number Re = ρvD/μ: in pipes, Re < 2300 is laminar flow and Re > 4000 is turbulent.',
          },
          {
            es: 'Navier-Stokes incompresible: ρ(∂v/∂t + (v·∇)v) = −∇P + μ∇²v + ρg; en tubo laminar conduce a la ley de Poiseuille Q = πR⁴ΔP/(8μL).',
            en: "Incompressible Navier-Stokes: ρ(∂v/∂t + (v·∇)v) = −∇P + μ∇²v + ρg; in a laminar pipe it yields Poiseuille's law Q = πR⁴ΔP/(8μL).",
          },
        ],
        [
          {
            es: 'Agua (ρ = 1000 kg/m³, μ = 10⁻³ Pa·s) circula a v = 0,1 m/s por un tubo de diámetro D = 0,02 m. Halla Re e indica el régimen.',
            en: 'Water (ρ = 1000 kg/m³, μ = 10⁻³ Pa·s) flows at v = 0.1 m/s through a pipe of diameter D = 0.02 m. Compute Re and state the flow regime.',
          },
          [
            'Re = ρ·v·D / μ = (1000 · 0.1 · 0.02) / 10⁻³ = 2000.',
            {
              es: 'Como Re = 2000 < 2300, el flujo en la tubería es laminar.',
              en: 'Since Re = 2000 < 2300, the pipe flow is laminar.',
            },
          ],
          { es: 'Re = 2000 (flujo laminar)', en: 'Re = 2000 (laminar flow)' },
        ],
        '\\text{Re} = \\frac{\\rho v D}{\\mu} \\quad ; \\quad Q = \\frac{\\pi R^4 \\Delta P}{8\\mu L}',
        'vector_sum',
        [
          {
            es: 'Según la ley de Hagen-Poiseuille en flujo laminar, al duplicar el radio R del conducto (con ΔP, μ y L fijos), el caudal Q:',
            en: 'By the Hagen-Poiseuille law for laminar flow, doubling pipe radius R (at fixed ΔP, μ, and L) changes flow rate Q by:',
          },
          [
            { es: 'Se duplica (×2)', en: 'Doubles (×2)' },
            { es: 'Se cuadruplica (×4)', en: 'Quadruples (×4)' },
            { es: 'Se multiplica por 16 (×16)', en: 'Multiplies by 16 (×16)' },
          ],
          2,
          {
            es: 'El caudal Q es proporcional a R⁴, de modo que 2⁴ = 16.',
            en: 'Flow rate Q scales as R⁴, so 2⁴ = 16.',
          },
        ],
        [
          {
            es: 'El número de Reynolds Re = ρvD/μ mide la razón adimensional entre:',
            en: 'The Reynolds number Re = ρvD/μ measures the dimensionless ratio of:',
          },
          [
            { es: 'Fuerzas inerciales y fuerzas viscosas', en: 'Inertial forces to viscous forces' },
            { es: 'Presión atmosférica y gravedad', en: 'Atmospheric pressure to gravity' },
            { es: 'Energía térmica y energía cinética', en: 'Thermal energy to kinetic energy' },
          ],
          0,
          {
            es: 'Valores altos de Re indican predominio de la inercia sobre la disipación viscosa.',
            en: 'High Re values mean inertia dominates over viscous damping.',
          },
        ],
      ],
    ],
  ],
];
