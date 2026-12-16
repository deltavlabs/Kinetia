import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples, type TopicTuple } from '../syllabusBuilder';

const ELEC_ESO: TopicTuple[] = [
  [
    'eso-el-01',
    { es: 'Bloque 1 · Fundamentos Eléctricos', en: 'Unit 1 · Electrical Fundamentals' },
    {
      es: 'Tema 1: Ley de Ohm, Potencia y Circuitos Serie/Paralelo',
      en: 'Topic 1: Ohm’s Law, Power & Series/Parallel Circuits',
    },
    {
      es: 'Calcula tensión, corriente, resistencia equivalente y potencia disipada en circuitos DC reales.',
      en: 'Calculate voltage, current, equivalent resistance, and dissipated power in real DC circuits.',
    },
    'circuits',
    [
      [
        'eso-el-01-1',
        { es: 'Ley de Ohm y Potencia Eléctrica', en: 'Ohm’s Law & Electric Power' },
        {
          es: 'Relaciona voltaje ($V$), corriente ($I$) y resistencia ($R$), y calcula la energía consumida por segundo.',
          en: 'Relate voltage ($V$), current ($I$), and resistance ($R$), and compute energy consumed per second.',
        },
        [
          {
            es: 'Ley de Ohm: $V = I \\cdot R$ (Voltios = Amperios $\\times$ Ohmios).',
            en: 'Ohm’s law: $V = I \\cdot R$ (Volts = Amperes $\\times$ Ohms).',
          },
          {
            es: 'Potencia eléctrica: $P = V \\cdot I = I^2 \\cdot R = V^2 / R$ (en Vatios, $\\text{W}$).',
            en: 'Electric power: $P = V \\cdot I = I^2 \\cdot R = V^2 / R$ (in Watts, $\\text{W}$).',
          },
          {
            es: 'Un LED típico necesita una resistencia limitadora en serie para no quemarse.',
            en: 'A typical LED needs a current-limiting resistor in series so it does not burn out.',
          },
        ],
        [
          {
            es: 'Una resistencia de $220\\,\\Omega$ se conecta a una pila de $9\\text{ V}$. Calcula $I$ y $P$.',
            en: 'A $220\\,\\Omega$ resistor is connected across a $9\\text{ V}$ battery. Find $I$ and $P$.',
          },
          [
            {
              es: '$I = V / R = 9 / 220 \\approx 0.0409\\text{ A} = 40.9\\text{ mA}$.',
              en: '$I = V / R = 9 / 220 \\approx 0.0409\\text{ A} = 40.9\\text{ mA}$.',
            },
            {
              es: '$P = V \\cdot I = 9 \\times 0.0409 \\approx 0.37\\text{ W}$.',
              en: '$P = V \\cdot I = 9 \\times 0.0409 \\approx 0.37\\text{ W}$.',
            },
          ],
          {
            es: '$I = 40.9\\text{ mA} \\cdot P = 0.37\\text{ W}$',
            en: '$I = 40.9\\text{ mA} \\cdot P = 0.37\\text{ W}$',
          },
        ],
        {
          es: 'V = I\\cdot R \\quad\\cdot\\quad P = V\\cdot I',
          en: 'V = I\\cdot R \\quad\\cdot\\quad P = V\\cdot I',
        },
        'ohm_slider',
        [
          {
            es: 'Si aplicamos $12\\text{ V}$ sobre una resistencia de $4\\,\\Omega$, ¿qué corriente circula?',
            en: 'If $12\\text{ V}$ is applied across a $4\\,\\Omega$ resistor, how much current flows?',
          },
          [
            { es: '$3\\text{ A}$', en: '$3\\text{ A}$' },
            { es: '$48\\text{ A}$', en: '$48\\text{ A}$' },
            { es: '$0.33\\text{ A}$', en: '$0.33\\text{ A}$' },
            { es: '$8\\text{ A}$', en: '$8\\text{ A}$' },
          ],
          0,
          { es: '$I = V / R = 12 / 4 = 3\\text{ A}$.', en: '$I = V / R = 12 / 4 = 3\\text{ A}$.' },
        ],
        [
          {
            es: '¿Qué potencia disipa una bombilla de $12\\text{ V}$ por la que circulan $2\\text{ A}$?',
            en: 'How much power does a $12\\text{ V}$ bulb dissipate when carrying $2\\text{ A}$?',
          },
          [
            { es: '$24\\text{ W}$', en: '$24\\text{ W}$' },
            { es: '$6\\text{ W}$', en: '$6\\text{ W}$' },
            { es: '$14\\text{ W}$', en: '$14\\text{ W}$' },
            { es: '$10\\text{ W}$', en: '$10\\text{ W}$' },
          ],
          0,
          { es: '$P = V \\cdot I = 12 \\times 2 = 24\\text{ W}$.', en: '$P = V \\cdot I = 12 \\times 2 = 24\\text{ W}$.' },
        ],
        [
          {
            es: '¿Qué unidad del SI mide la resistencia eléctrica?',
            en: 'Which SI unit measures electrical resistance?',
          },
          [
            { es: 'Ohmio ($\\Omega$)', en: 'Ohm ($\\Omega$)' },
            { es: 'Voltio ($\\text{V}$)', en: 'Volt ($\\text{V}$)' },
            { es: 'Amperio ($\\text{A}$)', en: 'Ampere ($\\text{A}$)' },
            { es: 'Faradio ($\\text{F}$)', en: 'Farad ($\\text{F}$)' },
          ],
          0,
          { es: 'La resistencia se mide en ohmios ($\\Omega$).', en: 'Electrical resistance is measured in ohms ($\\Omega$).' },
        ],
        [
          {
            es: 'Si duplicas la resistencia manteniendo el voltaje constante, ¿qué pasa con la corriente?',
            en: 'If you double the resistance while keeping voltage constant, what happens to current?',
          },
          [
            { es: 'Se reduce a la mitad', en: 'It is cut in half' },
            { es: 'Se duplica', en: 'It doubles' },
            { es: 'Se cuadruplica', en: 'It quadruples' },
            { es: 'No cambia', en: 'It stays unchanged' },
          ],
          0,
          {
            es: 'Como $I = V/R$, corriente y resistencia son inversamente proporcionales.',
            en: 'Because $I = V/R$, current and resistance are inversely proportional.',
          },
        ],
      ],
      [
        'eso-el-01-2',
        { es: 'Asociación de Resistencias en Serie y Paralelo', en: 'Series & Parallel Resistor Networks' },
        {
          es: 'Aprende cómo se reparten tensiones en serie y corrientes en ramas paralelas.',
          en: 'Learn how voltages divide in series and currents split across parallel branches.',
        },
        [
          {
            es: 'En serie: la corriente es idéntica y $R_{\\text{eq}} = R_1 + R_2 + \\dots$',
            en: 'In series: current is identical and $R_{\\text{eq}} = R_1 + R_2 + \\dots$',
          },
          {
            es: 'En paralelo: el voltaje es idéntico y $1/R_{\\text{eq}} = 1/R_1 + 1/R_2$.',
            en: 'In parallel: voltage is identical and $1/R_{\\text{eq}} = 1/R_1 + 1/R_2$.',
          },
          {
            es: 'En paralelo, $R_{\\text{eq}}$ siempre es menor que la resistencia más pequeña.',
            en: 'In parallel, $R_{\\text{eq}}$ is always smaller than the smallest individual resistor.',
          },
        ],
        [
          {
            es: 'Calcula $R_{\\text{eq}}$ de dos resistencias de $100\\,\\Omega$ en paralelo.',
            en: 'Find $R_{\\text{eq}}$ for two $100\\,\\Omega$ resistors in parallel.',
          },
          [
            {
              es: '$1/R_{\\text{eq}} = 1/100 + 1/100 = 2/100$.',
              en: '$1/R_{\\text{eq}} = 1/100 + 1/100 = 2/100$.',
            },
            {
              es: '$R_{\\text{eq}} = 50\\,\\Omega$.',
              en: '$R_{\\text{eq}} = 50\\,\\Omega$.',
            },
          ],
          { es: '$50\\,\\Omega$', en: '$50\\,\\Omega$' },
        ],
        {
          es: 'R_{\\text{serie}} = R_1 + R_2 \\quad\\cdot\\quad R_{\\text{par}} = \\frac{R_1 R_2}{R_1 + R_2}',
          en: 'R_{\\text{series}} = R_1 + R_2 \\quad\\cdot\\quad R_{\\text{par}} = \\frac{R_1 R_2}{R_1 + R_2}',
        },
        'ohm_slider',
        [
          {
            es: '¿Cuál es la resistencia equivalente de $10\\,\\Omega$ y $20\\,\\Omega$ en serie?',
            en: 'What is the equivalent resistance of $10\\,\\Omega$ and $20\\,\\Omega$ in series?',
          },
          [
            { es: '$30\\,\\Omega$', en: '$30\\,\\Omega$' },
            { es: '$6.67\\,\\Omega$', en: '$6.67\\,\\Omega$' },
            { es: '$200\\,\\Omega$', en: '$200\\,\\Omega$' },
            { es: '$15\\,\\Omega$', en: '$15\\,\\Omega$' },
          ],
          0,
          {
            es: 'En serie las resistencias se suman directamente: $10 + 20 = 30\\,\\Omega$.',
            en: 'In series, resistances add directly: $10 + 20 = 30\\,\\Omega$.',
          },
        ],
        [
          {
            es: '¿Cuál es la resistencia equivalente de $6\\,\\Omega$ y $3\\,\\Omega$ en paralelo?',
            en: 'What is the equivalent resistance of $6\\,\\Omega$ and $3\\,\\Omega$ in parallel?',
          },
          [
            { es: '$2\\,\\Omega$', en: '$2\\,\\Omega$' },
            { es: '$9\\,\\Omega$', en: '$9\\,\\Omega$' },
            { es: '$4.5\\,\\Omega$', en: '$4.5\\,\\Omega$' },
            { es: '$18\\,\\Omega$', en: '$18\\,\\Omega$' },
          ],
          0,
          {
            es: '$(6 \\times 3) / (6 + 3) = 18 / 9 = 2\\,\\Omega$.',
            en: '$(6 \\times 3) / (6 + 3) = 18 / 9 = 2\\,\\Omega$.',
          },
        ],
        [
          {
            es: 'En un circuito en serie, ¿qué magnitud es igual en todos los componentes?',
            en: 'In a series circuit, which quantity is identical across every component?',
          },
          [
            { es: 'La intensidad de corriente ($I$)', en: 'Electric current ($I$)' },
            { es: 'La caída de tensión siempre', en: 'Voltage drop always' },
            { es: 'La potencia siempre', en: 'Power always' },
            { es: 'La capacitancia', en: 'Capacitance' },
          ],
          0,
          {
            es: 'Al haber un único camino, la misma corriente atraviesa cada componente.',
            en: 'Because there is only one path, the same current flows through every element.',
          },
        ],
        [
          {
            es: '¿Por qué las tomas de corriente de una casa se conectan en paralelo?',
            en: 'Why are household power outlets wired in parallel?',
          },
          [
            {
              es: 'Para que todos los aparatos reciban la misma tensión y sean independientes',
              en: 'So every appliance gets full line voltage and operates independently',
            },
            {
              es: 'Para que al apagar una lámpara se apague todo',
              en: 'So turning off one lamp shuts down the entire house',
            },
            { es: 'Para aumentar la resistencia total', en: 'To increase total resistance' },
            { es: 'Para eliminar el voltaje', en: 'To eliminate voltage' },
          ],
          0,
          {
            es: 'El paralelo asegura $230\\text{ V}$ constantes e independencia entre ramas.',
            en: 'Parallel wiring keeps full mains voltage constant and lets branches switch independently.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-el-02',
    { es: 'Bloque 2 · Componentes y Sensores', en: 'Unit 2 · Components & Sensors' },
    {
      es: 'Tema 2: Diodos, LEDs, Condensadores y Sensores',
      en: 'Topic 2: Diodes, LEDs, Capacitors & Analog Sensors',
    },
    {
      es: 'Identifica semiconductores básicos, almacenamiento de carga y transductores como LDR y NTC.',
      en: 'Identify basic semiconductors, charge storage, and transducers like LDRs and NTC thermistors.',
    },
    'circuits',
    [
      [
        'eso-el-02-1',
        { es: 'Diodos, LEDs y Polarización Directa', en: 'Diodes, LEDs & Forward Bias' },
        {
          es: 'Un diodo permite el paso de corriente en un solo sentido y protege circuitos frente a inversiones.',
          en: 'A diode conducts current in one direction only and protects circuits from reverse polarity.',
        },
        [
          {
            es: 'Un LED emite luz cuando está polarizado en directa (ánodo al positivo, cátodo al negativo).',
            en: 'An LED emits light when forward-biased (anode to positive, cathode to negative).',
          },
          {
            es: 'Cálculo de resistencia protectora: $R = (V_{\\text{fuente}} - V_{\\text{LED}}) / I_{\\text{LED}}$.',
            en: 'Protective resistor formula: $R = (V_{\\text{supply}} - V_{\\text{LED}}) / I_{\\text{LED}}$.',
          },
          {
            es: 'Un diodo de silicio tiene una caída típica de $\\approx 0.7\\text{ V}$; un LED rojo $\\approx 2.0\\text{ V}$.',
            en: 'A silicon diode has a forward drop of $\\approx 0.7\\text{ V}$; a red LED is $\\approx 2.0\\text{ V}$.',
          },
        ],
        [
          {
            es: 'Conecta un LED rojo ($2\\text{ V}$, $20\\text{ mA}$) a una fuente de $5\\text{ V}$. Calcula $R$.',
            en: 'Connect a red LED ($2\\text{ V}$, $20\\text{ mA}$) to a $5\\text{ V}$ supply. Find $R$.',
          },
          [
            { es: '$V_R = 5 - 2 = 3\\text{ V}$.', en: '$V_R = 5 - 2 = 3\\text{ V}$.' },
            { es: '$R = 3 / 0.020 = 150\\,\\Omega$.', en: '$R = 3 / 0.020 = 150\\,\\Omega$.' },
          ],
          { es: '$R = 150\\,\\Omega$', en: '$R = 150\\,\\Omega$' },
        ],
        {
          es: 'R_{\\text{LED}} = \\frac{V_s - V_{\\text{LED}}}{I_{\\text{LED}}}',
          en: 'R_{\\text{LED}} = \\frac{V_s - V_{\\text{LED}}}{I_{\\text{LED}}}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué sucede si conectas un LED con la polaridad invertida (polarización inversa)?',
            en: 'What happens if you connect an LED backward (reverse bias)?',
          },
          [
            { es: 'No conduce ni se ilumina', en: 'It blocks current and does not light up' },
            { es: 'Brilla el doble', en: 'It shines twice as bright' },
            { es: 'Se convierte en batería', en: 'It turns into a battery' },
            { es: 'Reduce el voltaje de la pila a $0$', en: 'It drops battery voltage to $0$' },
          ],
          0,
          { es: 'El diodo bloquea la corriente en polarización inversa.', en: 'The diode blocks current flow under reverse bias.' },
        ],
        [
          {
            es: 'Para una fuente de $9\\text{ V}$ y un LED azul ($3\\text{ V}$, $20\\text{ mA}$), ¿qué resistencia necesitas?',
            en: 'For a $9\\text{ V}$ supply and a blue LED ($3\\text{ V}$, $20\\text{ mA}$), what resistor do you need?',
          },
          [
            { es: '$300\\,\\Omega$', en: '$300\\,\\Omega$' },
            { es: '$450\\,\\Omega$', en: '$450\\,\\Omega$' },
            { es: '$150\\,\\Omega$', en: '$150\\,\\Omega$' },
            { es: '$60\\,\\Omega$', en: '$60\\,\\Omega$' },
          ],
          0,
          { es: '$R = (9 - 3) / 0.02 = 6 / 0.02 = 300\\,\\Omega$.', en: '$R = (9 - 3) / 0.02 = 6 / 0.02 = 300\\,\\Omega$.' },
        ],
        [
          {
            es: '¿Cómo se llama el terminal positivo de un diodo o LED?',
            en: 'What is the positive terminal of a diode or LED called?',
          },
          [
            { es: 'Ánodo', en: 'Anode' },
            { es: 'Cátodo', en: 'Cathode' },
            { es: 'Emisor', en: 'Emitter' },
            { es: 'Drenador', en: 'Drain' },
          ],
          0,
          {
            es: 'Ánodo es el terminal positivo (pata larga en LEDs) y cátodo el negativo.',
            en: 'The anode is the positive lead (longer leg on LEDs) and the cathode is negative.',
          },
        ],
        [
          {
            es: '¿Qué ocurre si conectas un LED directamente a $9\\text{ V}$ sin resistencia limitadora?',
            en: 'What happens if you connect an LED straight to $9\\text{ V}$ without a series resistor?',
          },
          [
            { es: 'Se quema por exceso de corriente', en: 'It burns out from excessive current' },
            { es: 'Funciona eternamente', en: 'It runs forever' },
            { es: 'Emite ondas de radio', en: 'It broadcasts radio waves' },
            { es: 'Mantiene $20\\text{ mA}$ automáticamente', en: 'It regulates itself to $20\\text{ mA}$' },
          ],
          0,
          {
            es: 'Sin resistencia que limite $I$, la corriente crece bruscamente y destruye la unión PN.',
            en: 'Without a resistor to limit $I$, current surges and destroys the PN junction.',
          },
        ],
      ],
      [
        'eso-el-02-2',
        {
          es: 'Sensores analógicos (LDR, NTC) y divisores de tensión',
          en: 'Analog Sensors (LDR, NTC) & Voltage Dividers',
        },
        {
          es: 'Convierte luz y temperatura en señales eléctricas medibles mediante un divisor resistivo.',
          en: 'Convert light and temperature into measurable voltages using a resistive voltage divider.',
        },
        [
          {
            es: 'LDR (fotorresistencia): su resistencia disminuye cuando aumenta la luz.',
            en: 'LDR (photoresistor): its resistance drops as light intensity increases.',
          },
          {
            es: 'NTC (termistor): su resistencia baja cuando sube la temperatura.',
            en: 'NTC (thermistor): its resistance falls as temperature rises.',
          },
          {
            es: 'Divisor de tensión: $V_{\\text{out}} = V_{\\text{in}} \\cdot R_2 / (R_1 + R_2)$.',
            en: 'Voltage divider: $V_{\\text{out}} = V_{\\text{in}} \\cdot R_2 / (R_1 + R_2)$.',
          },
        ],
        [
          {
            es: 'En un divisor con $V_{\\text{in}} = 10\\text{ V}$, $R_1 = 1\\text{ k}\\Omega$ y $R_2 = 1\\text{ k}\\Omega$, calcula $V_{\\text{out}}$.',
            en: 'In a divider with $V_{\\text{in}} = 10\\text{ V}$, $R_1 = 1\\text{ k}\\Omega$, and $R_2 = 1\\text{ k}\\Omega$, find $V_{\\text{out}}$.',
          },
          [
            {
              es: '$V_{\\text{out}} = 10 \\cdot 1000 / (1000 + 1000) = 5\\text{ V}$.',
              en: '$V_{\\text{out}} = 10 \\cdot 1000 / (1000 + 1000) = 5\\text{ V}$.',
            },
          ],
          { es: '$5\\text{ V}$', en: '$5\\text{ V}$' },
        ],
        {
          es: 'V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2}',
          en: 'V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2}',
        },
        'ohm_slider',
        [
          {
            es: 'En un divisor con $V_{\\text{in}} = 12\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$ y $R_2 = 1\\text{ k}\\Omega$, ¿cuánto vale $V_{\\text{out}}$?',
            en: 'In a divider with $V_{\\text{in}} = 12\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, and $R_2 = 1\\text{ k}\\Omega$, what is $V_{\\text{out}}$?',
          },
          [
            { es: '$4\\text{ V}$', en: '$4\\text{ V}$' },
            { es: '$8\\text{ V}$', en: '$8\\text{ V}$' },
            { es: '$6\\text{ V}$', en: '$6\\text{ V}$' },
            { es: '$3\\text{ V}$', en: '$3\\text{ V}$' },
          ],
          0,
          { es: '$V_{\\text{out}} = 12 \\times 1 / (2 + 1) = 4\\text{ V}$.', en: '$V_{\\text{out}} = 12 \\times 1 / (2 + 1) = 4\\text{ V}$.' },
        ],
        [
          {
            es: '¿Cómo cambia la resistencia de una LDR cuando la iluminas con una linterna?',
            en: 'How does the resistance of an LDR change when you shine a flashlight on it?',
          },
          [
            { es: 'Disminuye', en: 'It decreases' },
            { es: 'Aumenta al infinito', en: 'It rises to infinity' },
            { es: 'Permanece constante', en: 'It stays constant' },
            { es: 'Se vuelve negativa', en: 'It becomes negative' },
          ],
          0,
          {
            es: 'Los fotones liberan portadores en el semiconductor y reducen su resistencia.',
            en: 'Incoming photons free charge carriers in the semiconductor, lowering resistance.',
          },
        ],
        [
          {
            es: '¿Qué magnitud física mide un termistor NTC?',
            en: 'Which physical quantity does an NTC thermistor measure?',
          },
          [
            { es: 'Temperatura', en: 'Temperature' },
            { es: 'Presión sonora', en: 'Sound pressure' },
            { es: 'Campo magnético', en: 'Magnetic field' },
            { es: 'Aceleración angular', en: 'Angular acceleration' },
          ],
          0,
          {
            es: 'NTC significa Negative Temperature Coefficient (coeficiente de temperatura negativo).',
            en: 'NTC stands for Negative Temperature Coefficient.',
          },
        ],
        [
          {
            es: '¿Qué componente almacena energía en forma de campo eléctrico?',
            en: 'Which component stores energy in an electric field?',
          },
          [
            { es: 'Condensador (Capacitor)', en: 'Capacitor' },
            { es: 'Resistencia', en: 'Resistor' },
            { es: 'Interruptor', en: 'Switch' },
            { es: 'Fusible', en: 'Fuse' },
          ],
          0,
          {
            es: 'El condensador almacena carga $Q = C \\cdot V$ entre sus placas.',
            en: 'A capacitor stores electric charge $Q = C \\cdot V$ between its plates.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-el-03',
    { es: 'Bloque 3 · Electrónica Digital Inicial', en: 'Unit 3 · Introductory Digital Electronics' },
    {
      es: 'Tema 3: Señales Digitales y Puertas Lógicas Básicas',
      en: 'Topic 3: Digital Signals & Basic Logic Gates',
    },
    {
      es: 'Diferencia señales analógicas de digitales y construye circuitos con puertas AND, OR y NOT.',
      en: 'Distinguish analog vs digital signals and build circuits with AND, OR, and NOT gates.',
    },
    'circuits',
    [
      [
        'eso-el-03-1',
        { es: 'Señales Analógicas vs Digitales y Niveles Lógicos', en: 'Analog vs Digital Signals & Logic Levels' },
        {
          es: 'La electrónica digital representa información con dos niveles robustos frente al ruido: LOW ($0$) y HIGH ($1$).',
          en: 'Digital electronics represents data with two noise-resilient levels: LOW ($0$) and HIGH ($1$).',
        },
        [
          {
            es: 'Una señal analógica varía continuamente (ej. micrófono, temperatura).',
            en: 'An analog signal varies continuously (e.g., microphone audio, temperature).',
          },
          {
            es: 'Una señal digital toma valores discretos: $0\\text{ V}$ ($0$ lógico) y $3.3\\text{ V} / 5\\text{ V}$ ($1$ lógico).',
            en: 'A digital signal takes discrete states: $0\\text{ V}$ (logic $0$) and $3.3\\text{ V} / 5\\text{ V}$ (logic $1$).',
          },
          {
            es: 'Un ADC (conversor analógico-digital) muestrea señales del mundo real para microcontroladores.',
            en: 'An ADC (analog-to-digital converter) samples real-world signals for microcontrollers.',
          },
        ],
        [
          {
            es: 'Un ADC de $8$ bits mide de $0\\text{ V}$ a $5\\text{ V}$. ¿Cuántos niveles discretos puede distinguir?',
            en: 'An $8$-bit ADC measures from $0\\text{ V}$ to $5\\text{ V}$. How many discrete levels can it distinguish?',
          },
          [
            {
              es: '$2^8 = 256$ niveles (de $0$ a $255$).',
              en: '$2^8 = 256$ levels (from $0$ to $255$).',
            },
          ],
          { es: '$256$ niveles', en: '$256$ levels' },
        ],
        {
          es: '\\text{Niveles ADC} = 2^n \\quad (n = \\text{bits de resolución})',
          en: '\\text{ADC levels} = 2^n \\quad (n = \\text{bit resolution})',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuál es una ventaja clave de las señales digitales sobre las analógicas?',
            en: 'What is a key advantage of digital signals over analog signals?',
          },
          [
            { es: 'Gran inmunidad al ruido eléctrico', en: 'High immunity to electrical noise' },
            { es: 'No requieren alimentación', en: 'They require no power supply' },
            { es: 'Solo transmiten sonido', en: 'They only carry audio' },
            { es: 'Tienen infinitos voltajes intermedios', en: 'They carry infinitely many voltage levels' },
          ],
          0,
          {
            es: 'Mientras el ruido no cruce el umbral lógico, el $0$ y el $1$ se recuperan sin error.',
            en: 'As long as noise stays below the switching threshold, $0$ and $1$ are recovered cleanly.',
          },
        ],
        [
          {
            es: '¿Cuántos valores distintos representa un ADC de $10$ bits (como en Arduino)?',
            en: 'How many distinct values can a $10$-bit ADC (such as on an Arduino) represent?',
          },
          [
            { es: '$1024$ valores ($0\\dots 1023$)', en: '$1024$ values ($0\\dots 1023$)' },
            { es: '$10$ valores', en: '$10$ values' },
            { es: '$100$ valores', en: '$100$ values' },
            { es: '$512$ valores', en: '$512$ values' },
          ],
          0,
          { es: '$2^{10} = 1024$ niveles discretos.', en: '$2^{10} = 1024$ discrete levels.' },
        ],
        [
          {
            es: '¿Qué dispositivo convierte una señal continua en números binarios?',
            en: 'Which device converts a continuous voltage into binary numbers?',
          },
          [
            { es: 'ADC (Conversor Analógico-Digital)', en: 'ADC (Analog-to-Digital Converter)' },
            { es: 'Diodo Zener', en: 'Zener diode' },
            { es: 'Relé mecánico', en: 'Mechanical relay' },
            { es: 'Fusible térmico', en: 'Thermal fuse' },
          ],
          0,
          {
            es: 'El ADC muestrea y cuantifica la tensión analógica.',
            en: 'An ADC samples and quantizes the analog voltage.',
          },
        ],
        [
          {
            es: 'En lógica TTL de $5\\text{ V}$, ¿qué suele representar $0\\text{ V}$?',
            en: 'In $5\\text{ V}$ TTL logic, what does $0\\text{ V}$ represent?',
          },
          [
            { es: 'Estado lógico $0$ (LOW)', en: 'Logic state $0$ (LOW)' },
            { es: 'Estado lógico $1$ (HIGH)', en: 'Logic state $1$ (HIGH)' },
            { es: 'Cortocircuito obligatorio', en: 'Mandatory short circuit' },
            { es: 'Frecuencia infinita', en: 'Infinite frequency' },
          ],
          0,
          { es: '$0\\text{ V}$ corresponde al nivel lógico bajo ($0$).', en: '$0\\text{ V}$ corresponds to the LOW logic level ($0$).' },
        ],
      ],
      [
        'eso-el-03-2',
        { es: 'Puertas Lógicas AND, OR, NOT y XOR', en: 'AND, OR, NOT & XOR Logic Gates' },
        {
          es: 'Combina entradas binarias para diseñar alarmas, cerraduras electrónicas y sumadores.',
          en: 'Combine binary inputs to build alarms, digital locks, and binary adders.',
        },
        [
          {
            es: 'AND: salida $1$ solo si $A = 1$ y $B = 1$.',
            en: 'AND: outputs $1$ only when both $A = 1$ and $B = 1$.',
          },
          {
            es: 'OR: salida $1$ si $A = 1$ o $B = 1$ (o ambos).',
            en: 'OR: outputs $1$ if $A = 1$ or $B = 1$ (or both).',
          },
          {
            es: 'NOT invierte la entrada; NAND y NOR son puertas universales.',
            en: 'NOT inverts the input; NAND and NOR are universal gates.',
          },
        ],
        [
          {
            es: 'Evalúa la salida de $(A\\text{ AND }B)\\text{ OR }(\\text{NOT }C)$ para $A = 0, B = 1, C = 0$.',
            en: 'Evaluate $(A\\text{ AND }B)\\text{ OR }(\\text{NOT }C)$ for $A = 0, B = 1, C = 0$.',
          },
          [
            { es: '$A\\text{ AND }B = 0$.', en: '$A\\text{ AND }B = 0$.' },
            { es: '$\\text{NOT }C = 1$.', en: '$\\text{NOT }C = 1$.' },
            { es: '$0\\text{ OR }1 = 1$.', en: '$0\\text{ OR }1 = 1$.' },
          ],
          { es: 'Salida = $1$', en: 'Output = $1$' },
        ],
        {
          es: 'Y = (A \\cdot B) + \\bar{C}',
          en: 'Y = (A \\cdot B) + \\bar{C}',
        },
        'ohm_slider',
        [
          {
            es: 'Si $A = 1$ y $B = 1$, ¿qué devuelve una puerta XOR?',
            en: 'If $A = 1$ and $B = 1$, what does an XOR gate output?',
          },
          [
            { es: '$0$', en: '$0$' },
            { es: '$1$', en: '$1$' },
            { es: '$2$', en: '$2$' },
            { es: 'Indeterminado', en: 'Undefined' },
          ],
          0,
          {
            es: 'XOR solo devuelve $1$ cuando sus entradas son diferentes.',
            en: 'XOR outputs $1$ only when its two inputs are different.',
          },
        ],
        [
          {
            es: '¿Qué puerta lógica devuelve $0$ únicamente cuando todas sus entradas son $1$?',
            en: 'Which logic gate outputs $0$ only when all of its inputs are $1$?',
          },
          [
            { es: 'NAND', en: 'NAND' },
            { es: 'NOR', en: 'NOR' },
            { es: 'OR', en: 'OR' },
            { es: 'XOR', en: 'XOR' },
          ],
          0,
          {
            es: 'NAND es la negación de AND: $1 \\cdot 1 = 1 \\to$ negado $= 0$.',
            en: 'NAND is NOT-AND: $1 \\cdot 1 = 1 \\to$ inverted $= 0$.',
          },
        ],
        [
          {
            es: '¿Qué entradas hacen que una puerta NOR devuelva $1$?',
            en: 'Which inputs make a NOR gate output $1$?',
          },
          [
            { es: '$A = 0$ y $B = 0$', en: '$A = 0$ and $B = 0$' },
            { es: '$A = 1$ y $B = 0$', en: '$A = 1$ and $B = 0$' },
            { es: '$A = 0$ y $B = 1$', en: '$A = 0$ and $B = 1$' },
            { es: '$A = 1$ y $B = 1$', en: '$A = 1$ and $B = 1$' },
          ],
          0,
          {
            es: '$\\text{NOR} = \\text{NOT}(A\\text{ OR }B)$, por lo que solo da $1$ cuando ambas entradas son $0$.',
            en: '$\\text{NOR} = \\text{NOT}(A\\text{ OR }B)$, so it outputs $1$ only when both inputs are $0$.',
          },
        ],
        [
          {
            es: '¿Por qué se llaman «universales» las puertas NAND y NOR?',
            en: 'Why are NAND and NOR called "universal" gates?',
          },
          [
            {
              es: 'Cualquier función booleana puede construirse solo con ellas',
              en: 'Any Boolean logic function can be built using only NAND or only NOR gates',
            },
            { es: 'Funcionan sin electricidad', en: 'They operate without electricity' },
            { es: 'Tienen $100$ entradas fijas', en: 'They have $100$ fixed inputs' },
            { es: 'Solo existen en teoría', en: 'They exist only in theory' },
          ],
          0,
          {
            es: 'Combinando puertas NAND (o NOR) se sintetizan NOT, AND, OR y cualquier circuito lógico.',
            en: 'Combining NAND (or NOR) gates can implement NOT, AND, OR, and any digital circuit.',
          },
        ],
      ],
    ],
  ],
];

const ELEC_BACH: TopicTuple[] = [
  [
    'bac-el-01',
    { es: 'Bloque 1 · Análisis de Circuitos', en: 'Unit 1 · Circuit Analysis' },
    {
      es: 'Tema 1: Leyes de Kirchhoff y Circuitos RC Transitorios',
      en: 'Topic 1: Kirchhoff’s Laws & Transient RC Circuits',
    },
    {
      es: 'Resuelve mallas y nodos con KCL/KVL y analiza la carga exponencial de condensadores.',
      en: 'Solve meshes and nodes with KCL/KVL and analyze exponential capacitor charging.',
    },
    'circuits',
    [
      [
        'bac-el-01-1',
        { es: 'Leyes de Kirchhoff (Nodos y Mallas)', en: 'Kirchhoff’s Laws (Nodes & Meshes)' },
        {
          es: 'Conservación de la carga en nodos ($\\sum I = 0$) y conservación de la energía en lazos cerrados ($\\sum V = 0$).',
          en: 'Conservation of charge at nodes ($\\sum I = 0$) and conservation of energy around closed loops ($\\sum V = 0$).',
        },
        [
          {
            es: '1ª Ley (KCL): la suma de corrientes que entran en un nodo iguala la suma de las que salen.',
            en: '1st Law (KCL): the sum of currents entering a node equals the sum leaving it.',
          },
          {
            es: '2ª Ley (KVL): la suma algebraica de diferencias de potencial en una malla cerrada es cero.',
            en: '2nd Law (KVL): the algebraic sum of potential differences around any closed loop is zero.',
          },
          {
            es: 'Permiten analizar circuitos complejos que no se reducen a serie/paralelo simple.',
            en: 'They solve complex networks that cannot be reduced to simple series/parallel groups.',
          },
        ],
        [
          {
            es: 'En un nodo entran $3\\text{ A}$ y $2\\text{ A}$, y salen dos ramas: una lleva $1.5\\text{ A}$. ¿Cuánto lleva la otra?',
            en: 'Currents of $3\\text{ A}$ and $2\\text{ A}$ enter a node, and two branches leave: one carries $1.5\\text{ A}$. How much does the other carry?',
          },
          [
            {
              es: '$\\sum I_{\\text{entran}} = 5\\text{ A} \\Rightarrow 5 = 1.5 + I_2 \\Rightarrow I_2 = 3.5\\text{ A}$.',
              en: '$\\sum I_{\\text{in}} = 5\\text{ A} \\Rightarrow 5 = 1.5 + I_2 \\Rightarrow I_2 = 3.5\\text{ A}$.',
            },
          ],
          { es: '$I_2 = 3.5\\text{ A}$', en: '$I_2 = 3.5\\text{ A}$' },
        ],
        {
          es: '\\sum I_{\\text{nodo}} = 0 \\quad\\cdot\\quad \\sum V_{\\text{malla}} = 0',
          en: '\\sum I_{\\text{node}} = 0 \\quad\\cdot\\quad \\sum V_{\\text{loop}} = 0',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué principio físico fundamental respalda la Ley de Nodos de Kirchhoff (KCL)?',
            en: 'Which fundamental physical principle underlies Kirchhoff’s Current Law (KCL)?',
          },
          [
            { es: 'Conservación de la carga eléctrica', en: 'Conservation of electric charge' },
            { es: 'Conservación del momento angular', en: 'Conservation of angular momentum' },
            { es: 'Segunda ley de la termodinámica', en: 'Second law of thermodynamics' },
            { es: 'Efecto fotoeléctrico', en: 'Photoelectric effect' },
          ],
          0,
          {
            es: 'No se acumula ni desaparece carga en un nodo ideal.',
            en: 'Charge neither accumulates nor vanishes at an ideal circuit node.',
          },
        ],
        [
          {
            es: 'En una malla con fuente de $12\\text{ V}$ y dos resistencias donde la primera cae $7\\text{ V}$, ¿cuánto cae la segunda?',
            en: 'In a loop with a $12\\text{ V}$ source and two resistors where the first drops $7\\text{ V}$, how much drops across the second?',
          },
          [
            { es: '$5\\text{ V}$', en: '$5\\text{ V}$' },
            { es: '$19\\text{ V}$', en: '$19\\text{ V}$' },
            { es: '$12\\text{ V}$', en: '$12\\text{ V}$' },
            { es: '$7\\text{ V}$', en: '$7\\text{ V}$' },
          ],
          0,
          { es: 'Por KVL: $12 - 7 - V_2 = 0 \\Rightarrow V_2 = 5\\text{ V}$.', en: 'By KVL: $12 - 7 - V_2 = 0 \\Rightarrow V_2 = 5\\text{ V}$.' },
        ],
        [
          {
            es: '¿Qué teorema sustituye cualquier red lineal por una fuente $V_{\\text{th}}$ en serie con $R_{\\text{th}}$?',
            en: 'Which theorem replaces any linear two-terminal network with a single voltage source $V_{\\text{th}}$ in series with $R_{\\text{th}}$?',
          },
          [
            { es: 'Teorema de Thévenin', en: 'Thévenin’s theorem' },
            { es: 'Principio de Arquímedes', en: 'Archimedes’ principle' },
            { es: 'Ley de Snell', en: 'Snell’s law' },
            { es: 'Teorema de Pitágoras', en: 'Pythagorean theorem' },
          ],
          0,
          {
            es: 'Thévenin simplifica el análisis de carga variable en circuitos lineales.',
            en: 'Thévenin’s theorem greatly simplifies variable-load analysis in linear circuits.',
          },
        ],
        [
          {
            es: '¿Cuál es el equivalente dual de Thévenin con fuente de corriente en paralelo?',
            en: 'What is the dual of Thévenin’s theorem using a parallel current source?',
          },
          [
            { es: 'Teorema de Norton', en: 'Norton’s theorem' },
            { es: 'Ley de Faraday', en: 'Faraday’s law' },
            { es: 'Ley de Lenz', en: 'Lenz’s law' },
            { es: 'Teorema de Bernoulli', en: 'Bernoulli’s theorem' },
          ],
          0,
          {
            es: 'Norton usa $I_N = V_{\\text{th}} / R_{\\text{th}}$ en paralelo con $R_{\\text{th}}$.',
            en: 'Norton uses $I_N = V_{\\text{th}} / R_{\\text{th}}$ in parallel with $R_{\\text{th}}$.',
          },
        ],
      ],
      [
        'bac-el-01-2',
        { es: 'Constante de tiempo τ = RC y Carga/Descarga', en: 'Time Constant τ = RC & Charging/Discharging' },
        {
          es: 'Modela la respuesta temporal de un condensador frente a un escalón de tensión.',
          en: 'Model the transient time response of a capacitor driven by a step voltage.',
        },
        [
          {
            es: 'Carga: $V_C(t) = V_0 (1 - e^{-t/\\tau})$, donde $\\tau = R \\cdot C$.',
            en: 'Charging: $V_C(t) = V_0 (1 - e^{-t/\\tau})$, where $\\tau = R \\cdot C$.',
          },
          {
            es: 'Al cabo de $t = \\tau$, el condensador alcanza el $63.2\\%$ de $V_0$.',
            en: 'After one time constant $t = \\tau$, the capacitor reaches $63.2\\%$ of $V_0$.',
          },
          {
            es: 'Tras $5\\tau$ ($\\approx 99.3\\%$), se considera prácticamente cargado en régimen estacionario.',
            en: 'After $5\\tau$ ($\\approx 99.3\\%$), it is considered fully charged in steady state.',
          },
        ],
        [
          {
            es: 'Un circuito RC tiene $R = 10\\text{ k}\\Omega$ y $C = 100\\,\\mu\\text{F}$. Halla $\\tau$ y el tiempo para $\\approx 99\\%$ de carga.',
            en: 'An RC circuit has $R = 10\\text{ k}\\Omega$ and $C = 100\\,\\mu\\text{F}$. Find $\\tau$ and the time for $\\approx 99\\%$ charge.',
          },
          [
            {
              es: '$\\tau = 10\\,000 \\times 100\\times 10^{-6} = 1.0\\text{ s}$.',
              en: '$\\tau = 10\\,000 \\times 100\\times 10^{-6} = 1.0\\text{ s}$.',
            },
            { es: '$5\\tau = 5.0\\text{ s}$.', en: '$5\\tau = 5.0\\text{ s}$.' },
          ],
          { es: '$\\tau = 1.0\\text{ s} \\cdot 5\\tau = 5.0\\text{ s}$', en: '$\\tau = 1.0\\text{ s} \\cdot 5\\tau = 5.0\\text{ s}$' },
        ],
        {
          es: '\\tau = R\\cdot C \\quad\\cdot\\quad V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right)',
          en: '\\tau = R\\cdot C \\quad\\cdot\\quad V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right)',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuánto vale $\\tau$ para $R = 2\\text{ k}\\Omega$ y $C = 500\\,\\mu\\text{F}$?',
            en: 'What is $\\tau$ for $R = 2\\text{ k}\\Omega$ and $C = 500\\,\\mu\\text{F}$?',
          },
          [
            { es: '$1.0\\text{ s}$', en: '$1.0\\text{ s}$' },
            { es: '$0.1\\text{ s}$', en: '$0.1\\text{ s}$' },
            { es: '$10\\text{ s}$', en: '$10\\text{ s}$' },
            { es: '$1000\\text{ s}$', en: '$1000\\text{ s}$' },
          ],
          0,
          { es: '$\\tau = 2000 \\times 0.0005 = 1.0\\text{ s}$.', en: '$\\tau = 2000 \\times 0.0005 = 1.0\\text{ s}$.' },
        ],
        [
          {
            es: '¿Qué porcentaje del voltaje final alcanza un condensador descargado en $t = \\tau$?',
            en: 'What percentage of final voltage does an uncharged capacitor reach at $t = \\tau$?',
          },
          [
            { es: '$63.2\\%$', en: '$63.2\\%$' },
            { es: '$50\\%$', en: '$50\\%$' },
            { es: '$100\\%$', en: '$100\\%$' },
            { es: '$36.8\\%$', en: '$36.8\\%$' },
          ],
          0,
          { es: '$1 - e^{-1} \\approx 1 - 0.368 = 0.632$ ($63.2\\%$).', en: '$1 - e^{-1} \\approx 1 - 0.368 = 0.632$ ($63.2\\%$).' },
        ],
        [
          {
            es: 'En corriente continua estacionaria ($t \\to \\infty$), ¿cómo se comporta un condensador ideal?',
            en: 'In DC steady state ($t \\to \\infty$), how does an ideal capacitor behave?',
          },
          [
            { es: 'Como un circuito abierto ($I = 0$)', en: 'As an open circuit ($I = 0$)' },
            { es: 'Como un cortocircuito', en: 'As a short circuit' },
            { es: 'Como una fuente de corriente infinita', en: 'As an infinite current source' },
            { es: 'Como una resistencia de $1\\,\\Omega$', en: 'As a $1\\,\\Omega$ resistor' },
          ],
          0,
          {
            es: 'Una vez cargado a $V_0$, deja de circular corriente por su rama.',
            en: 'Once charged to $V_0$, steady DC current through its branch drops to zero.',
          },
        ],
        [
          {
            es: '¿Qué ocurre con $\\tau$ si duplicas tanto $R$ como $C$?',
            en: 'What happens to $\\tau$ if you double both $R$ and $C$?',
          },
          [
            { es: 'Se cuadruplica ($4\\tau$)', en: 'It quadruples ($4\\tau$)' },
            { es: 'Se duplica ($2\\tau$)', en: 'It doubles ($2\\tau$)' },
            { es: 'No cambia', en: 'It stays the same' },
            { es: 'Se divide por $4$', en: 'It is divided by $4$' },
          ],
          0,
          { es: '$(2R) \\cdot (2C) = 4RC = 4\\tau$.', en: '$(2R) \\cdot (2C) = 4RC = 4\\tau$.' },
        ],
      ],
    ],
  ],
  [
    'bac-el-02',
    { es: 'Bloque 2 · Electrónica Analógica', en: 'Unit 2 · Analog Electronics' },
    {
      es: 'Tema 2: Transistores BJT/MOSFET y Amplificadores Operacionales',
      en: 'Topic 2: BJT/MOSFET Transistors & Operational Amplifiers',
    },
    {
      es: 'Conmuta cargas con transistores y diseña etapas inversoras y no inversoras con op-amps.',
      en: 'Switch loads with transistors and design inverting and non-inverting op-amp stages.',
    },
    'circuits',
    [
      [
        'bac-el-02-1',
        { es: 'Transistores BJT y MOSFET en corte y saturación', en: 'BJT & MOSFET Switching Modes' },
        {
          es: 'Usa una pequeña señal de control en base o puerta para conmutar grandes corrientes.',
          en: 'Use a tiny base or gate control signal to switch heavy load currents.',
        },
        [
          {
            es: 'En un BJT NPN en región activa: $I_C = \\beta \\cdot I_B$.',
            en: 'In an active-region NPN BJT: $I_C = \\beta \\cdot I_B$.',
          },
          {
            es: 'En conmutación digital opera en corte (abierto) o saturación (cerrado).',
            en: 'In digital switching, it operates in cutoff (off) or saturation (on).',
          },
          {
            es: 'Un MOSFET se controla por tensión $V_{GS}$ con corriente de puerta prácticamente nula.',
            en: 'A MOSFET is voltage-controlled via $V_{GS}$ with virtually zero gate current.',
          },
        ],
        [
          {
            es: 'Un BJT tiene $\\beta = 100$ e $I_B = 0.5\\text{ mA}$ en activa. Halla $I_C$.',
            en: 'A BJT has $\\beta = 100$ and $I_B = 0.5\\text{ mA}$ in active mode. Find $I_C$.',
          },
          [
            {
              es: '$I_C = 100 \\times 0.5\\text{ mA} = 50\\text{ mA}$.',
              en: '$I_C = 100 \\times 0.5\\text{ mA} = 50\\text{ mA}$.',
            },
          ],
          { es: '$I_C = 50\\text{ mA}$', en: '$I_C = 50\\text{ mA}$' },
        ],
        {
          es: 'I_C = \\beta\\,I_B \\quad\\cdot\\quad I_E = I_B + I_C',
          en: 'I_C = \\beta\\,I_B \\quad\\cdot\\quad I_E = I_B + I_C',
        },
        'ohm_slider',
        [
          {
            es: '¿Cómo se controla principalmente un transistor MOSFET?',
            en: 'How is a MOSFET transistor primarily controlled?',
          },
          [
            { es: 'Por tensión en la puerta ($V_{GS}$)', en: 'By gate-source voltage ($V_{GS}$)' },
            { es: 'Por corriente constante en la puerta', en: 'By constant gate current' },
            { es: 'Por radiación infrarroja', en: 'By infrared radiation' },
            { es: 'Por campo gravitatorio', en: 'By gravitational field' },
          ],
          0,
          {
            es: 'La puerta aislada por óxido hace que el MOSFET sea controlado por voltaje.',
            en: 'Its oxide-insulated gate makes the MOSFET a voltage-controlled device.',
          },
        ],
        [
          {
            es: 'Si un BJT tiene $I_B = 0.2\\text{ mA}$ y $\\beta = 150$ en región activa, ¿cuánto vale $I_C$?',
            en: 'If a BJT has $I_B = 0.2\\text{ mA}$ and $\\beta = 150$ in the active region, what is $I_C$?',
          },
          [
            { es: '$30\\text{ mA}$', en: '$30\\text{ mA}$' },
            { es: '$750\\text{ mA}$', en: '$750\\text{ mA}$' },
            { es: '$150.2\\text{ mA}$', en: '$150.2\\text{ mA}$' },
            { es: '$0.0013\\text{ mA}$', en: '$0.0013\\text{ mA}$' },
          ],
          0,
          { es: '$I_C = 150 \\times 0.2\\text{ mA} = 30\\text{ mA}$.', en: '$I_C = 150 \\times 0.2\\text{ mA} = 30\\text{ mA}$.' },
        ],
        [
          {
            es: '¿En qué dos estados opera un transistor usado como interruptor digital?',
            en: 'Between which two states does a transistor switch when used digitally?',
          },
          [
            { es: 'Corte y Saturación', en: 'Cutoff and Saturation' },
            { es: 'Activa y Resonancia', en: 'Active and Resonance' },
            { es: 'Inversa y Ruptura', en: 'Reverse and Breakdown' },
            { es: 'Sobrecarga y Vacío', en: 'Overload and Vacuum' },
          ],
          0,
          {
            es: 'Corte equivale a interruptor abierto y saturación a interruptor cerrado.',
            en: 'Cutoff behaves like an open switch and saturation behaves like a closed switch.',
          },
        ],
        [
          {
            es: '¿Qué componente protege a un transistor del pico inductivo al apagar un relé o motor?',
            en: 'Which component protects a transistor from inductive voltage spikes when switching off a relay or motor?',
          },
          [
            { es: 'Diodo flyback (rueda libre) en antiparalelo', en: 'Antiparallel flyback (freewheeling) diode' },
            { es: 'Un fusible de $100\\text{ A}$', en: 'A $100\\text{ A}$ fuse' },
            { es: 'Un potenciómetro en serie', en: 'A series potentiometer' },
            { es: 'Un micrófono', en: 'A microphone' },
          ],
          0,
          {
            es: 'El diodo flyback ofrece un camino seguro a la corriente almacenada en la bobina.',
            en: 'A flyback diode provides a safe recirculation path for stored inductor current.',
          },
        ],
      ],
      [
        'bac-el-02-2',
        { es: 'Amplificadores Operacionales (Op-Amp Ideal)', en: 'Ideal Operational Amplifiers (Op-Amps)' },
        {
          es: 'Aprovecha el cortocircuito virtual para diseñar amplificadores, seguidores y sumadores.',
          en: 'Use the virtual-short rule to design inverting, non-inverting, and buffer amplifiers.',
        },
        [
          {
            es: 'Op-amp ideal con realimentación negativa: $V_+ = V_-$ y corrientes de entrada $I_+ = I_- = 0$.',
            en: 'Ideal op-amp with negative feedback: $V_+ = V_-$ and input currents $I_+ = I_- = 0$.',
          },
          {
            es: 'Amplificador inversor: $V_{\\text{out}} = -(R_f / R_{\\text{in}}) \\cdot V_{\\text{in}}$.',
            en: 'Inverting amplifier: $V_{\\text{out}} = -(R_f / R_{\\text{in}}) \\cdot V_{\\text{in}}$.',
          },
          {
            es: 'Amplificador no inversor: $V_{\\text{out}} = (1 + R_f / R_1) \\cdot V_{\\text{in}}$.',
            en: 'Non-inverting amplifier: $V_{\\text{out}} = (1 + R_f / R_1) \\cdot V_{\\text{in}}$.',
          },
        ],
        [
          {
            es: 'Un inversor tiene $R_{\\text{in}} = 1\\text{ k}\\Omega$, $R_f = 10\\text{ k}\\Omega$ y $V_{\\text{in}} = 0.5\\text{ V}$. Calcula $V_{\\text{out}}$.',
            en: 'An inverting stage has $R_{\\text{in}} = 1\\text{ k}\\Omega$, $R_f = 10\\text{ k}\\Omega$, and $V_{\\text{in}} = 0.5\\text{ V}$. Find $V_{\\text{out}}$.',
          },
          [
            { es: '$G = -10/1 = -10$.', en: '$G = -10/1 = -10$.' },
            { es: '$V_{\\text{out}} = -10 \\times 0.5 = -5\\text{ V}$.', en: '$V_{\\text{out}} = -10 \\times 0.5 = -5\\text{ V}$.' },
          ],
          { es: '$V_{\\text{out}} = -5\\text{ V}$', en: '$V_{\\text{out}} = -5\\text{ V}$' },
        ],
        {
          es: 'G_{\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}} \\quad\\cdot\\quad G_{\\text{noinv}} = 1 + \\frac{R_f}{R_1}',
          en: 'G_{\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}} \\quad\\cdot\\quad G_{\\text{non-inv}} = 1 + \\frac{R_f}{R_1}',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuál es la ganancia de un amplificador no inversor con $R_f = 9\\text{ k}\\Omega$ y $R_1 = 1\\text{ k}\\Omega$?',
            en: 'What is the gain of a non-inverting amplifier with $R_f = 9\\text{ k}\\Omega$ and $R_1 = 1\\text{ k}\\Omega$?',
          },
          [
            { es: '$10$', en: '$10$' },
            { es: '$9$', en: '$9$' },
            { es: '$-9$', en: '$-9$' },
            { es: '$0.1$', en: '$0.1$' },
          ],
          0,
          { es: '$G = 1 + 9/1 = 10$.', en: '$G = 1 + 9/1 = 10$.' },
        ],
        [
          {
            es: '¿Qué ganancia tiene un seguidor de tensión (buffer)?',
            en: 'What is the voltage gain of an op-amp voltage follower (buffer)?',
          },
          [
            { es: '$+1$', en: '$+1$' },
            { es: '$-1$', en: '$-1$' },
            { es: '$0$', en: '$0$' },
            { es: '$\\infty$', en: '$\\infty$' },
          ],
          0,
          {
            es: 'El buffer tiene ganancia unitaria pero alta impedancia de entrada y baja de salida.',
            en: 'A buffer provides unity gain with ultra-high input impedance and very low output impedance.',
          },
        ],
        [
          {
            es: 'En un op-amp ideal con realimentación negativa, ¿cuánto vale la corriente que entra por las patas $+$ y $-$?',
            en: 'In an ideal op-amp with negative feedback, how much current enters the $+$ and $-$ input pins?',
          },
          [
            { es: '$0\\text{ A}$ (impedancia de entrada infinita)', en: '$0\\text{ A}$ (infinite input impedance)' },
            { es: '$1\\text{ A}$', en: '$1\\text{ A}$' },
            { es: '$V_{cc} / 2$', en: '$V_{cc} / 2$' },
            { es: 'Igual a la corriente de salida', en: 'Equal to the output current' },
          ],
          0,
          {
            es: 'Las entradas de un op-amp ideal no absorben corriente.',
            en: 'Ideal op-amp inputs draw zero bias current.',
          },
        ],
        [
          {
            es: 'Si un op-amp alimentado a $\\pm 12\\text{ V}$ intenta entregar $-15\\text{ V}$, ¿qué ocurre?',
            en: 'If an op-amp powered by $\\pm 12\\text{ V}$ rails tries to output $-15\\text{ V}$, what happens?',
          },
          [
            { es: 'Se satura cerca de $-12\\text{ V}$', en: 'It saturates near $-12\\text{ V}$' },
            { es: 'Eleva la fuente a $15\\text{ V}$', en: 'It boosts the supply to $15\\text{ V}$' },
            { es: 'Invierte el signo a $+15\\text{ V}$', en: 'It flips polarity to $+15\\text{ V}$' },
            { es: 'Se vuelve un condensador', en: 'It turns into a capacitor' },
          ],
          0,
          {
            es: 'La salida nunca puede superar los raíles de alimentación.',
            en: 'The output cannot exceed the power-supply rails.',
          },
        ],
      ],
    ],
  ],
  [
    'bac-el-03',
    { es: 'Bloque 3 · Electrónica Digital Combinacional', en: 'Unit 3 · Combinational Digital Electronics' },
    {
      es: 'Tema 3: Mapas de Karnaugh, Multiplexores y Microcontroladores',
      en: 'Topic 3: Karnaugh Maps, Multiplexers & Microcontrollers',
    },
    {
      es: 'Simplifica funciones booleanas y controla actuadores mediante PWM.',
      en: 'Simplify Boolean functions and drive actuators cleanly using PWM.',
    },
    'circuits',
    [
      [
        'bac-el-03-1',
        { es: 'Simplificación Booleana y Circuitos Combinacionales', en: 'Boolean Minimization & Combinational Logic' },
        {
          es: 'Reduce el número de puertas lógicas para bajar coste, consumo y retardo de propagación.',
          en: 'Reduce gate counts to lower cost, power dissipation, and propagation delay.',
        },
        [
          {
            es: 'Un semisumador usa XOR para la suma ($S = A \\oplus B$) y AND para el acarreo ($C = A \\cdot B$).',
            en: 'A half adder uses XOR for Sum ($S = A \\oplus B$) and AND for Carry ($C = A \\cdot B$).',
          },
          {
            es: 'Un multiplexor (MUX) selecciona una de $2^n$ entradas mediante $n$ líneas de control.',
            en: 'A multiplexer (MUX) selects one of $2^n$ data inputs using $n$ select lines.',
          },
          {
            es: 'Los mapas de Karnaugh agrupan potencias de $2$ ($1, 2, 4, 8$) de unos adyacentes.',
            en: 'Karnaugh maps group adjacent 1s in powers of $2$ ($1, 2, 4, 8$).',
          },
        ],
        [
          {
            es: '¿Cuántas líneas de selección necesita un multiplexor $8$ a $1$?',
            en: 'How many select lines does an $8$-to-$1$ multiplexer need?',
          },
          [
            {
              es: '$2^n = 8 \\Rightarrow n = 3$ líneas de selección.',
              en: '$2^n = 8 \\Rightarrow n = 3$ select lines.',
            },
          ],
          { es: '$3$ líneas de selección', en: '$3$ select lines' },
        ],
        {
          es: 'S = A \\oplus B \\quad\\cdot\\quad C_{\\text{out}} = A \\cdot B',
          en: 'S = A \\oplus B \\quad\\cdot\\quad C_{\\text{out}} = A \\cdot B',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué dos puertas forman un semisumador binario (Half Adder)?',
            en: 'Which two logic gates form a binary Half Adder?',
          },
          [
            { es: 'XOR y AND', en: 'XOR and AND' },
            { es: 'OR y NOT', en: 'OR and NOT' },
            { es: 'NOR y NOT', en: 'NOR and NOT' },
            { es: 'Solo dos puertas OR', en: 'Two OR gates only' },
          ],
          0,
          { es: 'Suma $= A \\oplus B$ y Acarreo $= A \\cdot B$.', en: 'Sum $= A \\oplus B$ and Carry $= A \\cdot B$.' },
        ],
        [
          {
            es: '¿Cuántas entradas de datos tiene un MUX con $4$ bits de selección?',
            en: 'How many data inputs does a MUX with $4$ select bits have?',
          },
          [
            { es: '$16$', en: '$16$' },
            { es: '$8$', en: '$8$' },
            { es: '$4$', en: '$4$' },
            { es: '$32$', en: '$32$' },
          ],
          0,
          { es: '$2^4 = 16$ canales seleccionables.', en: '$2^4 = 16$ selectable input channels.' },
        ],
        [
          {
            es: 'En un mapa de Karnaugh, ¿qué tamaños de grupo son válidos?',
            en: 'In a Karnaugh map, which group sizes are valid?',
          },
          [
            { es: 'Potencias de $2$ ($1, 2, 4, 8\\dots$)', en: 'Powers of $2$ ($1, 2, 4, 8\\dots$)' },
            { es: 'Cualquier número impar', en: 'Any odd number' },
            { es: 'Solo múltiplos de $3$', en: 'Multiples of $3$ only' },
            { es: 'Grupos en diagonal', en: 'Diagonal groups' },
          ],
          0,
          {
            es: 'Solo grupos de tamaño $2^k$ eliminan exactamente $k$ variables.',
            en: 'Only rectangular groups of $2^k$ cells eliminate exactly $k$ variables.',
          },
        ],
        [
          {
            es: '¿A qué se simplifica $A + A\\cdot B$ en álgebra booleana?',
            en: 'What does $A + A\\cdot B$ simplify to in Boolean algebra?',
          },
          [
            { es: '$A$ (ley de absorción)', en: '$A$ (absorption law)' },
            { es: '$B$', en: '$B$' },
            { es: '$A\\cdot B$', en: '$A\\cdot B$' },
            { es: '$0$', en: '$0$' },
          ],
          0,
          { es: '$A(1 + B) = A \\cdot 1 = A$.', en: '$A(1 + B) = A \\cdot 1 = A$.' },
        ],
      ],
      [
        'bac-el-03-2',
        {
          es: 'Modulación por Ancho de Pulso (PWM) y Microcontroladores',
          en: 'Pulse-Width Modulation (PWM) & Microcontrollers',
        },
        {
          es: 'Controla el brillo de LEDs y velocidad de motores DC variando el ciclo de trabajo de una señal digital.',
          en: 'Control LED brightness and DC motor speed by varying the duty cycle of a square wave.',
        },
        [
          {
            es: 'Ciclo de trabajo (Duty Cycle): $D = t_{\\text{ON}} / T$ (entre $0\\%$ y $100\\%$).',
            en: 'Duty Cycle: $D = t_{\\text{ON}} / T$ (from $0\\%$ to $100\\%$).',
          },
          {
            es: 'Tensión media equivalente: $V_{\\text{avg}} = D \\cdot V_{\\max}$.',
            en: 'Equivalent average voltage: $V_{\\text{avg}} = D \\cdot V_{\\max}$.',
          },
          {
            es: 'Al conmutar rápido ($\\text{kHz}$), el transistor disipa muy poca potencia en calor.',
            en: 'By switching rapidly ($\\text{kHz}$), the transistor wastes very little power as heat.',
          },
        ],
        [
          {
            es: 'Una señal PWM de $5\\text{ V}$ tiene un Duty Cycle del $40\\%$. Calcula su tensión media.',
            en: 'A $5\\text{ V}$ PWM signal has a $40\\%$ duty cycle. Calculate its average voltage.',
          },
          [
            {
              es: '$V_{\\text{avg}} = 0.40 \\times 5\\text{ V} = 2.0\\text{ V}$.',
              en: '$V_{\\text{avg}} = 0.40 \\times 5\\text{ V} = 2.0\\text{ V}$.',
            },
          ],
          { es: '$2.0\\text{ V}$', en: '$2.0\\text{ V}$' },
        ],
        {
          es: 'V_{\\text{avg}} = \\frac{t_{\\text{ON}}}{T}\\,V_{\\max}',
          en: 'V_{\\text{avg}} = \\frac{t_{\\text{ON}}}{T}\\,V_{\\max}',
        },
        'wave_phasor',
        [
          {
            es: 'Si una señal PWM de $12\\text{ V}$ tiene Duty Cycle $25\\%$, ¿cuál es su voltaje medio?',
            en: 'If a $12\\text{ V}$ PWM signal has a $25\\%$ duty cycle, what is its average voltage?',
          },
          [
            { es: '$3\\text{ V}$', en: '$3\\text{ V}$' },
            { es: '$6\\text{ V}$', en: '$6\\text{ V}$' },
            { es: '$9\\text{ V}$', en: '$9\\text{ V}$' },
            { es: '$4\\text{ V}$', en: '$4\\text{ V}$' },
          ],
          0,
          { es: '$0.25 \\times 12\\text{ V} = 3\\text{ V}$.', en: '$0.25 \\times 12\\text{ V} = 3\\text{ V}$.' },
        ],
        [
          {
            es: '¿Por qué se prefiere PWM a una resistencia variable para regular un motor DC?',
            en: 'Why is PWM preferred over a variable resistor for controlling a DC motor?',
          },
          [
            {
              es: 'Mucho mayor eficiencia energética y menos calor',
              en: 'Much higher power efficiency and far less heat dissipation',
            },
            { es: 'Porque elimina la necesidad de voltaje', en: 'Because it eliminates the need for voltage' },
            { es: 'Porque reduce la frecuencia a $0\\text{ Hz}$', en: 'Because it drops frequency to $0\\text{ Hz}$' },
            { es: 'Porque convierte DC en radio AM', en: 'Because it converts DC into AM radio' },
          ],
          0,
          {
            es: 'El transistor en conmutación casi no disipa potencia intermedia.',
            en: 'A fast-switching transistor dissipates almost zero intermediate resistive heat.',
          },
        ],
        [
          {
            es: 'Si el período de un PWM es $2\\text{ ms}$, ¿cuál es su frecuencia?',
            en: 'If a PWM period is $2\\text{ ms}$, what is its frequency?',
          },
          [
            { es: '$500\\text{ Hz}$', en: '$500\\text{ Hz}$' },
            { es: '$2000\\text{ Hz}$', en: '$2000\\text{ Hz}$' },
            { es: '$2\\text{ Hz}$', en: '$2\\text{ Hz}$' },
            { es: '$50\\text{ Hz}$', en: '$50\\text{ Hz}$' },
          ],
          0,
          { es: '$f = 1 / T = 1 / 0.002\\text{ s} = 500\\text{ Hz}$.', en: '$f = 1 / T = 1 / 0.002\\text{ s} = 500\\text{ Hz}$.' },
        ],
        [
          {
            es: '¿Qué protocolo serie usa las líneas SDA y SCL para conectar varios sensores con 2 cables?',
            en: 'Which serial bus uses SDA and SCL lines to connect multiple sensors over 2 wires?',
          },
          [
            { es: '$\\text{I}^2\\text{C}$', en: '$\\text{I}^2\\text{C}$' },
            { es: 'HDMI', en: 'HDMI' },
            { es: 'VGA', en: 'VGA' },
            { es: 'SATA', en: 'SATA' },
          ],
          0,
          {
            es: '$\\text{I}^2\\text{C}$ usa reloj compartido (SCL) y datos bidireccionales (SDA).',
            en: '$\\text{I}^2\\text{C}$ uses a shared clock line (SCL) and bidirectional data line (SDA).',
          },
        ],
      ],
    ],
  ],
];

const ELEC_UNI: TopicTuple[] = [
  [
    'uni-el-01',
    { es: 'Bloque 1 · Señales y Filtros AC', en: 'Unit 1 · AC Signals & Filters' },
    {
      es: 'Tema 1: Impedancia Compleja, Fasores y Filtros de Bode',
      en: 'Topic 1: Complex Impedance, Phasors & Bode Filters',
    },
    {
      es: 'Analiza circuitos RLC en régimen sinusoidal estacionario y calcula frecuencias de corte.',
      en: 'Analyze RLC circuits in sinusoidal steady state and compute cutoff frequencies.',
    },
    'waves',
    [
      [
        'uni-el-01-1',
        { es: 'Impedancia Compleja y Resonancia RLC', en: 'Complex Impedance & RLC Resonance' },
        {
          es: 'Representa bobinas y condensadores en el dominio frecuencial: $Z_L = j\\omega L$ y $Z_C = 1/(j\\omega C)$.',
          en: 'Represent inductors and capacitors in the frequency domain: $Z_L = j\\omega L$ and $Z_C = 1/(j\\omega C)$.',
        },
        [
          {
            es: 'A bajas frecuencias un condensador presenta alta reactancia; a altas frecuencias deja pasar la señal.',
            en: 'At low frequencies a capacitor exhibits high reactance; at high frequencies it passes the signal.',
          },
          {
            es: 'En resonancia serie RLC, $X_L = X_C$ y la impedancia es puramente resistiva ($Z = R$).',
            en: 'At series RLC resonance, $X_L = X_C$ and impedance becomes purely resistive ($Z = R$).',
          },
          {
            es: 'Frecuencia de resonancia: $f_0 = 1 / (2\\pi\\sqrt{LC})$.',
            en: 'Resonant frequency: $f_0 = 1 / (2\\pi\\sqrt{LC})$.',
          },
        ],
        [
          {
            es: 'Calcula la frecuencia de corte $f_c$ de un filtro RC paso bajo con $R = 1\\text{ k}\\Omega$ y $C = 159\\text{ nF}$.',
            en: 'Compute the cutoff frequency $f_c$ of a low-pass RC filter with $R = 1\\text{ k}\\Omega$ and $C = 159\\text{ nF}$.',
          },
          [
            {
              es: '$f_c = 1 / (2\\pi \\cdot 1000 \\cdot 159\\times 10^{-9}) \\approx 1000\\text{ Hz} = 1\\text{ kHz}$.',
              en: '$f_c = 1 / (2\\pi \\cdot 1000 \\cdot 159\\times 10^{-9}) \\approx 1000\\text{ Hz} = 1\\text{ kHz}$.',
            },
          ],
          { es: '$f_c \\approx 1\\text{ kHz}$', en: '$f_c \\approx 1\\text{ kHz}$' },
        ],
        {
          es: 'Z_C = \\frac{1}{j\\omega C} \\quad\\cdot\\quad Z_L = j\\omega L \\quad\\cdot\\quad f_c = \\frac{1}{2\\pi RC} \\quad\\cdot\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
          en: 'Z_C = \\frac{1}{j\\omega C} \\quad\\cdot\\quad Z_L = j\\omega L \\quad\\cdot\\quad f_c = \\frac{1}{2\\pi RC} \\quad\\cdot\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuál es la ganancia en decibelios en la frecuencia de corte $f_c$ de un filtro de primer orden?',
            en: 'What is the gain in decibels at the cutoff frequency $f_c$ of a first-order filter?',
          },
          [
            { es: '$-3\\text{ dB}$ ($70.7\\%$ amplitud)', en: '$-3\\text{ dB}$ ($70.7\\%$ amplitude)' },
            { es: '$0\\text{ dB}$', en: '$0\\text{ dB}$' },
            { es: '$-20\\text{ dB}$', en: '$-20\\text{ dB}$' },
            { es: '$-60\\text{ dB}$', en: '$-60\\text{ dB}$' },
          ],
          0,
          {
            es: '$20\\log_{10}(1/\\sqrt{2}) \\approx -3.01\\text{ dB}$ (mitad de potencia).',
            en: '$20\\log_{10}(1/\\sqrt{2}) \\approx -3.01\\text{ dB}$ (half-power point).',
          },
        ],
        [
          {
            es: '¿Con qué pendiente atenúa un filtro RC paso bajo de primer orden por encima de $f_c$?',
            en: 'At what slope does a first-order RC low-pass filter roll off above $f_c$?',
          },
          [
            { es: '$-20\\text{ dB/década}$', en: '$-20\\text{ dB/decade}$' },
            { es: '$-3\\text{ dB/década}$', en: '$-3\\text{ dB/decade}$' },
            { es: '$-60\\text{ dB/década}$', en: '$-60\\text{ dB/decade}$' },
            { es: '$0\\text{ dB/década}$', en: '$0\\text{ dB/decade}$' },
          ],
          0,
          {
            es: 'Cada polo real introduce $-20\\text{ dB}$ por década de frecuencia.',
            en: 'Each real pole adds a $-20\\text{ dB}$ per decade attenuation slope.',
          },
        ],
        [
          {
            es: 'En resonancia de un circuito RLC serie, ¿cuánto vale la reactancia total $X_L - X_C$?',
            en: 'At series RLC resonance, what is the net reactance $X_L - X_C$?',
          },
          [
            { es: '$0\\,\\Omega$', en: '$0\\,\\Omega$' },
            { es: 'Infinito', en: 'Infinite' },
            { es: '$R^2$', en: '$R^2$' },
            { es: '$2\\pi f$', en: '$2\\pi f$' },
          ],
          0,
          {
            es: 'Las reactancias inductiva y capacitiva se cancelan exactamente en $f_0$.',
            en: 'Inductive and capacitive reactances cancel identically at $f_0$.',
          },
        ],
        [
          {
            es: '¿Qué ángulo de fase existe entre tensión y corriente en un condensador ideal en AC?',
            en: 'What phase angle separates voltage and current in an ideal AC capacitor?',
          },
          [
            { es: 'La corriente adelanta $90^\\circ$ a la tensión', en: 'Current leads voltage by $90^\\circ$' },
            { es: 'Están en fase ($0^\\circ$)', en: 'They are in phase ($0^\\circ$)' },
            { es: 'La corriente atrasa $90^\\circ$', en: 'Current lags voltage by $90^\\circ$' },
            { es: '$180^\\circ$ fijos', en: 'Fixed $180^\\circ$' },
          ],
          0,
          {
            es: 'En un condensador $I = C\\,dV/dt$, lo que equivale a multiplicar por $j$ ($+90^\\circ$).',
            en: 'For a capacitor $I = C\\,dV/dt$, corresponding to multiplication by $j$ ($+90^\\circ$).',
          },
        ],
      ],
      [
        'uni-el-01-2',
        {
          es: 'Muestreo de Nyquist-Shannon y Procesamiento Digital (DSP)',
          en: 'Nyquist–Shannon Sampling & Digital Signal Processing (DSP)',
        },
        {
          es: 'Digitaliza señales continuas sin aliasing y aplica transformadas de Fourier.',
          en: 'Digitize continuous signals without aliasing and apply Fast Fourier Transforms.',
        },
        [
          {
            es: 'Teorema de Nyquist-Shannon: $f_s > 2 \\cdot f_{\\max}$ para reconstruir una señal sin solapamiento (aliasing).',
            en: 'Nyquist–Shannon theorem: $f_s > 2 \\cdot f_{\\max}$ to reconstruct a band-limited signal without aliasing.',
          },
          {
            es: 'Un filtro anti-aliasing paso bajo se coloca siempre antes del ADC.',
            en: 'An analog low-pass anti-aliasing filter must always precede the ADC.',
          },
          {
            es: 'La FFT calcula la DFT en $O(N\\log N)$ operaciones en lugar de $O(N^2)$.',
            en: 'The FFT computes the DFT in $O(N\\log N)$ operations instead of $O(N^2)$.',
          },
        ],
        [
          {
            es: 'El oído humano percibe hasta $20\\text{ kHz}$. ¿Por qué el audio CD muestrea a $44.1\\text{ kHz}$?',
            en: 'Human hearing reaches $20\\text{ kHz}$. Why does CD audio sample at $44.1\\text{ kHz}$?',
          },
          [
            {
              es: '$2 \\times 20\\text{ kHz} = 40\\text{ kHz}$ (frecuencia de Nyquist).',
              en: '$2 \\times 20\\text{ kHz} = 40\\text{ kHz}$ (Nyquist rate).',
            },
            {
              es: '$44.1\\text{ kHz}$ deja margen para la transición del filtro anti-aliasing.',
              en: '$44.1\\text{ kHz}$ leaves roll-off transition margin for the anti-aliasing filter.',
            },
          ],
          { es: '$44.1\\text{ kHz} > 2 \\times 20\\text{ kHz}$', en: '$44.1\\text{ kHz} > 2 \\times 20\\text{ kHz}$' },
        ],
        {
          es: 'f_s > 2\\,f_{\\max} \\quad\\cdot\\quad \\text{FFT} = O(N\\log N)',
          en: 'f_s > 2\\,f_{\\max} \\quad\\cdot\\quad \\text{FFT} = O(N\\log N)',
        },
        'interference_demo',
        [
          {
            es: 'Si una señal tiene componentes hasta $5\\text{ kHz}$, ¿cuál es la frecuencia mínima de muestreo de Nyquist?',
            en: 'If a signal contains components up to $5\\text{ kHz}$, what is the minimum Nyquist sampling rate?',
          },
          [
            { es: '$10\\text{ kHz}$', en: '$10\\text{ kHz}$' },
            { es: '$5\\text{ kHz}$', en: '$5\\text{ kHz}$' },
            { es: '$2.5\\text{ kHz}$', en: '$2.5\\text{ kHz}$' },
            { es: '$1\\text{ kHz}$', en: '$1\\text{ kHz}$' },
          ],
          0,
          { es: 'Se requiere estrictamente $f_s > 2 \\cdot f_{\\max} = 10\\text{ kHz}$.', en: 'Strictly $f_s > 2 \\cdot f_{\\max} = 10\\text{ kHz}$ is required.' },
        ],
        [
          {
            es: '¿Cómo se llama la distorsión que aparece al muestrear por debajo de la tasa de Nyquist?',
            en: 'What is the distortion called when sampling below the Nyquist rate?',
          },
          [
            { es: 'Aliasing', en: 'Aliasing' },
            { es: 'Saturación térmica', en: 'Thermal saturation' },
            { es: 'Efecto Doppler', en: 'Doppler effect' },
            { es: 'Histéresis magnética', en: 'Magnetic hysteresis' },
          ],
          0,
          {
            es: 'Las frecuencias altas se repliegan apareciendo como falsas frecuencias bajas.',
            en: 'High frequencies fold back and masquerade as false low frequencies.',
          },
        ],
        [
          {
            es: '¿Por qué se usa la FFT en análisis espectral en tiempo real?',
            en: 'Why is the FFT used for real-time spectral analysis?',
          },
          [
            {
              es: 'Reduce el coste de $O(N^2)$ a $O(N\\log N)$',
              en: 'It cuts computational complexity from $O(N^2)$ down to $O(N\\log N)$',
            },
            { es: 'Elimina el teorema de Nyquist', en: 'It removes the Nyquist theorem' },
            { es: 'No necesita números complejos', en: 'It avoids complex numbers' },
            { es: 'Aumenta el ruido térmico', en: 'It boosts thermal noise' },
          ],
          0,
          {
            es: 'La factorización de Cooley-Tukey acelera masivamente el cálculo espectral.',
            en: 'The Cooley–Tukey divide-and-conquer algorithm dramatically speeds up spectrum computation.',
          },
        ],
        [
          {
            es: '¿Dónde debe situarse el filtro anti-aliasing en una cadena de adquisición?',
            en: 'Where must the anti-aliasing filter be placed in a signal-acquisition chain?',
          },
          [
            { es: 'Antes del ADC (en dominio analógico)', en: 'Before the ADC (in the analog domain)' },
            { es: 'Después del DAC únicamente', en: 'Only after the DAC' },
            { es: 'Dentro de la memoria flash', en: 'Inside flash memory' },
            { es: 'En el cable de alimentación AC', en: 'On the AC power cord' },
          ],
          0,
          {
            es: 'Una vez producido el aliasing digital, no puede eliminarse por software.',
            en: 'Once digital aliasing occurs during sampling, software cannot undo it.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-el-02',
    { es: 'Bloque 2 · Sistemas Digitales Secuenciales', en: 'Unit 2 · Sequential Digital Systems' },
    {
      es: 'Tema 2: Flip-Flops, Máquinas de Estados (FSM) y Arquitectura',
      en: 'Topic 2: Flip-Flops, Finite State Machines & Power Converters',
    },
    {
      es: 'Diseña memoria síncrona, registros de desplazamiento y autómatas Moore/Mealy.',
      en: 'Design synchronous registers, Moore/Mealy state machines, and high-efficiency DC-DC converters.',
    },
    'circuits',
    [
      [
        'uni-el-02-1',
        { es: 'Biestables (Flip-Flops D) y Temporización Síncrona', en: 'D Flip-Flops & Synchronous Timing' },
        {
          es: 'Aprende cómo los flancos de reloj sincronizan registros y limitan la frecuencia máxima de un procesador.',
          en: 'Learn how clock edges synchronize registers and set the maximum clock frequency of a CPU.',
        },
        [
          {
            es: 'Un Flip-Flop D captura la entrada $D$ en el flanco de subida del reloj (CLK).',
            en: 'A D flip-flop captures input $D$ on the rising edge of the clock (CLK).',
          },
          {
            es: 'Condición de frecuencia máxima: $T_{\\text{clk}} \\ge t_{cq} + t_{\\text{comb}} + t_{\\text{setup}}$.',
            en: 'Max frequency constraint: $T_{\\text{clk}} \\ge t_{cq} + t_{\\text{comb}} + t_{\\text{setup}}$.',
          },
          {
            es: 'Las violaciones de setup o hold pueden inducir metaestabilidad.',
            en: 'Setup or hold timing violations can trigger metastability.',
          },
        ],
        [
          {
            es: 'Si $t_{cq} = 1\\text{ ns}$, $t_{\\text{comb}} = 7\\text{ ns}$ y $t_{\\text{setup}} = 2\\text{ ns}$, halla $f_{\\max}$.',
            en: 'Given $t_{cq} = 1\\text{ ns}$, $t_{\\text{comb}} = 7\\text{ ns}$, and $t_{\\text{setup}} = 2\\text{ ns}$, find $f_{\\max}$.',
          },
          [
            { es: '$T_{\\min} = 1 + 7 + 2 = 10\\text{ ns}$.', en: '$T_{\\min} = 1 + 7 + 2 = 10\\text{ ns}$.' },
            {
              es: '$f_{\\max} = 1 / (10\\times 10^{-9}) = 100\\text{ MHz}$.',
              en: '$f_{\\max} = 1 / (10\\times 10^{-9}) = 100\\text{ MHz}$.',
            },
          ],
          { es: '$f_{\\max} = 100\\text{ MHz}$', en: '$f_{\\max} = 100\\text{ MHz}$' },
        ],
        {
          es: 'T_{\\text{clk}} \\ge t_{cq} + t_{\\text{comb}} + t_{\\text{setup}}',
          en: 'T_{\\text{clk}} \\ge t_{cq} + t_{\\text{comb}} + t_{\\text{setup}}',
        },
        'wave_phasor',
        [
          {
            es: '¿En qué momento actualiza su salida $Q$ un Flip-Flop D disparado por flanco positivo?',
            en: 'When does a positive-edge-triggered D flip-flop update its output $Q$?',
          },
          [
            {
              es: 'En la transición de $0$ a $1$ del reloj (CLK)',
              en: 'On the $0$-to-$1$ rising transition of the clock (CLK)',
            },
            { es: 'Continuamente sin reloj', en: 'Continuously without a clock' },
            { es: 'Solo al desconectar la batería', en: 'Only when unplugging the battery' },
            { es: 'Al bajar la temperatura', en: 'As temperature drops' },
          ],
          0,
          {
            es: 'El disparo por flanco sincroniza toda la lógica secuencial.',
            en: 'Edge triggering keeps the entire sequential pipeline synchronized.',
          },
        ],
        [
          {
            es: 'Si el camino crítico dura $T_{\\min} = 5\\text{ ns}$, ¿cuál es la frecuencia máxima de reloj?',
            en: 'If the critical path takes $T_{\\min} = 5\\text{ ns}$, what is the maximum clock frequency?',
          },
          [
            { es: '$200\\text{ MHz}$', en: '$200\\text{ MHz}$' },
            { es: '$50\\text{ MHz}$', en: '$50\\text{ MHz}$' },
            { es: '$5\\text{ GHz}$', en: '$5\\text{ GHz}$' },
            { es: '$20\\text{ MHz}$', en: '$20\\text{ MHz}$' },
          ],
          0,
          { es: '$f_{\\max} = 1 / (5\\times 10^{-9}\\text{ s}) = 200\\text{ MHz}$.', en: '$f_{\\max} = 1 / (5\\times 10^{-9}\\text{ s}) = 200\\text{ MHz}$.' },
        ],
        [
          {
            es: '¿Qué técnica divide la lógica combinacional en etapas con registros para subir la frecuencia?',
            en: 'What technique splits combinational logic into shorter stages with intermediate registers to raise clock speed?',
          },
          [
            { es: 'Segmentación (Pipelining)', en: 'Pipelining' },
            { es: 'Overclocking sin reloj', en: 'Clockless overclocking' },
            { es: 'Eliminación de Flip-Flops', en: 'Removing flip-flops' },
            { es: 'Cortocircuito virtual', en: 'Virtual shorting' },
          ],
          0,
          {
            es: 'El pipelining acorta $t_{\\text{comb}}$ entre registros, incrementando el throughput.',
            en: 'Pipelining shortens $t_{\\text{comb}}$ between registers, boosting clock rate and throughput.',
          },
        ],
        [
          {
            es: '¿En qué se diferencia una máquina de Moore de una de Mealy?',
            en: 'How does a Moore machine differ from a Mealy machine?',
          },
          [
            {
              es: 'Moore depende solo del estado; Mealy depende del estado y las entradas',
              en: 'Moore depends only on state; Mealy depends on both state and current inputs',
            },
            { es: 'Moore no usa reloj', en: 'Moore has no clock' },
            { es: 'Mealy solo tiene $1$ estado', en: 'Mealy has only $1$ state' },
            { es: 'Son exactamente idénticas', en: 'They are completely identical' },
          ],
          0,
          {
            es: 'Las salidas de Moore cambian de forma síncrona con el estado.',
            en: 'Moore outputs change strictly synchronously with state transitions.',
          },
        ],
      ],
      [
        'uni-el-02-2',
        { es: 'Electrónica de Potencia: Convertidores Buck y Boost', en: 'Power Electronics: Buck & Boost Converters' },
        {
          es: 'Regula tensiones DC con alta eficiencia ($>90\\%$) usando inductores, MOSFETs y conmutación.',
          en: 'Regulate DC voltages at $>90\\%$ efficiency using inductors, MOSFETs, and PWM switching.',
        },
        [
          {
            es: 'Convertidor Buck (reductor) en modo continuo: $V_{\\text{out}} = D \\cdot V_{\\text{in}}$.',
            en: 'Buck (step-down) converter in CCM: $V_{\\text{out}} = D \\cdot V_{\\text{in}}$.',
          },
          {
            es: 'Convertidor Boost (elevador) en modo continuo: $V_{\\text{out}} = V_{\\text{in}} / (1 - D)$.',
            en: 'Boost (step-up) converter in CCM: $V_{\\text{out}} = V_{\\text{in}} / (1 - D)$.',
          },
          {
            es: 'A diferencia de reguladores lineales (LDO), no queman el exceso de tensión en calor.',
            en: 'Unlike linear regulators (LDOs), they do not burn excess voltage off as heat.',
          },
        ],
        [
          {
            es: 'Un convertidor Buck recibe $24\\text{ V}$ y opera con Duty Cycle $D = 0.25$. Calcula $V_{\\text{out}}$.',
            en: 'A Buck converter takes $24\\text{ V}$ and runs at duty cycle $D = 0.25$. Find $V_{\\text{out}}$.',
          },
          [
            {
              es: '$V_{\\text{out}} = 0.25 \\times 24\\text{ V} = 6\\text{ V}$.',
              en: '$V_{\\text{out}} = 0.25 \\times 24\\text{ V} = 6\\text{ V}$.',
            },
          ],
          { es: '$V_{\\text{out}} = 6\\text{ V}$', en: '$V_{\\text{out}} = 6\\text{ V}$' },
        ],
        {
          es: '\\text{Buck}: V_{\\text{out}} = D\\,V_{\\text{in}} \\quad\\cdot\\quad \\text{Boost}: V_{\\text{out}} = \\frac{V_{\\text{in}}}{1 - D}',
          en: '\\text{Buck}: V_{\\text{out}} = D\\,V_{\\text{in}} \\quad\\cdot\\quad \\text{Boost}: V_{\\text{out}} = \\frac{V_{\\text{in}}}{1 - D}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué salida ideal produce un convertidor Boost con $V_{\\text{in}} = 5\\text{ V}$ y $D = 0.5$?',
            en: 'What ideal output does a Boost converter deliver with $V_{\\text{in}} = 5\\text{ V}$ and $D = 0.5$?',
          },
          [
            { es: '$10\\text{ V}$', en: '$10\\text{ V}$' },
            { es: '$2.5\\text{ V}$', en: '$2.5\\text{ V}$' },
            { es: '$5\\text{ V}$', en: '$5\\text{ V}$' },
            { es: '$20\\text{ V}$', en: '$20\\text{ V}$' },
          ],
          0,
          { es: '$V_{\\text{out}} = 5 / (1 - 0.5) = 10\\text{ V}$.', en: '$V_{\\text{out}} = 5 / (1 - 0.5) = 10\\text{ V}$.' },
        ],
        [
          {
            es: '¿Qué tipo de convertidor DC-DC reduce la tensión con alta eficiencia?',
            en: 'Which DC-DC switching topology steps down voltage with high efficiency?',
          },
          [
            { es: 'Buck', en: 'Buck' },
            { es: 'Boost', en: 'Boost' },
            { es: 'Rectificador de media onda', en: 'Half-wave rectifier' },
            { es: 'Divisor resistivo', en: 'Resistive divider' },
          ],
          0,
          {
            es: 'El Buck reduce $V_{\\text{out}} = D \\cdot V_{\\text{in}}$ almacenando energía en un inductor.',
            en: 'A Buck converter steps down $V_{\\text{out}} = D \\cdot V_{\\text{in}}$ using magnetic storage in an inductor.',
          },
        ],
        [
          {
            es: '¿Qué función cumple el inductor en un convertidor conmutado?',
            en: 'What role does the inductor play in a switching DC-DC converter?',
          },
          [
            {
              es: 'Almacenar energía magnética y suavizar la corriente',
              en: 'Storing magnetic energy and smoothing output current',
            },
            { es: 'Convertir corriente en luz', en: 'Converting current into light' },
            { es: 'Actuar como fusible permanente', en: 'Acting as a permanent fuse' },
            { es: 'Aumentar las pérdidas térmicas', en: 'Increasing thermal losses' },
          ],
          0,
          {
            es: 'El inductor resiste cambios bruscos de corriente ($V = L\\,di/dt$).',
            en: 'An inductor opposes sudden current jumps via $V = L\\,di/dt$.',
          },
        ],
        [
          {
            es: 'Si un regulador lineal baja de $12\\text{ V}$ a $3\\text{ V}$ suministrando $1\\text{ A}$, ¿cuánta potencia pierde en calor?',
            en: 'If a linear regulator drops $12\\text{ V}$ down to $3\\text{ V}$ at $1\\text{ A}$, how much power is wasted as heat?',
          },
          [
            { es: '$9\\text{ W}$', en: '$9\\text{ W}$' },
            { es: '$3\\text{ W}$', en: '$3\\text{ W}$' },
            { es: '$12\\text{ W}$', en: '$12\\text{ W}$' },
            { es: '$0\\text{ W}$', en: '$0\\text{ W}$' },
          ],
          0,
          {
            es: '$P_{\\text{disipada}} = (12 - 3)\\text{ V} \\times 1\\text{ A} = 9\\text{ W}$ (eficiencia de solo $25\\%$).',
            en: '$P_{\\text{loss}} = (12 - 3)\\text{ V} \\times 1\\text{ A} = 9\\text{ W}$ (only $25\\%$ efficiency).',
          },
        ],
      ],
    ],
  ],
  [
    'uni-el-03',
    { es: 'Bloque 3 · Control y Sistemas Embebidos', en: 'Unit 3 · Control & Embedded Systems' },
    {
      es: 'Tema 3: Control PID y Estabilidad de Sistemas',
      en: 'Topic 3: PID Control, Stability & Real-Time Systems (RTOS)',
    },
    {
      es: 'Sintoniza lazos cerrados Proporcional-Integral-Derivativo para robótica, drones y procesos industriales.',
      en: 'Tune Proportional-Integral-Derivative closed loops and deterministic embedded RTOS drivers.',
    },
    'waves',
    [
      [
        'uni-el-03-1',
        { es: 'Controlador PID: Términos P, I y D', en: 'PID Controller: P, I & D Terms' },
        {
          es: 'Combina respuesta inmediata (P), eliminación de error estacionario (I) y amortiguamiento (D).',
          en: 'Combine immediate response (P), zero steady-state error (I), and overshoot damping (D).',
        },
        [
          {
            es: '$u(t) = K_p e(t) + K_i \\int e(t)\\,dt + K_d \\frac{de}{dt}$.',
            en: '$u(t) = K_p e(t) + K_i \\int e(t)\\,dt + K_d \\frac{de}{dt}$.',
          },
          {
            es: 'P reduce el error actual; I acumula errores pasados; D frena cambios bruscos y sobreoscilación.',
            en: 'P scales with current error; I accumulates past error; D damps rapid changes and overshoot.',
          },
          {
            es: 'Un $K_p$ excesivo genera oscilaciones sostenidas o inestabilidad.',
            en: 'Excessive $K_p$ induces sustained oscillations or instability.',
          },
        ],
        [
          {
            es: 'Un dron oscila demasiado alrededor de la altura deseada. ¿Qué ganancia ayuda a amortiguar la oscilación?',
            en: 'A drone oscillates excessively around its target altitude. Which gain adjustment damps the oscillation?',
          },
          [
            {
              es: 'Aumentar moderadamente el término derivativo $K_d$ (o reducir $K_p$).',
              en: 'Moderately increase derivative gain $K_d$ (or reduce proportional gain $K_p$).',
            },
          ],
          { es: 'Aumentar $K_d$ / reducir $K_p$', en: 'Increase $K_d$ / reduce $K_p$' },
        ],
        {
          es: 'u(t) = K_p e + K_i\\int e\\,dt + K_d\\frac{de}{dt}',
          en: 'u(t) = K_p e + K_i\\int e\\,dt + K_d\\frac{de}{dt}',
        },
        'wave_phasor',
        [
          {
            es: '¿Qué término del PID elimina el error en régimen permanente (steady-state error)?',
            en: 'Which PID term eliminates steady-state error?',
          },
          [
            { es: 'Integral (I)', en: 'Integral (I)' },
            { es: 'Derivativo (D)', en: 'Derivative (D)' },
            { es: 'Proporcional puro (P)', en: 'Pure Proportional (P)' },
            { es: 'Ninguno', en: 'None' },
          ],
          0,
          {
            es: 'La integral acumula cualquier pequeño error residual hasta anularlo.',
            en: 'The integral term integrates any persistent offset until steady-state error vanishes.',
          },
        ],
        [
          {
            es: '¿Qué efecto tiene el término derivativo (D) sobre la respuesta del sistema?',
            en: 'How does the derivative term (D) affect closed-loop transient response?',
          },
          [
            {
              es: 'Amortigua sobreimpulsos anticipando la velocidad de cambio del error',
              en: 'It damps overshoot by responding to the rate of change of error',
            },
            { es: 'Aumenta el error estacionario', en: 'It increases steady-state error' },
            { es: 'Retrasa la reacción indefinidamente', en: 'It delays response indefinitely' },
            { es: 'Elimina la realimentación', en: 'It removes feedback' },
          ],
          0,
          {
            es: 'El término D actúa como un amortiguador viscoso frente a cambios rápidos.',
            en: 'The D term acts like viscous damping against rapid error swings.',
          },
        ],
        [
          {
            es: '¿Cómo se llama el fenómeno en el que el término integral crece sin control al saturarse el actuador?',
            en: 'What is the phenomenon where the integral term grows uncontrollably while the actuator is saturated?',
          },
          [
            { es: 'Integral Windup', en: 'Integral windup' },
            { es: 'Aliasing', en: 'Aliasing' },
            { es: 'Cortocircuito', en: 'Short circuit' },
            { es: 'Resonancia térmica', en: 'Thermal resonance' },
          ],
          0,
          {
            es: 'El anti-windup congela la integración cuando la salida alcanza sus límites físicos.',
            en: 'Anti-windup clamps integration whenever the actuator hits its physical saturation limits.',
          },
        ],
        [
          {
            es: 'En lazo cerrado, ¿dónde deben ubicarse los polos en el plano $s$ para que un sistema lineal sea estable?',
            en: 'In the $s$-plane, where must all closed-loop poles lie for a linear system to be stable?',
          },
          [
            { es: 'Semiplano izquierdo (parte real negativa)', en: 'Left half-plane (negative real part)' },
            { es: 'Semiplano derecho (parte real positiva)', en: 'Right half-plane (positive real part)' },
            { es: 'En el infinito', en: 'At infinity' },
            { es: 'Sobre el eje real positivo', en: 'On the positive real axis' },
          ],
          0,
          {
            es: '$\\operatorname{Re}(s) < 0$ garantiza exponenciales decrecientes que convergen al equilibrio.',
            en: '$\\operatorname{Re}(s) < 0$ ensures decaying exponentials that settle to equilibrium.',
          },
        ],
      ],
      [
        'uni-el-03-2',
        { es: 'Interrupciones, DMA y Sistemas en Tiempo Real (RTOS)', en: 'Interrupts, DMA & Real-Time OS (RTOS)' },
        {
          es: 'Garantiza respuestas deterministas en microcontroladores de automoción, medicina y aeroespacial.',
          en: 'Guarantee deterministic timing in automotive, medical, and aerospace microcontrollers.',
        },
        [
          {
            es: 'Una interrupción (ISR) suspende el bucle principal para atender eventos urgentes en microsegundos.',
            en: 'An interrupt (ISR) preempts the main loop to handle urgent events within microseconds.',
          },
          {
            es: 'DMA transfiere bloques entre periféricos y RAM sin ocupar la CPU.',
            en: 'DMA transfers data blocks between peripherals and RAM without occupying the CPU.',
          },
          {
            es: 'En un RTOS, la planificación por prioridades (ej. Rate Monotonic) garantiza plazos (deadlines).',
            en: 'In an RTOS, priority scheduling (such as Rate Monotonic) guarantees hard deadlines.',
          },
        ],
        [
          {
            es: 'Un sensor IMU envía datos a $1000\\text{ Hz}$ por SPI. ¿Cómo evitar saturar la CPU esperando cada byte?',
            en: 'An IMU sensor streams data at $1000\\text{ Hz}$ over SPI. How do you avoid stalling the CPU on every byte?',
          },
          [
            {
              es: 'Configurar transferencias SPI por DMA con una interrupción al finalizar el bloque.',
              en: 'Configure DMA-driven SPI transfers with a single interrupt when the block completes.',
            },
          ],
          { es: 'SPI + DMA + ISR corta', en: 'SPI + DMA + short ISR' },
        ],
        {
          es: '\\text{Latencia determinista} \\cdot \\text{ISR breve} + \\text{DMA}',
          en: '\\text{Deterministic latency} \\cdot \\text{Short ISR} + \\text{DMA}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué ventaja ofrece el acceso directo a memoria (DMA)?',
            en: 'What advantage does Direct Memory Access (DMA) provide?',
          },
          [
            {
              es: 'Transfiere datos periférico-RAM liberando a la CPU',
              en: 'Transfers peripheral-to-RAM data while freeing the CPU',
            },
            { es: 'Multiplica el voltaje de alimentación', en: 'Multiplies supply voltage' },
            { es: 'Elimina la memoria caché', en: 'Eliminates cache memory' },
            { es: 'Convierte código C en Python', en: 'Converts C code into Python' },
          ],
          0,
          {
            es: 'El controlador DMA mueve datos en segundo plano sin ciclos de CPU por byte.',
            en: 'The DMA controller moves bytes in the background without per-byte CPU overhead.',
          },
        ],
        [
          {
            es: '¿Cómo debe diseñarse una rutina de servicio de interrupción (ISR)?',
            en: 'How should an Interrupt Service Routine (ISR) be designed?',
          },
          [
            {
              es: 'Corta, rápida y sin esperas bloqueantes',
              en: 'Short, fast, and free of blocking waits',
            },
            { es: 'Con bucles de espera de varios segundos', en: 'With multi-second busy-wait loops' },
            { es: 'Imprimiendo archivos gigantes', en: 'Printing giant log files' },
            { es: 'Sin guardar estado', en: 'Without preserving CPU context' },
          ],
          0,
          {
            es: 'Una ISR larga bloquea otras interrupciones críticas del sistema.',
            en: 'A slow ISR stalls other time-critical interrupts in the system.',
          },
        ],
        [
          {
            es: '¿Qué es la inversión de prioridades en un RTOS?',
            en: 'What is priority inversion in an RTOS?',
          },
          [
            {
              es: 'Una tarea de baja prioridad bloquea a una de alta al retener un recurso',
              en: 'A low-priority task delays a high-priority task by holding a shared resource',
            },
            { es: 'El reloj corre hacia atrás', en: 'The system clock runs backward' },
            { es: 'La RAM se llena de ceros', en: 'RAM fills with zeros' },
            { es: 'Dos CPUs se apagan', en: 'Two CPUs power down' },
          ],
          0,
          {
            es: 'Se resuelve mediante herencia de prioridad (priority inheritance).',
            en: 'It is prevented using priority inheritance protocols on mutexes.',
          },
        ],
        [
          {
            es: '¿Qué distingue a un sistema «Hard Real-Time» (como un airbag o control de vuelo)?',
            en: 'What defines a "Hard Real-Time" system (such as an airbag controller or flight computer)?',
          },
          [
            {
              es: 'Incumplir un plazo temporal se considera un fallo crítico del sistema',
              en: 'Missing a single timing deadline counts as a total system failure',
            },
            { es: 'Debe ser siempre el más barato', en: 'It must always be the cheapest design' },
            { es: 'No usa sensores', en: 'It uses no sensors' },
            { es: 'Solo ejecuta videojuegos', en: 'It only runs video games' },
          ],
          0,
          {
            es: 'En tiempo real duro, la corrección depende tanto del resultado como del instante de entrega.',
            en: 'In hard real-time systems, correctness depends equally on the computed value and its completion time.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-el-04',
    { es: 'Bloque 4 · Análisis de Circuitos y Semiconductores', en: 'Unit 4 · Circuit Analysis & Semiconductors' },
    {
      es: 'Tema 4: Análisis Nodal, de Mallas y Física de Semiconductores',
      en: 'Topic 4: Nodal/Mesh Analysis & Semiconductor Physics',
    },
    {
      es: 'Resuelve redes lineales mediante nodos, mallas y Thévenin/Norton, y modela diodos y transistores en pequeña señal.',
      en: 'Solve linear networks via nodal, mesh, and Thévenin/Norton methods, and model diodes and transistors in small signal.',
    },
    'circuits',
    [
      [
        'uni-el-04-1',
        {
          es: 'Análisis Nodal, de Mallas y Equivalentes de Thévenin/Norton',
          en: 'Nodal & Mesh Analysis and Thévenin/Norton Equivalents',
        },
        {
          es: 'Formula ecuaciones matriciales sistemáticas para cualquier red lineal y reduce subcircuitos a una fuente y resistencia equivalentes.',
          en: 'Formulate systematic matrix equations for any linear network and reduce subcircuits to one equivalent source and resistance.',
        },
        [
          {
            es: 'El análisis nodal aplica LCK ($\\sum I = 0$) en los $N - 1$ nodos no de referencia, formando $G\\cdot\\mathbf{v} = \\mathbf{i}$.',
            en: 'Nodal analysis applies KCL ($\\sum I = 0$) at the $N - 1$ non-reference nodes, yielding $G\\cdot\\mathbf{v} = \\mathbf{i}$.',
          },
          {
            es: 'El análisis de mallas aplica LTK ($\\sum V = 0$) alrededor de cada lazo independiente en circuitos planos.',
            en: 'Mesh analysis applies KVL ($\\sum V = 0$) around each independent loop in planar circuits.',
          },
          {
            es: 'Cualquier red lineal vista desde dos terminales equivale a $V_{\\text{th}} = V_{\\text{oc}}$ en serie con $R_{\\text{th}} = V_{\\text{oc}}/I_{\\text{sc}}$ (o $I_N = I_{\\text{sc}}$ en paralelo con $R_{\\text{th}}$).',
            en: 'Any linear two-terminal network is equivalent to $V_{\\text{th}} = V_{\\text{oc}}$ in series with $R_{\\text{th}} = V_{\\text{oc}}/I_{\\text{sc}}$ (or $I_N = I_{\\text{sc}}$ in parallel with $R_{\\text{th}}$).',
          },
        ],
        [
          {
            es: 'Un divisor de tensión con $V_s = 12\\text{ V}$, $R_1 = 6\\,\\Omega$ y $R_2 = 3\\,\\Omega$ alimenta un puerto de salida sobre $R_2$. Halla $V_{\\text{th}}$, $R_{\\text{th}}$ e $I_N$.',
            en: 'A voltage divider with $V_s = 12\\text{ V}$, $R_1 = 6\\,\\Omega$, and $R_2 = 3\\,\\Omega$ drives an output port across $R_2$. Find $V_{\\text{th}}$, $R_{\\text{th}}$, and $I_N$.',
          },
          [
            {
              es: 'Tensión en circuito abierto: $V_{\\text{th}} = 12 \\cdot \\frac{3}{6 + 3} = 4\\text{ V}$.',
              en: 'Open-circuit voltage: $V_{\\text{th}} = 12 \\cdot \\frac{3}{6 + 3} = 4\\text{ V}$.',
            },
            {
              es: 'Anulando $V_s$ (cortocircuito): $R_{\\text{th}} = R_1 \\parallel R_2 = \\frac{6 \\cdot 3}{6 + 3} = 2\\,\\Omega$.',
              en: 'Deactivating $V_s$ (short circuit): $R_{\\text{th}} = R_1 \\parallel R_2 = \\frac{6 \\cdot 3}{6 + 3} = 2\\,\\Omega$.',
            },
            {
              es: 'Corriente de Norton: $I_N = V_{\\text{th}} / R_{\\text{th}} = 4 / 2 = 2\\text{ A}$.',
              en: 'Norton current: $I_N = V_{\\text{th}} / R_{\\text{th}} = 4 / 2 = 2\\text{ A}$.',
            },
          ],
          {
            es: '$V_{\\text{th}} = 4\\text{ V},\\; R_{\\text{th}} = 2\\,\\Omega,\\; I_N = 2\\text{ A}$',
            en: '$V_{\\text{th}} = 4\\text{ V},\\; R_{\\text{th}} = 2\\,\\Omega,\\; I_N = 2\\text{ A}$',
          },
        ],
        {
          es: 'G \\cdot \\mathbf{v} = \\mathbf{i} \\quad\\cdot\\quad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}} \\quad\\cdot\\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}',
          en: 'G \\cdot \\mathbf{v} = \\mathbf{i} \\quad\\cdot\\quad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}} \\quad\\cdot\\quad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué ley fundamental se plantea en cada nodo no de referencia durante el análisis nodal?',
            en: 'Which fundamental law is written at each non-reference node in nodal analysis?',
          },
          [
            { es: 'Ley de Corrientes de Kirchhoff (LCK: $\\sum I = 0$)', en: 'Kirchhoff’s Current Law (KCL: $\\sum I = 0$)' },
            { es: 'Ley de Inducción de Faraday', en: 'Faraday’s Law of Induction' },
            { es: 'Ley de Tensiones de Kirchhoff exclusivamente en mallas', en: 'Kirchhoff’s Voltage Law around meshes only' },
            { es: 'Teorema de Nyquist', en: 'Nyquist Sampling Theorem' },
          ],
          0,
          {
            es: 'El análisis nodal expresa las corrientes de rama mediante tensiones de nodo y aplica LCK en cada nodo.',
            en: 'Nodal analysis expresses branch currents in terms of node voltages and applies KCL at every node.',
          },
        ],
        [
          {
            es: 'Para calcular $R_{\\text{th}}$ de una red resistiva con fuentes independientes, estas se sustituyen por:',
            en: 'To find $R_{\\text{th}}$ of a resistive network with independent sources, independent sources are replaced by:',
          },
          [
            { es: 'Todas por circuitos abiertos', en: 'All open circuits' },
            { es: 'Fuentes de tensión por cortocircuito ($V = 0$) y de corriente por circuito abierto ($I = 0$)', en: 'Voltage sources by short circuits ($V = 0$) and current sources by open circuits ($I = 0$)' },
            { es: 'Todas por cortocircuitos', en: 'All short circuits' },
            { es: 'Resistencias de $1\\,\\Omega$', en: '$1\\,\\Omega$ resistors' },
          ],
          1,
          {
            es: 'Anular una fuente de tensión fija $V = 0$ (cable ideal); anular una fuente de corriente fija $I = 0$ (rama abierta).',
            en: 'Zeroing a voltage source forces $V = 0$ (ideal wire); zeroing a current source forces $I = 0$ (open branch).',
          },
        ],
        [
          {
            es: 'Si un circuito tiene $V_{\\text{th}} = 10\\text{ V}$ y $R_{\\text{th}} = 5\\,\\Omega$, ¿qué carga $R_L$ recibe la potencia máxima y cuánto vale $P_{\\max}$?',
            en: 'If a circuit has $V_{\\text{th}} = 10\\text{ V}$ and $R_{\\text{th}} = 5\\,\\Omega$, which load $R_L$ receives maximum power and what is $P_{\\max}$?',
          },
          [
            { es: '$R_L = 5\\,\\Omega$ y $P_{\\max} = 5\\text{ W}$', en: '$R_L = 5\\,\\Omega$ and $P_{\\max} = 5\\text{ W}$' },
            { es: '$R_L = 10\\,\\Omega$ y $P_{\\max} = 10\\text{ W}$', en: '$R_L = 10\\,\\Omega$ and $P_{\\max} = 10\\text{ W}$' },
            { es: '$R_L = 0\\,\\Omega$ y $P_{\\max} = 20\\text{ W}$', en: '$R_L = 0\\,\\Omega$ and $P_{\\max} = 20\\text{ W}$' },
            { es: '$R_L = 2.5\\,\\Omega$ y $P_{\\max} = 2.5\\text{ W}$', en: '$R_L = 2.5\\,\\Omega$ and $P_{\\max} = 2.5\\text{ W}$' },
          ],
          0,
          {
            es: 'La transferencia máxima ocurre en $R_L = R_{\\text{th}} = 5\\,\\Omega$, dando $P_{\\max} = 10^2 / (4 \\cdot 5) = 5\\text{ W}$.',
            en: 'Maximum power transfer occurs at $R_L = R_{\\text{th}} = 5\\,\\Omega$, yielding $P_{\\max} = 10^2 / (4 \\cdot 5) = 5\\text{ W}$.',
          },
        ],
        [
          {
            es: 'Un circuito con $4$ nodos en total (incluyendo el nodo de tierra) requiere cuántas ecuaciones nodales independientes:',
            en: 'A circuit with $4$ total nodes (including ground) requires how many independent nodal equations?',
          },
          [
            { es: '$4$', en: '$4$' },
            { es: '$2$', en: '$2$' },
            { es: '$3$', en: '$3$' },
            { es: '$6$', en: '$6$' },
          ],
          2,
          {
            es: 'Elegido un nodo de referencia ($0\\text{ V}$), quedan $N - 1 = 4 - 1 = 3$ incógnitas nodales.',
            en: 'Once one reference node ($0\\text{ V}$) is chosen, $N - 1 = 4 - 1 = 3$ independent node voltages remain.',
          },
        ],
      ],
      [
        'uni-el-04-2',
        {
          es: 'Semiconductores: Unión p-n, Diodo Shockley y Pequeña Señal',
          en: 'Semiconductors: p-n Junction, Shockley Diode & Small-Signal Models',
        },
        {
          es: 'Comprende la física de portadores en la unión p-n, la ecuación exponencial del diodo y la transconductancia $g_m$ en amplificadores.',
          en: 'Understand carrier physics in p-n junctions, the exponential diode equation, and transconductance $g_m$ in amplifiers.',
        },
        [
          {
            es: 'Al unir silicio tipo p (huecos) y tipo n (electrones) aparece una región de agotamiento con barrera de potencial interna ($\\approx 0.7\\text{ V}$).',
            en: 'Joining p-type (holes) and n-type (electrons) silicon forms a depletion region with a built-in barrier ($\\approx 0.7\\text{ V}$).',
          },
          {
            es: 'La ecuación de Shockley describe la corriente del diodo: $I_D = I_S(e^{V_D/(n V_T)} - 1)$, con tensión térmica $V_T = k_B T / q \\approx 26\\text{ mV}$ a $300\\text{ K}$.',
            en: 'Shockley’s equation models diode current: $I_D = I_S(e^{V_D/(n V_T)} - 1)$, with thermal voltage $V_T = k_B T / q \\approx 26\\text{ mV}$ at $300\\text{ K}$.',
          },
          {
            es: 'Linealizando alrededor del punto de polarización Q, un BJT tiene transconductancia $g_m = I_C / V_T$ y un MOSFET $g_m = \\sqrt{2 k_n I_D}$.',
            en: 'Linearizing around the Q-point, a BJT has transconductance $g_m = I_C / V_T$ and a MOSFET has $g_m = \\sqrt{2 k_n I_D}$.',
          },
        ],
        [
          {
            es: 'Un amplificador BJT en emisor común se polariza a $I_C = 2.6\\text{ mA}$ ($V_T = 26\\text{ mV}$) con resistencia de colector $R_C = 2\\text{ k}\\Omega$. Calcula $g_m$ y la ganancia en pequeña señal $A_v = -g_m R_C$.',
            en: 'A common-emitter BJT amplifier is biased at $I_C = 2.6\\text{ mA}$ ($V_T = 26\\text{ mV}$) with collector load $R_C = 2\\text{ k}\\Omega$. Compute $g_m$ and small-signal gain $A_v = -g_m R_C$.',
          },
          [
            {
              es: '$g_m = I_C / V_T = 2.6\\text{ mA} / 26\\text{ mV} = 0.1\\text{ S} = 100\\text{ mS}$.',
              en: '$g_m = I_C / V_T = 2.6\\text{ mA} / 26\\text{ mV} = 0.1\\text{ S} = 100\\text{ mS}$.',
            },
            {
              es: '$A_v = -g_m R_C = -0.1 \\cdot 2000 = -200$ (inversora de alta ganancia).',
              en: '$A_v = -g_m R_C = -0.1 \\cdot 2000 = -200$ (high-gain inverting stage).',
            },
          ],
          { es: '$g_m = 100\\text{ mS},\\; A_v = -200$', en: '$g_m = 100\\text{ mS},\\; A_v = -200$' },
        ],
        {
          es: 'I_D = I_S\\left(e^{V_D/(n V_T)} - 1\\right) \\quad\\cdot\\quad g_m = \\frac{I_C}{V_T}',
          en: 'I_D = I_S\\left(e^{V_D/(n V_T)} - 1\\right) \\quad\\cdot\\quad g_m = \\frac{I_C}{V_T}',
        },
        'ohm_slider',
        [
          {
            es: '¿Cuánto vale aproximadamente la tensión térmica $V_T = k_B T / q$ a temperatura ambiente ($300\\text{ K}$)?',
            en: 'What is the approximate value of thermal voltage $V_T = k_B T / q$ at room temperature ($300\\text{ K}$)?',
          },
          [
            { es: '$25.9\\text{ mV}$ ($\\approx 26\\text{ mV}$)', en: '$25.9\\text{ mV}$ ($\\approx 26\\text{ mV}$)' },
            { es: '$0.7\\text{ V}$', en: '$0.7\\text{ V}$' },
            { es: '$5\\text{ V}$', en: '$5\\text{ V}$' },
            { es: '$1.6\\text{ mV}$', en: '$1.6\\text{ mV}$' },
          ],
          0,
          {
            es: '$V_T = (1.38\\times 10^{-23} \\cdot 300) / (1.602\\times 10^{-19}) \\approx 25.85\\text{ mV}$.',
            en: '$V_T = (1.38\\times 10^{-23} \\cdot 300) / (1.602\\times 10^{-19}) \\approx 25.85\\text{ mV}$.',
          },
        ],
        [
          {
            es: '¿Qué ocurre con la zona de agotamiento de una unión p-n cuando se aplica polarización inversa?',
            en: 'What happens to the depletion region of a p-n junction when reverse bias is applied?',
          },
          [
            { es: 'Desaparece por completo y circula corriente ilimitada', en: 'It disappears completely and unlimited current flows' },
            { es: 'Se ensancha, aumentando la barrera y bloqueando los portadores mayoritarios', en: 'It widens, increasing the barrier and blocking majority carriers' },
            { es: 'Convierte el silicio en metal superconductor', en: 'It turns silicon into a superconductor' },
            { es: 'Emite luz láser automáticamente', en: 'It automatically emits laser light' },
          ],
          1,
          {
            es: 'La tensión inversa aleja huecos y electrones de la unión, ensanchando la barrera hasta que solo fluye la minúscula corriente de saturación $I_S$.',
            en: 'Reverse voltage pulls holes and electrons away from the junction, widening the barrier so only tiny saturation current $I_S$ flows.',
          },
        ],
        [
          {
            es: 'En un MOSFET polarizado en saturación, la transconductancia $g_m = \\partial I_D / \\partial V_{GS}$ aumenta si:',
            en: 'In a MOSFET biased in saturation, transconductance $g_m = \\partial I_D / \\partial V_{GS}$ increases when:',
          },
          [
            { es: 'Aumenta la tensión de sobreexcitación $(V_{GS} - V_{\\text{th}})$ o la relación $W/L$', en: 'Overdrive voltage $(V_{GS} - V_{\\text{th}})$ or aspect ratio $W/L$ increases' },
            { es: 'Se reduce la corriente de drenador $I_D$ a cero', en: 'Drain current $I_D$ drops to zero' },
            { es: 'Se desconecta la puerta', en: 'The gate is disconnected' },
            { es: 'Disminuye el ancho del canal $W$', en: 'Channel width $W$ decreases' },
          ],
          0,
          {
            es: 'Como $I_D = \\tfrac{1}{2}\\mu_n C_{\\text{ox}}(W/L)(V_{GS}-V_{\\text{th}})^2$, derivando resulta $g_m = \\mu_n C_{\\text{ox}}(W/L)(V_{GS}-V_{\\text{th}})$.',
            en: 'Since $I_D = \\tfrac{1}{2}\\mu_n C_{\\text{ox}}(W/L)(V_{GS}-V_{\\text{th}})^2$, differentiating gives $g_m = \\mu_n C_{\\text{ox}}(W/L)(V_{GS}-V_{\\text{th}})$.',
          },
        ],
        [
          {
            es: '¿Por qué un diodo de silicio presenta una caída directa casi constante de $\\approx 0.7\\text{ V}$ al conducir?',
            en: 'Why does a silicon diode exhibit a nearly constant forward drop of $\\approx 0.7\\text{ V}$ while conducting?',
          },
          [
            { es: 'Porque obedece a la ley de Ohm lineal con $R = 0.7\\,\\Omega$', en: 'Because it obeys linear Ohm’s law with $R = 0.7\\,\\Omega$' },
            { es: 'Porque su corriente disminuye al aumentar el voltaje', en: 'Because its current decreases as voltage increases' },
            { es: 'Porque su relación $I$-$V$ exponencial crece muy rápido una vez superada la barrera de la unión', en: 'Because its exponential $I$-$V$ curve rises steeply once the junction barrier is overcome' },
            { es: 'Porque el silicio es un aislante perfecto', en: 'Because silicon is a perfect insulator' },
          ],
          2,
          {
            es: 'Un incremento de apenas $60\\text{ mV}$ multiplica $I_D$ por $10$, fijando la caída típica alrededor de $0.65\\text{–}0.75\\text{ V}$.',
            en: 'A rise of just $60\\text{ mV}$ multiplies $I_D$ by $10$, pinning the typical drop near $0.65\\text{–}0.75\\text{ V}$.',
          },
        ],
      ],
    ],
  ],
];

export function getElectronicsCoursesByLevel(
  lang: LanguageCode = 'es'
): Partial<Record<AcademicLevelId, SubjectCourse>> {
  const isEn = lang === 'en';
  const title = isEn ? 'Technology & Electronics' : 'Tecnología y Electrónica';
  return {
    secundaria: {
      id: 'electronics',
      levelId: 'secundaria',
      title,
      tagline: isEn
        ? 'Ohm’s law, series/parallel circuits, LEDs, sensors, and logic gates.'
        : 'Ley de Ohm, serie/paralelo, LEDs, sensores y puertas lógicas.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'electronics',
        ELEC_ESO,
        isEn ? 'Kinetia Electronics · Middle School' : 'Kinetia Electronics · ESO',
        lang
      ),
    },
    bachillerato: {
      id: 'electronics',
      levelId: 'bachillerato',
      title,
      tagline: isEn
        ? 'Kirchhoff’s laws, RC transients, transistors, op-amps, Karnaugh maps, and PWM.'
        : 'Kirchhoff, circuitos RC, transistores, op-amps, Karnaugh y PWM.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'electronics',
        ELEC_BACH,
        isEn ? 'Kinetia Electronics · High School' : 'Kinetia Electronics · Bachillerato',
        lang
      ),
    },
    universidad: {
      id: 'electronics',
      levelId: 'universidad',
      title,
      tagline: isEn
        ? 'Nodal/mesh analysis, semiconductors, AC impedance, Nyquist/DSP, sequential logic, power converters, and PID.'
        : 'Análisis nodal/mallas, semiconductores, impedancia AC, Nyquist/DSP, lógica secuencial, potencia y PID.',
      accent: 'amber',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'electronics',
        ELEC_UNI,
        'MIT 6.002 / Kinetia Electronics',
        lang
      ),
    },
  };
}

export const ELECTRONICS_COURSES_BY_LEVEL: Partial<Record<AcademicLevelId, SubjectCourse>> =
  getElectronicsCoursesByLevel('es');
