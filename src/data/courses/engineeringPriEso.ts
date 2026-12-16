import type { TopicTuple } from '../syllabusBuilder';

export const ENG_PRI: TopicTuple[] = [
  [
    'pri-e-01',
    { es: 'Máquinas Simples', en: 'Simple Machines' },
    { es: 'Tema 1: Palancas, Ruedas y Rampas', en: 'Topic 1: Levers, Wheels & Ramps' },
    {
      es: 'Cómo los humanos multiplican su fuerza con balancines, planos inclinados y poleas.',
      en: 'How humans multiply force using seesaws, inclined planes, and pulleys.',
    },
    'balance',
    [
      [
        'pri-e-01-1',
        { es: 'El Secreto del Balancín (La Palanca)', en: 'The Secret of the Seesaw (The Lever)' },
        {
          es: 'Equilibra pesos distintos cambiando su distancia al punto de apoyo.',
          en: 'Balance different weights by changing their distance from the pivot point.',
        },
        [
          {
            es: 'En un balancín, alejarte del centro hace que tu peso empuje con mucha más fuerza.',
            en: 'On a seesaw, sitting farther from the center makes your weight push with much greater turning force.',
          },
          {
            es: 'Un niño ligero lejos del centro puede levantar a un adulto sentado muy cerca del centro.',
            en: 'A light child far from the center can lift an adult sitting very close to the center.',
          },
          {
            es: 'Las tijeras, cascanueces y remos son palancas que usamos cada día.',
            en: 'Scissors, nutcrackers, and oars are everyday levers we use all the time.',
          },
        ],
        [
          {
            es: 'Pones 2 kg a 3 pasos del centro a la izquierda. ¿Dónde pones 6 kg a la derecha para equilibrar?',
            en: 'You place 2 kg at 3 steps from the center on the left. Where do you place 6 kg on the right to balance?',
          },
          [
            {
              es: '$2 \\times 3 = 6 \\Rightarrow$ a 1 paso del centro ($6 \\times 1 = 6$).',
              en: '$2 \\times 3 = 6 \\Rightarrow$ 1 step from the center ($6 \\times 1 = 6$).',
            },
          ],
          { es: 'A 1 paso del centro', en: '1 step from the center' },
        ],
        {
          es: '\\text{Peso}_1 \\times \\text{Distancia}_1 = \\text{Peso}_2 \\times \\text{Distancia}_2',
          en: '\\text{Weight}_1 \\times \\text{Distance}_1 = \\text{Weight}_2 \\times \\text{Distance}_2',
        },
        'torque_lever',
        [
          {
            es: 'Para levantar una roca muy pesada con una barra de palanca conviene apoyar el punto de giro:',
            en: 'To lift a very heavy rock with a lever bar, it works best to place the pivot point:',
          },
          [
            { es: 'Muy cerca de la roca', en: 'Very close to the rock' },
            { es: 'Muy lejos de la roca', en: 'Very far from the rock' },
            { es: 'En el cielo', en: 'In the sky' },
          ],
          0,
          {
            es: 'Así tu lado de la barra es mucho más largo y haces menos fuerza.',
            en: 'That makes your side of the bar much longer, so you need less force.',
          },
        ],
        [
          {
            es: '¿Cuál de estos objetos cotidianos es una palanca?',
            en: 'Which of these everyday objects is a lever?',
          },
          [
            { es: 'Unas tijeras', en: 'A pair of scissors' },
            { es: 'Un vaso', en: 'A drinking glass' },
            { es: 'Una hoja de papel', en: 'A sheet of paper' },
          ],
          0,
          {
            es: 'Tienen punto de apoyo central, fuerza en los mangos y corte en las cuchillas.',
            en: 'Scissors have a central pivot, effort at the handles, and load at the blades.',
          },
        ],
      ],
      [
        'pri-e-01-2',
        { es: 'Rampas (Planos Inclinados) y Cuñas', en: 'Ramps (Inclined Planes) & Wedges' },
        {
          es: 'Por qué es mucho más fácil subir una caja pesada por una rampa larga que a pulso.',
          en: 'Why rolling a heavy box up a long ramp is much easier than lifting it straight up.',
        },
        [
          {
            es: 'Una rampa suave reduce el esfuerzo necesario a cambio de recorrer un camino más largo.',
            en: 'A gentle ramp reduces the effort needed in exchange for traveling a longer path.',
          },
          {
            es: 'Las carreteras de montaña hacen curvas en zigzag porque son rampas suaves.',
            en: 'Mountain roads wind in switchbacks because gentle slopes are easier to climb.',
          },
          {
            es: 'Un hacha o un cuchillo son cuñas (dos rampas juntas) que separan materiales fácilmente.',
            en: 'An axe or a knife is a wedge (two ramps back to back) that splits materials apart easily.',
          },
        ],
        [
          {
            es: '¿Qué rampa requiere menos fuerza para subir una silla de ruedas 1 metro: una de 2 m o una de 8 m?',
            en: 'Which ramp requires less force to raise a wheelchair 1 meter: a 2 m ramp or an 8 m ramp?',
          },
          [
            {
              es: 'La rampa más larga (8 m) tiene menor inclinación y exige 4 veces menos esfuerzo.',
              en: 'The longer ramp (8 m) has a gentler slope and requires 4 times less force.',
            },
          ],
          { es: 'La rampa de 8 m (más suave)', en: 'The 8 m ramp (gentler slope)' },
        ],
        {
          es: '\\text{Rampa más larga} \\rightarrow \\text{menos inclinación} \\rightarrow \\text{menos fuerza}',
          en: '\\text{Longer ramp} \\rightarrow \\text{gentler slope} \\rightarrow \\text{less force}',
        },
        'torque_lever',
        [
          {
            es: 'Un tornillo funciona como una:',
            en: 'A screw works like a:',
          },
          [
            { es: 'Rampa enrollada alrededor de un cilindro', en: 'Ramp wrapped around a cylinder' },
            { es: 'Polea', en: 'Pulley' },
            { es: 'Pila', en: 'Battery' },
          ],
          0,
          {
            es: 'La rosca es un plano inclinado en espiral que sujeta con gran fuerza.',
            en: 'Its thread is a spiral inclined plane that holds materials together tightly.',
          },
        ],
        [
          {
            es: 'Para subir una caja pesada a un camión sin hacer tanta fuerza usamos:',
            en: 'To load a heavy box onto a truck with less effort we use:',
          },
          [
            { es: 'Una rampa (plano inclinado)', en: 'A ramp (inclined plane)' },
            { es: 'Un espejo', en: 'A mirror' },
            { es: 'Una regla', en: 'A ruler' },
          ],
          0,
          {
            es: 'Permite empujar suavemente en lugar de levantar todo el peso en vertical.',
            en: 'It lets you push gradually instead of lifting the entire weight straight up.',
          },
        ],
      ],
      [
        'pri-e-01-3',
        { es: 'Ruedas, Ejes y Poleas', en: 'Wheels, Axles & Pulleys' },
        {
          es: 'Cómo la rueda vence el rozamiento y las poleas suben cubos de pozos.',
          en: 'How wheels beat friction and how pulleys lift buckets out of wells.',
        },
        [
          {
            es: 'Arrastrar una caja cuesta muchísimo; ponerle ruedas reduce drásticamente el rozamiento.',
            en: 'Dragging a box takes huge effort; adding wheels dramatically reduces friction.',
          },
          {
            es: 'Una polea es una rueda con ranura por donde pasa una cuerda para subir cargas.',
            en: 'A pulley is a grooved wheel with a rope running over it to lift loads.',
          },
          {
            es: 'Los engranajes son ruedas dentadas que se pasan el giro unas a otras.',
            en: 'Gears are toothed wheels that pass rotation from one wheel to another.',
          },
        ],
        [
          {
            es: '¿Por qué es tan fácil mover una maleta pesada de 20 kg si lleva ruedas?',
            en: 'Why is a heavy 20 kg suitcase so easy to move when it has wheels?',
          },
          [
            {
              es: 'Rodar genera muchísimo menos rozamiento contra el suelo que arrastrar.',
              en: 'Rolling produces far less friction against the floor than dragging.',
            },
          ],
          {
            es: 'Las ruedas reducen enormemente el rozamiento',
            en: 'Wheels greatly reduce friction',
          },
        ],
        {
          es: '\\text{Rueda} = \\text{menos rozamiento} \\; ; \\; \\text{Polea} = \\text{dirige la cuerda}',
          en: '\\text{Wheel} = \\text{less friction} \\; ; \\; \\text{Pulley} = \\text{guides the rope}',
        },
        'torque_lever',
        [
          {
            es: 'En un pozo tradicional, la rueda superior con cuerda para sacar agua es una:',
            en: 'At a traditional water well, the top wheel with a rope for lifting buckets is a:',
          },
          [
            { es: 'Polea', en: 'Pulley' },
            { es: 'Cuña', en: 'Wedge' },
            { es: 'Batería', en: 'Battery' },
          ],
          0,
          {
            es: 'Permite tirar cómodamente hacia abajo para subir el cubo.',
            en: 'It lets you pull downward comfortably to raise the bucket upward.',
          },
        ],
        [
          {
            es: '¿Qué invento permite que el volante de un coche gire fácilmente las ruedas?',
            en: 'Which mechanism lets a car steering wheel turn the front wheels easily?',
          },
          [
            { es: 'La rueda y el eje', en: 'The wheel and axle' },
            { es: 'Un termómetro', en: 'A thermometer' },
            { es: 'Un prisma', en: 'A prism' },
          ],
          0,
          {
            es: 'Girar el aro grande del volante multiplica la fuerza en el eje central.',
            en: 'Turning the larger rim multiplies force on the central axle.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-e-02',
    { es: 'Puentes y Torres', en: 'Bridges & Towers' },
    {
      es: 'Tema 2: Construyendo Puentes y Torres Fuertes',
      en: 'Topic 2: Building Strong Bridges & Towers',
    },
    {
      es: 'Formas que resisten peso: triángulos, arcos, cilindros y pruebas de resistencia.',
      en: 'Shapes that carry heavy loads: triangles, arches, cylinders, and strength tests.',
    },
    'balance',
    [
      [
        'pri-e-02-1',
        { es: 'El Superpoder del Triángulo', en: 'The Superpower of the Triangle' },
        {
          es: 'Por qué las torres eléctricas y los puentes de hierro están llenos de triángulos.',
          en: 'Why power pylons and iron bridges are packed with triangles.',
        },
        [
          {
            es: 'Si empujas un cuadrado hecho con pajitas, se aplasta de lado.',
            en: 'If you push a square made of straws, it easily collapses sideways.',
          },
          {
            es: 'Si empujas un triángulo de pajitas, NO se deforma: reparte el peso entre sus lados.',
            en: 'If you push a triangle of straws, it holds its shape by spreading the load across all three sides.',
          },
          {
            es: 'Uniendo muchos triángulos se construyen puentes larguísimos y muy ligeros.',
            en: 'Connecting many triangles creates very long yet lightweight bridges.',
          },
        ],
        [
          {
            es: 'Construyes una torre de espaguetis y plastilina que se tambalea de lado. ¿Qué forma añades?',
            en: 'You build a spaghetti-and-clay tower that wobbles sideways. Which shape should you add?',
          },
          [
            {
              es: 'Barras en diagonal formando triángulos en cada piso para volverla rígida.',
              en: 'Diagonal struts forming triangles on every level to make it rigid.',
            },
          ],
          { es: 'Triángulos con barras diagonales', en: 'Triangles with diagonal braces' },
        ],
        {
          es: '\\text{Triángulo} = \\text{figura geométrica indeformable}',
          en: '\\text{Triangle} = \\text{rigid geometric shape}',
        },
        'torque_lever',
        [
          {
            es: '¿Qué figura geométrica hace más rígidos los puentes y grúas?',
            en: 'Which geometric shape makes bridges and cranes the most rigid?',
          },
          [
            { es: 'El triángulo', en: 'The triangle' },
            { es: 'El cuadrado suelto', en: 'An unbraced square' },
            { es: 'El círculo blando', en: 'A soft circle' },
          ],
          0,
          {
            es: 'Es el único polígono que no puede cambiar de forma sin romper sus lados.',
            en: 'It is the only polygon that cannot change shape without bending or breaking a side.',
          },
        ],
        [
          {
            es: 'La famosa Torre Eiffel resiste el viento con poco hierro gracias a:',
            en: 'The famous Eiffel Tower resists strong winds using relatively little iron thanks to:',
          },
          [
            { es: 'Miles de triángulos unidos en celosía', en: 'Thousands of triangles joined in a lattice' },
            { es: 'Ser completamente maciza', en: 'Being completely solid iron' },
            { es: 'Estar hecha de madera', en: 'Being built out of wood' },
          ],
          0,
          {
            es: 'La triangulación da máxima resistencia con mínimo peso.',
            en: 'Triangulation provides maximum stiffness with minimum weight.',
          },
        ],
      ],
      [
        'pri-e-02-2',
        { es: 'Arcos y Columnas', en: 'Arches & Columns' },
        {
          es: 'Cómo los puentes romanos llevan 2000 años en pie sin caerse.',
          en: 'How Roman stone bridges have stood strong for 2,000 years.',
        },
        [
          {
            es: 'Un arco desvía el peso desde arriba hacia los lados y hacia el suelo con gran eficacia.',
            en: 'An arch directs weight from the top outward and down into the ground very efficiently.',
          },
          {
            es: 'Un folio doblado en cilindro (columna) aguanta varios libros encima; plano se dobla al instante.',
            en: 'A sheet of paper rolled into a cylinder (column) supports heavy books; flat, it folds immediately.',
          },
          {
            es: 'Una base ancha evita que los edificios altos vuelquen con el viento.',
            en: 'A wide base keeps tall buildings from tipping over in strong winds.',
          },
        ],
        [
          {
            es: '¿Por qué un tubo de papel vertical soporta mucho más peso que una hoja doblada en L?',
            en: 'Why does a vertical paper tube hold much more weight than a sheet folded into an L?',
          },
          [
            {
              es: 'La forma cilíndrica reparte el peso por igual en todo su contorno sin esquinas débiles.',
              en: 'The cylindrical shape spreads the load evenly all around without weak corners.',
            },
          ],
          {
            es: 'El cilindro distribuye la carga uniformemente',
            en: 'The cylinder distributes the load evenly',
          },
        ],
        {
          es: '\\text{Arcos y columnas guían el peso hacia los cimientos}',
          en: '\\text{Arches and columns guide loads down to foundations}',
        },
        'torque_lever',
        [
          {
            es: 'Los antiguos puentes romanos que siguen en pie usan sobre todo:',
            en: 'Ancient Roman bridges that still stand today rely mainly on:',
          },
          [
            { es: 'Arcos de piedra', en: 'Stone arches' },
            { es: 'Cables de plástico', en: 'Plastic cables' },
            { es: 'Imanes', en: 'Magnets' },
          ],
          0,
          {
            es: 'Las piedras del arco trabajan apretadas a compresión sosteniéndose entre sí.',
            en: 'The stones in an arch press tightly together in compression, locking the span in place.',
          },
        ],
        [
          {
            es: 'Para que una torre de bloques sea muy estable debe tener:',
            en: 'For a block tower to be very stable it should have:',
          },
          [
            { es: 'Una base ancha y pesada', en: 'A wide, heavy base' },
            { es: 'Una base muy estrecha', en: 'A very narrow base' },
            { es: 'Todo el peso en la punta', en: 'All the weight at the tip' },
          ],
          0,
          {
            es: 'Base amplia + peso abajo evita que se incline y caiga.',
            en: 'A wide base with weight low down prevents tipping over.',
          },
        ],
      ],
      [
        'pri-e-02-3',
        { es: 'El Proceso de Diseño en Ingeniería', en: 'The Engineering Design Process' },
        {
          es: 'Imaginar, dibujar un plano, construir prototipo, probar y mejorar.',
          en: 'Imagine, sketch a plan, build a prototype, test it, and improve.',
        },
        [
          {
            es: 'Los ingenieros nunca aciertan al 100 % a la primera: prueban prototipos y mejoran.',
            en: 'Engineers rarely get everything perfect on the first try: they test prototypes and improve them.',
          },
          {
            es: 'Dibujar un boceto con medidas antes de cortar ahorra tiempo y materiales.',
            en: 'Sketching a blueprint with measurements before cutting saves time and materials.',
          },
          {
            es: 'Fallar una prueba enseña exactamente dónde reforzar la estructura.',
            en: 'Failing a test shows you exactly where to reinforce the design.',
          },
        ],
        [
          {
            es: 'Tu puente de cartón se dobla justo por el centro al poner un coche de juguete. ¿Cómo lo mejoras?',
            en: 'Your cardboard bridge sags in the middle when a toy car rolls across. How do you improve it?',
          },
          [
            {
              es: 'Refuerza el centro doblando el cartón en acordeón o añadiendo pilares/triángulos debajo.',
              en: 'Reinforce the center with corrugated accordion folds or triangular supports underneath.',
            },
          ],
          {
            es: 'Añadir nervios/acordeón o apoyo triangular central',
            en: 'Add ribs/corrugation or central triangular bracing',
          },
        ],
        {
          es: '\\text{Imaginar} \\rightarrow \\text{Planear} \\rightarrow \\text{Construir} \\rightarrow \\text{Probar} \\rightarrow \\text{Mejorar}',
          en: '\\text{Imagine} \\rightarrow \\text{Plan} \\rightarrow \\text{Build} \\rightarrow \\text{Test} \\rightarrow \\text{Improve}',
        },
        'torque_lever',
        [
          {
            es: '¿Qué hace un ingeniero cuando su primer prototipo falla en una prueba?',
            en: 'What does an engineer do when a first prototype fails during testing?',
          },
          [
            { es: 'Analiza por qué falló y mejora el diseño', en: 'Analyzes why it failed and improves the design' },
            { es: 'Lo tira y se rinde', en: 'Throws it away and gives up' },
            { es: 'Oculta el fallo', en: 'Hides the failure' },
          ],
          0,
          {
            es: 'Iterar y mejorar tras cada prueba es la esencia de la ingeniería.',
            en: 'Iterating and improving after each test is the core of engineering.',
          },
        ],
        [
          {
            es: 'Un modelo de prueba construido antes de fabricar el producto final se llama:',
            en: 'A test model built before manufacturing the final product is called a:',
          },
          [
            { es: 'Prototipo', en: 'Prototype' },
            { es: 'Fósil', en: 'Fossil' },
            { es: 'Planeta', en: 'Planet' },
          ],
          0,
          {
            es: 'Permite comprobar ideas de forma rápida y segura.',
            en: 'It lets you test ideas quickly and safely before final production.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-e-03',
    { es: 'Inventos Eléctricos', en: 'Electric Inventions' },
    {
      es: 'Tema 3: Taller de Circuitos y Juegos Eléctricos',
      en: 'Topic 3: Circuits & Electric Games Workshop',
    },
    {
      es: 'Linternas caseras, semáforos con LEDs y seguridad eléctrica.',
      en: 'DIY flashlights, LED traffic lights, and electrical safety.',
    },
    'circuits',
    [
      [
        'pri-e-03-1',
        { es: 'Construye tu Primera Linterna', en: 'Build Your First Flashlight' },
        {
          es: 'Conecta pila, interruptor y LED respetando el polo positivo (+) y negativo (−).',
          en: 'Connect a battery, switch, and LED while matching positive (+) and negative (−) poles.',
        },
        [
          {
            es: 'Un LED tiene una patita larga (+) y una corta (−): solo enciende en el sentido correcto.',
            en: 'An LED has a long leg (+) and a short leg (−): it only lights up when connected the right way.',
          },
          {
            es: 'Poner dos pilas en fila suma sus voltajes ($1.5\\text{ V} + 1.5\\text{ V} = 3\\text{ V}$).',
            en: 'Connecting two batteries end to end adds their voltages ($1.5\\text{ V} + 1.5\\text{ V} = 3\\text{ V}$).',
          },
          {
            es: 'Siempre usamos una pequeña resistencia para que el LED dure miles de horas.',
            en: 'We always include a small resistor so the LED lasts thousands of hours.',
          },
        ],
        [
          {
            es: 'Conectas un LED a una pila de botón de 3 V y no enciende. ¿Qué pruebas?',
            en: 'You touch an LED to a 3 V coin battery and it does not light up. What do you try?',
          },
          [
            {
              es: 'Dale la vuelta al LED: probablemente estaba conectado al revés ($+$ con $-$).',
              en: 'Flip the LED around: it was probably connected backwards ($+$ to $-$).',
            },
          ],
          { es: 'Invertir la polaridad del LED', en: 'Reverse the LED polarity' },
        ],
        {
          es: '\\text{Patita larga } (+) \\rightarrow (+) \\; ; \\; \\text{Patita corta } (-) \\rightarrow (-)',
          en: '\\text{Long leg } (+) \\rightarrow (+) \\; ; \\; \\text{Short leg } (-) \\rightarrow (-)',
        },
        'ohm_slider',
        [
          {
            es: 'Dos pilas de 1,5 V puestas una detrás de otra en una linterna suman:',
            en: 'Two 1.5 V batteries placed end to end in a flashlight add up to:',
          },
          [
            { es: '1,5 V', en: '1.5 V' },
            { es: '3 V', en: '3 V' },
            { es: '0 V', en: '0 V' },
          ],
          1,
          {
            es: 'En serie sus voltajes se suman: $1.5 + 1.5 = 3\\text{ V}$.',
            en: 'In series their voltages add up: $1.5 + 1.5 = 3\\text{ V}$.',
          },
        ],
        [
          {
            es: 'Un LED conectado al revés en una pila de 3 V:',
            en: 'An LED connected backwards across a 3 V battery:',
          },
          [
            { es: 'No se enciende (bloquea el paso)', en: 'Does not light up (blocks current)' },
            { es: 'Alumbra el doble', en: 'Shines twice as bright' },
            { es: 'Suena música', en: 'Plays music' },
          ],
          0,
          {
            es: 'El diodo LED solo deja circular corriente en una dirección.',
            en: 'An LED only lets electric current flow in one direction.',
          },
        ],
      ],
      [
        'pri-e-03-2',
        { es: 'Motores Eléctricos y Movimiento', en: 'Electric Motors & Motion' },
        {
          es: 'Cómo la electricidad hace girar ventiladores, coches teledirigidos y drones.',
          en: 'How electricity spins fans, RC cars, and drones.',
        },
        [
          {
            es: 'Un motor eléctrico contiene imanes y bobinas que transforman electricidad en giro.',
            en: 'An electric motor contains magnets and coils that turn electricity into rotation.',
          },
          {
            es: 'Si inviertes los cables ($+$) y ($-$) de un motorcito, ¡gira en sentido contrario!',
            en: 'If you swap the ($+$) and ($-$) wires of a small DC motor, it spins the opposite way!',
          },
          {
            es: 'Colocar una hélice en el eje convierte el giro en viento (ventilador o dron).',
            en: 'Attaching a propeller to the shaft turns rotation into airflow (a fan or drone).',
          },
        ],
        [
          {
            es: 'Tu coche robot va marcha atrás en vez de hacia delante. ¿Cómo lo arreglas fácilmente?',
            en: 'Your robot car drives backward instead of forward. How can you fix it easily?',
          },
          [
            {
              es: 'Intercambiando los dos cables que llegan al motor para invertir su giro.',
              en: 'Swap the two wires connected to the motor to reverse its spin direction.',
            },
          ],
          { es: 'Intercambiar los cables + y − del motor', en: 'Swap the motor + and − wires' },
        ],
        {
          es: '\\text{Electricidad} \\rightarrow \\text{Motor} \\rightarrow \\text{Movimiento giratorio}',
          en: '\\text{Electricity} \\rightarrow \\text{Motor} \\rightarrow \\text{Rotary motion}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué ocurre si cambias de lado los cables positivo y negativo de un motor de juguete?',
            en: 'What happens if you swap the positive and negative wires on a toy DC motor?',
          },
          [
            { es: 'Gira en sentido contrario', en: 'It spins in the opposite direction' },
            { es: 'Deja de funcionar para siempre', en: 'It breaks permanently' },
            { es: 'Se convierte en pila', en: 'It turns into a battery' },
          ],
          0,
          {
            es: 'Invertir la corriente invierte la fuerza magnética interior.',
            en: 'Reversing the current reverses the magnetic force inside the motor.',
          },
        ],
        [
          {
            es: '¿Qué aparato usa un motor eléctrico en casa?',
            en: 'Which appliance uses an electric motor at home?',
          },
          [
            { es: 'Una batidora o ventilador', en: 'A blender or fan' },
            { es: 'Una cuchara', en: 'A spoon' },
            { es: 'Un espejo', en: 'A mirror' },
          ],
          0,
          {
            es: 'Transforma la energía eléctrica en giro rápido.',
            en: 'It converts electrical energy into rapid spinning motion.',
          },
        ],
      ],
      [
        'pri-e-03-3',
        { es: 'Seguridad con la Electricidad', en: 'Electrical Safety' },
        {
          es: 'Pilas seguras de bajo voltaje frente a los enchufes de casa.',
          en: 'Safe low-voltage batteries versus household wall outlets.',
        },
        [
          {
            es: 'Las pilas pequeñas (1,5 V a 9 V) son seguras para experimentos escolares.',
            en: 'Small batteries (1.5 V to 9 V) are safe for school experiments.',
          },
          {
            es: 'Los enchufes de pared tienen 230 V: nunca se introducen objetos ni se tocan cables pelados.',
            en: 'Wall outlets carry high mains voltage (120–230 V): never insert objects or touch bare wires.',
          },
          {
            es: 'Las pilas gastadas nunca van a la basura normal: se reciclan en contenedores de pilas.',
            en: 'Dead batteries never go in regular trash: always drop them at battery recycling bins.',
          },
        ],
        [
          {
            es: '¿Dónde debes depositar una pila gastada cuando deja de funcionar?',
            en: 'Where should you dispose of a dead battery once it runs out?',
          },
          [
            {
              es: 'En un punto limpio o contenedor especial de reciclaje de pilas para evitar contaminar el agua.',
              en: 'In a dedicated battery recycling bin so its metals never pollute soil or water.',
            },
          ],
          { es: 'En un contenedor de reciclaje de pilas', en: 'In a battery recycling bin' },
        ],
        {
          es: '\\text{Experimentos escolares: solo pilas seguras } (\\le 9\\text{ V})',
          en: '\\text{School experiments: safe batteries only } (\\le 9\\text{ V})',
        },
        'ohm_slider',
        [
          {
            es: '¿Por qué las pilas gastadas se reciclan aparte?',
            en: 'Why must used batteries be recycled separately?',
          },
          [
            {
              es: 'Contienen metales que contaminan suelos y ríos si van a la basura común',
              en: 'They contain metals that pollute soil and rivers if thrown in regular trash',
            },
            { es: 'Porque explotan al instante', en: 'Because they explode instantly' },
            { es: 'Porque son de cartón', en: 'Because they are made of cardboard' },
          ],
          0,
          {
            es: 'Reciclarlas recupera metales útiles y protege la naturaleza.',
            en: 'Recycling recovers useful metals and protects nature.',
          },
        ],
        [
          {
            es: 'Si ves un cable pelado enchufado a la pared debes:',
            en: 'If you spot a frayed wire plugged into a wall outlet, you should:',
          },
          [
            { es: 'Avisar a un adulto sin tocarlo', en: 'Tell an adult right away without touching it' },
            { es: 'Ponerle agua encima', en: 'Pour water on it' },
            { es: 'Cogerlo con la mano', en: 'Grab it with your bare hand' },
          ],
          0,
          {
            es: 'Mantener distancia y avisar a un adulto evita accidentes eléctricos.',
            en: 'Keeping clear and alerting an adult prevents electric shock.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-e-04',
    { es: 'Lógica y Robots', en: 'Logic & Robots' },
    {
      es: 'Tema 4: Pensamiento Computacional y Robots',
      en: 'Topic 4: Computational Thinking & Robots',
    },
    {
      es: 'Instrucciones paso a paso, bucles divertidos y cómo "ven" el mundo los robots con sensores.',
      en: 'Step-by-step instructions, fun loops, and how robots sense the world around them.',
    },
    'vectors',
    [
      [
        'pri-e-04-1',
        { es: 'Instrucciones Paso a Paso (Algoritmos)', en: 'Step-by-Step Instructions (Algorithms)' },
        {
          es: 'Dar órdenes exactas y ordenadas para guiar a un robot por un laberinto.',
          en: 'Giving clear, ordered commands to guide a robot through a maze.',
        },
        [
          {
            es: 'Un robot obedece literalmente lo que le dices, sin adivinar nada.',
            en: 'A robot follows your exact instructions literally without guessing anything.',
          },
          {
            es: 'El orden de los pasos importa muchísimo (primero calcetines, luego zapatos).',
            en: 'Step order matters hugely (socks first, then shoes).',
          },
          {
            es: 'Si un programa tiene un fallo ("bug"), lo revisamos paso a paso para corregirlo.',
            en: 'If a program has a mistake ("bug"), we check each step to fix it.',
          },
        ],
        [
          {
            es: 'Un robot mira al Norte y el tesoro está 2 pasos al Este. ¿Qué órdenes le das?',
            en: 'A robot faces North and the treasure is 2 steps East. What commands do you give it?',
          },
          [
            {
              es: '1) Girar 90° a la derecha; 2) Avanzar 1 paso; 3) Avanzar 1 paso.',
              en: '1) Turn 90° right; 2) Move forward 1 step; 3) Move forward 1 step.',
            },
          ],
          { es: 'Girar derecha → Avanzar → Avanzar', en: 'Turn right → Step forward → Step forward' },
        ],
        {
          es: '\\text{Algoritmo} = \\text{Pasos ordenados y claros}',
          en: '\\text{Algorithm} = \\text{Clear ordered steps}',
        },
        'vector_sum',
        [
          {
            es: '¿Cómo llaman los programadores a un error dentro de las instrucciones de un programa?',
            en: 'What do programmers call a mistake inside a program’s instructions?',
          },
          [
            { es: 'Un "bug"', en: 'A "bug"' },
            { es: 'Un imán', en: 'A magnet' },
            { es: 'Un prisma', en: 'A prism' },
          ],
          0,
          {
            es: 'Corregirlo se llama depurar ("debug").',
            en: 'Finding and fixing it is called debugging.',
          },
        ],
        [
          {
            es: 'Si un robot necesita dar 4 pasos seguidos hacia delante, ¿qué hace el código más corto?',
            en: 'If a robot needs to take 4 steps forward in a row, what makes the code shortest?',
          },
          [
            { es: 'Usar un bloque "Repetir 4 veces: avanzar"', en: 'Use a "Repeat 4 times: move forward" loop' },
            { es: 'Apagar el robot', en: 'Turn off the robot' },
            { es: 'Girar 4 veces', en: 'Spin around 4 times' },
          ],
          0,
          {
            es: 'Los bucles evitan repetir instrucciones idénticas.',
            en: 'Loops save you from writing identical commands over and over.',
          },
        ],
      ],
      [
        'pri-e-04-2',
        {
          es: 'Decisiones: SI pasa esto, ENTONCES haz aquello',
          en: 'Decisions: IF This Happens, THEN Do That',
        },
        {
          es: 'Cómo los robots toman decisiones inteligentes usando condiciones.',
          en: 'How robots make smart choices using conditional rules.',
        },
        [
          {
            es: 'Una condición pregunta algo que puede ser Verdadero o Falso.',
            en: 'A condition asks a yes-or-no question that is either True or False.',
          },
          {
            es: 'Ejemplo: SI hay una pared delante, ENTONCES gira a la derecha; SI NO, avanza.',
            en: 'Example: IF there is a wall ahead, THEN turn right; ELSE move forward.',
          },
          {
            es: 'Con pocas reglas simples un robot aspirador limpia toda una casa solo.',
            en: 'With just a few simple rules, a robot vacuum cleans a whole house on its own.',
          },
        ],
        [
          {
            es: 'Crea la regla para un paraguas inteligente con sensor de lluvia.',
            en: 'Write the rule for a smart umbrella equipped with a rain sensor.',
          },
          [
            {
              es: 'SI sensor_lluvia = SÍ ENTONCES abrir_paraguas SI NO mantener_cerrado.',
              en: 'IF rain_sensor = YES THEN open_umbrella ELSE keep_closed.',
            },
          ],
          { es: 'SI llueve → abrir ; SI NO → cerrar', en: 'IF raining → open ; ELSE → stay closed' },
        ],
        {
          es: '\\text{SI (condición)} \\rightarrow \\text{Acción A} \\; ; \\; \\text{SI NO} \\rightarrow \\text{Acción B}',
          en: '\\text{IF (condition)} \\rightarrow \\text{Action A} \\; ; \\; \\text{ELSE} \\rightarrow \\text{Action B}',
        },
        'slope_tangent',
        [
          {
            es: 'Un semáforo peatonal usa una regla como:',
            en: 'A pedestrian crosswalk light follows a rule like:',
          },
          [
            {
              es: 'SI pulsan el botón → cambiar a verde para peatones',
              en: 'IF button is pressed → switch to green for pedestrians',
            },
            { es: 'SI llueve → volar', en: 'IF raining → fly away' },
            { es: 'Nunca cambiar', en: 'Never change' },
          ],
          0,
          {
            es: 'Responde a la entrada del botón mediante una condición.',
            en: 'It reacts to the button input through a conditional check.',
          },
        ],
        [
          {
            es: 'Una pregunta condicional en programación tiene cuántas respuestas posibles:',
            en: 'How many possible outcomes does a conditional question have in programming?',
          },
          [
            { es: 'Dos (Verdadero o Falso)', en: 'Two (True or False)' },
            { es: 'Diez', en: 'Ten' },
            { es: 'Ninguna', en: 'None' },
          ],
          0,
          {
            es: 'Toda decisión booleana se evalúa como cierta o falsa.',
            en: 'Every boolean decision evaluates to either true or false.',
          },
        ],
      ],
      [
        'pri-e-04-3',
        { es: 'Los Sentidos de un Robot (Sensores)', en: "A Robot's Senses (Sensors)" },
        {
          es: 'Comparando ojos, oídos y tacto humanos con cámaras, ultrasonidos y botones.',
          en: 'Comparing human eyes, ears, and touch with cameras, ultrasonic sensors, and switches.',
        },
        [
          {
            es: 'Los humanos usamos vista, oído y tacto; los robots usan sensores electrónicos.',
            en: 'Humans use sight, hearing, and touch; robots use electronic sensors.',
          },
          {
            es: 'Sensor de tacto (botón) detecta choques; sensor de luz detecta oscuridad; ultrasonidos miden distancia.',
            en: 'A touch switch detects bumps; a light sensor detects darkness; ultrasonic sensors measure distance.',
          },
          {
            es: 'El microprocesador es el "cerebro" que lee sensores y mueve los motores.',
            en: 'The microprocessor is the "brain" that reads sensors and drives the motors.',
          },
        ],
        [
          {
            es: '¿Qué sentido humano imita un sensor de ultrasonidos como el de los murciélagos?',
            en: 'Which human sense does an ultrasonic sensor (like a bat’s echolocation) imitate?',
          },
          [
            {
              es: 'El oído (usa ecos de sonido para medir a qué distancia están los objetos).',
              en: 'Hearing (it uses sound echoes to measure how far away objects are).',
            },
          ],
          { es: 'El oído (ecolocalización)', en: 'Hearing (echolocation)' },
        ],
        {
          es: '\\text{Sensor (sentido)} \\rightarrow \\text{Cerebro (chip)} \\rightarrow \\text{Motor (músculo)}',
          en: '\\text{Sensor (sense)} \\rightarrow \\text{Brain (chip)} \\rightarrow \\text{Motor (muscle)}',
        },
        'wave_phasor',
        [
          {
            es: '¿Qué sensor permite a una puerta automática de supermercado saber que llegas?',
            en: 'Which sensor lets an automatic supermarket door know you are approaching?',
          },
          [
            { es: 'Sensor de movimiento / proximidad', en: 'Motion / proximity sensor' },
            { es: 'Sensor de sabor', en: 'Taste sensor' },
            { es: 'Brújula', en: 'Compass' },
          ],
          0,
          {
            es: 'Detecta tu presencia y ordena al motor abrir las puertas.',
            en: 'It detects your presence and signals the motor to slide the doors open.',
          },
        ],
        [
          {
            es: 'En un robot, el equivalente a nuestros músculos que producen movimiento son los:',
            en: 'In a robot, the equivalent of our muscles that produce motion are the:',
          },
          [
            { es: 'Motores (actuadores)', en: 'Motors (actuators)' },
            { es: 'Cables', en: 'Wires' },
            { es: 'Sensores de luz', en: 'Light sensors' },
          ],
          0,
          {
            es: 'Los motores ejecutan físicamente las órdenes del chip.',
            en: 'Motors physically carry out the controller’s commands.',
          },
        ],
      ],
    ],
  ],
];

export const ENG_ESO: TopicTuple[] = [
  [
    'eso-e-01',
    { es: '1º–3º ESO', en: 'Grades 7–9' },
    { es: 'Tema 1: Estructuras, Esfuerzos y Triangulación', en: 'Topic 1: Structures, Stress & Triangulation' },
    {
      es: 'Tracción, compresión, flexión, torsión, cortadura y por qué los triángulos dan rigidez.',
      en: 'Tension, compression, bending, torsion, shear, and why triangles provide structural rigidity.',
    },
    'balance',
    [
      [
        'eso-e-01-1',
        { es: 'Los Cinco Esfuerzos Mecánicos Básicos', en: 'The Five Basic Mechanical Stresses' },
        {
          es: 'Identificación de esfuerzos en cables, pilares, vigas, tornillos y tijeras.',
          en: 'Identifying stresses in cables, columns, beams, bolts, and scissors.',
        },
        [
          {
            es: 'Tracción (estirar: cable de puente), compresión (aplastar: pilar).',
            en: 'Tension (pulling/stretching: bridge cable), compression (pushing/crushing: column).',
          },
          {
            es: 'Flexión (doblar: viga de estantería), torsión (retorcer: eje o llave), cortadura (cizallar: tijeras).',
            en: 'Bending (shelf beam), torsion (twisting shaft or wrench), shear (cutting blades of scissors).',
          },
          {
            es: 'Elegir el material adecuado depende de qué esfuerzo domina (acero en tracción, hormigón en compresión).',
            en: 'Choosing the right material depends on the dominant stress (steel for tension, concrete for compression).',
          },
        ],
        [
          {
            es: '¿A qué esfuerzo trabajan los tirantes de acero de un puente atirantado?',
            en: 'What type of stress do the steel stay cables of a cable-stayed bridge experience?',
          },
          [
            {
              es: 'Los cables siempre tiran estirándose $\\Rightarrow$ tracción pura.',
              en: 'Cables only pull under stretching loads $\\Rightarrow$ pure tension.',
            },
          ],
          { es: 'Tracción', en: 'Tension' },
        ],
        {
          es: '\\text{Esfuerzos: Tracción} \\cdot \\text{Compresión} \\cdot \\text{Flexión} \\cdot \\text{Torsión} \\cdot \\text{Cortadura}',
          en: '\\text{Stresses: Tension} \\cdot \\text{Compression} \\cdot \\text{Bending} \\cdot \\text{Torsion} \\cdot \\text{Shear}',
        },
        'torque_lever',
        [
          {
            es: 'Las patas de una mesa cuando pones peso encima trabajan principalmente a:',
            en: 'Table legs carrying a heavy weight on top work mainly under:',
          },
          [
            { es: 'Tracción', en: 'Tension' },
            { es: 'Compresión', en: 'Compression' },
            { es: 'Torsión', en: 'Torsion' },
          ],
          1,
          {
            es: 'El peso empuja aplastando longitudinalmente las patas.',
            en: 'The load pushes downward along the legs, compressing them.',
          },
        ],
        [
          {
            es: 'Al girar un destornillador para apretar un tornillo, la varilla sufre esfuerzo de:',
            en: 'When turning a screwdriver to tighten a screw, the shaft undergoes:',
          },
          [
            { es: 'Torsión', en: 'Torsion' },
            { es: 'Tracción', en: 'Tension' },
            { es: 'Compresión', en: 'Compression' },
          ],
          0,
          {
            es: 'Dos pares opuestos retuercen el eje cilíndrico.',
            en: 'Opposing torques twist the cylindrical shaft.',
          },
        ],
      ],
      [
        'eso-e-01-2',
        { es: 'Triangulación, Estabilidad y Centro de Gravedad', en: 'Triangulation, Stability & Center of Gravity' },
        {
          es: 'Por qué la Torre Eiffel y las grúas están hechas de triángulos.',
          en: 'Why the Eiffel Tower and construction cranes are built from triangles.',
        },
        [
          {
            es: 'El triángulo es el único polígono indeformable si sus lados tienen longitud fija.',
            en: 'The triangle is the only polygon that cannot deform if its side lengths stay fixed.',
          },
          {
            es: 'Una estructura es más estable cuanto más ancha es su base y más bajo su centro de gravedad.',
            en: 'A structure is more stable the wider its base and the lower its center of gravity.',
          },
          {
            es: 'Los perfiles en L, T, U o I ahorran peso manteniendo gran resistencia.',
            en: 'L, T, U, and I steel profiles save material weight while maintaining high strength.',
          },
        ],
        [
          {
            es: '¿Cómo vuelves rígido un marco rectangular de madera que se deforma al empujarlo?',
            en: 'How do you make a wobbly rectangular wooden frame rigid against sideways pushes?',
          },
          [
            {
              es: 'Añadiendo una barra diagonal que lo divide en dos triángulos.',
              en: 'By adding a diagonal brace that splits the rectangle into two triangles.',
            },
          ],
          { es: 'Triangulándolo con una diagonal', en: 'Triangulating it with a diagonal brace' },
        ],
        {
          es: '\\text{Estabilidad}\\uparrow \\text{ si Base}\\uparrow \\text{ y Altura del CdG}\\downarrow',
          en: '\\text{Stability}\\uparrow \\text{ if Base}\\uparrow \\text{ and CoG Height}\\downarrow',
        },
        'torque_lever',
        [
          {
            es: '¿Qué polígono es geométricamente indeformable?',
            en: 'Which polygon is geometrically rigid against deformation?',
          },
          [
            { es: 'Cuadrado', en: 'Square' },
            { es: 'Triángulo', en: 'Triangle' },
            { es: 'Hexágono', en: 'Hexagon' },
          ],
          1,
          {
            es: 'Un cuadrado con uniones articuladas puede aplastarse en rombo; un triángulo no.',
            en: 'A hinged square collapses into a rhombus; a triangle cannot.',
          },
        ],
        [
          {
            es: 'Para que un coche deportivo no vuelque en curvas, los ingenieros buscan:',
            en: 'To keep a sports car from rolling over in tight corners, engineers aim for:',
          },
          [
            { es: 'Un centro de gravedad muy bajo y vía ancha', en: 'A very low center of gravity and wide track' },
            { es: 'Un centro de gravedad muy alto', en: 'A very high center of gravity' },
            { es: 'Ruedas muy juntas', en: 'Very closely spaced wheels' },
          ],
          0,
          {
            es: 'Bajar el CdG reduce el momento de vuelco.',
            en: 'Lowering the center of gravity reduces the overturning torque.',
          },
        ],
      ],
      [
        'eso-e-01-3',
        { es: 'Palancas y Ley de la Palanca', en: 'Levers & the Law of the Lever' },
        {
          es: 'Palancas de 1º, 2º y 3º género y ventaja mecánica $F\\cdot d_F = R\\cdot d_R$.',
          en: 'Class 1, 2, and 3 levers and mechanical advantage $F\\cdot d_F = R\\cdot d_R$.',
        },
        [
          {
            es: 'Ley de la palanca: Fuerza $\\times$ brazo de fuerza $=$ Resistencia $\\times$ brazo de resistencia.',
            en: 'Law of the lever: Effort $\\times$ effort arm $=$ Load $\\times$ load arm.',
          },
          {
            es: '1º género (tijeras, balancín): fulcro en medio; 2º género (carretilla): resistencia en medio; 3º género (pinzas): fuerza en medio.',
            en: 'Class 1 (scissors, seesaw): fulcrum in middle; Class 2 (wheelbarrow): load in middle; Class 3 (tweezers): effort in middle.',
          },
          {
            es: 'Más brazo de fuerza reduce el esfuerzo necesario pero exige recorrer más distancia.',
            en: 'A longer effort arm lowers the needed force but requires moving through a larger distance.',
          },
        ],
        [
          {
            es: 'Quieres levantar una piedra de 600 N a 0,5 m del fulcro usando una barra de 2 m de brazo. ¿Qué fuerza aplicas?',
            en: 'You want to lift a 600 N stone 0.5 m from the fulcrum using a 2 m effort arm. What force is needed?',
          },
          [
            {
              es: '$F \\cdot 2 = 600 \\cdot 0.5 \\Rightarrow F = 300 / 2 = 150\\text{ N}$.',
              en: '$F \\cdot 2 = 600 \\cdot 0.5 \\Rightarrow F = 300 / 2 = 150\\text{ N}$.',
            },
          ],
          { es: 'F = 150 N (ventaja mecánica 4×)', en: 'F = 150 N (4× mechanical advantage)' },
        ],
        { es: 'F \\cdot d_F = R \\cdot d_R', en: 'F \\cdot d_F = R \\cdot d_R' },
        'torque_lever',
        [
          {
            es: 'Una carretilla de obra es una palanca de:',
            en: 'A construction wheelbarrow is a:',
          },
          [
            { es: '1º género', en: 'Class 1 lever' },
            { es: '2º género (siempre tiene ventaja mecánica)', en: 'Class 2 lever (always provides mechanical advantage)' },
            { es: '3º género', en: 'Class 3 lever' },
          ],
          1,
          {
            es: 'La rueda es el fulcro, la carga va en medio y las manos al extremo.',
            en: 'The wheel is the fulcrum, the load sits in the middle, and the hands lift at the far end.',
          },
        ],
        [
          {
            es: 'Si duplicas tu distancia al punto de apoyo en un balancín, la fuerza necesaria para levantar el peso:',
            en: 'If you double your distance from the pivot on a lever, the force needed to lift the load:',
          },
          [
            { es: 'Se reduce a la mitad', en: 'Is cut in half' },
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'No cambia', en: 'Stays the same' },
          ],
          0,
          {
            es: 'El momento $F\\cdot d$ es el producto de fuerza por brazo.',
            en: 'Torque $F\\cdot d$ is the product of force times lever arm.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-e-02',
    { es: '2º–3º ESO', en: 'Grades 8–9' },
    { es: 'Tema 2: Mecanismos de Transmisión y Transformación', en: 'Topic 2: Transmission & Motion Conversion Mechanisms' },
    {
      es: 'Poleas, polipastos, engranajes, relación de transmisión y biela-manivela.',
      en: 'Pulleys, block-and-tackle systems, gears, gear ratios, and crank-slider mechanisms.',
    },
    'balance',
    [
      [
        'eso-e-02-1',
        { es: 'Poleas Fijas, Móviles y Polipastos', en: 'Fixed Pulleys, Movable Pulleys & Hoists' },
        {
          es: 'Reducción de fuerza con polipastos y equilibrio trabajo-distancia.',
          en: 'Reducing lifting force with pulley blocks while conserving work and distance.',
        },
        [
          {
            es: 'Polea fija: solo cambia la dirección de la fuerza ($F = R$).',
            en: 'Fixed pulley: only changes force direction ($F = R$).',
          },
          {
            es: 'Polea móvil: divide la fuerza a la mitad ($F = R / 2$).',
            en: 'Movable pulley: cuts the required force in half ($F = R / 2$).',
          },
          {
            es: 'Polipasto de $n$ poleas móviles (aparejo factorial): $F = R / (2n)$.',
            en: 'Block-and-tackle with $n$ movable pulleys: $F = R / (2n)$.',
          },
        ],
        [
          {
            es: 'Con un polipasto factorial de 2 poleas móviles quieres elevar 400 N. ¿Qué fuerza ejerces?',
            en: 'Using a hoist with 2 movable pulleys to lift 400 N, what pulling force do you apply?',
          },
          [
            {
              es: '$F = R / (2\\cdot 2) = 400 / 4 = 100\\text{ N}$ (tirando 4 veces más cuerda).',
              en: '$F = R / (2\\cdot 2) = 400 / 4 = 100\\text{ N}$ (pulling 4 times as much rope).',
            },
          ],
          { es: 'F = 100 N', en: 'F = 100 N' },
        ],
        {
          es: 'F = \\frac{R}{2n} \\;\\text{(polipasto)}',
          en: 'F = \\frac{R}{2n} \\;\\text{(pulley hoist)}',
        },
        'torque_lever',
        [
          {
            es: 'Una polea fija simple sirve para:',
            en: 'A single fixed pulley is used to:',
          },
          [
            { es: 'Dividir el peso entre 4', en: 'Divide the weight by 4' },
            { es: 'Cambiar la dirección del tiro para trabajar más cómodo', en: 'Redirect the pull for ergonomic lifting' },
            { es: 'Crear energía', en: 'Create energy' },
          ],
          1,
          {
            es: 'Permite tirar hacia abajo aprovechando nuestro propio peso.',
            en: 'It lets you pull downward using your own body weight.',
          },
        ],
        [
          {
            es: 'Si un polipasto divide la fuerza por 4, para subir la carga 1 m debes recoger:',
            en: 'If a pulley system divides the force by 4, to raise the load by 1 m you must pull:',
          },
          [
            { es: '1 m de cuerda', en: '1 m of rope' },
            { es: '4 m de cuerda', en: '4 m of rope' },
            { es: '0,25 m de cuerda', en: '0.25 m of rope' },
          ],
          1,
          {
            es: 'El trabajo $F\\cdot d$ se conserva: menos fuerza implica más recorrido.',
            en: 'Mechanical work $F\\cdot d$ is conserved: less force requires a longer pull.',
          },
        ],
      ],
      [
        'eso-e-02-2',
        { es: 'Engranajes y Relación de Transmisión', en: 'Gears & Transmission Ratio' },
        {
          es: 'Cálculo de velocidades $N_1\\cdot Z_1 = N_2\\cdot Z_2$ en bicicletas y cajas de cambios.',
          en: 'Calculating rotational speeds $N_1\\cdot Z_1 = N_2\\cdot Z_2$ in bicycles and gearboxes.',
        },
        [
          {
            es: 'Relación de transmisión: $i = N_{\\text{salida}} / N_{\\text{entrada}} = Z_{\\text{entrada}} / Z_{\\text{salida}}$.',
            en: 'Transmission ratio: $i = N_{\\text{out}} / N_{\\text{in}} = Z_{\\text{in}} / Z_{\\text{out}}$.',
          },
          {
            es: 'Engranaje pequeño moviendo a uno grande = reductor (menos velocidad, más fuerza/par).',
            en: 'Small gear driving a large gear = speed reducer (lower speed, higher torque).',
          },
          {
            es: 'Dos engranajes engranados directamente invierten el sentido de giro.',
            en: 'Two directly meshed gears always rotate in opposite directions.',
          },
        ],
        [
          {
            es: 'Un piñón motriz de 15 dientes gira a 600 rpm y mueve una corona de 45 dientes. Halla $N_2$.',
            en: 'A 15-tooth drive pinion spins at 600 rpm and drives a 45-tooth gear. Find $N_2$.',
          },
          [
            {
              es: '$15 \\cdot 600 = 45 \\cdot N_2 \\Rightarrow N_2 = 9000 / 45 = 200\\text{ rpm}$.',
              en: '$15 \\cdot 600 = 45 \\cdot N_2 \\Rightarrow N_2 = 9000 / 45 = 200\\text{ rpm}$.',
            },
          ],
          { es: '$N_2 = 200\\text{ rpm}$ (reductor 3:1)', en: '$N_2 = 200\\text{ rpm}$ (3:1 reducer)' },
        ],
        { es: 'N_1 \\cdot Z_1 = N_2 \\cdot Z_2', en: 'N_1 \\cdot Z_1 = N_2 \\cdot Z_2' },
        'torque_lever',
        [
          {
            es: 'Para subir una cuesta empinada en bicicleta conviene elegir:',
            en: 'To climb a steep hill on a bicycle, it is best to select:',
          },
          [
            { es: 'Plato pequeño y piñón grande', en: 'Small front chainring and large rear cog' },
            { es: 'Plato grande y piñón pequeño', en: 'Large front chainring and small rear cog' },
            { es: 'Rueda desinflada', en: 'A flat tire' },
          ],
          0,
          {
            es: 'Reduce la velocidad por pedalada multiplicando la fuerza en la rueda.',
            en: 'It reduces wheel speed per pedal stroke while multiplying torque.',
          },
        ],
        [
          {
            es: 'Si el engranaje 1 gira en sentido horario y engrana con el 2, el 2 gira:',
            en: 'If gear 1 turns clockwise and meshes directly with gear 2, gear 2 turns:',
          },
          [
            { es: 'Horario', en: 'Clockwise' },
            { es: 'Antihorario', en: 'Counterclockwise' },
            { es: 'No gira', en: 'Does not turn' },
          ],
          1,
          {
            es: 'Los dientes en contacto empujan en sentido opuesto.',
            en: 'Meshed teeth push in the opposite angular direction.',
          },
        ],
      ],
      [
        'eso-e-02-3',
        {
          es: 'Transformación de Movimiento: Piñón-Cremallera y Biela-Manivela',
          en: 'Motion Conversion: Rack-and-Pinion & Crank-Slider',
        },
        {
          es: 'Conversión entre movimiento circular y rectilíneo en motores y robótica.',
          en: 'Converting between rotary and linear motion in engines and robotics.',
        },
        [
          {
            es: 'Piñón-cremallera: convierte giro en avance lineal (dirección de coches, puertas correderas).',
            en: 'Rack and pinion: converts rotation into linear travel (car steering, sliding gates).',
          },
          {
            es: 'Biela-manivela: convierte vaivén lineal del pistón en giro del cigüeñal (y viceversa).',
            en: 'Crank-slider: converts reciprocating piston stroke into crankshaft rotation (and vice versa).',
          },
          {
            es: 'Tornillo sinfín-corona: altísima reducción de velocidad e irreversible (bloqueo seguro).',
            en: 'Worm and worm wheel: huge speed reduction and self-locking (irreversible).',
          },
        ],
        [
          {
            es: '¿Qué mecanismo transforma el movimiento lineal de los pistones de un motor en el giro de las ruedas?',
            en: 'Which mechanism converts the linear back-and-forth motion of engine pistons into rotation?',
          },
          [
            {
              es: 'El conjunto biela-manivela (cigüeñal).',
              en: 'The connecting-rod and crank assembly (crankshaft).',
            },
          ],
          { es: 'Biela-manivela', en: 'Crank-slider (connecting rod and crank)' },
        ],
        {
          es: '\\text{Circular} \\leftrightarrow \\text{Rectilíneo alternativo (biela-manivela)}',
          en: '\\text{Rotary} \\leftrightarrow \\text{Reciprocating linear (crank-slider)}',
        },
        'torque_lever',
        [
          {
            es: 'Un mecanismo tornillo sinfín-corona es ideal para el afinador de una guitarra porque:',
            en: 'A worm-gear mechanism is ideal for guitar tuning pegs because:',
          },
          [
            {
              es: 'Es irreversible (la cuerda no puede desenrollarlo)',
              en: 'It is self-locking (the string tension cannot unwind it)',
            },
            { es: 'Gira muy rápido', en: 'It spins extremely fast' },
            { es: 'No tiene rozamiento', en: 'It has zero friction' },
          ],
          0,
          {
            es: 'Solo el tornillo puede mover la corona, nunca al revés.',
            en: 'Only the worm shaft can drive the wheel, never the other way around.',
          },
        ],
        [
          {
            es: 'La cremallera de un portón automático engrana con un piñón para producir movimiento:',
            en: 'The toothed rack of an automatic sliding gate meshes with a pinion to produce:',
          },
          [
            { es: 'Rectilíneo', en: 'Linear motion' },
            { es: 'Circular', en: 'Circular motion' },
            { es: 'Parabólico', en: 'Parabolic motion' },
          ],
          0,
          {
            es: 'El giro del motor traslada linealmente la puerta.',
            en: 'The motor’s rotation slides the gate in a straight line.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-e-03',
    { es: '3º–4º ESO', en: 'Grades 9–10' },
    { es: 'Tema 3: Electrónica Básica y Componentes', en: 'Topic 3: Basic Electronics & Components' },
    {
      es: 'Código de colores de resistencias, divisores de tensión, LEDs, LDR, condensadores y relés.',
      en: 'Resistor color codes, voltage dividers, LEDs, LDRs, capacitors, and relays.',
    },
    'circuits',
    [
      [
        'eso-e-03-1',
        { es: 'Resistencias, Potenciómetros y Sensores (LDR/NTC)', en: 'Resistors, Potentiometers & Sensors (LDR/NTC)' },
        {
          es: 'Componentes pasivos lineales y sensores que responden a luz o temperatura.',
          en: 'Linear passive components and resistive sensors responding to light or temperature.',
        },
        [
          {
            es: 'Potenciómetro: resistencia variable giratoria (volumen, regulación).',
            en: 'Potentiometer: adjustable rotary resistor (volume dials, brightness control).',
          },
          {
            es: 'LDR (fotorresistencia): su resistencia baja cuando aumenta la luz.',
            en: 'LDR (photoresistor): its resistance drops as light intensity increases.',
          },
          {
            es: 'NTC (termistor): su resistencia baja cuando sube la temperatura.',
            en: 'NTC (thermistor): its resistance decreases as temperature rises.',
          },
        ],
        [
          {
            es: '¿Qué sensor elegirías para que una farola se encienda automáticamente al anochecer?',
            en: 'Which sensor would you choose to switch on a streetlight automatically at dusk?',
          },
          [
            {
              es: 'Una LDR en divisor de tensión detecta la caída de luz al aumentar su resistencia.',
              en: 'An LDR in a voltage divider detects falling ambient light as its resistance climbs.',
            },
          ],
          { es: 'Sensor LDR (fotorresistencia)', en: 'LDR sensor (photoresistor)' },
        ],
        {
          es: 'V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2}',
          en: 'V_{\\text{out}} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2}',
        },
        'ohm_slider',
        [
          {
            es: 'En un divisor de tensión con $V_{\\text{in}} = 10\\text{ V}$ y dos resistencias iguales $R_1 = R_2 = 1\\text{ k}\\Omega$, $V_{\\text{out}}$ vale:',
            en: 'In a voltage divider with $V_{\\text{in}} = 10\\text{ V}$ and two equal resistors $R_1 = R_2 = 1\\text{ k}\\Omega$, $V_{\\text{out}}$ equals:',
          },
          [
            { es: '10 V', en: '10 V' },
            { es: '5 V', en: '5 V' },
            { es: '2,5 V', en: '2.5 V' },
          ],
          1,
          {
            es: 'Al ser iguales, el voltaje se reparte exactamente a la mitad: 5 V.',
            en: 'Because both resistors are equal, the voltage splits exactly in half: 5 V.',
          },
        ],
        [
          {
            es: 'Al iluminar con una linterna una LDR, su resistencia eléctrica:',
            en: 'When shining a flashlight onto an LDR, its electrical resistance:',
          },
          [
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'Aumenta', en: 'Increases' },
            { es: 'Se vuelve infinita', en: 'Becomes infinite' },
          ],
          0,
          {
            es: 'Los fotones liberan portadores de carga reduciendo la resistencia.',
            en: 'Photons release charge carriers inside the semiconductor, lowering resistance.',
          },
        ],
      ],
      [
        'eso-e-03-2',
        { es: 'Diodos, LEDs y Condensadores', en: 'Diodes, LEDs & Capacitors' },
        {
          es: 'Conducción unidireccional, protección de LEDs y temporizadores RC.',
          en: 'One-way conduction, LED current limiting, and RC timing circuits.',
        },
        [
          {
            es: 'Un LED solo conduce de ánodo ($+$) a cátodo ($-$) y requiere resistencia limitadora en serie.',
            en: 'An LED conducts only from anode ($+$) to cathode ($-$) and requires a series current-limiting resistor.',
          },
          {
            es: 'El condensador almacena carga temporalmente; su tiempo de carga depende de $\\tau = R \\cdot C$.',
            en: 'A capacitor stores charge temporarily; its charging time is governed by $\\tau = R \\cdot C$.',
          },
          {
            es: 'Se usan condensadores en filtros, flashes fotográficos y temporizadores.',
            en: 'Capacitors are used in power filters, camera flashes, and timers.',
          },
        ],
        [
          {
            es: 'Calcula $R$ para conectar un LED rojo ($V_{\\text{LED}} = 2\\text{ V}$, $I = 20\\text{ mA}$) a una pila de 9 V.',
            en: 'Calculate $R$ to safely connect a red LED ($V_{\\text{LED}} = 2\\text{ V}$, $I = 20\\text{ mA}$) to a 9 V battery.',
          },
          [
            { es: '$V_R = 9 - 2 = 7\\text{ V}$.', en: '$V_R = 9 - 2 = 7\\text{ V}$.' },
            {
              es: '$R = 7 / 0.020 = 350\\;\\Omega$ (comercial: $390\\;\\Omega$).',
              en: '$R = 7 / 0.020 = 350\\;\\Omega$ (standard: $390\\;\\Omega$).',
            },
          ],
          { es: '$R = 350\\;\\Omega$ (estándar $390\\;\\Omega$)', en: '$R = 350\\;\\Omega$ (standard $390\\;\\Omega$)' },
        ],
        {
          es: 'R_{\\text{LED}} = \\frac{V_{\\text{fuente}} - V_{\\text{LED}}}{I_{\\text{LED}}} \\; ; \\; \\tau = R \\cdot C',
          en: 'R_{\\text{LED}} = \\frac{V_{\\text{supply}} - V_{\\text{LED}}}{I_{\\text{LED}}} \\; ; \\; \\tau = R \\cdot C',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué pasa si conectas un LED directamente a una pila de 9 V sin resistencia?',
            en: 'What happens if you connect an LED directly across a 9 V battery with no resistor?',
          },
          [
            { es: 'Brilla normal', en: 'It shines normally' },
            { es: 'Se quema al instante por exceso de corriente', en: 'It burns out immediately from excessive current' },
            { es: 'Carga la pila', en: 'It recharges the battery' },
          ],
          1,
          {
            es: 'Sin resistencia limitadora la corriente se dispara destruyendo la unión PN.',
            en: 'Without a limiting resistor, current surges and destroys the PN junction.',
          },
        ],
        [
          {
            es: 'La unidad de capacidad de un condensador en el SI es el:',
            en: 'The SI unit of capacitance for a capacitor is the:',
          },
          [
            { es: 'Ohmio (Ω)', en: 'Ohm (Ω)' },
            { es: 'Faradio (F)', en: 'Farad (F)' },
            { es: 'Henrio (H)', en: 'Henry (H)' },
          ],
          1,
          {
            es: 'En electrónica suelen usarse $\\mu\\text{F}$, $\\text{nF}$ y $\\text{pF}$.',
            en: 'Practical electronics commonly use $\\mu\\text{F}$, $\\text{nF}$, and $\\text{pF}$.',
          },
        ],
      ],
      [
        'eso-e-03-3',
        { es: 'El Transistor como Interruptor y Relés', en: 'The Transistor as a Switch & Relays' },
        {
          es: 'Control de cargas de alta potencia mediante pequeñas señales de control.',
          en: 'Controlling high-power loads using tiny low-power control signals.',
        },
        [
          {
            es: 'Un transistor NPN permite que una diminuta corriente en la Base controle una corriente grande Colector-Emisor.',
            en: 'An NPN transistor lets a tiny Base current control a much larger Collector-Emitter current.',
          },
          {
            es: 'Un relé electromecánico aísla eléctricamente el circuito de control (5 V) del de potencia (230 V).',
            en: 'An electromechanical relay electrically isolates the low-voltage control circuit (5 V) from mains power (120–230 V).',
          },
          {
            es: 'Base fundamental de la domótica y la robótica con Arduino.',
            en: 'This is a cornerstone of home automation and Arduino robotics.',
          },
        ],
        [
          {
            es: '¿Por qué Arduino (5 V, 20 mA máx.) necesita un relé o MOSFET para encender una bomba de agua de 12 V y 2 A?',
            en: 'Why does an Arduino pin (5 V, 20 mA max) need a relay or MOSFET to switch a 12 V, 2 A water pump?',
          },
          [
            {
              es: 'El pin del microcontrolador se quemaría si suministrara 2 A directos.',
              en: 'The microcontroller pin would burn out trying to supply 2 A directly.',
            },
            {
              es: 'El MOSFET/relé amplifica el control aislando la potencia.',
              en: 'The MOSFET/relay switches the high-power load from a tiny logic signal.',
            },
          ],
          {
            es: 'Protege el microcontrolador manejando la corriente elevada',
            en: 'Protects the microcontroller while handling high current',
          },
        ],
        {
          es: 'I_C = \\beta \\cdot I_B \\;\\text{(control con baja corriente)}',
          en: 'I_C = \\beta \\cdot I_B \\;\\text{(low-current control)}',
        },
        'ohm_slider',
        [
          {
            es: 'Los tres terminales de un transistor BJT son:',
            en: 'The three terminals of a BJT transistor are:',
          },
          [
            { es: 'Base, Colector y Emisor', en: 'Base, Collector, and Emitter' },
            { es: 'Ánodo, Cátodo y Puerta', en: 'Anode, Cathode, and Gate' },
            { es: 'Fase, Neutro y Tierra', en: 'Live, Neutral, and Ground' },
          ],
          0,
          {
            es: 'La corriente de Base gobierna el paso entre Colector y Emisor.',
            en: 'Base current controls the larger current between Collector and Emitter.',
          },
        ],
        [
          {
            es: 'La gran ventaja del relé al controlar lámparas de 230 V es:',
            en: 'The major advantage of a relay when switching mains-powered lamps is:',
          },
          [
            {
              es: 'Aislamiento galvánico total entre control y potencia',
              en: 'Full galvanic isolation between control and power circuits',
            },
            { es: 'No tiene bobina', en: 'It has no coil' },
            { es: 'Reduce la tensión de red', en: 'It steps down the mains voltage' },
          ],
          0,
          {
            es: 'Un electroimán acciona un interruptor mecánico separado físicamente.',
            en: 'An electromagnet actuates a physically separated mechanical switch.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-e-04',
    { es: '3º–4º ESO', en: 'Grades 9–10' },
    { es: 'Tema 4: Electrónica Digital y Código Binario', en: 'Topic 4: Digital Electronics & Binary Code' },
    {
      es: 'Sistema binario, bits/bytes, tablas de verdad y puertas lógicas AND, OR, NOT.',
      en: 'Binary number system, bits/bytes, truth tables, and AND, OR, NOT logic gates.',
    },
    'circuits',
    [
      [
        'eso-e-04-1',
        { es: 'Sistema Binario y Representación de Datos', en: 'Binary System & Data Representation' },
        {
          es: 'Conversión binario $\\leftrightarrow$ decimal y unidades de almacenamiento digital.',
          en: 'Binary $\\leftrightarrow$ decimal conversion and digital storage units.',
        },
        [
          {
            es: 'En binario cada posición vale una potencia de 2: $\\dots, 16, 8, 4, 2, 1$.',
            en: 'In binary, each bit position represents a power of 2: $\\dots, 16, 8, 4, 2, 1$.',
          },
          {
            es: '1 byte = 8 bits (256 valores posibles, de 0 a 255).',
            en: '1 byte = 8 bits (256 possible values, from 0 to 255).',
          },
          {
            es: 'Los ordenadores usan 0 y 1 porque corresponden a transistores en corte (0 V) o conducción (5 V).',
            en: 'Computers use 0 and 1 because they map directly to OFF (0 V) and ON (logic HIGH) transistor states.',
          },
        ],
        [
          {
            es: 'Convierte el binario $10110_2$ a decimal.',
            en: 'Convert the binary number $10110_2$ to decimal.',
          },
          [
            {
              es: '$1\\cdot 16 + 0\\cdot 8 + 1\\cdot 4 + 1\\cdot 2 + 0\\cdot 1 = 16 + 4 + 2 = 22$.',
              en: '$1\\cdot 16 + 0\\cdot 8 + 1\\cdot 4 + 1\\cdot 2 + 0\\cdot 1 = 16 + 4 + 2 = 22$.',
            },
          ],
          { es: '$22_{10}$', en: '$22_{10}$' },
        ],
        {
          es: '10110_2 = 1\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 1\\cdot 2^1 + 0\\cdot 2^0 = 22',
          en: '10110_2 = 1\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 1\\cdot 2^1 + 0\\cdot 2^0 = 22',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué número decimal representa el binario $1101_2$?',
            en: 'Which decimal number does binary $1101_2$ represent?',
          },
          [
            { es: '11', en: '11' },
            { es: '13', en: '13' },
            { es: '15', en: '15' },
          ],
          1,
          { es: '$8 + 4 + 0 + 1 = 13$.', en: '$8 + 4 + 0 + 1 = 13$.' },
        ],
        [
          {
            es: '¿Cuántos valores distintos se pueden codificar con 4 bits?',
            en: 'How many distinct values can be encoded using 4 bits?',
          },
          [
            { es: '8', en: '8' },
            { es: '16 ($2^4$)', en: '16 ($2^4$)' },
            { es: '32', en: '32' },
          ],
          1,
          {
            es: 'Desde 0000 (0) hasta 1111 (15) hay 16 combinaciones.',
            en: 'From 0000 (0) to 1111 (15), there are 16 combinations.',
          },
        ],
      ],
      [
        'eso-e-04-2',
        { es: 'Puertas Lógicas Básicas y Tablas de Verdad', en: 'Basic Logic Gates & Truth Tables' },
        {
          es: 'Operaciones AND (Y), OR (O) y NOT (inversor) aplicadas a automatismos.',
          en: 'AND, OR, and NOT (inverter) logic operations applied to automation.',
        },
        [
          {
            es: 'AND ($A\\cdot B$): salida 1 solo si TODAS las entradas valen 1.',
            en: 'AND ($A\\cdot B$): output is 1 only when ALL inputs are 1.',
          },
          {
            es: 'OR ($A+B$): salida 1 si AL MENOS UNA entrada vale 1.',
            en: 'OR ($A+B$): output is 1 when AT LEAST ONE input is 1.',
          },
          {
            es: 'NOT ($\\bar{A}$): invierte el estado lógico ($0 \\rightarrow 1$, $1 \\rightarrow 0$).',
            en: 'NOT ($\\bar{A}$): inverts the logic state ($0 \\rightarrow 1$, $1 \\rightarrow 0$).',
          },
        ],
        [
          {
            es: 'Un horno industrial solo enciende si la puerta está cerrada ($A=1$) Y el botón está pulsado ($B=1$). ¿Qué puerta es?',
            en: 'An industrial oven turns on only if the door is closed ($A=1$) AND the start button is pressed ($B=1$). Which gate is this?',
          },
          [
            {
              es: 'Requiere ambas condiciones simultáneas $\\Rightarrow$ puerta AND ($S = A \\cdot B$).',
              en: 'It requires both conditions simultaneously $\\Rightarrow$ an AND gate ($S = A \\cdot B$).',
            },
          ],
          { es: 'Puerta AND ($S = A \\cdot B$)', en: 'AND gate ($S = A \\cdot B$)' },
        ],
        {
          es: '\\text{AND}: A\\cdot B \\; ; \\; \\text{OR}: A+B \\; ; \\; \\text{NOT}: \\bar{A}',
          en: '\\text{AND}: A\\cdot B \\; ; \\; \\text{OR}: A+B \\; ; \\; \\text{NOT}: \\bar{A}',
        },
        'ohm_slider',
        [
          {
            es: 'Si $A = 1$ y $B = 0$, la salida de una puerta OR ($A + B$) es:',
            en: 'If $A = 1$ and $B = 0$, the output of an OR gate ($A + B$) is:',
          },
          [
            { es: '0', en: '0' },
            { es: '1', en: '1' },
            { es: 'Indefinida', en: 'Undefined' },
          ],
          1,
          {
            es: 'Con al menos una entrada en 1, la puerta OR entrega 1.',
            en: 'With at least one input at 1, an OR gate outputs 1.',
          },
        ],
        [
          {
            es: 'Una tabla de verdad con 3 variables de entrada ($A, B, C$) tiene cuántas filas:',
            en: 'How many rows does a truth table with 3 input variables ($A, B, C$) have?',
          },
          [
            { es: '3', en: '3' },
            { es: '6', en: '6' },
            { es: '8 ($2^3$)', en: '8 ($2^3$)' },
          ],
          2,
          {
            es: 'Cada variable aporta 2 estados: $2\\times 2\\times 2 = 8$ filas.',
            en: 'Each binary input doubles the states: $2\\times 2\\times 2 = 8$ rows.',
          },
        ],
      ],
      [
        'eso-e-04-3',
        { es: 'Diseño de Automatismos Lógicos', en: 'Designing Logic Automation Circuits' },
        {
          es: 'Paso de un problema en lenguaje natural a tabla de verdad, ecuación y circuito.',
          en: 'Translating a real-world rule into a truth table, Boolean equation, and gate circuit.',
        },
        [
          {
            es: '1) Identifica entradas (sensores) y salida (actuador).',
            en: '1) Identify inputs (sensors) and outputs (actuators).',
          },
          {
            es: '2) Rellena la tabla de verdad indicando cuándo se activa la salida.',
            en: '2) Fill out the truth table showing when the output activates.',
          },
          {
            es: '3) Escribe la suma de minitérminos (filas con salida 1) y simplifica.',
            en: '3) Write the sum of minterms (rows where output is 1) and simplify.',
          },
        ],
        [
          {
            es: 'Una alarma suena ($S=1$) si detecta movimiento ($M=1$) estando armada ($A=1$), O si se pulsa pánico ($P=1$).',
            en: 'An alarm sounds ($S=1$) if it detects motion ($M=1$) while armed ($A=1$), OR if panic is pressed ($P=1$).',
          },
          [{ es: '$S = (M \\cdot A) + P$.', en: '$S = (M \\cdot A) + P$.' }],
          { es: '$S = M\\cdot A + P$', en: '$S = M\\cdot A + P$' },
        ],
        {
          es: '\\text{Problema} \\rightarrow \\text{Tabla de verdad} \\rightarrow \\text{Ecuación lógica}',
          en: '\\text{Problem} \\rightarrow \\text{Truth table} \\rightarrow \\text{Logic equation}',
        },
        'ohm_slider',
        [
          {
            es: 'En la ecuación $S = M\\cdot A + P$, si $P = 1$, la alarma suena aunque $A = 0$:',
            en: 'In $S = M\\cdot A + P$, if $P = 1$, the alarm still sounds even when $A = 0$:',
          },
          [
            { es: 'Verdadero', en: 'True' },
            { es: 'Falso', en: 'False' },
            { es: 'Solo si M = 1', en: 'Only if M = 1' },
          ],
          0,
          {
            es: '1 en una entrada de la puerta OR final fuerza $S = 1$.',
            en: 'Having 1 on one input of the final OR gate forces $S = 1$.',
          },
        ],
        [
          {
            es: 'El circuito que invierte la señal de un sensor de luz (1 en oscuridad) utiliza una puerta:',
            en: 'A circuit that inverts a light sensor signal (outputting 1 in darkness) uses a:',
          },
          [
            { es: 'NOT', en: 'NOT gate' },
            { es: 'AND', en: 'AND gate' },
            { es: 'OR', en: 'OR gate' },
          ],
          0,
          {
            es: 'NOT convierte luz (1) en 0 y oscuridad (0) en 1.',
            en: 'A NOT gate turns daylight (1) into 0 and darkness (0) into 1.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-e-05',
    { es: '3º–4º ESO', en: 'Grades 9–10' },
    { es: 'Tema 5: Energías Renovables, Generación y Eficiencia', en: 'Topic 5: Renewable Energy, Power Generation & Efficiency' },
    {
      es: 'Centrales solares, eólicas, hidroeléctricas, alternadores y cálculo de huella energética.',
      en: 'Solar, wind, and hydroelectric plants, alternators, and energy efficiency calculations.',
    },
    'waves',
    [
      [
        'eso-e-05-1',
        { es: 'Generación Eléctrica e Inducción', en: 'Power Generation & Electromagnetic Induction' },
        {
          es: 'Cómo una turbina + alternador convierten energía mecánica en electricidad.',
          en: 'How a turbine and alternator convert mechanical energy into electricity.',
        },
        [
          {
            es: 'Casi todas las centrales (hidroeléctrica, eólica, térmica, nuclear) mueven una turbina acoplada a un alternador.',
            en: 'Nearly all power plants (hydro, wind, thermal, nuclear) spin a turbine coupled to an alternator.',
          },
          {
            es: 'Al girar imanes frente a bobinas de cobre se induce corriente eléctrica (Faraday).',
            en: 'Rotating magnets past copper coils induces electric current (Faraday’s law).',
          },
          {
            es: 'La excepción son las placas fotovoltaicas, que convierten luz en corriente continua sin partes móviles.',
            en: 'Solar photovoltaic panels are the exception, turning light directly into DC power with no moving parts.',
          },
        ],
        [
          {
            es: '¿Qué tienen en común una central hidroeléctrica y un aerogenerador?',
            en: 'What do a hydroelectric dam and a wind turbine have in common?',
          },
          [
            {
              es: 'Ambos usan un fluido en movimiento (agua o viento) para hacer girar un alternador.',
              en: 'Both use a moving fluid (water or air) to spin an alternator.',
            },
          ],
          {
            es: 'Conversión mecánica → eléctrica por inducción electromagnética',
            en: 'Mechanical → electrical conversion via electromagnetic induction',
          },
        ],
        {
          es: 'E_{\\text{mec}} \\rightarrow \\text{Turbina} \\rightarrow \\text{Alternador} \\rightarrow E_{\\text{elec}}',
          en: 'E_{\\text{mech}} \\rightarrow \\text{Turbine} \\rightarrow \\text{Alternator} \\rightarrow E_{\\text{elec}}',
        },
        'wave_phasor',
        [
          {
            es: '¿Qué tecnología genera electricidad directamente sin turbina ni piezas móviles?',
            en: 'Which technology generates electricity directly with no turbine or moving parts?',
          },
          [
            { es: 'Solar fotovoltaica', en: 'Solar photovoltaics' },
            { es: 'Eólica', en: 'Wind power' },
            { es: 'Geotérmica', en: 'Geothermal steam' },
          ],
          0,
          {
            es: 'El efecto fotovoltaico en silicio convierte fotones directamente en corriente DC.',
            en: 'The photovoltaic effect in silicon converts photons directly into DC electricity.',
          },
        ],
        [
          {
            es: '¿Por qué la energía eléctrica se transporta a altísima tensión (400 kV)?',
            en: 'Why is electrical power transmitted over long distances at very high voltage (400 kV)?',
          },
          [
            {
              es: 'Para reducir la corriente I y minimizar pérdidas por efecto Joule I²R',
              en: 'To lower current I and minimize Joule heating losses I²R',
            },
            { es: 'Para que viaje más rápido', en: 'To make electricity travel faster' },
            { es: 'Para calentar los cables', en: 'To warm up the transmission cables' },
          ],
          0,
          {
            es: 'A igual potencia $P = VI$, subir $V$ reduce $I$ y las pérdidas caen cuadráticamente.',
            en: 'At constant power $P = VI$, raising $V$ lowers $I$ and resistive losses drop as $I^2$.',
          },
        ],
      ],
      [
        'eso-e-05-2',
        { es: 'Solar Fotovoltaica, Eólica y Almacenamiento', en: 'Solar PV, Wind Power & Grid Storage' },
        {
          es: 'Potencia eólica proporcional a $v^3$, baterías, bombeo hidráulico e intermitencia.',
          en: 'Wind power proportional to $v^3$, battery banks, pumped hydro, and intermittency.',
        },
        [
          {
            es: 'La potencia disponible en el viento crece con el cubo de la velocidad: $P \\propto v^3$.',
            en: 'Available wind power scales with the cube of wind speed: $P \\propto v^3$.',
          },
          {
            es: 'Las centrales hidroeléctricas reversibles (bombeo) actúan como baterías gigantes.',
            en: 'Pumped-storage hydroelectric plants act like giant gravitational batteries.',
          },
          {
            es: 'Los inversores convierten la corriente continua (DC) de placas solares en alterna (AC).',
            en: 'Inverters convert direct current (DC) from solar panels into alternating current (AC).',
          },
        ],
        [
          {
            es: 'Si la velocidad del viento se duplica (de 5 a 10 m/s), ¿cómo cambia la potencia eólica?',
            en: 'If wind speed doubles (from 5 to 10 m/s), how does available wind power change?',
          },
          [
            {
              es: 'Como $P \\propto v^3$, se multiplica por $2^3 = 8$ veces.',
              en: 'Since $P \\propto v^3$, power increases by a factor of $2^3 = 8$.',
            },
          ],
          { es: 'Se multiplica por 8', en: 'Increases by 8×' },
        ],
        {
          es: 'P_{\\text{viento}} = \\frac{1}{2} \\rho A v^3',
          en: 'P_{\\text{wind}} = \\frac{1}{2} \\rho A v^3',
        },
        'wave_phasor',
        [
          {
            es: 'Un inversor solar sirve para transformar:',
            en: 'A solar inverter is used to convert:',
          },
          [
            { es: 'Corriente continua (DC) en alterna (AC)', en: 'Direct current (DC) into alternating current (AC)' },
            { es: 'Calor en agua', en: 'Heat into water' },
            { es: 'Voltaje en frecuencia sonora', en: 'Voltage into sound frequency' },
          ],
          0,
          {
            es: 'La red doméstica funciona en CA a 50/60 Hz mientras los paneles generan CC.',
            en: 'Household grids run on 50/60 Hz AC while solar panels output DC.',
          },
        ],
        [
          {
            es: 'Si el viento pasa de 4 m/s a 8 m/s, la potencia disponible en un aerogenerador:',
            en: 'If wind speed rises from 4 m/s to 8 m/s, available wind turbine power:',
          },
          [
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se multiplica por 8', en: 'Multiplies by 8' },
            { es: 'Se reduce a la mitad', en: 'Halves' },
          ],
          1,
          {
            es: 'Dependencia cúbica con la velocidad del viento.',
            en: 'Wind power scales with the cube of wind speed.',
          },
        ],
      ],
      [
        'eso-e-05-3',
        { es: 'Eficiencia Energética y Arquitectura Bioclimática', en: 'Energy Efficiency & Bioclimatic Design' },
        {
          es: 'Etiquetado energético, aislamiento térmico, iluminación LED y bombas de calor.',
          en: 'Energy efficiency labels, thermal insulation, LED lighting, and heat pumps.',
        },
        [
          {
            es: 'Una bombilla LED de 10 W da la misma luz que una incandescente antigua de 80 W (87 % de ahorro).',
            en: 'A 10 W LED bulb delivers the same brightness as an old 80 W incandescent bulb (87% savings).',
          },
          {
            es: 'Orientación sur (en hemisferio norte), doble acristalamiento y aislamiento reducen la demanda de calefacción.',
            en: 'South-facing orientation (northern hemisphere), double glazing, and insulation slash heating demand.',
          },
          {
            es: 'La energía más limpia es siempre la que no necesitamos malgastar.',
            en: 'The cleanest unit of energy is always the one we avoid wasting.',
          },
        ],
        [
          {
            es: 'Sustituir 10 bombillas de 60 W por LEDs de 8 W usadas 4 h/día ahorra cuánto en un mes (30 días)?',
            en: 'Replacing ten 60 W bulbs with 8 W LEDs used 4 h/day saves how much energy in a 30-day month?',
          },
          [
            {
              es: 'Ahorro de potencia: $10 \\times (60 - 8) = 520\\text{ W} = 0.52\\text{ kW}$.',
              en: 'Power saved: $10 \\times (60 - 8) = 520\\text{ W} = 0.52\\text{ kW}$.',
            },
            {
              es: 'En 120 h/mes: $0.52 \\times 120 = 62.4\\text{ kWh}$ ahorrados al mes.',
              en: 'Over 120 h/month: $0.52 \\times 120 = 62.4\\text{ kWh}$ saved per month.',
            },
          ],
          { es: '62,4 kWh/mes ahorrados', en: '62.4 kWh/month saved' },
        ],
        {
          es: 'E_{\\text{ahorrada}} = \\Delta P(\\text{kW}) \\cdot t(\\text{h})',
          en: 'E_{\\text{saved}} = \\Delta P(\\text{kW}) \\cdot t(\\text{h})',
        },
        'ohm_slider',
        [
          {
            es: '¿Por qué una bombilla incandescente es muy ineficiente?',
            en: 'Why is a traditional incandescent bulb so inefficient?',
          },
          [
            {
              es: 'Pierde ~90 % de la electricidad en forma de calor',
              en: 'It wastes ~90% of electricity as heat',
            },
            { es: 'No usa electricidad', en: 'It does not use electricity' },
            { es: 'Solo funciona en corriente continua', en: 'It only works on DC' },
          ],
          0,
          {
            es: 'Un filamento al rojo emite mayoritariamente infrarrojo (calor).',
            en: 'A glowing filament radiates mostly invisible infrared heat rather than visible light.',
          },
        ],
        [
          {
            es: 'Un aparato con etiqueta energética clase A frente a clase F:',
            en: 'Compared to a class F appliance, an appliance rated energy class A:',
          },
          [
            {
              es: 'Consume mucha menos energía para la misma prestación',
              en: 'Uses far less energy for the exact same performance',
            },
            { es: 'Es siempre más grande', en: 'Is always physically larger' },
            { es: 'No se enchufa', en: 'Does not plug in' },
          ],
          0,
          {
            es: 'La escala A–G clasifica la eficiencia energética de electrodomésticos.',
            en: 'The A–G energy label ranks appliance efficiency.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-e-06',
    { es: '2º–4º ESO', en: 'Grades 8–10' },
    { es: 'Tema 6: Robótica, Programación y Diseño Técnico', en: 'Topic 6: Robotics, Programming & Technical Drawing' },
    {
      es: 'Vistas normalizadas (alzado, planta, perfil), escalas, algoritmos, sensores y control en bucle.',
      en: 'Orthographic projections (front, top, side), scales, algorithms, sensors, and closed-loop control.',
    },
    'vectors',
    [
      [
        'eso-e-06-1',
        { es: 'Representación Gráfica: Vistas y Acotación', en: 'Technical Drawing: Orthographic Views & Dimensioning' },
        {
          es: 'Sistema europeo de vistas (alzado, planta, perfil) y acotación en milímetros.',
          en: 'Orthographic projection views (front, top, side) and standard millimeter dimensioning.',
        },
        [
          {
            es: 'Alzado (frente), planta (desde arriba, debajo del alzado) y perfil (lateral).',
            en: 'Front view, top view (plan), and side profile cleanly describe 3D parts on 2D paper.',
          },
          {
            es: 'En dibujo industrial todas las cotas se expresan en milímetros sin escribir "mm".',
            en: 'In engineering blueprints, dimensions default to millimeters without repeating "mm".',
          },
          {
            es: 'Escala 1:2 reduce a la mitad; escala 2:1 amplía al doble las dimensiones dibujadas.',
            en: 'A 1:2 scale shrinks the drawing to half size; a 2:1 scale doubles drawn dimensions.',
          },
        ],
        [
          {
            es: 'Una pieza real mide 60 mm y se dibuja a escala 1:3. ¿Cuánto mide en el plano?',
            en: 'A real part is 60 mm long and is drawn at a 1:3 scale. How long is it on the blueprint?',
          },
          [
            {
              es: '$\\text{Dibujo} = \\text{Realidad} / 3 = 60 / 3 = 20\\text{ mm} = 2\\text{ cm}$.',
              en: '$\\text{Drawing} = \\text{Actual} / 3 = 60 / 3 = 20\\text{ mm} = 2\\text{ cm}$.',
            },
          ],
          { es: '20 mm en el plano', en: '20 mm on the drawing' },
        ],
        {
          es: '\\text{Escala} = \\frac{\\text{Medida dibujo}}{\\text{Medida real}}',
          en: '\\text{Scale} = \\frac{\\text{Drawing size}}{\\text{Actual size}}',
        },
        'matrix_scale',
        [
          {
            es: 'En una escala de ampliación 5:1, un componente de 4 mm se dibuja con:',
            en: 'At an enlargement scale of 5:1, a 4 mm component is drawn as:',
          },
          [
            { es: '20 mm', en: '20 mm' },
            { es: '0,8 mm', en: '0.8 mm' },
            { es: '5 mm', en: '5 mm' },
          ],
          0,
          {
            es: '5 veces más grande que el objeto real.',
            en: '5 times larger than the physical object.',
          },
        ],
        [
          {
            es: 'En acotación técnica normalizada, las cifras de cota indican siempre:',
            en: 'In standard technical dimensioning, dimension numbers always state:',
          },
          [
            { es: 'La medida real de la pieza', en: 'The true physical size of the part' },
            { es: 'La medida sobre el papel', en: 'The ink length on the paper' },
            { es: 'El peso de la pieza', en: 'The weight of the part' },
          ],
          0,
          {
            es: 'Aunque cambie la escala del dibujo, la cota siempre expresa la medida real.',
            en: 'Regardless of drawing scale, dimension labels always report the actual part measurement.',
          },
        ],
      ],
      [
        'eso-e-06-2',
        { es: 'Algoritmos, Variables y Estructuras de Control', en: 'Algorithms, Variables & Control Structures' },
        {
          es: 'Secuencia, condicionales (SI/SINO) y bucles (MIENTRAS/PARA) en programación STEM.',
          en: 'Sequences, conditionals (IF/ELSE), and loops (WHILE/FOR) in STEM programming.',
        },
        [
          {
            es: 'Un algoritmo es una secuencia finita y sin ambigüedades de pasos para resolver un problema.',
            en: 'An algorithm is a finite, unambiguous sequence of steps that solves a problem.',
          },
          {
            es: 'Condicionales (if/else) toman decisiones según sensores; bucles repiten acciones automáticamente.',
            en: 'Conditionals (if/else) make sensor-based decisions; loops repeat actions automatically.',
          },
          {
            es: 'Los diagramas de flujo visualizan decisiones (rombos) y procesos (rectángulos).',
            en: 'Flowcharts visualize decisions (diamonds) and processing steps (rectangles).',
          },
        ],
        [
          {
            es: 'Diseña la lógica de un termostato que enciende la calefacción por debajo de 20 °C.',
            en: 'Design the logic for a thermostat that turns on heating whenever temperature drops below 20 °C.',
          },
          [
            {
              es: 'MIENTRAS encendido: leer $T$; SI $T < 20$ ENTONCES activar_caldera SINO apagar_caldera.',
              en: 'WHILE powered: read $T$; IF $T < 20$ THEN turn_heater_on ELSE turn_heater_off.',
            },
          ],
          { es: 'Bucle de control con condicional T < 20 °C', en: 'Control loop with conditional T < 20 °C' },
        ],
        {
          es: '\\text{Entrada (Sensor)} \\rightarrow \\text{Proceso (Algoritmo)} \\rightarrow \\text{Salida (Actuador)}',
          en: '\\text{Input (Sensor)} \\rightarrow \\text{Process (Algorithm)} \\rightarrow \\text{Output (Actuator)}',
        },
        'slope_tangent',
        [
          {
            es: 'En un diagrama de flujo, una pregunta o decisión (sí/no) se dibuja dentro de un:',
            en: 'In a flowchart, a yes/no question or decision is drawn inside a:',
          },
          [
            { es: 'Rombo', en: 'Diamond' },
            { es: 'Círculo', en: 'Circle' },
            { es: 'Triángulo', en: 'Triangle' },
          ],
          0,
          {
            es: 'El rombo tiene dos salidas según si la condición es verdadera o falsa.',
            en: 'A diamond branches into two paths depending on whether the condition is true or false.',
          },
        ],
        [
          {
            es: '¿Qué estructura permite repetir una lectura de sensor 100 veces sin copiar código?',
            en: 'Which structure lets you repeat a sensor reading 100 times without copying code?',
          },
          [
            { es: 'Un bucle (for / while)', en: 'A loop (for / while)' },
            { es: 'Un comentario', en: 'A code comment' },
            { es: 'Una constante', en: 'A constant' },
          ],
          0,
          {
            es: 'Los bucles automatizan tareas repetitivas.',
            en: 'Loops automate repetitive tasks cleanly.',
          },
        ],
      ],
      [
        'eso-e-06-3',
        { es: 'Sensores, Actuadores y Robots Seguidores', en: 'Sensors, Actuators & Line-Following Robots' },
        {
          es: 'Ultrasonidos, infrarrojos, servomotores y control por realimentación en robótica.',
          en: 'Ultrasonic, infrared, servo motors, and feedback control in robotics.',
        },
        [
          {
            es: 'Sensores (entradas): ultrasonidos (distancia), IR (líneas), acelerómetro, micrófono.',
            en: 'Sensors (inputs): ultrasonic (distance), IR (line tracking), accelerometer, microphone.',
          },
          {
            es: 'Actuadores (salidas): motores DC, servomotores (ángulo preciso), relés, pantallas.',
            en: 'Actuators (outputs): DC motors, servo motors (precise angle), relays, displays.',
          },
          {
            es: 'Un sensor ultrasónico mide distancia cronometrando el eco: $d = (v_{\\text{sonido}} \\cdot t) / 2$.',
            en: 'An ultrasonic sensor measures distance by timing an echo: $d = (v_{\\text{sound}} \\cdot t) / 2$.',
          },
        ],
        [
          {
            es: 'Un sensor ultrasónico detecta el eco tras $t = 0.002\\text{ s}$ ($v = 340\\text{ m/s}$). ¿A qué distancia está el obstáculo?',
            en: 'An ultrasonic sensor detects an echo after $t = 0.002\\text{ s}$ ($v = 340\\text{ m/s}$). How far away is the obstacle?',
          },
          [
            {
              es: 'La onda va y vuelve: $d = (340 \\cdot 0.002) / 2 = 0.34\\text{ m} = 34\\text{ cm}$.',
              en: 'The pulse travels there and back: $d = (340 \\cdot 0.002) / 2 = 0.34\\text{ m} = 34\\text{ cm}$.',
            },
          ],
          { es: '34 cm', en: '34 cm' },
        ],
        {
          es: 'd = \\frac{v_{\\text{sonido}} \\cdot t_{\\text{eco}}}{2}',
          en: 'd = \\frac{v_{\\text{sound}} \\cdot t_{\\text{echo}}}{2}',
        },
        'wave_phasor',
        [
          {
            es: 'En el cálculo de distancia con sensor ultrasónico se divide entre 2 porque:',
            en: 'In ultrasonic distance sensing, we divide by 2 because:',
          },
          [
            {
              es: 'El sonido recorre ida y vuelta hasta el obstáculo',
              en: 'Sound travels both to the obstacle and back again',
            },
            { es: 'La velocidad se reduce a la mitad', en: 'Sound speed drops in half' },
            { es: 'Solo mide medio ángulo', en: 'It only scans half an angle' },
          ],
          0,
          {
            es: '$t$ incluye el viaje de emisión y el de retorno del eco.',
            en: '$t$ covers both the outgoing pulse and the returning echo.',
          },
        ],
        [
          {
            es: '¿Qué actuador elegirías para girar exactamente un brazo robótico a 90°?',
            en: 'Which actuator would you choose to rotate a robotic arm precisely to 90°?',
          },
          [
            { es: 'Un servomotor', en: 'A servo motor' },
            { es: 'Una bombilla', en: 'A light bulb' },
            { es: 'Un zumbador', en: 'A buzzer' },
          ],
          0,
          {
            es: 'Los servomotores incorporan realimentación interna de posición angular.',
            en: 'Servo motors include built-in angular position feedback.',
          },
        ],
      ],
    ],
  ],
];
