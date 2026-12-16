import type { TopicTuple } from '../syllabusBuilder';

export const BACH_FIS: TopicTuple[] = [
  [
    'bach-f-t1',
    { es: '1º Bach · Mecánica', en: 'Grade 11 · Mechanics' },
    {
      es: '1. Cinemática Vectorial 2D y Tiro Parabólico',
      en: '1. 2D Vector Kinematics & Projectile Motion',
    },
    {
      es: 'Vectores posición/velocidad, aceleración tangencial y normal, tiro parabólico y MCU/MCUA.',
      en: 'Position and velocity vectors, tangential/normal acceleration, projectile motion, and circular motion.',
    },
    'ballistics',
    [
      [
        'bach-f-1-1',
        { es: 'Aceleración intrínseca (a_t y a_n)', en: 'Intrinsic Acceleration (a_t & a_n)' },
        {
          es: 'a_t cambia el módulo de v; a_n = v²/R curva la trayectoria.',
          en: 'a_t changes the speed |v|; a_n = v²/R curves the trajectory.',
        },
        [
          'v = dr/dt; a = a_t·u_t + a_n·u_n.',
          {
            es: 'a_t = dv/dt (cero en MCU).',
            en: 'a_t = dv/dt (zero in uniform circular motion).',
          },
          {
            es: 'a_n = v²/R (cero en recta).',
            en: 'a_n = v²/R (zero on a straight line).',
          },
        ],
        [
          {
            es: 'Curva de R = 50 m a 20 m/s constante.',
            en: 'Bend of radius R = 50 m taken at a steady 20 m/s.',
          },
          ['a_t = 0; a_n = 400/50 = 8 m/s².'],
          'a_n = 8 m/s²',
        ],
        'a_t = \\frac{dv}{dt} \\; ; \\; a_n = \\frac{v^2}{R} \\; ; \\; |\\vec{a}| = \\sqrt{a_t^2 + a_n^2}',
        'ballistic_decomp',
        [
          {
            es: 'En MCU es cero:',
            en: 'In uniform circular motion (UCM), which component is zero?',
          },
          ['a_n', 'a_t', { es: 'Ambas', en: 'Both' }],
          1,
          { es: 'Rapidez constante.', en: 'Constant speed means dv/dt = 0.' },
        ],
        [
          {
            es: 'Al duplicar v en igual curva, a_n:',
            en: 'Doubling speed v around the same bend changes a_n by:',
          },
          ['×2', '×4', '÷2'],
          1,
          { es: 'Proporcional a v².', en: 'Proportional to v².' },
        ],
      ],
      [
        'bach-f-1-2',
        {
          es: 'Tiro parabólico: alcance y altura máxima',
          en: 'Projectile Motion: Range & Peak Height',
        },
        {
          es: 'Combinación de MRU horizontal y caída libre vertical.',
          en: 'Superposition of constant horizontal velocity and vertical free fall.',
        },
        [
          {
            es: 'x = v₀cos(θ)t; y = y₀ + v₀sen(θ)t − ½gt².',
            en: 'x = v₀cos(θ)t; y = y₀ + v₀sin(θ)t − ½gt².',
          },
          {
            es: 'H_max = v₀²sen²θ / (2g).',
            en: 'H_max = v₀²sin²θ / (2g).',
          },
          {
            es: 'R = v₀²sen(2θ) / g (máx en 45°).',
            en: 'R = v₀²sin(2θ) / g (max at 45°).',
          },
        ],
        [
          {
            es: 'v₀ = 20 m/s, θ = 45°, g = 10 m/s². Halla R.',
            en: 'v₀ = 20 m/s, θ = 45°, g = 10 m/s². Find range R.',
          },
          [
            {
              es: 'R = 400·sen(90°)/10 = 40 m.',
              en: 'R = 400·sin(90°)/10 = 40 m.',
            },
          ],
          'R = 40 m',
        ],
        {
          es: 'R = \\frac{v_0^2 \\sin(2\\theta)}{g} \\; ; \\; H_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}',
          en: 'R = \\frac{v_0^2 \\sin(2\\theta)}{g} \\; ; \\; H_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}',
        },
        'ballistic_decomp',
        [
          {
            es: 'En la cima parabólica v vale:',
            en: 'At the peak of a projectile arc, speed v equals:',
          },
          [
            '0',
            'v₀·cos(θ)',
            { es: 'v₀·sen(θ)', en: 'v₀·sin(θ)' },
          ],
          1,
          {
            es: 'v_y = 0 pero v_x sigue intacta.',
            en: 'v_y = 0, while horizontal v_x = v₀cos(θ) remains intact.',
          },
        ],
        [
          {
            es: 'Ángulo de máximo alcance sin rozamiento:',
            en: 'Launch angle for maximum range without air drag:',
          },
          ['30°', '45°', '60°'],
          1,
          { es: 'sen(90°) = 1.', en: 'sin(90°) = 1.' },
        ],
      ],
      [
        'bach-f-1-3',
        { es: 'Movimiento circular (MCU y MCUA)', en: 'Circular Motion (UCM & UACM)' },
        {
          es: 'Conecta magnitudes angulares (θ, ω, α) con lineales mediante el radio R.',
          en: 'Connects angular quantities (θ, ω, α) to linear ones via radius R.',
        },
        [
          'v = ω·R; a_t = α·R; a_n = ω²·R.',
          'T = 2π/ω; f = 1/T.',
          '1 rpm = 2π/60 rad/s.',
        ],
        [
          {
            es: 'R = 0.5 m, ω = 10 rad/s. Halla v.',
            en: 'R = 0.5 m, ω = 10 rad/s. Find linear speed v.',
          },
          ['v = 10·0.5 = 5 m/s.'],
          'v = 5 m/s',
        ],
        'v = \\omega R \\; ; \\; \\omega = 2\\pi f \\; ; \\; a_n = \\omega^2 R',
        'wave_phasor',
        [
          {
            es: 'Si T = 0.5 s, f es:',
            en: 'If period T = 0.5 s, frequency f is:',
          },
          ['0.5 Hz', '2 Hz', 'π Hz'],
          1,
          'f = 1/0.5 = 2 Hz.',
        ],
        [
          {
            es: 'a_n en función de ω y R:',
            en: 'Centripetal acceleration a_n in terms of ω and R:',
          },
          ['ωR', 'ω²R', 'ω/R'],
          1,
          { es: 'Sustituyendo v = ωR.', en: 'Substituting v = ωR into v²/R.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t2',
    { es: '1º Bach · Dinámica', en: 'Grade 11 · Dynamics' },
    {
      es: '2. Dinámica Newtoniana, Planos, Poleas y Momento Lineal',
      en: '2. Newtonian Dynamics, Inclines, Pulleys & Linear Momentum',
    },
    {
      es: 'Leyes de Newton, rozamiento, sistemas enlazados, impulso y choques.',
      en: "Newton's laws, friction, coupled pulley systems, impulse, and collisions.",
    },
    'balance',
    [
      [
        'bach-f-2-1',
        { es: 'Planos inclinados y rozamiento', en: 'Inclined Planes & Friction' },
        {
          es: 'Descompone el peso en P_x = mg·sen(α) y P_y = mg·cos(α).',
          en: 'Decompose weight into parallel mg·sin(α) and perpendicular mg·cos(α) components.',
        },
        [
          'N = mg·cos(α).',
          {
            es: 'F_r = μ·N opuesto al movimiento.',
            en: 'Friction F_f = μ·N opposes motion.',
          },
          {
            es: 'Bajada: a = g(sen α − μ·cos α).',
            en: 'Sliding down: a = g(sin α − μ·cos α).',
          },
        ],
        [
          {
            es: 'Plano de 30° sin rozamiento (g = 9.8).',
            en: 'Frictionless 30° ramp (g = 9.8 m/s²).',
          },
          ['a = 9.8·0.5 = 4.9 m/s².'],
          'a = 4.9 m/s²',
        ],
        {
          es: '\\sum F = ma \\; ; \\; F_r = \\mu N \\; ; \\; a = g(\\sin\\alpha - \\mu\\cos\\alpha)',
          en: '\\sum F = ma \\; ; \\; F_f = \\mu N \\; ; \\; a = g(\\sin\\alpha - \\mu\\cos\\alpha)',
        },
        'gravity_compare',
        [
          {
            es: 'Componente del peso que equilibra N:',
            en: 'Weight component balanced by the normal force N:',
          },
          ['mg sin α', 'mg cos α', 'mg tan α'],
          1,
          { es: 'Perpendicular al plano.', en: 'Perpendicular to the incline.' },
        ],
        [
          {
            es: 'Sin rozamiento, a depende de:',
            en: 'Without friction, acceleration a down a ramp depends on:',
          },
          [
            { es: 'Masa y ángulo', en: 'Mass and angle' },
            { es: 'Solo g y α', en: 'Only g and α' },
            { es: 'Solo masa', en: 'Mass only' },
          ],
          1,
          { es: 'La masa se simplifica.', en: 'Mass cancels out.' },
        ],
      ],
      [
        'bach-f-2-2',
        { es: 'Sistemas enlazados y máquina de Atwood', en: "Coupled Systems & Atwood's Machine" },
        {
          es: 'Aísla cada cuerpo en su diagrama de cuerpo libre y elimina la tensión T.',
          en: 'Isolate each body in a free-body diagram and eliminate internal tension T.',
        },
        [
          {
            es: 'Cuerda inextensible ⇒ igual |a| e igual T.',
            en: 'Inextensible ideal rope ⇒ equal |a| and equal tension T.',
          },
          {
            es: 'Atwood: a = g(m₂−m₁)/(m₁+m₂).',
            en: 'Atwood machine: a = g(m₂−m₁)/(m₁+m₂).',
          },
          {
            es: 'T = m₁(g + a) para la masa que sube.',
            en: 'T = m₁(g + a) for the rising mass.',
          },
        ],
        [
          'm₁ = 2 kg, m₂ = 3 kg (g = 10).',
          ['a = 10·1/5 = 2 m/s²; T = 2·12 = 24 N.'],
          'a = 2 m/s², T = 24 N',
        ],
        {
          es: 'a = \\frac{F_{\\text{motriz}} - F_{\\text{res}}}{\\sum m}',
          en: 'a = \\frac{F_{\\text{driving}} - F_{\\text{resisting}}}{\\sum m}',
        },
        'torque_lever',
        [
          {
            es: 'Atwood con m₁ = m₂ tiene a =',
            en: 'An Atwood machine with m₁ = m₂ has acceleration a =',
          },
          ['g', 'g/2', '0'],
          2,
          { es: 'Pesos iguales se equilibran.', en: 'Equal weights balance.' },
        ],
        [
          {
            es: 'Fuerza interna que se cancela al sumar ecuaciones:',
            en: 'Internal force that cancels when summing the equations of motion:',
          },
          [
            { es: 'Peso', en: 'Weight' },
            { es: 'Tensión T', en: 'Tension T' },
            { es: 'Normal', en: 'Normal force' },
          ],
          1,
          { es: 'Acción y reacción opuestas.', en: 'Equal and opposite action-reaction tension.' },
        ],
      ],
      [
        'bach-f-2-3',
        {
          es: 'Impulso y conservación del momento lineal',
          en: 'Impulse & Conservation of Linear Momentum',
        },
        {
          es: 'En sistemas aislados ∑p_antes = ∑p_después.',
          en: 'In isolated systems, ∑p_before = ∑p_after.',
        },
        [
          'I = F·Δt = Δp.',
          {
            es: 'Choque elástico: conserva p y E_c.',
            en: 'Elastic collision: conserves both momentum p and kinetic energy K.',
          },
          {
            es: 'Choque inelástico: conserva solo p.',
            en: 'Inelastic collision: conserves momentum p only.',
          },
        ],
        [
          {
            es: '2 kg a 6 m/s choca y se une a 4 kg en reposo.',
            en: 'A 2 kg mass at 6 m/s collides and sticks to a 4 kg mass at rest.',
          },
          ['12 = 6·v_f ⇒ v_f = 2 m/s.'],
          'v_f = 2 m/s',
        ],
        'p = m v \\; ; \\; F\\Delta t = \\Delta p \\; ; \\; \\sum p_i = \\sum p_f',
        'ballistic_decomp',
        [
          {
            es: 'En choque inelástico aislado se conserva:',
            en: 'In an isolated inelastic collision, what is conserved?',
          },
          [
            { es: 'Solo E_c', en: 'Kinetic energy only' },
            { es: 'Momento lineal p', en: 'Linear momentum p' },
            { es: 'Nada', en: 'Nothing' },
          ],
          1,
          '∑F_ext = 0 ⇒ Δp = 0.',
        ],
        [
          {
            es: 'Un airbag reduce la fuerza porque:',
            en: 'An airbag reduces impact force because it:',
          },
          [
            { es: 'Aumenta Δt de frenado', en: 'Increases the stopping time Δt' },
            { es: 'Reduce masa', en: 'Reduces mass' },
            { es: 'Anula p', en: 'Eliminates momentum' },
          ],
          0,
          'F = Δp/Δt.',
        ],
      ],
    ],
  ],
  [
    'bach-f-t3',
    { es: '1º Bach · Energía', en: 'Grade 11 · Energy' },
    {
      es: '3. Trabajo, Energía Mecánica y Potencia',
      en: '3. Work, Mechanical Energy & Power',
    },
    {
      es: 'Teorema de fuerzas vivas, conservación de la energía mecánica, rozamiento y rendimiento.',
      en: 'Work-energy theorem, mechanical energy conservation, friction loss, and efficiency.',
    },
    'balance',
    [
      [
        'bach-f-3-1',
        { es: 'Trabajo y teorema de fuerzas vivas', en: 'Work & Work–Kinetic Energy Theorem' },
        {
          es: 'El trabajo neto iguala al cambio de energía cinética.',
          en: 'Net work done equals the change in kinetic energy.',
        },
        [
          'W = F·Δr·cos(θ).',
          {
            es: 'W_total = ΔE_c = ½mv_f² − ½mv_i².',
            en: 'W_net = ΔK = ½mv_f² − ½mv_i².',
          },
          {
            es: 'Fuerzas perpendiculares al desplazamiento hacen W = 0.',
            en: 'Forces perpendicular to displacement do zero work (W = 0).',
          },
        ],
        [
          {
            es: 'F = 50 N a 60° durante 10 m.',
            en: 'F = 50 N at 60° over 10 m.',
          },
          ['W = 50·10·0.5 = 250 J.'],
          'W = 250 J',
        ],
        {
          es: 'W = F\\Delta r\\cos\\theta \\; ; \\; W_{\\text{total}} = \\Delta E_c',
          en: 'W = F\\Delta r\\cos\\theta \\; ; \\; W_{\\text{net}} = \\Delta K',
        },
        'torque_lever',
        [
          {
            es: 'Trabajo de la fuerza centrípeta en MCU:',
            en: 'Work done by centripetal force in uniform circular motion:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Cero', en: 'Zero' },
            { es: 'Negativo', en: 'Negative' },
          ],
          1,
          'cos(90°) = 0.',
        ],
        [
          { es: 'Unidad SI de trabajo:', en: 'SI unit of work:' },
          ['Newton', { es: 'Julio (J)', en: 'Joule (J)' }, { es: 'Vatio', en: 'Watt' }],
          1,
          '1 J = 1 N·m.',
        ],
      ],
      [
        'bach-f-3-2',
        {
          es: 'Conservación de energía y fuerzas no conservativas',
          en: 'Energy Conservation & Non-Conservative Forces',
        },
        {
          es: 'Sin rozamiento E_c + E_p es constante; con rozamiento ΔE_m = −F_r·d.',
          en: 'Without friction, K + U is constant; with friction, ΔE_m = −F_f·d.',
        },
        [
          { es: 'E_pg = mgh; E_pe = ½kx².', en: 'U_g = mgh; U_e = ½kx².' },
          {
            es: 'Sin rozamiento: v = √(2gh).',
            en: 'Without friction: v = √(2gh).',
          },
          {
            es: 'Con rozamiento: E_m2 − E_m1 = W_nc < 0.',
            en: 'With friction: E_m2 − E_m1 = W_nc < 0.',
          },
        ],
        [
          {
            es: 'Caída desde h = 20 m (g = 10) sin aire.',
            en: 'Drop from h = 20 m (g = 10) with no air drag.',
          },
          ['v = √(2·10·20) = 20 m/s.'],
          'v = 20 m/s',
        ],
        'E_m = \\frac{1}{2}mv^2 + mgh + \\frac{1}{2}kx^2 \\; ; \\; \\Delta E_m = W_{nc}',
        'gravity_compare',
        [
          {
            es: 'Si comprimes un muelle el doble, E_pe:',
            en: 'Compressing a spring twice as far changes its elastic potential energy by:',
          },
          ['×2', '×4', { es: 'Igual', en: 'Unchanged' }],
          1,
          { es: 'Proporcional a x².', en: 'Proportional to x².' },
        ],
        [
          {
            es: 'Signo del trabajo del rozamiento:',
            en: 'Sign of the work done by kinetic friction:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Negativo', en: 'Negative' },
            { es: 'Cero', en: 'Zero' },
          ],
          1,
          { es: 'Disipa energía en calor.', en: 'It dissipates mechanical energy as heat.' },
        ],
      ],
      [
        'bach-f-3-3',
        { es: 'Potencia y rendimiento', en: 'Power & Efficiency' },
        {
          es: 'Rapidez de transferencia energética: P = W/t = F·v.',
          en: 'Rate of energy transfer: P = W/t = F·v.',
        },
        [
          '1 W = 1 J/s; 1 kWh = 3.6 MJ.',
          {
            es: 'η = (P_útil / P_consumida) × 100%.',
            en: 'η = (P_useful / P_input) × 100%.',
          },
          {
            es: 'En vehículos P = F_tracción · v.',
            en: 'For vehicles, P = F_drive · v.',
          },
        ],
        [
          {
            es: 'Eleva 200 kg a 15 m en 10 s (g = 10).',
            en: 'Lifts 200 kg up 15 m in 10 s (g = 10).',
          },
          ['W = 30,000 J ⇒ P = 3 kW.'],
          'P = 3 kW',
        ],
        {
          es: 'P = \\frac{W}{t} = F v \\; ; \\; \\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}}',
          en: 'P = \\frac{W}{t} = F v \\; ; \\; \\eta = \\frac{P_{\\text{useful}}}{P_{\\text{total}}}',
        },
        'ohm_slider',
        [
          {
            es: 'Motor de 2 kW durante 5 s hace:',
            en: 'A 2 kW motor running for 5 s delivers:',
          },
          ['400 J', '10,000 J', '2500 J'],
          1,
          '2000 × 5 = 10,000 J.',
        ],
        [
          { es: 'El kWh mide:', en: 'The kWh measures:' },
          [
            { es: 'Potencia', en: 'Power' },
            { es: 'Energía', en: 'Energy' },
            { es: 'Voltaje', en: 'Voltage' },
          ],
          1,
          { es: 'Potencia × tiempo = energía.', en: 'Power × time = energy.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t4',
    { es: '2º Bach · Gravitación (EBAU)', en: 'Grade 12 · Gravitation' },
    {
      es: '4. Campo Gravitatorio, Kepler y Satélites',
      en: '4. Gravitational Field, Kepler & Satellites',
    },
    {
      es: 'Ley de Newton de la gravitación, energía potencial, velocidad orbital, de escape y leyes de Kepler.',
      en: "Newton's gravitation law, potential energy, orbital & escape speed, and Kepler's laws.",
    },
    'ballistics',
    [
      [
        'bach-f-4-1',
        {
          es: 'Ley de Gravitación e intensidad g',
          en: 'Law of Gravitation & Field Strength g',
        },
        {
          es: 'El campo gravitatorio radial decae con el inverso del cuadrado de la distancia.',
          en: 'The radial gravitational field weakens with the inverse square of distance.',
        },
        [
          'g = GM/r² (G = 6.67×10⁻¹¹ SI).',
          {
            es: 'Principio de superposición vectorial.',
            en: 'Vector superposition principle.',
          },
          {
            es: 'g₀ = GM/R² en la superficie.',
            en: 'g₀ = GM/R² at the surface.',
          },
        ],
        [
          {
            es: 'Altura h donde g = g₀/4.',
            en: 'Altitude h where g = g₀/4.',
          },
          [
            {
              es: 'R_T²/(R_T+h)² = 1/4 ⇒ h = R_T.',
              en: 'R_E²/(R_E+h)² = 1/4 ⇒ h = R_E.',
            },
          ],
          { es: 'h = R_T', en: 'h = R_E' },
        ],
        'g = \\frac{GM}{r^2} \\; ; \\; \\vec{F} = -\\frac{GMm}{r^2}\\hat{u}_r',
        'gravity_compare',
        [
          {
            es: 'Al duplicar r, g:',
            en: 'Doubling r changes gravitational field g by:',
          },
          ['÷2', '÷4', '×2'],
          1,
          '1/2² = 1/4.',
        ],
        [
          { es: 'Unidad SI de g:', en: 'SI unit of field strength g:' },
          [
            { es: 'm/s² o N/kg', en: 'm/s² or N/kg' },
            'J/kg',
            'N·m',
          ],
          0,
          { es: 'Fuerza por unidad de masa.', en: 'Force per unit mass.' },
        ],
      ],
      [
        'bach-f-4-2',
        {
          es: 'Potencial gravitatorio y velocidad de escape',
          en: 'Gravitational Potential & Escape Velocity',
        },
        {
          es: 'Para escapar al infinito la energía mecánica total debe ser E_m ≥ 0.',
          en: 'To escape to infinity, total mechanical energy must satisfy E_m ≥ 0.',
        },
        [
          'V = −GM/r; E_p = −GMm/r.',
          'W_(A→B) = m(V_A − V_B).',
          'v_esc = √(2GM/R) = √2·v_orb.',
        ],
        [
          {
            es: 'Relación entre v_esc y v_orb al mismo radio.',
            en: 'Ratio of escape velocity v_esc to orbital speed v_orb at the same radius.',
          },
          ['v_esc / v_orb = √2.'],
          'v_esc = √2·v_orb',
        ],
        'V = -\\frac{GM}{r} \\; ; \\; v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}',
        'gravity_compare',
        [
          {
            es: '¿Depende v_esc de la masa del cohete?',
            en: "Does escape speed v_esc depend on the rocket's mass?",
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No', en: 'No' },
            { es: 'Solo en Marte', en: 'Only on Mars' },
          ],
          1,
          {
            es: 'm se cancela en ½mv² = GMm/R.',
            en: 'Rocket mass m cancels in ½mv² = GMm/R.',
          },
        ],
        [
          {
            es: 'Signo de E_m en un satélite ligado:',
            en: 'Sign of total energy E_m for a bound satellite:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Cero', en: 'Zero' },
            { es: 'Negativo', en: 'Negative' },
          ],
          2,
          'E_m = −GMm/(2r) < 0.',
        ],
      ],
      [
        'bach-f-4-3',
        { es: 'Leyes de Kepler y energía orbital', en: "Kepler's Laws & Orbital Energy" },
        {
          es: 'T² es proporcional a r³ y en órbita circular E_m = −E_c = ½E_p.',
          en: 'T² scales with r³ and in circular orbit E_m = −K = ½U.',
        },
        [
          'v_orb = √(GM/r).',
          'T² = (4π²/GM)·r³.',
          {
            es: 'Cambio de órbita: ΔE = ½GMm(1/r₁ − 1/r₂).',
            en: 'Orbit transfer: ΔE = ½GMm(1/r₁ − 1/r₂).',
          },
        ],
        [
          {
            es: 'Energía para elevar satélite de r₁ a r₂.',
            en: 'Energy required to raise a satellite from radius r₁ to r₂.',
          },
          ['ΔE_m = E_m2 − E_m1 = ½GMm(1/r₁ − 1/r₂).'],
          'ΔE = ½GMm(1/r₁ − 1/r₂)',
        ],
        'v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}} \\; ; \\; T^2 = \\frac{4\\pi^2}{GM}r^3 \\; ; \\; E_m = -\\frac{GMm}{2r}',
        'gravity_compare',
        [
          {
            es: 'Un planeta va más rápido en el:',
            en: 'A planet moves fastest at:',
          },
          [
            { es: 'Afelio', en: 'Aphelion' },
            { es: 'Perihelio', en: 'Perihelion' },
            { es: 'Igual siempre', en: 'Same everywhere' },
          ],
          1,
          {
            es: 'Conservación del momento angular L = mrv.',
            en: 'Conservation of angular momentum L = mrv.',
          },
        ],
        [
          {
            es: 'En órbita circular E_m respecto a E_c es:',
            en: 'In a circular orbit, total energy E_m compared with kinetic energy K is:',
          },
          [
            { es: 'E_m = E_c', en: 'E_m = K' },
            { es: 'E_m = −E_c', en: 'E_m = −K' },
            { es: 'E_m = 2E_c', en: 'E_m = 2K' },
          ],
          1,
          'K = +GMm/(2r), E_m = −GMm/(2r).',
        ],
      ],
    ],
  ],
  [
    'bach-f-t5',
    { es: '2º Bach · Electromagnetismo (EBAU)', en: 'Grade 12 · Electromagnetism' },
    {
      es: '5. Campo Eléctrico, Potencial y Gauss',
      en: "5. Electric Field, Potential & Gauss's Law",
    },
    {
      es: 'Ley de Coulomb, campo E, potencial V, superficies equipotenciales y Teorema de Gauss.',
      en: "Coulomb's law, electric field E, potential V, equipotential surfaces, and Gauss's theorem.",
    },
    'circuits',
    [
      [
        'bach-f-5-1',
        { es: 'Ley de Coulomb y campo eléctrico E', en: "Coulomb's Law & Electric Field E" },
        {
          es: 'Fuerza electrostática proporcional a q₁q₂/r² con k = 9×10⁹ N·m²/C².',
          en: 'Electrostatic force proportional to q₁q₂/r² with k = 9×10⁹ N·m²/C².',
        },
        [
          {
            es: 'E = k(Q/r²)u_r (saliente si Q>0).',
            en: 'E = k(Q/r²)u_r (outward for Q > 0).',
          },
          'F = q·E.',
          {
            es: 'Superposición vectorial de campos.',
            en: 'Vector superposition of electric fields.',
          },
        ],
        [
          {
            es: '|E| a 3 m de Q = +2 μC.',
            en: '|E| at 3 m from Q = +2 μC.',
          },
          ['9×10⁹ · 2×10⁻⁶ / 9 = 2000 N/C.'],
          '2,000 N/C',
        ],
        '\\vec{E} = k\\frac{Q}{r^2}\\hat{u}_r \\; ; \\; \\vec{F} = q\\vec{E}',
        'ohm_slider',
        [
          {
            es: 'Fuerza sobre un electrón en E hacia la derecha:',
            en: 'Force on an electron inside an electric field E pointing right:',
          },
          [
            { es: 'Derecha', en: 'Right' },
            { es: 'Izquierda', en: 'Left' },
            { es: 'Arriba', en: 'Upward' },
          ],
          1,
          {
            es: 'Carga negativa invierte el sentido.',
            en: 'Negative charge reverses the force direction.',
          },
        ],
        [
          {
            es: 'Constante k en el vacío:',
            en: 'Coulomb constant k in vacuum:',
          },
          ['6.67×10⁻¹¹', '9×10⁹ SI', '1.6×10⁻¹⁹'],
          1,
          'k = 1/(4πε₀).',
        ],
      ],
      [
        'bach-f-5-2',
        {
          es: 'Potencial eléctrico V y placas paralelas',
          en: 'Electric Potential V & Parallel Plates',
        },
        {
          es: 'Relaciona energía eléctrica y aceleración de partículas cargadas.',
          en: 'Relates electric potential energy and acceleration of charged particles.',
        },
        [
          'V = kQ/r (1 V = 1 J/C).',
          'W_(A→B) = q(V_A − V_B).',
          {
            es: 'Campo uniforme: ΔV = E·d.',
            en: 'Uniform field: ΔV = E·d.',
          },
        ],
        [
          {
            es: 'Protón acelerado por ΔV = 1000 V.',
            en: 'Proton accelerated across ΔV = 1000 V.',
          },
          ['ΔK = qΔV = 1.6×10⁻¹⁶ J (1 keV).'],
          '1.6×10⁻¹⁶ J',
        ],
        'V = k\\frac{Q}{r} \\; ; \\; \\Delta V = E\\cdot d \\; ; \\; W = q(V_A - V_B)',
        'ohm_slider',
        [
          {
            es: 'Trabajo sobre una equipotencial:',
            en: 'Work done moving a charge along an equipotential surface:',
          },
          ['qV', '0', 'kQ/r'],
          1,
          'V_A = V_B ⇒ W = 0.',
        ],
        [
          'E = 500 V/m, d = 0.2 m ⇒ ΔV =',
          ['100 V', '2500 V', '50 V'],
          0,
          '500 × 0.2 = 100 V.',
        ],
      ],
      [
        'bach-f-5-3',
        {
          es: 'Teorema de Gauss y conductores en equilibrio',
          en: "Gauss's Law & Conductors in Equilibrium",
        },
        {
          es: 'El flujo neto de E a través de una superficie cerrada vale Q_int / ε₀.',
          en: 'Net electric flux through a closed surface equals Q_in / ε₀.',
        },
        [
          {
            es: 'Φ_E = ∮ E·dS = Q_int / ε₀.',
            en: 'Φ_E = ∮ E·dS = Q_in / ε₀.',
          },
          {
            es: 'Plano infinito: E = σ / (2ε₀).',
            en: 'Infinite charged sheet: E = σ / (2ε₀).',
          },
          {
            es: 'Dentro de conductor en equilibrio: E = 0.',
            en: 'Inside a conductor in electrostatic equilibrium: E = 0.',
          },
        ],
        [
          {
            es: 'Esfera encierra Q = 8.85×10⁻¹² C.',
            en: 'Closed sphere encloses Q = 8.85×10⁻¹² C.',
          },
          ['Φ = Q/ε₀ = 1 N·m²/C.'],
          'Φ = 1 N·m²/C',
        ],
        {
          es: '\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0}',
          en: '\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{in}}}{\\varepsilon_0}',
        },
        'ohm_slider',
        [
          {
            es: 'E dentro de esfera metálica hueca en equilibrio:',
            en: 'Electric field E inside a hollow metal sphere in equilibrium:',
          },
          [{ es: 'Infinito', en: 'Infinite' }, '0', 'kQ/R²'],
          1,
          { es: 'Jaula de Faraday.', en: 'Faraday cage shielding.' },
        ],
        [
          {
            es: 'Si duplicas el radio de la gaussiana con igual Q, Φ:',
            en: 'Doubling the Gaussian sphere radius around the same charge Q makes flux Φ:',
          },
          ['×4', { es: 'Igual', en: 'Unchanged' }, '÷4'],
          1,
          { es: 'Solo depende de Q_int.', en: 'Flux depends solely on enclosed charge Q_in.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t6',
    { es: '2º Bach · Electromagnetismo (EBAU)', en: 'Grade 12 · Magnetism' },
    {
      es: '6. Campo Magnético, Lorentz y Ampère',
      en: "6. Magnetic Field, Lorentz Force & Ampère's Law",
    },
    {
      es: 'Fuerza de Lorentz, selector de velocidades, campo de corrientes y fuerza entre hilos.',
      en: 'Lorentz force, velocity selector, current-generated fields, and force between parallel wires.',
    },
    'circuits',
    [
      [
        'bach-f-6-1',
        {
          es: 'Fuerza de Lorentz y espectrómetro de masas',
          en: 'Lorentz Force & Mass Spectrometer',
        },
        {
          es: 'B desvía partículas cargadas en trayectorias circulares sin alterar su rapidez.',
          en: 'Magnetic field B bends charged particles into circular arcs without changing their speed.',
        },
        [
          'F_m = q(v × B).',
          {
            es: 'Radio ciclotrón: R = mv / (|q|B).',
            en: 'Cyclotron radius: R = mv / (|q|B).',
          },
          {
            es: 'Selector velocidades: v = E / B.',
            en: 'Velocity selector: v = E / B.',
          },
        ],
        [
          {
            es: 'E = 4000 V/m, B = 0.2 T. Halla v sin desvío.',
            en: 'E = 4000 V/m, B = 0.2 T. Find undeflected speed v.',
          },
          ['v = 4000 / 0.2 = 20,000 m/s.'],
          '2 × 10⁴ m/s',
        ],
        '\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}) \\; ; \\; R = \\frac{mv}{|q|B}',
        'vector_sum',
        [
          {
            es: '¿Altera B puro la energía cinética de una carga?',
            en: "Does a pure magnetic field B change a charge's kinetic energy?",
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No (F_m ⊥ v)', en: 'No (F_m ⊥ v)' },
            { es: 'Solo en protones', en: 'Only for protons' },
          ],
          1,
          { es: 'Trabajo magnético nulo.', en: 'Magnetic force does zero work.' },
        ],
        [
          {
            es: 'Carga en reposo en campo B sufre fuerza:',
            en: 'A stationary charge inside a magnetic field B experiences force:',
          },
          ['qB', '0', { es: 'Máxima', en: 'Maximum' }],
          1,
          { es: 'v = 0 anula v × B.', en: 'v = 0 makes v × B zero.' },
        ],
      ],
      [
        'bach-f-6-2',
        {
          es: 'Ley de Ampère y campo de hilos/solenoides',
          en: "Ampère's Law & Wire/Solenoid Fields",
        },
        {
          es: 'Las corrientes eléctricas son las fuentes del campo magnético.',
          en: 'Electric currents act as the sources of magnetic fields.',
        },
        [
          {
            es: 'Hilo infinito: B = μ₀I / (2πr).',
            en: 'Long straight wire: B = μ₀I / (2πr).',
          },
          {
            es: 'Espira centro: B = μ₀I / (2R).',
            en: 'Loop center: B = μ₀I / (2R).',
          },
          {
            es: 'Solenoide: B = μ₀nI.',
            en: 'Solenoid interior: B = μ₀nI.',
          },
        ],
        [
          {
            es: 'B a 0.1 m de hilo con I = 5 A.',
            en: 'B at 0.1 m from a long wire carrying I = 5 A.',
          },
          ['(4π×10⁻⁷·5)/(2π·0.1) = 10 μT.'],
          'B = 10 μT',
        ],
        {
          es: 'B_{\\text{hilo}} = \\frac{\\mu_0 I}{2\\pi r} \\; ; \\; \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}',
          en: 'B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r} \\; ; \\; \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}',
        },
        'ohm_slider',
        [
          {
            es: 'Duplicas I y duplicas r en un hilo infinito ⇒ B:',
            en: 'Double I and double distance r from an infinite wire ⇒ B:',
          },
          ['×2', { es: 'Igual', en: 'Unchanged' }, '÷2'],
          1,
          'B ∝ I/r.',
        ],
        [
          { es: 'Unidad SI de B:', en: 'SI unit of magnetic field B:' },
          ['Tesla (T)', 'Weber', { es: 'Amperio', en: 'Ampere' }],
          0,
          '1 T = 1 N/(A·m).',
        ],
      ],
      [
        'bach-f-6-3',
        {
          es: 'Fuerza de Laplace entre corrientes paralelas',
          en: 'Magnetic Force Between Parallel Currents',
        },
        {
          es: 'Igual sentido se atraen; sentidos opuestos se repelen.',
          en: 'Parallel currents in the same direction attract; opposite directions repel.',
        },
        [
          'F = I(L × B).',
          'F/L = μ₀·I₁·I₂ / (2πd).',
          {
            es: 'Define históricamente el Amperio.',
            en: 'Historically defined the Ampere unit.',
          },
        ],
        [
          {
            es: 'd = 0.2 m, I₁ = 4 A, I₂ = 5 A igual sentido.',
            en: 'd = 0.2 m, I₁ = 4 A, I₂ = 5 A in the same direction.',
          },
          [
            {
              es: 'F/L = 2×10⁻⁵ N/m (atracción).',
              en: 'F/L = 2×10⁻⁵ N/m (attractive).',
            },
          ],
          {
            es: '2×10⁻⁵ N/m (atracción)',
            en: '2×10⁻⁵ N/m (attraction)',
          },
        ],
        '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
        'ohm_slider',
        [
          {
            es: 'Corrientes paralelas en sentidos opuestos:',
            en: 'Parallel currents flowing in opposite directions:',
          },
          [
            { es: 'Se atraen', en: 'Attract' },
            { es: 'Se repelen', en: 'Repel' },
            { es: 'No interactúan', en: 'Do not interact' },
          ],
          1,
          { es: 'Fuerzas hacia afuera.', en: 'Forces point outward.' },
        ],
        [
          {
            es: 'Duplicando ambas corrientes, F/L:',
            en: 'Doubling both currents multiplies F/L by:',
          },
          ['×2', '×4', { es: 'Igual', en: 'Unchanged' }],
          1,
          { es: 'Proporcional a I₁·I₂.', en: 'Proportional to I₁·I₂.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t7',
    { es: '2º Bach · Inducción (EBAU)', en: 'Grade 12 · Induction' },
    {
      es: '7. Inducción: Faraday-Lenz, Alternadores y Transformadores',
      en: '7. Induction: Faraday–Lenz, Alternators & Transformers',
    },
    {
      es: 'Flujo magnético, ley de Faraday-Lenz, generación de corriente alterna y transformadores.',
      en: 'Magnetic flux, Faraday–Lenz law, AC generation, and transformers.',
    },
    'circuits',
    [
      [
        'bach-f-7-1',
        { es: 'Ley de Faraday-Lenz', en: 'Faraday–Lenz Law' },
        {
          es: 'Todo cambio temporal del flujo magnético induce una f.e.m. que se opone a dicho cambio.',
          en: 'Any time-varying magnetic flux induces an EMF that opposes the flux change.',
        },
        [
          'Φ = N·B·S·cos(θ) (Wb).',
          'ε = −dΦ/dt.',
          {
            es: 'El signo − (Lenz) preserva la energía.',
            en: 'The minus sign (Lenz) enforces energy conservation.',
          },
        ],
        [
          {
            es: 'S = 0.2 m² perpendicular a B(t) = 3t². |ε| en t = 2 s.',
            en: 'S = 0.2 m² perpendicular to B(t) = 3t². Find |ε| at t = 2 s.',
          },
          ['Φ = 0.6t² ⇒ |ε| = 1.2t = 2.4 V.'],
          '|ε| = 2.4 V',
        ],
        '\\Phi = N B S \\cos\\theta \\; ; \\; \\varepsilon = -\\frac{d\\Phi}{dt}',
        'wave_phasor',
        [
          {
            es: 'Espira fija en B constante induce:',
            en: 'A stationary loop in a constant magnetic field B induces:',
          },
          [
            { es: 'Corriente constante', en: 'Constant current' },
            { es: '0 V (dΦ/dt = 0)', en: '0 V (dΦ/dt = 0)' },
            { es: 'Infinito', en: 'Infinite EMF' },
          ],
          1,
          { es: 'Exige variación de flujo.', en: 'Requires changing flux.' },
        ],
        [
          {
            es: 'El signo negativo de Faraday proviene de:',
            en: "The minus sign in Faraday's law comes from:",
          },
          [
            { es: 'Ley de Lenz', en: "Lenz's law" },
            { es: 'Ley de Ohm', en: "Ohm's law" },
            { es: 'Snell', en: "Snell's law" },
          ],
          0,
          { es: 'Oposición a la causa.', en: 'Opposition to the flux change.' },
        ],
      ],
      [
        'bach-f-7-2',
        { es: 'Alternador sinusoidal', en: 'Sinusoidal AC Generator' },
        {
          es: 'Una bobina girando a ω en B constante produce tensión alterna.',
          en: 'A coil spinning at angular speed ω in uniform B generates alternating voltage.',
        },
        [
          'Φ(t) = NBS·cos(ωt).',
          {
            es: 'ε(t) = NBSω·sen(ωt).',
            en: 'ε(t) = NBSω·sin(ωt).',
          },
          {
            es: 'Red europea: f = 50 Hz (ω = 100π rad/s).',
            en: 'European grid: f = 50 Hz (ω = 100π rad/s).',
          },
        ],
        [
          'N = 100, S = 0.05 m², B = 0.4 T, ω = 10 rad/s.',
          ['ε₀ = 100·0.4·0.05·10 = 20 V.'],
          'ε_max = 20 V',
        ],
        '\\varepsilon(t) = N B S \\omega \\sin(\\omega t)',
        'wave_phasor',
        [
          {
            es: 'Si duplicas ω, ε_max:',
            en: 'Doubling angular speed ω multiplies peak EMF ε_max by:',
          },
          ['×2', '×4', { es: 'Igual', en: 'Unchanged' }],
          0,
          { es: 'Lineal en ω.', en: 'Linear in ω.' },
        ],
        [
          {
            es: 'Cuando Φ = 0 en el giro, |ε| es:',
            en: 'When magnetic flux Φ = 0 during rotation, |ε| is:',
          },
          [
            { es: 'Cero', en: 'Zero' },
            { es: 'Máxima', en: 'Maximum' },
            { es: 'Constante', en: 'Constant' },
          ],
          1,
          {
            es: 'sen(ωt) = ±1 cuando cos(ωt) = 0.',
            en: 'sin(ωt) = ±1 whenever cos(ωt) = 0.',
          },
        ],
      ],
      [
        'bach-f-7-3',
        { es: 'Transformadores ideales', en: 'Ideal Transformers' },
        {
          es: 'Modifican tensión e intensidad inversamente en corriente alterna.',
          en: 'Step AC voltage and current inversely according to coil turns ratio.',
        },
        [
          'V₂/V₁ = N₂/N₁.',
          {
            es: 'V₁I₁ = V₂I₂ (ideal).',
            en: 'V₁I₁ = V₂I₂ (ideal power transfer).',
          },
          {
            es: 'No funcionan en CC constante.',
            en: 'They do not operate with steady DC.',
          },
        ],
        [
          {
            es: 'De 230 V a 23 V con N₁ = 1000.',
            en: 'Step down 230 V to 23 V with N₁ = 1000 turns.',
          },
          [
            {
              es: 'N₂ = 1000·(23/230) = 100 espiras.',
              en: 'N₂ = 1000·(23/230) = 100 turns.',
            },
          ],
          'N₂ = 100',
        ],
        '\\frac{V_2}{V_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2}',
        'ohm_slider',
        [
          {
            es: '¿Funciona un transformador con pila CC?',
            en: 'Does a transformer work with a steady DC battery?',
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No (dΦ/dt = 0)', en: 'No (dΦ/dt = 0)' },
            { es: 'Solo reductor', en: 'Only step-down' },
          ],
          1,
          { es: 'Sin flujo alterno no induce.', en: 'No changing flux means zero induction.' },
        ],
        [
          {
            es: 'Si eleva V ×10, la corriente secundaria:',
            en: 'Stepping up voltage ×10 scales secondary current by:',
          },
          ['×10', '÷10', { es: 'Igual', en: 'Unchanged' }],
          1,
          { es: 'P = VI constante.', en: 'Power P = VI stays constant.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t8',
    { es: '2º Bach · Ondas (EBAU)', en: 'Grade 12 · Waves' },
    {
      es: '8. MAS, Ondas Armónicas, Interferencia y Sonido',
      en: '8. SHM, Harmonic Waves, Interference & Sound',
    },
    {
      es: 'Oscilador armónico, ecuación y(x,t), superposición, estacionarias y escala de decibelios.',
      en: 'Simple harmonic oscillator, wave equation y(x,t), superposition, standing waves, and decibels.',
    },
    'waves',
    [
      [
        'bach-f-8-1',
        { es: 'Movimiento Armónico Simple (MAS)', en: 'Simple Harmonic Motion (SHM)' },
        {
          es: 'Oscilación periódica bajo fuerza recuperadora F = −kx.',
          en: 'Periodic oscillation under Hookean restoring force F = −kx.',
        },
        [
          {
            es: 'x(t) = A·sen(ωt + φ₀); a = −ω²x.',
            en: 'x(t) = A·sin(ωt + φ₀); a = −ω²x.',
          },
          {
            es: 'Muelle: T = 2π√(m/k).',
            en: 'Mass-spring period: T = 2π√(m/k).',
          },
          'E_m = ½kA² = ½mω²A².',
        ],
        [
          {
            es: 'A = 0.1 m, ω = 10 rad/s. Halla v_max y a_max.',
            en: 'A = 0.1 m, ω = 10 rad/s. Find v_max and a_max.',
          },
          ['v_max = 1 m/s; a_max = 10 m/s².'],
          'v_max=1 m/s, a_max=10 m/s²',
        ],
        'x(t) = A\\sin(\\omega t + \\varphi_0) \\; ; \\; a = -\\omega^2 x \\; ; \\; E_m = \\frac{1}{2}kA^2',
        'wave_phasor',
        [
          {
            es: 'Velocidad máxima en MAS ocurre en:',
            en: 'Maximum speed in SHM occurs at:',
          },
          ['x = ±A', 'x = 0', 'x = A/2'],
          1,
          { es: 'Toda la energía es cinética.', en: 'All mechanical energy is kinetic at equilibrium.' },
        ],
        [
          {
            es: 'Si cuadruplicas masa en muelle, T:',
            en: 'Quadrupling mass on a spring multiplies period T by:',
          },
          ['×2', '×4', '÷2'],
          0,
          '√4 = 2.',
        ],
      ],
      [
        'bach-f-8-2',
        { es: 'Ecuación de onda armónica y(x, t)', en: 'Harmonic Wave Equation y(x, t)' },
        {
          es: 'Perturbación viajera con doble periodicidad espacial (λ) y temporal (T).',
          en: 'Traveling disturbance periodic in both space (λ) and time (T).',
        },
        [
          {
            es: 'y(x,t) = A·sen(ωt ∓ kx + φ₀).',
            en: 'y(x,t) = A·sin(ωt ∓ kx + φ₀).',
          },
          'ω = 2πf, k = 2π/λ.',
          'v = λ·f = ω/k.',
        ],
        [
          {
            es: 'y = 0.05·sen(20πt − 4πx). Halla f, λ y v.',
            en: 'y = 0.05·sin(20πt − 4πx). Find f, λ, and v.',
          },
          ['f = 10 Hz, λ = 0.5 m, v = 5 m/s (+X).'],
          'f=10 Hz, λ=0.5 m, v=5 m/s',
        ],
        'y(x,t) = A\\sin(\\omega t - kx + \\varphi_0) \\; ; \\; v = \\lambda f = \\frac{\\omega}{k}',
        'wave_phasor',
        [
          {
            es: 'Sentido de sen(10t + 2x):',
            en: 'Propagation direction of sin(10t + 2x):',
          },
          ['+X', '−X', { es: 'Estacionaria', en: 'Standing wave' }],
          1,
          { es: 'Signo + avanza hacia −X.', en: 'Plus sign travels toward −X.' },
        ],
        [
          { es: 'Relación k y λ:', en: 'Relation between wavenumber k and λ:' },
          ['k = 2π/λ', 'k = λ/2π', 'k = 2πλ'],
          0,
          { es: 'Número de onda angular.', en: 'Angular wavenumber definition.' },
        ],
      ],
      [
        'bach-f-8-3',
        { es: 'Interferencia y decibelios (dB)', en: 'Interference & Decibels (dB)' },
        {
          es: 'Superposición constructiva/destructiva e intensidad sonora logarítmica.',
          en: 'Constructive/destructive superposition and logarithmic sound intensity level.',
        },
        [
          {
            es: 'Constructiva Δr = nλ; destructiva Δr = (n+½)λ.',
            en: 'Constructive Δr = nλ; destructive Δr = (n+½)λ.',
          },
          'I = P / (4πr²).',
          'β = 10·log₁₀(I / 10⁻¹²) dB.',
        ],
        [
          {
            es: 'Nivel β para I = 10⁻⁶ W/m².',
            en: 'Sound level β for I = 10⁻⁶ W/m².',
          },
          ['10·log₁₀(10⁶) = 60 dB.'],
          'β = 60 dB',
        ],
        'I = \\frac{P}{4\\pi r^2} \\; ; \\; \\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right)',
        'interference_demo',
        [
          {
            es: 'Multiplicar I por 10 suma a β:',
            en: 'Multiplying sound intensity I by 10 adds to β:',
          },
          ['+1 dB', '+10 dB', '+100 dB'],
          1,
          '10·log₁₀(10) = 10 dB.',
        ],
        [
          {
            es: 'Desfase de 180° (π rad) entre ondas iguales produce:',
            en: 'A 180° (π rad) phase shift between identical waves produces:',
          },
          [
            { es: 'Constructiva', en: 'Constructive boost' },
            { es: 'Cancelación total', en: 'Complete cancellation' },
            { es: 'Doble f', en: 'Double frequency' },
          ],
          1,
          { es: 'Destructiva exacta.', en: 'Exact destructive interference.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t9',
    { es: '2º Bach · Óptica (EBAU)', en: 'Grade 12 · Optics' },
    {
      es: '9. Óptica Geométrica: Snell, Lentes y Ojo Humano',
      en: '9. Geometric Optics: Snell, Thin Lenses & Human Eye',
    },
    {
      es: 'Refracción, reflexión total, ecuación de lentes delgadas (DIN), aumento y defectos visuales.',
      en: 'Refraction, total internal reflection, thin-lens equation, magnification, and vision defects.',
    },
    'waves',
    [
      [
        'bach-f-9-1',
        { es: 'Ley de Snell y reflexión total', en: "Snell's Law & Total Internal Reflection" },
        {
          es: 'Cambio de dirección de la luz al pasar entre índices n₁ y n₂.',
          en: 'Bending of light crossing between refractive indices n₁ and n₂.',
        },
        [
          {
            es: 'n₁·sen(i) = n₂·sen(r).',
            en: 'n₁·sin(i) = n₂·sin(r).',
          },
          {
            es: 'Ángulo límite (n₁ > n₂): sen(i_L) = n₂/n₁.',
            en: 'Critical angle (n₁ > n₂): sin(θ_c) = n₂/n₁.',
          },
          {
            es: 'i > i_L produce reflexión total (fibra óptica).',
            en: 'θ_i > θ_c yields total internal reflection (optical fibers).',
          },
        ],
        [
          {
            es: 'Ángulo límite vidrio (1.5) → aire (1.0).',
            en: 'Critical angle glass (1.5) → air (1.0).',
          },
          [
            {
              es: 'sen(i_L) = 1/1.5 ⇒ i_L ≈ 41.8°.',
              en: 'sin(θ_c) = 1/1.5 ⇒ θ_c ≈ 41.8°.',
            },
          ],
          { es: 'i_L ≈ 41.8°', en: 'θ_c ≈ 41.8°' },
        ],
        {
          es: 'n_1\\sin i = n_2\\sin r \\; ; \\; \\sin i_L = \\frac{n_2}{n_1}',
          en: 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2 \\; ; \\; \\sin\\theta_c = \\frac{n_2}{n_1}',
        },
        'interference_demo',
        [
          {
            es: '¿Reflexión total de aire a agua?',
            en: 'Can total internal reflection happen from air into water?',
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No (exige n₁ > n₂)', en: 'No (requires n₁ > n₂)' },
            { es: 'Solo luz azul', en: 'Only blue light' },
          ],
          1,
          { es: 'sen(i_L) ≤ 1 requiere n₁ > n₂.', en: 'sin(θ_c) ≤ 1 requires n₁ > n₂.' },
        ],
        [
          {
            es: 'Al cambiar de medio NO cambia:',
            en: 'When light crosses into another medium, what NEVER changes?',
          },
          [
            { es: 'Velocidad', en: 'Speed' },
            'λ',
            { es: 'Frecuencia f', en: 'Frequency f' },
          ],
          2,
          { es: 'La fija el foco emisor.', en: 'Fixed by the emitting source.' },
        ],
      ],
      [
        'bach-f-9-2',
        { es: 'Lentes delgadas y aumento lateral', en: 'Thin Lenses & Lateral Magnification' },
        {
          es: 'Predice posición, tamaño y orientación de imágenes ópticas.',
          en: 'Predicts location, size, and orientation of optical images.',
        },
        [
          {
            es: "1/s' − 1/s = 1/f' (normas DIN: s < 0).",
            en: "1/s' − 1/s = 1/f' (DIN sign convention: s < 0).",
          },
          {
            es: "Aumento M = y'/y = s'/s.",
            en: "Magnification M = y'/y = s'/s.",
          },
          {
            es: "Potencia P = 1/f' (dioptrías, m⁻¹).",
            en: "Optical power P = 1/f' (diopters, m⁻¹).",
          },
        ],
        [
          {
            es: "s = −30 cm, lente convergente f' = +10 cm.",
            en: "s = −30 cm, converging lens f' = +10 cm.",
          },
          ["1/s' = 1/10 − 1/30 = 1/15 ⇒ s' = +15 cm, M = −0.5."],
          "s'=+15 cm, M=−0.5",
        ],
        "\\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\; ; \\; M = \\frac{s'}{s} \\; ; \\; P = \\frac{1}{f'}",
        'interference_demo',
        [
          {
            es: "Potencia de lente con f' = +0.25 m:",
            en: "Lens power for f' = +0.25 m:",
          },
          ['+4 D', '−4 D', '+0.25 D'],
          0,
          '1/0.25 = +4 D.',
        ],
        [
          {
            es: 'Imagen de lente divergente para objeto real:',
            en: 'Image formed by a diverging lens for a real object:',
          },
          [
            { es: 'Real invertida', en: 'Real, inverted' },
            { es: 'Virtual, derecha y menor', en: 'Virtual, upright & reduced' },
            { es: 'Real mayor', en: 'Real, enlarged' },
          ],
          1,
          { es: 'Siempre virtual y menor.', en: 'Always virtual, upright, and smaller.' },
        ],
      ],
      [
        'bach-f-9-3',
        {
          es: 'Defectos visuales: miopía e hipermetropía',
          en: 'Vision Defects: Myopia & Hyperopia',
        },
        {
          es: 'Selección de lentes correctoras según el punto remoto o próximo.',
          en: 'Choosing corrective lenses from far point or near point data.',
        },
        [
          {
            es: "Miopía: lente divergente (P < 0, f' = −d_remoto).",
            en: "Myopia (nearsightedness): diverging lens (P < 0, f' = −d_far).",
          },
          {
            es: 'Hipermetropía: lente convergente (P > 0).',
            en: 'Hyperopia (farsightedness): converging lens (P > 0).',
          },
          {
            es: 'Astigmatismo: lente cilíndrica.',
            en: 'Astigmatism: cylindrical lens.',
          },
        ],
        [
          {
            es: 'Ojo miope con punto remoto 2 m.',
            en: 'Myopic eye with a 2 m far point.',
          },
          ["f' = −2 m ⇒ P = −0.5 D."],
          'P = −0.5 D',
        ],
        {
          es: '\\text{Miopía: } P < 0 \\; ; \\; \\text{Hipermetropía: } P > 0',
          en: '\\text{Myopia: } P < 0 \\; ; \\; \\text{Hyperopia: } P > 0',
        },
        'interference_demo',
        [
          {
            es: 'La miopía se corrige con lente:',
            en: 'Myopia is corrected with what type of lens?',
          },
          [
            { es: 'Convergente', en: 'Converging' },
            { es: 'Divergente', en: 'Diverging' },
            { es: 'Plana', en: 'Flat' },
          ],
          1,
          { es: 'Abre los rayos hacia la retina.', en: 'Spreads rays onto the retina.' },
        ],
        [
          {
            es: 'Gafas de +2.5 D corrigen:',
            en: 'Eyeglasses of +2.5 D correct:',
          },
          [
            { es: 'Miopía', en: 'Myopia' },
            { es: 'Hipermetropía / presbicia', en: 'Hyperopia / presbyopia' },
            { es: 'Daltonismo', en: 'Color blindness' },
          ],
          1,
          { es: 'Potencia positiva = convergente.', en: 'Positive diopters = converging lens.' },
        ],
      ],
    ],
  ],
  [
    'bach-f-t10',
    { es: '2º Bach · Física Moderna (EBAU)', en: 'Grade 12 · Modern Physics' },
    {
      es: '10. Física Cuántica, Fotoeléctrico y Nuclear',
      en: '10. Quantum Physics, Photoelectric Effect & Nuclear Physics',
    },
    {
      es: 'Fotones de Einstein, De Broglie, Heisenberg, desintegración radiactiva y energía nuclear.',
      en: "Einstein's photons, de Broglie waves, Heisenberg uncertainty, radioactive decay, and nuclear energy.",
    },
    'chemistry',
    [
      [
        'bach-f-10-1',
        { es: 'Efecto fotoeléctrico de Einstein', en: "Einstein's Photoelectric Effect" },
        {
          es: 'Cada fotón E = hf arranca un electrón si supera el trabajo de extracción W₀.',
          en: 'Each photon E = hf ejects an electron if it exceeds the work function W₀.',
        },
        [
          {
            es: 'h·f = W₀ + E_c,max (h = 6.63×10⁻³⁴ J·s).',
            en: 'h·f = W₀ + K_max (h = 6.63×10⁻³⁴ J·s).',
          },
          {
            es: 'W₀ = h·f₀ (frecuencia umbral).',
            en: 'W₀ = h·f₀ (threshold frequency).',
          },
          {
            es: 'Potencial de frenado: e·V_f = E_c,max.',
            en: 'Stopping potential: e·V_s = K_max.',
          },
        ],
        [
          {
            es: 'Fotón 5 eV, metal W₀ = 3.2 eV.',
            en: '5 eV photon hitting a metal with W₀ = 3.2 eV.',
          },
          [
            {
              es: 'E_c,max = 5 − 3.2 = 1.8 eV ⇒ V_f = 1.8 V.',
              en: 'K_max = 5 − 3.2 = 1.8 eV ⇒ V_s = 1.8 V.',
            },
          ],
          {
            es: 'E_c,max = 1.8 eV, V_f = 1.8 V',
            en: 'K_max = 1.8 eV, V_s = 1.8 V',
          },
        ],
        {
          es: 'h f = W_0 + \\frac{1}{2}mv_{\\max}^2 = W_0 + e V_f',
          en: 'h f = W_0 + \\frac{1}{2}mv_{\\max}^2 = W_0 + e V_s',
        },
        'atom_builder',
        [
          {
            es: 'Más intensidad (con f > f₀) aumenta:',
            en: 'Higher light intensity (for f > f₀) increases:',
          },
          [
            { es: 'E_c,max', en: 'K_max' },
            { es: 'Número de electrones/s', en: 'Number of electrons/s' },
            'W₀',
          ],
          1,
          {
            es: 'Más fotones/s, no más energía por fotón.',
            en: 'More photons/s, not more energy per photon.',
          },
        ],
        [
          {
            es: 'Si f < f₀ salen electrones:',
            en: 'If frequency f < f₀, are electrons emitted?',
          },
          [
            { es: 'Sí tras esperar', en: 'Yes after waiting' },
            { es: 'No', en: 'No' },
            { es: 'Solo en vacío', en: 'Only in vacuum' },
          ],
          1,
          { es: 'Frecuencia bajo umbral.', en: 'Frequency below cutoff threshold.' },
        ],
      ],
      [
        'bach-f-10-2',
        { es: 'Ondas de De Broglie e incertidumbre', en: 'De Broglie Waves & Uncertainty' },
        {
          es: 'Toda partícula con momento p exhibe comportamiento ondulatorio λ = h/p.',
          en: 'Every particle with momentum p displays wave behavior λ = h/p.',
        },
        [
          'λ = h / (m·v).',
          'Heisenberg: Δx·Δp ≥ ħ/2.',
          {
            es: 'Base del microscopio electrónico.',
            en: 'Basis of electron microscopy.',
          },
        ],
        [
          {
            es: 'Duplicando v de un electrón, λ pasa a:',
            en: "Doubling an electron's speed v changes its wavelength λ to:",
          },
          ["λ' = λ / 2."],
          'λ / 2',
        ],
        '\\lambda = \\frac{h}{m v} \\; ; \\; \\Delta x \\Delta p \\ge \\frac{h}{4\\pi}',
        'wave_phasor',
        [
          {
            es: 'A igual v tiene mayor λ:',
            en: 'At the same speed v, which particle has the longer λ?',
          },
          [
            { es: 'Electrón (menor m)', en: 'Electron (smaller m)' },
            { es: 'Protón', en: 'Proton' },
            { es: 'Igual', en: 'Equal' },
          ],
          0,
          { es: 'Inversamente proporcional a m.', en: 'Inversely proportional to mass m.' },
        ],
        [
          {
            es: 'Imposibilidad de medir x y p exactos a la vez:',
            en: 'Fundamental limit preventing exact simultaneous x and p:',
          },
          [
            { es: 'Error reloj', en: 'Clock error' },
            'Heisenberg',
            { es: 'Gravedad', en: 'Gravity' },
          ],
          1,
          { es: 'Principio cuántico fundamental.', en: 'Fundamental quantum principle.' },
        ],
      ],
      [
        'bach-f-10-3',
        {
          es: 'Radiactividad y energía nuclear (E = Δm·c²)',
          en: 'Radioactivity & Nuclear Energy (E = Δm·c²)',
        },
        {
          es: 'Decaimiento exponencial de núcleos y defecto de masa.',
          en: 'Exponential nuclear decay and mass defect energy.',
        },
        [
          'N(t) = N₀·e^(−λt); A = λN.',
          'T_(1/2) = ln(2)/λ.',
          'ΔE = Δm·c² (1 u ≈ 931.5 MeV).',
        ],
        [
          {
            es: 'T_(1/2) = 5 días: fracción restante tras 15 días.',
            en: 'T_(1/2) = 5 days: fraction remaining after 15 days.',
          },
          [
            {
              es: '3 semividas ⇒ (1/2)³ = 1/8 (12.5%).',
              en: '3 half-lives ⇒ (1/2)³ = 1/8 (12.5%).',
            },
          ],
          '12.5%',
        ],
        'N(t) = N_0 e^{-\\lambda t} \\; ; \\; T_{1/2} = \\frac{\\ln 2}{\\lambda} \\; ; \\; E = \\Delta m\\, c^2',
        'atom_builder',
        [
          {
            es: 'Tras 2 semividas queda:',
            en: 'After 2 half-lives, what fraction remains?',
          },
          ['50%', '25%', '0%'],
          1,
          '(1/2)² = 25%.',
        ],
        [
          {
            es: 'Una emisión alfa (⁴₂He) reduce A en:',
            en: 'Alpha decay (⁴₂He) reduces mass number A by:',
          },
          ['4', '2', '0'],
          0,
          { es: 'Pierde 2 protones y 2 neutrones.', en: 'Loses 2 protons and 2 neutrons.' },
        ],
      ],
    ],
  ],
];
