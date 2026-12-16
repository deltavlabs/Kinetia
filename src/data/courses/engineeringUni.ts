import type { TopicTuple } from '../syllabusBuilder';

export const ENG_UNI: TopicTuple[] = [
  [
    'uni-e-01',
    { es: 'Mecánica de Estructuras', en: 'Structural Mechanics' },
    {
      es: 'Tema 1: Estática, Celosías y Diagramas de Esfuerzos',
      en: 'Topic 1: Statics, Trusses & Internal Force Diagrams',
    },
    {
      es: 'Equilibrio de cuerpos rígidos, reacciones en apoyos, método de los nudos y leyes de $V(x)$ y $M(x)$.',
      en: 'Rigid-body equilibrium, support reactions, method of joints/sections, and $V(x)$, $M(x)$ diagrams.',
    },
    'balance',
    [
      [
        'uni-e-01-1',
        { es: 'Equilibrio Estático y Reacciones en Apoyos', en: 'Static Equilibrium & Support Reactions' },
        {
          es: 'Diagramas de sólido libre, apoyos articulados, rodillos y empotramientos.',
          en: 'Free-body diagrams, pinned joints, rollers, and fixed cantilever supports.',
        },
        [
          {
            es: 'En 2D: $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_z = 0$ (3 ecuaciones para estructuras isostáticas).',
            en: 'In 2D: $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_z = 0$ (3 equations for statically determinate structures).',
          },
          {
            es: 'Rodillo: 1 reacción; articulación fija: 2 reacciones; empotramiento: 3 reacciones ($F_x, F_y, M$).',
            en: 'Roller: 1 reaction; pin: 2 reactions; fixed support: 3 reactions ($F_x, F_y, M$).',
          },
          {
            es: 'Si el número de incógnitas supera las ecuaciones de equilibrio, la estructura es hiperestática.',
            en: 'When unknowns outnumber equilibrium equations, the structure is statically indeterminate.',
          },
        ],
        [
          {
            es: 'Una viga biapoyada de $L = 6\\text{ m}$ recibe una carga puntual $P = 12\\text{ kN}$ a $2\\text{ m}$ del apoyo A. Halla $R_B$.',
            en: 'A simply supported beam of $L = 6\\text{ m}$ carries $P = 12\\text{ kN}$ at $2\\text{ m}$ from support A. Find $R_B$.',
          },
          [
            {
              es: '$\\sum M_A = 0 \\Rightarrow R_B \\cdot 6 - 12 \\cdot 2 = 0 \\Rightarrow R_B = 4\\text{ kN}$.',
              en: '$\\sum M_A = 0 \\Rightarrow R_B \\cdot 6 - 12 \\cdot 2 = 0 \\Rightarrow R_B = 4\\text{ kN}$.',
            },
            {
              es: '$R_A = 12 - 4 = 8\\text{ kN}$.',
              en: '$R_A = 12 - 4 = 8\\text{ kN}$.',
            },
          ],
          { es: '$R_A = 8\\text{ kN},\\; R_B = 4\\text{ kN}$', en: '$R_A = 8\\text{ kN},\\; R_B = 4\\text{ kN}$' },
        ],
        {
          es: '\\sum F = 0 \\quad;\\quad \\sum M = 0',
          en: '\\sum F = 0 \\quad;\\quad \\sum M = 0',
        },
        'torque_lever',
        [
          {
            es: 'Un empotramiento plano genera cuántas reacciones desconocidas:',
            en: 'How many unknown reactions does a 2D fixed support generate:',
          },
          [
            { es: '1', en: '1' },
            { es: '2', en: '2' },
            { es: '3 ($F_x, F_y$ y momento $M$)', en: '3 ($F_x, F_y$, and moment $M$)' },
          ],
          2,
          { es: 'Impide traslación horizontal, vertical y giro.', en: 'It restrains horizontal translation, vertical translation, and rotation.' },
        ],
        [
          {
            es: 'En una viga simplemente apoyada con carga centrada $P$, cada apoyo soporta:',
            en: 'On a simply supported beam with a centered load $P$, each support carries:',
          },
          [
            { es: '$P$', en: '$P$' },
            { es: '$P/2$', en: '$P/2$' },
            { es: '$P/4$', en: '$P/4$' },
          ],
          1,
          { es: 'Por simetría ambas reacciones son iguales a $P/2$.', en: 'By symmetry, both reactions equal $P/2$.' },
        ],
      ],
      [
        'uni-e-01-2',
        { es: 'Celosías: Método de los Nudos y Secciones', en: 'Trusses: Method of Joints & Sections' },
        {
          es: 'Cálculo de esfuerzos axiles de tracción y compresión en barras articuladas.',
          en: 'Analysis of axial tension and compression forces in pin-jointed truss members.',
        },
        [
          {
            es: 'Las barras de una celosía ideal trabajan solo a axil (tracción $+$ o compresión $-$).',
            en: 'Ideal truss members carry purely axial load (tension $+$ or compression $-$).',
          },
          {
            es: 'Método de los nudos: aplica $\\sum F_x = 0$, $\\sum F_y = 0$ en cada nudo con $\\le 2$ incógnitas.',
            en: 'Method of joints: apply $\\sum F_x = 0$, $\\sum F_y = 0$ at each joint with $\\le 2$ unknowns.',
          },
          {
            es: 'Método de Ritter (secciones): corta hasta 3 barras y toma momentos en el cruce de 2.',
            en: 'Method of sections (Ritter): cut up to 3 members and take moments where 2 intersect.',
          },
        ],
        [
          {
            es: 'En un nudo en L sin carga externa se unen dos barras no colineales. ¿Qué axil soportan?',
            en: 'Two non-collinear members meet at an unloaded L-shaped joint. What axial forces do they carry?',
          },
          [
            {
              es: '$\\sum F = 0$ en ambas direcciones obliga a que $F_1 = 0$ y $F_2 = 0$.',
              en: '$\\sum F = 0$ in both directions forces $F_1 = 0$ and $F_2 = 0$.',
            },
            {
              es: 'Son barras de fuerza nula (aportan estabilidad lateral).',
              en: 'They are zero-force members (providing lateral stability).',
            },
          ],
          { es: '$F_1 = F_2 = 0$ (barras de fuerza nula)', en: '$F_1 = F_2 = 0$ (zero-force members)' },
        ],
        {
          es: '\\sum F_x = 0 \\quad;\\quad \\sum F_y = 0 \\;(\\text{por nudo})',
          en: '\\sum F_x = 0 \\quad;\\quad \\sum F_y = 0 \\;(\\text{per joint})',
        },
        'torque_lever',
        [
          {
            es: 'Las barras de una celosía cargada únicamente en los nudos trabajan a:',
            en: 'Members of a truss loaded solely at its joints experience:',
          },
          [
            { es: 'Solo esfuerzo axil', en: 'Pure axial force' },
            { es: 'Solo torsión', en: 'Pure torsion' },
            { es: 'Solo flexión', en: 'Pure bending' },
          ],
          0,
          { es: 'Al estar biarticuladas sin cargas intermedias, la fuerza va a lo largo del eje.', en: 'Pin-ended two-force members carry load strictly along their axis.' },
        ],
        [
          {
            es: 'El método de las secciones (Ritter) es ideal cuando queremos:',
            en: 'The method of sections (Ritter) is ideal when we want:',
          },
          [
            {
              es: 'El esfuerzo de una barra concreta del centro sin resolver toda la celosía',
              en: 'The force in a specific interior member without solving the whole truss',
            },
            { es: 'Todas las deformaciones térmicas', en: 'All thermal strains' },
            { es: 'El color del acero', en: 'Steel surface finish' },
          ],
          0,
          { es: 'Permite aislar entre 1 y 3 barras directamente.', en: 'It directly isolates 1 to 3 target members.' },
        ],
      ],
      [
        'uni-e-01-3',
        { es: 'Diagramas de Cortante V(x) y Momento Flector M(x)', en: 'Shear Force V(x) & Bending Moment M(x) Diagrams' },
        {
          es: 'Relaciones diferenciales $dV/dx = -q(x)$ y $dM/dx = V(x)$ para dimensionar vigas.',
          en: 'Differential relations $dV/dx = -q(x)$ and $dM/dx = V(x)$ for beam design.',
        },
        [
          {
            es: 'La pendiente del cortante es $-q(x)$ y la pendiente del flector es $V(x)$.',
            en: 'The slope of the shear curve is $-q(x)$ and the slope of the moment curve is $V(x)$.',
          },
          {
            es: 'El momento flector máximo aparece donde $V(x)$ cruza por cero.',
            en: 'Maximum bending moment occurs where $V(x)$ crosses zero.',
          },
          {
            es: 'Para viga biapoyada con carga uniforme $q$: $M_{\\max} = q L^2 / 8$ en el centro.',
            en: 'For a simply supported beam under uniform load $q$: $M_{\\max} = q L^2 / 8$ at midspan.',
          },
        ],
        [
          {
            es: 'Calcula $M_{\\max}$ de una viga biapoyada de $L = 4\\text{ m}$ con carga distribuida $q = 10\\text{ kN/m}$.',
            en: 'Find $M_{\\max}$ for a simply supported beam of $L = 4\\text{ m}$ with uniform load $q = 10\\text{ kN/m}$.',
          },
          [
            {
              es: '$M_{\\max} = q L^2 / 8 = 10 \\cdot 16 / 8 = 20\\text{ kN}\\cdot\\text{m}$.',
              en: '$M_{\\max} = q L^2 / 8 = 10 \\cdot 16 / 8 = 20\\text{ kN}\\cdot\\text{m}$.',
            },
          ],
          { es: '$M_{\\max} = 20\\text{ kN}\\cdot\\text{m}$', en: '$M_{\\max} = 20\\text{ kN}\\cdot\\text{m}$' },
        ],
        {
          es: '\\frac{dV}{dx} = -q(x) \\quad;\\quad \\frac{dM}{dx} = V(x)',
          en: '\\frac{dV}{dx} = -q(x) \\quad;\\quad \\frac{dM}{dx} = V(x)',
        },
        'torque_lever',
        [
          {
            es: 'El momento flector alcanza un extremo local en los puntos donde:',
            en: 'The bending moment reaches a local extremum where:',
          },
          [
            { es: '$V(x) = 0$', en: '$V(x) = 0$' },
            { es: '$q(x) = 0$', en: '$q(x) = 0$' },
            { es: '$x = 0$', en: '$x = 0$' },
          ],
          0,
          { es: '$dM/dx = V(x) = 0$ marca máximos o mínimos de $M(x)$.', en: '$dM/dx = V(x) = 0$ identifies local maxima or minima of $M(x)$.' },
        ],
        [
          {
            es: 'El momento flector máximo en una viga en voladizo de longitud $L$ con carga $P$ en la punta es:',
            en: 'The maximum bending moment in a cantilever beam of length $L$ with tip load $P$ is:',
          },
          [
            { es: '$PL/2$', en: '$PL/2$' },
            { es: '$PL$ (en el empotramiento)', en: '$PL$ (at the fixed root)' },
            { es: '$PL/4$', en: '$PL/4$' },
          ],
          1,
          { es: 'El brazo de palanca máximo es $L$ en el empotramiento.', en: 'The maximum moment arm is $L$ at the fixed wall.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-02',
    { es: 'Mecánica de Sólidos', en: 'Mechanics of Materials' },
    {
      es: 'Tema 2: Resistencia de Materiales',
      en: 'Topic 2: Strength of Materials',
    },
    {
      es: 'Tensión normal y cortante, ley de Hooke, ley de Navier en flexión, torsión y pandeo de Euler.',
      en: 'Normal & shear stress, Hooke’s law, Euler–Bernoulli flexure, torsion, and Euler buckling.',
    },
    'balance',
    [
      [
        'uni-e-02-1',
        { es: 'Tensión, Deformación y Ley de Hooke', en: 'Stress, Strain & Hooke’s Law' },
        {
          es: 'Módulo de Young $E$, coeficiente de Poisson $\\nu$, límite elástico y coeficiente de seguridad.',
          en: 'Young’s modulus $E$, Poisson’s ratio $\\nu$, yield strength, and factor of safety.',
        },
        [
          {
            es: '$\\sigma = F/A$ y $\\varepsilon = \\Delta L/L$; en régimen elástico lineal $\\sigma = E \\cdot \\varepsilon$.',
            en: '$\\sigma = F/A$ and $\\varepsilon = \\Delta L/L$; in the linear elastic range $\\sigma = E \\cdot \\varepsilon$.',
          },
          {
            es: 'Alargamiento axil: $\\Delta L = F L / (E A)$.',
            en: 'Axial elongation: $\\Delta L = F L / (E A)$.',
          },
          {
            es: 'Deformación transversal (Poisson): $\\varepsilon_t = -\\nu\\,\\varepsilon_l$.',
            en: 'Lateral strain (Poisson effect): $\\varepsilon_t = -\\nu\\,\\varepsilon_l$.',
          },
        ],
        [
          {
            es: 'Una barra de acero ($E = 200\\text{ GPa}$, $A = 10^{-4}\\text{ m}^2$, $L = 2\\text{ m}$) soporta $F = 20\\text{ kN}$. Halla $\\Delta L$.',
            en: 'A steel rod ($E = 200\\text{ GPa}$, $A = 10^{-4}\\text{ m}^2$, $L = 2\\text{ m}$) carries $F = 20\\text{ kN}$. Find $\\Delta L$.',
          },
          [
            {
              es: '$\\sigma = 20\\times 10^3 / 10^{-4} = 200\\text{ MPa}$.',
              en: '$\\sigma = 20\\times 10^3 / 10^{-4} = 200\\text{ MPa}$.',
            },
            {
              es: '$\\Delta L = \\frac{FL}{EA} = \\frac{20\\times 10^3 \\cdot 2}{200\\times 10^9 \\cdot 10^{-4}} = 2\\times 10^{-3}\\text{ m} = 2\\text{ mm}$.',
              en: '$\\Delta L = \\frac{FL}{EA} = \\frac{20\\times 10^3 \\cdot 2}{200\\times 10^9 \\cdot 10^{-4}} = 2\\times 10^{-3}\\text{ m} = 2\\text{ mm}$.',
            },
          ],
          { es: '$\\Delta L = 2\\text{ mm}$', en: '$\\Delta L = 2\\text{ mm}$' },
        ],
        {
          es: '\\sigma = E\\,\\varepsilon \\quad;\\quad \\Delta L = \\frac{FL}{EA}',
          en: '\\sigma = E\\,\\varepsilon \\quad;\\quad \\Delta L = \\frac{FL}{EA}',
        },
        'torque_lever',
        [
          {
            es: 'La tensión máxima admisible $\\sigma_{\\text{adm}}$ se calcula como:',
            en: 'Allowable stress $\\sigma_{\\text{allow}}$ is defined as:',
          },
          [
            {
              es: '$\\sigma_y / \\text{CS}$ (límite elástico entre coeficiente de seguridad)',
              en: '$\\sigma_y / \\text{FS}$ (yield stress divided by factor of safety)',
            },
            { es: '$\\sigma_y \\cdot \\text{CS}$', en: '$\\sigma_y \\cdot \\text{FS}$' },
            { es: '$E / L$', en: '$E / L$' },
          ],
          0,
          { es: 'Un coeficiente $\\text{CS} > 1$ garantiza margen frente a incertidumbre.', en: 'A safety factor $\\text{FS} > 1$ ensures margin against uncertainty.' },
        ],
        [
          {
            es: 'Si duplicamos el área $A$ de una barra manteniendo $F$ y $L$, su alargamiento $\\Delta L$:',
            en: 'If we double cross-sectional area $A$ while keeping $F$ and $L$ fixed, elongation $\\Delta L$:',
          },
          [
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se reduce a la mitad', en: 'Halves' },
            { es: 'No cambia', en: 'Stays unchanged' },
          ],
          1,
          { es: '$\\Delta L = FL/(EA)$ es inversamente proporcional a $A$.', en: '$\\Delta L = FL/(EA)$ is inversely proportional to $A$.' },
        ],
      ],
      [
        'uni-e-02-2',
        { es: 'Flexión (Ley de Navier) y Torsión', en: 'Bending (Flexure Formula) & Torsion' },
        {
          es: 'Distribución lineal de tensiones en vigas $\\sigma = -My/I$ y ejes sometidos a par torsor.',
          en: 'Linear stress distribution in beams $\\sigma = -My/I$ and shafts under torsional torque.',
        },
        [
          {
            es: 'Ley de Navier: $\\sigma = -M \\cdot y / I_z$ (máxima en las fibras más alejadas de la fibra neutra).',
            en: 'Flexure formula: $\\sigma = -M \\cdot y / I_z$ (peaks at the fibers farthest from the neutral axis).',
          },
          {
            es: 'Por eso las vigas en I (doble T) concentran material en las alas alejadas del centroide.',
            en: 'That is why I-beams concentrate material in flanges far from the centroid.',
          },
          {
            es: 'Torsión en eje circular: $\\tau = T r / J$ y ángulo de giro $\\varphi = T L / (G J)$.',
            en: 'Circular shaft torsion: $\\tau = T r / J$ and angle of twist $\\varphi = T L / (G J)$.',
          },
        ],
        [
          {
            es: 'Una viga soporta $M = 10\\text{ kN}\\cdot\\text{m}$ con $I = 2\\times 10^{-5}\\text{ m}^4$ y semicanto $c = 0.1\\text{ m}$. Halla $\\sigma_{\\max}$.',
            en: 'A beam carries $M = 10\\text{ kN}\\cdot\\text{m}$ with $I = 2\\times 10^{-5}\\text{ m}^4$ and half-depth $c = 0.1\\text{ m}$. Find $\\sigma_{\\max}$.',
          },
          [
            {
              es: '$\\sigma_{\\max} = M c / I = (10\\times 10^3 \\cdot 0.1) / (2\\times 10^{-5}) = 50\\text{ MPa}$.',
              en: '$\\sigma_{\\max} = M c / I = (10\\times 10^3 \\cdot 0.1) / (2\\times 10^{-5}) = 50\\text{ MPa}$.',
            },
          ],
          { es: '$\\sigma_{\\max} = 50\\text{ MPa}$', en: '$\\sigma_{\\max} = 50\\text{ MPa}$' },
        ],
        {
          es: '\\sigma = -\\frac{M\\,y}{I} \\quad;\\quad \\tau = \\frac{T\\,r}{J}',
          en: '\\sigma = -\\frac{M\\,y}{I} \\quad;\\quad \\tau = \\frac{T\\,r}{J}',
        },
        'torque_lever',
        [
          {
            es: 'En una viga sometida a flexión pura, la tensión normal en la fibra neutra es:',
            en: 'In a beam under pure bending, normal stress at the neutral axis is:',
          },
          [
            { es: 'Máxima', en: 'Maximum' },
            { es: 'Cero', en: 'Zero' },
            { es: 'Infinita', en: 'Infinite' },
          ],
          1,
          { es: 'Para $y = 0$, $\\sigma = -M(0)/I = 0$.', en: 'At $y = 0$, $\\sigma = -M(0)/I = 0$.' },
        ],
        [
          {
            es: 'Las vigas metálicas tienen sección en doble T (perfil I) para:',
            en: 'Structural steel beams use an I-beam profile to:',
          },
          [
            {
              es: 'Maximizar $I$ con el mínimo peso de acero',
              en: 'Maximize second moment of area $I$ for minimal steel weight',
            },
            { es: 'Hacerlas más flexibles', en: 'Make them more flexible' },
            { es: 'Reducir el canto', en: 'Reduce beam depth' },
          ],
          0,
          { es: 'Alejar el material de la fibra neutra dispara el momento de inercia $I$.', en: 'Placing flanges away from the neutral axis boosts $I$ dramatically.' },
        ],
      ],
      [
        'uni-e-02-3',
        { es: 'Círculo de Mohr y Pandeo de Euler', en: 'Mohr’s Circle & Euler Buckling' },
        {
          es: 'Tensiones principales, criterio de von Mises y carga crítica de columnas esbeltas.',
          en: 'Principal stresses, von Mises yield criterion, and critical buckling load of slender columns.',
        },
        [
          {
            es: 'El círculo de Mohr permite obtener tensiones principales $\\sigma_1, \\sigma_2$ y cortante máximo $\\tau_{\\max}$.',
            en: 'Mohr’s circle yields principal stresses $\\sigma_1, \\sigma_2$ and maximum shear $\\tau_{\\max}$.',
          },
          {
            es: 'Carga crítica de pandeo (columna biarticulada): $P_{\\text{cr}} = \\pi^2 E I / L^2$.',
            en: 'Critical buckling load (pinned-pinned column): $P_{\\text{cr}} = \\pi^2 E I / L^2$.',
          },
          {
            es: 'El pandeo es una inestabilidad geométrica que ocurre antes de plastificar el acero.',
            en: 'Buckling is a geometric instability that can happen well below material yield.',
          },
        ],
        [
          {
            es: 'Si duplicamos la longitud $L$ de una columna esbelta biarticulada, ¿qué ocurre con $P_{\\text{cr}}$?',
            en: 'If we double the length $L$ of a slender pinned column, what happens to $P_{\\text{cr}}$?',
          },
          [
            {
              es: '$P_{\\text{cr}} \\propto 1/L^2 \\Rightarrow$ al duplicar $L$, la carga crítica cae a la cuarta parte ($P_{\\text{cr}} / 4$).',
              en: '$P_{\\text{cr}} \\propto 1/L^2 \\Rightarrow$ doubling $L$ reduces the critical load to one fourth ($P_{\\text{cr}} / 4$).',
            },
          ],
          { es: 'Se reduce a $1/4$', en: 'Drops to $1/4$' },
        ],
        {
          es: 'P_{\\text{cr}} = \\frac{\\pi^2 E I}{L_{\\text{eff}}^2}',
          en: 'P_{\\text{cr}} = \\frac{\\pi^2 E I}{L_{\\text{eff}}^2}',
        },
        'torque_lever',
        [
          {
            es: 'Una columna esbelta comprimida puede colapsar súbitamente por:',
            en: 'A slender column under axial compression can fail suddenly due to:',
          },
          [
            { es: 'Pandeo elástico', en: 'Elastic buckling' },
            { es: 'Efecto fotoeléctrico', en: 'Photoelectric effect' },
            { es: 'Resonancia térmica', en: 'Thermal resonance' },
          ],
          0,
          { es: 'El pandeo de Euler domina en pilares largos y delgados.', en: 'Euler buckling governs long, slender compression members.' },
        ],
        [
          {
            es: 'El criterio de fluencia más usado para metales dúctiles es:',
            en: 'The most widely used yield criterion for ductile metals is:',
          },
          [
            { es: 'Von Mises', en: 'Von Mises' },
            { es: 'Ley de Snell', en: 'Snell’s law' },
            { es: 'Arrhenius', en: 'Arrhenius law' },
          ],
          0,
          { es: 'Predice plastificación cuando la energía de distorsión supera la de tracción simple.', en: 'Predicts yielding when distortion energy exceeds uniaxial tensile yield.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-03',
    { es: 'Ingeniería Eléctrica', en: 'Electrical Engineering' },
    {
      es: 'Tema 3: Circuitos de Corriente Alterna y Fasores',
      en: 'Topic 3: AC Circuits, Phasors & Three-Phase Power',
    },
    {
      es: 'Impedancia compleja, análisis en régimen permanente senoidal, potencia compleja y trifásica.',
      en: 'Complex impedance, steady-state sinusoidal analysis, complex power, and three-phase systems.',
    },
    'circuits',
    [
      [
        'uni-e-03-1',
        { es: 'Fasores e Impedancia Compleja', en: 'Phasors & Complex Impedance' },
        {
          es: 'Representación fasorial de señales senoidales y reactancias $Z_L = j\\omega L$, $Z_C = 1/(j\\omega C)$.',
          en: 'Phasor representation of sinusoids and reactances $Z_L = j\\omega L$, $Z_C = 1/(j\\omega C)$.',
        },
        [
          {
            es: '$v(t) = V_m\\cos(\\omega t + \\varphi) \\leftrightarrow \\tilde{V} = V_{\\text{rms}}\\angle\\varphi$.',
            en: '$v(t) = V_m\\cos(\\omega t + \\varphi) \\leftrightarrow \\tilde{V} = V_{\\text{rms}}\\angle\\varphi$.',
          },
          {
            es: '$Z_R = R$, $Z_L = j\\omega L$ (adelanta $V$ $90^\\circ$ a $I$), $Z_C = -j/(\\omega C)$ (atrasa $V$ $90^\\circ$ a $I$).',
            en: '$Z_R = R$, $Z_L = j\\omega L$ ($V$ leads $I$ by $90^\\circ$), $Z_C = -j/(\\omega C)$ ($V$ lags $I$ by $90^\\circ$).',
          },
          {
            es: 'Ley de Ohm generalizada: $\\tilde{V} = Z \\cdot \\tilde{I}$.',
            en: 'Phasor Ohm’s law: $\\tilde{V} = Z \\cdot \\tilde{I}$.',
          },
        ],
        [
          {
            es: 'Calcula el módulo de impedancia de un circuito $R = 30\\,\\Omega$ en serie con $X_L = 40\\,\\Omega$.',
            en: 'Find the impedance magnitude of $R = 30\\,\\Omega$ in series with $X_L = 40\\,\\Omega$.',
          },
          [
            {
              es: '$Z = 30 + j40\\,\\Omega \\Rightarrow |Z| = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.',
              en: '$Z = 30 + j40\\,\\Omega \\Rightarrow |Z| = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.',
            },
          ],
          { es: '$|Z| = 50\\,\\Omega\\;(\\angle 53.1^\\circ)$', en: '$|Z| = 50\\,\\Omega\\;(\\angle 53.1^\\circ)$' },
        ],
        {
          es: 'Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)',
          en: 'Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)',
        },
        'ohm_slider',
        [
          {
            es: 'En un condensador ideal en CA, la corriente respecto a la tensión:',
            en: 'In an ideal AC capacitor, current relative to voltage:',
          },
          [
            { es: 'Va adelantada $90^\\circ$', en: 'Leads by $90^\\circ$' },
            { es: 'Va atrasada $90^\\circ$', en: 'Lags by $90^\\circ$' },
            { es: 'Está en fase', en: 'Is in phase' },
          ],
          0,
          { es: '$I = C\\,dV/dt$ adelanta la fase en $+90^\\circ$.', en: '$I = C\\,dV/dt$ shifts phase forward by $+90^\\circ$.' },
        ],
        [
          {
            es: 'La frecuencia de resonancia de un circuito RLC serie es:',
            en: 'The resonant frequency of a series RLC circuit is:',
          },
          [
            { es: '$\\omega_0 = 1/\\sqrt{LC}$', en: '$\\omega_0 = 1/\\sqrt{LC}$' },
            { es: '$\\omega_0 = RC$', en: '$\\omega_0 = RC$' },
            { es: '$\\omega_0 = L/R$', en: '$\\omega_0 = L/R$' },
          ],
          0,
          { es: 'Cuando $\\omega L = 1/(\\omega C)$ las reactancias se anulan y $Z = R$.', en: 'When $\\omega L = 1/(\\omega C)$, reactances cancel and $Z = R$.' },
        ],
      ],
      [
        'uni-e-03-2',
        { es: 'Potencia Activa, Reactiva y Factor de Potencia', en: 'Active, Reactive & Complex Power' },
        {
          es: 'Triángulo de potencias $S = P + jQ$ y corrección del factor de potencia.',
          en: 'Power triangle $S = P + jQ$ and industrial power-factor correction.',
        },
        [
          {
            es: '$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\varphi\\;(\\text{W})$, $Q = V_{\\text{rms}} I_{\\text{rms}} \\sin\\varphi\\;(\\text{var})$, $S = V_{\\text{rms}} I_{\\text{rms}}\\;(\\text{VA})$.',
            en: '$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\varphi\\;(\\text{W})$, $Q = V_{\\text{rms}} I_{\\text{rms}} \\sin\\varphi\\;(\\text{var})$, $S = V_{\\text{rms}} I_{\\text{rms}}\\;(\\text{VA})$.',
          },
          {
            es: 'Factor de potencia: $\\text{fp} = \\cos\\varphi = P / S$.',
            en: 'Power factor: $\\text{PF} = \\cos\\varphi = P / S$.',
          },
          {
            es: 'Añadir condensadores en paralelo compensa la $Q$ inductiva de motores y reduce pérdidas en línea.',
            en: 'Parallel capacitors cancel inductive $Q$ from motors and cut transmission losses.',
          },
        ],
        [
          {
            es: 'Un motor consume $P = 8\\text{ kW}$ con $\\text{fp} = 0.8$ inductivo. Halla $S$ y $Q$.',
            en: 'A motor draws $P = 8\\text{ kW}$ at $\\text{PF} = 0.8$ lagging. Find $S$ and $Q$.',
          },
          [
            {
              es: '$S = P / 0.8 = 10\\text{ kVA}$.',
              en: '$S = P / 0.8 = 10\\text{ kVA}$.',
            },
            {
              es: '$Q = \\sqrt{S^2 - P^2} = \\sqrt{100 - 64} = 6\\text{ kvar}$.',
              en: '$Q = \\sqrt{S^2 - P^2} = \\sqrt{100 - 64} = 6\\text{ kvar}$.',
            },
          ],
          { es: '$S = 10\\text{ kVA},\\; Q = 6\\text{ kvar}$', en: '$S = 10\\text{ kVA},\\; Q = 6\\text{ kvar}$' },
        ],
        {
          es: 'S = P + jQ \\quad;\\quad \\cos\\varphi = \\frac{P}{S}',
          en: 'S = P + jQ \\quad;\\quad \\cos\\varphi = \\frac{P}{S}',
        },
        'ohm_slider',
        [
          {
            es: 'Para corregir el factor de potencia de una fábrica con muchos motores inductivos se instalan:',
            en: 'To correct the power factor of a plant full of inductive motors, engineers install:',
          },
          [
            { es: 'Baterías de condensadores', en: 'Capacitor banks' },
            { es: 'Más bobinas', en: 'Extra inductors' },
            { es: 'Resistencias en serie', en: 'Series resistors' },
          ],
          0,
          { es: 'La $Q$ capacitiva negativa cancela la $Q$ inductiva positiva.', en: 'Negative capacitive $Q$ cancels positive inductive $Q$.' },
        ],
        [
          {
            es: 'La potencia que realiza trabajo útil o calor es:',
            en: 'The power component that performs useful work or heat dissipation is:',
          },
          [
            { es: 'Potencia reactiva $Q$', en: 'Reactive power $Q$' },
            { es: 'Potencia activa $P$ (W)', en: 'Active (real) power $P$ (W)' },
            { es: 'Impedancia', en: 'Impedance' },
          ],
          1,
          { es: '$Q$ oscila entre fuente y carga sin convertirse en trabajo neto.', en: '$Q$ shuttles back and forth between source and load with zero net work.' },
        ],
      ],
      [
        'uni-e-03-3',
        { es: 'Sistemas Trifásicos Equilibrados', en: 'Balanced Three-Phase Systems' },
        {
          es: 'Conexiones estrella (Y) y triángulo ($\\Delta$), tensiones de línea y potencia trifásica.',
          en: 'Wye (Y) and delta ($\\Delta$) connections, line-to-line voltages, and three-phase power.',
        },
        [
          {
            es: 'Tres fases desfasadas $120^\\circ$ entre sí generan una potencia instantánea constante.',
            en: 'Three phases separated by $120^\\circ$ deliver constant instantaneous power.',
          },
          {
            es: 'En estrella (Y): $V_L = \\sqrt{3}\\,V_F$ e $I_L = I_F$.',
            en: 'In wye (Y): $V_L = \\sqrt{3}\\,V_{\\phi}$ and $I_L = I_{\\phi}$.',
          },
          {
            es: 'Potencia activa trifásica: $P_{3\\varphi} = \\sqrt{3}\\,V_L\\,I_L\\cos\\varphi$.',
            en: 'Three-phase active power: $P_{3\\phi} = \\sqrt{3}\\,V_L\\,I_L\\cos\\varphi$.',
          },
        ],
        [
          {
            es: 'En Europa la tensión fase-neutro es $230\\text{ V}$. Calcula la tensión de línea $V_L$.',
            en: 'In Europe, phase-to-neutral voltage is $230\\text{ V}$. Find line-to-line voltage $V_L$.',
          },
          [
            {
              es: '$V_L = \\sqrt{3} \\cdot 230 \\approx 398.4\\text{ V} \\approx 400\\text{ V}$.',
              en: '$V_L = \\sqrt{3} \\cdot 230 \\approx 398.4\\text{ V} \\approx 400\\text{ V}$.',
            },
          ],
          { es: '$V_L \\approx 400\\text{ V}$', en: '$V_L \\approx 400\\text{ V}$' },
        ],
        {
          es: 'P_{3\\varphi} = \\sqrt{3}\\,V_L\\,I_L\\cos\\varphi',
          en: 'P_{3\\phi} = \\sqrt{3}\\,V_L\\,I_L\\cos\\varphi',
        },
        'ohm_slider',
        [
          {
            es: 'En un sistema trifásico equilibrado conectado en estrella, la corriente por el neutro es:',
            en: 'In a balanced wye-connected three-phase system, the neutral current equals:',
          },
          [
            { es: '$3\\,I_L$', en: '$3\\,I_L$' },
            { es: '$0\\text{ A}$', en: '$0\\text{ A}$' },
            { es: '$I_L / \\sqrt{3}$', en: '$I_L / \\sqrt{3}$' },
          ],
          1,
          { es: 'La suma fasorial de tres corrientes iguales desfasadas $120^\\circ$ es cero.', en: 'Three equal phasors separated by $120^\\circ$ sum to zero.' },
        ],
        [
          {
            es: 'La relación entre tensión de línea y de fase en conexión estrella (Y) es:',
            en: 'The ratio of line voltage to phase voltage in a wye (Y) connection is:',
          },
          [
            { es: '$V_L = V_F$', en: '$V_L = V_{\\phi}$' },
            { es: '$V_L = \\sqrt{3}\\,V_F$', en: '$V_L = \\sqrt{3}\\,V_{\\phi}$' },
            { es: '$V_L = 3\\,V_F$', en: '$V_L = 3\\,V_{\\phi}$' },
          ],
          1,
          { es: 'Factor $\\sqrt{3}$ derivado de la geometría de fasores a $120^\\circ$.', en: 'Factor $\\sqrt{3}$ comes from the $120^\\circ$ phasor geometry.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-04',
    { es: 'Electrónica', en: 'Analog Electronics' },
    {
      es: 'Tema 4: Electrónica Analógica (Diodos, Transistores y Op-Amp)',
      en: 'Topic 4: Analog Electronics (Diodes, Transistors & Op-Amps)',
    },
    {
      es: 'Unión PN, rectificadores, amplificadores con BJT/MOSFET y circuitos con amplificadores operacionales.',
      en: 'PN junctions, rectifiers, BJT/MOSFET amplifiers, and operational-amplifier circuits.',
    },
    'circuits',
    [
      [
        'uni-e-04-1',
        { es: 'Diodos Semiconductores y Rectificación', en: 'Semiconductor Diodes & Rectification' },
        {
          es: 'Curva $I$-$V$ de Shockley, diodo Zener y puentes rectificadores con filtro capacitivo.',
          en: 'Shockley $I$-$V$ curve, Zener voltage regulation, and capacitor-filtered bridge rectifiers.',
        },
        [
          {
            es: 'En silicio, un diodo en directa conduce a partir de $V_\\gamma \\approx 0.7\\text{ V}$.',
            en: 'In silicon, a forward-biased diode conducts above $V_\\gamma \\approx 0.7\\text{ V}$.',
          },
          {
            es: 'Un puente de Graetz (4 diodos) realiza rectificación de onda completa.',
            en: 'A 4-diode Graetz bridge performs full-wave rectification.',
          },
          {
            es: 'El diodo Zener en inversa estabiliza la tensión de salida en $V_Z$.',
            en: 'A reverse-biased Zener diode regulates output voltage at $V_Z$.',
          },
        ],
        [
          {
            es: 'Una fuente de $5\\text{ V}$ alimenta un LED ($V_{\\text{LED}} = 2\\text{ V}$, $I = 15\\text{ mA}$) en serie con $R$. Halla $R$.',
            en: 'A $5\\text{ V}$ supply drives an LED ($V_{\\text{LED}} = 2\\text{ V}$, $I = 15\\text{ mA}$) in series with $R$. Find $R$.',
          },
          [
            {
              es: '$R = (5 - 2) / 0.015 = 200\\,\\Omega$.',
              en: '$R = (5 - 2) / 0.015 = 200\\,\\Omega$.',
            },
          ],
          { es: '$R = 200\\,\\Omega$', en: '$R = 200\\,\\Omega$' },
        ],
        {
          es: 'I = I_s\\left(e^{V/(n V_T)} - 1\\right)',
          en: 'I = I_s\\left(e^{V/(n V_T)} - 1\\right)',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué componente suaviza el rizado de la tensión tras un puente rectificador?',
            en: 'Which component smooths output voltage ripple after a bridge rectifier?',
          },
          [
            { es: 'Un condensador de filtro en paralelo', en: 'A parallel filter capacitor' },
            { es: 'Un fusible', en: 'A fuse' },
            { es: 'Un potenciómetro', en: 'A potentiometer' },
          ],
          0,
          { es: 'El condensador almacena carga en los picos y la entrega en los valles.', en: 'It stores charge at voltage peaks and supplies load current between peaks.' },
        ],
        [
          {
            es: 'Un diodo Zener regulador se polariza normalmente en:',
            en: 'A voltage-regulating Zener diode is normally biased in:',
          },
          [
            { es: 'Directa', en: 'Forward bias' },
            { es: 'Inversa (zona de ruptura controlada)', en: 'Reverse bias (controlled breakdown region)' },
            { es: 'Circuito abierto', en: 'Open circuit' },
          ],
          1,
          { es: 'En ruptura Zener mantiene $V \\approx V_Z$ casi constante ante cambios de corriente.', en: 'In Zener breakdown, voltage remains nearly constant at $V_Z$ across wide currents.' },
        ],
      ],
      [
        'uni-e-04-2',
        { es: 'Transistores BJT y MOSFET', en: 'BJT & MOSFET Transistors' },
        {
          es: 'Zonas de corte, activa/saturación, conmutación digital y amplificación de pequeña señal.',
          en: 'Cutoff, active/saturation modes, digital switching, and small-signal amplification.',
        },
        [
          {
            es: 'BJT en zona activa: $I_C = \\beta \\cdot I_B$; en saturación actúa como interruptor cerrado.',
            en: 'BJT in active mode: $I_C = \\beta \\cdot I_B$; in saturation it behaves as a closed switch.',
          },
          {
            es: 'MOSFET: controlado por tensión $V_{GS}$ (impedancia de puerta casi infinita).',
            en: 'MOSFET: voltage-controlled via $V_{GS}$ with nearly infinite gate impedance.',
          },
          {
            es: 'En saturación (canal abierto): $I_D = \\frac{1}{2} k_n (V_{GS} - V_{\\text{th}})^2$.',
            en: 'In saturation: $I_D = \\frac{1}{2} k_n (V_{GS} - V_{\\text{th}})^2$.',
          },
        ],
        [
          {
            es: 'Un BJT con $\\beta = 100$ recibe $I_B = 50\\,\\mu\\text{A}$ en zona activa. Calcula $I_C$.',
            en: 'A BJT with $\\beta = 100$ receives $I_B = 50\\,\\mu\\text{A}$ in active mode. Find $I_C$.',
          },
          [
            {
              es: '$I_C = \\beta \\cdot I_B = 100 \\cdot 50\\,\\mu\\text{A} = 5\\text{ mA}$.',
              en: '$I_C = \\beta \\cdot I_B = 100 \\cdot 50\\,\\mu\\text{A} = 5\\text{ mA}$.',
            },
          ],
          { es: '$I_C = 5\\text{ mA}$', en: '$I_C = 5\\text{ mA}$' },
        ],
        {
          es: 'I_C = \\beta I_B\\;(\\text{BJT}) \\quad;\\quad I_D = \\tfrac{1}{2}k(V_{GS} - V_{\\text{th}})^2\\;(\\text{MOS})',
          en: 'I_C = \\beta I_B\\;(\\text{BJT}) \\quad;\\quad I_D = \\tfrac{1}{2}k(V_{GS} - V_{\\text{th}})^2\\;(\\text{MOS})',
        },
        'ohm_slider',
        [
          {
            es: 'La principal ventaja de los MOSFET en procesadores CMOS es:',
            en: 'The key advantage of MOSFETs in CMOS processors is:',
          },
          [
            {
              es: 'Consumo estático casi nulo al controlarse por tensión',
              en: 'Near-zero static power because they are voltage-controlled',
            },
            { es: 'Mayor caída de $5\\text{ V}$', en: 'A larger $5\\text{ V}$ drop' },
            { es: 'No necesitan silicio', en: 'They require no silicon' },
          ],
          0,
          { es: 'La puerta aislada por óxido no drena corriente continua.', en: 'The oxide-insulated gate draws essentially zero DC current.' },
        ],
        [
          {
            es: 'Para usar un transistor como interruptor digital se conmuta entre:',
            en: 'To use a transistor as a digital switch, it is driven between:',
          },
          [
            { es: 'Corte y saturación', en: 'Cutoff and saturation' },
            { es: 'Solo zona activa', en: 'Active region only' },
            { es: 'Ruptura', en: 'Breakdown' },
          ],
          0,
          { es: 'En corte $I \\approx 0$ (abierto) y en saturación $V_{CE} \\approx 0$ (cerrado).', en: 'Cutoff gives $I \\approx 0$ (off) and saturation gives minimal drop (on).' },
        ],
      ],
      [
        'uni-e-04-3',
        { es: 'Amplificador Operacional (Op-Amp)', en: 'Operational Amplifier (Op-Amp)' },
        {
          es: 'Cortocircuito virtual, configuraciones inversora, no inversora, sumador e integrador.',
          en: 'Virtual short, inverting, non-inverting, summing, and integrator configurations.',
        },
        [
          {
            es: 'Con realimentación negativa ideal: $v_+ = v_-$ e $i_+ = i_- = 0$.',
            en: 'With ideal negative feedback: $v_+ = v_-$ and $i_+ = i_- = 0$.',
          },
          {
            es: 'Amplificador inversor: $A_v = -R_f / R_1$.',
            en: 'Inverting amplifier: $A_v = -R_f / R_1$.',
          },
          {
            es: 'Amplificador no inversor: $A_v = 1 + R_f / R_1$.',
            en: 'Non-inverting amplifier: $A_v = 1 + R_f / R_1$.',
          },
        ],
        [
          {
            es: 'Diseña un amplificador inversor con ganancia $-10$ usando $R_1 = 1\\text{ k}\\Omega$.',
            en: 'Design an inverting amplifier with gain $-10$ using $R_1 = 1\\text{ k}\\Omega$.',
          },
          [
            {
              es: '$A_v = -R_f / R_1 = -10 \\Rightarrow R_f = 10 \\cdot 1\\text{ k}\\Omega = 10\\text{ k}\\Omega$.',
              en: '$A_v = -R_f / R_1 = -10 \\Rightarrow R_f = 10 \\cdot 1\\text{ k}\\Omega = 10\\text{ k}\\Omega$.',
            },
          ],
          { es: '$R_f = 10\\text{ k}\\Omega$', en: '$R_f = 10\\text{ k}\\Omega$' },
        ],
        {
          es: 'A_v(\\text{inv}) = -\\frac{R_f}{R_1} \\quad;\\quad A_v(\\text{no inv}) = 1 + \\frac{R_f}{R_1}',
          en: 'A_v(\\text{inv}) = -\\frac{R_f}{R_1} \\quad;\\quad A_v(\\text{non-inv}) = 1 + \\frac{R_f}{R_1}',
        },
        'ohm_slider',
        [
          {
            es: 'Un seguidor de tensión (buffer) con Op-Amp tiene ganancia:',
            en: 'An op-amp voltage follower (buffer) has voltage gain:',
          },
          [
            { es: '$0$', en: '$0$' },
            {
              es: '$+1$ (alta impedancia de entrada y baja de salida)',
              en: '$+1$ (high input impedance and low output impedance)',
            },
            { es: '$-1$', en: '$-1$' },
          ],
          1,
          { es: 'Aísla etapas sin cargar la fuente de señal.', en: 'Isolates circuit stages without loading the signal source.' },
        ],
        [
          {
            es: 'El principio de «cortocircuito virtual» ($v_+ = v_-$) solo es válido cuando existe:',
            en: 'The virtual-short rule ($v_+ = v_-$) holds only when the op-amp has:',
          },
          [
            { es: 'Realimentación negativa', en: 'Negative feedback' },
            { es: 'Realimentación positiva', en: 'Positive feedback' },
            { es: 'Sin realimentación', en: 'No feedback' },
          ],
          0,
          { es: 'Sin realimentación negativa el Op-Amp satura hacia $\\pm V_{CC}$ como comparador.', en: 'Without negative feedback it saturates to the supply rails as a comparator.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-05',
    { es: 'Electrónica Digital', en: 'Digital Logic & Architecture' },
    {
      es: 'Tema 5: Electrónica Digital y Arquitectura de Sistemas',
      en: 'Topic 5: Digital Systems, Combinational & Sequential Logic',
    },
    {
      es: 'Álgebra de Boole, mapas de Karnaugh, circuitos combinacionales, biestables y máquinas de estados.',
      en: 'Boolean algebra, Karnaugh maps, combinational blocks, flip-flops, and finite state machines.',
    },
    'circuits',
    [
      [
        'uni-e-05-1',
        { es: 'Álgebra de Boole y Mapas de Karnaugh', en: 'Boolean Algebra & Karnaugh Maps' },
        {
          es: 'Leyes de De Morgan, puertas universales NAND/NOR y minimización lógica.',
          en: 'De Morgan’s theorems, universal NAND/NOR gates, and logic minimization.',
        },
        [
          {
            es: 'De Morgan: $(A \\cdot B)\' = A\' + B\'$ y $(A + B)\' = A\' \\cdot B\'$.',
            en: 'De Morgan: $(A \\cdot B)\' = A\' + B\'$ and $(A + B)\' = A\' \\cdot B\'$.',
          },
          {
            es: 'NAND y NOR son puertas funcionalmente completas (construyen cualquier función lógica).',
            en: 'NAND and NOR are functionally complete (can build any Boolean function).',
          },
          {
            es: 'Los mapas de Karnaugh agrupan unos en potencias de 2 ($1, 2, 4, 8$) para minimizar puertas.',
            en: 'Karnaugh maps group 1s in powers of 2 ($1, 2, 4, 8$) to minimize gate count.',
          },
        ],
        [
          {
            es: 'Simplifica $F = A \\cdot B + A \\cdot B\'$ usando álgebra booleana.',
            en: 'Simplify $F = A \\cdot B + A \\cdot B\'$ using Boolean algebra.',
          },
          [
            {
              es: 'Factor común: $F = A \\cdot (B + B\') = A \\cdot 1 = A$.',
              en: 'Factor out $A$: $F = A \\cdot (B + B\') = A \\cdot 1 = A$.',
            },
          ],
          { es: '$F = A$', en: '$F = A$' },
        ],
        {
          es: '(A\\cdot B)\' = A\' + B\' \\quad;\\quad (A + B)\' = A\'\\cdot B\'',
          en: '(A\\cdot B)\' = A\' + B\' \\quad;\\quad (A + B)\' = A\'\\cdot B\'',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué puerta lógica entrega $1$ únicamente cuando sus dos entradas son distintas?',
            en: 'Which logic gate outputs $1$ solely when its two inputs differ?',
          },
          [
            { es: 'AND', en: 'AND' },
            { es: 'XOR', en: 'XOR' },
            { es: 'NOR', en: 'NOR' },
          ],
          1,
          { es: 'XOR (OR exclusiva) es clave en sumadores binarios y paridad.', en: 'XOR (exclusive-OR) is fundamental in binary adders and parity checks.' },
        ],
        [
          {
            es: 'En un mapa de Karnaugh, agrupar 4 celdas adyacentes con 1 elimina:',
            en: 'In a Karnaugh map, grouping 4 adjacent 1-cells eliminates:',
          },
          [
            { es: '1 variable', en: '1 variable' },
            { es: '2 variables', en: '2 variables' },
            { es: '4 variables', en: '4 variables' },
          ],
          1,
          { es: 'Un grupo de $2^k$ celdas elimina $k$ variables.', en: 'A group of $2^k$ cells eliminates $k$ variables.' },
        ],
      ],
      [
        'uni-e-05-2',
        { es: 'Circuitos Combinacionales: MUX y Sumadores', en: 'Combinational Circuits: MUX & Adders' },
        {
          es: 'Semisumador, sumador completo, multiplexores y decodificadores.',
          en: 'Half adder, full adder, multiplexers, and decoders.',
        },
        [
          {
            es: 'Semisumador: Suma $S = A \\oplus B$, Acarreo $C = A \\cdot B$.',
            en: 'Half adder: Sum $S = A \\oplus B$, Carry $C = A \\cdot B$.',
          },
          {
            es: 'Un multiplexor $2^n:1$ selecciona 1 de $2^n$ entradas mediante $n$ líneas de selección.',
            en: 'A $2^n:1$ multiplexer selects 1 of $2^n$ inputs using $n$ select lines.',
          },
          {
            es: 'La ALU (Unidad Aritmético-Lógica) encadena sumadores y puertas lógicas.',
            en: 'An Arithmetic Logic Unit (ALU) combines adders and logic gates.',
          },
        ],
        [
          {
            es: '¿Cuántas líneas de selección necesita un multiplexor de 16 entradas?',
            en: 'How many select lines does a 16-input multiplexer need?',
          },
          [
            {
              es: '$2^n = 16 \\Rightarrow n = 4$ bits de selección.',
              en: '$2^n = 16 \\Rightarrow n = 4$ select bits.',
            },
          ],
          { es: '4 líneas de selección', en: '4 select lines' },
        ],
        {
          es: 'S = A \\oplus B \\quad;\\quad C_{\\text{out}} = A\\cdot B',
          en: 'S = A \\oplus B \\quad;\\quad C_{\\text{out}} = A\\cdot B',
        },
        'ohm_slider',
        [
          {
            es: 'La salida Suma de un semisumador binario ($A + B$) se implementa con una puerta:',
            en: 'The Sum output of a binary half adder ($A + B$) is implemented with a:',
          },
          [
            { es: 'XOR', en: 'XOR' },
            { es: 'OR', en: 'OR' },
            { es: 'NAND', en: 'NAND' },
          ],
          0,
          { es: '$0+0=0$, $0+1=1$, $1+0=1$, $1+1=0$ (con acarreo 1).', en: '$0+0=0$, $0+1=1$, $1+0=1$, $1+1=0$ (carry 1).' },
        ],
        [
          {
            es: 'Un sistema combinacional tiene salidas que dependen:',
            en: 'A combinational logic circuit has outputs that depend:',
          },
          [
            { es: 'Solo de las entradas actuales', en: 'Solely on the current inputs' },
            { es: 'De un reloj y memoria previa', en: 'On a clock and stored history' },
            { es: 'De la temperatura', en: 'On temperature' },
          ],
          0,
          { es: 'A diferencia de los secuenciales, no posee memoria de estado.', en: 'Unlike sequential logic, it has no internal state memory.' },
        ],
      ],
      [
        'uni-e-05-3',
        { es: 'Sistemas Secuenciales: Flip-Flops y FSM', en: 'Sequential Systems: Flip-Flops & FSMs' },
        {
          es: 'Biestable D síncrono, registros, contadores y máquinas de estados finitos (Moore/Mealy).',
          en: 'Synchronous D flip-flop, registers, counters, and Moore/Mealy finite state machines.',
        },
        [
          {
            es: 'Un Flip-Flop D captura la entrada $D$ en el flanco activo de reloj y almacena 1 bit.',
            en: 'A D flip-flop samples $D$ on the active clock edge and stores 1 bit.',
          },
          {
            es: '$N$ biestables en cascada forman un contador módulo $2^N$ (o registro de $N$ bits).',
            en: '$N$ flip-flops form a mod-$2^N$ counter or $N$-bit register.',
          },
          {
            es: 'En una FSM de Moore la salida solo depende del estado; en Mealy de estado y entrada.',
            en: 'In a Moore FSM outputs depend only on state; in Mealy they depend on state and input.',
          },
        ],
        [
          {
            es: '¿Cuántos Flip-Flops D mínimos se requieren para construir un contador de 0 a 9 (década)?',
            en: 'What is the minimum number of D flip-flops needed to count from 0 to 9 (decade counter)?',
          },
          [
            {
              es: '$2^3 = 8 < 10 \\le 16 = 2^4 \\Rightarrow$ se necesitan 4 Flip-Flops.',
              en: '$2^3 = 8 < 10 \\le 16 = 2^4 \\Rightarrow$ 4 flip-flops are required.',
            },
          ],
          { es: '4 Flip-Flops', en: '4 Flip-Flops' },
        ],
        {
          es: 'Q(t+1) = D \\;(\\text{flanco de CLK})',
          en: 'Q(t+1) = D \\;(\\text{CLK edge})',
        },
        'wave_phasor',
        [
          {
            es: '¿Qué elemento sincroniza la actualización de estado en un circuito secuencial síncrono?',
            en: 'What signal synchronizes state transitions in a synchronous sequential circuit?',
          },
          [
            { es: 'La señal de reloj (CLK)', en: 'The clock signal (CLK)' },
            { es: 'Una resistencia', en: 'A resistor' },
            { es: 'Un diodo', en: 'A diode' },
          ],
          0,
          { es: 'Todos los biestables muestrean al unísono en el flanco de reloj.', en: 'All flip-flops update simultaneously on the active clock edge.' },
        ],
        [
          {
            es: 'En una máquina de estados de Moore, las salidas dependen de:',
            en: 'In a Moore finite state machine, outputs depend on:',
          },
          [
            { es: 'Solo el estado actual', en: 'The current state only' },
            { es: 'Solo la entrada actual', en: 'The current input only' },
            { es: 'Ninguno', en: 'Neither' },
          ],
          0,
          { es: 'Esto hace a Moore más inmune a glitches en las entradas.', en: 'This makes Moore machines inherently resistant to input glitches.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-06',
    { es: 'Señales y Sistemas', en: 'Signals & Systems' },
    {
      es: 'Tema 6: Señales y Sistemas LTI',
      en: 'Topic 6: LTI Signals & Systems',
    },
    {
      es: 'Linealidad e invariancia temporal, convolución, respuesta en frecuencia y diagramas de Bode.',
      en: 'Linearity and time-invariance, convolution, frequency response, and discrete Z-transform filters.',
    },
    'waves',
    [
      [
        'uni-e-06-1',
        { es: 'Sistemas LTI y Convolución', en: 'LTI Systems & Convolution' },
        {
          es: 'Respuesta al impulso $h(t)$ como caracterización total de un sistema lineal e invariante.',
          en: 'Impulse response $h(t)$ as the complete characterization of a linear time-invariant system.',
        },
        [
          {
            es: 'Un sistema LTI queda completamente definido por su respuesta al impulso $h(t)$.',
            en: 'An LTI system is completely specified by its impulse response $h(t)$.',
          },
          {
            es: 'Salida para cualquier entrada: $y(t) = (x * h)(t) = \\int x(\\tau) h(t - \\tau)\\,d\\tau$.',
            en: 'Output for any input: $y(t) = (x * h)(t) = \\int x(\\tau) h(t - \\tau)\\,d\\tau$.',
          },
          {
            es: 'Causalidad: $h(t) = 0$ para $t < 0$; estabilidad BIBO: $\\int |h(t)|\\,dt < \\infty$.',
            en: 'Causality: $h(t) = 0$ for $t < 0$; BIBO stability: $\\int |h(t)|\\,dt < \\infty$.',
          },
        ],
        [
          {
            es: '¿Es causal un sistema con $h(t) = e^{-2t}\\,u(t)$?',
            en: 'Is a system with $h(t) = e^{-2t}\\,u(t)$ causal?',
          },
          [
            {
              es: '$u(t) = 0$ para $t < 0 \\Rightarrow h(t) = 0$ para $t < 0$.',
              en: '$u(t) = 0$ for $t < 0 \\Rightarrow h(t) = 0$ for $t < 0$.',
            },
            {
              es: 'Además $\\int_0^\\infty e^{-2t}\\,dt = 1/2 < \\infty \\Rightarrow$ también BIBO-estable.',
              en: 'Moreover $\\int_0^\\infty e^{-2t}\\,dt = 1/2 < \\infty \\Rightarrow$ also BIBO-stable.',
            },
          ],
          { es: 'Sí, causal y BIBO-estable', en: 'Yes, causal and BIBO-stable' },
        ],
        {
          es: 'y(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,h(t-\\tau)\\,d\\tau',
          en: 'y(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,h(t-\\tau)\\,d\\tau',
        },
        'interference_demo',
        [
          {
            es: 'Si la entrada a un sistema LTI es $\\delta(t)$, la salida es:',
            en: 'If the input to an LTI system is the unit impulse $\\delta(t)$, the output is:',
          },
          [
            { es: '$0$', en: '$0$' },
            { es: '$h(t)$', en: '$h(t)$' },
            { es: '$1$', en: '$1$' },
          ],
          1,
          { es: 'Por definición, $h(t)$ es la respuesta al impulso unitario.', en: 'By definition, $h(t)$ is the unit-impulse response.' },
        ],
        [
          {
            es: 'Un sistema es causal si su salida en $t_0$ depende:',
            en: 'A system is causal if its output at time $t_0$ depends:',
          },
          [
            {
              es: 'Solo de entradas pasadas y presentes ($t \\le t_0$)',
              en: 'Only on past and present inputs ($t \\le t_0$)',
            },
            { es: 'De entradas futuras', en: 'On future inputs' },
            { es: 'Solo de la frecuencia', en: 'Only on frequency' },
          ],
          0,
          { es: 'Todo sistema físico en tiempo real debe ser causal.', en: 'Any physical real-time system must be causal.' },
        ],
      ],
      [
        'uni-e-06-2',
        { es: 'Respuesta en Frecuencia y Filtros', en: 'Frequency Response & Analog Filters' },
        {
          es: '$H(j\\omega)$, filtros paso bajo, paso alto, paso banda y frecuencia de corte a $-3\\text{ dB}$.',
          en: '$H(j\\omega)$, low-pass/high-pass/band-pass filters, and $-3\\text{ dB}$ cutoff frequency.',
        },
        [
          {
            es: 'Para entrada $e^{j\\omega t}$, la salida de un LTI es $H(j\\omega)e^{j\\omega t}$ (autofunción).',
            en: 'For input $e^{j\\omega t}$, the LTI output is $H(j\\omega)e^{j\\omega t}$ (eigenfunction).',
          },
          {
            es: 'En decibelios: $|H|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$.',
            en: 'In decibels: $|H|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$.',
          },
          {
            es: 'La frecuencia de corte $\\omega_c$ es donde $|H|$ cae a $1/\\sqrt{2}$ ($-3\\text{ dB}$, mitad de potencia).',
            en: 'Cutoff $\\omega_c$ occurs where $|H|$ drops to $1/\\sqrt{2}$ ($-3\\text{ dB}$, half power).',
          },
        ],
        [
          {
            es: 'Calcula la frecuencia de corte $f_c$ de un filtro RC paso bajo con $R = 1\\text{ k}\\Omega$, $C = 159\\text{ nF}$.',
            en: 'Find the cutoff frequency $f_c$ of a low-pass RC filter with $R = 1\\text{ k}\\Omega$, $C = 159\\text{ nF}$.',
          },
          [
            {
              es: '$f_c = \\frac{1}{2\\pi RC} = \\frac{1}{2\\pi \\cdot 1000 \\cdot 159\\times 10^{-9}} \\approx 1000\\text{ Hz} = 1\\text{ kHz}$.',
              en: '$f_c = \\frac{1}{2\\pi RC} = \\frac{1}{2\\pi \\cdot 1000 \\cdot 159\\times 10^{-9}} \\approx 1000\\text{ Hz} = 1\\text{ kHz}$.',
            },
          ],
          { es: '$f_c \\approx 1\\text{ kHz}$', en: '$f_c \\approx 1\\text{ kHz}$' },
        ],
        {
          es: 'f_c = \\frac{1}{2\\pi RC} \\quad;\\quad G_{\\text{dB}} = 20\\log_{10}|H|',
          en: 'f_c = \\frac{1}{2\\pi RC} \\quad;\\quad G_{\\text{dB}} = 20\\log_{10}|H|',
        },
        'wave_phasor',
        [
          {
            es: 'Una caída de $-3\\text{ dB}$ en ganancia de tensión corresponde a una reducción de potencia del:',
            en: 'A $-3\\text{ dB}$ drop in voltage gain corresponds to a power reduction of:',
          },
          [
            { es: '$50\\%$ (mitad)', en: '$50\\%$ (half power)' },
            { es: '$10\\%$', en: '$10\\%$' },
            { es: '$99\\%$', en: '$99\\%$' },
          ],
          0,
          { es: '$10^{-3/10} \\approx 0.50$.', en: '$10^{-3/10} \\approx 0.50$.' },
        ],
        [
          {
            es: 'La pendiente asintótica de un filtro paso bajo de 1º orden por encima de $\\omega_c$ es:',
            en: 'The high-frequency roll-off slope of a 1st-order low-pass filter above $\\omega_c$ is:',
          },
          [
            { es: '$-20\\text{ dB/década}$', en: '$-20\\text{ dB/decade}$' },
            { es: '$-60\\text{ dB/década}$', en: '$-60\\text{ dB/decade}$' },
            { es: '$0\\text{ dB/década}$', en: '$0\\text{ dB/decade}$' },
          ],
          0,
          { es: 'Cada polo simple aporta $-20\\text{ dB/década}$ ($-6\\text{ dB/octava}$).', en: 'Each simple pole contributes $-20\\text{ dB/decade}$ ($-6\\text{ dB/octave}$).' },
        ],
      ],
      [
        'uni-e-06-3',
        { es: 'Transformada Z y Sistemas Discretos', en: 'Z-Transform & Discrete-Time Filters' },
        {
          es: 'Análisis de filtros digitales FIR e IIR en el plano complejo $z$.',
          en: 'Stability and pole-zero analysis of digital FIR and IIR filters in the $z$-plane.',
        },
        [
          {
            es: '$X(z) = \\sum x[n]\\,z^{-n}$; un retardo de 1 muestra equivale a multiplicar por $z^{-1}$.',
            en: '$X(z) = \\sum x[n]\\,z^{-n}$; a 1-sample delay corresponds to multiplying by $z^{-1}$.',
          },
          {
            es: 'Un sistema discreto causal es estable si todos sus polos caen dentro del círculo unidad $|z| < 1$.',
            en: 'A causal discrete system is stable iff all poles lie inside the unit circle $|z| < 1$.',
          },
          {
            es: 'Filtros FIR solo tienen polos en $z = 0$ (siempre estables y permiten fase lineal).',
            en: 'FIR filters have poles only at $z = 0$ (always stable and can achieve linear phase).',
          },
        ],
        [
          {
            es: 'Comprueba la estabilidad del filtro IIR $H(z) = \\frac{1}{1 - 0.8 z^{-1}}$.',
            en: 'Check stability of the IIR filter $H(z) = \\frac{1}{1 - 0.8 z^{-1}}$.',
          },
          [
            {
              es: 'Polo en $z = 0.8$.',
              en: 'Pole at $z = 0.8$.',
            },
            {
              es: 'Como $|0.8| < 1$, el polo está dentro del círculo unidad $\\Rightarrow$ estable.',
              en: 'Since $|0.8| < 1$, the pole is inside the unit circle $\\Rightarrow$ stable.',
            },
          ],
          { es: 'Estable ($|p| = 0.8 < 1$)', en: 'Stable ($|p| = 0.8 < 1$)' },
        ],
        {
          es: '\\text{Estabilidad discreta} \\iff |p_i| < 1',
          en: '\\text{Discrete stability} \\iff |p_i| < 1',
        },
        'wave_phasor',
        [
          {
            es: 'La región de estabilidad en el plano Z para un sistema causal es:',
            en: 'The stability region in the Z-plane for a causal system is:',
          },
          [
            { es: 'El semiplano izquierdo', en: 'The left half-plane' },
            { es: 'El interior del círculo unidad $|z| < 1$', en: 'The interior of the unit circle $|z| < 1$' },
            { es: 'El eje real positivo', en: 'The positive real axis' },
          ],
          1,
          { es: 'El mapeo $z = e^{sT}$ lleva $\\operatorname{Re}(s) < 0$ al interior de $|z| < 1$.', en: 'The mapping $z = e^{sT}$ maps $\\operatorname{Re}(s) < 0$ inside $|z| < 1$.' },
        ],
        [
          {
            es: 'Un filtro digital FIR (respuesta impulsional finita) es siempre:',
            en: 'A digital FIR (finite impulse response) filter is always:',
          },
          [
            { es: 'Inestable', en: 'Unstable' },
            { es: 'Estable', en: 'Stable' },
            { es: 'Analógico', en: 'Analog' },
          ],
          1,
          { es: 'No tiene realimentación de salidas pasadas (polos solo en el origen).', en: 'It has no feedback poles outside $z = 0$.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-07',
    { es: 'Automática y Control', en: 'Control Engineering' },
    {
      es: 'Tema 7: Teoría de Control y Controladores PID',
      en: 'Topic 7: Control Theory & PID Controllers',
    },
    {
      es: 'Realimentación en lazo cerrado, criterio de Routh-Hurwitz, error estacionario y sintonía PID.',
      en: 'Closed-loop feedback, Routh–Hurwitz stability, phase margin, and PID tuning.',
    },
    'circuits',
    [
      [
        'uni-e-07-1',
        { es: 'Lazo Abierto vs Lazo Cerrado', en: 'Open-Loop vs Closed-Loop Feedback' },
        {
          es: 'Función de transferencia $T(s) = G(s)/[1 + G(s)H(s)]$ y rechazo de perturbaciones.',
          en: 'Closed-loop transfer function $T(s) = G(s)/[1 + G(s)H(s)]$ and disturbance rejection.',
        },
        [
          {
            es: 'La realimentación negativa compara la salida medida con la referencia para generar el error $e(t)$.',
            en: 'Negative feedback compares measured output against reference to form error $e(t)$.',
          },
          {
            es: 'Reduce la sensibilidad a variaciones de parámetros y rechaza perturbaciones externas.',
            en: 'Reduces sensitivity to parameter drift and rejects external disturbances.',
          },
          {
            es: 'Puede inestabilizar la planta si la ganancia y el retardo de fase son excesivos.',
            en: 'Can destabilize the plant if loop gain and phase lag become excessive.',
          },
        ],
        [
          {
            es: 'Si $G(s) = 10/(s+2)$ con realimentación unitaria $H(s) = 1$, halla $T(s)$.',
            en: 'Given $G(s) = 10/(s+2)$ with unity feedback $H(s) = 1$, find $T(s)$.',
          },
          [
            {
              es: '$T(s) = \\frac{G}{1+G} = \\frac{10/(s+2)}{1 + 10/(s+2)} = \\frac{10}{s+12}$.',
              en: '$T(s) = \\frac{G}{1+G} = \\frac{10/(s+2)}{1 + 10/(s+2)} = \\frac{10}{s+12}$.',
            },
          ],
          { es: '$T(s) = \\frac{10}{s+12}$', en: '$T(s) = \\frac{10}{s+12}$' },
        ],
        {
          es: 'T(s) = \\frac{G(s)}{1 + G(s)H(s)}',
          en: 'T(s) = \\frac{G(s)}{1 + G(s)H(s)}',
        },
        'slope_tangent',
        [
          {
            es: 'En el ejemplo anterior, la realimentación movió el polo de $s = -2$ a $s = -12$, haciendo el sistema:',
            en: 'In that example, feedback moved the pole from $s = -2$ to $s = -12$, making the system:',
          },
          [
            { es: '6 veces más rápido', en: '6 times faster' },
            { es: 'Más lento', en: 'Slower' },
            { es: 'Inestable', en: 'Unstable' },
          ],
          0,
          { es: 'Polos más a la izquierda implican constante de tiempo $\\tau$ menor.', en: 'Poles farther left in the $s$-plane give a smaller time constant $\\tau$.' },
        ],
        [
          {
            es: 'La principal ventaja del control en lazo cerrado sobre el lazo abierto es:',
            en: 'The primary advantage of closed-loop over open-loop control is:',
          },
          [
            { es: 'No usa sensores', en: 'Requires no sensors' },
            {
              es: 'Corrige automáticamente perturbaciones y errores de modelo',
              en: 'Automatically rejects disturbances and plant modeling errors',
            },
            { es: 'Es siempre más barato', en: 'Always costs less' },
          ],
          1,
          { es: 'El sensor cierra el bucle permitiendo corregir desviaciones reales.', en: 'Sensor feedback closes the loop so actual output deviations are corrected.' },
        ],
      ],
      [
        'uni-e-07-2',
        { es: 'Estabilidad y Márgenes de Ganancia y Fase', en: 'Stability, Gain Margin & Phase Margin' },
        {
          es: 'Criterio de Routh-Hurwitz, lugar de las raíces y robustez ante retardos.',
          en: 'Routh–Hurwitz criterion, root locus, and robustness to time delays.',
        },
        [
          {
            es: 'El criterio de Routh determina cuántos polos tienen $\\operatorname{Re}(s) > 0$ sin factorizar el polinomio.',
            en: 'The Routh criterion counts poles with $\\operatorname{Re}(s) > 0$ without factoring the polynomial.',
          },
          {
            es: 'El margen de fase (MF) mide cuánto atraso de fase adicional tolera el sistema antes de oscilar.',
            en: 'Phase margin (PM) measures how much extra phase lag can be tolerated before instability.',
          },
          {
            es: 'Un diseño robusto suele buscar un MF entre $45^\\circ$ y $60^\\circ$.',
            en: 'Robust industrial designs typically target a phase margin between $45^\\circ$ and $60^\\circ$.',
          },
        ],
        [
          {
            es: '¿Es estable el polinomio característico $s^2 + 3s + 2 = 0$?',
            en: 'Is the characteristic equation $s^2 + 3s + 2 = 0$ stable?',
          },
          [
            {
              es: 'Todos los coeficientes son positivos y sus raíces son $s = -1$, $s = -2$ ($\\operatorname{Re} < 0$).',
              en: 'All coefficients are positive and roots are $s = -1$, $s = -2$ ($\\operatorname{Re} < 0$).',
            },
          ],
          { es: 'Sí, asintóticamente estable', en: 'Yes, asymptotically stable' },
        ],
        {
          es: '1 + K\\,G(s)H(s) = 0 \\;(\\text{ecuación característica})',
          en: '1 + K\\,G(s)H(s) = 0 \\;(\\text{characteristic equation})',
        },
        'wave_phasor',
        [
          {
            es: 'Si un polinomio característico de grado 3 tiene un coeficiente negativo o nulo, el sistema es:',
            en: 'If a 3rd-degree characteristic polynomial has a missing or negative coefficient, the system is:',
          },
          [
            { es: 'Estable', en: 'Stable' },
            { es: 'No asintóticamente estable', en: 'Not asymptotically stable' },
            { es: 'De primer orden', en: 'First-order' },
          ],
          1,
          { es: 'Condición necesaria de Hurwitz: todos los coeficientes deben existir y tener el mismo signo.', en: 'Hurwitz necessary condition: all coefficients must be nonzero with matching sign.' },
        ],
        [
          {
            es: 'Aumentar el margen de fase (MF) suele producir una respuesta al escalón con:',
            en: 'Increasing phase margin (PM) typically produces a step response with:',
          },
          [
            { es: 'Menos sobreoscilación', en: 'Less overshoot' },
            { es: 'Más oscilación', en: 'More oscillation' },
            { es: 'Inestabilidad', en: 'Instability' },
          ],
          0,
          { es: 'Mayor MF equivale a mayor factor de amortiguamiento $\\zeta$.', en: 'Higher phase margin corresponds to a higher damping ratio $\\zeta$.' },
        ],
      ],
      [
        'uni-e-07-3',
        { es: 'Controlador PID', en: 'PID Controller' },
        {
          es: 'Acción Proporcional (P), Integral (I) y Derivativa (D) en robótica e industria.',
          en: 'Proportional (P), Integral (I), and Derivative (D) actions in robotics and industry.',
        },
        [
          {
            es: '$u(t) = K_p e(t) + K_i \\int e(t)\\,dt + K_d \\frac{de}{dt}$.',
            en: '$u(t) = K_p e(t) + K_i \\int e(t)\\,dt + K_d \\frac{de}{dt}$.',
          },
          {
            es: 'La acción integral I elimina el error en régimen permanente ante referencia escalón.',
            en: 'Integral action (I) eliminates steady-state error for step setpoints.',
          },
          {
            es: 'La acción derivativa D anticipa tendencias y amortigua la sobreoscilación.',
            en: 'Derivative action (D) anticipates trends and damps overshoot.',
          },
        ],
        [
          {
            es: 'Un brazo robótico con solo control P queda $2^\\circ$ por debajo del objetivo por gravedad. ¿Qué acción lo corrige?',
            en: 'A robot arm under pure P control settles $2^\\circ$ below target due to gravity. Which action fixes this?',
          },
          [
            {
              es: 'Añadir acción Integral (I) acumula el error de $2^\\circ$ hasta generar el par exacto que lo anula.',
              en: 'Adding Integral (I) action accumulates the $2^\\circ$ error until it builds the exact holding torque.',
            },
          ],
          { es: 'Añadir término Integral (PI o PID)', en: 'Add Integral term (PI or PID)' },
        ],
        {
          es: 'C(s) = K_p + \\frac{K_i}{s} + K_d\\,s',
          en: 'C(s) = K_p + \\frac{K_i}{s} + K_d\\,s',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué término del PID elimina el error estacionario ante una entrada escalón?',
            en: 'Which PID term eliminates steady-state error for a step input?',
          },
          [
            { es: 'Proporcional', en: 'Proportional' },
            { es: 'Integral (I)', en: 'Integral (I)' },
            { es: 'Derivativo', en: 'Derivative' },
          ],
          1,
          { es: 'El polo en el origen $1/s$ proporciona ganancia infinita en CC.', en: 'The pole at the origin $1/s$ provides infinite DC gain.' },
        ],
        [
          {
            es: 'El principal inconveniente práctico de una ganancia derivativa $K_d$ excesiva es:',
            en: 'The main practical drawback of an excessively large derivative gain $K_d$ is:',
          },
          [
            {
              es: 'Amplificar el ruido de alta frecuencia del sensor',
              en: 'Amplifying high-frequency sensor noise',
            },
            { es: 'Anular el par', en: 'Zeroing out motor torque' },
            { es: 'Eliminar el error', en: 'Eliminating steady-state error' },
          ],
          0,
          { es: 'Por eso en la práctica el término D lleva un filtro paso bajo.', en: 'That is why practical D terms include a low-pass derivative filter.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-08',
    { es: 'Fluidomecánica', en: 'Fluid Mechanics' },
    {
      es: 'Tema 8: Mecánica de Fluidos',
      en: 'Topic 8: Fluid Mechanics',
    },
    {
      es: 'Hidrostática, continuidad, ecuación de Bernoulli, número de Reynolds y pérdidas en tuberías.',
      en: 'Hydrostatics, continuity, Bernoulli’s equation, Reynolds number, and pipe head loss.',
    },
    'thermo',
    [
      [
        'uni-e-08-1',
        { es: 'Hidrostática y Ecuación de Continuidad', en: 'Hydrostatics & Continuity Equation' },
        {
          es: 'Presión manométrica, principio de Arquímedes y conservación de masa en conductos.',
          en: 'Gauge pressure, Archimedes’ principle, and mass conservation in conduits.',
        },
        [
          {
            es: 'Presión hidrostática: $P = P_0 + \\rho g h$.',
            en: 'Hydrostatic pressure: $P = P_0 + \\rho g h$.',
          },
          {
            es: 'Flujo incompresible estacionario: $Q = A_1 v_1 = A_2 v_2$ (continuidad).',
            en: 'Steady incompressible flow: $Q = A_1 v_1 = A_2 v_2$ (continuity).',
          },
          {
            es: 'Al estrecharse una tubería a la mitad de diámetro ($A/4$), la velocidad se cuadruplica.',
            en: 'Halving a pipe’s diameter ($A/4$) quadruples the flow velocity.',
          },
        ],
        [
          {
            es: 'Agua fluye a $2\\text{ m/s}$ por un tubo de radio $4\\text{ cm}$ y entra en uno de radio $2\\text{ cm}$. Halla $v_2$.',
            en: 'Water flows at $2\\text{ m/s}$ through a $4\\text{ cm}$ radius pipe into a $2\\text{ cm}$ radius pipe. Find $v_2$.',
          },
          [
            {
              es: '$A_1/A_2 = (r_1/r_2)^2 = (4/2)^2 = 4 \\Rightarrow v_2 = 4 \\cdot 2 = 8\\text{ m/s}$.',
              en: '$A_1/A_2 = (r_1/r_2)^2 = (4/2)^2 = 4 \\Rightarrow v_2 = 4 \\cdot 2 = 8\\text{ m/s}$.',
            },
          ],
          { es: '$v_2 = 8\\text{ m/s}$', en: '$v_2 = 8\\text{ m/s}$' },
        ],
        {
          es: 'P = P_0 + \\rho g h \\quad;\\quad A_1 v_1 = A_2 v_2',
          en: 'P = P_0 + \\rho g h \\quad;\\quad A_1 v_1 = A_2 v_2',
        },
        'gas_piston',
        [
          {
            es: 'Un objeto flota en agua si su densidad media es:',
            en: 'An object floats in water if its average density is:',
          },
          [
            { es: 'Mayor que la del agua', en: 'Greater than water’s density' },
            { es: 'Menor o igual que la del agua', en: 'Less than or equal to water’s density' },
            { es: 'Independiente del volumen', en: 'Independent of volume' },
          ],
          1,
          { es: 'El empuje máximo $\\rho_{\\text{agua}} V g$ supera o iguala al peso.', en: 'Maximum buoyancy $\\rho_{\\text{water}} V g$ matches or exceeds weight.' },
        ],
        [
          {
            es: 'La ecuación de continuidad $A_1 v_1 = A_2 v_2$ expresa la conservación de:',
            en: 'The continuity equation $A_1 v_1 = A_2 v_2$ expresses conservation of:',
          },
          [
            { es: 'La masa (para fluido incompresible)', en: 'Mass (for incompressible flow)' },
            { es: 'La temperatura', en: 'Temperature' },
            { es: 'La viscosidad', en: 'Viscosity' },
          ],
          0,
          { es: 'El caudal másico $\\rho A v$ se mantiene constante en régimen estacionario.', en: 'Mass flow rate $\\rho A v$ remains constant in steady flow.' },
        ],
      ],
      [
        'uni-e-08-2',
        { es: 'Ecuación de Bernoulli y Efecto Venturi', en: 'Bernoulli’s Equation & Venturi Effect' },
        {
          es: 'Conservación de energía en flujo ideal, tubo de Pitot y sustentación.',
          en: 'Energy conservation in ideal flow, Pitot tubes, and aerodynamic lift.',
        },
        [
          {
            es: '$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}$ a lo largo de una línea de corriente (flujo ideal, incompresible, estacionario).',
            en: '$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$ along a streamline (ideal, steady, incompressible flow).',
          },
          {
            es: 'Donde aumenta la velocidad $v$, disminuye la presión estática $P$ (Venturi).',
            en: 'Where velocity $v$ increases, static pressure $P$ drops (Venturi effect).',
          },
          {
            es: 'Teorema de Torricelli para desagüe de un depósito: $v = \\sqrt{2 g h}$.',
            en: 'Torricelli’s law for tank efflux: $v = \\sqrt{2 g h}$.',
          },
        ],
        [
          {
            es: 'Un depósito abierto tiene un orificio a $h = 5\\text{ m}$ bajo la superficie del agua. Halla la velocidad de salida.',
            en: 'An open tank has a small orifice $h = 5\\text{ m}$ below the water surface. Find the exit speed.',
          },
          [
            {
              es: 'Por Torricelli: $v = \\sqrt{2 \\cdot 9.8 \\cdot 5} = \\sqrt{98} \\approx 9.9\\text{ m/s}$.',
              en: 'By Torricelli: $v = \\sqrt{2 \\cdot 9.8 \\cdot 5} = \\sqrt{98} \\approx 9.9\\text{ m/s}$.',
            },
          ],
          { es: '$v \\approx 9.9\\text{ m/s}$', en: '$v \\approx 9.9\\text{ m/s}$' },
        ],
        {
          es: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}',
          en: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}',
        },
        'gas_piston',
        [
          {
            es: 'En el estrechamiento de un tubo Venturi horizontal, la presión estática es:',
            en: 'At the throat of a horizontal Venturi tube, static pressure is:',
          },
          [
            { es: 'Mayor que en la zona ancha', en: 'Higher than in the wide section' },
            { es: 'Menor que en la zona ancha', en: 'Lower than in the wide section' },
            { es: 'Igual', en: 'Unchanged' },
          ],
          1,
          { es: 'Al acelerarse el fluido crece $\\frac{1}{2}\\rho v^2$, luego debe caer $P$.', en: 'Faster flow raises dynamic pressure $\\frac{1}{2}\\rho v^2$, lowering static pressure $P$.' },
        ],
        [
          {
            es: 'Un tubo de Pitot mide la velocidad del aire en aviones comparando:',
            en: 'A Pitot tube measures aircraft airspeed by comparing:',
          },
          [
            { es: 'Presión de estancamiento y presión estática', en: 'Stagnation pressure and static pressure' },
            { es: 'Temperatura y humedad', en: 'Temperature and humidity' },
            { es: 'Densidad y masa', en: 'Density and mass' },
          ],
          0,
          { es: '$\\Delta P = \\frac{1}{2}\\rho v^2$ permite despejar la velocidad aerodinámica.', en: '$\\Delta P = \\frac{1}{2}\\rho v^2$ yields the airspeed directly.' },
        ],
      ],
      [
        'uni-e-08-3',
        { es: 'Viscosidad, Número de Reynolds y Pérdidas de Carga', en: 'Viscosity, Reynolds Number & Head Loss' },
        {
          es: 'Régimen laminar vs turbulento y ecuación de Darcy-Weisbach.',
          en: 'Laminar vs turbulent pipe flow and the Darcy–Weisbach friction equation.',
        },
        [
          {
            es: 'Número de Reynolds: $Re = \\rho v D / \\mu$ (fuerzas inerciales frente a fuerzas viscosas).',
            en: 'Reynolds number: $Re = \\rho v D / \\mu$ (ratio of inertial to viscous forces).',
          },
          {
            es: 'En tuberías: $Re < 2300$ laminar; $Re > 4000$ turbulento.',
            en: 'In circular pipes: $Re < 2300$ laminar; $Re > 4000$ turbulent.',
          },
          {
            es: 'Pérdida de carga por fricción: $h_f = f \\cdot \\frac{L}{D} \\cdot \\frac{v^2}{2g}$.',
            en: 'Friction head loss: $h_f = f \\cdot \\frac{L}{D} \\cdot \\frac{v^2}{2g}$.',
          },
        ],
        [
          {
            es: 'Calcula $Re$ para agua ($\\rho = 1000\\text{ kg/m}^3$, $\\mu = 10^{-3}\\text{ Pa}\\cdot\\text{s}$) a $v = 1\\text{ m/s}$ en tubo $D = 0.05\\text{ m}$.',
            en: 'Find $Re$ for water ($\\rho = 1000\\text{ kg/m}^3$, $\\mu = 10^{-3}\\text{ Pa}\\cdot\\text{s}$) at $v = 1\\text{ m/s}$ in a $D = 0.05\\text{ m}$ pipe.',
          },
          [
            {
              es: '$Re = (1000 \\cdot 1 \\cdot 0.05) / 10^{-3} = 50\\,000 > 4000 \\Rightarrow$ flujo turbulento.',
              en: '$Re = (1000 \\cdot 1 \\cdot 0.05) / 10^{-3} = 50\\,000 > 4000 \\Rightarrow$ turbulent flow.',
            },
          ],
          { es: '$Re = 50\\,000$ (turbulento)', en: '$Re = 50\\,000$ (turbulent)' },
        ],
        {
          es: 'Re = \\frac{\\rho v D}{\\mu} \\quad;\\quad h_f = f\\left(\\frac{L}{D}\\right)\\frac{v^2}{2g}',
          en: 'Re = \\frac{\\rho v D}{\\mu} \\quad;\\quad h_f = f\\left(\\frac{L}{D}\\right)\\frac{v^2}{2g}',
        },
        'gas_piston',
        [
          {
            es: 'El número de Reynolds es un parámetro adimensional que compara:',
            en: 'The Reynolds number is a dimensionless group comparing:',
          },
          [
            { es: 'Fuerzas de inercia frente a fuerzas viscosas', en: 'Inertial forces vs viscous forces' },
            { es: 'Presión frente a temperatura', en: 'Pressure vs temperature' },
            { es: 'Peso frente a empuje', en: 'Weight vs buoyancy' },
          ],
          0,
          { es: 'Determina la transición entre régimen laminar ordenado y turbulento.', en: 'It predicts the transition from smooth laminar to turbulent flow.' },
        ],
        [
          {
            es: 'En tuberías, la pérdida de carga $h_f$ en régimen turbulento crece con la velocidad aproximadamente como:',
            en: 'In turbulent pipe flow, friction head loss $h_f$ scales with velocity roughly as:',
          },
          [
            { es: '$v$', en: '$v$' },
            { es: '$v^2$', en: '$v^2$' },
            { es: '$\\sqrt{v}$', en: '$\\sqrt{v}$' },
          ],
          1,
          { es: 'Darcy-Weisbach muestra proporcionalidad directa con $v^2 / (2g)$.', en: 'Darcy–Weisbach shows direct proportionality to $v^2 / (2g)$.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-09',
    { es: 'Termotecnia', en: 'Heat Transfer' },
    {
      es: 'Tema 9: Transferencia de Calor',
      en: 'Topic 9: Heat Transfer (Conduction, Convection & Radiation)',
    },
    {
      es: 'Conducción (ley de Fourier), convección (Newton), radiación (Stefan-Boltzmann) e intercambiadores.',
      en: 'Conduction (Fourier’s law), convection (Newton’s law), radiation (Stefan–Boltzmann), and heat sinks.',
    },
    'thermo',
    [
      [
        'uni-e-09-1',
        { es: 'Conducción y Resistencia Térmica (Fourier)', en: 'Conduction & Thermal Resistance (Fourier)' },
        {
          es: 'Flujo de calor en paredes compuestas y analogía con circuitos eléctricos.',
          en: 'Heat flux through composite walls and the electrical-resistance analogy.',
        },
        [
          {
            es: 'Ley de Fourier: $\\dot{q} = -k A \\frac{dT}{dx}$.',
            en: 'Fourier’s law: $\\dot{q} = -k A \\frac{dT}{dx}$.',
          },
          {
            es: 'Resistencia térmica de una pared plana: $R_{\\text{th}} = L / (k A)$ ($\\text{K/W}$).',
            en: 'Plane-wall thermal resistance: $R_{\\text{th}} = L / (k A)$ ($\\text{K/W}$).',
          },
          {
            es: 'En paredes multicapa en serie, $R_{\\text{total}} = \\sum R_i$ y $\\dot{q} = \\Delta T / R_{\\text{total}}$.',
            en: 'For series composite layers, $R_{\\text{total}} = \\sum R_i$ and $\\dot{q} = \\Delta T / R_{\\text{total}}$.',
          },
        ],
        [
          {
            es: 'Una pared de ladrillo ($k = 0.8\\text{ W/(m}\\cdot\\text{K)}$, $L = 0.2\\text{ m}$, $A = 10\\text{ m}^2$) tiene $\\Delta T = 20\\text{ K}$. Halla $\\dot{q}$.',
            en: 'A brick wall ($k = 0.8\\text{ W/(m}\\cdot\\text{K)}$, $L = 0.2\\text{ m}$, $A = 10\\text{ m}^2$) has $\\Delta T = 20\\text{ K}$. Find $\\dot{q}$.',
          },
          [
            {
              es: '$\\dot{q} = k A \\Delta T / L = 0.8 \\cdot 10 \\cdot 20 / 0.2 = 800\\text{ W}$.',
              en: '$\\dot{q} = k A \\Delta T / L = 0.8 \\cdot 10 \\cdot 20 / 0.2 = 800\\text{ W}$.',
            },
          ],
          { es: '$\\dot{q} = 800\\text{ W}$', en: '$\\dot{q} = 800\\text{ W}$' },
        ],
        {
          es: '\\dot{q} = -kA\\frac{dT}{dx} \\quad;\\quad R_{\\text{th}} = \\frac{L}{kA}',
          en: '\\dot{q} = -kA\\frac{dT}{dx} \\quad;\\quad R_{\\text{th}} = \\frac{L}{kA}',
        },
        'gas_piston',
        [
          {
            es: 'Un buen aislante térmico (lana de roca, poliestireno) posee una conductividad $k$:',
            en: 'A good thermal insulator (rock wool, polystyrene foam) has thermal conductivity $k$ that is:',
          },
          [
            { es: 'Muy baja', en: 'Very low' },
            { es: 'Muy alta', en: 'Very high' },
            { es: 'Infinita', en: 'Infinite' },
          ],
          0,
          { es: 'Menor $k$ eleva la resistencia térmica $R_{\\text{th}} = L/(kA)$.', en: 'Lower $k$ raises thermal resistance $R_{\\text{th}} = L/(kA)$.' },
        ],
        [
          {
            es: 'La analogía térmica-eléctrica identifica la diferencia de temperatura $\\Delta T$ con:',
            en: 'The thermal–electrical analogy equates temperature difference $\\Delta T$ to:',
          },
          [
            { es: 'La resistencia', en: 'Electrical resistance' },
            { es: 'El voltaje $\\Delta V$', en: 'Voltage $\\Delta V$' },
            { es: 'La capacidad', en: 'Capacitance' },
          ],
          1,
          { es: '$\\dot{q} = \\Delta T / R_{\\text{th}}$ es análoga a $I = \\Delta V / R$.', en: '$\\dot{q} = \\Delta T / R_{\\text{th}}$ mirrors Ohm’s law $I = \\Delta V / R$.' },
        ],
      ],
      [
        'uni-e-09-2',
        { es: 'Convección y Disipadores de Calor', en: 'Convection & Heat Sinks' },
        {
          es: 'Ley de enfriamiento de Newton, convección natural vs forzada y aletas de refrigeración.',
          en: 'Newton’s law of cooling, natural vs forced convection, and cooling fins.',
        },
        [
          {
            es: 'Ley de Newton: $\\dot{q} = h \\cdot A \\cdot (T_s - T_\\infty)$.',
            en: 'Newton’s cooling law: $\\dot{q} = h \\cdot A \\cdot (T_s - T_\\infty)$.',
          },
          {
            es: 'La convección forzada (ventiladores, bombas) multiplica el coeficiente $h$ frente a la natural.',
            en: 'Forced convection (fans, pumps) greatly boosts coefficient $h$ over natural convection.',
          },
          {
            es: 'Las aletas de un disipador de CPU incrementan el área efectiva $A$.',
            en: 'Fins on a CPU heat sink dramatically expand effective surface area $A$.',
          },
        ],
        [
          {
            es: 'Un disipador de $A = 0.04\\text{ m}^2$ con $h = 50\\text{ W/(m}^2\\cdot\\text{K)}$ mantiene $T_s = 70\\,^\\circ\\text{C}$ en aire a $20\\,^\\circ\\text{C}$. Halla $\\dot{q}$.',
            en: 'A heat sink of $A = 0.04\\text{ m}^2$ with $h = 50\\text{ W/(m}^2\\cdot\\text{K)}$ holds $T_s = 70\\,^\\circ\\text{C}$ in $20\\,^\\circ\\text{C}$ air. Find $\\dot{q}$.',
          },
          [
            {
              es: '$\\dot{q} = 50 \\cdot 0.04 \\cdot (70 - 20) = 100\\text{ W}$.',
              en: '$\\dot{q} = 50 \\cdot 0.04 \\cdot (70 - 20) = 100\\text{ W}$.',
            },
          ],
          { es: '$\\dot{q} = 100\\text{ W}$', en: '$\\dot{q} = 100\\text{ W}$' },
        ],
        {
          es: '\\dot{q} = h\\,A\\,(T_s - T_\\infty)',
          en: '\\dot{q} = h\\,A\\,(T_s - T_\\infty)',
        },
        'gas_piston',
        [
          {
            es: '¿Por qué los disipadores electrónicos tienen múltiples aletas metálicas?',
            en: 'Why do electronic heat sinks feature multiple thin metal fins?',
          },
          [
            {
              es: 'Para aumentar el área $A$ de intercambio convectivo',
              en: 'To increase surface area $A$ for convective heat transfer',
            },
            { es: 'Para aumentar el peso', en: 'To add mass' },
            { es: 'Para bloquear el aire', en: 'To block airflow' },
          ],
          0,
          { es: '$\\dot{q} = h A \\Delta T$ crece directamente con el área expuesta al flujo.', en: '$\\dot{q} = h A \\Delta T$ scales directly with exposed surface area.' },
        ],
        [
          {
            es: '¿En cuál régimen suele ser mayor el coeficiente convectivo $h$?',
            en: 'Which regime typically yields the highest convective coefficient $h$?',
          },
          [
            { es: 'Convección natural en aire', en: 'Natural convection in air' },
            { es: 'Convección forzada en agua', en: 'Forced convection in water' },
            { es: 'Vacío', en: 'Vacuum' },
          ],
          1,
          { es: 'El agua en movimiento tiene mayor densidad, conductividad y calor específico.', en: 'Flowing water has far higher density, conductivity, and heat capacity than air.' },
        ],
      ],
      [
        'uni-e-09-3',
        { es: 'Radiación Térmica (Stefan-Boltzmann)', en: 'Thermal Radiation (Stefan–Boltzmann)' },
        {
          es: 'Emisión electromagnética de cuerpos reales, emisividad $\\varepsilon$ y refrigeración espacial.',
          en: 'Electromagnetic thermal emission, emissivity $\\varepsilon$, and spacecraft heat rejection.',
        },
        [
          {
            es: '$\\dot{q}_{\\text{rad}} = \\varepsilon \\sigma A (T_s^4 - T_{\\text{alr}}^4)$, con $\\sigma = 5.67\\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$.',
            en: '$\\dot{q}_{\\text{rad}} = \\varepsilon \\sigma A (T_s^4 - T_{\\text{surr}}^4)$, with $\\sigma = 5.67\\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$.',
          },
          {
            es: 'En el vacío del espacio la radiación es el único mecanismo posible de transferencia de calor.',
            en: 'In the vacuum of space, radiation is the only possible heat-rejection mechanism.',
          },
          {
            es: 'Las temperaturas deben expresarse obligatoriamente en Kelvin.',
            en: 'All temperatures must be expressed in absolute Kelvin.',
          },
        ],
        [
          {
            es: 'Si duplicamos la temperatura absoluta $T$ de un cuerpo negro (de $300\\text{ K}$ a $600\\text{ K}$), su potencia radiada:',
            en: 'If we double the absolute temperature $T$ of a blackbody (from $300\\text{ K}$ to $600\\text{ K}$), its radiated power:',
          },
          [
            {
              es: 'Como $\\dot{q} \\propto T^4$, se multiplica por $2^4 = 16$.',
              en: 'Since $\\dot{q} \\propto T^4$, power increases by $2^4 = 16$.',
            },
          ],
          { es: 'Aumenta un factor $\\times 16$', en: 'Increases by $\\times 16$' },
        ],
        {
          es: '\\dot{q} = \\varepsilon\\sigma A\\left(T_s^4 - T_{\\text{alr}}^4\\right)',
          en: '\\dot{q} = \\varepsilon\\sigma A\\left(T_s^4 - T_{\\text{surr}}^4\\right)',
        },
        'gas_piston',
        [
          {
            es: 'En la Estación Espacial Internacional (vacío), el exceso de calor se evacúa mediante:',
            en: 'Aboard the International Space Station (in vacuum), waste heat is rejected via:',
          },
          [
            { es: 'Radiadores térmicos (radiación)', en: 'Thermal radiator panels (radiation)' },
            { es: 'Convección de aire espacial', en: 'Space-air convection' },
            { es: 'Conducción al vacío', en: 'Conduction into vacuum' },
          ],
          0,
          { es: 'La radiación electromagnética no necesita medio material.', en: 'Electromagnetic radiation requires no physical medium.' },
        ],
        [
          {
            es: 'La emisividad $\\varepsilon$ de un cuerpo negro ideal vale:',
            en: 'The emissivity $\\varepsilon$ of an ideal blackbody equals:',
          },
          [
            { es: '$0$', en: '$0$' },
            { es: '$1$', en: '$1$' },
            { es: '$\\infty$', en: '$\\infty$' },
          ],
          1,
          { es: 'Absorbe y emite el máximo teórico en todas las longitudes de onda.', en: 'It absorbs and emits the theoretical maximum across all wavelengths.' },
        ],
      ],
    ],
  ],
  [
    'uni-e-10',
    { es: 'Ingeniería de Materiales', en: 'Materials Science & Engineering' },
    {
      es: 'Tema 10: Ciencia de Materiales, Fatiga y Selección',
      en: 'Topic 10: Materials Science, Fatigue & Composites',
    },
    {
      es: 'Diagramas esfuerzo-deformación, diagramas de fase hierro-carbono, fatiga y mapas de Ashby.',
      en: 'Stress–strain curves, iron–carbon phase diagram, cyclic fatigue, and aerospace composites.',
    },
    'balance',
    [
      [
        'uni-e-10-1',
        { es: 'Ensayo de Tracción: Rigidez, Resistencia y Tenacidad', en: 'Tensile Test: Stiffness, Strength & Toughness' },
        {
          es: 'Límite elástico, resistencia última, ductilidad y área bajo la curva $\\sigma$-$\\varepsilon$.',
          en: 'Yield strength, ultimate strength, ductility, and area under the $\\sigma$-$\\varepsilon$ curve.',
        },
        [
          {
            es: 'Pendiente inicial = Módulo de Young $E$ (rigidez).',
            en: 'Initial slope = Young’s modulus $E$ (stiffness).',
          },
          {
            es: 'El límite elástico $\\sigma_y$ marca el inicio de la deformación plástica permanente.',
            en: 'Yield stress $\\sigma_y$ marks the onset of permanent plastic deformation.',
          },
          {
            es: 'El área total bajo la curva $\\sigma$-$\\varepsilon$ mide la tenacidad (energía absorbida hasta fractura).',
            en: 'The total area under the $\\sigma$-$\\varepsilon$ curve measures toughness (fracture energy).',
          },
        ],
        [
          {
            es: 'Compara una cerámica (alto $E$, baja deformación de rotura) con un acero dúctil.',
            en: 'Compare an engineering ceramic (high $E$, low fracture strain) with ductile steel.',
          },
          [
            {
              es: 'La cerámica es rígida y frágil (poca energía absorbida antes de romper).',
              en: 'Ceramics are stiff yet brittle (absorb very little energy before fracture).',
            },
            {
              es: 'El acero plástico absorbe mucha energía $\\Rightarrow$ alta tenacidad.',
              en: 'Ductile steel absorbs substantial plastic energy $\\Rightarrow$ high toughness.',
            },
          ],
          {
            es: 'Cerámica: rígida y frágil; Acero: rígido y tenaz',
            en: 'Ceramic: stiff and brittle; Steel: stiff and tough',
          },
        ],
        {
          es: '\\text{Tenacidad} = \\int_0^{\\varepsilon_f} \\sigma\\,d\\varepsilon',
          en: '\\text{Toughness} = \\int_0^{\\varepsilon_f} \\sigma\\,d\\varepsilon',
        },
        'slope_tangent',
        [
          {
            es: 'Un material que se deforma permanentemente antes de romperse es:',
            en: 'A material that undergoes large permanent deformation before fracture is:',
          },
          [
            { es: 'Frágil', en: 'Brittle' },
            { es: 'Dúctil', en: 'Ductile' },
            { es: 'Elástico ideal', en: 'Ideally elastic' },
          ],
          1,
          { es: 'La ductilidad da aviso visible antes del colapso estructural.', en: 'Ductility provides visible warning before catastrophic collapse.' },
        ],
        [
          {
            es: 'La rigidez de un material se cuantifica mediante:',
            en: 'Material stiffness is quantified by:',
          },
          [
            { es: 'El módulo de Young $E$', en: 'Young’s modulus $E$' },
            { es: 'La densidad $\\rho$', en: 'Density $\\rho$' },
            { es: 'El punto de fusión', en: 'Melting point' },
          ],
          0,
          { es: 'Mayor $E$ significa menor deformación para la misma tensión.', en: 'Higher $E$ means smaller elastic strain for a given stress.' },
        ],
      ],
      [
        'uni-e-10-2',
        { es: 'Aleaciones, Tratamientos Térmicos y Diagrama Fe-C', en: 'Alloys, Heat Treatments & Fe-C Phase Diagram' },
        {
          es: 'Aceros vs fundiciones, temple, revenido y endurecimiento por precipitación.',
          en: 'Steels vs cast irons, quenching, tempering, and dislocation strengthening.',
        },
        [
          {
            es: 'Aceros contienen $< 2.1\\%$ de carbono; fundiciones $> 2.1\\%\\text{ C}$.',
            en: 'Steels contain $< 2.1\\%$ carbon; cast irons contain $> 2.1\\%\\text{ C}$.',
          },
          {
            es: 'El temple rápido forma martensita (muy dura y frágil); el revenido posterior recupera tenacidad.',
            en: 'Rapid quenching creates hard, brittle martensite; tempering restores toughness.',
          },
          {
            es: 'Las dislocaciones permiten deformación plástica; obstaculizarlas endurece el metal.',
            en: 'Dislocation motion enables plastic slip; impeding dislocations strengthens the metal.',
          },
        ],
        [
          {
            es: '¿Por qué una hoja de acero templado siempre se somete a revenido?',
            en: 'Why is a quenched steel blade always tempered afterwards?',
          },
          [
            {
              es: 'La martensita recién templada es extremadamente frágil y acumula tensiones internas.',
              en: 'As-quenched martensite is extremely brittle and holds high residual stresses.',
            },
            {
              es: 'El revenido reduce algo la dureza pero aumenta drásticamente la tenacidad.',
              en: 'Tempering trades a slight drop in hardness for a dramatic gain in toughness.',
            },
          ],
          {
            es: 'Equilibra dureza y tenacidad evitando fractura frágil',
            en: 'Balances hardness and toughness to prevent brittle fracture',
          },
        ],
        {
          es: '\\text{Acero}: \\%\\text{C} < 2.1\\% \\quad;\\quad \\text{Temple} \\to \\text{Martensita}',
          en: '\\text{Steel}: \\%\\text{C} < 2.1\\% \\quad;\\quad \\text{Quench} \\to \\text{Martensite}',
        },
        'atom_builder',
        [
          {
            es: 'El movimiento de qué defecto cristalino explica la deformación plástica de los metales:',
            en: 'Motion of which crystal defect governs plastic deformation in metals:',
          },
          [
            { es: 'Dislocaciones', en: 'Dislocations' },
            { es: 'Fotones', en: 'Photons' },
            { es: 'Protones', en: 'Protons' },
          ],
          0,
          { es: 'Las dislocaciones deslizan planos atómicos con mucha menor tensión que un cristal perfecto.', en: 'Dislocations allow slip at far lower stress than shearing an entire crystal plane.' },
        ],
        [
          {
            es: 'Reducir el tamaño de grano en un metal (Hall-Petch) hace que su límite elástico:',
            en: 'Refining grain size in a metal (Hall–Petch effect) causes its yield strength to:',
          },
          [
            { es: 'Aumente', en: 'Increase' },
            { es: 'Disminuya', en: 'Decrease' },
            { es: 'Sea cero', en: 'Drop to zero' },
          ],
          0,
          { es: 'Los bordes de grano actúan como barreras frente al movimiento de dislocaciones.', en: 'Grain boundaries act as barriers that block dislocation motion.' },
        ],
      ],
      [
        'uni-e-10-3',
        { es: 'Fatiga, Fractura y Materiales Compuestos', en: 'Fatigue, Fracture & Composite Materials' },
        {
          es: 'Curvas S-N de Wöhler, propagación de grietas y fibra de carbono en aeronáutica.',
          en: 'Wöhler S–N curves, crack propagation, and carbon-fiber composites in aerospace.',
        },
        [
          {
            es: 'La fatiga causa fallo tras miles o millones de ciclos a tensiones inferiores al límite elástico.',
            en: 'Fatigue causes failure after many cycles at stresses well below yield strength.',
          },
          {
            es: 'Las entallas y esquinas vivas concentran tensiones y disparan grietas de fatiga.',
            en: 'Notches and sharp corners concentrate stress and nucleate fatigue cracks.',
          },
          {
            es: 'Los composites (CFRP) combinan fibras rígidas con matriz polimérica logrando altísima relación $E/\\rho$.',
            en: 'CFRP composites combine stiff carbon fibers with a polymer matrix for exceptional $E/\\rho$.',
          },
        ],
        [
          {
            es: '¿Por qué las ventanillas de los aviones comerciales son ovaladas y no cuadradas?',
            en: 'Why are commercial airliner cabin windows oval rather than square?',
          },
          [
            {
              es: 'Las esquinas a $90^\\circ$ actúan como concentradores extremos de tensión bajo ciclos de presurización.',
              en: 'Sharp $90^\\circ$ corners act as severe stress concentrators under cyclic cabin pressurization.',
            },
            {
              es: 'El radio suave evita grietas por fatiga (lección histórica del De Havilland Comet).',
              en: 'Smooth rounded corners prevent fatigue cracks (a lesson from the De Havilland Comet).',
            },
          ],
          {
            es: 'Evita concentración de tensiones y fallo por fatiga',
            en: 'Prevents stress concentration and fatigue cracking',
          },
        ],
        {
          es: '\\sigma_{\\max} = K_t\\,\\sigma_{\\text{nom}} \\quad;\\quad \\text{Índice ligero} = \\frac{E}{\\rho}',
          en: '\\sigma_{\\max} = K_t\\,\\sigma_{\\text{nom}} \\quad;\\quad \\text{Lightweight index} = \\frac{E}{\\rho}',
        },
        'torque_lever',
        [
          {
            es: 'El fallo por fatiga se caracteriza porque ocurre:',
            en: 'Fatigue failure is characterized by occurring:',
          },
          [
            { es: 'Solo con cargas mayores que la resistencia última', en: 'Only above ultimate tensile strength' },
            { es: 'Bajo cargas cíclicas repetidas menores que $\\sigma_y$', en: 'Under repeated cyclic loads below $\\sigma_y$' },
            { es: 'Únicamente a $0\\text{ K}$', en: 'Only at $0\\text{ K}$' },
          ],
          1,
          { es: 'Casi el $80\\%$ de los fallos mecánicos en servicio se deben a fatiga.', en: 'Around $80\\%$ of in-service mechanical failures stem from fatigue.' },
        ],
        [
          {
            es: 'La fibra de carbono destaca en aeronáutica y F1 por su:',
            en: 'Carbon-fiber composites excel in aerospace and Formula 1 due to their:',
          },
          [
            { es: 'Bajísimo coste', en: 'Ultra-low cost' },
            {
              es: 'Altísima rigidez y resistencia específicas ($E/\\rho$ y $\\sigma/\\rho$)',
              en: 'Exceptional specific stiffness and strength ($E/\\rho$ and $\\sigma/\\rho$)',
            },
            { es: 'Alta densidad', en: 'High density' },
          ],
          1,
          { es: 'Permite estructuras muy ligeras y rígidas.', en: 'Enables extremely lightweight yet ultra-stiff structures.' },
        ],
      ],
    ],
  ],
];
