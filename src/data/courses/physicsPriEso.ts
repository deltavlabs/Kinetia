import type { TopicTuple } from '../syllabusBuilder';

export const PHYSICS_PRI: TopicTuple[] = [
  [
    'pri-p-01',
    { es: 'Fuerzas y Movimiento', en: 'Forces & Motion' },
    {
      es: 'Tema 1: Empujes, Tirón, Gravedad y Rozamiento',
      en: 'Topic 1: Pushes, Pulls, Gravity & Friction',
    },
    {
      es: 'Cómo las fuerzas ponen en marcha, frenan o desvían los objetos y por qué todo cae al suelo.',
      en: 'How forces start, slow down, or steer objects, and why everything falls to the ground.',
    },
    'ballistics',
    [
      [
        'pri-p-01-1',
        { es: 'Fuerzas que Empujan, Tiran y Frenan', en: 'Forces That Push, Pull, and Brake' },
        {
          es: 'Descubre cómo cambian el movimiento las fuerzas y el papel del rozamiento.',
          en: 'Discover how forces change motion and the role of friction.',
        },
        [
          {
            es: 'Una fuerza puede arrancar un objeto quieto, acelerarlo, frenarlo o cambiar su dirección.',
            en: 'A force can start a stationary object, speed it up, slow it down, or change its direction.',
          },
          {
            es: 'El rozamiento frena los objetos cuando dos superficies se frotan (como los frenos de una bici).',
            en: 'Friction slows objects down when two surfaces rub together (like bicycle brakes).',
          },
          {
            es: 'El hielo tiene poco rozamiento; el asfalto rugoso tiene mucho rozamiento.',
            en: 'Ice has very little friction; rough asphalt has high friction.',
          },
        ],
        [
          {
            es: '¿Por qué una pelota rueda mucho más lejos sobre hielo liso que sobre césped alto?',
            en: 'Why does a ball roll much farther on smooth ice than on tall grass?',
          },
          [
            {
              es: 'El césped ejerce mucho rozamiento frenándola rápido; el hielo apenas ofrece fricción.',
              en: 'Grass exerts strong friction, stopping it quickly; ice offers barely any friction.',
            },
          ],
          {
            es: 'Porque el hielo tiene muy poco rozamiento',
            en: 'Because ice has very little friction',
          },
        ],
        {
          es: '\\text{Menos rozamiento} \\rightarrow \\text{el objeto desliza más lejos}',
          en: '\\text{Less friction} \\rightarrow \\text{the object slides farther}',
        },
        'ballistic_decomp',
        [
          {
            es: '¿Qué fuerza hace que una bicicleta se detenga cuando aprietas las manetas de freno?',
            en: 'Which force makes a bicycle stop when you squeeze the brake levers?',
          },
          [
            { es: 'Rozamiento', en: 'Friction' },
            { es: 'Magnetismo', en: 'Magnetism' },
            { es: 'Electricidad', en: 'Electricity' },
          ],
          0,
          {
            es: 'Las pastillas frotan contra la rueda transformando movimiento en calor.',
            en: 'Brake pads rub against the wheel, converting motion into heat.',
          },
        ],
        [
          {
            es: 'Si dos niños tiran de una cuerda con exactamente la misma fuerza en sentidos opuestos, la cuerda:',
            en: 'If two children pull a rope with the exact same force in opposite directions, the rope:',
          },
          [
            { es: 'No se mueve (fuerzas equilibradas)', en: 'Does not move (balanced forces)' },
            { es: 'Se rompe siempre', en: 'Always snaps' },
            { es: 'Vuela hacia arriba', en: 'Flies upward' },
          ],
          0,
          {
            es: 'Las fuerzas iguales y opuestas se anulan entre sí.',
            en: 'Equal and opposite forces cancel each other out.',
          },
        ],
      ],
      [
        'pri-p-01-2',
        { es: 'La Gravedad en la Tierra y en la Luna', en: 'Gravity on Earth & on the Moon' },
        {
          es: 'Por qué los objetos caen y por qué los astronautas saltan muchísimo más alto en la Luna.',
          en: 'Why objects fall and why astronauts jump much higher on the Moon.',
        },
        [
          {
            es: 'La Tierra atrae hacia su centro todas las cosas con una fuerza invisible: la gravedad.',
            en: 'Earth pulls everything toward its center with an invisible force called gravity.',
          },
          {
            es: 'La Luna es más pequeña que la Tierra, así que su gravedad es 6 veces más débil.',
            en: 'The Moon is smaller than Earth, so its gravity is 6 times weaker.',
          },
          {
            es: 'Al lanzar una pelota, la gravedad la curva describiendo un arco (parábola).',
            en: 'When you throw a ball, gravity curves its path into an arc (a parabola).',
          },
        ],
        [
          {
            es: 'Si en la Tierra saltas 0,5 m de altura, ¿cuánto podrías saltar con el mismo impulso en la Luna?',
            en: 'If you jump 0.5 m high on Earth, how high could you jump with the same push on the Moon?',
          },
          [
            {
              es: 'Con gravedad 6 veces menor, alcanzarías unas 6 veces más altura (~3 m).',
              en: 'With 6 times weaker gravity, you would reach about 6 times the height (~3 m).',
            },
          ],
          { es: 'Unos 3 metros de altura', en: 'About 3 meters high' },
        ],
        {
          es: 'g_{\\text{Luna}} \\approx \\frac{1}{6}\\, g_{\\text{Tierra}}',
          en: 'g_{\\text{Moon}} \\approx \\frac{1}{6}\\, g_{\\text{Earth}}',
        },
        'gravity_compare',
        [
          {
            es: '¿Por qué una pelota lanzada hacia arriba vuelve a bajar?',
            en: 'Why does a ball thrown straight up come back down?',
          },
          [
            {
              es: 'Porque la gravedad de la Tierra la atrae hacia abajo',
              en: "Because Earth's gravity pulls it downward",
            },
            { es: 'Porque pesa más arriba', en: 'Because it weighs more up high' },
            { es: 'Por el viento', en: 'Because of the wind' },
          ],
          0,
          {
            es: 'La gravedad frena su subida y luego la acelera hacia el suelo.',
            en: 'Gravity slows its rise and then accelerates it back toward the ground.',
          },
        ],
        [
          {
            es: '¿En qué ángulo aproximado llega más lejos un balón lanzado al aire?',
            en: 'At roughly what launch angle does a ball travel the farthest through the air?',
          },
          ['10°', '45°', '85°'],
          1,
          {
            es: 'A 45° se equilibran perfectamente altura de vuelo y avance horizontal.',
            en: 'At 45°, flight height and horizontal travel balance out ideally.',
          },
        ],
      ],
      [
        'pri-p-01-3',
        { es: 'Flotar o Hundirse', en: 'Floating or Sinking' },
        {
          es: 'Densidad intuitiva y por qué un enorme barco de acero puede flotar en el mar.',
          en: 'Intuitive density and why a massive steel ship can float on the ocean.',
        },
        [
          {
            es: 'Objetos ligeros para su tamaño (corcho, madera) flotan; los muy compactos (piedra, hierro macizo) se hunden.',
            en: 'Objects that are light for their size (cork, wood) float; compact heavy ones (stone, solid iron) sink.',
          },
          {
            es: 'Un barco de acero flota porque su interior está hueco lleno de aire, haciendo su conjunto ligero.',
            en: 'A steel ship floats because its hollow hull is filled with air, making the whole ship light for its volume.',
          },
          {
            es: 'En el mar (agua salada) es más fácil flotar que en una piscina de agua dulce.',
            en: 'It is easier to float in salty ocean water than in a freshwater pool.',
          },
        ],
        [
          {
            es: 'Una bola de plastilina se hunde en agua, pero si la moldeas como un cuenco flota. ¿Por qué?',
            en: 'A solid ball of modeling clay sinks in water, yet floats if shaped into a bowl. Why?',
          },
          [
            {
              es: 'Al darle forma de barco atrapa aire en su interior y desaloja mucha más agua.',
              en: 'Shaped like a boat, it traps air inside and displaces much more water.',
            },
          ],
          {
            es: 'Su volumen con aire desplaza más agua y recibe mayor empuje',
            en: 'Its air-filled volume displaces more water and receives greater buoyancy',
          },
        ],
        {
          es: '\\text{Empuje del agua} > \\text{Peso} \\rightarrow \\text{El objeto flota}',
          en: '\\text{Water buoyancy} > \\text{Weight} \\rightarrow \\text{Object floats}',
        },
        'gas_piston',
        [
          {
            es: '¿Por qué flota un salvavidas inflable?',
            en: 'Why does an inflatable pool float stay on the surface?',
          },
          [
            {
              es: 'Porque está lleno de aire muy ligero que empuja hacia arriba',
              en: 'Because it is filled with very light air that creates upward buoyancy',
            },
            { es: 'Porque es de color brillante', en: 'Because it is brightly colored' },
            { es: 'Porque absorbe agua', en: 'Because it absorbs water' },
          ],
          0,
          {
            es: 'El aire tiene una densidad casi mil veces menor que el agua.',
            en: 'Air is nearly a thousand times less dense than water.',
          },
        ],
        [
          {
            es: 'Si metes una piedra en un vaso lleno de agua hasta el borde:',
            en: 'If you drop a stone into a glass filled to the brim with water:',
          },
          [
            {
              es: 'El agua rebosa ocupando el espacio de la piedra',
              en: 'Water overflows to make room for the stone',
            },
            { es: 'El agua desaparece', en: 'The water disappears' },
            { es: 'La piedra flota', en: 'The stone floats' },
          ],
          0,
          {
            es: 'La materia ocupa espacio y desaloja un volumen igual al sumergido.',
            en: 'Matter takes up space and displaces a volume equal to the submerged part.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-p-02',
    { es: 'Luz y Sonido', en: 'Light & Sound' },
    {
      es: 'Tema 2: La Luz, los Colores y el Sonido',
      en: 'Topic 2: Light, Colors & Sound',
    },
    {
      es: 'Sombras, espejos, arcoíris y cómo viajan las vibraciones sonoras hasta nuestros oídos.',
      en: 'Shadows, mirrors, rainbows, and how sound vibrations travel to our ears.',
    },
    'waves',
    [
      [
        'pri-p-02-1',
        { es: 'Fuentes de Luz, Sombras y Espejos', en: 'Light Sources, Shadows & Mirrors' },
        {
          es: 'La luz viaja en línea recta, rebota en espejos y crea sombras tras objetos opacos.',
          en: 'Light travels in straight lines, bounces off mirrors, and casts shadows behind opaque objects.',
        },
        [
          {
            es: 'Objetos transparentes (vidrio) dejan pasar la luz; opacos (madera) la bloquean creando sombra.',
            en: 'Transparent objects (glass) let light pass; opaque ones (wood) block it and cast shadows.',
          },
          {
            es: 'La luz rebota en los espejos exactamente con el mismo ángulo con que llega.',
            en: 'Light bounces off mirrors at the exact same angle at which it arrives.',
          },
          {
            es: 'Cuando acercas tu mano a una linterna, su sombra en la pared se hace gigante.',
            en: 'When you move your hand closer to a flashlight, its shadow on the wall grows huge.',
          },
        ],
        [
          {
            es: '¿Por qué vemos la Luna brillar por la noche si no tiene luz propia?',
            en: 'Why do we see the Moon shining at night if it produces no light of its own?',
          },
          [
            {
              es: 'La Luna actúa como un espejo gigante que refleja la luz del Sol hacia la Tierra.',
              en: 'The Moon acts like a giant mirror reflecting sunlight toward Earth.',
            },
          ],
          { es: 'Porque refleja la luz del Sol', en: 'Because it reflects sunlight' },
        ],
        {
          es: '\\text{Luz en línea recta} \\rightarrow \\text{Espejo refleja} \\rightarrow \\text{Opaco da sombra}',
          en: '\\text{Straight light} \\rightarrow \\text{Mirror reflects} \\rightarrow \\text{Opaque casts shadow}',
        },
        'interference_demo',
        [
          {
            es: 'Un cristal limpio de ventana es un material:',
            en: 'A clean windowpane is a material that is:',
          },
          [
            { es: 'Transparente', en: 'Transparent' },
            { es: 'Opaco', en: 'Opaque' },
            { es: 'Luminoso', en: 'Luminous' },
          ],
          0,
          {
            es: 'Deja pasar la luz con claridad para ver a través.',
            en: 'It lets light pass clearly so you can see right through it.',
          },
        ],
        [
          {
            es: '¿Qué es más rápido en una tormenta: la luz del rayo o el sonido del trueno?',
            en: 'Which travels faster in a storm: the flash of lightning or the sound of thunder?',
          },
          [
            {
              es: 'La luz del rayo (llega casi al instante)',
              en: 'The flash of lightning (arrives almost instantly)',
            },
            { es: 'El sonido del trueno', en: 'The sound of thunder' },
            { es: 'Llegan igual', en: 'They arrive together' },
          ],
          0,
          {
            es: 'Por eso primero ves el destello y segundos después oyes el trueno.',
            en: 'That is why you see the flash first and hear the thunder seconds later.',
          },
        ],
      ],
      [
        'pri-p-02-2',
        { es: 'El Arcoíris y la Mezcla de Colores', en: 'Rainbows & Mixing Colors' },
        {
          es: 'La luz blanca del Sol contiene todos los colores separados por gotas de lluvia o prismas.',
          en: 'White sunlight contains every color, split apart by raindrops or glass prisms.',
        },
        [
          {
            es: 'Un prisma de cristal o las gotas de lluvia descomponen la luz blanca en 7 colores.',
            en: 'A glass prism or raindrops split white light into 7 rainbow colors.',
          },
          {
            es: 'Los colores primarios de la luz (pantallas) son Rojo, Verde y Azul (RGB).',
            en: 'The primary colors of light (used in screens) are Red, Green, and Blue (RGB).',
          },
          {
            es: 'Vemos una manzana roja porque rebota la luz roja hacia nuestros ojos.',
            en: 'We see a red apple because it reflects red light back to our eyes.',
          },
        ],
        [
          {
            es: '¿Qué hace falta en el cielo para ver un arcoíris natural?',
            en: 'What is needed in the sky to see a natural rainbow?',
          },
          [
            {
              es: 'Luz del Sol a tu espalda y gotitas de lluvia delante de ti actuando como pequeños prismas.',
              en: 'Sunlight behind you and raindrops in front of you acting like tiny prisms.',
            },
          ],
          {
            es: 'Sol y gotas de lluvia simultáneamente',
            en: 'Sunlight and raindrops at the same time',
          },
        ],
        {
          es: '\\text{Luz blanca} = \\text{Rojo} + \\text{Naranja} + \\text{Amarillo} + \\text{Verde} + \\text{Azul} + \\text{Violeta}',
          en: '\\text{White light} = \\text{Red} + \\text{Orange} + \\text{Yellow} + \\text{Green} + \\text{Blue} + \\text{Violet}',
        },
        'wave_phasor',
        [
          {
            es: 'Al juntar luz roja, verde y azul con la misma intensidad en una pantalla obtienes luz:',
            en: 'Combining red, green, and blue light at equal brightness on a screen produces light that is:',
          },
          [
            { es: 'Negra', en: 'Black' },
            { es: 'Blanca', en: 'White' },
            { es: 'Marrón', en: 'Brown' },
          ],
          1,
          {
            es: 'Es la síntesis aditiva de la luz.',
            en: 'This is additive color mixing of light.',
          },
        ],
        [
          {
            es: '¿Qué separa los colores del Sol para formar el arcoíris?',
            en: 'What splits the colors of sunlight to form a rainbow?',
          },
          [
            { es: 'Las gotas de agua suspendidas en el aire', en: 'Water droplets suspended in the air' },
            { es: 'Las nubes grises sin agua', en: 'Dry gray clouds' },
            { es: 'La Luna', en: 'The Moon' },
          ],
          0,
          {
            es: 'Cada gota refracta y refleja los colores en ángulos ligeramente distintos.',
            en: 'Each droplet refracts and reflects each color at slightly different angles.',
          },
        ],
      ],
      [
        'pri-p-02-3',
        { es: 'El Sonido Nace de Vibraciones', en: 'Sound Comes from Vibrations' },
        {
          es: 'Cuerdas de guitarra, tambores, sonidos graves/agudos y el eco en las montañas.',
          en: 'Guitar strings, drums, high/low pitches, and echoes in the mountains.',
        },
        [
          {
            es: 'Todo sonido se produce cuando algo vibra (una cuerda, un tambor o tus cuerdas vocales).',
            en: 'Every sound starts when something vibrates (a string, a drumhead, or your vocal cords).',
          },
          {
            es: 'Vibraciones rápidas producen sonidos agudos (silbato); lentas producen graves (bombo).',
            en: 'Fast vibrations make high-pitched sounds (whistle); slow ones make low sounds (bass drum).',
          },
          {
            es: 'El eco ocurre cuando el sonido rebota en una pared o montaña lejana y vuelve a tus oídos.',
            en: 'An echo happens when sound bounces off a distant wall or cliff and returns to your ears.',
          },
        ],
        [
          {
            es: 'Si estiras más fuerte una cuerda de goma y la pellizcas, ¿suena más aguda o más grave?',
            en: 'If you stretch a rubber band tighter and pluck it, does it sound higher or lower in pitch?',
          },
          [
            {
              es: 'Más tensa vibra más rápido ⇒ suena más aguda.',
              en: 'Tighter means faster vibrations, so it sounds higher in pitch.',
            },
          ],
          { es: 'Más aguda', en: 'Higher-pitched' },
        ],
        {
          es: '\\text{Vibración rápida} = \\text{Agudo} \\; ; \\; \\text{Vibración lenta} = \\text{Grave}',
          en: '\\text{Fast vibration} = \\text{High pitch} \\; ; \\; \\text{Slow vibration} = \\text{Low pitch}',
        },
        'wave_phasor',
        [
          {
            es: 'El sonido se origina siempre cuando un objeto:',
            en: 'Sound is always produced when an object:',
          },
          [
            { es: 'Se congela', en: 'Freezes' },
            { es: 'Vibra', en: 'Vibrates' },
            { es: 'Cambia de color', en: 'Changes color' },
          ],
          1,
          {
            es: 'Puedes notar las vibraciones tocando tu garganta al hablar.',
            en: 'You can feel these vibrations by lightly touching your throat while speaking.',
          },
        ],
        [
          {
            es: '¿Por qué oyes tu voz repetida al gritar frente a un acantilado?',
            en: 'Why do you hear your voice repeat when you shout toward a cliff?',
          },
          [
            { es: 'Por el eco (rebote de la onda sonora)', en: 'Because of an echo (sound wave reflection)' },
            { es: 'Por la gravedad', en: 'Because of gravity' },
            { es: 'Por la luz', en: 'Because of light' },
          ],
          0,
          {
            es: 'El sonido viaja, choca contra la roca y rebota de regreso.',
            en: 'The sound wave travels, strikes the rock face, and bounces back.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-p-03',
    { es: 'Electricidad e Imanes', en: 'Electricity & Magnets' },
    {
      es: 'Tema 3: Circuitos, Electricidad y Magnetismo',
      en: 'Topic 3: Circuits, Electricity & Magnetism',
    },
    {
      es: 'Pilas, bombillas, conductores frente a aislantes e imanes con polos Norte y Sur.',
      en: 'Batteries, bulbs, conductors vs. insulators, and magnets with North and South poles.',
    },
    'circuits',
    [
      [
        'pri-p-03-1',
        { es: 'El Camino Cerrado de la Electricidad', en: 'The Closed Path of Electricity' },
        {
          es: 'Qué necesita una bombilla para encenderse y cómo funciona un interruptor.',
          en: 'What a bulb needs in order to light up and how a switch works.',
        },
        [
          {
            es: 'Para que pase corriente la pila, los cables y la bombilla deben formar un círculo cerrado.',
            en: 'For current to flow, the battery, wires, and bulb must form a closed loop.',
          },
          {
            es: 'Un interruptor simplemente abre el camino (apagado) o lo cierra (encendido).',
            en: 'A switch simply opens the path (off) or closes it (on).',
          },
          {
            es: 'Si un cable se suelta, la corriente se detiene en todo el circuito.',
            en: 'If one wire comes loose, current stops everywhere in the circuit.',
          },
        ],
        [
          {
            es: 'Tienes una pila, dos cables y una bombilla que no enciende. ¿Qué revisas primero?',
            en: 'You have a battery, two wires, and a bulb that will not light up. What do you check first?',
          },
          [
            {
              es: 'Comprueba que ambos polos (+ y −) estén bien conectados formando un bucle cerrado.',
              en: 'Check that both terminals (+ and −) are firmly connected in a closed loop.',
            },
          ],
          {
            es: 'Verificar que el circuito esté cerrado sin cortes',
            en: 'Verify that the circuit is a closed loop with no breaks',
          },
        ],
        {
          es: '\\text{Circuito cerrado} \\rightarrow \\text{Encendido} \\; ; \\; \\text{Circuito abierto} \\rightarrow \\text{Apagado}',
          en: '\\text{Closed circuit} \\rightarrow \\text{On} \\; ; \\; \\text{Open circuit} \\rightarrow \\text{Off}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué función tiene el interruptor de la pared de tu habitación?',
            en: 'What is the job of the wall switch in your bedroom?',
          },
          [
            { es: 'Fabricar electricidad', en: 'To manufacture electricity' },
            { es: 'Abrir o cerrar el circuito eléctrico', en: 'To open or close the electric circuit' },
            { es: 'Cambiar el color de la luz', en: 'To change the color of light' },
          ],
          1,
          {
            es: 'Al pulsar apagas abriendo el camino para los electrones.',
            en: 'Flipping it off opens the path so electrons can no longer flow.',
          },
        ],
        [
          {
            es: '¿Qué componente aporta la energía en una linterna portátil?',
            en: 'Which part supplies the energy in a handheld flashlight?',
          },
          [
            { es: 'La pila (batería)', en: 'The battery' },
            { es: 'El cristal', en: 'The glass lens' },
            { es: 'El plástico', en: 'The plastic casing' },
          ],
          0,
          {
            es: 'La pila transforma energía química en eléctrica.',
            en: 'The battery converts chemical energy into electrical energy.',
          },
        ],
      ],
      [
        'pri-p-03-2',
        { es: 'Conductores y Aislantes Eléctricos', en: 'Electrical Conductors & Insulators' },
        {
          es: 'Por qué los cables son de cobre por dentro y de plástico por fuera.',
          en: 'Why wires are made of copper on the inside and plastic on the outside.',
        },
        [
          {
            es: 'Conductores (cobre, aluminio, hierro): dejan pasar fácilmente la electricidad.',
            en: 'Conductors (copper, aluminum, iron) let electricity flow through them easily.',
          },
          {
            es: 'Aislantes (plástico, goma, madera seca): bloquean el paso de la corriente.',
            en: 'Insulators (plastic, rubber, dry wood) block electric current.',
          },
          {
            es: 'El recubrimiento plástico de los cables nos protege para no recibir calambres.',
            en: 'The plastic coating on wires protects us from getting electric shocks.',
          },
        ],
        [
          {
            es: 'Si colocas una cuchara metálica en un circuito con pila y bombilla, ¿se enciende la bombilla?',
            en: 'If you place a metal spoon in a battery-and-bulb circuit, does the bulb light up?',
          },
          [
            {
              es: 'Sí, porque el metal es un buen conductor eléctrico.',
              en: 'Yes, because metal is a good electrical conductor.',
            },
          ],
          { es: 'Sí, el metal conduce la corriente', en: 'Yes, metal conducts current' },
        ],
        {
          es: '\\text{Metales} = \\text{Conductores} \\; ; \\; \\text{Plástico/Goma} = \\text{Aislantes}',
          en: '\\text{Metals} = \\text{Conductors} \\; ; \\; \\text{Plastic/Rubber} = \\text{Insulators}',
        },
        'ohm_slider',
        [
          {
            es: '¿Cuál de estos materiales es un buen aislante eléctrico?',
            en: 'Which of these materials is a good electrical insulator?',
          },
          [
            { es: 'Cobre', en: 'Copper' },
            { es: 'Plástico', en: 'Plastic' },
            { es: 'Aluminio', en: 'Aluminum' },
          ],
          1,
          {
            es: 'Por eso las herramientas de electricista tienen mangos de goma/plástico.',
            en: 'That is why electrician tools have rubber or plastic handles.',
          },
        ],
        [
          {
            es: '¿Por qué nunca debes tocar enchufes con las manos mojadas?',
            en: 'Why should you never touch electrical outlets with wet hands?',
          },
          [
            {
              es: 'El agua con sales conduce la electricidad y es peligrosa',
              en: 'Water with dissolved salts conducts electricity and is dangerous',
            },
            { es: 'Porque el enchufe se oxida al instante', en: 'Because the outlet rusts instantly' },
            { es: 'Porque enfría la luz', en: 'Because it cools the light' },
          ],
          0,
          {
            es: 'El agua del grifo reduce la resistencia de la piel facilitando descargas.',
            en: 'Tap water lowers skin resistance, making electric shock much easier.',
          },
        ],
      ],
      [
        'pri-p-03-3',
        { es: 'Imanes, Polos y la Brújula', en: 'Magnets, Poles & the Compass' },
        {
          es: 'Polos iguales se repelen, polos opuestos se atraen y el campo magnético de la Tierra.',
          en: 'Like poles repel, opposite poles attract, and Earth has a magnetic field.',
        },
        [
          {
            es: 'Todo imán tiene un polo Norte (N) y un polo Sur (S).',
            en: 'Every magnet has a North pole (N) and a South pole (S).',
          },
          {
            es: 'Polos distintos (N con S) se atraen; polos iguales (N con N o S con S) se repelen.',
            en: 'Opposite poles (N and S) attract; like poles (N and N or S and S) repel.',
          },
          {
            es: 'Una brújula es un imancito que gira para alinearse con el magnetismo terrestre.',
            en: 'A compass is a tiny magnet that spins to line up with Earth’s magnetic field.',
          },
        ],
        [
          {
            es: 'Acercas el polo Norte de un imán al polo Norte de otro sobre una mesa. ¿Qué ocurre?',
            en: 'You bring the North pole of one magnet close to the North pole of another on a table. What happens?',
          },
          [
            {
              es: 'Al ser polos iguales se empujan alejándose (repulsión).',
              en: 'Since they are like poles, they push each other away (repulsion).',
            },
          ],
          { es: 'Se repelen', en: 'They repel each other' },
        ],
        {
          es: '\\text{N} + \\text{S} \\rightarrow \\text{Se atraen} \\; ; \\; \\text{N}+\\text{N o S}+\\text{S} \\rightarrow \\text{Se repelen}',
          en: '\\text{N} + \\text{S} \\rightarrow \\text{Attract} \\; ; \\; \\text{N}+\\text{N or S}+\\text{S} \\rightarrow \\text{Repel}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué materiales atrae un imán de nevera?',
            en: 'Which materials does a refrigerator magnet attract?',
          },
          [
            { es: 'Hierro y acero', en: 'Iron and steel' },
            { es: 'Madera y papel', en: 'Wood and paper' },
            { es: 'Plástico y vidrio', en: 'Plastic and glass' },
          ],
          0,
          {
            es: 'Los materiales ferromagnéticos como hierro, acero o níquel.',
            en: 'Ferromagnetic materials such as iron, steel, or nickel.',
          },
        ],
        [
          {
            es: 'Si partes un imán de barra por la mitad, obtienes:',
            en: 'If you snap a bar magnet in half, you get:',
          },
          [
            {
              es: 'Dos imanes más pequeños, cada uno con polo N y S',
              en: 'Two smaller magnets, each with its own N and S poles',
            },
            { es: 'Un polo Norte suelto', en: 'A lone North pole' },
            { es: 'Dos trozos sin magnetismo', en: 'Two non-magnetic pieces' },
          ],
          0,
          {
            es: 'Cada trozo conserva siempre ambos polos Norte y Sur.',
            en: 'Each piece always keeps both a North and a South pole.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-p-04',
    { es: 'Energía y Planeta', en: 'Energy & Planet Earth' },
    {
      es: 'Tema 4: Fuentes de Energía y El Sistema Solar',
      en: 'Topic 4: Energy Sources & the Solar System',
    },
    {
      es: 'Energías renovables (Sol, viento, agua), ahorro en casa y movimientos de rotación y traslación.',
      en: 'Renewable energy (Sun, wind, water), saving energy at home, and Earth’s rotation and orbit.',
    },
    'ballistics',
    [
      [
        'pri-p-04-1',
        { es: 'Energías Renovables y No Renovables', en: 'Renewable & Non-Renewable Energy' },
        {
          es: 'Energía limpia inagotable frente a combustibles fósiles.',
          en: 'Clean, inexhaustible energy compared with fossil fuels.',
        },
        [
          {
            es: 'Renovables: solar, eólica (viento), hidráulica (agua); no se agotan y contaminan poquísimo.',
            en: 'Renewables: solar, wind, and hydropower; they do not run out and create very little pollution.',
          },
          {
            es: 'No renovables: carbón, petróleo y gas natural; tardan millones de años en formarse.',
            en: 'Non-renewables: coal, oil, and natural gas; they take millions of years to form.',
          },
          {
            es: 'Apagar luces y usar transporte limpio cuida la atmósfera.',
            en: 'Turning off unused lights and choosing clean transport helps protect the atmosphere.',
          },
        ],
        [
          {
            es: '¿De dónde sacan energía los molinos modernos blancos que vemos en las colinas?',
            en: 'Where do the tall white wind turbines on hilltops get their energy?',
          },
          [
            {
              es: 'El viento hace girar sus aspas moviendo un generador → energía eólica.',
              en: 'The wind spins their blades to drive a generator → wind energy.',
            },
          ],
          { es: 'Energía eólica (del viento)', en: 'Wind energy' },
        ],
        {
          es: '\\text{Sol} + \\text{Viento} + \\text{Agua} = \\text{Energías Renovables}',
          en: '\\text{Sun} + \\text{Wind} + \\text{Water} = \\text{Renewable Energy}',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuál de estas es una fuente de energía renovable?',
            en: 'Which of these is a renewable energy source?',
          },
          [
            { es: 'Petróleo', en: 'Oil' },
            { es: 'Energía solar', en: 'Solar energy' },
            { es: 'Carbón', en: 'Coal' },
          ],
          1,
          {
            es: 'El Sol nos suministra luz y calor cada día de forma limpia.',
            en: 'The Sun supplies clean light and heat every day.',
          },
        ],
        [
          {
            es: 'La energía producida aprovechando el agua de un embalse es:',
            en: 'Electricity generated by water stored behind a dam is:',
          },
          [
            { es: 'Hidráulica', en: 'Hydroelectric' },
            { es: 'Nuclear', en: 'Nuclear' },
            { es: 'Térmica de carbón', en: 'Coal thermal' },
          ],
          0,
          {
            es: 'El agua al caer mueve turbinas eléctricas.',
            en: 'Falling water spins turbines connected to generators.',
          },
        ],
      ],
      [
        'pri-p-04-2',
        { es: 'El Día, la Noche y las Estaciones', en: 'Day, Night & the Seasons' },
        {
          es: 'Rotación de la Tierra (24 horas) y traslación alrededor del Sol (365 días).',
          en: "Earth's 24-hour rotation and 365-day orbit around the Sun.",
        },
        [
          {
            es: 'Rotación: la Tierra gira sobre sí misma en 24 horas causando el día y la noche.',
            en: 'Rotation: Earth spins on its axis once every 24 hours, causing day and night.',
          },
          {
            es: 'Traslación: la Tierra da una vuelta al Sol en 1 año (365 días).',
            en: 'Revolution: Earth orbits the Sun once every year (365 days).',
          },
          {
            es: 'La inclinación del eje terrestre provoca las cuatro estaciones.',
            en: "The tilt of Earth's axis causes the four seasons.",
          },
        ],
        [
          {
            es: 'Cuando en España es mediodía, ¿por qué en Australia es de noche?',
            en: 'When it is noon in Spain, why is it nighttime in Australia?',
          },
          [
            {
              es: 'Mientras la cara de España mira al Sol, el lado opuesto de la esfera terrestre está en sombra.',
              en: 'While Spain faces the Sun, the opposite side of the spherical Earth lies in shadow.',
            },
          ],
          {
            es: 'Por la forma esférica y la rotación terrestre',
            en: "Because of Earth's spherical shape and rotation",
          },
        ],
        {
          es: '\\text{Rotación} = 24\\text{ h (día y noche)} \\; ; \\; \\text{Traslación} = 365\\text{ días (año)}',
          en: '\\text{Rotation} = 24\\text{ h (day \\& night)} \\; ; \\; \\text{Orbit} = 365\\text{ days (year)}',
        },
        'gravity_compare',
        [
          {
            es: '¿Cuánto tarda la Tierra en dar una vuelta completa sobre su propio eje?',
            en: 'How long does Earth take to make one full spin on its own axis?',
          },
          [
            { es: '24 horas (1 día)', en: '24 hours (1 day)' },
            { es: '30 días', en: '30 days' },
            { es: '365 días', en: '365 days' },
          ],
          0,
          {
            es: 'Es el movimiento de rotación que origina los días y noches.',
            en: 'This rotation is what produces day and night.',
          },
        ],
        [
          {
            es: 'Las estaciones del año se deben principalmente a:',
            en: 'The seasons of the year are mainly caused by:',
          },
          [
            {
              es: 'La inclinación del eje terrestre durante su órbita',
              en: "The tilt of Earth's axis during its orbit",
            },
            { es: 'Que el Sol se apaga en invierno', en: 'The Sun dimming in winter' },
            { es: 'El tamaño de la Luna', en: 'The size of the Moon' },
          ],
          0,
          {
            es: 'Cambia el ángulo con el que llegan los rayos solares a cada hemisferio.',
            en: 'It changes the angle at which sunlight hits each hemisphere.',
          },
        ],
      ],
      [
        'pri-p-04-3',
        { es: 'Los Planetas del Sistema Solar', en: 'Planets of the Solar System' },
        {
          es: 'Planetas rocosos interiores y gigantes gaseosos exteriores.',
          en: 'Inner rocky planets and outer gas and ice giants.',
        },
        [
          {
            es: '4 planetas rocosos cercanos al Sol: Mercurio, Venus, Tierra y Marte.',
            en: '4 rocky planets close to the Sun: Mercury, Venus, Earth, and Mars.',
          },
          {
            es: '4 gigantes exteriores: Júpiter, Saturno (anillos), Urano y Neptuno.',
            en: '4 outer giants: Jupiter, Saturn (rings), Uranus, and Neptune.',
          },
          {
            es: 'Todos orbitan alrededor del Sol mantenidos por su gravedad.',
            en: 'All of them orbit around the Sun, held by its gravity.',
          },
        ],
        [
          {
            es: '¿Cuál es el planeta más grande del Sistema Solar y cuál es famoso por sus anillos?',
            en: 'Which is the largest planet in the Solar System and which is famous for its rings?',
          },
          [
            {
              es: 'Júpiter es el más grande y Saturno destaca por su espectacular sistema de anillos de hielo.',
              en: 'Jupiter is the largest, and Saturn stands out for its bright icy ring system.',
            },
          ],
          {
            es: 'Júpiter (mayor) y Saturno (anillos)',
            en: 'Jupiter (largest) and Saturn (rings)',
          },
        ],
        {
          es: '\\text{Mercurio} \\cdot \\text{Venus} \\cdot \\text{Tierra} \\cdot \\text{Marte} \\cdot \\text{Júpiter} \\cdot \\text{Saturno} \\cdot \\text{Urano} \\cdot \\text{Neptuno}',
          en: '\\text{Mercury} \\cdot \\text{Venus} \\cdot \\text{Earth} \\cdot \\text{Mars} \\cdot \\text{Jupiter} \\cdot \\text{Saturn} \\cdot \\text{Uranus} \\cdot \\text{Neptune}',
        },
        'gravity_compare',
        [
          {
            es: '¿Qué planeta conocemos como el "planeta rojo" por el hierro oxidado de su suelo?',
            en: 'Which planet is known as the "Red Planet" because of iron oxide in its soil?',
          },
          ['Venus', { es: 'Marte', en: 'Mars' }, { es: 'Neptuno', en: 'Neptune' }],
          1,
          {
            es: 'Marte es el cuarto planeta y el más explorado por rovers robóticos.',
            en: 'Mars is the fourth planet and the one most explored by robotic rovers.',
          },
        ],
        [
          {
            es: 'La Tierra ocupa qué posición desde el Sol:',
            en: 'Earth is in which position from the Sun:',
          },
          [
            { es: 'Primera', en: 'First' },
            { es: 'Tercera', en: 'Third' },
            { es: 'Quinta', en: 'Fifth' },
          ],
          1,
          {
            es: 'Después de Mercurio y Venus, en la zona habitable con agua líquida.',
            en: 'After Mercury and Venus, right in the habitable zone with liquid water.',
          },
        ],
      ],
    ],
  ],
];

export const PHYSICS_ESO: TopicTuple[] = [
  [
    'eso-p-01',
    { es: '2º–4º ESO', en: 'Grades 8–10 · Kinematics' },
    {
      es: 'Tema 1: Método Científico, Magnitudes y Cinemática 1D',
      en: 'Topic 1: Scientific Method, Units & 1D Kinematics',
    },
    {
      es: 'Sistema Internacional, factores de conversión, MRU, MRUA e interpretación de gráficas s-t y v-t.',
      en: 'SI units, conversion factors, uniform & accelerated 1D motion, and x-t / v-t graphs.',
    },
    'ballistics',
    [
      [
        'eso-p-01-1',
        { es: 'Magnitudes, SI y Factores de Conversión', en: 'Quantities, SI Units & Unit Conversions' },
        {
          es: 'Unidades básicas del SI, múltiplos/submúltiplos y conversión de km/h a m/s.',
          en: 'Base SI units, metric prefixes, and converting km/h to m/s.',
        },
        [
          {
            es: 'Unidades básicas SI: metro (m), kilogramo (kg), segundo (s), kelvin (K), amperio (A).',
            en: 'Base SI units: meter (m), kilogram (kg), second (s), kelvin (K), ampere (A).',
          },
          {
            es: 'Para pasar de km/h a m/s se divide entre 3,6; de m/s a km/h se multiplica por 3,6.',
            en: 'To convert km/h to m/s divide by 3.6; from m/s to km/h multiply by 3.6.',
          },
          {
            es: 'Todo resultado experimental debe acompañarse de su unidad correcta.',
            en: 'Every experimental result must include its proper physical unit.',
          },
        ],
        [
          {
            es: 'Convierte 72 km/h a m/s mediante factores de conversión.',
            en: 'Convert 72 km/h to m/s using conversion factors.',
          },
          ['72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 72 / 3.6 = 20 m/s.'],
          '20 m/s',
        ],
        '1\\text{ m/s} = 3.6\\text{ km/h}',
        'ballistic_decomp',
        [
          {
            es: 'Un coche viaja a 108 km/h. Su velocidad en m/s es:',
            en: 'A car travels at 108 km/h. Its speed in m/s is:',
          },
          ['30 m/s', '36 m/s', '25 m/s'],
          0,
          '108 / 3.6 = 30 m/s.',
        ],
        [
          {
            es: 'La unidad de fuerza en el Sistema Internacional es el:',
            en: 'The SI unit of force is the:',
          },
          [
            { es: 'Julio (J)', en: 'Joule (J)' },
            'Newton (N)',
            { es: 'Vatio (W)', en: 'Watt (W)' },
          ],
          1,
          '1 N = 1 kg·m/s².',
        ],
      ],
      [
        'eso-p-01-2',
        { es: 'Movimiento Rectilíneo Uniforme (MRU)', en: 'Uniform Rectilinear Motion (MRU)' },
        {
          es: 'Velocidad constante, ecuación de posición y problemas de alcance y encuentro.',
          en: 'Constant velocity, position equation, and pursuit/meeting problems.',
        },
        [
          {
            es: 'En el MRU la aceleración es cero y la trayectoria es recta: x = x₀ + v·t.',
            en: 'In uniform linear motion, acceleration is zero and trajectory is straight: x = x₀ + v·t.',
          },
          {
            es: 'La gráfica x(t) es una recta cuya pendiente es la velocidad v.',
            en: 'The x(t) graph is a straight line whose slope equals the velocity v.',
          },
          {
            es: 'En encuentros de dos móviles que van en sentido opuesto, las velocidades relativas se suman.',
            en: 'When two objects move toward each other in opposite directions, their relative speeds add up.',
          },
        ],
        [
          {
            es: 'Un ciclista sale de x₀ = 100 m a v = 10 m/s. ¿Dónde estará a los 15 s?',
            en: 'A cyclist starts at x₀ = 100 m with v = 10 m/s. Where is the cyclist after 15 s?',
          },
          ['x = 100 + 10 · 15 = 250 m.'],
          'x = 250 m',
        ],
        'x = x_0 + v \\cdot t',
        'slope_tangent',
        [
          {
            es: 'En una gráfica posición-tiempo x(t), una línea horizontal significa:',
            en: 'On a position-time graph x(t), a horizontal line means:',
          },
          [
            { es: 'Velocidad constante distinta de cero', en: 'Non-zero constant velocity' },
            { es: 'El objeto está en reposo (v = 0)', en: 'The object is at rest (v = 0)' },
            { es: 'Aceleración constante', en: 'Constant acceleration' },
          ],
          1,
          {
            es: 'La posición no cambia con el tiempo ⇒ pendiente nula ⇒ v = 0.',
            en: 'Position does not change with time ⇒ zero slope ⇒ v = 0.',
          },
        ],
        [
          {
            es: '¿Cuánto tarda la luz (3×10⁸ m/s) en recorrer 1,5×10¹¹ m del Sol a la Tierra?',
            en: 'How long does light (3×10⁸ m/s) take to travel 1.5×10¹¹ m from the Sun to Earth?',
          },
          [
            { es: '8,3 segundos', en: '8.3 seconds' },
            { es: '500 segundos (≈ 8,3 min)', en: '500 seconds (≈ 8.3 min)' },
            { es: '1 hora', en: '1 hour' },
          ],
          1,
          't = 1.5×10¹¹ / 3×10⁸ = 500 s ≈ 8 min 20 s.',
        ],
      ],
      [
        'eso-p-01-3',
        { es: 'MRUA y Caída Libre', en: 'Uniformly Accelerated Motion & Free Fall' },
        {
          es: 'Aceleración constante, frenado y caída libre con g = 9,8 m/s².',
          en: 'Constant acceleration, braking, and free fall under g = 9.8 m/s².',
        },
        [
          'v = v₀ + a·t ; x = x₀ + v₀·t + ½a·t² ; v² = v₀² + 2a·Δx.',
          {
            es: 'En caída libre (sin rozamiento) todos los cuerpos caen con la misma aceleración g ≈ 9,8 m/s².',
            en: 'In free fall (no air drag), all bodies fall with the same acceleration g ≈ 9.8 m/s².',
          },
          {
            es: 'El área bajo la gráfica v(t) equivale al desplazamiento Δx.',
            en: 'The area under the v(t) graph equals the displacement Δx.',
          },
        ],
        [
          {
            es: 'Se deja caer una piedra desde un puente y tarda 2 s en llegar al agua. Halla la altura.',
            en: 'A stone is dropped from a bridge and takes 2 s to hit the water. Find the height.',
          },
          ['h = ½·g·t² = ½ · 9.8 · 2² = 19.6 m.'],
          'h = 19.6 m',
        ],
        'v = v_0 + a\\cdot t \\; ; \\; \\Delta x = v_0 t + \\frac{1}{2}a t^2',
        'gravity_compare',
        [
          {
            es: 'Un coche parte del reposo y alcanza 20 m/s en 4 s. Su aceleración media es:',
            en: 'A car starts from rest and reaches 20 m/s in 4 s. Its average acceleration is:',
          },
          ['5 m/s²', '80 m/s²', '0.2 m/s²'],
          0,
          'a = Δv/Δt = 20/4 = 5 m/s².',
        ],
        [
          {
            es: 'En el vacío, una pluma y una bola de plomo soltadas juntas:',
            en: 'In a vacuum, a feather and a lead ball dropped together:',
          },
          [
            { es: 'Llegan al mismo tiempo', en: 'Hit the ground at the exact same time' },
            { es: 'Llega antes el plomo', en: 'The lead ball lands first' },
            { es: 'La pluma sube', en: 'The feather floats upward' },
          ],
          0,
          {
            es: 'La aceleración gravitatoria g es independiente de la masa (experimento del Apolo 15).',
            en: 'Gravitational acceleration g is independent of mass (Apollo 15 experiment).',
          },
        ],
      ],
    ],
  ],
  [
    'eso-p-02',
    { es: '3º–4º ESO', en: 'Grades 9–10 · Dynamics' },
    {
      es: 'Tema 2: Las Leyes de Newton y Fuerzas',
      en: "Topic 2: Newton's Laws & Forces",
    },
    {
      es: 'Inercia, F = m·a, acción-reacción, peso, normal, rozamiento y ley de Hooke.',
      en: "Inertia, F = m·a, action-reaction, weight, normal force, friction, and Hooke's law.",
    },
    'balance',
    [
      [
        'eso-p-02-1',
        { es: 'Las Tres Leyes de Newton', en: "Newton's Three Laws of Motion" },
        {
          es: 'Inercia, relación fuerza-aceleración y pares de acción-reacción en cuerpos distintos.',
          en: 'Inertia, force-acceleration relation, and action-reaction pairs on separate bodies.',
        },
        [
          {
            es: '1ª Ley: si ∑F = 0, el cuerpo mantiene reposo o MRU.',
            en: '1st Law: if ∑F = 0, an object stays at rest or moves at constant velocity.',
          },
          {
            es: '2ª Ley: ∑F = m · a (la aceleración tiene misma dirección y sentido que la fuerza neta).',
            en: '2nd Law: ∑F = m · a (acceleration points in the exact direction of net force).',
          },
          {
            es: '3ª Ley: acción y reacción son iguales y opuestas, pero actúan en cuerpos distintos.',
            en: '3rd Law: action and reaction are equal and opposite, acting on two different bodies.',
          },
        ],
        [
          {
            es: 'Empujas una caja de 10 kg con 40 N venciendo un rozamiento de 10 N. Halla a.',
            en: 'You push a 10 kg crate with 40 N against 10 N of friction. Find a.',
          },
          [
            { es: 'F_neta = 40 − 10 = 30 N.', en: 'F_net = 40 − 10 = 30 N.' },
            { es: 'a = F_neta / m = 30 / 10 = 3 m/s².', en: 'a = F_net / m = 30 / 10 = 3 m/s².' },
          ],
          'a = 3 m/s²',
        ],
        '\\sum F = m \\cdot a',
        'torque_lever',
        [
          {
            es: 'Cuando un autobús frena bruscamente y te vas hacia delante, es consecuencia de:',
            en: 'When a bus brakes suddenly and you lurch forward, that is due to:',
          },
          [
            { es: 'La 1ª Ley de Newton (inercia)', en: "Newton's 1st Law (inertia)" },
            { es: 'La gravedad lateral', en: 'Sideways gravity' },
            { es: 'La fuerza centrífuga', en: 'Centrifugal force' },
          ],
          0,
          {
            es: 'Tu cuerpo tiende a mantener la velocidad que llevaba.',
            en: 'Your body tends to keep moving at its previous velocity.',
          },
        ],
        [
          {
            es: 'Si la fuerza neta sobre un objeto en movimiento es exactamente 0 N, el objeto:',
            en: 'If the net force on a moving object is exactly 0 N, the object:',
          },
          [
            { es: 'Se detiene al instante', en: 'Stops immediately' },
            { es: 'Sigue moviéndose a velocidad constante', en: 'Keeps moving at constant velocity' },
            { es: 'Acelera', en: 'Accelerates' },
          ],
          1,
          {
            es: 'Fuerza nula implica aceleración nula, no velocidad nula.',
            en: 'Zero net force means zero acceleration, not zero velocity.',
          },
        ],
      ],
      [
        'eso-p-02-2',
        { es: 'Peso, Masa, Rozamiento y Ley de Hooke', en: "Weight, Mass, Friction & Hooke's Law" },
        {
          es: 'Diferencia entre masa (kg) y peso (N), fricción F_r = μ·N y muelles F = k·Δx.',
          en: "Difference between mass (kg) and weight (N), friction F_f = μ·N, and springs F = k·Δx.",
        },
        [
          {
            es: 'Peso P = m · g varía según el planeta; la masa m es invariante.',
            en: 'Weight W = m · g varies from planet to planet; mass m is invariant.',
          },
          {
            es: 'Fuerza de rozamiento: F_r = μ · N se opone al deslizamiento.',
            en: 'Friction force: F_f = μ · N opposes sliding.',
          },
          {
            es: 'Ley de Hooke para muelles elásticos: F = k · Δx.',
            en: "Hooke's law for elastic springs: F = k · Δx.",
          },
        ],
        [
          {
            es: 'Un muelle de k = 200 N/m se estira 5 cm (0,05 m). ¿Qué fuerza ejerce?',
            en: 'A spring with k = 200 N/m stretches 5 cm (0.05 m). What force does it exert?',
          },
          ['F = k · Δx = 200 · 0.05 = 10 N.'],
          'F = 10 N',
        ],
        {
          es: 'P = m g \\; ; \\; F_r = \\mu N \\; ; \\; F = k \\Delta x',
          en: 'W = m g \\; ; \\; F_f = \\mu N \\; ; \\; F = k \\Delta x',
        },
        'gravity_compare',
        [
          {
            es: 'Un astronauta de 60 kg viaja a la Luna (g = 1,62 m/s²). Allí su masa es:',
            en: 'A 60 kg astronaut travels to the Moon (g = 1.62 m/s²). There, their mass is:',
          },
          ['10 kg', '60 kg', '97.2 N'],
          1,
          {
            es: 'La masa (cantidad de materia) no cambia; cambia su peso (~97 N).',
            en: 'Mass (amount of matter) does not change; only weight changes (~97 N).',
          },
        ],
        [
          {
            es: 'El rozamiento sobre un bloque en plano horizontal aumenta si:',
            en: 'Friction on a block resting on a flat surface increases if:',
          },
          [
            {
              es: 'Aumenta la masa (y por tanto la normal N)',
              en: 'Mass increases (raising the normal force N)',
            },
            { es: 'Se lubrica la superficie', en: 'The surface is lubricated' },
            { es: 'Se reduce el peso', en: 'Weight is reduced' },
          ],
          0,
          {
            es: 'F_r = μ·N = μ·m·g crece con la fuerza normal.',
            en: 'F_f = μ·N = μ·m·g grows directly with the normal force.',
          },
        ],
      ],
      [
        'eso-p-02-3',
        {
          es: 'Presión, Hidrostática y Principio de Arquímedes',
          en: "Pressure, Hydrostatics & Archimedes' Principle",
        },
        {
          es: 'Presión P = F/S, presión en líquidos P = ρgh y flotabilidad.',
          en: 'Pressure P = F/A, liquid pressure P = ρgh, and buoyancy.',
        },
        [
          {
            es: 'P = F / S (1 Pascal = 1 N/m²); menor superficie implica mayor presión.',
            en: 'P = F / A (1 Pascal = 1 N/m²); smaller contact area creates higher pressure.',
          },
          {
            es: 'Principio de Pascal: la presión aplicada a un fluido confinado se transmite igual en todas direcciones (prensa hidráulica).',
            en: "Pascal's principle: pressure applied to a confined fluid transmits equally in all directions (hydraulic press).",
          },
          {
            es: 'Empuje de Arquímedes: E = ρ_fluido · V_sumergido · g.',
            en: 'Archimedes buoyancy: B = ρ_fluid · V_submerged · g.',
          },
        ],
        [
          {
            es: 'Calcula la presión hidrostática a 10 m de profundidad en agua dulce (ρ = 1000 kg/m³).',
            en: 'Calculate the hydrostatic gauge pressure at 10 m depth in freshwater (ρ = 1000 kg/m³).',
          },
          [
            {
              es: 'P = ρgh = 1000 · 9,8 · 10 = 98 000 Pa ≈ 1 atm adicional.',
              en: 'P = ρgh = 1000 · 9.8 · 10 = 98,000 Pa ≈ 1 extra atm.',
            },
          ],
          'P = 98 kPa (≈ 1 atm)',
        ],
        {
          es: 'P = \\frac{F}{S} \\; ; \\; P_h = \\rho g h \\; ; \\; E = \\rho V_{\\text{sum}} g',
          en: 'P = \\frac{F}{A} \\; ; \\; P_h = \\rho g h \\; ; \\; B = \\rho V_{\\text{sub}} g',
        },
        'gas_piston',
        [
          {
            es: '¿Por qué unos esquís evitan hundirse en la nieve blanda?',
            en: 'Why do skis keep you from sinking into soft snow?',
          },
          [
            { es: 'Reducen el peso', en: 'They reduce your weight' },
            {
              es: 'Aumentan el área S reduciendo la presión P = F/S',
              en: 'They increase contact area A, lowering pressure P = F/A',
            },
            { es: 'Aumentan la gravedad', en: 'They increase gravity' },
          ],
          1,
          {
            es: 'Repartir la misma fuerza en mayor área reduce la presión sobre la nieve.',
            en: 'Spreading the same weight over a larger area lowers pressure on the snow.',
          },
        ],
        [
          {
            es: 'En una prensa hidráulica con émbolos de 2 cm² y 20 cm², aplicar 10 N en el pequeño levanta:',
            en: 'In a hydraulic press with piston areas 2 cm² and 20 cm², pushing the small piston with 10 N lifts:',
          },
          ['100 N', '10 N', '20 N'],
          0,
          'F₂ = F₁·(A₂/A₁) = 10 · 10 = 100 N.',
        ],
      ],
    ],
  ],
  [
    'eso-p-03',
    { es: '3º–4º ESO', en: 'Grades 9–10 · Energy' },
    {
      es: 'Tema 3: Energía, Trabajo y Potencia',
      en: 'Topic 3: Energy, Work & Power',
    },
    {
      es: 'Trabajo mecánico, energía cinética, potencial gravitatoria, conservación y rendimiento.',
      en: 'Mechanical work, kinetic and gravitational potential energy, conservation, and efficiency.',
    },
    'ballistics',
    [
      [
        'eso-p-03-1',
        { es: 'Trabajo Mecánico y Potencia', en: 'Mechanical Work & Power' },
        {
          es: 'W = F·d·cosθ, potencia P = W/t en vatios y factura en kWh.',
          en: 'W = F·d·cosθ, power P = W/t in watts, and electricity bills in kWh.',
        },
        [
          {
            es: 'Solo realiza trabajo la componente de fuerza en la dirección del desplazamiento.',
            en: 'Only the force component along the displacement does mechanical work.',
          },
          {
            es: 'Potencia P = W / t mide la rapidez con que se transfiere energía (1 W = 1 J/s).',
            en: 'Power P = W / t measures how fast energy is transferred (1 W = 1 J/s).',
          },
          {
            es: '1 kWh es una unidad de energía igual a 3,6×10⁶ J.',
            en: '1 kWh is a unit of energy equal to 3.6×10⁶ J.',
          },
        ],
        [
          {
            es: 'Una grúa sube 500 kg a 10 m de altura en 25 s. Calcula trabajo y potencia.',
            en: 'A crane lifts 500 kg by 10 m in 25 s. Calculate work and power.',
          },
          [
            'W = mgh = 500 · 9.8 · 10 = 49,000 J.',
            'P = 49,000 / 25 = 1,960 W ≈ 1.96 kW.',
          ],
          'W = 49 kJ ; P = 1.96 kW',
        ],
        'W = F\\cdot d\\cos\\theta \\; ; \\; P = \\frac{W}{t}',
        'torque_lever',
        [
          {
            es: 'Si sostienes una maleta quieta a 1 m del suelo sin moverte, el trabajo físico realizado sobre ella es:',
            en: 'If you hold a suitcase motionless 1 m above the floor, the mechanical work done on it is:',
          },
          [
            { es: 'Positivo', en: 'Positive' },
            { es: 'Cero (d = 0)', en: 'Zero (d = 0)' },
            { es: 'Infinito', en: 'Infinite' },
          ],
          1,
          {
            es: 'Sin desplazamiento (Δx = 0) el trabajo mecánico es 0 J.',
            en: 'Without displacement (Δx = 0), mechanical work is 0 J.',
          },
        ],
        [
          {
            es: 'El kilovatio-hora (kWh) que aparece en el recibo eléctrico mide:',
            en: 'The kilowatt-hour (kWh) shown on an electricity bill measures:',
          },
          [
            { es: 'Potencia', en: 'Power' },
            { es: 'Energía', en: 'Energy' },
            { es: 'Voltaje', en: 'Voltage' },
          ],
          1,
          {
            es: 'Potencia (kW) × tiempo (h) = Energía.',
            en: 'Power (kW) × time (h) = Energy.',
          },
        ],
      ],
      [
        'eso-p-03-2',
        {
          es: 'Energía Cinética, Potencial y Conservación',
          en: 'Kinetic Energy, Potential Energy & Conservation',
        },
        {
          es: 'Transformaciones en montañas rusas y péndulos cuando no hay rozamiento.',
          en: 'Energy transformations on roller coasters and pendulums with no friction.',
        },
        [
          {
            es: 'E_c = ½ m v² (depende del cuadrado de la velocidad).',
            en: 'K = ½ m v² (depends on the square of speed).',
          },
          {
            es: 'E_p = m · g · h.',
            en: 'U_g = m · g · h.',
          },
          {
            es: 'Sin rozamiento, E_m = E_c + E_p se mantiene constante.',
            en: 'Without friction, total mechanical energy E_m = K + U_g stays constant.',
          },
        ],
        [
          {
            es: 'Un carrito cae desde h = 20 m partiendo del reposo sin rozamiento. ¿Qué velocidad tiene abajo?',
            en: 'A cart drops from h = 20 m starting from rest with no friction. What is its speed at the bottom?',
          },
          ['mgh = ½mv² ⇒ v = √(2gh) = √(2 · 9.8 · 20) ≈ 19.8 m/s.'],
          'v ≈ 19.8 m/s',
        ],
        {
          es: 'E_c = \\frac{1}{2}mv^2 \\; ; \\; E_p = mgh \\; ; \\; E_m = \\text{cte}',
          en: 'K = \\frac{1}{2}mv^2 \\; ; \\; U = mgh \\; ; \\; E_m = \\text{const}',
        },
        'ballistic_decomp',
        [
          {
            es: 'Si duplicamos la velocidad de un coche, su energía cinética (y distancia de frenado) se multiplica por:',
            en: "If you double a car's speed, its kinetic energy (and braking distance) multiplies by:",
          },
          ['2', '4', '8'],
          1,
          {
            es: 'E_c ∝ v² ⇒ (2v)² = 4v².',
            en: 'K ∝ v² ⇒ (2v)² = 4v².',
          },
        ],
        [
          {
            es: 'En lo más alto de un lanzamiento vertical hacia arriba, la energía cinética es:',
            en: 'At the very peak of a vertical throw straight up, the kinetic energy is:',
          },
          [
            { es: 'Máxima', en: 'Maximum' },
            { es: 'Cero (v = 0)', en: 'Zero (v = 0)' },
            { es: 'Igual a E_p', en: 'Equal to U_g' },
          ],
          1,
          {
            es: 'Toda la energía cinética inicial se ha transformado en potencial.',
            en: 'All initial kinetic energy has converted into potential energy.',
          },
        ],
      ],
      [
        'eso-p-03-3',
        { es: 'Calor, Temperatura y Rendimiento Energético', en: 'Heat, Temperature & Efficiency' },
        {
          es: 'Calor específico Q = m·c·ΔT, cambios de estado y eficiencia de máquinas.',
          en: 'Specific heat Q = m·c·ΔT, phase changes, and machine efficiency.',
        },
        [
          {
            es: 'Temperatura mide agitación media de partículas; calor es energía transferida por ΔT.',
            en: 'Temperature measures average particle agitation; heat is energy transferred due to ΔT.',
          },
          {
            es: 'Q = m · c · ΔT (agua: c = 4186 J/(kg·K)).',
            en: 'Q = m · c · ΔT (water: c = 4186 J/(kg·K)).',
          },
          {
            es: 'Rendimiento η = (E_útil / E_suministrada) × 100 % siempre es ≤ 100 %.',
            en: 'Efficiency η = (E_useful / E_input) × 100% is always ≤ 100%.',
          },
        ],
        [
          {
            es: '¿Cuánto calor requiere calentar 2 kg de agua de 20 °C a 70 °C?',
            en: 'How much heat is required to warm 2 kg of water from 20 °C to 70 °C?',
          },
          ['Q = 2 · 4186 · (70 − 20) = 418,600 J ≈ 418.6 kJ.'],
          'Q = 418.6 kJ',
        ],
        {
          es: 'Q = m c \\Delta T \\; ; \\; \\eta = \\frac{E_{\\text{útil}}}{E_{\\text{total}}}\\cdot 100\\%',
          en: 'Q = m c \\Delta T \\; ; \\; \\eta = \\frac{E_{\\text{useful}}}{E_{\\text{total}}}\\cdot 100\\%',
        },
        'gas_piston',
        [
          {
            es: 'Durante la ebullición del agua a 100 °C, mientras cambia a vapor, su temperatura:',
            en: 'While water boils at 100 °C and turns into steam, its temperature:',
          },
          [
            { es: 'Sigue subiendo', en: 'Keeps rising' },
            { es: 'Permanece constante a 100 °C', en: 'Stays constant at 100 °C' },
            { es: 'Baja', en: 'Drops' },
          ],
          1,
          {
            es: 'El calor suministrado (calor latente) se emplea en romper enlaces intermoleculares.',
            en: 'The added heat (latent heat) goes into breaking intermolecular attractions.',
          },
        ],
        [
          {
            es: 'Un motor recibe 1000 J y entrega 350 J útiles. Su rendimiento es:',
            en: 'An engine takes in 1000 J and outputs 350 J of useful work. Its efficiency is:',
          },
          ['35 %', '65 %', '285 %'],
          0,
          {
            es: '350/1000 × 100 = 35 %; el resto se disipa como calor.',
            en: '350/1000 × 100 = 35%; the rest is dissipated as waste heat.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-p-04',
    { es: '2º–4º ESO', en: 'Grades 8–10 · Electricity' },
    {
      es: 'Tema 4: Electricidad y Circuitos Eléctricos',
      en: 'Topic 4: Electricity & Electric Circuits',
    },
    {
      es: 'Carga eléctrica, Ley de Ohm, asociación en serie y paralelo, potencia eléctrica y seguridad.',
      en: "Electric charge, Ohm's law, series and parallel circuits, electrical power, and safety.",
    },
    'circuits',
    [
      [
        'eso-p-04-1',
        { es: 'Magnitudes Eléctricas y Ley de Ohm', en: "Electrical Quantities & Ohm's Law" },
        {
          es: 'Voltaje (V), intensidad (A), resistencia (Ω) y relación directa V = I · R.',
          en: "Voltage (V), current (A), resistance (Ω), and Ohm's law V = I · R.",
        },
        [
          {
            es: 'Voltaje V: energía por unidad de carga (empuje eléctrico).',
            en: 'Voltage V: energy per unit charge (electrical push).',
          },
          {
            es: 'Intensidad I: cantidad de carga que pasa por segundo (1 A = 1 C/s).',
            en: 'Current I: charge passing per second (1 A = 1 C/s).',
          },
          {
            es: 'Ley de Ohm: I = V / R.',
            en: "Ohm's Law: I = V / R.",
          },
        ],
        [
          {
            es: 'Una lámpara de R = 24 Ω se conecta a una batería de 12 V. Halla I.',
            en: 'A lamp with R = 24 Ω is connected to a 12 V battery. Find I.',
          },
          ['I = V / R = 12 / 24 = 0.5 A.'],
          'I = 0.5 A',
        ],
        'V = I \\cdot R',
        'ohm_slider',
        [
          {
            es: 'Si duplicamos el voltaje manteniendo la misma resistencia R, la corriente I:',
            en: 'If we double the voltage while keeping resistance R unchanged, current I:',
          },
          [
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se reduce a la mitad', en: 'Halves' },
            { es: 'No cambia', en: 'Stays the same' },
          ],
          0,
          {
            es: 'I = V/R es directamente proporcional al voltaje.',
            en: 'I = V/R is directly proportional to voltage.',
          },
        ],
        [
          {
            es: '¿Qué instrumento mide la intensidad eléctrica conectándose en serie?',
            en: 'Which meter measures electric current by connecting in series?',
          },
          [
            { es: 'Voltímetro', en: 'Voltmeter' },
            { es: 'Amperímetro', en: 'Ammeter' },
            { es: 'Óhmetro', en: 'Ohmmeter' },
          ],
          1,
          {
            es: 'El amperímetro se intercala en el camino de la corriente; el voltímetro va en paralelo.',
            en: 'An ammeter sits in series along the current path; a voltmeter connects in parallel.',
          },
        ],
      ],
      [
        'eso-p-04-2',
        { es: 'Circuitos en Serie y en Paralelo', en: 'Series & Parallel Circuits' },
        {
          es: 'Resistencia equivalente, reparto de tensiones y corrientes, instalación doméstica.',
          en: 'Equivalent resistance, voltage and current division, and household wiring.',
        },
        [
          {
            es: 'En serie: R_eq = R₁ + R₂; la corriente I es igual en todos los elementos.',
            en: 'In series: R_eq = R₁ + R₂; the same current I flows through every component.',
          },
          {
            es: 'En paralelo: 1/R_eq = 1/R₁ + 1/R₂; todos reciben el mismo voltaje V.',
            en: 'In parallel: 1/R_eq = 1/R₁ + 1/R₂; every branch receives the same voltage V.',
          },
          {
            es: 'Las viviendas se cablean en paralelo para que cada enchufe funcione independiente a 230 V.',
            en: 'Homes are wired in parallel so each outlet operates independently at mains voltage.',
          },
        ],
        [
          {
            es: 'Calcula R_eq de dos resistencias de 6 Ω y 3 Ω conectadas en paralelo.',
            en: 'Find R_eq of 6 Ω and 3 Ω resistors connected in parallel.',
          },
          ['1/R_eq = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R_eq = 2 Ω.'],
          'R_eq = 2 Ω',
        ],
        {
          es: '\\text{Serie: } R = R_1+R_2 \\; ; \\; \\text{Paralelo: } \\frac{1}{R} = \\frac{1}{R_1}+\\frac{1}{R_2}',
          en: '\\text{Series: } R = R_1+R_2 \\; ; \\; \\text{Parallel: } \\frac{1}{R} = \\frac{1}{R_1}+\\frac{1}{R_2}',
        },
        'ohm_slider',
        [
          {
            es: 'Si en un circuito de 3 bombillas en paralelo se funde una, las otras dos:',
            en: 'If one bulb burns out in a 3-bulb parallel circuit, the other two:',
          },
          [
            { es: 'Se apagan', en: 'Turn off' },
            { es: 'Siguen encendidas con igual brillo', en: 'Stay lit at full brightness' },
            { es: 'Aumentan su voltaje', en: 'Double their voltage' },
          ],
          1,
          {
            es: 'Cada rama tiene su propio camino directo a la fuente.',
            en: 'Each parallel branch has its own direct path to the source.',
          },
        ],
        [
          {
            es: 'La resistencia equivalente de resistencias en paralelo es siempre:',
            en: 'The equivalent resistance of resistors in parallel is always:',
          },
          [
            { es: 'Mayor que la mayor', en: 'Larger than the largest resistor' },
            { es: 'Menor que la más pequeña', en: 'Smaller than the smallest resistor' },
            { es: 'Igual a su suma', en: 'Equal to their sum' },
          ],
          1,
          {
            es: 'Añadir caminos en paralelo facilita el paso de corriente.',
            en: 'Adding parallel paths makes it easier for current to flow.',
          },
        ],
      ],
      [
        'eso-p-04-3',
        { es: 'Potencia Eléctrica y Efecto Joule', en: 'Electrical Power & Joule Heating' },
        {
          es: 'P = V·I, calor disipado Q = I²·R·t, fusibles e interruptores diferenciales.',
          en: 'P = V·I, dissipated heat Q = I²·R·t, fuses, and residual-current breakers.',
        },
        [
          {
            es: 'Potencia eléctrica: P = V · I = I²·R = V²/R.',
            en: 'Electrical power: P = V · I = I²·R = V²/R.',
          },
          {
            es: 'Efecto Joule: la corriente calienta los conductores (estufas, tostadoras).',
            en: 'Joule effect: current warms conductors (heaters, toasters).',
          },
          {
            es: 'Los magnetotérmicos cortan ante sobrecargas/cortocircuitos; el diferencial protege a las personas.',
            en: 'Circuit breakers trip on overloads/shorts; RCD/GFCI breakers protect people from shock.',
          },
        ],
        [
          {
            es: 'Un secador de 2300 W funciona a 230 V. ¿Qué corriente consume?',
            en: 'A 2300 W hair dryer operates at 230 V. How much current does it draw?',
          },
          ['I = P / V = 2300 / 230 = 10 A.'],
          'I = 10 A',
        ],
        'P = V\\cdot I = I^2 R \\; ; \\; E = P\\cdot t',
        'ohm_slider',
        [
          {
            es: '¿Cuánto consume un calefactor de 2 kW encendido durante 3 horas?',
            en: 'How much energy does a 2 kW heater use over 3 hours?',
          },
          ['6 kWh', '0.67 kWh', '5 kWh'],
          0,
          'E = P · t = 2 kW × 3 h = 6 kWh.',
        ],
        [
          {
            es: 'Un cortocircuito es peligroso porque R ≈ 0 provoca:',
            en: 'A short circuit is dangerous because R ≈ 0 causes:',
          },
          [
            {
              es: 'Una corriente enorme y sobrecalentamiento extremo',
              en: 'A huge surge of current and extreme overheating',
            },
            { es: 'Corriente cero', en: 'Zero current' },
            { es: 'Reducción del voltaje a 0 en la central', en: 'Zero voltage at the power plant' },
          ],
          0,
          {
            es: 'I = V/R se dispara quemando cables si no salta el fusible/magnetotérmico.',
            en: 'I = V/R spikes rapidly, melting insulation unless a fuse or breaker trips.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-p-05',
    { es: '2º–4º ESO', en: 'Grades 8–10 · Waves' },
    {
      es: 'Tema 5: Ondas, Sonido y Luz',
      en: 'Topic 5: Waves, Sound & Light',
    },
    {
      es: 'Frecuencia, longitud de onda, propagación del sonido, reflexión, refracción y espectro visible.',
      en: 'Frequency, wavelength, sound propagation, reflection, refraction, and visible spectrum.',
    },
    'waves',
    [
      [
        'eso-p-05-1',
        { es: 'Características de las Ondas', en: 'Wave Properties' },
        {
          es: 'Amplitud, periodo T, frecuencia f, longitud de onda λ y relación v = λ·f.',
          en: 'Amplitude, period T, frequency f, wavelength λ, and wave speed v = λ·f.',
        },
        [
          {
            es: 'Las ondas transportan energía sin transportar materia de forma neta.',
            en: 'Waves carry energy without net transport of matter.',
          },
          {
            es: 'f = 1 / T (Hercios, Hz); velocidad de propagación v = λ · f.',
            en: 'f = 1 / T (Hertz, Hz); propagation speed v = λ · f.',
          },
          {
            es: 'Ondas transversales (luz, cuerda) vibran perpendicularmente; longitudinales (sonido) paralelamente.',
            en: 'Transverse waves (light, string) vibrate perpendicularly; longitudinal waves (sound) vibrate parallel to travel.',
          },
        ],
        [
          {
            es: 'Una nota musical de f = 440 Hz (La) viaja en el aire a 340 m/s. Halla λ.',
            en: 'A musical note of f = 440 Hz (A4) travels in air at 340 m/s. Find λ.',
          },
          ['λ = v / f = 340 / 440 ≈ 0.77 m.'],
          'λ ≈ 0.77 m',
        ],
        'v = \\lambda \\cdot f \\; ; \\; f = \\frac{1}{T}',
        'wave_phasor',
        [
          {
            es: 'Si una onda aumenta su frecuencia manteniendo constante su velocidad v, su longitud de onda λ:',
            en: 'If a wave increases its frequency while speed v stays constant, its wavelength λ:',
          },
          [
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'Aumenta', en: 'Increases' },
            { es: 'No cambia', en: 'Stays the same' },
          ],
          0,
          {
            es: 'λ = v/f es inversamente proporcional a f.',
            en: 'λ = v/f is inversely proportional to f.',
          },
        ],
        [
          {
            es: 'La altura máxima desde el equilibrio de una onda se llama:',
            en: 'The maximum displacement of a wave from equilibrium is called:',
          },
          [
            { es: 'Periodo', en: 'Period' },
            { es: 'Amplitud', en: 'Amplitude' },
            { es: 'Frecuencia', en: 'Frequency' },
          ],
          1,
          {
            es: 'La amplitud se relaciona con la intensidad/volumen de la onda.',
            en: 'Amplitude relates directly to wave energy and loudness.',
          },
        ],
      ],
      [
        'eso-p-05-2',
        { es: 'El Sonido y la Acústica', en: 'Sound & Acoustics' },
        {
          es: 'Tono, intensidad (decibelios), timbre, eco y espectro audible (20 Hz – 20 kHz).',
          en: 'Pitch, intensity (decibels), timbre, echoes, and audible spectrum (20 Hz – 20 kHz).',
        },
        [
          {
            es: 'El sonido es una onda mecánica longitudinal: NO se propaga en el vacío.',
            en: 'Sound is a mechanical longitudinal wave: it CANNOT travel through a vacuum.',
          },
          {
            es: 'Tono depende de la frecuencia (grave = baja f, agudo = alta f).',
            en: 'Pitch depends on frequency (low pitch = low f, high pitch = high f).',
          },
          {
            es: 'Viaja más rápido en sólidos y líquidos que en gases (~340 m/s en aire).',
            en: 'It travels faster in solids and liquids than in gases (~340 m/s in air).',
          },
        ],
        [
          {
            es: 'Ves un relámpago y oyes el trueno 5 s después. ¿A qué distancia cayó el rayo?',
            en: 'You see lightning and hear thunder 5 s later. How far away did lightning strike?',
          },
          [
            {
              es: 'La luz llega casi instantánea; d = v_sonido · t = 340 · 5 = 1700 m = 1,7 km.',
              en: 'Light arrives nearly instantly; d = v_sound · t = 340 · 5 = 1700 m = 1.7 km.',
            },
          ],
          '1.7 km',
        ],
        {
          es: 'd = v_{\\text{sonido}} \\cdot t \\; (v \\approx 340\\text{ m/s})',
          en: 'd = v_{\\text{sound}} \\cdot t \\; (v \\approx 340\\text{ m/s})',
        },
        'wave_phasor',
        [
          {
            es: '¿Por qué en el espacio exterior no se oyen explosiones?',
            en: 'Why can explosions not be heard in outer space?',
          },
          [
            { es: 'Porque hace frío', en: 'Because space is cold' },
            {
              es: 'Porque el sonido necesita un medio material para propagarse',
              en: 'Because sound needs a material medium to travel through',
            },
            { es: 'Porque la luz lo tapa', en: 'Because light drowns it out' },
          ],
          1,
          {
            es: 'El sonido consiste en compresiones y rarefacciones de partículas.',
            en: 'Sound consists of compressions and rarefactions of particles.',
          },
        ],
        [
          {
            es: 'Un sonido agudo frente a uno grave tiene:',
            en: 'Compared with a low-pitched sound, a high-pitched sound has:',
          },
          [
            { es: 'Mayor frecuencia', en: 'Higher frequency' },
            { es: 'Menor velocidad', en: 'Lower speed' },
            { es: 'Mayor periodo', en: 'Longer period' },
          ],
          0,
          {
            es: 'Más vibraciones por segundo producen un tono más agudo.',
            en: 'More vibrations per second produce a higher pitch.',
          },
        ],
      ],
      [
        'eso-p-05-3',
        { es: 'La Luz: Reflexión, Refracción y Color', en: 'Light: Reflection, Refraction & Color' },
        {
          es: 'Espejos, lentes, prisma de Newton y espectro electromagnético.',
          en: "Mirrors, lenses, Newton's prism, and the electromagnetic spectrum.",
        },
        [
          {
            es: 'En el vacío la luz viaja a c = 300 000 km/s.',
            en: 'In vacuum, light travels at c = 300,000 km/s.',
          },
          {
            es: 'Reflexión: ángulo de incidencia = ángulo de reflexión. Refracción: cambio de dirección al cambiar de medio.',
            en: 'Reflection: angle of incidence equals angle of reflection. Refraction: bending when entering a new medium.',
          },
          {
            es: 'La luz blanca es la mezcla de todos los colores del arcoíris (400–700 nm).',
            en: 'White light is a mixture of all visible rainbow wavelengths (400–700 nm).',
          },
        ],
        [
          {
            es: '¿Por qué una pajita dentro de un vaso de agua parece quebrada en la superficie?',
            en: 'Why does a straw in a glass of water look bent at the surface?',
          },
          [
            {
              es: 'Al pasar del agua al aire, la luz aumenta su velocidad y cambia de dirección (refracción).',
              en: 'Moving from water into air, light speeds up and bends (refraction).',
            },
          ],
          {
            es: 'Por refracción de la luz al cambiar de medio',
            en: 'Due to refraction of light across the interface',
          },
        ],
        'c = 3\\times 10^8\\text{ m/s} \\; ; \\; \\theta_i = \\theta_r',
        'interference_demo',
        [
          {
            es: 'Un objeto se ve rojo bajo luz blanca porque:',
            en: 'An object looks red under white light because:',
          },
          [
            { es: 'Absorbe el rojo', en: 'It absorbs red light' },
            {
              es: 'Refleja principalmente la luz roja y absorbe los demás colores',
              en: 'It mainly reflects red light and absorbs the other colors',
            },
            { es: 'Emite rayos X', en: 'It emits X-rays' },
          ],
          1,
          {
            es: 'El color percibido corresponde a las longitudes de onda reflejadas hacia el ojo.',
            en: 'Perceived color corresponds to the wavelengths reflected to our eyes.',
          },
        ],
        [
          {
            es: 'La fibra óptica guía la luz sin pérdidas gracias a:',
            en: 'Optical fiber guides light with tiny loss thanks to:',
          },
          [
            { es: 'Reflexión interna total', en: 'Total internal reflection' },
            { es: 'Gravedad', en: 'Gravity' },
            { es: 'Difracción acústica', en: 'Acoustic diffraction' },
          ],
          0,
          {
            es: 'La luz rebota internamente a lo largo del núcleo de vidrio.',
            en: 'Light bounces repeatedly inside the glass core.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-p-06',
    { es: '3º–4º ESO', en: 'Grades 9–10 · Gravitation' },
    {
      es: 'Tema 6: Gravitación Universal y El Universo',
      en: 'Topic 6: Universal Gravitation & the Universe',
    },
    {
      es: 'Ley de Gravitación de Newton, órbitas planetarias, mareas y escalas cósmicas.',
      en: "Newton's law of gravitation, planetary orbits, tides, and cosmic scales.",
    },
    'ballistics',
    [
      [
        'eso-p-06-1',
        { es: 'Ley de Gravitación Universal', en: 'Law of Universal Gravitation' },
        {
          es: 'Atracción mutua entre masas F = G·M·m/r² y dependencia inversa del cuadrado.',
          en: 'Mutual attraction between masses F = G·M·m/r² and the inverse-square law.',
        },
        [
          {
            es: 'Todas las masas del universo se atraen con F = G·M·m / r².',
            en: 'Every pair of masses in the universe attracts with F = G·M·m / r².',
          },
          {
            es: 'Al duplicar la distancia r, la fuerza gravitatoria se divide entre 4.',
            en: 'Doubling distance r divides the gravitational force by 4.',
          },
          {
            es: 'Explica tanto la caída de una manzana como la órbita de la Luna.',
            en: 'It explains both a falling apple and the orbit of the Moon.',
          },
        ],
        [
          {
            es: 'Si un satélite duplica su distancia al centro de la Tierra, ¿qué ocurre con su peso?',
            en: "If a satellite doubles its distance from Earth's center, what happens to its weight?",
          },
          [
            {
              es: 'Como F ∝ 1/r², su peso se reduce a 1/4 del original.',
              en: 'Because F ∝ 1/r², its weight drops to 1/4 of the original value.',
            },
          ],
          { es: 'Se reduce a la cuarta parte', en: 'It drops to one-fourth' },
        ],
        'F = G \\cdot \\frac{M\\cdot m}{r^2}',
        'gravity_compare',
        [
          {
            es: 'Si la masa de un planeta se duplicara con el mismo radio, la gravedad en superficie:',
            en: 'If a planet doubled in mass with the same radius, surface gravity would:',
          },
          [
            { es: 'Se duplicaría', en: 'Double' },
            { es: 'Se cuadruplicaría', en: 'Quadruple' },
            { es: 'No cambiaría', en: 'Stay unchanged' },
          ],
          0,
          {
            es: 'g = G·M/R² es directamente proporcional a M.',
            en: 'g = G·M/R² is directly proportional to M.',
          },
        ],
        [
          {
            es: 'La fuerza gravitatoria es siempre:',
            en: 'The gravitational force is always:',
          },
          [
            { es: 'Atractiva', en: 'Attractive' },
            { es: 'Repulsiva', en: 'Repulsive' },
            { es: 'Nula en el espacio', en: 'Zero in space' },
          ],
          0,
          {
            es: 'Las masas siempre se atraen entre sí.',
            en: 'Masses always attract one another.',
          },
        ],
      ],
      [
        'eso-p-06-2',
        { es: 'Órbitas, Satélites e Ingravidez', en: 'Orbits, Satellites & Weightlessness' },
        {
          es: 'Por qué los satélites no caen y por qué flotan los astronautas en la ISS.',
          en: 'Why satellites stay aloft and why astronauts float aboard the ISS.',
        },
        [
          {
            es: 'Un satélite está en caída libre continua: cae hacia la Tierra al mismo ritmo que la Tierra se curva.',
            en: 'A satellite is in continuous free fall: it falls toward Earth at the exact rate Earth curves away.',
          },
          {
            es: 'En la Estación Espacial Internacional (400 km) hay ~90 % de la gravedad terrestre; los astronautas flotan por caer junto a la nave.',
            en: 'At the ISS (400 km altitude), Earth gravity is still ~90% of surface strength; astronauts float because they fall together with the station.',
          },
          {
            es: 'Las leyes de Kepler describen órbitas elípticas más rápidas en el perihelio.',
            en: "Kepler's laws describe elliptical orbits that move fastest at perihelion.",
          },
        ],
        [
          {
            es: '¿Por qué la Estación Espacial Internacional necesita viajar a ~28 000 km/h?',
            en: 'Why must the International Space Station travel at ~28,000 km/h?',
          },
          [
            {
              es: 'A esa velocidad tangencial, su trayectoria curva coincide con la curvatura terrestre evitando impactar.',
              en: "At that tangential speed, its curved path matches Earth's curvature, preventing impact.",
            },
          ],
          {
            es: 'Equilibra velocidad tangencial con aceleración centrípeta gravitatoria',
            en: 'Tangential speed balances gravitational centripetal acceleration',
          },
        ],
        'v_{\\text{orb}} = \\sqrt{\\frac{G\\cdot M}{r}}',
        'gravity_compare',
        [
          {
            es: 'Los astronautas flotan en la ISS porque:',
            en: 'Astronauts float inside the ISS because:',
          },
          [
            { es: 'Allí no existe gravedad', en: 'Gravity does not exist there' },
            {
              es: 'Tanto ellos como la estación están en caída libre continua',
              en: 'Both they and the station are in continuous free fall',
            },
            { es: 'El aire los empuja', en: 'Cabin air holds them up' },
          ],
          1,
          {
            es: 'A 400 km de altitud g ≈ 8,7 m/s², casi igual que en la superficie.',
            en: 'At 400 km altitude g ≈ 8.7 m/s², nearly as strong as on the ground.',
          },
        ],
        [
          {
            es: 'Cuanto más lejos del Sol orbita un planeta, su velocidad orbital es:',
            en: 'The farther a planet orbits from the Sun, its orbital speed is:',
          },
          [
            { es: 'Mayor', en: 'Faster' },
            { es: 'Menor', en: 'Slower' },
            { es: 'Igual', en: 'The same' },
          ],
          1,
          {
            es: 'v = √(GM/r) disminuye al crecer r (3ª ley de Kepler).',
            en: "v = √(GM/r) decreases as orbital radius r grows (Kepler's 3rd law).",
          },
        ],
      ],
      [
        'eso-p-06-3',
        { es: 'El Sistema Solar, Estrellas y Año Luz', en: 'Solar System, Stars & Light-Years' },
        {
          es: 'Distancias astronómicas (UA, año luz), fusión nuclear estelar y expansión del universo.',
          en: 'Astronomical distances (AU, light-year), stellar nuclear fusion, and cosmic expansion.',
        },
        [
          {
            es: '1 Unidad Astronómica (UA) ≈ 150 millones de km (distancia Tierra-Sol).',
            en: '1 Astronomical Unit (AU) ≈ 150 million km (Earth-Sun distance).',
          },
          {
            es: '1 año luz es una unidad de DISTANCIA (~9,46×10¹² km): lo que recorre la luz en un año.',
            en: '1 light-year is a unit of DISTANCE (~9.46×10¹² km): how far light travels in one year.',
          },
          {
            es: 'Las estrellas brillan fusionando hidrógeno en helio en su núcleo.',
            en: 'Stars shine by fusing hydrogen into helium in their cores.',
          },
        ],
        [
          {
            es: 'Próxima Centauri está a 4,24 años luz. Si hoy ocurriera una llamarada allí, ¿cuándo la veríamos?',
            en: 'Proxima Centauri is 4.24 light-years away. If a flare erupted there today, when would we see it?',
          },
          [
            {
              es: 'La luz tarda exactamente 4,24 años en llegar a la Tierra.',
              en: 'Its light takes 4.24 years to reach Earth.',
            },
          ],
          { es: 'Dentro de 4,24 años', en: 'In 4.24 years' },
        ],
        {
          es: '1\\text{ año luz} \\approx 9.46 \\times 10^{15}\\text{ m}',
          en: '1\\text{ light-year} \\approx 9.46 \\times 10^{15}\\text{ m}',
        },
        'gravity_compare',
        [
          {
            es: 'El año luz es una unidad de:',
            en: 'A light-year is a unit of:',
          },
          [
            { es: 'Tiempo', en: 'Time' },
            { es: 'Distancia', en: 'Distance' },
            { es: 'Velocidad', en: 'Speed' },
          ],
          1,
          {
            es: 'Mide el espacio recorrido por la luz en un año terrestre.',
            en: 'It measures the distance light covers in one Earth year.',
          },
        ],
        [
          {
            es: 'La fuente de energía del Sol es:',
            en: "The Sun's energy source is:",
          },
          [
            { es: 'Combustión química de carbón', en: 'Chemical burning of coal' },
            { es: 'Fusión nuclear de hidrógeno en helio', en: 'Nuclear fusion of hydrogen into helium' },
            { es: 'Fisión de uranio', en: 'Uranium fission' },
          ],
          1,
          {
            es: 'La fusión libera enormes energías convirtiendo una pequeña fracción de masa en energía.',
            en: 'Fusion releases vast energy by converting a tiny fraction of mass into energy.',
          },
        ],
      ],
    ],
  ],
];
