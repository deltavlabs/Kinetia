import type { TopicTuple } from '../syllabusBuilder';

export const BACH_ING: TopicTuple[] = [
  [
    'bach-i-t1',
    { es: 'Bach · Materiales', en: 'High School · Materials' },
    {
      es: '1. Ensayos de Materiales, Hooke y Diagrama Fe-C',
      en: '1. Materials Testing, Hooke’s Law & Fe-C Diagram',
    },
    {
      es: 'Tensión-deformación, módulo de Young, dureza Brinell/Vickers, Charpy y aceros.',
      en: 'Stress–strain curves, Young’s modulus, Brinell/Vickers hardness, Charpy impact, and steels.',
    },
    'balance',
    [
      [
        'bach-i-1-1',
        { es: 'Ley de Hooke y módulo de Young', en: 'Hooke’s Law & Young’s Modulus' },
        {
          es: 'Relaciona esfuerzo axial $\\sigma = F/S$ con alargamiento unitario $\\varepsilon = \\Delta L/L_0$.',
          en: 'Relates axial stress $\\sigma = F/S$ to unit strain $\\varepsilon = \\Delta L/L_0$.',
        },
        [
          {
            es: '$\\sigma = F/S$ ($1\\text{ MPa} = 1\\text{ N/mm}^2$).',
            en: '$\\sigma = F/S$ ($1\\text{ MPa} = 1\\text{ N/mm}^2$).',
          },
          {
            es: '$\\varepsilon = \\Delta L / L_0$ (magnitud adimensional).',
            en: '$\\varepsilon = \\Delta L / L_0$ (dimensionless).',
          },
          {
            es: 'En la zona elástica lineal se cumple $\\sigma = E \\cdot \\varepsilon$.',
            en: 'In the linear elastic region, $\\sigma = E \\cdot \\varepsilon$.',
          },
        ],
        [
          {
            es: 'Acero con $E = 200\\text{ GPa}$, $S = 100\\text{ mm}^2$, $L_0 = 2\\text{ m}$ y $F = 20\\text{ kN}$.',
            en: 'Steel bar with $E = 200\\text{ GPa}$, $S = 100\\text{ mm}^2$, $L_0 = 2\\text{ m}$, and $F = 20\\text{ kN}$.',
          },
          [
            {
              es: '$\\sigma = 200\\text{ MPa} \\Rightarrow \\varepsilon = 0.001 \\Rightarrow \\Delta L = 2\\text{ mm}$.',
              en: '$\\sigma = 200\\text{ MPa} \\Rightarrow \\varepsilon = 0.001 \\Rightarrow \\Delta L = 2\\text{ mm}$.',
            },
          ],
          { es: '$\\Delta L = 2\\text{ mm}$', en: '$\\Delta L = 2\\text{ mm}$' },
        ],
        {
          es: '\\sigma = \\frac{F}{S},\\quad \\varepsilon = \\frac{\\Delta L}{L_0},\\quad \\sigma = E\\,\\varepsilon',
          en: '\\sigma = \\frac{F}{S},\\quad \\varepsilon = \\frac{\\Delta L}{L_0},\\quad \\sigma = E\\,\\varepsilon',
        },
        'torque_lever',
        [
          { es: '$1\\text{ MPa}$ equivale a:', en: '$1\\text{ MPa}$ equals:' },
          [
            { es: '$1\\text{ N/mm}^2$', en: '$1\\text{ N/mm}^2$' },
            { es: '$1\\text{ N/cm}^2$', en: '$1\\text{ N/cm}^2$' },
            { es: '$100\\text{ N/mm}^2$', en: '$100\\text{ N/mm}^2$' },
          ],
          0,
          {
            es: '$10^6\\text{ N} / 10^6\\text{ mm}^2 = 1\\text{ N/mm}^2$.',
            en: '$10^6\\text{ N} / 10^6\\text{ mm}^2 = 1\\text{ N/mm}^2$.',
          },
        ],
        [
          {
            es: 'Tras superar el límite elástico y descargar la pieza queda:',
            en: 'After exceeding the elastic limit and unloading the part, there remains:',
          },
          [
            { es: 'Deformación nula', en: 'Zero deformation' },
            { es: 'Deformación plástica permanente', en: 'Permanent plastic deformation' },
            { es: 'Más rigidez', en: 'Higher stiffness' },
          ],
          1,
          { es: 'Se entra en la zona plástica irreversible.', en: 'The material enters the irreversible plastic region.' },
        ],
      ],
      [
        'bach-i-1-2',
        { es: 'Dureza y resiliencia (Charpy)', en: 'Hardness & Impact Toughness (Charpy)' },
        {
          es: 'Evalúa resistencia a penetración superficial y energía absorbida en fractura.',
          en: 'Evaluates resistance to surface indentation and energy absorbed during fracture.',
        },
        [
          {
            es: 'Brinell (bola de acero/carburo), Vickers (pirámide de diamante) y Rockwell.',
            en: 'Brinell (ball indenter), Vickers (diamond pyramid), and Rockwell.',
          },
          {
            es: 'Resiliencia Charpy: $\\rho = m g (h_1 - h_2) / S$.',
            en: 'Charpy resilience: $\\rho = m g (h_1 - h_2) / S$.',
          },
          {
            es: 'Un material tenaz absorbe mucha energía antes de romper.',
            en: 'A tough material absorbs large amounts of energy before fracturing.',
          },
        ],
        [
          {
            es: 'Péndulo de $20\\text{ kg}$, $h_1 = 1.5\\text{ m}$, $h_2 = 0.5\\text{ m}$ ($g = 10\\text{ m/s}^2$).',
            en: 'Pendulum of $20\\text{ kg}$, $h_1 = 1.5\\text{ m}$, $h_2 = 0.5\\text{ m}$ ($g = 10\\text{ m/s}^2$).',
          },
          [
            {
              es: '$E_{\\text{abs}} = 20 \\cdot 10 \\cdot (1.5 - 0.5) = 200\\text{ J}$.',
              en: '$E_{\\text{abs}} = 20 \\cdot 10 \\cdot (1.5 - 0.5) = 200\\text{ J}$.',
            },
          ],
          { es: '$200\\text{ J}$', en: '$200\\text{ J}$' },
        ],
        {
          es: '\\rho_{\\text{Charpy}} = \\frac{m g (h_1 - h_2)}{S}',
          en: '\\rho_{\\text{Charpy}} = \\frac{m g (h_1 - h_2)}{S}',
        },
        'torque_lever',
        [
          { es: 'El ensayo Charpy mide:', en: 'The Charpy test measures:' },
          [
            { es: 'Conductividad', en: 'Conductivity' },
            { es: 'Resiliencia al impacto', en: 'Impact resilience (toughness)' },
            { es: 'Fusión', en: 'Melting point' },
          ],
          1,
          { es: 'Mide la tenacidad frente a un choque brusco.', en: 'It quantifies toughness under sudden impact.' },
        ],
        [
          { es: 'Usa un penetrador de pirámide de diamante:', en: 'Uses a diamond-pyramid indenter:' },
          [
            { es: 'Vickers', en: 'Vickers' },
            { es: 'Charpy', en: 'Charpy' },
            { es: 'Tracción', en: 'Tensile test' },
          ],
          0,
          { es: 'Penetrador piramidal estándar en la escala HV.', en: 'Pyramidal diamond indenter used in the HV scale.' },
        ],
      ],
      [
        'bach-i-1-3',
        { es: 'Aleaciones Fe-C y tratamientos térmicos', en: 'Fe-C Alloys & Heat Treatments' },
        {
          es: 'Contenido en carbono y velocidades de enfriamiento diseñan las propiedades del acero.',
          en: 'Carbon content and cooling rates tailor the mechanical properties of steel.',
        },
        [
          {
            es: 'Aceros: $< 2.11\\%\\text{ C}$; Fundiciones: $2.11\\% - 6.67\\%\\text{ C}$.',
            en: 'Steels: $< 2.11\\%\\text{ C}$; Cast irons: $2.11\\% - 6.67\\%\\text{ C}$.',
          },
          {
            es: 'Temple: enfriamiento rápido que forma martensita dura y frágil.',
            en: 'Quenching: rapid cooling that forms hard, brittle martensite.',
          },
          {
            es: 'Revenido: recalentamiento moderado que reduce la fragilidad tras el temple.',
            en: 'Tempering: controlled reheating that reduces brittleness after quenching.',
          },
        ],
        [
          {
            es: 'Aleación Fe-C con $0.8\\%\\text{ C}$:',
            en: 'Fe-C alloy with $0.8\\%\\text{ C}$:',
          },
          [
            {
              es: '$< 2.11\\%\\text{ C} \\Rightarrow$ Acero eutectoide.',
              en: '$< 2.11\\%\\text{ C} \\Rightarrow$ Eutectoid steel.',
            },
          ],
          { es: 'Acero eutectoide', en: 'Eutectoid steel' },
        ],
        {
          es: '\\text{Acero} < 2.11\\%\\text{ C} \\quad|\\quad \\text{Fundición} > 2.11\\%\\text{ C}',
          en: '\\text{Steel} < 2.11\\%\\text{ C} \\quad|\\quad \\text{Cast Iron} > 2.11\\%\\text{ C}',
        },
        'gas_piston',
        [
          {
            es: 'Límite de carbono aproximado entre acero y fundición:',
            en: 'Approximate carbon boundary between steel and cast iron:',
          },
          [
            { es: '$0.1\\%$', en: '$0.1\\%$' },
            { es: '$2.1\\%$', en: '$2.1\\%$' },
            { es: '$10\\%$', en: '$10\\%$' },
          ],
          1,
          { es: 'El límite de solubilidad es $\\approx 2.11\\%\\text{ C}$.', en: 'The solubility limit is $\\approx 2.11\\%\\text{ C}$.' },
        ],
        [
          { es: 'El revenido busca:', en: 'Tempering aims to:' },
          [
            { es: 'Fundir', en: 'Melt the part' },
            { es: 'Aliviar tensiones y reducir fragilidad', en: 'Relieve stresses and reduce brittleness' },
            { es: 'Añadir C', en: 'Add extra carbon' },
          ],
          1,
          { es: 'Mejora la tenacidad manteniendo buena dureza.', en: 'It improves toughness while retaining high hardness.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t2',
    { es: 'Bach · Electrotecnia', en: 'High School · Electrical Circuits' },
    {
      es: '2. Circuitos CC, Kirchhoff y Thévenin',
      en: '2. DC Circuits, Kirchhoff’s Laws & Thévenin',
    },
    {
      es: 'Leyes de Kirchhoff, potencia Joule, divisor de tensión y equivalente de Thévenin.',
      en: 'Kirchhoff’s current/voltage laws, Joule heating, voltage dividers, and Thévenin equivalents.',
    },
    'circuits',
    [
      [
        'bach-i-2-1',
        { es: 'Leyes de Kirchhoff (LCK y LTK)', en: 'Kirchhoff’s Laws (KCL & KVL)' },
        {
          es: 'Conservación de carga en nudos y de energía en mallas cerradas.',
          en: 'Conservation of electric charge at nodes and energy around closed loops.',
        },
        [
          {
            es: '$\\sum I_{\\text{entran}} = \\sum I_{\\text{salen}}$ en cada nudo.',
            en: '$\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ at every node.',
          },
          {
            es: '$\\sum V_{\\text{fuentes}} = \\sum I \\cdot R$ en cualquier lazo cerrado.',
            en: '$\\sum V_{\\text{sources}} = \\sum I \\cdot R$ around any closed loop.',
          },
          {
            es: 'En paralelo: $1/R_{\\text{eq}} = \\sum 1/R_i$.',
            en: 'In parallel: $1/R_{\\text{eq}} = \\sum 1/R_i$.',
          },
        ],
        [
          {
            es: 'Fuente de $12\\text{ V}$ con $4\\,\\Omega$ y $2\\,\\Omega$ en serie.',
            en: '$12\\text{ V}$ source with $4\\,\\Omega$ and $2\\,\\Omega$ resistors in series.',
          },
          [
            {
              es: '$I = 12 / (4 + 2) = 2\\text{ A}$.',
              en: '$I = 12 / (4 + 2) = 2\\text{ A}$.',
            },
          ],
          { es: '$I = 2\\text{ A}$', en: '$I = 2\\text{ A}$' },
        ],
        {
          es: '\\sum I_{\\text{nudo}} = 0,\\quad \\sum V_{\\text{malla}} = 0',
          en: '\\sum I_{\\text{node}} = 0,\\quad \\sum V_{\\text{loop}} = 0',
        },
        'ohm_slider',
        [
          {
            es: 'La ley de corrientes (LCK) expresa la conservación de:',
            en: 'Kirchhoff’s Current Law (KCL) expresses conservation of:',
          },
          [
            { es: 'Carga eléctrica', en: 'Electric charge' },
            { es: 'Masa', en: 'Mass' },
            { es: 'Momento', en: 'Momentum' },
          ],
          0,
          { es: 'No se acumula carga en un nudo.', en: 'Charge cannot accumulate at an ideal circuit node.' },
        ],
        [
          {
            es: 'Dos resistencias de $6\\,\\Omega$ en paralelo equivalen a:',
            en: 'Two $6\\,\\Omega$ resistors in parallel have an equivalent resistance of:',
          },
          [
            { es: '$12\\,\\Omega$', en: '$12\\,\\Omega$' },
            { es: '$3\\,\\Omega$', en: '$3\\,\\Omega$' },
            { es: '$6\\,\\Omega$', en: '$6\\,\\Omega$' },
          ],
          1,
          { es: '$6 / 2 = 3\\,\\Omega$.', en: '$6 / 2 = 3\\,\\Omega$.' },
        ],
      ],
      [
        'bach-i-2-2',
        { es: 'Potencia, Joule y máxima transferencia', en: 'Power, Joule Heating & Max Power Transfer' },
        {
          es: 'Calcula pérdidas térmicas y eficiencia de transferencia a la carga.',
          en: 'Calculates thermal dissipation and power-transfer efficiency to a load.',
        },
        [
          {
            es: '$P = V I = I^2 R = V^2 / R$.',
            en: '$P = V I = I^2 R = V^2 / R$.',
          },
          {
            es: 'Energía disipada: $E = P \\cdot t$.',
            en: 'Dissipated energy: $E = P \\cdot t$.',
          },
          {
            es: 'Máxima potencia transferida cuando $R_L = R_{\\text{th}}$.',
            en: 'Maximum power transfer occurs when $R_L = R_{\\text{th}}$.',
          },
        ],
        [
          {
            es: 'Potencia en $R = 10\\,\\Omega$ con $I = 2\\text{ A}$.',
            en: 'Power in $R = 10\\,\\Omega$ carrying $I = 2\\text{ A}$.',
          },
          [
            {
              es: '$P = I^2 R = 2^2 \\cdot 10 = 40\\text{ W}$.',
              en: '$P = I^2 R = 2^2 \\cdot 10 = 40\\text{ W}$.',
            },
          ],
          { es: '$P = 40\\text{ W}$', en: '$P = 40\\text{ W}$' },
        ],
        {
          es: 'P = V I = I^2 R = \\frac{V^2}{R}',
          en: 'P = V I = I^2 R = \\frac{V^2}{R}',
        },
        'ohm_slider',
        [
          {
            es: 'Al duplicar $V$ sobre una resistencia fija $R$, la potencia $P$:',
            en: 'Doubling $V$ across a fixed resistance $R$ multiplies power $P$ by:',
          },
          [
            { es: '$\\times 2$', en: '$\\times 2$' },
            { es: '$\\times 4$', en: '$\\times 4$' },
            { es: 'Igual', en: 'No change' },
          ],
          1,
          { es: 'Por $P = V^2 / R$, crece con el cuadrado del voltaje.', en: 'From $P = V^2 / R$, power scales with the square of voltage.' },
        ],
        [
          {
            es: 'Se logra máxima transferencia de potencia a la carga si:',
            en: 'Maximum power transfer to the load occurs when:',
          },
          [
            { es: '$R_L = 0$', en: '$R_L = 0$' },
            { es: '$R_L = R_{\\text{th}}$', en: '$R_L = R_{\\text{th}}$' },
            { es: '$R_L = \\infty$', en: '$R_L = \\infty$' },
          ],
          1,
          { es: 'Condición de adaptación de impedancias.', en: 'Impedance-matching condition.' },
        ],
      ],
      [
        'bach-i-2-3',
        { es: 'Thévenin y divisor de tensión', en: 'Thévenin Theorem & Voltage Divider' },
        {
          es: 'Simplifica redes complejas a una sola fuente $V_{\\text{th}}$ y resistencia $R_{\\text{th}}$.',
          en: 'Reduces complex linear networks to a single source $V_{\\text{th}}$ and series resistor $R_{\\text{th}}$.',
        },
        [
          {
            es: '$V_{\\text{th}}$ es la tensión en circuito abierto en los terminales.',
            en: '$V_{\\text{th}}$ is the open-circuit voltage across the output terminals.',
          },
          {
            es: '$R_{\\text{th}}$ es la resistencia equivalente anulando las fuentes independientes.',
            en: '$R_{\\text{th}}$ is the equivalent resistance seen with independent sources turned off.',
          },
          {
            es: 'Divisor: $V_{\\text{out}} = V_{\\text{in}} \\cdot R_2 / (R_1 + R_2)$.',
            en: 'Voltage divider: $V_{\\text{out}} = V_{\\text{in}} \\cdot R_2 / (R_1 + R_2)$.',
          },
        ],
        [
          {
            es: 'Divisor de $10\\text{ V}$ con $R_1 = 3\\text{ k}\\Omega$ y $R_2 = 2\\text{ k}\\Omega$.',
            en: 'Voltage divider of $10\\text{ V}$ with $R_1 = 3\\text{ k}\\Omega$ and $R_2 = 2\\text{ k}\\Omega$.',
          },
          [
            {
              es: '$V_{\\text{out}} = 10 \\cdot \\frac{2}{3 + 2} = 4\\text{ V}$.',
              en: '$V_{\\text{out}} = 10 \\cdot \\frac{2}{3 + 2} = 4\\text{ V}$.',
            },
          ],
          { es: '$V_{\\text{out}} = 4\\text{ V}$', en: '$V_{\\text{out}} = 4\\text{ V}$' },
        ],
        {
          es: 'V_{\\text{out}} = V_{\\text{in}}\\frac{R_2}{R_1 + R_2},\\quad I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}',
          en: 'V_{\\text{out}} = V_{\\text{in}}\\frac{R_2}{R_1 + R_2},\\quad I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}',
        },
        'ohm_slider',
        [
          {
            es: 'Para hallar $R_{\\text{th}}$, una fuente de tensión ideal se:',
            en: 'To find $R_{\\text{th}}$, an ideal voltage source is:',
          },
          [
            { es: 'Abre', en: 'Open-circuited' },
            { es: 'Cortocircuita', en: 'Short-circuited' },
            { es: 'Duplica', en: 'Doubled' },
          ],
          1,
          { es: 'Anular tensión ($V = 0$) equivale a un cable ideal.', en: 'Zeroing voltage ($V = 0$) is equivalent to a short circuit.' },
        ],
        [
          {
            es: 'Un divisor resistivo con $R_1 = R_2$ entrega:',
            en: 'A resistive divider with $R_1 = R_2$ outputs:',
          },
          [
            { es: '$V_{\\text{in}}$', en: '$V_{\\text{in}}$' },
            { es: '$V_{\\text{in}} / 2$', en: '$V_{\\text{in}} / 2$' },
            { es: '$0$', en: '$0$' },
          ],
          1,
          { es: 'Divide exactamente a la mitad.', en: 'It splits the input voltage exactly in half.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t3',
    { es: 'Bach · Digital', en: 'High School · Digital Electronics' },
    {
      es: '3. Electrónica Digital, Boole y Mapas de Karnaugh',
      en: '3. Digital Electronics, Boolean Algebra & Karnaugh Maps',
    },
    {
      es: 'Binario, puertas lógicas, De Morgan y simplificación mínima por Karnaugh.',
      en: 'Binary numbers, logic gates, De Morgan’s laws, and Karnaugh map minimization.',
    },
    'circuits',
    [
      [
        'bach-i-3-1',
        { es: 'Sistemas numéricos y puertas lógicas', en: 'Number Systems & Logic Gates' },
        {
          es: 'Base binaria y lógica combinacional AND, OR, NOT, XOR y NAND.',
          en: 'Binary base and combinational logic gates AND, OR, NOT, XOR, and NAND.',
        },
        [
          {
            es: 'Binario: $\\sum b_i \\cdot 2^i$.',
            en: 'Binary value: $\\sum b_i \\cdot 2^i$.',
          },
          {
            es: 'NAND y NOR son puertas lógicas universales.',
            en: 'NAND and NOR are universal logic gates.',
          },
          {
            es: 'XOR da $1$ cuando las dos entradas son distintas.',
            en: 'XOR outputs $1$ when its two inputs differ.',
          },
        ],
        [
          {
            es: 'Convierte $10110_2$ a decimal.',
            en: 'Convert $10110_2$ to decimal.',
          },
          [
            {
              es: '$16 + 4 + 2 = 22$.',
              en: '$16 + 4 + 2 = 22$.',
            },
          ],
          { es: '$22_{10}$', en: '$22_{10}$' },
        ],
        {
          es: '\\text{AND}: A\\cdot B \\quad|\\quad \\text{OR}: A+B \\quad|\\quad \\text{XOR}: A\\oplus B',
          en: '\\text{AND}: A\\cdot B \\quad|\\quad \\text{OR}: A+B \\quad|\\quad \\text{XOR}: A\\oplus B',
        },
        'ohm_slider',
        [
          { es: '$1101_2$ en decimal es:', en: '$1101_2$ in decimal is:' },
          [
            { es: '$11$', en: '$11$' },
            { es: '$13$', en: '$13$' },
            { es: '$15$', en: '$15$' },
          ],
          1,
          { es: '$8 + 4 + 1 = 13$.', en: '$8 + 4 + 1 = 13$.' },
        ],
        [
          {
            es: 'Puerta que entrega $1$ solo si sus entradas son distintas:',
            en: 'Gate that outputs $1$ only when its inputs are different:',
          },
          [
            { es: 'AND', en: 'AND' },
            { es: 'XOR', en: 'XOR' },
            { es: 'NOR', en: 'NOR' },
          ],
          1,
          { es: 'Puerta OR exclusiva (XOR).', en: 'Exclusive-OR (XOR) gate.' },
        ],
      ],
      [
        'bach-i-3-2',
        { es: 'Álgebra de Boole y De Morgan', en: 'Boolean Algebra & De Morgan’s Laws' },
        {
          es: 'Reduce puertas lógicas conservando idéntica tabla de verdad.',
          en: 'Minimizes logic gate counts while preserving the exact truth table.',
        },
        [
          {
            es: '$A + \\bar{A} = 1$; $A \\cdot \\bar{A} = 0$; $A + A \\cdot B = A$.',
            en: '$A + \\bar{A} = 1$; $A \\cdot \\bar{A} = 0$; $A + A \\cdot B = A$.',
          },
          {
            es: '$\\neg(A + B) = \\bar{A} \\cdot \\bar{B}$.',
            en: '$\\neg(A + B) = \\bar{A} \\cdot \\bar{B}$.',
          },
          {
            es: '$\\neg(A \\cdot B) = \\bar{A} + \\bar{B}$.',
            en: '$\\neg(A \\cdot B) = \\bar{A} + \\bar{B}$.',
          },
        ],
        [
          {
            es: 'Simplifica $F = A \\cdot B + A \\cdot \\bar{B}$.',
            en: 'Simplify $F = A \\cdot B + A \\cdot \\bar{B}$.',
          },
          [
            {
              es: '$A(B + \\bar{B}) = A \\cdot 1 = A$.',
              en: '$A(B + \\bar{B}) = A \\cdot 1 = A$.',
            },
          ],
          { es: '$F = A$', en: '$F = A$' },
        ],
        {
          es: '\\neg(A+B) = \\bar{A}\\cdot\\bar{B} \\quad|\\quad \\neg(A\\cdot B) = \\bar{A}+\\bar{B}',
          en: '\\neg(A+B) = \\bar{A}\\cdot\\bar{B} \\quad|\\quad \\neg(A\\cdot B) = \\bar{A}+\\bar{B}',
        },
        'ohm_slider',
        [
          { es: '$A + A \\cdot B$ equivale a:', en: '$A + A \\cdot B$ simplifies to:' },
          [
            { es: '$A$', en: '$A$' },
            { es: '$B$', en: '$B$' },
            { es: '$A \\cdot B$', en: '$A \\cdot B$' },
          ],
          0,
          { es: 'Ley de absorción booleana.', en: 'Boolean absorption law.' },
        ],
        [
          {
            es: '$\\neg(A \\cdot B)$ según De Morgan es:',
            en: 'By De Morgan’s law, $\\neg(A \\cdot B)$ equals:',
          },
          [
            { es: '$\\bar{A} \\cdot \\bar{B}$', en: '$\\bar{A} \\cdot \\bar{B}$' },
            { es: '$\\bar{A} + \\bar{B}$', en: '$\\bar{A} + \\bar{B}$' },
            { es: '$A + B$', en: '$A + B$' },
          ],
          1,
          { es: 'El producto negado pasa a suma de negados.', en: 'The negated product becomes the sum of complements.' },
        ],
      ],
      [
        'bach-i-3-3',
        { es: 'Mapas de Karnaugh', en: 'Karnaugh Maps' },
        {
          es: 'Simplificación gráfica agrupando potencias de 2 en código Gray.',
          en: 'Graphical minimization by grouping powers of 2 arranged in Gray code.',
        },
        [
          {
            es: 'Orden en código Gray: $00, 01, 11, 10$.',
            en: 'Gray code ordering: $00, 01, 11, 10$.',
          },
          {
            es: 'Tamaños de grupo válidos: $1, 2, 4, 8, 16$.',
            en: 'Valid group sizes: $1, 2, 4, 8, 16$.',
          },
          {
            es: 'Un grupo de $2^k$ celdas elimina $k$ variables.',
            en: 'A group of $2^k$ cells eliminates $k$ variables.',
          },
        ],
        [
          {
            es: 'Grupo de 4 unos en un mapa de 3 variables:',
            en: 'A group of 4 ones in a 3-variable map:',
          },
          [
            {
              es: 'Como $4 = 2^2$, elimina $2$ variables $\\Rightarrow$ queda $1$ variable.',
              en: 'Since $4 = 2^2$, it eliminates $2$ variables $\\Rightarrow$ $1$ variable remains.',
            },
          ],
          { es: '1 variable', en: '1 variable' },
        ],
        {
          es: '\\text{Grupo de } 2^k \\text{ unos elimina } k \\text{ variables}',
          en: '\\text{A group of } 2^k \\text{ ones eliminates } k \\text{ variables}',
        },
        'ohm_slider',
        [
          { es: 'Tamaño de grupo NO permitido en Karnaugh:', en: 'Group size NOT allowed in a Karnaugh map:' },
          [
            { es: '$2$', en: '$2$' },
            { es: '$4$', en: '$4$' },
            { es: '$6$', en: '$6$' },
          ],
          2,
          { es: 'Solo se permiten potencias exactas de 2.', en: 'Only exact powers of 2 are valid.' },
        ],
        [
          {
            es: 'Código de ordenación adyacente de filas y columnas:',
            en: 'Ordering code used for adjacent rows and columns:',
          },
          [
            { es: 'Gray (1 bit de cambio)', en: 'Gray code (1-bit change)' },
            { es: 'Binario puro', en: 'Plain binary' },
            { es: 'Azar', en: 'Random' },
          ],
          0,
          { es: 'Permite aplicar visualmente $A + \\bar{A} = 1$.', en: 'Lets adjacent cells cancel via $A + \\bar{A} = 1$.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t4',
    { es: 'Bach · Termodinámica Técnica', en: 'High School · Applied Thermodynamics' },
    {
      es: '4. Máquinas Térmicas, Carnot y Frigoríficos',
      en: '4. Heat Engines, Carnot Limit & Refrigerators',
    },
    {
      es: 'Rendimiento térmico, límite de Carnot, bombas de calor (COP) y ciclos Otto/Diésel.',
      en: 'Thermal efficiency, Carnot limit, heat-pump COP, and Otto/Diesel engine cycles.',
    },
    'thermo',
    [
      [
        'bach-i-4-1',
        { es: 'Motores térmicos y rendimiento de Carnot', en: 'Heat Engines & Carnot Efficiency' },
        {
          es: 'El segundo principio acota el rendimiento máximo con $\\eta_{\\text{Carnot}} = 1 - T_f/T_c$.',
          en: 'The Second Law caps maximum efficiency at $\\eta_{\\text{Carnot}} = 1 - T_C/T_H$.',
        },
        [
          {
            es: '$W = Q_c - |Q_f|$ y $\\eta = W / Q_c$.',
            en: '$W = Q_H - |Q_C|$ and $\\eta = W / Q_H$.',
          },
          {
            es: '$\\eta_{\\text{Carnot}} = 1 - T_f / T_c$ (temperaturas en Kelvin).',
            en: '$\\eta_{\\text{Carnot}} = 1 - T_C / T_H$ (temperatures in Kelvin).',
          },
          {
            es: 'Siempre se cumple $\\eta_{\\text{real}} < \\eta_{\\text{Carnot}} < 1$.',
            en: 'In practice $\\eta_{\\text{real}} < \\eta_{\\text{Carnot}} < 1$.',
          },
        ],
        [
          {
            es: 'Máquina de Carnot entre $600\\text{ K}$ y $300\\text{ K}$.',
            en: 'Carnot engine operating between $600\\text{ K}$ and $300\\text{ K}$.',
          },
          [
            {
              es: '$\\eta = 1 - 300/600 = 0.50 = 50\\%$.',
              en: '$\\eta = 1 - 300/600 = 0.50 = 50\\%$.',
            },
          ],
          { es: '$50\\%$', en: '$50\\%$' },
        ],
        {
          es: '\\eta = \\frac{W}{Q_c} \\quad|\\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_f}{T_c}',
          en: '\\eta = \\frac{W}{Q_H} \\quad|\\quad \\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}',
        },
        'gas_piston',
        [
          { es: 'Unidades obligatorias de $T$ en Carnot:', en: 'Required temperature unit in Carnot’s formula:' },
          [
            { es: 'Celsius', en: 'Celsius' },
            { es: 'Kelvin', en: 'Kelvin' },
            { es: 'Cualquiera', en: 'Any unit' },
          ],
          1,
          { es: 'Debe usarse temperatura absoluta en Kelvin.', en: 'Absolute temperature in Kelvin is required.' },
        ],
        [
          {
            es: 'Si absorbe $1000\\text{ J}$ y cede $600\\text{ J}$, su rendimiento $\\eta$ es:',
            en: 'If it absorbs $1000\\text{ J}$ and rejects $600\\text{ J}$, efficiency $\\eta$ equals:',
          },
          [
            { es: '$60\\%$', en: '$60\\%$' },
            { es: '$40\\%$', en: '$40\\%$' },
            { es: '$166\\%$', en: '$166\\%$' },
          ],
          1,
          { es: '$W = 400\\text{ J} \\Rightarrow 400 / 1000 = 40\\%$.', en: '$W = 400\\text{ J} \\Rightarrow 400 / 1000 = 40\\%$.' },
        ],
      ],
      [
        'bach-i-4-2',
        { es: 'Máquinas frigoríficas y bombas de calor', en: 'Refrigerators & Heat Pumps' },
        {
          es: 'Bombean calor contra gradiente térmico aportando trabajo $W$.',
          en: 'Pump heat against a thermal gradient by supplying external work $W$.',
        },
        [
          {
            es: '$\\text{COP}_{\\text{frigo}} = Q_f / W$.',
            en: '$\\text{COP}_{\\text{ref}} = Q_C / W$.',
          },
          {
            es: '$\\text{COP}_{\\text{bomba}} = Q_c / W = \\text{COP}_{\\text{frigo}} + 1$.',
            en: '$\\text{COP}_{\\text{HP}} = Q_H / W = \\text{COP}_{\\text{ref}} + 1$.',
          },
          {
            es: 'Límite ideal frigorífico: $T_f / (T_c - T_f)$.',
            en: 'Ideal refrigerator limit: $T_C / (T_H - T_C)$.',
          },
        ],
        [
          {
            es: 'Un frigorífico extrae $3000\\text{ J}$ consumiendo $1000\\text{ J}$ de trabajo.',
            en: 'A refrigerator extracts $3000\\text{ J}$ while consuming $1000\\text{ J}$ of work.',
          },
          [
            {
              es: '$\\text{COP} = 3000 / 1000 = 3.0$.',
              en: '$\\text{COP} = 3000 / 1000 = 3.0$.',
            },
          ],
          { es: '$\\text{COP} = 3.0$', en: '$\\text{COP} = 3.0$' },
        ],
        {
          es: '\\text{COP}_{\\text{frigo}} = \\frac{Q_f}{W},\\quad \\text{COP}_{\\text{bomba}} = \\text{COP}_{\\text{frigo}} + 1',
          en: '\\text{COP}_{\\text{ref}} = \\frac{Q_C}{W},\\quad \\text{COP}_{\\text{HP}} = \\text{COP}_{\\text{ref}} + 1',
        },
        'gas_piston',
        [
          { es: '¿Puede el COP ser mayor que $1$?', en: 'Can the COP exceed $1$?' },
          [
            { es: 'No', en: 'No' },
            { es: 'Sí (habitualmente $3-5$)', en: 'Yes (typically $3-5$)' },
            { es: 'Nunca', en: 'Never' },
          ],
          1,
          { es: 'Mueve calor existente del foco frío al caliente en lugar de crearlo.', en: 'It moves existing thermal energy rather than generating it from work alone.' },
        ],
        [
          { es: 'Relación entre ambos coeficientes de operación:', en: 'Relationship between both COP values:' },
          [
            { es: '$\\text{COP}_{\\text{bomba}} = \\text{COP}_{\\text{frigo}} + 1$', en: '$\\text{COP}_{\\text{HP}} = \\text{COP}_{\\text{ref}} + 1$' },
            { es: 'Iguales', en: 'Equal' },
            { es: '$\\text{COP}_{\\text{frigo}} - 1$', en: '$\\text{COP}_{\\text{ref}} - 1$' },
          ],
          0,
          { es: 'Por conservación de energía $Q_c = Q_f + W$.', en: 'From energy conservation $Q_H = Q_C + W$.' },
        ],
      ],
      [
        'bach-i-4-3',
        { es: 'Motores de combustión (Otto y Diésel)', en: 'Combustion Engines (Otto & Diesel)' },
        {
          es: 'Relaciona relación de compresión $r$, par motor $M$ y potencia $P = M \\cdot \\omega$.',
          en: 'Relates compression ratio $r$, engine torque $M$, and shaft power $P = M \\cdot \\omega$.',
        },
        [
          {
            es: 'Un ciclo de 4 tiempos equivale a 2 vueltas completas del cigüeñal.',
            en: 'A 4-stroke cycle takes 2 full crankshaft revolutions.',
          },
          {
            es: '$\\eta_{\\text{Otto}} = 1 - 1 / r^{\\gamma - 1}$.',
            en: '$\\eta_{\\text{Otto}} = 1 - 1 / r^{\\gamma - 1}$.',
          },
          {
            es: 'Potencia en el eje: $P = M \\cdot \\omega$.',
            en: 'Shaft power: $P = M \\cdot \\omega$.',
          },
        ],
        [
          {
            es: 'Motor con par $M = 100\\text{ N}\\cdot\\text{m}$ girando a $\\omega = 300\\text{ rad/s}$.',
            en: 'Engine delivering $M = 100\\text{ N}\\cdot\\text{m}$ at $\\omega = 300\\text{ rad/s}$.',
          },
          [
            {
              es: '$P = 100 \\cdot 300 = 30\\,000\\text{ W} = 30\\text{ kW}$.',
              en: '$P = 100 \\cdot 300 = 30\\,000\\text{ W} = 30\\text{ kW}$.',
            },
          ],
          { es: '$30\\text{ kW}$', en: '$30\\text{ kW}$' },
        ],
        {
          es: 'P = M\\cdot\\omega \\quad|\\quad \\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma-1}}',
          en: 'P = M\\cdot\\omega \\quad|\\quad \\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma-1}}',
        },
        'gas_piston',
        [
          {
            es: 'Vueltas de cigüeñal en un ciclo completo de 4 tiempos:',
            en: 'Crankshaft revolutions per complete 4-stroke cycle:',
          },
          [
            { es: '$1$', en: '$1$' },
            { es: '$2$', en: '$2$' },
            { es: '$4$', en: '$4$' },
          ],
          1,
          { es: '$4 \\times \\tfrac{1}{2}\\text{ vuelta} = 2$ vueltas.', en: '$4 \\times \\tfrac{1}{2}\\text{ rev} = 2$ revolutions.' },
        ],
        [
          { es: 'Fórmula de potencia mecánica rotacional:', en: 'Rotational mechanical power formula:' },
          [
            { es: '$M / \\omega$', en: '$M / \\omega$' },
            { es: '$M \\cdot \\omega$', en: '$M \\cdot \\omega$' },
            { es: '$M + \\omega$', en: '$M + \\omega$' },
          ],
          1,
          { es: 'Producto de par por velocidad angular.', en: 'Torque multiplied by angular velocity.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t5',
    { es: 'Bach · Estructuras', en: 'High School · Structures' },
    {
      es: '5. Estática, Vigas, Momentos Flectores y Engranajes',
      en: '5. Statics, Beams, Bending Moments & Gears',
    },
    {
      es: 'Reacciones en apoyos, cortante/flector máximo y trenes de engranajes.',
      en: 'Support reactions, maximum shear/bending moment, and gear trains.',
    },
    'balance',
    [
      [
        'bach-i-5-1',
        { es: 'Equilibrio estático y reacciones', en: 'Static Equilibrium & Support Reactions' },
        {
          es: '$\\sum F_x = 0$, $\\sum F_y = 0$ y $\\sum M = 0$ determinan las reacciones en apoyos.',
          en: '$\\sum F_x = 0$, $\\sum F_y = 0$, and $\\sum M = 0$ determine support reactions.',
        },
        [
          {
            es: 'Apoyo móvil: 1 reacción; articulado: 2; empotramiento: 3.',
            en: 'Roller support: 1 reaction; pin: 2 reactions; fixed support: 3 reactions.',
          },
          {
            es: 'Toma momentos primero en el apoyo articulado para eliminar 2 incógnitas.',
            en: 'Take moments about the pinned support first to eliminate 2 unknowns.',
          },
          {
            es: 'Verifica al final sumando las fuerzas verticales.',
            en: 'Check your result by summing vertical forces.',
          },
        ],
        [
          {
            es: 'Viga de $4\\text{ m}$ biapoyada con carga puntual de $10\\text{ kN}$ en el centro.',
            en: '$4\\text{ m}$ simply supported beam with a $10\\text{ kN}$ central point load.',
          },
          [
            {
              es: 'Por simetría, $R_A = R_B = 5\\text{ kN}$.',
              en: 'By symmetry, $R_A = R_B = 5\\text{ kN}$.',
            },
          ],
          { es: '$R_A = 5\\text{ kN},\\; R_B = 5\\text{ kN}$', en: '$R_A = 5\\text{ kN},\\; R_B = 5\\text{ kN}$' },
        ],
        {
          es: '\\sum F_x = 0,\\quad \\sum F_y = 0,\\quad \\sum M_O = 0',
          en: '\\sum F_x = 0,\\quad \\sum F_y = 0,\\quad \\sum M_O = 0',
        },
        'torque_lever',
        [
          { es: 'Incógnitas de un empotramiento 2D:', en: 'Number of unknown reactions at a 2D fixed support:' },
          [
            { es: '$1$', en: '$1$' },
            { es: '$2$', en: '$2$' },
            { es: '$3$', en: '$3$' },
          ],
          2,
          { es: 'Reacción $R_x$, $R_y$ y momento de empotramiento $M$.', en: 'Forces $R_x$, $R_y$, and bending moment $M$.' },
        ],
        [
          {
            es: 'Una carga de $12\\text{ kN}$ situada a $1\\text{ m}$ de A en viga de $4\\text{ m}$ carga más al:',
            en: 'A $12\\text{ kN}$ load located $1\\text{ m}$ from A on a $4\\text{ m}$ beam loads:',
          },
          [
            { es: 'Apoyo A ($9\\text{ kN}$)', en: 'Support A ($9\\text{ kN}$)' },
            { es: 'Apoyo B', en: 'Support B' },
            { es: 'Igual ambos', en: 'Both equally' },
          ],
          0,
          { es: 'El apoyo más cercano absorbe $3/4$ de la carga.', en: 'The closer support carries $3/4$ of the load.' },
        ],
      ],
      [
        'bach-i-5-2',
        { es: 'Momento flector máximo y cortante', en: 'Maximum Bending Moment & Shear' },
        {
          es: 'Dimensiona vigas frente a flexión en el punto donde el cortante se anula.',
          en: 'Sizes beams against bending at the cross-section where shear force crosses zero.',
        },
        [
          {
            es: 'Carga puntual central: $M_{\\max} = P L / 4$.',
            en: 'Central point load: $M_{\\max} = P L / 4$.',
          },
          {
            es: 'Carga uniforme $q$: $M_{\\max} = q L^2 / 8$.',
            en: 'Uniformly distributed load $q$: $M_{\\max} = q L^2 / 8$.',
          },
          {
            es: 'Relación diferencial: $dM/dx = V(x)$.',
            en: 'Differential relation: $dM/dx = V(x)$.',
          },
        ],
        [
          {
            es: 'Viga de $L = 6\\text{ m}$ con $P = 8\\text{ kN}$ en el centro.',
            en: '$L = 6\\text{ m}$ beam with $P = 8\\text{ kN}$ at midspan.',
          },
          [
            {
              es: '$M_{\\max} = 8 \\cdot 6 / 4 = 12\\text{ kN}\\cdot\\text{m}$.',
              en: '$M_{\\max} = 8 \\cdot 6 / 4 = 12\\text{ kN}\\cdot\\text{m}$.',
            },
          ],
          { es: '$12\\text{ kN}\\cdot\\text{m}$', en: '$12\\text{ kN}\\cdot\\text{m}$' },
        ],
        {
          es: 'M_{\\max}(P) = \\frac{PL}{4} \\quad|\\quad M_{\\max}(q) = \\frac{qL^2}{8}',
          en: 'M_{\\max}(P) = \\frac{PL}{4} \\quad|\\quad M_{\\max}(q) = \\frac{qL^2}{8}',
        },
        'torque_lever',
        [
          {
            es: 'Al duplicar la luz $L$ en $M_{\\max} = q L^2 / 8$, el flector máximo:',
            en: 'Doubling span $L$ in $M_{\\max} = q L^2 / 8$ multiplies $M_{\\max}$ by:',
          },
          [
            { es: '$\\times 2$', en: '$\\times 2$' },
            { es: '$\\times 4$', en: '$\\times 4$' },
            { es: 'Igual', en: 'Unchanged' },
          ],
          1,
          { es: 'Crece cuadráticamente con $L^2$.', en: 'It scales quadratically with $L^2$.' },
        ],
        [
          {
            es: 'En el punto donde el cortante $V(x) = 0$, el momento flector $M(x)$ es:',
            en: 'Where shear $V(x) = 0$, the bending moment $M(x)$ is:',
          },
          [
            { es: 'Nulo', en: 'Zero' },
            { es: 'Extremo (máximo)', en: 'An extremum (maximum)' },
            { es: 'Infinito', en: 'Infinite' },
          ],
          1,
          { es: 'Allí la derivada $dM/dx = 0$.', en: 'Because the derivative $dM/dx = 0$ there.' },
        ],
      ],
      [
        'bach-i-5-3',
        { es: 'Engranajes y relación de transmisión', en: 'Gears & Transmission Ratio' },
        {
          es: 'Intercambia velocidad angular por par en cajas reductoras.',
          en: 'Trades angular speed for torque inside mechanical gearboxes.',
        },
        [
          {
            es: 'Relación de transmisión: $i = \\omega_1 / \\omega_2 = Z_2 / Z_1$.',
            en: 'Gear ratio: $i = \\omega_1 / \\omega_2 = Z_2 / Z_1$.',
          },
          {
            es: 'Tren compuesto: $i_{\\text{total}} = \\prod i_k$.',
            en: 'Compound gear train: $i_{\\text{total}} = \\prod i_k$.',
          },
          {
            es: 'Par de salida: $M_2 = M_1 \\cdot i \\cdot \\eta$.',
            en: 'Output torque: $M_2 = M_1 \\cdot i \\cdot \\eta$.',
          },
        ],
        [
          {
            es: 'Piñón $Z_1 = 15$ a $1200\\text{ rpm}$ engrana con $Z_2 = 45$.',
            en: 'Pinion $Z_1 = 15$ at $1200\\text{ rpm}$ meshes with $Z_2 = 45$.',
          },
          [
            {
              es: '$\\omega_2 = 1200 \\cdot (15/45) = 400\\text{ rpm}$.',
              en: '$\\omega_2 = 1200 \\cdot (15/45) = 400\\text{ rpm}$.',
            },
          ],
          { es: '$400\\text{ rpm}$', en: '$400\\text{ rpm}$' },
        ],
        {
          es: 'i = \\frac{\\omega_1}{\\omega_2} = \\frac{Z_2}{Z_1}',
          en: 'i = \\frac{\\omega_1}{\\omega_2} = \\frac{Z_2}{Z_1}',
        },
        'torque_lever',
        [
          {
            es: 'Un reductor ideal con $i = 4$ multiplica el par de salida por:',
            en: 'An ideal reducer with ratio $i = 4$ multiplies output torque by:',
          },
          [
            { es: '$4$', en: '$4$' },
            { es: '$0.25$', en: '$0.25$' },
            { es: '$1$', en: '$1$' },
          ],
          0,
          { es: 'Por conservación de potencia ($M_1\\omega_1 = M_2\\omega_2$).', en: 'By power conservation ($M_1\\omega_1 = M_2\\omega_2$).' },
        ],
        [
          {
            es: 'Dos ruedas dentadas exteriores engranadas giran en:',
            en: 'Two externally meshing spur gears rotate in:',
          },
          [
            { es: 'Igual sentido', en: 'The same direction' },
            { es: 'Sentidos opuestos', en: 'Opposite directions' },
            { es: 'Quedan fijas', en: 'Locked position' },
          ],
          1,
          { es: 'Cada engranaje exterior invierte el sentido de giro.', en: 'External meshing reverses the direction of rotation.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t6',
    { es: 'Bach · Fluidos', en: 'High School · Fluid Power' },
    {
      es: '6. Neumática, Hidráulica, Pascal y Bernoulli',
      en: '6. Pneumatics, Hydraulics, Pascal & Bernoulli',
    },
    {
      es: 'Prensa hidráulica, cilindros neumáticos, caudal y conservación de energía en fluidos.',
      en: 'Hydraulic press, pneumatic cylinders, flow rate, and energy conservation in fluids.',
    },
    'thermo',
    [
      [
        'bach-i-6-1',
        { es: 'Principio de Pascal y caudal', en: 'Pascal’s Principle & Flow Rate' },
        {
          es: 'Multiplica fuerzas con la relación de áreas manteniendo igual presión.',
          en: 'Multiplies force via area ratio while keeping pressure uniform throughout the fluid.',
        },
        [
          {
            es: 'Prensa hidráulica: $F_1 / S_1 = F_2 / S_2$.',
            en: 'Hydraulic press: $F_1 / S_1 = F_2 / S_2$.',
          },
          {
            es: 'Caudal volumétrico: $Q = S \\cdot v$ ($\\text{m}^3/\\text{s}$).',
            en: 'Volumetric flow rate: $Q = S \\cdot v$ ($\\text{m}^3/\\text{s}$).',
          },
          {
            es: 'Conversión de presión: $1\\text{ bar} = 10^5\\text{ Pa}$.',
            en: 'Pressure conversion: $1\\text{ bar} = 10^5\\text{ Pa}$.',
          },
        ],
        [
          {
            es: '$S_1 = 5\\text{ cm}^2$, $S_2 = 200\\text{ cm}^2$, $F_1 = 50\\text{ N}$.',
            en: '$S_1 = 5\\text{ cm}^2$, $S_2 = 200\\text{ cm}^2$, $F_1 = 50\\text{ N}$.',
          },
          [
            {
              es: '$F_2 = 50 \\cdot (200/5) = 2000\\text{ N}$.',
              en: '$F_2 = 50 \\cdot (200/5) = 2000\\text{ N}$.',
            },
          ],
          { es: '$2\\,000\\text{ N}$', en: '$2\\,000\\text{ N}$' },
        ],
        {
          es: '\\frac{F_1}{S_1} = \\frac{F_2}{S_2} \\quad|\\quad Q = S\\cdot v',
          en: '\\frac{F_1}{S_1} = \\frac{F_2}{S_2} \\quad|\\quad Q = S\\cdot v',
        },
        'gas_piston',
        [
          {
            es: 'Duplicar el diámetro del émbolo grande multiplica la fuerza por:',
            en: 'Doubling the output piston diameter multiplies the force by:',
          },
          [
            { es: '$2$', en: '$2$' },
            { es: '$4$', en: '$4$' },
            { es: '$0.5$', en: '$0.5$' },
          ],
          1,
          { es: 'El área crece con el cuadrado del diámetro ($S \\propto D^2$).', en: 'Cross-sectional area scales with $D^2$.' },
        ],
        [
          {
            es: 'Con $S = 0.02\\text{ m}^2$ y $v = 3\\text{ m/s}$, el caudal $Q$ vale:',
            en: 'With $S = 0.02\\text{ m}^2$ and $v = 3\\text{ m/s}$, flow rate $Q$ equals:',
          },
          [
            { es: '$0.06\\text{ m}^3/\\text{s}$', en: '$0.06\\text{ m}^3/\\text{s}$' },
            { es: '$150\\text{ m}^3/\\text{s}$', en: '$150\\text{ m}^3/\\text{s}$' },
            { es: '$0.006\\text{ m}^3/\\text{s}$', en: '$0.006\\text{ m}^3/\\text{s}$' },
          ],
          0,
          { es: '$0.02 \\times 3 = 0.06\\text{ m}^3/\\text{s}$.', en: '$0.02 \\times 3 = 0.06\\text{ m}^3/\\text{s}$.' },
        ],
      ],
      [
        'bach-i-6-2',
        { es: 'Cilindros neumáticos de doble efecto', en: 'Double-Acting Pneumatic Cylinders' },
        {
          es: 'El vástago reduce el área efectiva durante la carrera de retroceso.',
          en: 'The piston rod reduces the effective area during the return stroke.',
        },
        [
          {
            es: 'Fuerza de avance: $F_{\\text{av}} = P \\cdot \\frac{\\pi D^2}{4}$.',
            en: 'Extension force: $F_{\\text{ext}} = P \\cdot \\frac{\\pi D^2}{4}$.',
          },
          {
            es: 'Fuerza de retroceso: $F_{\\text{ret}} = P \\cdot \\frac{\\pi(D^2 - d^2)}{4}$.',
            en: 'Retraction force: $F_{\\text{ret}} = P \\cdot \\frac{\\pi(D^2 - d^2)}{4}$.',
          },
          {
            es: 'Una válvula $5/2$ gobierna ambos sentidos del cilindro.',
            en: 'A $5/2$ directional valve controls both strokes of the cylinder.',
          },
        ],
        [
          {
            es: 'Presión $P = 6\\text{ bar}$ sobre área $S = 0.002\\text{ m}^2$.',
            en: 'Pressure $P = 6\\text{ bar}$ acting on $S = 0.002\\text{ m}^2$.',
          },
          [
            {
              es: '$F = 6 \\times 10^5 \\cdot 0.002 = 1200\\text{ N}$.',
              en: '$F = 6 \\times 10^5 \\cdot 0.002 = 1200\\text{ N}$.',
            },
          ],
          { es: '$1\\,200\\text{ N}$', en: '$1\\,200\\text{ N}$' },
        ],
        {
          es: 'F_{\\text{av}} = P\\frac{\\pi D^2}{4} \\quad|\\quad F_{\\text{ret}} = P\\frac{\\pi(D^2 - d^2)}{4}',
          en: 'F_{\\text{ext}} = P\\frac{\\pi D^2}{4} \\quad|\\quad F_{\\text{ret}} = P\\frac{\\pi(D^2 - d^2)}{4}',
        },
        'gas_piston',
        [
          { es: '$F_{\\text{ret}} < F_{\\text{av}}$ porque:', en: '$F_{\\text{ret}} < F_{\\text{ext}}$ because:' },
          [
            { es: 'El vástago resta área útil', en: 'The rod subtracts effective area' },
            { es: '$P$ es negativa', en: '$P$ is negative' },
            { es: 'Por la gravedad', en: 'Due to gravity' },
          ],
          0,
          { es: 'La presión actúa sobre una corona circular menor.', en: 'Pressure pushes against a smaller annular ring area.' },
        ],
        [
          { es: 'Válvula típica para controlar un cilindro de doble efecto:', en: 'Typical valve used to control a double-acting cylinder:' },
          [
            { es: '5/2 o 4/2', en: '5/2 or 4/2' },
            { es: '2/2', en: '2/2' },
            { es: 'Diodo LED', en: 'LED diode' },
          ],
          0,
          { es: 'Alterna alimentación de aire y escape entre las dos cámaras.', en: 'Alternates pressurized air and exhaust between both chambers.' },
        ],
      ],
      [
        'bach-i-6-3',
        { es: 'Continuidad y efecto Venturi (Bernoulli)', en: 'Continuity & Venturi Effect (Bernoulli)' },
        {
          es: 'Estrechar una conducción acelera el fluido y baja su presión estática.',
          en: 'Narrowing a pipe speeds up the fluid and drops its static pressure.',
        },
        [
          {
            es: 'Ecuación de continuidad: $S_1 v_1 = S_2 v_2$.',
            en: 'Continuity equation: $S_1 v_1 = S_2 v_2$.',
          },
          {
            es: 'Bernoulli: $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}$.',
            en: 'Bernoulli: $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$.',
          },
          {
            es: 'Se aplica en carburadores, pulverizadores y perfiles alares.',
            en: 'Used in carburetors, atomizers, and aircraft wings.',
          },
        ],
        [
          {
            es: 'Si $v_1 = 2\\text{ m/s}$ y $S_2 = S_1 / 3$, halla $v_2$.',
            en: 'If $v_1 = 2\\text{ m/s}$ and $S_2 = S_1 / 3$, find $v_2$.',
          },
          [
            {
              es: '$v_2 = 2 \\cdot 3 = 6\\text{ m/s}$.',
              en: '$v_2 = 2 \\cdot 3 = 6\\text{ m/s}$.',
            },
          ],
          { es: '$6\\text{ m/s}$', en: '$6\\text{ m/s}$' },
        ],
        {
          es: 'S_1 v_1 = S_2 v_2 \\quad|\\quad P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}',
          en: 'S_1 v_1 = S_2 v_2 \\quad|\\quad P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}',
        },
        'gas_piston',
        [
          {
            es: 'En un estrechamiento horizontal, la presión estática $P$:',
            en: 'Inside a horizontal constriction, static pressure $P$:',
          },
          [
            { es: 'Sube', en: 'Rises' },
            { es: 'Baja', en: 'Drops' },
            { es: 'Igual', en: 'Stays constant' },
          ],
          1,
          { es: 'Aumenta la energía cinética $\\frac{1}{2}\\rho v^2$, así que cae $P$.', en: 'Kinetic energy $\\frac{1}{2}\\rho v^2$ rises, so static pressure $P$ drops.' },
        ],
        [
          {
            es: '$S_1 v_1 = S_2 v_2$ expresa la conservación de:',
            en: '$S_1 v_1 = S_2 v_2$ expresses conservation of:',
          },
          [
            { es: 'Masa', en: 'Mass' },
            { es: 'Carga', en: 'Charge' },
            { es: 'Calor', en: 'Heat' },
          ],
          0,
          { es: 'El caudal másico se mantiene constante en flujo incompresible.', en: 'Mass flow rate remains constant for incompressible steady flow.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t7',
    { es: 'Bach · Control', en: 'High School · Control Systems' },
    {
      es: '7. Sistemas de Control, Bloques y PID',
      en: '7. Control Systems, Block Diagrams & PID',
    },
    {
      es: 'Lazo abierto vs cerrado, álgebra de bloques y reguladores industriales PID.',
      en: 'Open-loop vs closed-loop control, block-diagram algebra, and industrial PID controllers.',
    },
    'circuits',
    [
      [
        'bach-i-7-1',
        { es: 'Lazo abierto vs lazo cerrado', en: 'Open-Loop vs Closed-Loop Control' },
        {
          es: 'La realimentación corrige errores midiendo continuamente la salida.',
          en: 'Feedback corrects errors by continuously measuring the actual output.',
        },
        [
          {
            es: 'Lazo abierto: no mide ni realimenta la salida.',
            en: 'Open loop: no output sensor or feedback path.',
          },
          {
            es: 'Lazo cerrado: calcula el error $e = \\text{consigna} - \\text{salida}$.',
            en: 'Closed loop: computes error $e = \\text{setpoint} - \\text{output}$.',
          },
          {
            es: 'Aporta robustez frente a perturbaciones externas.',
            en: 'Provides robustness against external disturbances.',
          },
        ],
        [
          {
            es: 'Clasifica un termostato doméstico.',
            en: 'Classify a home heating thermostat.',
          },
          [
            {
              es: 'Mide la temperatura $T$ y actúa sobre la caldera $\\Rightarrow$ lazo cerrado.',
              en: 'Measures temperature $T$ and regulates the boiler $\\Rightarrow$ closed loop.',
            },
          ],
          { es: 'Lazo cerrado', en: 'Closed loop' },
        ],
        {
          es: 'e(t) = r(t) - b(t)',
          en: 'e(t) = r(t) - b(t)',
        },
        'ohm_slider',
        [
          {
            es: 'Elemento exclusivo del lazo cerrado:',
            en: 'Component exclusive to closed-loop control:',
          },
          [
            { es: 'Sensor y realimentación', en: 'Sensor and feedback path' },
            { es: 'Enchufe', en: 'Power plug' },
            { es: 'Carcasa', en: 'Enclosure' },
          ],
          0,
          { es: 'Mide y compara la salida con la consigna.', en: 'Measures and compares output against the setpoint.' },
        ],
        [
          {
            es: 'Un semáforo gobernado por temporizador fijo es de:',
            en: 'A traffic light driven solely by a fixed timer is:',
          },
          [
            { es: 'Lazo abierto', en: 'Open loop' },
            { es: 'Lazo cerrado', en: 'Closed loop' },
            { es: 'PID', en: 'PID' },
          ],
          0,
          { es: 'No mide el tráfico real en la vía.', en: 'It does not measure actual traffic flow.' },
        ],
      ],
      [
        'bach-i-7-2',
        { es: 'Álgebra de bloques y transferencia', en: 'Block Algebra & Transfer Function' },
        {
          es: 'Simplifica sistemas de control a una única función $M = Y/X$.',
          en: 'Simplifies control architectures into a single closed-loop function $M = Y/X$.',
        },
        [
          {
            es: 'Serie: $G_1 \\cdot G_2$; Paralelo: $G_1 + G_2$.',
            en: 'Series: $G_1 \\cdot G_2$; Parallel: $G_1 + G_2$.',
          },
          {
            es: 'Realimentación negativa: $M = \\frac{G}{1 + GH}$.',
            en: 'Negative feedback: $M = \\frac{G}{1 + GH}$.',
          },
          {
            es: 'Realimentación positiva: $M = \\frac{G}{1 - GH}$.',
            en: 'Positive feedback: $M = \\frac{G}{1 - GH}$.',
          },
        ],
        [
          {
            es: 'Si $G = 10$ con realimentación negativa $H = 0.4$, halla $M$.',
            en: 'Given $G = 10$ and negative feedback $H = 0.4$, find $M$.',
          },
          [
            {
              es: '$M = 10 / (1 + 10 \\cdot 0.4) = 10 / 5 = 2$.',
              en: '$M = 10 / (1 + 10 \\cdot 0.4) = 10 / 5 = 2$.',
            },
          ],
          { es: '$M = 2$', en: '$M = 2$' },
        ],
        {
          es: 'M = \\frac{G}{1 + G\\cdot H}',
          en: 'M = \\frac{G}{1 + G\\cdot H}',
        },
        'ohm_slider',
        [
          {
            es: 'Con $G = 4$ y $H = 1$ (realimentación negativa), $M$ vale:',
            en: 'With $G = 4$ and $H = 1$ (negative feedback), $M$ equals:',
          },
          [
            { es: '$0.8$', en: '$0.8$' },
            { es: '$1.33$', en: '$1.33$' },
            { es: '$5$', en: '$5$' },
          ],
          0,
          { es: '$4 / (1 + 4) = 4/5 = 0.8$.', en: '$4 / (1 + 4) = 4/5 = 0.8$.' },
        ],
        [
          { es: 'Dos bloques conectados en serie equivalen a:', en: 'Two blocks connected in series combine as:' },
          [
            { es: '$G_1 + G_2$', en: '$G_1 + G_2$' },
            { es: '$G_1 \\cdot G_2$', en: '$G_1 \\cdot G_2$' },
            { es: '$G_1 / G_2$', en: '$G_1 / G_2$' },
          ],
          1,
          { es: 'Se multiplican en cascada.', en: 'Cascaded blocks multiply together.' },
        ],
      ],
      [
        'bach-i-7-3',
        { es: 'Controlador PID y sensores', en: 'PID Controller & Industrial Sensors' },
        {
          es: 'Combina acción Proporcional, Integral y Derivativa para lograr una respuesta óptima.',
          en: 'Combines Proportional, Integral, and Derivative actions for optimal dynamic response.',
        },
        [
          {
            es: 'P acelera la respuesta inicial proporcionalmente al error.',
            en: 'P speeds up initial response in proportion to error.',
          },
          {
            es: 'I elimina el error en régimen permanente.',
            en: 'I eliminates steady-state error.',
          },
          {
            es: 'D frena sobreoscilaciones anticipando la pendiente del error.',
            en: 'D damps overshoot by responding to the error slope.',
          },
        ],
        [
          {
            es: '¿Qué acción anula el error estacionario?',
            en: 'Which control action eliminates steady-state error?',
          },
          [
            {
              es: 'La acción Integral (I), al acumular el error en el tiempo.',
              en: 'Integral action (I), by integrating residual error over time.',
            },
          ],
          { es: 'Integral (I)', en: 'Integral (I)' },
        ],
        {
          es: 'u(t) = K_p e(t) + K_i\\int e(t)\\,dt + K_d\\frac{de}{dt}',
          en: 'u(t) = K_p e(t) + K_i\\int e(t)\\,dt + K_d\\frac{de}{dt}',
        },
        'wave_phasor',
        [
          {
            es: 'Amortigua cambios bruscos y sobreoscilaciones:',
            en: 'Damps sudden changes and overshoot:',
          },
          [
            { es: 'P', en: 'P' },
            { es: 'I', en: 'I' },
            { es: 'D (Derivativo)', en: 'D (Derivative)' },
          ],
          2,
          { es: 'Anticipa la tendencia midiendo $de/dt$.', en: 'Anticipates trend by tracking $de/dt$.' },
        ],
        [
          { es: 'Una sonda PT100 mide:', en: 'A PT100 probe measures:' },
          [
            { es: 'Temperatura', en: 'Temperature' },
            { es: 'Presión', en: 'Pressure' },
            { es: 'Flujo', en: 'Flow' },
          ],
          0,
          { es: 'Termorresistencia de platino ($100\\,\\Omega$ a $0\\,^\\circ\\text{C}$).', en: 'Platinum resistance thermometer ($100\\,\\Omega$ at $0\\,^\\circ\\text{C}$).' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t8',
    { es: 'Bach · Corriente Alterna', en: 'High School · AC Systems' },
    {
      es: '8. CA Monofásica, Impedancia, Potencia y Motores',
      en: '8. Single-Phase AC, Impedance, Power & Motors',
    },
    {
      es: 'Fasores RLC, triángulo de potencias ($P, Q, S$), $\\cos\\varphi$ y máquinas eléctricas.',
      en: 'RLC phasors, power triangle ($P, Q, S$), $\\cos\\varphi$, and electric motors.',
    },
    'circuits',
    [
      [
        'bach-i-8-1',
        { es: 'Valores eficaces e impedancia RLC', en: 'RMS Values & RLC Impedance' },
        {
          es: 'Combina resistencia y reactancias inductiva/capacitiva en corriente alterna.',
          en: 'Combines resistance with inductive and capacitive reactance in AC circuits.',
        },
        [
          {
            es: '$V_{\\text{ef}} = V_{\\max} / \\sqrt{2}$.',
            en: '$V_{\\text{rms}} = V_{\\max} / \\sqrt{2}$.',
          },
          {
            es: '$X_L = \\omega L$ y $X_C = 1 / (\\omega C)$.',
            en: '$X_L = \\omega L$ and $X_C = 1 / (\\omega C)$.',
          },
          {
            es: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}$.',
            en: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}$.',
          },
        ],
        [
          {
            es: '$R = 3\\,\\Omega$, $X_L = 4\\,\\Omega$ conectados a $230\\text{ V}_{\\text{ef}}$.',
            en: '$R = 3\\,\\Omega$, $X_L = 4\\,\\Omega$ connected across $230\\text{ V}_{\\text{rms}}$.',
          },
          [
            {
              es: '$Z = \\sqrt{3^2 + 4^2} = 5\\,\\Omega \\Rightarrow I_{\\text{ef}} = 230 / 5 = 46\\text{ A}$.',
              en: '$Z = \\sqrt{3^2 + 4^2} = 5\\,\\Omega \\Rightarrow I_{\\text{rms}} = 230 / 5 = 46\\text{ A}$.',
            },
          ],
          { es: '$Z = 5\\,\\Omega,\\; I = 46\\text{ A}$', en: '$Z = 5\\,\\Omega,\\; I = 46\\text{ A}$' },
        ],
        {
          es: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}',
          en: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}',
        },
        'wave_phasor',
        [
          { es: 'La resonancia en un circuito RLC ocurre cuando:', en: 'Resonance in a series RLC circuit occurs when:' },
          [
            { es: '$X_L = X_C$', en: '$X_L = X_C$' },
            { es: '$R = 0$', en: '$R = 0$' },
            { es: '$\\omega = 0$', en: '$\\omega = 0$' },
          ],
          0,
          { es: 'Se cancelan las reactancias y la impedancia es mínima ($Z = R$).', en: 'Reactances cancel, leaving minimum impedance $Z = R$.' },
        ],
        [
          {
            es: 'Si $V_{\\max} = 100\\sqrt{2}\\text{ V}$, entonces $V_{\\text{ef}}$ vale:',
            en: 'If $V_{\\max} = 100\\sqrt{2}\\text{ V}$, then $V_{\\text{rms}}$ equals:',
          },
          [
            { es: '$100\\text{ V}$', en: '$100\\text{ V}$' },
            { es: '$200\\text{ V}$', en: '$200\\text{ V}$' },
            { es: '$50\\text{ V}$', en: '$50\\text{ V}$' },
          ],
          0,
          { es: 'Se divide la amplitud pico entre $\\sqrt{2}$.', en: 'Divide peak amplitude by $\\sqrt{2}$.' },
        ],
      ],
      [
        'bach-i-8-2',
        { es: 'Triángulo de potencias y corrección de cos φ', en: 'Power Triangle & Power-Factor Correction' },
        {
          es: 'Reduce la corriente reactiva instalando baterías de condensadores.',
          en: 'Reduces reactive current by installing capacitor banks in parallel.',
        },
        [
          {
            es: '$P = V I \\cos\\varphi\\;(\\text{W})$, $Q = V I \\sin\\varphi\\;(\\text{var})$, $S = V I\\;(\\text{VA})$.',
            en: '$P = V I \\cos\\varphi\\;(\\text{W})$, $Q = V I \\sin\\varphi\\;(\\text{var})$, $S = V I\\;(\\text{VA})$.',
          },
          {
            es: '$S^2 = P^2 + Q^2$.',
            en: '$S^2 = P^2 + Q^2$.',
          },
          {
            es: 'Los condensadores compensan la potencia reactiva $Q$ inductiva.',
            en: 'Capacitors offset lagging inductive reactive power $Q$.',
          },
        ],
        [
          {
            es: '$P = 8\\text{ kW}$, $Q = 6\\text{ kvar}$. Halla $S$ y $\\cos\\varphi$.',
            en: '$P = 8\\text{ kW}$, $Q = 6\\text{ kvar}$. Find $S$ and $\\cos\\varphi$.',
          },
          [
            {
              es: '$S = \\sqrt{8^2 + 6^2} = 10\\text{ kVA}$ y $\\cos\\varphi = 8/10 = 0.8$.',
              en: '$S = \\sqrt{8^2 + 6^2} = 10\\text{ kVA}$ and $\\cos\\varphi = 8/10 = 0.8$.',
            },
          ],
          { es: '$10\\text{ kVA},\\; \\cos\\varphi = 0.8$', en: '$10\\text{ kVA},\\; \\cos\\varphi = 0.8$' },
        ],
        {
          es: 'S = \\sqrt{P^2 + Q^2} \\quad|\\quad \\cos\\varphi = \\frac{P}{S}',
          en: 'S = \\sqrt{P^2 + Q^2} \\quad|\\quad \\cos\\varphi = \\frac{P}{S}',
        },
        'ohm_slider',
        [
          {
            es: 'Para corregir un factor de potencia inductivo bajo se conectan:',
            en: 'To correct a low lagging (inductive) power factor, engineers install:',
          },
          [
            { es: 'Condensadores', en: 'Capacitor banks' },
            { es: 'Bobinas', en: 'Inductors' },
            { es: 'Fusibles', en: 'Fuses' },
          ],
          0,
          { es: 'Aportan potencia reactiva capacitiva negativa.', en: 'Capacitors supply opposite reactive power.' },
        ],
        [
          { es: 'Unidad de la potencia aparente $S$:', en: 'Unit of apparent power $S$:' },
          [
            { es: 'W', en: 'W' },
            { es: 'VA', en: 'VA' },
            { es: 'J', en: 'J' },
          ],
          1,
          { es: 'Voltiamperios (VA).', en: 'Volt-amperes (VA).' },
        ],
      ],
      [
        'bach-i-8-3',
        { es: 'Motores CC y asíncronos trifásicos', en: 'DC Motors & Three-Phase Induction Motors' },
        {
          es: 'Velocidad síncrona $n_s = 60f/p$ y deslizamiento en motores de inducción.',
          en: 'Synchronous speed $n_s = 60f/p$ and rotor slip in induction machines.',
        },
        [
          {
            es: 'Motor CC: $U = E\' + I \\cdot R_i$.',
            en: 'DC motor: $U = E\' + I \\cdot R_i$.',
          },
          {
            es: 'Velocidad síncrona: $n_s = 60 \\cdot f / p$ (rpm).',
            en: 'Synchronous speed: $n_s = 60 \\cdot f / p$ (rpm).',
          },
          {
            es: 'Deslizamiento: $s = (n_s - n) / n_s$.',
            en: 'Rotor slip: $s = (n_s - n) / n_s$.',
          },
        ],
        [
          {
            es: 'Motor a $50\\text{ Hz}$, $p = 2$ pares de polos y $n = 1440\\text{ rpm}$.',
            en: 'Motor at $50\\text{ Hz}$, $p = 2$ pole pairs, running at $n = 1440\\text{ rpm}$.',
          },
          [
            {
              es: '$n_s = 60 \\cdot 50 / 2 = 1500\\text{ rpm}$; $s = 60 / 1500 = 4\\%$.',
              en: '$n_s = 60 \\cdot 50 / 2 = 1500\\text{ rpm}$; $s = 60 / 1500 = 4\\%$.',
            },
          ],
          { es: '$n_s = 1500\\text{ rpm},\\; s = 4\\%$', en: '$n_s = 1500\\text{ rpm},\\; s = 4\\%$' },
        ],
        {
          es: 'n_s = \\frac{60 f}{p} \\quad|\\quad s = \\frac{n_s - n}{n_s}',
          en: 'n_s = \\frac{60 f}{p} \\quad|\\quad s = \\frac{n_s - n}{n_s}',
        },
        'ohm_slider',
        [
          {
            es: 'Velocidad síncrona $n_s$ a $50\\text{ Hz}$ con $1$ par de polos:',
            en: 'Synchronous speed $n_s$ at $50\\text{ Hz}$ with $1$ pole pair:',
          },
          [
            { es: '$1500\\text{ rpm}$', en: '$1500\\text{ rpm}$' },
            { es: '$3000\\text{ rpm}$', en: '$3000\\text{ rpm}$' },
            { es: '$1000\\text{ rpm}$', en: '$1000\\text{ rpm}$' },
          ],
          1,
          { es: '$60 \\cdot 50 / 1 = 3000\\text{ rpm}$.', en: '$60 \\cdot 50 / 1 = 3000\\text{ rpm}$.' },
        ],
        [
          {
            es: 'Si el deslizamiento es $s = 0$ en un motor asíncrono, el par desarrollado es:',
            en: 'If slip $s = 0$ in an induction motor, the electromagnetic torque is:',
          },
          [
            { es: 'Máximo', en: 'Maximum' },
            { es: 'Cero', en: 'Zero' },
            { es: 'Infinito', en: 'Infinite' },
          ],
          1,
          { es: 'Sin velocidad relativa no se induce corriente en el rotor.', en: 'Without relative motion, no current is induced in the rotor.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t9',
    { es: 'Bach · Electrónica', en: 'High School · Analog Electronics' },
    {
      es: '9. Diodos, Transistores BJT y Amplificadores Operacionales',
      en: '9. Diodes, BJT Transistors & Op-Amps',
    },
    {
      es: 'Rectificación, LED, polarización del transistor y circuitos con AO ideal.',
      en: 'Rectification, LEDs, transistor biasing, and ideal operational-amplifier circuits.',
    },
    'circuits',
    [
      [
        'bach-i-9-1',
        { es: 'Diodos, LED y rectificadores', en: 'Diodes, LEDs & Rectifiers' },
        {
          es: 'Conducción unidireccional con barrera de potencial $\\approx 0.7\\text{ V}$ en silicio.',
          en: 'Unidirectional conduction with a $\\approx 0.7\\text{ V}$ barrier in silicon.',
        },
        [
          {
            es: '$R_{\\text{LED}} = (V_{cc} - V_{\\text{LED}}) / I_{\\text{LED}}$.',
            en: '$R_{\\text{LED}} = (V_{cc} - V_{\\text{LED}}) / I_{\\text{LED}}$.',
          },
          {
            es: 'El puente de Graetz rectifica onda completa.',
            en: 'A Graetz diode bridge performs full-wave rectification.',
          },
          {
            es: 'El condensador de filtro suaviza el rizado de tensión.',
            en: 'A filter capacitor smooths output voltage ripple.',
          },
        ],
        [
          {
            es: 'LED ($2\\text{ V}, 20\\text{ mA}$) conectado a pila de $9\\text{ V}$.',
            en: 'LED ($2\\text{ V}, 20\\text{ mA}$) powered by a $9\\text{ V}$ battery.',
          },
          [
            {
              es: '$R = (9 - 2) / 0.02 = 350\\,\\Omega$.',
              en: '$R = (9 - 2) / 0.02 = 350\\,\\Omega$.',
            },
          ],
          { es: '$R = 350\\,\\Omega$', en: '$R = 350\\,\\Omega$' },
        ],
        {
          es: 'R_{\\text{LED}} = \\frac{V_{cc} - V_{\\text{LED}}}{I_{\\text{LED}}}',
          en: 'R_{\\text{LED}} = \\frac{V_{cc} - V_{\\text{LED}}}{I_{\\text{LED}}}',
        },
        'ohm_slider',
        [
          {
            es: 'Conectar un LED directamente sin resistencia a $9\\text{ V}$ provoca que:',
            en: 'Connecting an LED straight to $9\\text{ V}$ without a resistor causes:',
          },
          [
            { es: 'Brille normal', en: 'Normal brightness' },
            { es: 'Se queme', en: 'Burnout from overcurrent' },
            { es: 'No encienda', en: 'Fail to turn on' },
          ],
          1,
          { es: 'Circula una sobrecorriente destructiva.', en: 'Excessive current destroys the junction.' },
        ],
        [
          { es: 'Caída directa típica de un diodo de silicio:', en: 'Typical forward drop of a silicon diode:' },
          [
            { es: '$0.7\\text{ V}$', en: '$0.7\\text{ V}$' },
            { es: '$5\\text{ V}$', en: '$5\\text{ V}$' },
            { es: '$12\\text{ V}$', en: '$12\\text{ V}$' },
          ],
          0,
          { es: 'Barrera estándar de una unión PN de silicio.', en: 'Standard silicon PN-junction barrier.' },
        ],
      ],
      [
        'bach-i-9-2',
        { es: 'Transistor bipolar (BJT)', en: 'Bipolar Junction Transistor (BJT)' },
        {
          es: 'Amplifica corriente ($I_C = \\beta \\cdot I_B$) o conmuta entre corte y saturación.',
          en: 'Amplifies current ($I_C = \\beta \\cdot I_B$) or switches between cutoff and saturation.',
        },
        [
          {
            es: 'Corte: $I_B = 0 \\Rightarrow I_C = 0$ (interruptor abierto).',
            en: 'Cutoff: $I_B = 0 \\Rightarrow I_C = 0$ (open switch).',
          },
          {
            es: 'Zona activa: $I_C = \\beta \\cdot I_B$.',
            en: 'Active region: $I_C = \\beta \\cdot I_B$.',
          },
          {
            es: 'Saturación: interruptor cerrado ($V_{CE} \\approx 0.2\\text{ V}$).',
            en: 'Saturation: closed switch ($V_{CE} \\approx 0.2\\text{ V}$).',
          },
        ],
        [
          {
            es: '$\\beta = 100$ e $I_B = 0.2\\text{ mA}$ en zona activa.',
            en: '$\\beta = 100$ and $I_B = 0.2\\text{ mA}$ in the active region.',
          },
          [
            {
              es: '$I_C = 100 \\cdot 0.2 = 20\\text{ mA}$, $I_E = 20.2\\text{ mA}$.',
              en: '$I_C = 100 \\cdot 0.2 = 20\\text{ mA}$, $I_E = 20.2\\text{ mA}$.',
            },
          ],
          { es: '$I_C = 20\\text{ mA}$', en: '$I_C = 20\\text{ mA}$' },
        ],
        {
          es: 'I_C = \\beta\\,I_B \\quad|\\quad I_E = I_C + I_B',
          en: 'I_C = \\beta\\,I_B \\quad|\\quad I_E = I_C + I_B',
        },
        'ohm_slider',
        [
          {
            es: 'Para funcionar como interruptor cerrado, el BJT opera en:',
            en: 'To act as a closed switch, the BJT operates in:',
          },
          [
            { es: 'Corte', en: 'Cutoff' },
            { es: 'Saturación', en: 'Saturation' },
            { es: 'Ruptura', en: 'Breakdown' },
          ],
          1,
          { es: 'Máxima conducción con $V_{CE}$ mínimo.', en: 'Maximum conduction with minimal $V_{CE}$.' },
        ],
        [
          {
            es: 'Si $\\beta = 150$ e $I_C = 30\\text{ mA}$, entonces $I_B$ vale:',
            en: 'If $\\beta = 150$ and $I_C = 30\\text{ mA}$, then $I_B$ equals:',
          },
          [
            { es: '$0.2\\text{ mA}$', en: '$0.2\\text{ mA}$' },
            { es: '$4.5\\text{ A}$', en: '$4.5\\text{ A}$' },
            { es: '$5\\text{ mA}$', en: '$5\\text{ mA}$' },
          ],
          0,
          { es: '$30 / 150 = 0.2\\text{ mA}$.', en: '$30 / 150 = 0.2\\text{ mA}$.' },
        ],
      ],
      [
        'bach-i-9-3',
        { es: 'Amplificador Operacional (AO) ideal', en: 'Ideal Operational Amplifier (Op-Amp)' },
        {
          es: 'La realimentación negativa impone $V^+ = V^-$ con corriente de entrada nula.',
          en: 'Negative feedback enforces $V^+ = V^-$ with zero input bias current.',
        },
        [
          {
            es: 'Configuración inversora: $G = -R_f / R_1$.',
            en: 'Inverting gain: $G = -R_f / R_1$.',
          },
          {
            es: 'Configuración no inversora: $G = 1 + R_f / R_1$.',
            en: 'Non-inverting gain: $G = 1 + R_f / R_1$.',
          },
          {
            es: 'Seguidor de tensión (buffer): $G = 1$.',
            en: 'Voltage follower (buffer): $G = 1$.',
          },
        ],
        [
          {
            es: 'Inversor con $R_1 = 1\\text{ k}\\Omega$, $R_f = 10\\text{ k}\\Omega$, $V_i = 0.5\\text{ V}$.',
            en: 'Inverting amplifier with $R_1 = 1\\text{ k}\\Omega$, $R_f = 10\\text{ k}\\Omega$, $V_i = 0.5\\text{ V}$.',
          },
          [
            {
              es: '$V_o = -10 \\cdot 0.5 = -5\\text{ V}$.',
              en: '$V_o = -10 \\cdot 0.5 = -5\\text{ V}$.',
            },
          ],
          { es: '$V_o = -5\\text{ V}$', en: '$V_o = -5\\text{ V}$' },
        ],
        {
          es: 'G_{\\text{inv}} = -\\frac{R_f}{R_1} \\quad|\\quad G_{\\text{no inv}} = 1 + \\frac{R_f}{R_1}',
          en: 'G_{\\text{inv}} = -\\frac{R_f}{R_1} \\quad|\\quad G_{\\text{non-inv}} = 1 + \\frac{R_f}{R_1}',
        },
        'ohm_slider',
        [
          {
            es: 'Amplificador no inversor con $R_f = 9\\text{ k}\\Omega$ y $R_1 = 1\\text{ k}\\Omega$ tiene ganancia $G =$',
            en: 'Non-inverting amplifier with $R_f = 9\\text{ k}\\Omega$ and $R_1 = 1\\text{ k}\\Omega$ has gain $G =$',
          },
          [
            { es: '$-9$', en: '$-9$' },
            { es: '$+10$', en: '$+10$' },
            { es: '$+9$', en: '$+9$' },
          ],
          1,
          { es: '$1 + 9/1 = +10$.', en: '$1 + 9/1 = +10$.' },
        ],
        [
          {
            es: 'Corriente que entra por los terminales de un AO ideal:',
            en: 'Current entering the input terminals of an ideal op-amp:',
          },
          [
            { es: 'Infinita', en: 'Infinite' },
            { es: '$0\\text{ A}$', en: '$0\\text{ A}$' },
            { es: '$1\\text{ A}$', en: '$1\\text{ A}$' },
          ],
          1,
          { es: 'Impedancia de entrada infinita implica corriente nula.', en: 'Infinite input impedance means zero input current.' },
        ],
      ],
    ],
  ],
  [
    'bach-i-t10',
    { es: 'Bach · Energías', en: 'High School · Renewable Energy' },
    {
      es: '10. Renovables: Fotovoltaica, Eólica (Betz) e Hidráulica',
      en: '10. Renewables: Solar PV, Wind (Betz Limit) & Hydroelectric',
    },
    {
      es: 'Dimensionamiento solar, potencia eólica $v^3$, límite de Betz y centrales reversibles.',
      en: 'Solar array sizing, cubic wind power $v^3$, Betz limit, and pumped-storage hydropower.',
    },
    'thermo',
    [
      [
        'bach-i-10-1',
        { es: 'Energía solar fotovoltaica', en: 'Solar Photovoltaic Energy' },
        {
          es: 'Estima potencia pico y generación diaria mediante Horas de Sol Pico.',
          en: 'Estimates peak power and daily generation using Peak Sun Hours (PSH).',
        },
        [
          {
            es: 'Potencia eléctrica: $P_{\\text{el}} = \\eta \\cdot I_{\\text{solar}} \\cdot S$.',
            en: 'Electrical power: $P_{\\text{el}} = \\eta \\cdot I_{\\text{solar}} \\cdot S$.',
          },
          {
            es: 'Energía diaria: $E_{\\text{día}} = P_{\\text{pico}} \\cdot \\text{HSP}$.',
            en: 'Daily energy: $E_{\\text{day}} = P_{\\text{peak}} \\cdot \\text{PSH}$.',
          },
          {
            es: 'El inversor convierte corriente continua (CC) en alterna (CA).',
            en: 'An inverter converts direct current (DC) into alternating current (AC).',
          },
        ],
        [
          {
            es: 'Panel de $2\\text{ m}^2$, $\\eta = 20\\%$, irradiancia $I = 1000\\text{ W/m}^2$.',
            en: 'Panel of $2\\text{ m}^2$, $\\eta = 20\\%$, irradiance $I = 1000\\text{ W/m}^2$.',
          },
          [
            {
              es: '$P_{\\text{el}} = 0.2 \\cdot 1000 \\cdot 2 = 400\\text{ W}$.',
              en: '$P_{\\text{el}} = 0.2 \\cdot 1000 \\cdot 2 = 400\\text{ W}$.',
            },
          ],
          { es: '$400\\text{ W}$', en: '$400\\text{ W}$' },
        ],
        {
          es: 'P_{\\text{el}} = \\eta\\,I_{\\text{solar}}\\,S',
          en: 'P_{\\text{el}} = \\eta\\,I_{\\text{solar}}\\,S',
        },
        'ohm_slider',
        [
          {
            es: 'Una instalación de $3\\text{ kW}$ pico con $5\\text{ HSP}$ genera al día:',
            en: 'A $3\\text{ kW}$ peak array with $5\\text{ PSH}$ produces daily:',
          },
          [
            { es: '$15\\text{ kWh}$', en: '$15\\text{ kWh}$' },
            { es: '$0.6\\text{ kWh}$', en: '$0.6\\text{ kWh}$' },
            { es: '$8\\text{ kWh}$', en: '$8\\text{ kWh}$' },
          ],
          0,
          { es: '$3 \\times 5 = 15\\text{ kWh}$.', en: '$3 \\times 5 = 15\\text{ kWh}$.' },
        ],
        [
          { es: 'Dispositivo que convierte CC solar en CA:', en: 'Device that converts solar DC into AC:' },
          [
            { es: 'Inversor', en: 'Inverter' },
            { es: 'Rectificador', en: 'Rectifier' },
            { es: 'Diodo', en: 'Diode' },
          ],
          0,
          { es: 'Inversor de conexión a red.', en: 'Grid-tie inverter.' },
        ],
      ],
      [
        'bach-i-10-2',
        { es: 'Energía eólica y límite de Betz', en: 'Wind Energy & Betz Limit' },
        {
          es: 'La potencia disponible del viento depende del cubo de su velocidad.',
          en: 'Available wind power scales with the cube of wind speed.',
        },
        [
          {
            es: '$P_{\\text{viento}} = \\frac{1}{2} \\rho A v^3$.',
            en: '$P_{\\text{wind}} = \\frac{1}{2} \\rho A v^3$.',
          },
          {
            es: 'Límite de Betz: máximo aprovechamiento teórico del $59.3\\%$ ($16/27$).',
            en: 'Betz limit: maximum theoretical extraction is $59.3\\%$ ($16/27$).',
          },
          {
            es: 'Área barrida por el rotor: $A = \\pi R^2$.',
            en: 'Rotor swept area: $A = \\pi R^2$.',
          },
        ],
        [
          {
            es: 'Duplicar la velocidad $v$ del viento multiplica la potencia $P$ por:',
            en: 'Doubling wind speed $v$ multiplies power $P$ by:',
          },
          [
            {
              es: '$2^3 = 8$ veces.',
              en: '$2^3 = 8$ times.',
            },
          ],
          { es: '$\\times 8$', en: '$\\times 8$' },
        ],
        {
          es: 'P = \\frac{1}{2}\\rho A v^3 \\quad|\\quad \\eta_{\\text{Betz}} \\le 59.3\\%',
          en: 'P = \\frac{1}{2}\\rho A v^3 \\quad|\\quad \\eta_{\\text{Betz}} \\le 59.3\\%',
        },
        'gas_piston',
        [
          { es: 'Rendimiento máximo teórico según Betz:', en: 'Maximum theoretical efficiency according to Betz:' },
          [
            { es: '$100\\%$', en: '$100\\%$' },
            { es: '$59.3\\%$', en: '$59.3\\%$' },
            { es: '$25\\%$', en: '$25\\%$' },
          ],
          1,
          { es: '$16/27 \\approx 59.3\\%$.', en: '$16/27 \\approx 59.3\\%$.' },
        ],
        [
          {
            es: 'Duplicar el radio $R$ de las palas multiplica $P$ por:',
            en: 'Doubling blade radius $R$ multiplies $P$ by:',
          },
          [
            { es: '$2$', en: '$2$' },
            { es: '$4$', en: '$4$' },
            { es: '$8$', en: '$8$' },
          ],
          1,
          { es: 'Porque el área barrida es $A = \\pi R^2$.', en: 'Because swept area is $A = \\pi R^2$.' },
        ],
      ],
      [
        'bach-i-10-3',
        { es: 'Hidroeléctrica y almacenamiento por bombeo', en: 'Hydroelectric & Pumped Storage' },
        {
          es: 'Alta eficiencia y respaldo energético rápido para equilibrar redes renovables.',
          en: 'High efficiency and rapid energy balancing for renewable power grids.',
        },
        [
          {
            es: '$P = \\eta \\cdot \\rho \\cdot g \\cdot Q \\cdot H$.',
            en: '$P = \\eta \\cdot \\rho \\cdot g \\cdot Q \\cdot H$.',
          },
          {
            es: 'Las centrales reversibles bombean agua al embalse superior en horas valle.',
            en: 'Pumped-storage plants pump water uphill during off-peak surplus hours.',
          },
          {
            es: 'Rendimientos globales típicos entre el $85\\%$ y el $92\\%$.',
            en: 'Typical turbine efficiencies range from $85\\%$ to $92\\%$.',
          },
        ],
        [
          {
            es: 'Salto $H = 50\\text{ m}$, caudal $Q = 2\\text{ m}^3/\\text{s}$, $\\eta = 0.9$ ($\\rho = 1000$, $g = 10$).',
            en: 'Head $H = 50\\text{ m}$, flow $Q = 2\\text{ m}^3/\\text{s}$, $\\eta = 0.9$ ($\\rho = 1000$, $g = 10$).',
          },
          [
            {
              es: '$P = 0.9 \\cdot 1000 \\cdot 10 \\cdot 2 \\cdot 50 = 900\\text{ kW}$.',
              en: '$P = 0.9 \\cdot 1000 \\cdot 10 \\cdot 2 \\cdot 50 = 900\\text{ kW}$.',
            },
          ],
          { es: '$900\\text{ kW}$', en: '$900\\text{ kW}$' },
        ],
        {
          es: 'P = \\eta\\,\\rho\\,g\\,Q\\,H',
          en: 'P = \\eta\\,\\rho\\,g\\,Q\\,H',
        },
        'gravity_compare',
        [
          { es: 'La potencia hidroeléctrica depende directamente de:', en: 'Hydroelectric power depends directly on:' },
          [
            { es: 'Caudal $Q$ y salto $H$', en: 'Flow rate $Q$ and head $H$' },
            { es: 'Temperatura', en: 'Water temperature' },
            { es: 'Salinidad', en: 'Salinity' },
          ],
          0,
          { es: 'Es energía potencial gravitatoria liberada por segundo.', en: 'It equals gravitational potential energy released per second.' },
        ],
        [
          { es: 'El almacenamiento reversible utiliza:', en: 'Pumped-storage hydro relies on:' },
          [
            { es: 'Bombeo al embalse superior', en: 'Pumping water to an upper reservoir' },
            { es: 'Calentar agua', en: 'Heating water' },
            { es: 'Baterías de plomo', en: 'Lead-acid batteries' },
          ],
          0,
          { es: 'Acumula energía potencial gravitatoria a gran escala.', en: 'Stores grid energy as large-scale gravitational potential energy.' },
        ],
      ],
    ],
  ],
];
