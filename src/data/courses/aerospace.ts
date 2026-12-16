import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples, type TopicTuple } from '../syllabusBuilder';

const AERO_PRI: TopicTuple[] = [
  [
    'pri-ae-01',
    { es: 'Bloque 1 · Nuestro Vecindario Cósmico', en: 'Unit 1 · Our Cosmic Neighborhood' },
    { es: 'Tema 1: El Sistema Solar, Planetas y la Luna', en: 'Topic 1: The Solar System, Planets & the Moon' },
    {
      es: 'Recorre los 8 planetas, entiende el día y las estaciones y descubre las fases lunares.',
      en: 'Explore the 8 planets, understand day and seasons, and discover the phases of the Moon.',
    },
    'ballistics',
    [
      [
        'pri-ae-01-1',
        { es: 'Los 8 Planetas: Rocosos y Gigantes', en: 'The 8 Planets: Rocky & Giants' },
        {
          es: 'Conoce el orden desde el Sol y la diferencia entre planetas rocosos y gigantes gaseosos/helados.',
          en: 'Learn the order from the Sun and the difference between rocky planets and gas/ice giants.',
        },
        [
          {
            es: 'Planetas rocosos (interiores): Mercurio, Venus, Tierra y Marte.',
            en: 'Rocky (inner) planets: Mercury, Venus, Earth, and Mars.',
          },
          {
            es: 'Gigantes (exteriores): Júpiter, Saturno, Urano y Neptuno.',
            en: 'Giant (outer) planets: Jupiter, Saturn, Uranus, and Neptune.',
          },
          {
            es: 'Cuanto más lejos del Sol está un planeta, más tarda en completar un año.',
            en: 'The farther a planet is from the Sun, the longer it takes to complete one year.',
          },
        ],
        [
          {
            es: '¿Qué planeta ocupa el cuarto lugar desde el Sol y se conoce como el Planeta Rojo?',
            en: 'Which planet is fourth from the Sun and is known as the Red Planet?',
          },
          [
            {
              es: 'Orden: 1 Mercurio, 2 Venus, 3 Tierra, 4 Marte.',
              en: 'Order: 1 Mercury, 2 Venus, 3 Earth, 4 Mars.',
            },
          ],
          { es: 'Marte', en: 'Mars' },
        ],
        {
          es: '\\text{Mercurio} \\rightarrow \\text{Venus} \\rightarrow \\text{Tierra} \\rightarrow \\text{Marte} \\rightarrow \\text{Júpiter} \\rightarrow \\text{Saturno} \\rightarrow \\text{Urano} \\rightarrow \\text{Neptuno}',
          en: '\\text{Mercury} \\rightarrow \\text{Venus} \\rightarrow \\text{Earth} \\rightarrow \\text{Mars} \\rightarrow \\text{Jupiter} \\rightarrow \\text{Saturn} \\rightarrow \\text{Uranus} \\rightarrow \\text{Neptune}',
        },
        'gravity_compare',
        [
          { es: '¿Cuál es el planeta más grande del Sistema Solar?', en: 'Which is the largest planet in the Solar System?' },
          [
            { es: 'Júpiter', en: 'Jupiter' },
            { es: 'Marte', en: 'Mars' },
            { es: 'Tierra', en: 'Earth' },
            { es: 'Mercurio', en: 'Mercury' },
          ],
          0,
          {
            es: 'Júpiter tiene un diámetro más de 11 veces superior al de la Tierra.',
            en: 'Jupiter has a diameter more than 11 times larger than Earth.',
          },
        ],
        [
          { es: '¿Qué provoca la sucesión del día y la noche en la Tierra?', en: 'What causes the cycle of day and night on Earth?' },
          [
            { es: 'La rotación de la Tierra sobre su propio eje', en: 'Earth’s rotation on its own axis' },
            { es: 'La forma de las nubes', en: 'The shape of the clouds' },
            { es: 'El brillo de la Luna', en: 'The brightness of the Moon' },
            { es: 'Los cometas', en: 'Comets' },
          ],
          0,
          {
            es: 'La Tierra gira una vuelta completa sobre su eje cada ~24 horas.',
            en: 'Earth completes one full rotation on its axis roughly every 24 hours.',
          },
        ],
        [
          { es: '¿Cuál de estos planetas es rocoso?', en: 'Which of these planets is rocky?' },
          [
            { es: 'Venus', en: 'Venus' },
            { es: 'Júpiter', en: 'Jupiter' },
            { es: 'Saturno', en: 'Saturn' },
            { es: 'Neptuno', en: 'Neptune' },
          ],
          0,
          {
            es: 'Los 4 interiores (Mercurio, Venus, Tierra y Marte) tienen superficie rocosa.',
            en: 'The 4 inner planets (Mercury, Venus, Earth, and Mars) have rocky surfaces.',
          },
        ],
        [
          { es: '¿A qué se deben principalmente las estaciones del año?', en: 'What primarily causes the seasons of the year?' },
          [
            { es: 'A la inclinación del eje terrestre (23.5°)', en: 'The tilt of Earth’s axis (23.5°)' },
            { es: 'A que la Luna tapa el Sol cada invierno', en: 'The Moon blocking the Sun every winter' },
            { es: 'A los vientos oceánicos', en: 'Ocean winds' },
            { es: 'Al tamaño del Sol cambiando', en: 'The Sun changing size' },
          ],
          0,
          {
            es: 'La inclinación del eje hace que cada hemisferio reciba distinta inclinación solar durante la órbita.',
            en: 'Axial tilt causes each hemisphere to receive sunlight at different angles throughout Earth’s orbit.',
          },
        ],
      ],
      [
        'pri-ae-01-2',
        { es: 'La Luna, las Fases y los Eclipses', en: 'The Moon, Phases & Eclipses' },
        {
          es: 'Descubre por qué la Luna cambia de forma aparente cada mes y cómo se producen los eclipses.',
          en: 'Discover why the Moon appears to change shape each month and how eclipses happen.',
        },
        [
          {
            es: 'La Luna no tiene luz propia: refleja la luz del Sol.',
            en: 'The Moon produces no light of its own: it reflects sunlight.',
          },
          {
            es: 'Un ciclo lunar completo dura ~29.5 días: Nueva → Creciente → Llena → Menguante.',
            en: 'A full lunar cycle lasts ~29.5 days: New → Waxing → Full → Waning.',
          },
          {
            es: 'Un eclipse solar ocurre cuando la Luna se interpone entre el Sol y la Tierra.',
            en: 'A solar eclipse happens when the Moon moves directly between the Sun and Earth.',
          },
        ],
        [
          {
            es: 'Si vemos toda la cara iluminada de la Luna por la noche, ¿en qué fase está?',
            en: 'If we see the entire lit face of the Moon at night, which phase is it in?',
          },
          [
            {
              es: 'La Tierra está entre el Sol y la Luna (sin taparla): Luna Llena.',
              en: 'Earth is between the Sun and Moon (without shading it): Full Moon.',
            },
          ],
          { es: 'Luna Llena', en: 'Full Moon' },
        ],
        { es: '\\text{Ciclo lunar} \\approx 29.5\\text{ días}', en: '\\text{Lunar cycle} \\approx 29.5\\text{ days}' },
        'gravity_compare',
        [
          { es: '¿Por qué brilla la Luna en el cielo nocturno?', en: 'Why does the Moon shine in the night sky?' },
          [
            { es: 'Porque refleja la luz del Sol', en: 'Because it reflects sunlight' },
            { es: 'Porque arde como una estrella', en: 'Because it burns like a star' },
            { es: 'Porque tiene bombillas internas', en: 'Because it has internal bulbs' },
            { es: 'Por la luz de las ciudades', en: 'Because of city lights' },
          ],
          0,
          {
            es: 'La superficie lunar refleja parte de la luz solar hacia la Tierra.',
            en: 'The lunar surface reflects a portion of sunlight toward Earth.',
          },
        ],
        [
          { es: '¿Qué astro queda en medio durante un eclipse solar?', en: 'Which celestial body sits in the middle during a solar eclipse?' },
          [
            { es: 'La Luna', en: 'The Moon' },
            { es: 'Marte', en: 'Mars' },
            { es: 'Júpiter', en: 'Jupiter' },
            { es: 'Venus', en: 'Venus' },
          ],
          0,
          {
            es: 'La Luna proyecta su sombra sobre una franja de la Tierra.',
            en: 'The Moon casts its shadow across a narrow strip on Earth.',
          },
        ],
        [
          { es: '¿Por qué los astronautas daban saltos tan altos en la Luna?', en: 'Why could astronauts jump so high on the Moon?' },
          [
            { es: 'Porque la gravedad lunar es 6 veces menor que la terrestre', en: 'Because lunar gravity is 6 times weaker than Earth’s' },
            { es: 'Porque sus botas tenían muelles gigantes', en: 'Because their boots had giant springs' },
            { es: 'Porque en la Luna no hay masa', en: 'Because there is no mass on the Moon' },
            { es: 'Por el viento lunar', en: 'Because of lunar wind' },
          ],
          0,
          {
            es: 'g_Luna ≈ 1.62 m/s², aproximadamente 1/6 de g_Tierra.',
            en: 'g_Moon ≈ 1.62 m/s², roughly 1/6 of Earth’s surface gravity.',
          },
        ],
        [
          {
            es: '¿Qué fenómeno marino en la Tierra está causado sobre todo por la gravedad de la Luna?',
            en: 'Which ocean phenomenon on Earth is mainly driven by the Moon’s gravity?',
          },
          [
            { es: 'Las mareas', en: 'Ocean tides' },
            { es: 'Los terremotos', en: 'Earthquakes' },
            { es: 'Los arcoíris', en: 'Rainbows' },
            { es: 'La nieve', en: 'Snowfall' },
          ],
          0,
          {
            es: 'La atracción gravitatoria lunar genera abultamientos periódicos en los océanos.',
            en: 'Lunar gravitational pull creates periodic bulges in Earth’s oceans.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-ae-02',
    { es: 'Bloque 2 · Cohetes y Gravedad', en: 'Unit 2 · Rockets & Gravity' },
    { es: 'Tema 2: ¿Cómo Vuelan los Cohetes y los Satélites?', en: 'Topic 2: How Do Rockets & Satellites Fly?' },
    {
      es: 'Aprende la ley de acción y reacción y cómo un satélite se mantiene dando vueltas sin caer.',
      en: 'Learn the law of action and reaction and how a satellite stays in orbit without falling.',
    },
    'ballistics',
    [
      [
        'pri-ae-02-1',
        { es: 'Acción y Reacción: El motor de un cohete', en: 'Action & Reaction: How a Rocket Engine Works' },
        {
          es: 'Un cohete sube empujando gases calientes hacia abajo a enorme velocidad, incluso en el vacío espacial.',
          en: 'A rocket climbs by pushing hot gases downward at high speed, even in the vacuum of space.',
        },
        [
          {
            es: '3ª Ley de Newton: si expulsas gas hacia atrás, el gas te empuja hacia delante.',
            en: 'Newton’s 3rd Law: ejecting gas backward pushes the rocket forward.',
          },
          {
            es: 'Los cohetes no necesitan aire para empujar; funcionan aún mejor en el vacío.',
            en: 'Rockets do not need air to push against; they perform even better in a vacuum.',
          },
          {
            es: 'Por eso llevan tanto combustible como oxidante en sus tanques.',
            en: 'That is why their tanks carry both fuel and their own oxidizer.',
          },
        ],
        [
          {
            es: 'Un globo inflado se suelta sin anudar. El aire sale hacia abajo. ¿Hacia dónde sale disparado el globo?',
            en: 'An inflated balloon is released untied and air rushes downward. Which way does the balloon fly?',
          },
          [
            {
              es: 'Por acción y reacción, el globo acelera en sentido opuesto: hacia arriba.',
              en: 'By action and reaction, the balloon accelerates in the opposite direction: upward.',
            },
          ],
          { es: 'Hacia arriba', en: 'Upward' },
        ],
        { es: 'F_{\\text{empuje}} = -F_{\\text{gas}}', en: 'F_{\\text{thrust}} = -F_{\\text{gas}}' },
        'ballistic_decomp',
        [
          {
            es: '¿Por qué funciona un cohete en el vacío del espacio donde no hay aire?',
            en: 'Why does a rocket work in the vacuum of space where there is no air?',
          },
          [
            { es: 'Porque expulsa sus propios gases hacia atrás (acción y reacción)', en: 'Because it expels its own exhaust gases backward (action and reaction)' },
            { es: 'Porque usa alas gigantes', en: 'Because it uses giant wings' },
            { es: 'Porque empuja contra el aire espacial', en: 'Because it pushes against space air' },
            { es: 'Porque usa imanes contra la Luna', en: 'Because it uses magnets against the Moon' },
          ],
          0,
          {
            es: 'El empuje proviene de conservar el momento expulsando masa a alta velocidad.',
            en: 'Thrust comes from momentum conservation by expelling mass at high velocity.',
          },
        ],
        [
          {
            es: '¿Qué llevan los cohetes espaciales que un avión comercial no necesita transportar?',
            en: 'What do space rockets carry that an airliner does not need to bring along?',
          },
          [
            { es: 'Oxidante propio para quemar combustible en el vacío', en: 'Onboard oxidizer to burn fuel in a vacuum' },
            { es: 'Ruedas de goma gigantes', en: 'Giant rubber tires' },
            { es: 'Velas de tela', en: 'Fabric sails' },
            { es: 'Anclas de acero', en: 'Steel anchors' },
          ],
          0,
          {
            es: 'En el espacio no hay oxígeno atmosférico, por lo que el cohete lleva su propio oxidante.',
            en: 'Space has no atmospheric oxygen, so rockets carry their own oxidizer.',
          },
        ],
        [
          {
            es: '¿Para qué se desprenden las etapas vacías de un cohete durante el lanzamiento?',
            en: 'Why do rockets drop empty booster stages during launch?',
          },
          [
            { es: 'Para soltar peso inútil y acelerar con menos masa', en: 'To shed dead weight and accelerate less mass' },
            { es: 'Para hacer más ruido', en: 'To make more noise' },
            { es: 'Porque se rompen por accidente', en: 'Because they break off accidentally' },
            { es: 'Para frenar la nave', en: 'To slow down the spacecraft' },
          ],
          0,
          {
            es: 'Deshacerse de tanques vacíos reduce drásticamente la masa a acelerar.',
            en: 'Dropping empty tanks drastically reduces the remaining mass that must be accelerated.',
          },
        ],
        [
          {
            es: '¿Cuál es la fuerza invisible que nos mantiene pegados al planeta?',
            en: 'What invisible force keeps us anchored to our planet?',
          },
          [
            { es: 'La gravedad', en: 'Gravity' },
            { es: 'El magnetismo lunar', en: 'Lunar magnetism' },
            { es: 'La electricidad estática', en: 'Static electricity' },
            { es: 'El rozamiento del agua', en: 'Water friction' },
          ],
          0,
          {
            es: 'Toda masa atrae a otra masa mediante la fuerza gravitatoria.',
            en: 'Every mass attracts every other mass via the gravitational force.',
          },
        ],
      ],
      [
        'pri-ae-02-2',
        { es: '¿Por qué no caen los satélites en órbita?', en: 'Why Don’t Orbiting Satellites Fall Down?' },
        {
          es: 'Un satélite está cayendo constantemente hacia la Tierra, pero avanza tan rápido hacia el lado que siempre la esquiva.',
          en: 'A satellite is constantly falling toward Earth, yet moves sideways so fast that it keeps missing the planet.',
        },
        [
          {
            es: 'Si lanzas una pelota rápido, cae más lejos; a ~28 000 km/h la curvatura de la Tierra se curva al mismo ritmo.',
            en: 'Throw a ball faster and it lands farther; at ~28,000 km/h Earth’s surface curves away underneath at the exact same rate.',
          },
          {
            es: 'A eso lo llamamos caída libre orbital: por eso los astronautas flotan en la Estación Espacial.',
            en: 'This is orbital free fall—and it is why astronauts float inside the Space Station.',
          },
          {
            es: 'Los satélites nos dan GPS, previsión del tiempo e Internet.',
            en: 'Satellites power GPS navigation, weather forecasts, and global communications.',
          },
        ],
        [
          {
            es: '¿Aproximadamente a qué velocidad orbita la Estación Espacial Internacional (ISS)?',
            en: 'Roughly how fast does the International Space Station (ISS) orbit Earth?',
          },
          [
            {
              es: 'Unos 7.66 km/s, es decir, ~27 600 km/h (una vuelta cada 90 minutos).',
              en: 'About 7.66 km/s, or ~27,600 km/h (one full orbit every ~90 minutes).',
            },
          ],
          { es: '~27 600 km/h', en: '~27,600 km/h' },
        ],
        {
          es: '\\text{Órbita} = \\text{Caída libre} + \\text{Gran velocidad horizontal}',
          en: '\\text{Orbit} = \\text{Free Fall} + \\text{High Horizontal Speed}',
        },
        'ballistic_decomp',
        [
          {
            es: '¿Por qué flotan los astronautas dentro de la Estación Espacial Internacional?',
            en: 'Why do astronauts float inside the International Space Station?',
          },
          [
            { es: 'Porque tanto ellos como la estación están en caída libre continua', en: 'Because both they and the station are in continuous free fall' },
            { es: 'Porque a 400 km ya no existe gravedad', en: 'Because gravity disappears at 400 km' },
            { es: 'Porque llevan trajes con helio', en: 'Because their suits are filled with helium' },
            { es: 'Porque giran los ventiladores', en: 'Because the cabin fans spin' },
          ],
          0,
          {
            es: 'A 400 km la gravedad terrestre sigue siendo ~89% de la de la superficie, pero caen juntos alrededor del planeta.',
            en: 'At 400 km altitude Earth’s gravity is still ~89% of surface strength, but astronauts and station fall together.',
          },
        ],
        [
          {
            es: '¿Cuánto tarda aproximadamente la ISS en dar una vuelta completa a la Tierra?',
            en: 'About how long does the ISS take to complete one full orbit around Earth?',
          },
          [
            { es: '90 minutos', en: '90 minutes' },
            { es: '24 días', en: '24 days' },
            { es: '10 segundos', en: '10 seconds' },
            { es: '1 año', en: '1 year' },
          ],
          0,
          {
            es: 'La ISS completa unas 16 órbitas diarias, una cada ~92 minutos.',
            en: 'The ISS completes about 16 orbits per day, one roughly every 92 minutes.',
          },
        ],
        [
          {
            es: '¿Qué servicio cotidiano depende de constelaciones de satélites con relojes atómicos?',
            en: 'Which everyday service relies on satellite constellations carrying atomic clocks?',
          },
          [
            { es: 'El posicionamiento GPS', en: 'GPS positioning' },
            { es: 'El motor de una bicicleta', en: 'A bicycle chain' },
            { es: 'Una brújula de aguja', en: 'A magnetic needle compass' },
            { es: 'Una lámpara de mesa', en: 'A desk lamp' },
          ],
          0,
          {
            es: 'El GPS triangula tu posición midiendo el tiempo de llegada de señales satelitales.',
            en: 'GPS trilaterates your position by timing radio signals from multiple satellites.',
          },
        ],
        [
          {
            es: '¿Qué pasa si un satélite frena demasiado en órbita baja?',
            en: 'What happens if a satellite in low Earth orbit slows down too much?',
          },
          [
            { es: 'Su órbita decae y reentra en la atmósfera', en: 'Its orbit decays and it re-enters the atmosphere' },
            { es: 'Sale volando hacia otra galaxia', en: 'It flies off to another galaxy' },
            { es: 'Se detiene flotando quieto en el cielo', en: 'It stops and hovers motionless in the sky' },
            { es: 'Se congela el planeta', en: 'The planet freezes' },
          ],
          0,
          {
            es: 'Al perder velocidad orbital, la gravedad curva su trayectoria hacia la atmósfera.',
            en: 'Losing orbital speed lets gravity pull its path down into the upper atmosphere.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-ae-03',
    { es: 'Bloque 3 · Estrellas y Galaxias', en: 'Unit 3 · Stars & Galaxies' },
    { es: 'Tema 3: Estrellas, Constelaciones y la Vía Láctea', en: 'Topic 3: Stars, Constellations & the Milky Way' },
    {
      es: 'Explora cómo nacen las estrellas, qué es un año luz y dónde vivimos dentro de la galaxia.',
      en: 'Explore how stars shine, what a light-year measures, and where we live in the galaxy.',
    },
    'ballistics',
    [
      [
        'pri-ae-03-1',
        { es: 'El Sol, las Estrellas y el Año Luz', en: 'The Sun, Stars & the Light-Year' },
        {
          es: 'Un año luz mide distancia (no tiempo): el enorme camino que recorre la luz en un año.',
          en: 'A light-year measures distance (not time): how far light travels in one year.',
        },
        [
          {
            es: 'La luz viaja a 300 000 km cada segundo.',
            en: 'Light travels at 300,000 km every single second.',
          },
          {
            es: 'La luz del Sol tarda ~8 minutos y 20 segundos en llegar a la Tierra.',
            en: 'Sunlight takes ~8 minutes and 20 seconds to reach Earth.',
          },
          {
            es: 'Las estrellas más calientes brillan azuladas; las más frías, rojizas.',
            en: 'Hottest stars glow bluish-white; cooler stars glow reddish-orange.',
          },
        ],
        [
          {
            es: 'La luz del Sol recorre 150 millones de km a 300 000 km/s. ¿Cuántos segundos tarda?',
            en: 'Sunlight travels 150 million km at 300,000 km/s. How many seconds does it take?',
          },
          [
            {
              es: 't = 150 000 000 / 300 000 = 500 s ≈ 8 min 20 s.',
              en: 't = 150,000,000 / 300,000 = 500 s ≈ 8 min 20 s.',
            },
          ],
          { es: '500 s (8 min 20 s)', en: '500 s (8 min 20 s)' },
        ],
        { es: '1\\text{ ly} \\approx 9.46 \\times 10^{12}\\text{ km}', en: '1\\text{ ly} \\approx 9.46 \\times 10^{12}\\text{ km}' },
        'gravity_compare',
        [
          { es: '¿Qué magnitud mide un "año luz"?', en: 'What physical quantity does a "light-year" measure?' },
          [
            { es: 'Distancia', en: 'Distance' },
            { es: 'Tiempo', en: 'Time' },
            { es: 'Temperatura', en: 'Temperature' },
            { es: 'Masa', en: 'Mass' },
          ],
          0,
          {
            es: 'Es la distancia que recorre la luz en el vacío durante un año terrestre.',
            en: 'It is the distance light travels through vacuum in one Earth year.',
          },
        ],
        [
          { es: '¿De qué color son las estrellas con mayor temperatura superficial?', en: 'What color are the stars with the highest surface temperature?' },
          [
            { es: 'Azules', en: 'Blue' },
            { es: 'Rojas', en: 'Red' },
            { es: 'Verdes', en: 'Green' },
            { es: 'Marrones', en: 'Brown' },
          ],
          0,
          {
            es: 'A mayor temperatura, el pico de emisión se desplaza hacia el azul/ultravioleta.',
            en: 'Higher surface temperatures shift peak thermal emission toward blue and ultraviolet.',
          },
        ],
        [
          { es: '¿Cómo se llama nuestra galaxia?', en: 'What is the name of our galaxy?' },
          [
            { es: 'Vía Láctea', en: 'Milky Way' },
            { es: 'Andrómeda', en: 'Andromeda' },
            { es: 'Orión', en: 'Orion' },
            { es: 'Centauri', en: 'Centauri' },
          ],
          0,
          {
            es: 'El Sistema Solar orbita en un brazo espiral de la Vía Láctea.',
            en: 'Our Solar System orbits within a spiral arm of the Milky Way.',
          },
        ],
        [
          { es: '¿Qué estrella está más cerca de la Tierra?', en: 'Which star is closest to Earth?' },
          [
            { es: 'El Sol', en: 'The Sun' },
            { es: 'Sirio', en: 'Sirius' },
            { es: 'Polaris', en: 'Polaris' },
            { es: 'Betelgeuse', en: 'Betelgeuse' },
          ],
          0,
          {
            es: 'El Sol es nuestra estrella más próxima (a 1 unidad astronómica).',
            en: 'The Sun is our nearest star, at 1 astronomical unit away.',
          },
        ],
      ],
      [
        'pri-ae-03-2',
        { es: 'Telescopios y Exploración de Marte', en: 'Telescopes & Mars Exploration' },
        {
          es: 'Descubre cómo los rovers y telescopios espaciales estudian mundos lejanos sin atmósfera que estorbe.',
          en: 'See how rovers and space telescopes study distant worlds without atmospheric distortion.',
        },
        [
          {
            es: 'Un telescopio espacial como Hubble o James Webb evita la turbulencia y nubes de la atmósfera.',
            en: 'Space telescopes like Hubble or James Webb avoid clouds and atmospheric turbulence.',
          },
          {
            es: 'Los rovers marcianos (como Perseverance) llevan cámaras, láseres y energía solar o nuclear.',
            en: 'Mars rovers (like Perseverance) carry cameras, lasers, and solar or nuclear power.',
          },
          {
            es: 'Las comunicaciones con Marte tardan varios minutos porque la luz tiene velocidad finita.',
            en: 'Signals to and from Mars take minutes because light travels at a finite speed.',
          },
        ],
        [
          {
            es: 'Si Marte está a 225 millones de km de la Tierra, ¿cuánto tarda una señal de radio en llegar?',
            en: 'If Mars is 225 million km from Earth, how long does a radio signal take to arrive?',
          },
          [
            {
              es: 't = 225 000 000 / 300 000 = 750 s = 12.5 minutos.',
              en: 't = 225,000,000 / 300,000 = 750 s = 12.5 minutes.',
            },
          ],
          { es: '12.5 minutos', en: '12.5 minutes' },
        ],
        { es: 't_{\\text{señal}} = \\frac{d}{c}', en: 't_{\\text{signal}} = \\frac{d}{c}' },
        'gravity_compare',
        [
          {
            es: '¿Por qué se colocan telescopios como el James Webb en el espacio?',
            en: 'Why are telescopes like James Webb placed in space?',
          },
          [
            { es: 'Para evitar la distorsión y absorción de la atmósfera terrestre', en: 'To avoid distortion and absorption by Earth’s atmosphere' },
            { es: 'Porque allí pesan más', en: 'Because they weigh more there' },
            { es: 'Para acercarse a las nubes', en: 'To get closer to clouds' },
            { es: 'Porque no necesitan espejos', en: 'Because they need no mirrors' },
          ],
          0,
          {
            es: 'La atmósfera absorbe gran parte del infrarrojo y emborrona las imágenes.',
            en: 'Earth’s atmosphere absorbs most infrared light and blurs telescope images.',
          },
        ],
        [
          {
            es: '¿Por qué no podemos conducir un rover en Marte con un joystick en tiempo real?',
            en: 'Why cannot engineers drive a Mars rover with a real-time joystick?',
          },
          [
            { es: 'Por el retraso de minutos en la señal de radio', en: 'Because of the multi-minute radio signal delay' },
            { es: 'Porque Marte no tiene suelo', en: 'Because Mars has no solid ground' },
            { es: 'Porque la electricidad no funciona allí', en: 'Because electricity does not work on Mars' },
            { es: 'Porque los rovers no tienen ruedas', en: 'Because rovers have no wheels' },
          ],
          0,
          {
            es: 'Incluso a la velocidad de la luz, la señal tarda entre 4 y 24 minutos en cada sentido.',
            en: 'Even at the speed of light, one-way radio signals take 4 to 24 minutes.',
          },
        ],
        [
          {
            es: '¿Qué ingrediente esencial buscan las misiones robóticas en Marte para hallar pistas de vida pasada?',
            en: 'What key ingredient do Mars rovers search for as evidence of past habitability?',
          },
          [
            { es: 'Agua líquida o minerales formados en agua', en: 'Liquid water or minerals formed in water' },
            { es: 'Gasolina fósil', en: 'Fossil gasoline' },
            { es: 'Madera petrificada', en: 'Petrified wood' },
            { es: 'Plástico', en: 'Plastic' },
          ],
          0,
          {
            es: 'El agua líquida es el disolvente clave para la bioquímica conocida.',
            en: 'Liquid water is the essential solvent for known biochemistry.',
          },
        ],
        [
          {
            es: '¿Qué instrumento espacial usa espejos gigantes para recoger mucha luz de galaxias lejanas?',
            en: 'Which instrument uses large mirrors to collect faint light from distant galaxies?',
          },
          [
            { es: 'Telescopio reflector', en: 'Reflecting telescope' },
            { es: 'Microscopio óptico', en: 'Optical microscope' },
            { es: 'Termómetro de mercurio', en: 'Mercury thermometer' },
            { es: 'Barómetro', en: 'Barometer' },
          ],
          0,
          {
            es: 'Los grandes telescopios astronómicos modernos son reflectores con espejos curvos.',
            en: 'Modern large astronomical observatories are reflecting telescopes with curved mirrors.',
          },
        ],
      ],
    ],
  ],
];

const AERO_ESO: TopicTuple[] = [
  [
    'eso-ae-01',
    { es: 'Bloque 1 · Gravitación y Leyes de Kepler', en: 'Unit 1 · Gravitation & Kepler’s Laws' },
    { es: 'Tema 1: Leyes de Kepler y Gravitación Universal', en: 'Topic 1: Kepler’s Laws & Universal Gravitation' },
    {
      es: 'Calcula fuerzas gravitatorias, períodos orbitales y comprende las órbitas elípticas.',
      en: 'Calculate gravitational forces, orbital periods, and understand elliptical orbits.',
    },
    'ballistics',
    [
      [
        'eso-ae-01-1',
        { es: 'Las Tres Leyes de Kepler', en: 'Kepler’s Three Laws of Planetary Motion' },
        {
          es: 'Describe el movimiento planetario: elipses con el Sol en un foco, áreas iguales y relación T² ∝ a³.',
          en: 'Describe orbital motion: ellipses with the central body at one focus, equal areas, and T² ∝ a³.',
        },
        [
          {
            es: '1ª Ley: Las órbitas son elipses con el cuerpo central en uno de los focos.',
            en: '1st Law: Orbits are ellipses with the central body at one focus.',
          },
          {
            es: '2ª Ley: Un planeta se mueve más rápido en el perihelio (más cerca) y más lento en el afelio.',
            en: '2nd Law: A planet moves fastest at perihelion (closest) and slowest at aphelion (farthest).',
          },
          {
            es: '3ª Ley: T² / a³ = constante para todos los planetas alrededor del mismo astro.',
            en: '3rd Law: T² / a³ is constant for all bodies orbiting the same central star.',
          },
        ],
        [
          {
            es: 'Un asteroide orbita el Sol a a = 4 UA. ¿Cuál es su período T en años terrestres?',
            en: 'An asteroid orbits the Sun at semi-major axis a = 4 AU. What is its orbital period T in years?',
          },
          ['T² = a³ = 4³ = 64 ⇒ T = √64 = 8'],
          { es: 'T = 8 años', en: 'T = 8 years' },
        ],
        'T^2 = a^3',
        'gravity_compare',
        [
          { es: '¿Dónde se mueve más rápido un satélite en órbita elíptica?', en: 'Where does a satellite move fastest in an elliptical orbit?' },
          [
            { es: 'En el perigeo (punto más cercano)', en: 'At perigee (closest point)' },
            { es: 'En el apogeo (punto más lejano)', en: 'At apogee (farthest point)' },
            { es: 'A velocidad constante siempre', en: 'At constant speed everywhere' },
            { es: 'En los extremos laterales', en: 'Only at the semi-minor endpoints' },
          ],
          0,
          {
            es: 'Por conservación del momento angular (2ª Ley de Kepler), menor radio implica mayor velocidad.',
            en: 'By angular momentum conservation (Kepler’s 2nd Law), smaller radius means higher speed.',
          },
        ],
        [
          {
            es: 'Según la 3ª Ley de Kepler, si un planeta está a 9 UA del Sol, ¿cuál es su período orbital?',
            en: 'By Kepler’s 3rd Law, if a planet orbits at 9 AU from the Sun, what is its orbital period?',
          },
          [
            { es: '27 años', en: '27 years' },
            { es: '9 años', en: '9 years' },
            { es: '81 años', en: '81 years' },
            { es: '3 años', en: '3 years' },
          ],
          0,
          { es: 'T = √(9³) = √729 = 27 años.', en: 'T = √(9³) = √729 = 27 years.' },
        ],
        [
          {
            es: '¿Qué forma geométrica tienen las órbitas cerradas de planetas y satélites?',
            en: 'What geometric shape do bound orbits of planets and satellites follow?',
          },
          [
            { es: 'Elipses (la circunferencia es un caso particular)', en: 'Ellipses (with a circle as a special case)' },
            { es: 'Cuadrados', en: 'Squares' },
            { es: 'Triángulos', en: 'Triangles' },
            { es: 'Hipérbolas cerradas', en: 'Closed hyperbolas' },
          ],
          0,
          {
            es: 'Las órbitas ligadas son elipses con excentricidad 0 ≤ e < 1.',
            en: 'Bound orbits are ellipses with eccentricity 0 ≤ e < 1.',
          },
        ],
        [
          {
            es: '¿Qué magnitud física se conserva detrás de la 2ª Ley de Kepler?',
            en: 'Which conserved physical quantity underlies Kepler’s 2nd Law?',
          },
          [
            { es: 'El momento angular orbital', en: 'Orbital angular momentum' },
            { es: 'La temperatura del planeta', en: 'Planetary temperature' },
            { es: 'El rozamiento atmosférico', en: 'Atmospheric drag' },
            { es: 'La carga eléctrica', en: 'Electric charge' },
          ],
          0,
          {
            es: 'La fuerza gravitatoria es central, por lo que no ejerce par y conserva L = r × p.',
            en: 'Gravity is a central force producing zero torque, conserving L = r × p.',
          },
        ],
      ],
      [
        'eso-ae-01-2',
        { es: 'Ley de Gravitación Universal de Newton', en: 'Newton’s Law of Universal Gravitation' },
        {
          es: 'Calcula la atracción entre masas y la aceleración de la gravedad en otros planetas.',
          en: 'Compute gravitational attraction between masses and surface gravity on other worlds.',
        },
        [
          {
            es: 'F = G · M · m / r², con G = 6.674 × 10⁻¹¹ N·m²/kg².',
            en: 'F = G · M · m / r², with G = 6.674 × 10⁻¹¹ N·m²/kg².',
          },
          {
            es: 'La gravedad superficial vale g = G · M / R².',
            en: 'Surface gravity is g = G · M / R².',
          },
          {
            es: 'Al duplicar la distancia r, la fuerza gravitatoria cae a la cuarta parte (1/4).',
            en: 'Doubling distance r reduces gravitational force to one quarter (1/4).',
          },
        ],
        [
          {
            es: 'Si te alejas al doble del radio terrestre (r = 2 R_T), ¿cuánto vale la gravedad g?',
            en: 'If you move to twice Earth’s radius (r = 2 R_E), what is the local gravity g?',
          },
          ['g(2R) = g₀ / 2² = 9.81 / 4 ≈ 2.45 m/s²'],
          '2.45 m/s²',
        ],
        'F = G \\frac{M m}{r^2} \\quad \\cdot \\quad g = G \\frac{M}{R^2}',
        'gravity_compare',
        [
          {
            es: 'Si la distancia entre dos astros se triplica, ¿cómo cambia la fuerza gravitatoria?',
            en: 'If the distance between two bodies triples, how does gravitational force change?',
          },
          [
            { es: 'Se divide por 9', en: 'It is divided by 9' },
            { es: 'Se divide por 3', en: 'It is divided by 3' },
            { es: 'Se multiplica por 3', en: 'It triples' },
            { es: 'No cambia', en: 'It stays unchanged' },
          ],
          0,
          {
            es: 'Es inversamente proporcional al cuadrado de la distancia: 1/3² = 1/9.',
            en: 'Gravity follows the inverse-square law: 1/3² = 1/9.',
          },
        ],
        [
          {
            es: 'Si un planeta tiene la misma masa que la Tierra pero el doble de radio, ¿cómo es su gravedad superficial?',
            en: 'If a planet has Earth’s mass but twice Earth’s radius, how does its surface gravity compare?',
          },
          [
            { es: 'Un cuarto de la terrestre', en: 'One quarter of Earth’s' },
            { es: 'El doble', en: 'Twice Earth’s' },
            { es: 'Igual', en: 'The same' },
            { es: 'Cuatro veces mayor', en: 'Four times greater' },
          ],
          0,
          {
            es: 'g = GM/R² ⇒ al duplicar R, g se divide por 4.',
            en: 'Since g = GM/R², doubling R divides g by 4.',
          },
        ],
        [
          {
            es: '¿De qué depende el período de caída libre en el vacío cerca de la superficie?',
            en: 'What does free-fall acceleration in vacuum near a planet’s surface depend on?',
          },
          [
            { es: 'De la gravedad g, NO de la masa del objeto que cae', en: 'On gravity g, NOT on the falling object’s mass' },
            { es: 'Solo de la masa del objeto', en: 'Only on the falling object’s mass' },
            { es: 'Del color del objeto', en: 'On the object’s color' },
            { es: 'De la forma del cronómetro', en: 'On the stopwatch shape' },
          ],
          0,
          {
            es: 'La masa m se cancela en m·a = G·M·m/R².',
            en: 'The falling mass m cancels out in m·a = G·M·m/R².',
          },
        ],
        [
          {
            es: '¿Qué ocurre con la fuerza gravitatoria si se duplica la masa de uno de los dos cuerpos?',
            en: 'What happens to gravitational force if one body’s mass is doubled?',
          },
          [
            { es: 'Se duplica', en: 'It doubles' },
            { es: 'Se cuadruplica', en: 'It quadruples' },
            { es: 'Se divide a la mitad', en: 'It halves' },
            { es: 'Se anula', en: 'It becomes zero' },
          ],
          0,
          {
            es: 'F es directamente proporcional al producto M·m.',
            en: 'Gravitational force is directly proportional to the product M·m.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-ae-02',
    { es: 'Bloque 2 · Aerodinámica y Propulsión', en: 'Unit 2 · Aerodynamics & Propulsion' },
    { es: 'Tema 2: Sustentación, Arrastre y Velocidades Cósmicas', en: 'Topic 2: Lift, Drag & Cosmic Velocities' },
    {
      es: 'Comprende cómo vuela un ala, el efecto de la atmósfera y cómo escapar de un planeta.',
      en: 'Understand how a wing generates lift, atmospheric drag, and how to escape a planet.',
    },
    'ballistics',
    [
      [
        'eso-ae-02-1',
        { es: 'Las 4 Fuerzas del Vuelo y Aerodinámica', en: 'The 4 Forces of Flight & Aerodynamics' },
        {
          es: 'Equilibra sustentación, peso, empuje y resistencia aerodinámica en aeronaves.',
          en: 'Balance lift, weight, thrust, and aerodynamic drag on an aircraft.',
        },
        [
          {
            es: 'En vuelo recto y nivelado a velocidad constante: Sustentación = Peso y Empuje = Arrastre.',
            en: 'In steady level flight: Lift = Weight and Thrust = Drag.',
          },
          {
            es: 'Arrastre aerodinámico: D = ½ · ρ · v² · C_d · A (crece con el cuadrado de la velocidad).',
            en: 'Aerodynamic drag: D = ½ · ρ · v² · C_d · A (scales with speed squared).',
          },
          {
            es: 'A mayor ángulo de ataque sube la sustentación hasta entrar en pérdida (stall).',
            en: 'Increasing angle of attack raises lift until reaching aerodynamic stall.',
          },
        ],
        [
          {
            es: 'Si un avión duplica su velocidad en el mismo aire, ¿por cuánto se multiplica la resistencia aerodinámica?',
            en: 'If an aircraft doubles its airspeed at constant air density, by what factor does drag increase?',
          },
          [
            {
              es: 'Como D ∝ v², al multiplicar v por 2, D se multiplica por 2² = 4.',
              en: 'Since D ∝ v², multiplying v by 2 multiplies D by 2² = 4.',
            },
          ],
          { es: 'Por 4 (×4)', en: 'By 4 (×4)' },
        ],
        'L = \\frac{1}{2} \\rho v^2 C_L A \\quad \\cdot \\quad D = \\frac{1}{2} \\rho v^2 C_d A',
        'ballistic_decomp',
        [
          { es: '¿Qué cuatro fuerzas actúan sobre un avión en vuelo?', en: 'Which four forces act on an aircraft in flight?' },
          [
            { es: 'Sustentación, Peso, Empuje y Resistencia (Arrastre)', en: 'Lift, Weight, Thrust, and Drag' },
            { es: 'Tensión, Voltaje, Empuje y Fricción', en: 'Voltage, Current, Thrust, and Friction' },
            { es: 'Gravedad, Magnetismo, Calor y Presión', en: 'Gravity, Magnetism, Heat, and Pressure' },
            { es: 'Inercia, Masa, Volumen y Tiempo', en: 'Inertia, Mass, Volume, and Time' },
          ],
          0,
          {
            es: 'Las 4 fuerzas aerodinámicas fundamentales equilibran el vuelo.',
            en: 'Those four aerodynamic and gravitational forces govern flight equilibrium.',
          },
        ],
        [
          { es: 'Si duplicas la velocidad de un vehículo, ¿cómo cambia la resistencia del aire?', en: 'If you double a vehicle’s speed, how does aerodynamic drag change?' },
          [
            { es: 'Se cuadruplica (×4)', en: 'It quadruples (×4)' },
            { es: 'Se duplica (×2)', en: 'It doubles (×2)' },
            { es: 'Se reduce a la mitad', en: 'It halves' },
            { es: 'No cambia', en: 'It does not change' },
          ],
          0,
          {
            es: 'El arrastre aerodinámico es proporcional a v².',
            en: 'Aerodynamic drag is proportional to v².',
          },
        ],
        [
          { es: '¿Qué sucede si un avión supera su ángulo de ataque crítico?', en: 'What happens if a wing exceeds its critical angle of attack?' },
          [
            { es: 'Entra en pérdida (stall) al desprenderse el flujo del ala', en: 'It stalls as airflow separates from the upper wing surface' },
            { es: 'Alcanza velocidad de escape', en: 'It reaches escape velocity' },
            { es: 'Aumenta infinitamente la sustentación', en: 'Lift rises infinitely' },
            { es: 'Se apaga la gravedad', en: 'Gravity turns off' },
          ],
          0,
          {
            es: 'El flujo se separa del extradós y la sustentación cae bruscamente.',
            en: 'Boundary-layer separation over the upper surface causes lift to drop abruptly.',
          },
        ],
        [
          { es: '¿Por qué los aviones comerciales vuelan a ~10–12 km de altitud?', en: 'Why do commercial airliners cruise at ~10–12 km altitude?' },
          [
            { es: 'Menor densidad del aire (ρ) reduce el arrastre y ahorra combustible', en: 'Lower air density (ρ) reduces drag and saves fuel' },
            { es: 'Porque no hay gravedad allí', en: 'Because there is zero gravity there' },
            { es: 'Para evitar la luz del Sol', en: 'To avoid sunlight' },
            { es: 'Porque las alas son más grandes arriba', en: 'Because wings grow larger at altitude' },
          ],
          0,
          {
            es: 'A menor densidad ρ, el arrastre disminuye para velocidades de crucero altas.',
            en: 'Lower air density ρ lowers drag at high true airspeeds.',
          },
        ],
      ],
      [
        'eso-ae-02-2',
        { es: 'Velocidad Orbital Circular y Velocidad de Escape', en: 'Circular Orbital Speed & Escape Velocity' },
        {
          es: 'Calcula la rapidez necesaria para orbitar un planeta o escapar definitivamente de su campo gravitatorio.',
          en: 'Compute the speed required to stay in circular orbit or escape a planet’s gravity well.',
        },
        [
          {
            es: 'Velocidad orbital circular: v_orb = √(GM / r).',
            en: 'Circular orbital velocity: v_orb = √(GM / r).',
          },
          {
            es: 'Velocidad de escape: v_esc = √(2GM / r) = √2 · v_orb.',
            en: 'Escape velocity: v_esc = √(2GM / r) = √2 · v_orb.',
          },
          {
            es: 'En la superficie terrestre: v_orb ≈ 7.9 km/s y v_esc ≈ 11.2 km/s.',
            en: 'At Earth’s surface radius: v_orb ≈ 7.9 km/s and v_esc ≈ 11.2 km/s.',
          },
        ],
        [
          {
            es: 'Un satélite orbita a v_orb = 7.5 km/s. ¿Qué velocidad necesitaría a esa altitud para escapar?',
            en: 'A satellite orbits at v_orb = 7.5 km/s. What speed at that altitude is needed to escape?',
          },
          ['v_esc = √2 · v_orb ≈ 1.414 × 7.5 ≈ 10.6 km/s'],
          '≈ 10.6 km/s',
        ],
        'v_{orb} = \\sqrt{\\frac{GM}{r}} \\quad \\cdot \\quad v_{esc} = \\sqrt{2}\\,v_{orb}',
        'gravity_compare',
        [
          {
            es: '¿Cuál es la relación exacta entre velocidad de escape y velocidad orbital circular al mismo radio?',
            en: 'What is the exact ratio between escape velocity and circular orbital speed at radius r?',
          },
          [
            { es: 'v_esc = √2 · v_orb', en: 'v_esc = √2 · v_orb' },
            { es: 'v_esc = 2 · v_orb', en: 'v_esc = 2 · v_orb' },
            { es: 'v_esc = v_orb / 2', en: 'v_esc = v_orb / 2' },
            { es: 'v_esc = v_orb²', en: 'v_esc = v_orb²' },
          ],
          0,
          { es: '√(2GM/r) = √2 · √(GM/r).', en: '√(2GM/r) = √2 · √(GM/r).' },
        ],
        [
          {
            es: '¿Aproximadamente cuál es la velocidad de escape desde la superficie terrestre?',
            en: 'Approximately what is the escape velocity from Earth’s surface?',
          },
          ['11.2 km/s', '1.1 km/s', '300 000 km/s', '9.8 m/s'],
          0,
          {
            es: 'Desde R_T ≈ 6371 km, v_esc ≈ 11.186 km/s.',
            en: 'From R_E ≈ 6,371 km, v_esc ≈ 11.186 km/s.',
          },
        ],
        [
          {
            es: '¿Depende la velocidad de escape de la masa de la nave espacial?',
            en: 'Does escape velocity depend on the mass of the spacecraft?',
          },
          [
            { es: 'No, solo depende de M del planeta y del radio r', en: 'No, it depends only on planet mass M and radius r' },
            { es: 'Sí, a mayor masa se necesita más velocidad', en: 'Yes, heavier spacecraft need higher speed' },
            { es: 'Sí, es inversamente proporcional a la masa de la nave', en: 'Yes, it is inversely proportional to spacecraft mass' },
            { es: 'Solo si la nave es metálica', en: 'Only if the spacecraft is metallic' },
          ],
          0,
          {
            es: 'En ½mv² = GMm/r la masa m de la nave se cancela.',
            en: 'In ½mv² = GMm/r, the spacecraft mass m cancels cleanly.',
          },
        ],
        [
          {
            es: '¿Por qué es más fácil despegar de la Luna que de la Tierra?',
            en: 'Why is launching off the Moon much easier than launching off Earth?',
          },
          [
            { es: 'Su velocidad de escape es solo ~2.38 km/s y no tiene atmósfera', en: 'Its escape speed is only ~2.38 km/s and it has no atmosphere' },
            { es: 'Porque la Luna gira más rápido', en: 'Because the Moon spins faster' },
            { es: 'Porque el aire lunar empuja hacia arriba', en: 'Because lunar air lifts rockets up' },
            { es: 'Porque el Sol está más cerca', en: 'Because the Sun is closer' },
          ],
          0,
          {
            es: 'Menor masa lunar y ausencia de arrastre atmosférico reducen drásticamente el Δv necesario.',
            en: 'Lower lunar mass and no atmospheric drag drastically cut the required Δv.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-ae-03',
    { es: 'Bloque 3 · Astrofísica Observacional', en: 'Unit 3 · Observational Astrophysics' },
    { es: 'Tema 3: Espectro Electromagnético y Evolución Estelar', en: 'Topic 3: Electromagnetic Spectrum & Stellar Evolution' },
    {
      es: 'Lee la luz de las estrellas para conocer su composición química, temperatura y ciclo de vida.',
      en: 'Read starlight to determine chemical composition, temperature, and stellar life cycles.',
    },
    'waves',
    [
      [
        'eso-ae-03-1',
        { es: 'Espectroscopia y Efecto Doppler Cósmico', en: 'Spectroscopy & Cosmic Doppler Shift' },
        {
          es: 'Las líneas espectrales revelan los elementos químicos de una estrella y su velocidad radial.',
          en: 'Spectral lines reveal a star’s chemical elements and radial velocity toward or away from us.',
        },
        [
          {
            es: 'Cada elemento emite y absorbe longitudes de onda únicas (huella atómica).',
            en: 'Each chemical element emits and absorbs unique wavelengths (an atomic fingerprint).',
          },
          {
            es: 'Corrimiento al rojo (redshift): la fuente se aleja y la longitud de onda se estira.',
            en: 'Redshift: a receding source stretches observed wavelengths toward the red.',
          },
          {
            es: 'Edwin Hubble descubrió que las galaxias lejanas se alejan más rápido: el universo se expande.',
            en: 'Edwin Hubble showed distant galaxies recede faster—proving the universe is expanding.',
          },
        ],
        [
          {
            es: 'El espectro de una galaxia muestra sus líneas desplazadas hacia longitudes de onda más largas.',
            en: 'A galaxy’s spectrum shows its absorption lines shifted to longer wavelengths.',
          },
          [
            {
              es: 'Longitud de onda mayor = corrimiento al rojo (redshift).',
              en: 'Longer wavelength = redshift.',
            },
            {
              es: 'La galaxia se está alejando de nosotros.',
              en: 'The galaxy is receding away from us.',
            },
          ],
          { es: 'Redshift: la galaxia se aleja', en: 'Redshift: the galaxy is receding' },
        ],
        'z = \\frac{\\Delta\\lambda}{\\lambda_0} \\quad \\cdot \\quad v \\approx H_0 d',
        'wave_phasor',
        [
          {
            es: '¿Qué indica el corrimiento al rojo (redshift) en el espectro de una galaxia?',
            en: 'What does redshift in a galaxy’s spectrum indicate?',
          },
          [
            { es: 'Que se aleja de nosotros', en: 'That it is moving away from us' },
            { es: 'Que se acerca rápidamente', en: 'That it is rapidly approaching' },
            { es: 'Que está hecha solo de hierro', en: 'That it is made purely of iron' },
            { es: 'Que se ha apagado', en: 'That it has burned out' },
          ],
          0,
          {
            es: 'El alargamiento de λ indica velocidad de recesión o expansión cosmológica.',
            en: 'Stretched wavelengths indicate recession velocity or cosmological space expansion.',
          },
        ],
        [
          {
            es: '¿Cómo sabemos que el Sol está compuesto mayoritariamente por hidrógeno y helio?',
            en: 'How do we know the Sun is mostly hydrogen and helium?',
          },
          [
            { es: 'Analizando las líneas de absorción en su espectro luminoso', en: 'By analyzing absorption lines in its light spectrum' },
            { es: 'Recogiendo muestras líquidas con cubos', en: 'By scooping liquid samples directly' },
            { es: 'Midiendo su sombra en la Luna', en: 'By measuring its shadow on the Moon' },
            { es: 'Escuchando sonido a través del vacío', en: 'By listening to sound across vacuum' },
          ],
          0,
          {
            es: 'La espectroscopia identifica cada elemento por sus transiciones electrónicas características.',
            en: 'Spectroscopy identifies elements through their unique electron energy transitions.',
          },
        ],
        [
          {
            es: '¿Qué energía alimenta el brillo del Sol durante miles de millones de años?',
            en: 'What energy source powers the Sun’s shine for billions of years?',
          },
          [
            { es: 'Fusión nuclear de hidrógeno en helio en su núcleo', en: 'Nuclear fusion of hydrogen into helium in its core' },
            { es: 'Combustión de carbón con oxígeno', en: 'Burning coal with oxygen' },
            { es: 'Fisión de uranio en la superficie', en: 'Uranium fission on the surface' },
            { es: 'Electricidad estática', en: 'Static electricity' },
          ],
          0,
          {
            es: 'La cadena protón-protón fusiona H en He convirtiendo masa en energía (E = mc²).',
            en: 'The proton-proton chain fuses H into He, converting mass defect into energy (E = mc²).',
          },
        ],
        [
          {
            es: '¿Qué demuestra la Ley de Hubble (v = H₀ · d)?',
            en: 'What does Hubble’s Law (v = H₀ · d) demonstrate?',
          },
          [
            { es: 'La expansión del universo a gran escala', en: 'The large-scale expansion of the universe' },
            { es: 'Que la Tierra es el centro inmóvil', en: 'That Earth sits motionless at the center' },
            { es: 'Que la velocidad de la luz varía cada día', en: 'That the speed of light changes daily' },
            { es: 'Que las órbitas son cuadradas', en: 'That orbits are square' },
          ],
          0,
          {
            es: 'Las galaxias más distantes presentan mayor velocidad de recesión.',
            en: 'More distant galaxies exhibit proportionally higher recession speeds.',
          },
        ],
      ],
      [
        'eso-ae-03-2',
        { es: 'Vida y Muerte de las Estrellas', en: 'Life & Death of Stars' },
        {
          es: 'Sigue el destino estelar según la masa inicial: enanas blancas, estrellas de neutrones y agujeros negros.',
          en: 'Trace stellar evolution by initial mass: white dwarfs, neutron stars, and black holes.',
        },
        [
          {
            es: 'Las estrellas tipo Sol evolucionan a gigante roja, nebulosa planetaria y enana blanca.',
            en: 'Sun-like stars evolve into a red giant, planetary nebula, and white dwarf.',
          },
          {
            es: 'Estrellas muy masivas (>8 M_☉) explotan como supernovas, creando elementos pesados.',
            en: 'Massive stars (>8 M_☉) explode as supernovae, forging heavy elements.',
          },
          {
            es: 'El núcleo remanente de una supernova puede formar una estrella de neutrones o un agujero negro.',
            en: 'A supernova’s collapsed core leaves behind a neutron star or black hole.',
          },
        ],
        [
          {
            es: '¿Cuál será el destino final del Sol dentro de unos 5000 millones de años?',
            en: 'What will be the Sun’s final evolutionary stage in about 5 billion years?',
          },
          [
            {
              es: 'Su masa es 1 M_☉ (< 8 M_☉): gigante roja → nebulosa planetaria → enana blanca.',
              en: 'Its mass is 1 M_☉ (< 8 M_☉): red giant → planetary nebula → white dwarf.',
            },
          ],
          { es: 'Gigante roja → Enana blanca', en: 'Red giant → White dwarf' },
        ],
        {
          es: 'M < 8 M_{\\odot} \\rightarrow \\text{Enana blanca} \\cdot M > 8 M_{\\odot} \\rightarrow \\text{Supernova}',
          en: 'M < 8 M_{\\odot} \\rightarrow \\text{White dwarf} \\cdot M > 8 M_{\\odot} \\rightarrow \\text{Supernova}',
        },
        'gravity_compare',
        [
          {
            es: '¿Qué propiedad determina principalmente cómo vivirá y morirá una estrella?',
            en: 'Which property primarily governs how a star lives and dies?',
          },
          [
            { es: 'Su masa inicial', en: 'Its initial mass' },
            { es: 'Su distancia a la Tierra', en: 'Its distance from Earth' },
            { es: 'El número de planetas que tiene', en: 'Its number of planets' },
            { es: 'Su nombre en el catálogo', en: 'Its catalog name' },
          ],
          0,
          {
            es: 'La masa fija la presión central, velocidad de fusión y destino final.',
            en: 'Initial mass dictates core pressure, fusion rate, and stellar remnant.',
          },
        ],
        [
          {
            es: '¿Dónde se forjan elementos pesados como el oro o el hierro del universo?',
            en: 'Where are heavy elements like iron and gold forged in the universe?',
          },
          [
            { es: 'En núcleos de estrellas masivas, supernovas y fusiones de estrellas de neutrones', en: 'Inside massive stars, supernovae, and neutron star mergers' },
            { es: 'En la atmósfera de la Tierra', en: 'In Earth’s atmosphere' },
            { es: 'En los anillos de Saturno', en: 'In Saturn’s rings' },
            { es: 'En los cometas helados', en: 'Inside icy comets' },
          ],
          0,
          {
            es: 'La nucleosíntesis estelar y explosiva sintetiza los elementos más pesados que el helio.',
            en: 'Stellar and explosive nucleosynthesis creates elements heavier than helium.',
          },
        ],
        [
          {
            es: '¿Qué es el horizonte de sucesos de un agujero negro?',
            en: 'What is the event horizon of a black hole?',
          },
          [
            { es: 'La frontera a partir de la cual ni la luz puede escapar', en: 'The boundary beyond which not even light can escape' },
            { es: 'Una superficie sólida de diamante', en: 'A solid diamond crust' },
            { es: 'La órbita de la Luna', en: 'The Moon’s orbit' },
            { es: 'El borde exterior de una galaxia', en: 'The outer edge of a galaxy' },
          ],
          0,
          {
            es: 'En el radio de Schwarzschild la velocidad de escape iguala a c.',
            en: 'At the Schwarzschild radius, the escape speed equals the speed of light c.',
          },
        ],
        [
          {
            es: '¿Qué estrellas consumen su combustible mucho más rápido y viven menos?',
            en: 'Which stars burn through their fuel fastest and have the shortest lifespans?',
          },
          [
            { es: 'Las estrellas azules muy masivas', en: 'Very massive blue stars' },
            { es: 'Las enanas rojas pequeñas', en: 'Small red dwarfs' },
            { es: 'Las enanas blancas', en: 'White dwarfs' },
            { es: 'Los planetas rocosos', en: 'Rocky planets' },
          ],
          0,
          {
            es: 'La luminosidad crece aproximadamente como M^3.5, agotando el núcleo en millones de años en vez de miles de millones.',
            en: 'Luminosity scales roughly as M^3.5, exhausting core hydrogen in millions rather than billions of years.',
          },
        ],
      ],
    ],
  ],
];

const AERO_BACH: TopicTuple[] = [
  [
    'bac-ae-01',
    { es: 'Bloque 1 · Mecánica Orbital', en: 'Unit 1 · Orbital Mechanics' },
    { es: 'Tema 1: Ecuación Vis-Viva y Órbitas de Transferencia de Hohmann', en: 'Topic 1: Vis-Viva Equation & Hohmann Transfer Orbits' },
    {
      es: 'Calcula la velocidad en cualquier punto de una elipse y diseña maniobras eficientes entre órbitas.',
      en: 'Compute speed at any point along an ellipse and design fuel-optimal orbital transfers.',
    },
    'ballistics',
    [
      [
        'bac-ae-01-1',
        { es: 'Ecuación Vis-Viva y Energía Orbital Específica', en: 'Vis-Viva Equation & Specific Orbital Energy' },
        {
          es: 'Relaciona radio instantáneo r, semieje mayor a y velocidad v en cualquier trayectoria kepleriana.',
          en: 'Relate instantaneous radius r, semi-major axis a, and velocity v on any Keplerian trajectory.',
        },
        [
          {
            es: 'Energía orbital específica: ε = v²/2 − μ/r = −μ / (2a), con μ = G·M.',
            en: 'Specific orbital energy: ε = v²/2 − μ/r = −μ / (2a), where μ = G·M.',
          },
          {
            es: 'Ecuación Vis-Viva: v² = μ · (2/r − 1/a).',
            en: 'Vis-Viva equation: v² = μ · (2/r − 1/a).',
          },
          {
            es: 'ε < 0: elipse; ε = 0: parábola (escape justo); ε > 0: hipérbola.',
            en: 'ε < 0: ellipse; ε = 0: parabola (exact escape); ε > 0: hyperbola.',
          },
        ],
        [
          {
            es: 'En una órbita circular r = a. Sustituye en Vis-Viva.',
            en: 'For a circular orbit r = a. Substitute into Vis-Viva.',
          },
          ['v² = μ (2/r − 1/r) = μ/r ⇒ v = √(μ/r)'],
          'v = √(μ/r)',
        ],
        'v^2 = \\mu \\left(\\frac{2}{r} - \\frac{1}{a}\\right) \\quad \\cdot \\quad \\varepsilon = -\\frac{\\mu}{2a}',
        'ballistic_decomp',
        [
          {
            es: 'Según la ecuación Vis-Viva, ¿qué signo tiene la energía orbital específica ε de una órbita cerrada (elíptica)?',
            en: 'By Vis-Viva, what is the sign of specific orbital energy ε for a closed elliptical orbit?',
          },
          [
            { es: 'Negativa (ε < 0)', en: 'Negative (ε < 0)' },
            { es: 'Positiva (ε > 0)', en: 'Positive (ε > 0)' },
            { es: 'Exactamente cero', en: 'Exactly zero' },
            { es: 'Imaginaria', en: 'Imaginary' },
          ],
          0,
          {
            es: 'Las órbitas ligadas tienen energía mecánica total negativa.',
            en: 'Gravitationally bound orbits have negative total specific mechanical energy.',
          },
        ],
        [
          {
            es: '¿Qué trayectoria corresponde a energía mecánica total exactamente cero (ε = 0)?',
            en: 'Which trajectory corresponds to zero total specific mechanical energy (ε = 0)?',
          },
          [
            { es: 'Parábola (velocidad exacta de escape)', en: 'Parabola (exact escape speed)' },
            { es: 'Circunferencia', en: 'Circle' },
            { es: 'Elipse de baja excentricidad', en: 'Low-eccentricity ellipse' },
            { es: 'Espiral cerrada', en: 'Closed spiral' },
          ],
          0,
          {
            es: 'Cuando v = v_esc, a → ∞ y ε = 0 (trayectoria parabólica).',
            en: 'When v = v_esc, semi-major axis a → ∞ and ε = 0 (parabolic escape).',
          },
        ],
        [
          {
            es: 'Si un satélite en órbita circular da un impulso prógrado (+Δv), ¿qué ocurre con el punto opuesto de la órbita?',
            en: 'If a satellite in a circular orbit fires prograde (+Δv), what happens to the opposite side of its orbit?',
          },
          [
            { es: 'Sube su altitud (se convierte en el nuevo apogeo)', en: 'Its altitude rises (becoming the new apogee)' },
            { es: 'Baja su altitud', en: 'Its altitude drops' },
            { es: 'Permanece exactamente igual', en: 'It stays exactly the same' },
            { es: 'Se detiene el satélite', en: 'The satellite stops' },
          ],
          0,
          {
            es: 'Aumentar v en un punto eleva el semieje mayor a y eleva el lado opuesto de la órbita.',
            en: 'Raising speed at one point increases semi-major axis a and boosts the opposite apsis.',
          },
        ],
        [
          {
            es: '¿Qué parámetro mide cuánto se aleja una elipse de ser un círculo perfecto?',
            en: 'Which orbital parameter measures how much an ellipse deviates from a perfect circle?',
          },
          [
            { es: 'La excentricidad (e)', en: 'Eccentricity (e)' },
            { es: 'La masa seca', en: 'Dry mass' },
            { es: 'El impulso específico', en: 'Specific impulse' },
            { es: 'El ángulo de guiñada', en: 'Yaw angle' },
          ],
          0,
          {
            es: 'e = 0 es circular; 0 < e < 1 es elíptica; e ≥ 1 es trayectoria de escape.',
            en: 'e = 0 is circular; 0 < e < 1 is elliptical; e ≥ 1 is an escape trajectory.',
          },
        ],
      ],
      [
        'bac-ae-01-2',
        { es: 'Transferencia de Hohmann y Órbita Geoestacionaria (GEO)', en: 'Hohmann Transfer & Geostationary Orbit (GEO)' },
        {
          es: 'Conecta dos órbitas circulares coplanares con el mínimo consumo de Δv usando dos encendidos.',
          en: 'Connect two coplanar circular orbits with minimal Δv using two impulsive burns.',
        },
        [
          {
            es: '1er encendido (Δv₁): pasa de la órbita baja r₁ a la elipse de transferencia con a_t = (r₁ + r₂)/2.',
            en: '1st burn (Δv₁): injects from low orbit r₁ onto transfer ellipse with a_t = (r₁ + r₂)/2.',
          },
          {
            es: '2º encendido (Δv₂) en el apogeo r₂: circulariza en la órbita alta.',
            en: '2nd burn (Δv₂) at apogee r₂: circularizes into the target high orbit.',
          },
          {
            es: 'La órbita GEO tiene período de 23 h 56 min a ~35 786 km de altitud sobre el ecuador.',
            en: 'GEO orbit has a 23 h 56 min period at ~35,786 km altitude above the equator.',
          },
        ],
        [
          {
            es: 'Una nave pasa de LEO (r₁ = 7000 km) a MEO (r₂ = 13 000 km). Halla el semieje mayor a_t de Hohmann.',
            en: 'A spacecraft transfers from LEO (r₁ = 7,000 km) to MEO (r₂ = 13,000 km). Find the Hohmann semi-major axis a_t.',
          },
          ['a_t = (r₁ + r₂) / 2 = (7000 + 13000) / 2 = 10 000 km'],
          'a_t = 10 000 km',
        ],
        'a_t = \\frac{r_1 + r_2}{2} \\quad \\cdot \\quad \\Delta v_{\\text{total}} = \\Delta v_1 + \\Delta v_2',
        'gravity_compare',
        [
          {
            es: '¿Cuántos encendidos principales usa una transferencia de Hohmann entre dos órbitas circulares?',
            en: 'How many main engine burns does a Hohmann transfer between two circular orbits use?',
          },
          [
            { es: '2 encendidos (en perigeo y apogeo)', en: '2 burns (at perigee and apogee)' },
            { es: '1 solo encendido', en: '1 single burn' },
            { es: '4 encendidos continuos', en: '4 continuous burns' },
            { es: '0 encendidos', en: '0 burns' },
          ],
          0,
          {
            es: 'El primero inyecta en la elipse de transferencia y el segundo circulariza en el destino.',
            en: 'The first enters the transfer ellipse and the second circularizes at the destination.',
          },
        ],
        [
          {
            es: '¿A qué altitud aproximada sobre la superficie terrestre se sitúa la órbita geoestacionaria (GEO)?',
            en: 'Approximately how high above Earth’s surface is the geostationary orbit (GEO)?',
          },
          ['~35 786 km', '~400 km', '~384 000 km', '~100 km'],
          0,
          {
            es: 'A r ≈ 42 164 km del centro (35 786 km de altitud), T iguala el día sidéreo.',
            en: 'At radius ~42,164 km (35,786 km altitude), orbital period matches one sidereal day.',
          },
        ],
        [
          {
            es: '¿Sobre qué plano debe situarse un satélite geoestacionario para permanecer fijo en el cielo?',
            en: 'In what orbital plane must a geostationary satellite sit to remain fixed overhead?',
          },
          [
            { es: 'Sobre el plano ecuatorial (inclinación 0°)', en: 'Equatorial plane (0° inclination)' },
            { es: 'Sobre los polos (inclinación 90°)', en: 'Polar plane (90° inclination)' },
            { es: 'A 45° de inclinación', en: '45° inclination' },
            { es: 'En cualquier inclinación', en: 'Any inclination' },
          ],
          0,
          {
            es: 'Solo con inclinación 0° y órbita circular permanece estacionario sobre un punto del ecuador.',
            en: 'Only 0° inclination and circular orbit keep the satellite stationary over one equatorial longitude.',
          },
        ],
        [
          {
            es: '¿Cuál es el tiempo de viaje en una transferencia de Hohmann?',
            en: 'What is the transfer flight time for a Hohmann maneuver?',
          },
          [
            { es: 'La mitad del período de la elipse de transferencia (T_t / 2)', en: 'Half the period of the transfer ellipse (T_t / 2)' },
            { es: 'Un período completo', en: 'One full orbital period' },
            { es: 'Exactamente 1 hora', en: 'Exactly 1 hour' },
            { es: 'Infinito', en: 'Infinite' },
          ],
          0,
          {
            es: 'La nave recorre media elipse desde el perigeo hasta el apogeo.',
            en: 'The spacecraft coasts half an ellipse from perigee to apogee.',
          },
        ],
      ],
    ],
  ],
  [
    'bac-ae-02',
    { es: 'Bloque 2 · Propulsión Espacial', en: 'Unit 2 · Space Propulsion' },
    { es: 'Tema 2: La Ecuación del Cohete de Tsiolkovski (Δv)', en: 'Topic 2: The Tsiolkovsky Rocket Equation (Δv)' },
    {
      es: 'Calcula el cambio de velocidad Δv disponible según el impulso específico I_sp y la relación de masas.',
      en: 'Compute available velocity change Δv from specific impulse I_sp and propellant mass ratio.',
    },
    'ballistics',
    [
      [
        'bac-ae-02-1',
        { es: 'Ecuación de Tsiolkovski e Impulso Específico (I_sp)', en: 'Tsiolkovsky Equation & Specific Impulse (I_sp)' },
        {
          es: 'La ecuación fundamental de la astronáutica explica por qué los cohetes son ~90% propelente.',
          en: 'Astronautics’ foundational equation explains why orbital rockets are ~90% propellant by mass.',
        },
        [
          {
            es: 'Δv = v_e · ln(m₀ / m_f) = I_sp · g₀ · ln(m₀ / m_f), con g₀ = 9.80665 m/s².',
            en: 'Δv = v_e · ln(m₀ / m_f) = I_sp · g₀ · ln(m₀ / m_f), with g₀ = 9.80665 m/s².',
          },
          {
            es: 'm₀ es la masa inicial (húmeda) y m_f la masa final (seca) al agotarse el propelente.',
            en: 'm₀ is initial (wet) mass and m_f is final (dry) mass after burnout.',
          },
          {
            es: 'I_sp (en segundos) mide la eficiencia del motor: RP-1/LOX ~310 s, LH₂/LOX ~450 s, iónico ~3000 s.',
            en: 'I_sp (seconds) measures engine efficiency: RP-1/LOX ~310 s, LH₂/LOX ~450 s, ion ~3000 s.',
          },
        ],
        [
          {
            es: 'Un cohete tiene I_sp = 320 s, m₀ = 100 t y m_f = 36.8 t (m₀/m_f ≈ e). Calcula Δv.',
            en: 'A rocket has I_sp = 320 s, m₀ = 100 t, and m_f = 36.8 t (m₀/m_f ≈ e). Calculate Δv.',
          },
          ['ln(e) = 1.', 'Δv ≈ 320 × 9.81 × 1 ≈ 3139 m/s.'],
          'Δv ≈ 3.14 km/s',
        ],
        '\\Delta v = I_{sp} \\cdot g_0 \\cdot \\ln\\left(\\frac{m_0}{m_f}\\right)',
        'ballistic_decomp',
        [
          {
            es: 'En Δv = I_sp · g₀ · ln(m₀ / m_f), ¿qué mide el impulso específico I_sp?',
            en: 'In Δv = I_sp · g₀ · ln(m₀ / m_f), what does specific impulse I_sp measure?',
          },
          [
            { es: 'La eficiencia con la que el motor convierte propelente en empuje', en: 'How efficiently an engine converts propellant mass into thrust' },
            { es: 'El peso del casco del cohete', en: 'The weight of the rocket hull' },
            { es: 'La altura máxima de la torre', en: 'The height of the launch tower' },
            { es: 'La temperatura del oxígeno', en: 'The temperature of liquid oxygen' },
          ],
          0,
          {
            es: 'Mayor I_sp implica mayor velocidad de escape v_e = I_sp · g₀ y menos propelente para un mismo Δv.',
            en: 'Higher I_sp means faster exhaust velocity v_e = I_sp · g₀ and less propellant for a given Δv.',
          },
        ],
        [
          {
            es: '¿Qué tipo de propulsión tiene mayor I_sp (aunque menor empuje instantáneo)?',
            en: 'Which propulsion type delivers the highest I_sp (though lower instantaneous thrust)?',
          },
          [
            { es: 'Propulsión eléctrica / iónica', en: 'Electric / ion propulsion' },
            { es: 'Cohete de pólvora sólida', en: 'Solid black-powder booster' },
            { es: 'Motor de pistón atmosférico', en: 'Piston propeller engine' },
            { es: 'Gas frío de nitrógeno', en: 'Cold nitrogen gas thruster' },
          ],
          0,
          {
            es: 'Los propulsores iónicos aceleran iones con campos eléctricos logrando I_sp > 3000 s.',
            en: 'Ion thrusters accelerate ions electrostatically, reaching I_sp > 3,000 s.',
          },
        ],
        [
          {
            es: '¿Por qué el Δv crece tan lentamente al añadir más combustible a una sola etapa?',
            en: 'Why does Δv grow so slowly when adding extra fuel to a single rocket stage?',
          },
          [
            { es: 'Por el crecimiento logarítmico ln(m₀ / m_f)', en: 'Because of logarithmic scaling ln(m₀ / m_f)' },
            { es: 'Porque la gravedad se duplica', en: 'Because gravity doubles' },
            { es: 'Porque el oxígeno pesa cero', en: 'Because oxygen has zero mass' },
            { es: 'Por un error de cálculo', en: 'Due to a rounding error' },
          ],
          0,
          {
            es: 'Añadir combustible añade masa que también hay que acelerar: la "tiranía de la ecuación del cohete".',
            en: 'Extra fuel adds mass that must itself be accelerated—“the tyranny of the rocket equation.”',
          },
        ],
        [
          {
            es: '¿Qué estrategia rompe el límite de una sola etapa para alcanzar órbita terrestre (~9.4 km/s Δv)?',
            en: 'What design overcomes single-stage limits to reach Earth orbit (~9.4 km/s Δv)?',
          },
          [
            { es: 'Usar cohetes multietapa', en: 'Using multistage rockets' },
            { es: 'Pintar el cohete de blanco', en: 'Painting the rocket white' },
            { es: 'Despegar de noche', en: 'Launching only at night' },
            { es: 'Reducir el I_sp', en: 'Lowering specific impulse' },
          ],
          0,
          {
            es: 'Soltar la masa estructural vacía de la 1ª etapa reinicia la relación de masas en la 2ª etapa.',
            en: 'Dropping empty first-stage tanks resets the mass ratio for upper stages.',
          },
        ],
      ],
      [
        'bac-ae-02-2',
        { es: 'Efecto Oberth y Asistencia Gravitatoria', en: 'Oberth Effect & Gravity Assist' },
        {
          es: 'Multiplica el aprovechamiento energético encendiendo motores a alta velocidad en el periapsis.',
          en: 'Maximize kinetic energy gained per unit propellant by firing deep in a gravity well at periapsis.',
        },
        [
          {
            es: 'Efecto Oberth: el mismo Δv aporta mucha más energía cinética ΔE = v·Δv + ½Δv² cuando v es grande.',
            en: 'Oberth effect: the same Δv yields much more kinetic energy Δε = v·Δv + ½Δv² when initial speed v is high.',
          },
          {
            es: 'Por eso las inyecciones interplanetarias se hacen en el punto más bajo y rápido de la órbita.',
            en: 'Thus interplanetary departure burns occur at the lowest, fastest point (periapsis).',
          },
          {
            es: 'Asistencia gravitatoria (slingshot): intercambia momento con un planeta en movimiento sin gastar propelente.',
            en: 'Gravity assist (slingshot): exchanges momentum with a moving planet without burning propellant.',
          },
        ],
        [
          {
            es: 'Una nave enciende Δv = 1 km/s cuando va a 10 km/s vs cuando va a 2 km/s. Compara Δ(½v²).',
            en: 'A spacecraft burns Δv = 1 km/s while moving at 10 km/s vs 2 km/s. Compare Δ(½v²).',
          },
          [
            { es: 'A 10 km/s: ½(11² − 10²) = 10.5 MJ/kg.', en: 'At 10 km/s: ½(11² − 10²) = 10.5 MJ/kg.' },
            { es: 'A 2 km/s: ½(3² − 2²) = 2.5 MJ/kg (4.2× menos).', en: 'At 2 km/s: ½(3² − 2²) = 2.5 MJ/kg (4.2× less).' },
          ],
          '10.5 MJ/kg vs 2.5 MJ/kg',
        ],
        '\\Delta\\varepsilon = v \\cdot \\Delta v + \\frac{1}{2}(\\Delta v)^2',
        'gravity_compare',
        [
          {
            es: '¿Dónde es más eficiente ejecutar un encendido de escape interplanetario según el efecto Oberth?',
            en: 'Where is an interplanetary escape burn most energy-efficient by the Oberth effect?',
          },
          [
            { es: 'En el perigeo (donde la velocidad orbital es máxima)', en: 'At perigee (where orbital speed is highest)' },
            { es: 'En el apogeo (donde es mínima)', en: 'At apogee (where speed is lowest)' },
            { es: 'En reposo absoluto', en: 'At complete rest' },
            { es: 'Es exactamente igual en cualquier punto', en: 'Equally efficient at any point' },
          ],
          0,
          {
            es: 'A mayor velocidad inicial v, el término v·Δv maximiza la energía cinética ganada.',
            en: 'Larger initial speed v maximizes the v·Δv specific kinetic energy gain.',
          },
        ],
        [
          {
            es: '¿De dónde obtiene energía extra una sonda espacial durante una asistencia gravitatoria en Júpiter?',
            en: 'Where does a probe gain extra heliocentric energy during a Jupiter gravity assist?',
          },
          [
            { es: 'De una fracción infinitesimal de la energía orbital de Júpiter', en: 'From a tiny fraction of Jupiter’s orbital momentum and energy' },
            { es: 'De crear energía de la nada', en: 'Creating energy out of nothing' },
            { es: 'Del rozamiento atmosférico', en: 'From atmospheric friction' },
            { es: 'De sus paneles solares', en: 'From its solar arrays' },
          ],
          0,
          {
            es: 'Conservación de energía y momento en el marco heliocéntrico: Júpiter cede una cantidad imperceptible de momento.',
            en: 'By energy and momentum conservation, Jupiter loses an imperceptible amount of orbital speed.',
          },
        ],
        [
          {
            es: '¿Por qué se lanzan casi todos los cohetes hacia el Este cerca del ecuador?',
            en: 'Why are most orbital rockets launched eastward near the equator?',
          },
          [
            { es: 'Para aprovechar la velocidad de rotación terrestre (~465 m/s en el ecuador)', en: 'To gain Earth’s rotational boost (~465 m/s at the equator)' },
            { es: 'Porque el viento sopla siempre al Este', en: 'Because winds always blow eastward' },
            { es: 'Para evitar la Luna', en: 'To avoid colliding with the Moon' },
            { es: 'Por una norma de pintura', en: 'For paint regulation reasons' },
          ],
          0,
          {
            es: 'La rotación de la Tierra regala casi 0.5 km/s de Δv gratuito hacia órbitas prógradas.',
            en: 'Earth’s spin gives nearly 0.5 km/s of free prograde Δv.',
          },
        ],
        [
          {
            es: '¿Qué es la ventana de lanzamiento hacia Marte?',
            en: 'What is a Mars launch window?',
          },
          [
            { es: 'El período en que Tierra y Marte tienen la alineación angular óptima (~cada 26 meses)', en: 'The period when Earth and Mars reach optimal orbital alignment (~every 26 months)' },
            { es: 'Una ventanilla del cohete', en: 'A cockpit window on the rocket' },
            { es: 'Cualquier día despejado sin nubes', en: 'Any clear day without clouds' },
            { es: 'Solo durante eclipses lunares', en: 'Only during lunar eclipses' },
          ],
          0,
          {
            es: 'El período sinódico Tierra-Marte es de ~780 días (~26 meses).',
            en: 'The Earth–Mars synodic period is ~780 days (~26 months).',
          },
        ],
      ],
    ],
  ],
  [
    'bac-ae-03',
    { es: 'Bloque 3 · Física de la Atmósfera y Reentrada', en: 'Unit 3 · Atmospheric Flight & Re-entry' },
    { es: 'Tema 3: Número de Mach, Flujo Supersónico y Escudos Térmicos', en: 'Topic 3: Mach Number, Supersonic Flow & Heat Shields' },
    {
      es: 'Estudia ondas de choque, calentamiento aerodinámico y perfiles de reentrada atmosférica.',
      en: 'Study shock waves, aerodynamic heating, and atmospheric re-entry thermal protection.',
    },
    'thermo',
    [
      [
        'bac-ae-03-1',
        { es: 'Número de Mach y Regímenes de Vuelo', en: 'Mach Number & Flight Regimes' },
        {
          es: 'Clasifica el vuelo en subsónico, transónico, supersónico e hipersónico respecto a la velocidad del sonido.',
          en: 'Classify subsonic, transonic, supersonic, and hypersonic flight relative to sound speed.',
        },
        [
          {
            es: 'Mach: M = v / a, donde la velocidad del sonido en gas ideal es a = √(γ·R_espec·T).',
            en: 'Mach number: M = v / a, where ideal-gas sound speed is a = √(γ·R_spec·T).',
          },
          {
            es: 'M < 0.8 subsónico; 0.8–1.2 transónico; > 1.2 supersónico; > 5 hipersónico.',
            en: 'M < 0.8 subsonic; 0.8–1.2 transonic; > 1.2 supersonic; > 5 hypersonic.',
          },
          {
            es: 'Al superar Mach 1 se forman ondas de choque que aumentan bruscamente presión y temperatura.',
            en: 'Above Mach 1, shock waves form, causing sharp jumps in pressure and temperature.',
          },
        ],
        [
          {
            es: 'Un caza vuela a 680 m/s donde la velocidad del sonido es 340 m/s. Calcula su Mach.',
            en: 'A jet flies at 680 m/s where the speed of sound is 340 m/s. Find its Mach number.',
          },
          ['M = 680 / 340 = 2.0 (Mach 2)'],
          'Mach 2.0',
        ],
        'M = \\frac{v}{a} \\quad \\cdot \\quad a = \\sqrt{\\gamma R T}',
        'wave_phasor',
        [
          {
            es: '¿De qué variable depende principalmente la velocidad del sonido en el aire?',
            en: 'What variable primarily determines the speed of sound in air?',
          },
          [
            { es: 'De la temperatura absoluta T', en: 'Absolute temperature T' },
            { es: 'Del color del avión', en: 'Aircraft paint color' },
            { es: 'De la humedad exclusivamente', en: 'Humidity alone' },
            { es: 'De la altitud independientemente de T', en: 'Altitude independently of T' },
          ],
          0,
          {
            es: 'En gas ideal a = √(γRT), proporcional a √T.',
            en: 'In an ideal gas, a = √(γRT), scaling with √T.',
          },
        ],
        [
          {
            es: '¿A partir de qué número de Mach suele clasificarse un flujo como hipersónico?',
            en: 'Above what Mach number is airflow generally classified as hypersonic?',
          },
          ['Mach > 5', 'Mach > 0.5', 'Mach > 1.1', 'Mach > 0.1'],
          0,
          {
            es: 'Por encima de Mach 5 dominan efectos térmicos y de disociación química del aire.',
            en: 'Above Mach 5, high-temperature gas chemistry and plasma effects dominate.',
          },
        ],
        [
          {
            es: '¿Qué ocurre con el ángulo del cono de Mach μ = arcsen(1/M) al aumentar la velocidad?',
            en: 'What happens to the Mach cone half-angle μ = arcsin(1/M) as speed increases?',
          },
          [
            { es: 'Se hace más estrecho (más agudo)', en: 'It becomes narrower (sharper)' },
            { es: 'Se abre a 180°', en: 'It widens to 180°' },
            { es: 'Permanece en 90°', en: 'It stays fixed at 90°' },
            { es: 'Desaparece por debajo de la Tierra', en: 'It disappears underground' },
          ],
          0,
          {
            es: 'A mayor M, 1/M disminuye y el cono se cierra hacia atrás.',
            en: 'As M increases, 1/M shrinks and the Mach cone sweeps back more sharply.',
          },
        ],
        [
          {
            es: '¿Para qué sirve una tobera convergente-divergente (de Laval) en un motor cohete?',
            en: 'What is the purpose of a converging-diverging (de Laval) rocket nozzle?',
          },
          [
            { es: 'Acelerar los gases de subsónico a supersónico pasando por Mach 1 en la garganta', en: 'Accelerate exhaust from subsonic to supersonic via Mach 1 at the throat' },
            { es: 'Frenar el escape a 0 m/s', en: 'Slow exhaust down to 0 m/s' },
            { es: 'Enfriar el combustible a hielo', en: 'Freeze propellant solid' },
            { es: 'Eliminar la presión de cámara', en: 'Eliminate chamber pressure' },
          ],
          0,
          {
            es: 'La garganta estrangula el flujo a M=1 y la campana divergente expande el gas a M > 1.',
            en: 'Flow chokes at Mach 1 in the throat and expands supersonically in the diverging bell.',
          },
        ],
      ],
      [
        'bac-ae-03-2',
        { es: 'Reentrada Atmosférica y Escudo Térmico', en: 'Atmospheric Re-entry & Heat Shields' },
        {
          es: 'Entiende por qué las cápsulas espaciales tienen morro romo para alejar la onda de choque y sobrevivir a >1600 °C.',
          en: 'Understand why space capsules use blunt bodies to detach the shock wave and survive >1600 °C plasma.',
        },
        [
          {
            es: 'Al reentrar a Mach 25, el calentamiento se debe sobre todo a la compresión adiabática del aire, no solo fricción.',
            en: 'During Mach 25 re-entry, extreme heat comes mainly from rapid air compression, not simple friction.',
          },
          {
            es: 'Una forma roma (blunt body) separa la onda de choque (bow shock) y disipa ~98% del calor en el aire.',
            en: 'A blunt-body shape detaches a bow shock, dumping ~98% of thermal energy into the surrounding air.',
          },
          {
            es: 'Escudos ablativos (ej. PICA) se vaporizan controladamente llevándose el calor.',
            en: 'Ablative heat shields (like PICA) char and vaporize cleanly to carry heat away.',
          },
        ],
        [
          {
            es: '¿Por qué las cápsulas Apolo, Soyuz y Dragon reentran con su base ancha y roma hacia delante?',
            en: 'Why do Apollo, Soyuz, and Dragon capsules re-enter wide blunt-end first?',
          },
          [
            {
              es: 'Una nariz roma genera una onda de choque separada que aleja el plasma ardiente del casco.',
              en: 'A blunt nose creates a detached bow shock that keeps superheated plasma off the hull.',
            },
          ],
          { es: 'Separa la onda de choque y disipa calor al aire', en: 'Detaches bow shock and dumps heat into air' },
        ],
        {
          es: 'v_{\\text{reentrada}} \\approx 7.8\\text{ km/s} \\quad \\cdot \\quad T_{\\text{plasma}} > 1600^{\\circ}\\text{C}',
          en: 'v_{\\text{re-entry}} \\approx 7.8\\text{ km/s} \\quad \\cdot \\quad T_{\\text{plasma}} > 1600^{\\circ}\\text{C}',
        },
        'gas_piston',
        [
          {
            es: '¿Cuál es la causa principal del calor extremo en una reentrada a Mach 25?',
            en: 'What is the primary cause of extreme heating during Mach 25 re-entry?',
          },
          [
            { es: 'La compresión violenta del aire delante del vehículo', en: 'Violent compression of air ahead of the vehicle' },
            { es: 'La fricción con nubes de lluvia', en: 'Friction with rainclouds' },
            { es: 'La luz reflejada por la Luna', en: 'Light reflected from the Moon' },
            { es: 'El calor del motor encendido', en: 'Heat from firing engines' },
          ],
          0,
          {
            es: 'Comprimir rápidamente el gas delante del escudo eleva su temperatura a miles de kelvin.',
            en: 'Compressing gas almost instantaneously in front of the shield heats it to thousands of kelvin.',
          },
        ],
        [
          {
            es: '¿Cómo protege un escudo térmico ablativo a una cápsula espacial?',
            en: 'How does an ablative heat shield protect a space capsule?',
          },
          [
            { es: 'Se carboniza y vaporiza lentamente absorbiendo y expulsando calor', en: 'It chars and vaporizes slowly, absorbing and blowing away heat' },
            { es: 'Se congela al contacto con el fuego', en: 'It freezes on contact with plasma' },
            { es: 'Refleja la gravedad', en: 'It reflects gravity' },
            { es: 'Acelera la cápsula a Mach 50', en: 'It accelerates the capsule to Mach 50' },
          ],
          0,
          {
            es: 'La pirólisis y ablación consumen gran entalpía y crean una capa gas fría protectora.',
            en: 'Pyrolysis and ablation absorb huge enthalpy and inject a cooler boundary gas layer.',
          },
        ],
        [
          {
            es: '¿Por qué se interrumpen brevemente las comunicaciones de radio (blackout) en una reentrada?',
            en: 'Why do radio communications temporarily drop out (blackout) during re-entry?',
          },
          [
            { es: 'El aire ionizado (plasma) rodea la nave y bloquea ondas de radio', en: 'Ionized air (plasma) envelops the craft and blocks radio waves' },
            { es: 'Se agotan las pilas', en: 'The batteries run out' },
            { es: 'El satélite se apaga de noche', en: 'Ground dishes turn off at night' },
            { es: 'La gravedad dobla las antenas', en: 'Gravity bends the antennas' },
          ],
          0,
          {
            es: 'El plasma denso de electrones libres refleja/absorbe las frecuencias de radio convencionales.',
            en: 'Dense free electrons in the plasma sheath reflect or absorb radio frequencies.',
          },
        ],
        [
          {
            es: '¿Qué sucede si el ángulo de reentrada es demasiado pronunciado (muy picado)?',
            en: 'What happens if the atmospheric re-entry angle is too steep?',
          },
          [
            { es: 'Sobrecarga extrema de fuerzas G y calor destructivo', en: 'Extreme G-loads and destructive thermal heating' },
            { es: 'La nave rebota al espacio', en: 'The craft skips safely into space' },
            { es: 'Aterriza suavemente sin paracaídas', en: 'It lands gently without parachutes' },
            { es: 'Entra en órbita geoestacionaria', en: 'It enters geostationary orbit' },
          ],
          0,
          {
            es: 'El corredor de reentrada es estrecho: muy plano rebota, muy picado destruye la cápsula.',
            en: 'The re-entry corridor is narrow: too shallow skips out; too steep overloads structure and heat shield.',
          },
        ],
      ],
    ],
  ],
];

const AERO_UNI: TopicTuple[] = [
  [
    'uni-ae-01',
    { es: 'Bloque 1 · Astrodinámica Avanzada', en: 'Unit 1 · Advanced Astrodynamics' },
    { es: 'Tema 1: Elementos Orbitales Clásicos, Perturbación J2 y Puntos de Lagrange', en: 'Topic 1: Classical Orbital Elements, J2 Perturbation & Lagrange Points' },
    {
      es: 'Describe órbitas 3D en el espacio inercial, diseña órbitas heliosíncronas y ubica telescopios en L2.',
      en: 'Specify 3D inertial orbits, design sun-synchronous orbits, and station telescopes at L2.',
    },
    'ballistics',
    [
      [
        'uni-ae-01-1',
        { es: 'Los 6 Elementos Keplerianos y Precesión Nodal J2', en: 'The 6 Keplerian Elements & J2 Nodal Precession' },
        {
          es: 'Especifica completamente una órbita 3D (a, e, i, Ω, ω, ν) y aprovecha el achatamiento terrestre.',
          en: 'Uniquely specify a 3D orbit (a, e, i, Ω, ω, ν) and harness Earth’s oblateness for SSO.',
        },
        [
          {
            es: 'Tamaño y forma: semieje mayor (a) y excentricidad (e).',
            en: 'Size & shape: semi-major axis (a) and eccentricity (e).',
          },
          {
            es: 'Orientación: inclinación (i), longitud del nodo ascendente (Ω) y argumento del perigeo (ω).',
            en: 'Orientation: inclination (i), RAAN (Ω), and argument of perigee (ω).',
          },
          {
            es: 'El término zonal J₂ del achatamiento terrestre hace precesar Ω, permitiendo órbitas heliosíncronas (SSO, i ≈ 98°).',
            en: 'Earth’s oblate J₂ harmonic causes Ω to precess, enabling sun-synchronous orbits (SSO, i ≈ 98°).',
          },
        ],
        [
          {
            es: '¿Para qué sirve que la precesión nodal iguale +0.9856°/día en una órbita heliosíncrona (SSO)?',
            en: 'Why must nodal precession equal +0.9856°/day in a sun-synchronous orbit (SSO)?',
          },
          [
            {
              es: '360° / 365.25 días ≈ 0.9856°/día: el plano orbital mantiene ángulo constante con el Sol todo el año.',
              en: '360° / 365.25 days ≈ 0.9856°/day: the orbit plane keeps a constant Sun angle all year.',
            },
          ],
          { es: 'Misma iluminación solar local cada día', en: 'Same local solar lighting every day' },
        ],
        '\\dot{\\Omega} = -\\frac{3}{2} n J_2 \\left(\\frac{R_E}{p}\\right)^2 \\cos(i)',
        'gravity_compare',
        [
          {
            es: '¿Cuántos elementos keplerianos definen de forma única el estado de un satélite en 3D?',
            en: 'How many classical Keplerian elements uniquely define a 3D satellite state?',
          },
          [
            { es: '6 elementos (a, e, i, Ω, ω, ν)', en: '6 elements (a, e, i, Ω, ω, ν)' },
            { es: '2 elementos', en: '2 elements' },
            { es: '3 elementos', en: '3 elements' },
            { es: '12 elementos', en: '12 elements' },
          ],
          0,
          {
            es: 'Equivalen a las 6 componentes de posición y velocidad (r, v) en 3D.',
            en: 'They correspond 1-to-1 to the 6 components of 3D position and velocity (r, v).',
          },
        ],
        [
          {
            es: '¿Qué causa la precesión nodal aprovechada en las órbitas heliosíncronas?',
            en: 'What causes the nodal precession harnessed in sun-synchronous orbits?',
          },
          [
            { es: 'El achatamiento ecuatorial de la Tierra (armónico J₂)', en: 'Earth’s equatorial bulge (J₂ zonal harmonic)' },
            { es: 'La presión de los vientos alisios', en: 'Trade wind pressure' },
            { es: 'El campo magnético del núcleo', en: 'Core geomagnetic field' },
            { es: 'El calor de los océanos', en: 'Ocean thermal radiation' },
          ],
          0,
          {
            es: 'El abultamiento ecuatorial ejerce un par gravitatorio sobre órbitas inclinadas.',
            en: 'Earth’s equatorial bulge exerts a steady gravitational torque on inclined orbits.',
          },
        ],
        [
          {
            es: '¿Qué inclinación típica tiene una órbita heliosíncrona baja (SSO)?',
            en: 'What is the typical inclination of a low-Earth sun-synchronous orbit (SSO)?',
          },
          [
            { es: 'Retrógrada cerca de 97°–99°', en: 'Slightly retrograde near 97°–99°' },
            { es: '0° ecuatorial', en: '0° equatorial' },
            { es: '45° exactos', en: 'Exactly 45°' },
            { es: '180°', en: '180°' },
          ],
          0,
          {
            es: 'Se requiere cos(i) < 0 (i > 90°) para que dΩ/dt sea positivo hacia el Este (+0.986°/día).',
            en: 'cos(i) < 0 (i > 90°) is required so Ω precesses eastward at +0.986°/day.',
          },
        ],
        [
          {
            es: '¿Qué elemento orbital indica la posición angular actual del satélite desde el perigeo?',
            en: 'Which orbital element gives the satellite’s current angle measured from perigee?',
          },
          [
            { es: 'Anomalía verdadera (ν)', en: 'True anomaly (ν)' },
            { es: 'Semieje mayor (a)', en: 'Semi-major axis (a)' },
            { es: 'Excentricidad (e)', en: 'Eccentricity (e)' },
            { es: 'Inclinación (i)', en: 'Inclination (i)' },
          ],
          0,
          {
            es: 'ν = 0° en el perigeo y ν = 180° en el apogeo.',
            en: 'ν = 0° at perigee and ν = 180° at apogee.',
          },
        ],
      ],
      [
        'uni-ae-01-2',
        { es: 'Problema de los Tres Cuerpos y Puntos de Lagrange (L1–L5)', en: 'Three-Body Problem & Lagrange Points (L1–L5)' },
        {
          es: 'Encuentra puntos de equilibrio en sistemas rotantes y comprende por qué James Webb orbita L2.',
          en: 'Locate rotating-frame equilibria and see why James Webb operates in a halo orbit around L2.',
        },
        [
          {
            es: 'En el problema circular restringido de 3 cuerpos (CR3BP) existen 5 puntos de equilibrio: L1–L5.',
            en: 'The circular restricted 3-body problem (CR3BP) yields 5 equilibrium points: L1–L5.',
          },
          {
            es: 'L1, L2 y L3 son colineales e inestables (requieren pequeñas correcciones periódicas).',
            en: 'L1, L2, and L3 are collinear and saddle-unstable (requiring periodic station-keeping).',
          },
          {
            es: 'L4 y L5 forman triángulos equiláteros y son estables si la razón de masas es pequeña (como asteroides troyanos).',
            en: 'L4 and L5 form equilateral triangles and are linearly stable for small mass ratios (housing Trojan asteroids).',
          },
        ],
        [
          {
            es: '¿Por qué el telescopio James Webb (JWST) se sitúa en una órbita de halo alrededor de Sol-Tierra L2?',
            en: 'Why does the James Webb Space Telescope (JWST) occupy a halo orbit around Sun–Earth L2?',
          },
          [
            {
              es: 'Mantiene Sol, Tierra y Luna en el mismo lado, permitiendo que su parasol bloquee todo calor e infrarrojo.',
              en: 'It keeps the Sun, Earth, and Moon on one side so its sunshield blocks all heat and infrared glare.',
            },
          ],
          { es: 'Bloqueo térmico continuo en L2 (~1.5 millones km)', en: 'Continuous thermal shielding at L2 (~1.5 million km)' },
        ],
        {
          es: 'L_1\\text{–}L_3\\text{ colineales} \\quad \\cdot \\quad L_4, L_5\\text{ triangulares}',
          en: 'L_1\\text{–}L_3\\text{ collinear} \\quad \\cdot \\quad L_4, L_5\\text{ triangular}',
        },
        'gravity_compare',
        [
          {
            es: '¿En qué punto de Lagrange Sol-Tierra orbita el telescopio espacial James Webb?',
            en: 'Around which Sun–Earth Lagrange point does the James Webb Space Telescope orbit?',
          },
          ['L2', 'L1', 'L3', 'L5'],
          0,
          {
            es: 'L2 está a ~1.5 millones de km detrás de la Tierra mirando hacia el espacio profundo.',
            en: 'L2 lies ~1.5 million km beyond Earth on the anti-Sun line, looking into deep space.',
          },
        ],
        [
          {
            es: '¿Cuáles de los 5 puntos de Lagrange pueden ser naturalmente estables en el sistema Sol-Júpiter?',
            en: 'Which of the 5 Lagrange points are naturally stable in the Sun–Jupiter system?',
          },
          [
            { es: 'L4 y L5', en: 'L4 and L5' },
            { es: 'L1 y L2', en: 'L1 and L2' },
            { es: 'L3 únicamente', en: 'L3 only' },
            { es: 'Todos son igualmente estables', en: 'All five are equally stable' },
          ],
          0,
          {
            es: 'L4 y L5 (a ±60°) atrapan los asteroides troyanos en equilibrio estable.',
            en: 'L4 and L5 (at ±60° ahead/behind Jupiter) trap Trojan asteroids in stable equilibrium.',
          },
        ],
        [
          {
            es: '¿Por qué JWST describe una órbita de halo alrededor de L2 en vez de quedarse quieto en el punto exacto?',
            en: 'Why does JWST fly a halo orbit around L2 instead of sitting strictly at the L2 point?',
          },
          [
            { es: 'Para evitar la sombra terrestre sobre sus paneles solares y facilitar comunicaciones', en: 'To avoid Earth’s shadow on its solar array and maintain clean radio geometry' },
            { es: 'Porque L2 es un cuerpo sólido', en: 'Because L2 is a solid asteroid' },
            { es: 'Para acercarse a Mercurio', en: 'To get closer to Mercury' },
            { es: 'Porque no tiene propulsores', en: 'Because it carries no thrusters' },
          ],
          0,
          {
            es: 'Una órbita halo mantiene luz solar constante para electricidad sin eclipses de la Tierra.',
            en: 'A halo orbit guarantees uninterrupted sunlight for solar power outside Earth’s umbra.',
          },
        ],
        [
          {
            es: '¿Qué punto de Lagrange es ideal para vigilar tormentas solares de forma ininterrumpida (como SOHO)?',
            en: 'Which Lagrange point is ideal for continuous solar-storm monitoring (like SOHO)?',
          },
          [
            { es: 'L1 (entre la Tierra y el Sol)', en: 'L1 (between Earth and the Sun)' },
            { es: 'L2 (detrás de la Tierra)', en: 'L2 (behind Earth)' },
            { es: 'L3 (detrás del Sol)', en: 'L3 (behind the Sun)' },
            { es: 'Ninguno', en: 'None of them' },
          ],
          0,
          {
            es: 'L1 ofrece vista continua del Sol y alerta anticipada del viento solar.',
            en: 'L1 has an unobstructed view of the Sun and gives early warning of solar wind.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-ae-02',
    { es: 'Bloque 2 · Dinámica de Vuelo, Propulsión y Aerodinámica', en: 'Unit 2 · Attitude Dynamics, Propulsion & Aerodynamics' },
    { es: 'Tema 2: Control de Actitud (ADCS), Propulsión Cohete y Aerodinámica', en: 'Topic 2: Attitude Control (ADCS), Rocket Propulsion & Aerodynamics' },
    {
      es: 'Estabiliza satélites con ruedas de reacción, compara ciclos de motores cohete y modela sustentación, resistencia, Mach y Reynolds.',
      en: 'Point spacecraft using reaction wheels, compare liquid rocket cycles, and model lift, drag, Mach, and Reynolds numbers.',
    },
    'balance',
    [
      [
        'uni-ae-02-1',
        { es: 'Control de Actitud (ADCS), Ruedas de Reacción y Cuaterniones', en: 'Attitude Control (ADCS), Reaction Wheels & Quaternions' },
        {
          es: 'Orienta satélites con precisión de segundos de arco sin bloqueo de cardán (gimbal lock).',
          en: 'Slews spacecraft to arcsecond precision without gimbal-lock singularities.',
        },
        [
          {
            es: 'Ruedas de reacción (Reaction Wheels): aceleran un volante interno para girar el satélite en sentido opuesto (L = cte).',
            en: 'Reaction wheels spin up an internal flywheel to rotate the spacecraft oppositely (conserving L).',
          },
          {
            es: 'Magnetorquers desaturan las ruedas apoyándose en el campo magnético terrestre.',
            en: 'Magnetorquers dump accumulated wheel momentum against Earth’s magnetic field.',
          },
          {
            es: 'Los cuaterniones unitarios (q₀, q₁, q₂, q₃) representan rotaciones 3D sin singularidades ni gimbal lock.',
            en: 'Unit quaternions (q₀, q₁, q₂, q₃) parametrize 3D rotations smoothly without gimbal lock.',
          },
        ],
        [
          {
            es: 'Si una rueda de reacción acelera en sentido horario, ¿hacia dónde gira el satélite?',
            en: 'If a reaction wheel spins up clockwise, which way does the spacecraft body rotate?',
          },
          [
            {
              es: 'Por conservación del momento angular total, el cuerpo del satélite gira en sentido antihorario.',
              en: 'By total angular momentum conservation, the spacecraft body rotates counterclockwise.',
            },
          ],
          { es: 'En sentido antihorario', en: 'Counterclockwise' },
        ],
        '\\tau_{ext} = \\frac{d\\mathbf{L}}{dt} = I\\dot{\\boldsymbol{\\omega}} + \\boldsymbol{\\omega} \\times (I\\boldsymbol{\\omega})',
        'torque_lever',
        [
          {
            es: '¿Por qué prefieren los sistemas aeroespaciales los cuaterniones a los ángulos de Euler?',
            en: 'Why do spacecraft ADCS systems prefer quaternions over Euler angles?',
          },
          [
            { es: 'Evitan el bloqueo de cardán (gimbal lock) y son más eficientes numéricamente', en: 'They avoid gimbal lock singularities and are numerically cleaner' },
            { es: 'Solo necesitan 1 número', en: 'They only need 1 scalar number' },
            { es: 'Eliminan la necesidad de sensores', en: 'They eliminate all attitude sensors' },
            { es: 'Solo funcionan en 2D', en: 'They only work in 2D' },
          ],
          0,
          {
            es: 'Los cuaterniones unitarios no sufren singularidades geométricas en ningún ángulo.',
            en: 'Unit quaternions have zero kinematic singularities at any orientation.',
          },
        ],
        [
          {
            es: '¿Qué principio físico permite girar un satélite en el vacío usando ruedas de reacción?',
            en: 'What physical law allows reaction wheels to rotate a spacecraft in vacuum?',
          },
          [
            { es: 'Conservación del momento angular', en: 'Conservation of angular momentum' },
            { es: 'Sustentación aerodinámica', en: 'Aerodynamic lift' },
            { es: 'Ley de Boyle', en: 'Boyle’s law' },
            { es: 'Fricción con el aire', en: 'Air drag' },
          ],
          0,
          {
            es: 'El par interno intercambia momento angular entre la rueda y el cuerpo del satélite.',
            en: 'Internal motor torque exchanges angular momentum between flywheel and spacecraft bus.',
          },
        ],
        [
          {
            es: '¿Qué sensor determina la orientación 3D de un satélite con mayor precisión (segundos de arco)?',
            en: 'Which sensor determines 3D spacecraft attitude to arcsecond precision?',
          },
          [
            { es: 'Seguidor de estrellas (Star Tracker)', en: 'Star Tracker' },
            { es: 'Barómetro de presión', en: 'Pressure barometer' },
            { es: 'Velocímetro de rueda', en: 'Wheel speedometer' },
            { es: 'Micrófono ultrasónico', en: 'Ultrasonic microphone' },
          ],
          0,
          {
            es: 'Compara campos estelares fotografiados contra un catálogo astronómico a bordo.',
            en: 'It matches imaged star fields against an onboard astrometric catalog.',
          },
        ],
        [
          {
            es: '¿Por qué necesitan desaturarse periódicamente las ruedas de reacción?',
            en: 'Why must reaction wheels be periodically desaturated (momentum-dumped)?',
          },
          [
            { es: 'Porque los pares externos acumulados las llevan cerca de su velocidad máxima de giro', en: 'Because accumulated disturbance torques push them toward max RPM' },
            { es: 'Porque pierden electricidad', en: 'Because they leak electrical charge' },
            { es: 'Porque se derriten en órbita', en: 'Because they melt in orbit' },
            { es: 'Porque el satélite pierde masa', en: 'Because the satellite loses dry mass' },
          ],
          0,
          {
            es: 'Magnetorquers o propulsores aplican un par externo para frenar la rueda manteniendo la orientación.',
            en: 'Magnetorquers or thrusters apply external torque to spin down the wheels while holding attitude.',
          },
        ],
      ],
      [
        'uni-ae-02-2',
        { es: 'Ciclos de Motores Cohete Líquidos y Relación de Expansión', en: 'Liquid Rocket Engine Cycles & Nozzle Expansion' },
        {
          es: 'Analiza motores de generador de gas, combustión escalonada (staged combustion) y adaptación de tobera.',
          en: 'Compare gas-generator vs staged-combustion cycles and optimal nozzle pressure matching.',
        },
        [
          {
            es: 'Empuje total: F = ṁ · v_e + (p_e − p_a) · A_e.',
            en: 'Total rocket thrust: F = ṁ · v_e + (p_e − p_a) · A_e.',
          },
          {
            es: 'El empuje máximo ocurre cuando la tobera está adaptada: p_e = p_a.',
            en: 'Peak nozzle efficiency occurs when exit pressure matches ambient: p_e = p_a.',
          },
          {
            es: 'El ciclo de combustión escalonada de flujo completo (ej. Raptor) quema todo el propelente en la cámara principal logrando máxima eficiencia.',
            en: 'Full-flow staged combustion (e.g. Raptor) routes all turbine exhaust into the main chamber for maximum efficiency.',
          },
        ],
        [
          {
            es: 'Un motor tiene ṁ = 200 kg/s, v_e = 3100 m/s y tobera adaptada (p_e = p_a). Calcula el empuje F.',
            en: 'An engine has ṁ = 200 kg/s, v_e = 3,100 m/s, and matched exit pressure (p_e = p_a). Find thrust F.',
          },
          ['F = 200 × 3100 = 620 000 N = 620 kN'],
          'F = 620 kN',
        ],
        'F = \\dot{m}\\,v_e + (p_e - p_a)\\,A_e',
        'gas_piston',
        [
          {
            es: '¿Cuándo se dice que una tobera cohete está perfectamente adaptada?',
            en: 'When is a rocket nozzle said to be ideally expanded (matched)?',
          },
          [
            { es: 'Cuando la presión de salida p_e iguala la presión ambiental p_a', en: 'When nozzle exit pressure p_e equals ambient pressure p_a' },
            { es: 'Cuando p_e = 0 siempre', en: 'When p_e = 0 at sea level' },
            { es: 'Cuando la velocidad es subsónica', en: 'When exhaust speed is subsonic' },
            { es: 'Cuando la cámara está fría', en: 'When the chamber is cold' },
          ],
          0,
          {
            es: 'En p_e = p_a el flujo no sufre pérdidas por sobreexpansión ni subexpansión.',
            en: 'At p_e = p_a there are neither overexpansion nor underexpansion thrust losses.',
          },
        ],
        [
          {
            es: '¿Por qué las toberas diseñadas para el vacío espacial son mucho más grandes y anchas que las de nivel del mar?',
            en: 'Why are vacuum-optimized rocket bells much wider than sea-level nozzles?',
          },
          [
            { es: 'Para lograr una alta relación de expansión sin separación de flujo en p_a = 0', en: 'To achieve a high area expansion ratio without flow separation at p_a = 0' },
            { es: 'Para guardar combustible extra dentro', en: 'To store extra fuel inside the bell' },
            { es: 'Para reducir el I_sp', en: 'To lower specific impulse' },
            { es: 'Para frenar al reentrar', en: 'To act as an airbrake' },
          ],
          0,
          {
            es: 'En vacío no hay presión exterior que colapse el chorro, permitiendo extraer más energía térmica.',
            en: 'Zero ambient backpressure prevents flow separation, extracting more thermal energy into exhaust velocity.',
          },
        ],
        [
          {
            es: '¿Qué ventaja tiene un ciclo de combustión escalonada cerrada frente a un ciclo de generador de gas abierto?',
            en: 'What advantage does closed staged combustion have over an open gas-generator cycle?',
          },
          [
            { es: 'No desperdicia el escape de las turbobombas: todo pasa por la cámara principal', en: 'Turbopump exhaust is not dumped overboard; all mass flows through the main chamber' },
            { es: 'No utiliza turbobombas', en: 'It needs no turbopumps' },
            { es: 'Funciona sin oxidante', en: 'It burns without oxidizer' },
            { es: 'Es siempre más simple mecánicamente', en: 'It is always mechanically simpler' },
          ],
          0,
          {
            es: 'Aprovechar el gas de las turbinas eleva la presión de cámara y el I_sp.',
            en: 'Burning turbine-drive gases in the main chamber boosts chamber pressure and delivered I_sp.',
          },
        ],
        [
          {
            es: 'Si un motor expulsa 100 kg/s a 3500 m/s en el vacío (p_a = 0, p_e ≈ 0), ¿qué empuje genera?',
            en: 'If an engine expels 100 kg/s at 3,500 m/s in vacuum (p_a = 0, p_e ≈ 0), what thrust does it generate?',
          },
          ['350 kN', '35 kN', '3.5 MN', '3500 N'],
          0,
          {
            es: 'F = 100 × 3500 = 350 000 N = 350 kN.',
            en: 'F = 100 × 3,500 = 350,000 N = 350 kN.',
          },
        ],
      ],
      [
        'uni-ae-02-3',
        {
          es: 'Aerodinámica: Sustentación, Resistencia, Mach y Reynolds',
          en: 'Aerodynamics: Lift, Drag, Mach & Reynolds Numbers',
        },
        {
          es: 'Calcula fuerzas aerodinámicas en perfiles alares, caracteriza el régimen viscoso con Reynolds y optimiza la eficiencia $L/D$.',
          en: 'Compute aerodynamic forces on airfoils, characterize viscous flow via Reynolds number, and optimize $L/D$ efficiency.',
        },
        [
          {
            es: 'Las fuerzas aerodinámicas escalan con la presión dinámica $q = \\frac{1}{2}\\rho v^2$: sustentación $L = q S C_L$ y resistencia $D = q S C_D$.',
            en: 'Aerodynamic forces scale with dynamic pressure $q = \\frac{1}{2}\\rho v^2$: lift $L = q S C_L$ and drag $D = q S C_D$.',
          },
          {
            es: 'El número de Reynolds $\\text{Re} = \\rho v c / \\mu$ compara inercia frente a viscosidad y gobierna la transición de capa límite laminar a turbulenta.',
            en: 'Reynolds number $\\text{Re} = \\rho v c / \\mu$ compares inertial to viscous forces and governs laminar-to-turbulent boundary-layer transition.',
          },
          {
            es: 'La polar aerodinámica $C_D = C_{D0} + \\frac{C_L^2}{\\pi e AR}$ separa la resistencia parásita de la inducida por vórtices de punta de ala.',
            en: 'The drag polar $C_D = C_{D0} + \\frac{C_L^2}{\\pi e AR}$ separates parasitic drag from lift-induced wingtip-vortex drag.',
          },
        ],
        [
          {
            es: 'Un ala de superficie $S = 20\\text{ m}^2$ vuela a $v = 100\\text{ m/s}$ en aire con $\\rho = 1.2\\text{ kg/m}^3$, $C_L = 0.5$ y $C_D = 0.04$. Halla $L$, $D$ y la fineza $L/D$.',
            en: 'A wing of area $S = 20\\text{ m}^2$ flies at $v = 100\\text{ m/s}$ in air with $\\rho = 1.2\\text{ kg/m}^3$, $C_L = 0.5$, and $C_D = 0.04$. Compute $L$, $D$, and $L/D$.',
          },
          [
            {
              es: 'Presión dinámica: $q = \\frac{1}{2}(1.2)(100^2) = 6000\\text{ Pa}$.',
              en: 'Dynamic pressure: $q = \\frac{1}{2}(1.2)(100^2) = 6{,}000\\text{ Pa}$.',
            },
            {
              es: '$L = 6000 \\cdot 20 \\cdot 0.5 = 60\\text{ kN}$ y $D = 6000 \\cdot 20 \\cdot 0.04 = 4.8\\text{ kN}$.',
              en: '$L = 6{,}000 \\cdot 20 \\cdot 0.5 = 60\\text{ kN}$ and $D = 6{,}000 \\cdot 20 \\cdot 0.04 = 4.8\\text{ kN}$.',
            },
            {
              es: 'Fineza aerodinámica: $L/D = C_L / C_D = 0.5 / 0.04 = 12.5$.',
              en: 'Lift-to-drag ratio: $L/D = C_L / C_D = 0.5 / 0.04 = 12.5$.',
            },
          ],
          { es: '$L = 60\\text{ kN},\\; D = 4.8\\text{ kN},\\; L/D = 12.5$', en: '$L = 60\\text{ kN},\\; D = 4.8\\text{ kN},\\; L/D = 12.5$' },
        ],
        {
          es: 'L = \\frac{1}{2}\\rho v^2 S C_L \\quad \\cdot \\quad D = \\frac{1}{2}\\rho v^2 S C_D \\quad \\cdot \\quad \\text{Re} = \\frac{\\rho v c}{\\mu}',
          en: 'L = \\frac{1}{2}\\rho v^2 S C_L \\quad \\cdot \\quad D = \\frac{1}{2}\\rho v^2 S C_D \\quad \\cdot \\quad \\text{Re} = \\frac{\\rho v c}{\\mu}',
        },
        'ballistic_decomp',
        [
          {
            es: '¿Qué relación física expresa el número adimensional de Reynolds $\\text{Re} = \\rho v c / \\mu$?',
            en: 'What physical ratio does the dimensionless Reynolds number $\\text{Re} = \\rho v c / \\mu$ express?',
          },
          [
            { es: 'Fuerzas de inercia frente a fuerzas viscosas', en: 'Inertial forces relative to viscous forces' },
            { es: 'Velocidad del avión frente a la velocidad de la luz', en: 'Aircraft speed relative to the speed of light' },
            { es: 'Peso del ala frente al empuje del motor', en: 'Wing weight relative to engine thrust' },
            { es: 'Temperatura exterior frente a la humedad', en: 'Ambient temperature relative to humidity' },
          ],
          0,
          {
            es: 'Valores altos de $\\text{Re}$ indican dominio inercial y capa límite turbulenta; valores bajos, flujo laminar viscoso.',
            en: 'High $\\text{Re}$ values indicate inertial dominance and turbulent boundary layers; low values indicate laminar viscous flow.',
          },
        ],
        [
          {
            es: 'Según la polar $C_D = C_{D0} + \\frac{C_L^2}{\\pi e AR}$, aumentar el alargamiento alar $AR = b^2/S$ (alas largas y estilizadas):',
            en: 'According to $C_D = C_{D0} + \\frac{C_L^2}{\\pi e AR}$, increasing wing aspect ratio $AR = b^2/S$ (long, slender wings):',
          },
          [
            { es: 'Aumenta la resistencia inducida', en: 'Increases induced drag' },
            { es: 'Reduce la resistencia inducida por vórtices de punta de ala', en: 'Reduces lift-induced drag from wingtip vortices' },
            { es: 'Elimina el número de Mach', en: 'Eliminates Mach number' },
            { es: 'Anula la sustentación $L$', en: 'Eliminates lift $L$' },
          ],
          1,
          {
            es: 'Por eso los planeadores de alto rendimiento tienen alas muy largas y estrechas ($AR$ elevado).',
            en: 'That is why high-performance gliders feature very long, narrow wings (high $AR$).',
          },
        ],
        [
          {
            es: 'Si un avión duplica su velocidad aerodinámica ($2v$) manteniendo densidad y ángulo de ataque constantes, la sustentación $L$:',
            en: 'If an aircraft doubles its airspeed ($2v$) at constant air density and angle of attack, lift $L$:',
          },
          [
            { es: 'Se cuadruplica ($\\times 4$)', en: 'Quadruples ($\\times 4$)' },
            { es: 'Se duplica ($\\times 2$)', en: 'Doubles ($\\times 2$)' },
            { es: 'Permanece igual', en: 'Remains unchanged' },
            { es: 'Se reduce a la mitad', en: 'Drops by half' },
          ],
          0,
          {
            es: 'La sustentación $L = \\frac{1}{2}\\rho v^2 S C_L$ crece con el cuadrado de la velocidad.',
            en: 'Lift $L = \\frac{1}{2}\\rho v^2 S C_L$ scales quadratically with airspeed.',
          },
        ],
        [
          {
            es: 'Un planeador con fineza aerodinámica $L/D = 25$ a $1\\text{ km}$ de altura en aire en calma puede planear como máximo:',
            en: 'A glider with lift-to-drag ratio $L/D = 25$ at $1\\text{ km}$ altitude in still air can glide a maximum distance of:',
          },
          [
            { es: '$5\\text{ km}$', en: '$5\\text{ km}$' },
            { es: '$12.5\\text{ km}$', en: '$12.5\\text{ km}$' },
            { es: '$25\\text{ km}$', en: '$25\\text{ km}$' },
            { es: '$100\\text{ km}$', en: '$100\\text{ km}$' },
          ],
          2,
          {
            es: 'En planeo estacionario, la relación distancia horizontal / altura perdida es igual a $L/D = 25 \\Rightarrow 25\\text{ km}$.',
            en: 'In steady glide, horizontal range per unit altitude lost equals $L/D = 25 \\Rightarrow 25\\text{ km}$.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-ae-03',
    { es: 'Bloque 3 · Relatividad y Cosmología', en: 'Unit 3 · Relativity & Cosmology' },
    { es: 'Tema 3: Dilatación Temporal en GPS y Ecuación de Friedmann', en: 'Topic 3: GPS Time Dilation & the Friedmann Equation' },
    {
      es: 'Aplica correcciones relativistas reales a satélites GPS y modela la expansión cósmica.',
      en: 'Apply special & general relativistic corrections to GPS clocks and model cosmic expansion.',
    },
    'waves',
    [
      [
        'uni-ae-03-1',
        { es: 'Relatividad Especial y General en el Sistema GPS', en: 'Special & General Relativity in GPS Satellites' },
        {
          es: 'Sin las correcciones de Einstein, el GPS acumularía más de 11 kilómetros de error cada día.',
          en: 'Without Einstein’s relativistic clock corrections, GPS would drift by over 11 km every day.',
        },
        [
          {
            es: 'Relatividad Especial: los satélites GPS van a ~3.87 km/s, por lo que sus relojes atrasan ~7 µs/día.',
            en: 'Special Relativity: GPS satellites move at ~3.87 km/s, slowing clocks by ~7 µs/day.',
          },
          {
            es: 'Relatividad General: al estar en un potencial gravitatorio más débil (20 200 km), adelantan ~45 µs/día.',
            en: 'General Relativity: weaker gravity at 20,200 km altitude speeds clocks up by ~45 µs/day.',
          },
          {
            es: 'Efecto neto: +38 µs/día; a velocidad de la luz c, 38 µs × c ≈ 11.4 km de deriva diaria si no se corrige.',
            en: 'Net offset: +38 µs/day; at light speed c, 38 µs × c ≈ 11.4 km daily drift if uncorrected.',
          },
        ],
        [
          {
            es: 'Calcula el error espacial diario si un reloj GPS se desvía +38 µs respecto a Tierra.',
            en: 'Calculate the daily ranging error if a GPS clock drifts by +38 µs relative to Earth.',
          },
          ['Δd = c · Δt = (3×10⁸ m/s) · (38×10⁻⁶ s) = 11 400 m = 11.4 km'],
          { es: '11.4 km/día', en: '11.4 km/day' },
        ],
        {
          es: '\\Delta t_{\\text{neto}} \\approx +45\\,\\mu\\text{s} - 7\\,\\mu\\text{s} = +38\\,\\mu\\text{s/día}',
          en: '\\Delta t_{\\text{net}} \\approx +45\\,\\mu\\text{s} - 7\\,\\mu\\text{s} = +38\\,\\mu\\text{s/day}',
        },
        'gravity_compare',
        [
          {
            es: '¿Cuál es el efecto relativista neto en los relojes de los satélites GPS respecto a la Tierra?',
            en: 'What is the net relativistic rate offset on GPS satellite clocks relative to ground clocks?',
          },
          [
            { es: 'Adelantan unos 38 microsegundos por día', en: 'They run fast by about 38 microseconds per day' },
            { es: 'Atrasa 1 hora por día', en: 'They lag by 1 hour per day' },
            { es: 'No existe ningún efecto medible', en: 'There is no measurable effect' },
            { es: 'Se detienen en órbita', en: 'They stop ticking in orbit' },
          ],
          0,
          {
            es: 'La Relatividad General (+45 µs/día) domina sobre la Especial (−7 µs/día).',
            en: 'General Relativity (+45 µs/day) outweighs Special Relativity (−7 µs/day).',
          },
        ],
        [
          {
            es: '¿Qué ocurriría con la precisión del GPS en un solo día sin correcciones relativistas?',
            en: 'What would happen to GPS positioning accuracy in a single day without relativity corrections?',
          },
          [
            { es: 'Se acumularía un error de más de 10 km', en: 'Position errors would grow by over 10 km' },
            { es: 'Solo fallaría 1 milímetro', en: 'It would drift by only 1 mm' },
            { es: 'Mejoraría la batería', en: 'Battery life would improve' },
            { es: 'No afectaría en nada', en: 'Nothing would be affected' },
          ],
          0,
          {
            es: '38 µs multiplicado por c equivale a ~11.4 km de error de posicionamiento cada día.',
            en: '38 µs multiplied by the speed of light c equals ~11.4 km of range error daily.',
          },
        ],
        [
          {
            es: 'Según la Relatividad General, ¿dónde corre más despacio el tiempo?',
            en: 'According to General Relativity, where does time tick more slowly?',
          },
          [
            { es: 'Más cerca de una masa grande (pozo gravitatorio más profundo)', en: 'Closer to a massive body (deeper gravitational well)' },
            { es: 'En el espacio intergaláctico vacío', en: 'In empty intergalactic space' },
            { es: 'A mayor altitud orbital', en: 'At higher orbital altitude' },
            { es: 'El tiempo es absoluto en todo el universo', en: 'Time flows identically everywhere' },
          ],
          0,
          {
            es: 'La dilatación gravitatoria ralentiza los relojes en campos gravitatorios más intensos.',
            en: 'Gravitational time dilation slows clocks in stronger gravitational potentials.',
          },
        ],
        [
          {
            es: '¿Cuál es el factor de Lorentz γ de una nave que viaja a 0.6c?',
            en: 'What is the Lorentz factor γ of a spacecraft traveling at 0.6c?',
          },
          ['1.25', '0.60', '2.00', '1.00'],
          0,
          {
            es: 'γ = 1 / √(1 − 0.6²) = 1 / √0.64 = 1 / 0.8 = 1.25.',
            en: 'γ = 1 / √(1 − 0.6²) = 1 / √0.64 = 1 / 0.8 = 1.25.',
          },
        ],
      ],
      [
        'uni-ae-03-2',
        { es: 'Radiación de Fondo de Microondas (CMB) y Materia Oscura', en: 'Cosmic Microwave Background (CMB) & Dark Matter' },
        {
          es: 'Analiza las evidencias observacionales de la cosmología moderna ΛCDM.',
          en: 'Examine key observational pillars of modern ΛCDM cosmology.',
        },
        [
          {
            es: 'El CMB es el eco térmico del universo temprano (T ≈ 2.725 K), un cuerpo negro casi perfecto.',
            en: 'The CMB is the thermal afterglow of the early universe (T ≈ 2.725 K), a near-perfect blackbody.',
          },
          {
            es: 'Las curvas de rotación planas de galaxias espirales revelan halos de materia oscura no bariónica.',
            en: 'Flat spiral-galaxy rotation curves reveal massive halos of non-baryonic dark matter.',
          },
          {
            es: 'La energía oscura (Λ) impulsa la expansión acelerada observada mediante supernovas tipo Ia.',
            en: 'Dark energy (Λ) drives accelerated cosmic expansion observed via Type Ia supernovae.',
          },
        ],
        [
          {
            es: 'En una galaxia espiral, v(r) permanece constante a radios grandes en vez de caer como 1/√r. ¿Qué implica?',
            en: 'In a spiral galaxy, orbital speed v(r) stays flat at large radii instead of falling as 1/√r. What does this imply?',
          },
          [
            {
              es: 'M(r) ∝ r·v² crece linealmente con el radio ⇒ existe un halo masivo invisible (materia oscura).',
              en: 'Enclosed mass M(r) ∝ r·v² grows with radius ⇒ an unseen massive dark-matter halo surrounds the disk.',
            },
          ],
          { es: 'Presencia de halo de materia oscura', en: 'Presence of a dark-matter halo' },
        ],
        'H^2 = \\frac{8\\pi G}{3}\\rho - \\frac{k c^2}{a^2} + \\frac{\\Lambda c^2}{3}',
        'wave_phasor',
        [
          {
            es: '¿Cuál es la temperatura actual aproximada del Fondo Cósmico de Microondas (CMB)?',
            en: 'What is the approximate present temperature of the Cosmic Microwave Background (CMB)?',
          },
          ['2.725 K', '300 K', '5800 K', '0 K'],
          0,
          {
            es: 'El universo se ha enfriado por expansión hasta una radiación de cuerpo negro a 2.725 K.',
            en: 'Cosmic expansion has redshifted the primeval fireball down to a 2.725 K blackbody.',
          },
        ],
        [
          {
            es: '¿Qué observación astronómica proporcionó evidencia clave de la materia oscura en galaxias?',
            en: 'Which astronomical observation provided key evidence for dark matter in galaxies?',
          },
          [
            { es: 'Curvas de rotación galáctica planas a grandes radios', en: 'Flat galactic rotation curves at large radii' },
            { es: 'Las fases de Venus', en: 'The phases of Venus' },
            { es: 'Las mareas oceánicas terrestres', en: 'Ocean tides on Earth' },
            { es: 'El color azul del cielo', en: 'Earth’s blue daytime sky' },
          ],
          0,
          {
            es: 'Las estrellas exteriores giran demasiado rápido para la masa luminosa visible.',
            en: 'Outer stars orbit far too fast to be bound by visible luminous matter alone.',
          },
        ],
        [
          {
            es: '¿Qué fenómeno explica la energía oscura en el modelo ΛCDM?',
            en: 'What phenomenon does dark energy explain in the ΛCDM model?',
          },
          [
            { es: 'La aceleración de la expansión del universo', en: 'The accelerating expansion of the universe' },
            { es: 'La rotación de la Luna', en: 'The Moon’s synchronous rotation' },
            { es: 'El brillo de las auroras boreales', en: 'The glow of auroras' },
            { es: 'La formación de anillos en Saturno', en: 'Saturn’s ring formation' },
          ],
          0,
          {
            es: 'La constante cosmológica Λ actúa con presión negativa acelerando la expansión.',
            en: 'Cosmological constant Λ acts with negative pressure, accelerating cosmic expansion.',
          },
        ],
        [
          {
            es: '¿Qué porcentaje aproximado del contenido masa-energía del universo es materia ordinaria (bariónica)?',
            en: 'Roughly what fraction of the universe’s total mass-energy budget is ordinary baryonic matter?',
          },
          ['~5%', '~95%', '~50%', '~75%'],
          0,
          {
            es: 'Aproximadamente ~5% bariónica, ~27% materia oscura y ~68% energía oscura.',
            en: 'Roughly ~5% ordinary matter, ~27% dark matter, and ~68% dark energy.',
          },
        ],
      ],
    ],
  ],
];

export function getAerospaceCoursesByLevel(lang: LanguageCode = 'es'): Record<AcademicLevelId, SubjectCourse> {
  const title = lang === 'en' ? 'Astronomy & Aerospace' : 'Astronomía y Aeroespacial';
  return {
    primaria: {
      id: 'aerospace',
      levelId: 'primaria',
      title,
      tagline:
        lang === 'en'
          ? 'Solar System, Moon phases, rockets, satellites, and stars.'
          : 'Sistema Solar, fases lunares, cohetes, satélites y estrellas.',
      accent: 'rose',
      isBilingual: true,
      branches: buildTopicsFromTuples('primaria', 'aerospace', AERO_PRI, 'NASA Space Place / Kinetia Aero', lang),
    },
    secundaria: {
      id: 'aerospace',
      levelId: 'secundaria',
      title,
      tagline:
        lang === 'en'
          ? "Kepler's laws, universal gravitation, aerodynamics, escape speed & astrophysics."
          : 'Leyes de Kepler, gravitación, aerodinámica, escape y astrofísica.',
      accent: 'rose',
      isBilingual: true,
      branches: buildTopicsFromTuples('secundaria', 'aerospace', AERO_ESO, 'ESA / Kinetia Aero', lang),
    },
    bachillerato: {
      id: 'aerospace',
      levelId: 'bachillerato',
      title,
      tagline:
        lang === 'en'
          ? 'Vis-Viva, Hohmann transfers, Tsiolkovsky Δv equation, Mach & re-entry.'
          : 'Vis-Viva, Hohmann, ecuación de Tsiolkovski Δv, Mach y reentrada.',
      accent: 'rose',
      isBilingual: true,
      branches: buildTopicsFromTuples('bachillerato', 'aerospace', AERO_BACH, 'DeltaV Labs · Astrodynamics', lang),
    },
    universidad: {
      id: 'aerospace',
      levelId: 'universidad',
      title,
      tagline:
        lang === 'en'
          ? 'Orbital elements & J2, Lagrange points, ADCS, rocket cycles, aerodynamics & GPS relativity.'
          : 'Elementos orbitales J2, Lagrange, ADCS, ciclos cohete, aerodinámica y relatividad GPS.',
      accent: 'rose',
      isBilingual: true,
      branches: buildTopicsFromTuples('universidad', 'aerospace', AERO_UNI, 'MIT 16.07 / DeltaV Labs', lang),
    },
  };
}

export const AEROSPACE_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getAerospaceCoursesByLevel('es');
