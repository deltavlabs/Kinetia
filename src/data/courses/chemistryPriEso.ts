import type { TopicTuple } from '../syllabusBuilder';

export const CHEMISTRY_PRI: TopicTuple[] = [
  [
    'pri-c-01',
    { es: 'Materia y Átomos', en: 'Matter & Atoms' },
    {
      es: 'Tema 1: ¿De Qué Está Hecho Todo? Materia y Átomos',
      en: 'Topic 1: What Is Everything Made Of? Matter & Atoms',
    },
    {
      es: 'Átomos como piezas de LEGO diminutas, moléculas cotidianas y propiedades de los materiales.',
      en: 'Atoms as tiny LEGO-like building blocks, everyday molecules, and material properties.',
    },
    'chemistry',
    [
      [
        'pri-c-01-1',
        {
          es: 'Los Átomos: Las Piezas Diminutas del Universo',
          en: 'Atoms: The Tiny Building Blocks of the Universe',
        },
        {
          es: 'Todo lo que tocas —agua, aire, tu cuerpo— está construido con átomos invisibles.',
          en: 'Everything you touch—water, air, your own body—is built from invisible atoms.',
        },
        [
          {
            es: 'Un átomo es tan pequeño que millones caben en la punta de un alfiler.',
            en: 'An atom is so small that millions fit on the tip of a pin.',
          },
          {
            es: 'Cuando varios átomos se unen forman una molécula, como el agua (H₂O).',
            en: 'When several atoms join together, they form a molecule, such as water (H₂O).',
          },
          {
            es: 'Diferentes combinaciones de los mismos átomos crean sustancias completamente distintas.',
            en: 'Different combinations of the same atoms create completely different substances.',
          },
        ],
        [
          {
            es: '¿Qué átomos forman una molécula de agua (H₂O)?',
            en: 'Which atoms make up one molecule of water (H₂O)?',
          },
          [
            {
              es: 'La fórmula H₂O indica 2 átomos de hidrógeno (H) y 1 átomo de oxígeno (O).',
              en: 'The formula H₂O indicates 2 hydrogen atoms (H) and 1 oxygen atom (O).',
            },
          ],
          {
            es: '2 átomos de Hidrógeno y 1 de Oxígeno',
            en: '2 Hydrogen atoms and 1 Oxygen atom',
          },
        ],
        {
          es: '\\mathrm{H_2O} = 2\\,\\text{Hidrógenos} + 1\\,\\text{Oxígeno}',
          en: '\\mathrm{H_2O} = 2\\,\\text{Hydrogens} + 1\\,\\text{Oxygen}',
        },
        'atom_builder',
        [
          {
            es: '¿Cómo se llama la pieza diminuta fundamental que forma toda la materia?',
            en: 'What is the tiny fundamental building block that makes up all matter?',
          },
          [
            { es: 'Átomo', en: 'Atom' },
            { es: 'Ladrillo', en: 'Brick' },
            { es: 'Grano de arena', en: 'Grain of sand' },
          ],
          0,
          {
            es: 'Los átomos son los bloques básicos de todo lo que existe.',
            en: 'Atoms are the basic building blocks of everything that exists.',
          },
        ],
        [
          {
            es: 'En la fórmula del agua H₂O, ¿cuántos átomos hay en total en una molécula?',
            en: 'In the water formula H₂O, how many atoms are there in total in one molecule?',
          },
          [{ es: '2', en: '2' }, { es: '3', en: '3' }, { es: '4', en: '4' }],
          1,
          {
            es: 'Dos de hidrógeno más uno de oxígeno = 3 átomos.',
            en: 'Two hydrogen plus one oxygen = 3 atoms.',
          },
        ],
      ],
      [
        'pri-c-01-2',
        {
          es: 'Masa y Volumen de los Objetos',
          en: 'Mass & Volume of Objects',
        },
        {
          es: 'Aprende a medir cuánta materia tiene algo (balanza) y cuánto espacio ocupa (probeta).',
          en: 'Learn to measure how much matter an object has (scale) and how much space it takes up (graduated cylinder).',
        },
        [
          {
            es: 'La masa se mide con una balanza en gramos (g) o kilogramos (kg).',
            en: 'Mass is measured with a scale in grams (g) or kilograms (kg).',
          },
          {
            es: 'El volumen es el espacio que ocupa un objeto (litros, mililitros).',
            en: 'Volume is the amount of space an object occupies (liters, milliliters).',
          },
          {
            es: 'Un globo grande tiene mucho volumen pero muy poca masa; una piedra pequeña al revés.',
            en: 'A large balloon has a lot of volume but very little mass; a small stone is the opposite.',
          },
        ],
        [
          {
            es: '¿Qué pesa más: 1 kg de hierro o 1 kg de plumas?',
            en: 'Which weighs more: 1 kg of iron or 1 kg of feathers?',
          },
          [
            {
              es: 'Ambos tienen exactamente 1 kg de masa, aunque las plumas ocupan mucho más volumen.',
              en: 'Both have exactly 1 kg of mass, even though the feathers take up much more volume.',
            },
          ],
          {
            es: 'Pesan exactamente lo mismo (1 kg)',
            en: 'They weigh the exact same (1 kg)',
          },
        ],
        {
          es: '\\text{Balanza} \\rightarrow \\text{Masa (g, kg)} \\;;\\; \\text{Probeta} \\rightarrow \\text{Volumen (mL, L)}',
          en: '\\text{Scale} \\rightarrow \\text{Mass (g, kg)} \\;;\\; \\text{Cylinder} \\rightarrow \\text{Volume (mL, L)}',
        },
        'gas_piston',
        [
          {
            es: '¿Qué instrumento usamos para medir la masa de una manzana?',
            en: 'Which instrument do we use to measure the mass of an apple?',
          },
          [
            { es: 'Una balanza', en: 'A scale' },
            { es: 'Una regla', en: 'A ruler' },
            { es: 'Un termómetro', en: 'A thermometer' },
          ],
          0,
          {
            es: 'La balanza compara masas directamente.',
            en: 'A balance scale compares masses directly.',
          },
        ],
        [
          {
            es: 'El aire dentro de un balón inflado, ¿tiene masa y ocupa volumen?',
            en: 'Does the air inside an inflated ball have mass and take up volume?',
          },
          [
            { es: 'Sí, el aire es materia gaseosa', en: 'Yes, air is gaseous matter' },
            { es: 'No, el aire es nada', en: 'No, air is nothing' },
            { es: 'Solo ocupa volumen', en: 'It only takes up volume' },
          ],
          0,
          {
            es: 'Un balón inflado pesa ligeramente más que uno vacío.',
            en: 'An inflated ball weighs slightly more than a deflated one.',
          },
        ],
      ],
      [
        'pri-c-01-3',
        { es: 'Propiedades de los Materiales', en: 'Properties of Materials' },
        {
          es: 'Dureza, elasticidad, impermeabilidad y reciclaje responsable.',
          en: 'Hardness, elasticity, waterproofing, and responsible recycling.',
        },
        [
          {
            es: 'Un elástico recupera su forma al soltarlo; la plastilina se queda deformada.',
            en: 'A rubber band snaps back to shape when released; modeling clay stays deformed.',
          },
          {
            es: 'Materiales impermeables (goma, vidrio) no dejan pasar el agua.',
            en: 'Waterproof materials (rubber, glass) do not let water pass through.',
          },
          {
            es: 'Reciclar papel, vidrio y plástico ahorra materias primas y energía.',
            en: 'Recycling paper, glass, and plastic saves raw materials and energy.',
          },
        ],
        [
          {
            es: '¿Por qué los paraguas se fabrican con tela sintética impermeable y no con papel?',
            en: 'Why are umbrellas made of waterproof synthetic fabric instead of paper?',
          },
          [
            {
              es: 'Porque el material impermeable repele el agua sin empaparse ni romperse.',
              en: 'Because waterproof material repels water without soaking through or tearing.',
            },
          ],
          {
            es: 'Por impermeabilidad y resistencia al agua',
            en: 'For waterproofing and water resistance',
          },
        ],
        {
          es: '\\text{Material adecuado} \\iff \\text{Propiedad útil para la tarea}',
          en: '\\text{Right material} \\iff \\text{Useful property for the job}',
        },
        'atom_builder',
        [
          {
            es: 'Una goma elástica vuelve a su tamaño original tras estirarla porque es:',
            en: 'A rubber band returns to its original size after stretching because it is:',
          },
          [
            { es: 'Elástica', en: 'Elastic' },
            { es: 'Frágil', en: 'Brittle' },
            { es: 'Opaca', en: 'Opaque' },
          ],
          0,
          {
            es: 'La elasticidad permite recuperar la forma tras cesar la fuerza.',
            en: 'Elasticity lets a material recover its shape once the force stops.',
          },
        ],
        [
          {
            es: 'El vidrio de una botella se rompe al caer porque es:',
            en: 'A glass bottle breaks when dropped because it is:',
          },
          [
            { es: 'Frágil', en: 'Brittle' },
            { es: 'Flexible', en: 'Flexible' },
            { es: 'Blando', en: 'Soft' },
          ],
          0,
          {
            es: 'Aunque es duro (difícil de rayar), es frágil frente a golpes.',
            en: 'Even though glass is hard (hard to scratch), it is brittle on impact.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-c-02',
    { es: 'Cambios de Estado', en: 'Changes of State' },
    {
      es: 'Tema 2: Sólido, Líquido, Gas y el Ciclo del Agua',
      en: 'Topic 2: Solid, Liquid, Gas & the Water Cycle',
    },
    {
      es: 'Hielo, agua y vapor: cómo el calor cambia de estado la materia sin destruirla.',
      en: 'Ice, water, and steam: how heat changes the state of matter without destroying it.',
    },
    'thermo',
    [
      [
        'pri-c-02-1',
        { es: 'Los Tres Estados de la Materia', en: 'The Three States of Matter' },
        {
          es: 'Diferencia forma y volumen en sólidos, líquidos y gases.',
          en: 'Tell apart shape and volume in solids, liquids, and gases.',
        },
        [
          {
            es: 'Sólido (hielo, roca): mantiene su propia forma.',
            en: 'Solid (ice, rock): keeps its own fixed shape.',
          },
          {
            es: 'Líquido (agua, zumo): se adapta a la forma del vaso sin cambiar de cantidad.',
            en: 'Liquid (water, juice): takes the shape of its container without changing amount.',
          },
          {
            es: 'Gas (aire, vapor): se escapa y llena toda la habitación.',
            en: 'Gas (air, steam): spreads out and fills the entire room.',
          },
        ],
        [
          {
            es: 'Si pasas 200 mL de agua de un vaso estrecho a un plato ancho, ¿cambia su volumen?',
            en: 'If you pour 200 mL of water from a narrow glass into a wide plate, does its volume change?',
          },
          [
            {
              es: 'Cambia su forma, pero sigue habiendo exactamente 200 mL de agua.',
              en: 'Its shape changes, but there is still exactly 200 mL of water.',
            },
          ],
          {
            es: 'No cambia el volumen, solo la forma',
            en: 'Volume stays the same; only the shape changes',
          },
        ],
        {
          es: '\\text{Sólido (forma fija)} \\cdot \\text{Líquido (fluye)} \\cdot \\text{Gas (se expande)}',
          en: '\\text{Solid (fixed shape)} \\cdot \\text{Liquid (flows)} \\cdot \\text{Gas (expands)}',
        },
        'gas_piston',
        [
          {
            es: '¿En qué estado se encuentra el vapor que sale de una olla hirviendo?',
            en: 'In what state is the steam rising from a boiling pot?',
          },
          [
            { es: 'Sólido', en: 'Solid' },
            { es: 'Líquido', en: 'Liquid' },
            { es: 'Gaseoso', en: 'Gas' },
          ],
          2,
          {
            es: 'Al hervir a 100 °C el agua líquida pasa a gas (vapor).',
            en: 'When boiling at 100 °C, liquid water turns into gas (water vapor).',
          },
        ],
        [
          {
            es: '¿Qué estado mantiene siempre su forma propia aunque lo cambies de recipiente?',
            en: 'Which state always keeps its own shape even when moved to a different container?',
          },
          [
            { es: 'Sólido', en: 'Solid' },
            { es: 'Líquido', en: 'Liquid' },
            { es: 'Gas', en: 'Gas' },
          ],
          0,
          {
            es: 'Las partículas sólidas están firmemente sujetas entre sí.',
            en: 'Solid particles are tightly locked together.',
          },
        ],
      ],
      [
        'pri-c-02-2',
        {
          es: 'Calor, Fusión, Evaporación y Congelación',
          en: 'Heat, Melting, Evaporation & Freezing',
        },
        {
          es: 'Temperaturas mágicas del agua: 0 °C (hielo) y 100 °C (ebullición).',
          en: 'Magic temperatures of water: 0 °C (ice) and 100 °C (boiling).',
        },
        [
          {
            es: 'Dar calor derrite el hielo (fusión a 0 °C) y hace hervir el agua (ebullición a 100 °C).',
            en: 'Adding heat melts ice (melting at 0 °C) and boils water (boiling at 100 °C).',
          },
          {
            es: 'Quitar calor convierte el vapor en gotitas (condensación) y el agua en hielo (solidificación).',
            en: 'Removing heat turns steam into droplets (condensation) and water into ice (freezing).',
          },
          {
            es: 'Los cambios de estado son reversibles: el agua sigue siendo agua.',
            en: 'Changes of state are reversible: water stays water.',
          },
        ],
        [
          {
            es: '¿Por qué aparecen gotitas de agua por fuera de una lata fría recién sacada de la nevera?',
            en: 'Why do water droplets appear on the outside of a cold can just taken out of the fridge?',
          },
          [
            {
              es: 'El vapor de agua invisible del aire se enfría al tocar la lata y se condensa en gotas.',
              en: 'Invisible water vapor in the air cools upon touching the cold can and condenses into drops.',
            },
          ],
          {
            es: 'Condensación del vapor del aire',
            en: 'Condensation of water vapor from the air',
          },
        ],
        {
          es: '0^\\circ\\mathrm{C}: \\text{Hielo} \\leftrightarrow \\text{Agua} \\;;\\; 100^\\circ\\mathrm{C}: \\text{Agua} \\leftrightarrow \\text{Vapor}',
          en: '0^\\circ\\mathrm{C}: \\text{Ice} \\leftrightarrow \\text{Water} \\;;\\; 100^\\circ\\mathrm{C}: \\text{Water} \\leftrightarrow \\text{Steam}',
        },
        'gas_piston',
        [
          {
            es: '¿A qué temperatura se congela el agua pura formando hielo?',
            en: 'At what temperature does pure water freeze into ice?',
          },
          [{ es: '0 °C', en: '0 °C' }, { es: '50 °C', en: '50 °C' }, { es: '100 °C', en: '100 °C' }],
          0,
          {
            es: 'A 0 °C el agua pasa de líquido a sólido.',
            en: 'At 0 °C water changes from liquid to solid.',
          },
        ],
        [
          {
            es: 'Cuando la ropa tendida al sol se seca, el agua ha sufrido:',
            en: 'When wet clothes hanging in the sun dry out, the water has undergone:',
          },
          [
            { es: 'Evaporación', en: 'Evaporation' },
            { es: 'Solidificación', en: 'Freezing' },
            { es: 'Fusión', en: 'Melting' },
          ],
          0,
          {
            es: 'El agua líquida se convierte lentamente en vapor que pasa al aire.',
            en: 'Liquid water slowly turns into vapor that enters the air.',
          },
        ],
      ],
      [
        'pri-c-02-3',
        { es: 'El Ciclo Natural del Agua', en: 'The Natural Water Cycle' },
        {
          es: 'Cómo el Sol mueve el agua entre océanos, nubes, lluvia y ríos.',
          en: 'How the Sun moves water among oceans, clouds, rain, and rivers.',
        },
        [
          {
            es: '1) El Sol evapora agua de mares y ríos hacia el cielo.',
            en: '1) The Sun evaporates water from seas and rivers up into the sky.',
          },
          {
            es: '2) En lo alto se enfría y condensa formando nubes.',
            en: '2) High up, it cools and condenses to form clouds.',
          },
          {
            es: '3) Cae como lluvia o nieve (precipitación) y vuelve al mar por los ríos.',
            en: '3) It falls as rain or snow (precipitation) and flows back to the sea through rivers.',
          },
        ],
        [
          {
            es: '¿Qué motor hace funcionar sin parar el ciclo del agua en la Tierra?',
            en: 'What engine keeps Earth’s water cycle running continuously?',
          },
          [
            {
              es: 'El calor del Sol (evaporación) junto con la gravedad (lluvia y ríos).',
              en: 'Heat from the Sun (evaporation) together with gravity (rain and rivers).',
            },
          ],
          { es: 'El Sol y la gravedad', en: 'The Sun and gravity' },
        ],
        {
          es: '\\text{Evaporación} \\rightarrow \\text{Condensación} \\rightarrow \\text{Precipitación} \\rightarrow \\text{Retorno}',
          en: '\\text{Evaporation} \\rightarrow \\text{Condensation} \\rightarrow \\text{Precipitation} \\rightarrow \\text{Runoff}',
        },
        'gas_piston',
        [
          {
            es: 'Las nubes están formadas principalmente por:',
            en: 'Clouds are mainly made of:',
          },
          [
            {
              es: 'Millones de gotitas diminutas de agua y cristalitos de hielo',
              en: 'Millions of tiny water droplets and ice crystals',
            },
            { es: 'Humo de fábricas', en: 'Factory smoke' },
            { es: 'Algodón', en: 'Cotton' },
          ],
          0,
          {
            es: 'Se forman al condensarse el vapor de agua al enfriarse en altura.',
            en: 'They form when water vapor cools and condenses at high altitude.',
          },
        ],
        [
          {
            es: 'La caída de agua desde las nubes en forma de lluvia, nieve o granizo se llama:',
            en: 'Water falling from clouds as rain, snow, or hail is called:',
          },
          [
            { es: 'Evaporación', en: 'Evaporation' },
            { es: 'Precipitación', en: 'Precipitation' },
            { es: 'Filtración', en: 'Filtration' },
          ],
          1,
          {
            es: 'Devuelve el agua dulce a montañas, bosques y ríos.',
            en: 'It returns fresh water to mountains, forests, and rivers.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-c-03',
    { es: 'Mezclas y Cocinas', en: 'Mixtures & Kitchens' },
    {
      es: 'Tema 3: Mezclas, Disoluciones y Cómo Separarlas',
      en: 'Topic 3: Mixtures, Solutions & How to Separate Them',
    },
    {
      es: 'Ensaladas frente a agua con azúcar, filtros, coladores e imanes en experimentos caseros.',
      en: 'Salads vs. sugar water, filters, strainers, and magnets in home experiments.',
    },
    'chemistry',
    [
      [
        'pri-c-03-1',
        {
          es: 'Mezclas donde se Ven las Partes y donde No',
          en: 'Mixtures Where You See the Parts vs. Where You Don’t',
        },
        {
          es: 'Mezclas heterogéneas (arena y agua) frente a homogéneas (agua con sal).',
          en: 'Heterogeneous mixtures (sand and water) vs. homogeneous solutions (salt water).',
        },
        [
          {
            es: 'En una mezcla heterogénea (ensalada, aceite y agua) distingues cada ingrediente.',
            en: 'In a heterogeneous mixture (salad, oil and water) you can see each ingredient.',
          },
          {
            es: 'En una disolución homogénea (cacao bien disuelto, agua salada) todo se ve uniforme.',
            en: 'In a homogeneous solution (well-mixed cocoa, salt water) everything looks uniform.',
          },
          {
            es: 'Al disolver azúcar en agua no desaparece: sus moléculas quedan escondidas entre las de agua.',
            en: 'When sugar dissolves in water it does not vanish: its molecules hide between water molecules.',
          },
        ],
        [
          {
            es: 'Si echas aceite y agua en un vaso y remueves, ¿qué sucede al reposar?',
            en: 'If you pour oil and water into a glass and stir, what happens once it settles?',
          },
          [
            {
              es: 'No se mezclan y el aceite flota arriba formando dos capas (mezcla heterogénea).',
              en: 'They do not mix, and the oil floats on top forming two layers (heterogeneous mixture).',
            },
          ],
          {
            es: 'Se separan en dos capas (heterogénea)',
            en: 'They separate into two layers (heterogeneous)',
          },
        ],
        {
          es: '\\text{Homogénea} = \\text{uniforme} \\;;\\; \\text{Heterogénea} = \\text{partes visibles}',
          en: '\\text{Homogeneous} = \\text{uniform} \\;;\\; \\text{Heterogeneous} = \\text{visible parts}',
        },
        'ph_scale',
        [
          {
            es: '¿Cuál de estas mezclas es homogénea (una disolución)?',
            en: 'Which of these mixtures is homogeneous (a solution)?',
          },
          [
            { es: 'Agua con sal bien disuelta', en: 'Well-dissolved salt water' },
            { es: 'Ensalada de frutas', en: 'Fruit salad' },
            { es: 'Arena con piedras', en: 'Sand with pebbles' },
          ],
          0,
          {
            es: 'No se distinguen los granos de sal a simple vista.',
            en: 'You cannot see individual salt grains with the naked eye.',
          },
        ],
        [
          {
            es: 'En un vaso de agua con azúcar, el azúcar que se disuelve se llama:',
            en: 'In a glass of sugar water, the sugar that dissolves is called the:',
          },
          [
            { es: 'Soluto', en: 'Solute' },
            { es: 'Disolvente', en: 'Solvent' },
            { es: 'Gas', en: 'Gas' },
          ],
          0,
          {
            es: 'El agua es el disolvente y el azúcar es el soluto.',
            en: 'Water is the solvent and sugar is the solute.',
          },
        ],
      ],
      [
        'pri-c-03-2',
        { es: 'Trucos para Separar Mezclas', en: 'Tricks for Separating Mixtures' },
        {
          es: 'Imantación, filtración con papel de café y evaporación para recuperar la sal.',
          en: 'Magnetism, filtration with coffee paper, and evaporation to recover salt.',
        },
        [
          {
            es: 'Filtración: un filtro deja pasar el líquido pero retiene sólidos como arena o café molido.',
            en: 'Filtration: a filter lets liquid through while trapping solids like sand or coffee grounds.',
          },
          {
            es: 'Imantación: un imán atrapa limaduras de hierro mezcladas con arena.',
            en: 'Magnetism: a magnet pulls iron filings mixed into sand.',
          },
          {
            es: 'Evaporación: calentar agua salada evapora el agua dejando los cristales de sal.',
            en: 'Evaporation: heating salt water evaporates the water, leaving salt crystals behind.',
          },
        ],
        [
          {
            es: '¿Cómo separarías una mezcla de arena y clips de hierro en 5 segundos?',
            en: 'How would you separate a mixture of sand and iron paperclips in 5 seconds?',
          },
          [
            {
              es: 'Acercando un imán: todos los clips metálicos se pegan al imán y la arena se queda.',
              en: 'Holding a magnet nearby: all the metal clips stick to the magnet and the sand stays behind.',
            },
          ],
          { es: 'Usando un imán (imantación)', en: 'Using a magnet (magnetic separation)' },
        ],
        {
          es: '\\text{Filtro (sólido+líquido)} \\cdot \\text{Imán (hierro)} \\cdot \\text{Evaporación (sal)}',
          en: '\\text{Filter (solid+liquid)} \\cdot \\text{Magnet (iron)} \\cdot \\text{Evaporation (salt)}',
        },
        'ph_scale',
        [
          {
            es: '¿Cómo se obtiene la sal marina en las salinas costeras?',
            en: 'How is sea salt collected in coastal salt pans?',
          },
          [
            {
              es: 'Evaporando el agua del mar con el calor del Sol',
              en: 'Evaporating seawater with heat from the Sun',
            },
            { es: 'Con un imán', en: 'With a magnet' },
            { es: 'Congelando la arena', en: 'By freezing sand' },
          ],
          0,
          {
            es: 'Al evaporarse el agua quedan los cristales blancos de sal.',
            en: 'As water evaporates, white salt crystals remain.',
          },
        ],
        [
          {
            es: 'Para separar arena mezclada en agua usamos:',
            en: 'To separate sand mixed in water, we use:',
          },
          [
            { es: 'Un filtro (filtración)', en: 'A filter (filtration)' },
            { es: 'Un imán', en: 'A magnet' },
            { es: 'Un termómetro', en: 'A thermometer' },
          ],
          0,
          {
            es: 'El papel de filtro retiene la arena y deja pasar el agua limpia.',
            en: 'Filter paper traps the sand and lets clear water pass through.',
          },
        ],
      ],
      [
        'pri-c-03-3',
        { es: 'Ácidos y Bases Suaves en Casa', en: 'Mild Acids & Bases at Home' },
        {
          es: 'Col lombarda indicadora, limón ácido, jabón básico y agua neutra.',
          en: 'Red cabbage indicator, acidic lemon, basic soap, and neutral water.',
        },
        [
          {
            es: 'Algunas sustancias de casa son ácidas (limón, vinagre) y otras son básicas (jabón, bicarbonato).',
            en: 'Some household substances are acidic (lemon, vinegar) and others are basic (soap, baking soda).',
          },
          {
            es: 'El agua pura es neutra (justo en el centro de la escala, pH 7).',
            en: 'Pure water is neutral (right in the middle of the scale, pH 7).',
          },
          {
            es: 'El jugo de col lombarda cambia de color revelando si un líquido es ácido (rosa) o básico (verde/azul).',
            en: 'Red cabbage juice changes color to reveal if a liquid is acidic (pink) or basic (green/blue).',
          },
        ],
        [
          {
            es: 'Si mezclas vinagre (ácido) con bicarbonato (base), ¿qué ocurre?',
            en: 'If you mix vinegar (acid) with baking soda (base), what happens?',
          },
          [
            {
              es: 'Reaccionan formando burbujas rápidas de gas CO₂ (¡el clásico volcán casero!).',
              en: 'They react, rapidly releasing bubbles of CO₂ gas (the classic kitchen volcano!).',
            },
          ],
          {
            es: 'Reacción efervescente liberando gas CO₂',
            en: 'Fizzing reaction releasing CO₂ gas',
          },
        ],
        {
          es: '\\mathrm{pH} < 7:\\text{ Ácido} \\cdot \\mathrm{pH} = 7:\\text{ Neutro} \\cdot \\mathrm{pH} > 7:\\text{ Base}',
          en: '\\mathrm{pH} < 7:\\text{ Acid} \\cdot \\mathrm{pH} = 7:\\text{ Neutral} \\cdot \\mathrm{pH} > 7:\\text{ Base}',
        },
        'ph_scale',
        [
          {
            es: '¿Qué pH tiene el agua pura neutra?',
            en: 'What pH does pure neutral water have?',
          },
          [{ es: '0', en: '0' }, { es: '7', en: '7' }, { es: '14', en: '14' }],
          1,
          {
            es: 'El 7 marca el punto neutro exacto de la escala de pH.',
            en: '7 marks the exact neutral midpoint of the pH scale.',
          },
        ],
        [
          {
            es: 'El zumo de limón y el vinagre son sustancias:',
            en: 'Lemon juice and vinegar are:',
          },
          [
            { es: 'Ácidas', en: 'Acidic' },
            { es: 'Básicas', en: 'Basic' },
            { es: 'Neutras', en: 'Neutral' },
          ],
          0,
          {
            es: 'Su sabor agrio es típico de ácidos débiles alimentarios.',
            en: 'Their sour taste is typical of mild food acids.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-c-04',
    { es: 'Cambios Químicos', en: 'Chemical Changes' },
    {
      es: 'Tema 4: Cambios Físicos y Reacciones Químicas',
      en: 'Topic 4: Physical Changes & Chemical Reactions',
    },
    {
      es: 'Doblar papel vs quemarlo, oxidación del hierro, fotosíntesis y volcanes de bicarbonato.',
      en: 'Folding paper vs. burning it, iron rusting, photosynthesis, and baking soda volcanoes.',
    },
    'chemistry',
    [
      [
        'pri-c-04-1',
        { es: 'Cambio Físico vs Cambio Químico', en: 'Physical Change vs. Chemical Change' },
        {
          es: 'Cómo saber si se ha creado una sustancia nueva o solo ha cambiado de forma.',
          en: 'How to tell whether a new substance formed or only its shape changed.',
        },
        [
          {
            es: 'Cambio físico: cortar papel, derretir hielo o estirar goma (sigue siendo la misma sustancia).',
            en: 'Physical change: cutting paper, melting ice, or stretching rubber (still the same substance).',
          },
          {
            es: 'Cambio químico: quemar madera, hornear un bizcocho o digerir comida (nacen sustancias nuevas).',
            en: 'Chemical change: burning wood, baking a cake, or digesting food (new substances form).',
          },
          {
            es: 'Pistas de reacción química: burbujas de gas, cambio de color, olor o luz/calor.',
            en: 'Clues of a chemical reaction: gas bubbles, color change, odor, or light/heat.',
          },
        ],
        [
          {
            es: 'Clasifica: (a) romper un vaso de cristal, (b) quemar una cerilla.',
            en: 'Classify: (a) breaking a glass cup, (b) burning a match.',
          },
          [
            {
              es: '(a) Sigue siendo cristal ⇒ cambio físico.',
              en: '(a) It is still glass ⇒ physical change.',
            },
            {
              es: '(b) Se transforma en ceniza, humo y calor ⇒ cambio químico.',
              en: '(b) It turns into ash, smoke, and heat ⇒ chemical change.',
            },
          ],
          { es: '(a) Físico ; (b) Químico', en: '(a) Physical; (b) Chemical' },
        ],
        {
          es: '\\text{Físico} = \\text{misma sustancia} \\;;\\; \\text{Químico} = \\text{sustancia nueva}',
          en: '\\text{Physical} = \\text{same substance} \\;;\\; \\text{Chemical} = \\text{new substance}',
        },
        'atom_builder',
        [
          {
            es: 'Derretir un cubito de hielo es un cambio:',
            en: 'Melting an ice cube is a:',
          },
          [
            { es: 'Físico (sigue siendo agua)', en: 'Physical change (still water)' },
            { es: 'Químico', en: 'Chemical change' },
            { es: 'Nuclear', en: 'Nuclear change' },
          ],
          0,
          {
            es: 'Al enfriarlo vuelve a ser hielo sin cambiar su composición H₂O.',
            en: 'Cooling it turns it back into ice without changing its H₂O makeup.',
          },
        ],
        [
          {
            es: 'Hornear masa hasta convertirla en pan crujiente es un cambio:',
            en: 'Baking dough into crusty bread is a:',
          },
          [
            { es: 'Físico', en: 'Physical change' },
            { es: 'Químico (irreversible)', en: 'Chemical change (irreversible)' },
            { es: 'Magnético', en: 'Magnetic change' },
          ],
          1,
          {
            es: 'El calor provoca reacciones químicas creando nuevos aromas y textura.',
            en: 'Heat drives chemical reactions that create new aromas and texture.',
          },
        ],
      ],
      [
        'pri-c-04-2',
        { es: 'Oxidación y Combustión', en: 'Oxidation & Combustion' },
        {
          es: 'Por qué una manzana cortada se vuelve marrón y por qué el fuego necesita oxígeno.',
          en: 'Why a sliced apple turns brown and why fire needs oxygen.',
        },
        [
          {
            es: 'El oxígeno del aire reacciona lentamente con el hierro formando óxido rojizo (herrumbre).',
            en: 'Oxygen in air reacts slowly with iron to form reddish rust.',
          },
          {
            es: 'La combustión es una reacción rápida con oxígeno que desprende luz y calor.',
            en: 'Combustion is a fast reaction with oxygen that releases light and heat.',
          },
          {
            es: 'Sin oxígeno (al tapar una vela con un vaso) la llama se apaga enseguida.',
            en: 'Without oxygen (like covering a candle with a jar), the flame quickly goes out.',
          },
        ],
        [
          {
            es: '¿Por qué pintar una verja de hierro evita que se oxide con la lluvia?',
            en: 'Why does painting an iron gate stop it from rusting in the rain?',
          },
          [
            {
              es: 'La pintura crea una barrera que impide que el oxígeno y el agua toquen el hierro.',
              en: 'Paint creates a barrier that keeps oxygen and water from touching the iron.',
            },
          ],
          {
            es: 'Bloquea el contacto del hierro con oxígeno y humedad',
            en: 'It blocks iron from touching oxygen and moisture',
          },
        ],
        {
          es: '\\text{Combustible} + \\text{Oxígeno} + \\text{Calor} \\rightarrow \\mathrm{CO_2} + \\mathrm{H_2O}',
          en: '\\text{Fuel} + \\text{Oxygen} + \\text{Heat} \\rightarrow \\mathrm{CO_2} + \\mathrm{H_2O}',
        },
        'gas_piston',
        [
          {
            es: 'Si tapas una vela encendida con un tarro de cristal, la llama se apaga porque:',
            en: 'If you cover a lit candle with a glass jar, the flame goes out because:',
          },
          [
            { es: 'Se acaba el oxígeno dentro del tarro', en: 'Oxygen inside the jar runs out' },
            { es: 'El cristal enfría la cera', en: 'Glass cools the wax' },
            { es: 'Se acaba la gravedad', en: 'Gravity runs out' },
          ],
          0,
          {
            es: 'Sin oxígeno no puede mantenerse la combustión.',
            en: 'Combustion cannot continue without oxygen.',
          },
        ],
        [
          {
            es: 'La capa rojiza que aparece en una cadena de bici mojada es:',
            en: 'The reddish layer that appears on a wet bicycle chain is:',
          },
          [
            { es: 'Óxido de hierro (reacción química)', en: 'Iron rust (chemical reaction)' },
            { es: 'Pintura', en: 'Paint' },
            { es: 'Hielo', en: 'Ice' },
          ],
          0,
          {
            es: 'El hierro reacciona con oxígeno y humedad formando óxido.',
            en: 'Iron reacts with oxygen and moisture to form iron oxide.',
          },
        ],
      ],
      [
        'pri-c-04-3',
        { es: 'La Fotosíntesis: La Química de las Plantas', en: 'Photosynthesis: Plant Chemistry' },
        {
          es: 'Cómo las hojas fabrican su alimento y liberan el oxígeno que respiramos.',
          en: 'How leaves make food and release the oxygen we breathe.',
        },
        [
          {
            es: 'Las plantas toman agua (raíces), dióxido de carbono del aire y energía de la luz solar.',
            en: 'Plants take in water (roots), carbon dioxide from air, and energy from sunlight.',
          },
          {
            es: 'En sus hojas verdes (clorofila) fabrican azúcares y liberan oxígeno (O₂).',
            en: 'Inside green leaves (chlorophyll), they make sugars and release oxygen (O₂).',
          },
          {
            es: 'Gracias a las plantas y algas existe oxígeno respirable en nuestro planeta.',
            en: 'Thanks to plants and algae, breathable oxygen exists on Earth.',
          },
        ],
        [
          {
            es: '¿Qué necesitan las plantas de su entorno para realizar la fotosíntesis?',
            en: 'What do plants need from their surroundings to carry out photosynthesis?',
          },
          [
            {
              es: 'Luz del Sol, agua y dióxido de carbono (CO₂).',
              en: 'Sunlight, water, and carbon dioxide (CO₂).',
            },
          ],
          {
            es: 'Luz solar + Agua + CO₂ → Alimento + Oxígeno',
            en: 'Sunlight + Water + CO₂ → Food + Oxygen',
          },
        ],
        {
          es: '\\mathrm{H_2O} + \\mathrm{CO_2} + \\text{Luz solar} \\rightarrow \\text{Azúcar} + \\mathrm{O_2}',
          en: '\\mathrm{H_2O} + \\mathrm{CO_2} + \\text{Sunlight} \\rightarrow \\text{Sugar} + \\mathrm{O_2}',
        },
        'atom_builder',
        [
          {
            es: '¿Qué gas vital liberan las plantas durante la fotosíntesis?',
            en: 'Which vital gas do plants release during photosynthesis?',
          },
          [
            { es: 'Oxígeno (O₂)', en: 'Oxygen (O₂)' },
            { es: 'Helio', en: 'Helium' },
            { es: 'Monóxido de carbono', en: 'Carbon monoxide' },
          ],
          0,
          {
            es: 'Renuevan continuamente el oxígeno atmosférico.',
            en: 'They continuously replenish atmospheric oxygen.',
          },
        ],
        [
          {
            es: 'El pigmento verde que capta la luz solar en las hojas se llama:',
            en: 'The green pigment that captures sunlight in leaves is called:',
          },
          [
            { es: 'Clorofila', en: 'Chlorophyll' },
            { es: 'Agua', en: 'Water' },
            { es: 'Hierro', en: 'Iron' },
          ],
          0,
          {
            es: 'Por eso las hojas sanas son de color verde.',
            en: 'That is why healthy leaves look green.',
          },
        ],
      ],
    ],
  ],
];

export const CHEMISTRY_ESO: TopicTuple[] = [
  [
    'eso-c-01',
    { es: '2º–3º ESO', en: 'Middle School · Grades 7–9' },
    {
      es: 'Tema 1: La Materia, Estados y Leyes de los Gases',
      en: 'Topic 1: Matter, States & Gas Laws',
    },
    {
      es: 'Teoría cinético-molecular, cambios de estado, mezclas, separación y leyes de Boyle/Charles.',
      en: 'Kinetic molecular theory, phase changes, mixtures, separation, and Boyle’s/Charles’s laws.',
    },
    'thermo',
    [
      [
        'eso-c-01-1',
        {
          es: 'Estados de la Materia y Teoría Cinética',
          en: 'States of Matter & Kinetic Theory',
        },
        {
          es: 'Sólido, líquido y gas explicados por el movimiento y cohesión de las partículas.',
          en: 'Solids, liquids, and gases explained by particle motion and attraction.',
        },
        [
          {
            es: 'Sólidos: partículas vibran en posiciones fijas; forma y volumen constantes.',
            en: 'Solids: particles vibrate in fixed positions; constant shape and volume.',
          },
          {
            es: 'Líquidos: partículas se deslizan; volumen fijo, forma del recipiente.',
            en: 'Liquids: particles slide past one another; fixed volume, container shape.',
          },
          {
            es: 'Gases: partículas muy separadas en movimiento rápido; ocupan todo el volumen.',
            en: 'Gases: particles far apart moving fast; fill the entire container volume.',
          },
        ],
        [
          {
            es: '¿Cómo se llama el paso directo de sólido a gas (como el hielo seco CO₂)?',
            en: 'What is the direct transition from solid to gas called (like dry ice CO₂)?',
          },
          [
            {
              es: 'Sin pasar por fase líquida se denomina sublimación.',
              en: 'Skipping the liquid phase is called sublimation.',
            },
          ],
          { es: 'Sublimación', en: 'Sublimation' },
        ],
        {
          es: 'T(\\mathrm{K}) = T(^\\circ\\mathrm{C}) + 273.15',
          en: 'T(\\mathrm{K}) = T(^\\circ\\mathrm{C}) + 273.15',
        },
        'gas_piston',
        [
          {
            es: 'Al calentar un gas en un recipiente cerrado, la presión sube porque:',
            en: 'When heating a gas inside a sealed container, the pressure rises because:',
          },
          [
            { es: 'Las moléculas aumentan su masa', en: 'The molecules gain mass' },
            {
              es: 'Las moléculas se mueven más rápido y chocan más contra las paredes',
              en: 'The molecules move faster and collide more often and harder with the walls',
            },
            { es: 'Aumenta el número de átomos', en: 'The number of atoms increases' },
          ],
          1,
          {
            es: 'Mayor temperatura = mayor energía cinética media de las partículas.',
            en: 'Higher temperature means higher average kinetic energy of particles.',
          },
        ],
        [
          {
            es: 'El paso de gas a líquido (como el rocío en una ventana fría) es:',
            en: 'The change from gas to liquid (like dew on a cold window) is:',
          },
          [
            { es: 'Vaporización', en: 'Vaporization' },
            { es: 'Condensación', en: 'Condensation' },
            { es: 'Fusión', en: 'Melting' },
          ],
          1,
          {
            es: 'Al enfriarse, las partículas pierden velocidad y se agrupan en líquido.',
            en: 'As they cool, particles slow down and cluster together into a liquid.',
          },
        ],
      ],
      [
        'eso-c-01-2',
        {
          es: 'Leyes de Boyle-Mariotte, Charles y Gay-Lussac',
          en: 'Boyle’s, Charles’s & Gay-Lussac’s Gas Laws',
        },
        {
          es: 'Relaciones entre presión P, volumen V y temperatura absoluta T en gases.',
          en: 'Relationships among pressure P, volume V, and absolute temperature T in gases.',
        },
        [
          {
            es: 'Boyle (T cte): P₁·V₁ = P₂·V₂ (al reducir volumen sube presión).',
            en: 'Boyle’s Law (constant T): P₁·V₁ = P₂·V₂ (decreasing volume raises pressure).',
          },
          {
            es: 'Charles (P cte): V₁/T₁ = V₂/T₂ (T siempre en Kelvin).',
            en: 'Charles’s Law (constant P): V₁/T₁ = V₂/T₂ (T must be in Kelvin).',
          },
          {
            es: 'Ley combinada: (P₁V₁)/T₁ = (P₂V₂)/T₂.',
            en: 'Combined gas law: (P₁V₁)/T₁ = (P₂V₂)/T₂.',
          },
        ],
        [
          {
            es: 'Un gas ocupa 4 L a 1 atm. Se comprime a T constante hasta 2 L. ¿Cuál es su nueva presión?',
            en: 'A gas occupies 4 L at 1 atm. It is compressed at constant T to 2 L. What is the new pressure?',
          },
          [
            {
              es: 'P₁V₁ = P₂V₂ ⇒ 1 · 4 = P₂ · 2 ⇒ P₂ = 2 atm.',
              en: 'P₁V₁ = P₂V₂ ⇒ 1 · 4 = P₂ · 2 ⇒ P₂ = 2 atm.',
            },
          ],
          { es: 'P₂ = 2 atm', en: 'P₂ = 2 atm' },
        ],
        {
          es: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}',
          en: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}',
        },
        'gas_piston',
        [
          {
            es: 'En las leyes de los gases, la temperatura debe expresarse obligatoriamente en:',
            en: 'In gas laws, temperature must always be expressed in:',
          },
          [
            { es: 'Grados Celsius', en: 'Degrees Celsius' },
            { es: 'Kelvin (K)', en: 'Kelvin (K)' },
            { es: 'Fahrenheit', en: 'Fahrenheit' },
          ],
          1,
          {
            es: 'En °C podría aparecer 0 o valores negativos rompiendo la proporcionalidad.',
            en: 'Celsius can reach 0 or negative values, breaking direct proportionality.',
          },
        ],
        [
          {
            es: 'Si duplicas el volumen de un gas a temperatura constante, su presión:',
            en: 'If you double a gas’s volume at constant temperature, its pressure:',
          },
          [
            { es: 'Se reduce a la mitad', en: 'Is cut in half' },
            { es: 'Se duplica', en: 'Doubles' },
            { es: 'Se mantiene igual', en: 'Stays the same' },
          ],
          0,
          {
            es: 'Ley de Boyle: P y V son inversamente proporcionales.',
            en: 'Boyle’s law: P and V are inversely proportional.',
          },
        ],
      ],
      [
        'eso-c-01-3',
        {
          es: 'Sustancias Puras, Mezclas y Disoluciones',
          en: 'Pure Substances, Mixtures & Solutions',
        },
        {
          es: 'Elementos vs compuestos, separación de mezclas y concentración en % en masa y g/L.',
          en: 'Elements vs. compounds, separating mixtures, and mass % and g/L concentrations.',
        },
        [
          {
            es: 'Mezclas homogéneas (disoluciones) tienen aspecto uniforme; heterogéneas distinguen fases.',
            en: 'Homogeneous mixtures (solutions) look uniform; heterogeneous mixtures show distinct phases.',
          },
          {
            es: 'Métodos físicos: filtración, decantación, destilación (puntos de ebullición) y cristalización.',
            en: 'Physical methods: filtration, decantation, distillation (boiling points), and crystallization.',
          },
          {
            es: 'Concentración: % masa = (m_soluto / m_disolución) × 100.',
            en: 'Concentration: % mass = (m_solute / m_solution) × 100.',
          },
        ],
        [
          {
            es: 'Disuelves 20 g de sal en 180 g de agua. Halla el % en masa de sal.',
            en: 'You dissolve 20 g of salt in 180 g of water. Find the mass percentage of salt.',
          },
          [
            {
              es: 'm_disolución = 20 + 180 = 200 g.',
              en: 'm_solution = 20 + 180 = 200 g.',
            },
            {
              es: '% masa = (20 / 200) × 100 = 10 %.',
              en: '% mass = (20 / 200) × 100 = 10%.',
            },
          ],
          { es: '10 % en masa', en: '10% by mass' },
        ],
        {
          es: '\\%\\,\\text{masa} = \\frac{m_{\\text{soluto}}}{m_{\\text{disolución}}} \\times 100',
          en: '\\%\\,\\text{mass} = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100',
        },
        'ph_scale',
        [
          {
            es: '¿Qué técnica separa dos líquidos miscibles con distinto punto de ebullición (agua y alcohol)?',
            en: 'Which technique separates two miscible liquids with different boiling points (water and alcohol)?',
          },
          [
            { es: 'Filtración', en: 'Filtration' },
            { es: 'Destilación', en: 'Distillation' },
            { es: 'Imantación', en: 'Magnetic separation' },
          ],
          1,
          {
            es: 'El componente más volátil evapora y condensa primero.',
            en: 'The more volatile component evaporates and condenses first.',
          },
        ],
        [
          {
            es: 'El aire limpio y el acero inoxidable son ejemplos de:',
            en: 'Clean air and stainless steel are examples of:',
          },
          [
            { es: 'Elementos puros', en: 'Pure elements' },
            { es: 'Mezclas homogéneas (disoluciones)', en: 'Homogeneous mixtures (solutions)' },
            { es: 'Mezclas heterogéneas', en: 'Heterogeneous mixtures' },
          ],
          1,
          {
            es: 'Tienen composición uniforme a simple vista y al microscopio.',
            en: 'They have a uniform composition both visually and under a microscope.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-c-02',
    { es: '3º–4º ESO', en: 'Middle School · Grades 8–10' },
    {
      es: 'Tema 2: El Átomo y la Tabla Periódica',
      en: 'Topic 2: The Atom & the Periodic Table',
    },
    {
      es: 'Protones, neutrones, electrones, isótopos, iones, configuración electrónica y grupos periódicos.',
      en: 'Protons, neutrons, electrons, isotopes, ions, electron configuration, and periodic groups.',
    },
    'chemistry',
    [
      [
        'eso-c-02-1',
        {
          es: 'Estructura del Átomo: Z, A, Isótopos e Iones',
          en: 'Atomic Structure: Z, A, Isotopes & Ions',
        },
        {
          es: 'Partículas subatómicas, núcleo atómico y formación de cationes y aniones.',
          en: 'Subatomic particles, the atomic nucleus, and formation of cations and anions.',
        },
        [
          {
            es: 'Número atómico Z = número de protones (define al elemento).',
            en: 'Atomic number Z = number of protons (defines the element).',
          },
          {
            es: 'Número másico A = protones + neutrones ⇒ N = A − Z.',
            en: 'Mass number A = protons + neutrons ⇒ N = A − Z.',
          },
          {
            es: 'Perder electrones forma un catión (+); ganar electrones forma un anión (−).',
            en: 'Losing electrons forms a cation (+); gaining electrons forms an anion (−).',
          },
        ],
        [
          {
            es: 'Indica protones, neutrones y electrones del ion ²³₁₁Na⁺.',
            en: 'Find the protons, neutrons, and electrons in the ion ²³₁₁Na⁺.',
          },
          [
            {
              es: 'Z = 11 ⇒ 11 protones.',
              en: 'Z = 11 ⇒ 11 protons.',
            },
            {
              es: 'N = 23 − 11 = 12 neutrones. Carga +1 ⇒ 11 − 1 = 10 electrones.',
              en: 'N = 23 − 11 = 12 neutrons. Charge +1 ⇒ 11 − 1 = 10 electrons.',
            },
          ],
          { es: '11 p⁺, 12 n⁰, 10 e⁻', en: '11 p⁺, 12 n⁰, 10 e⁻' },
        ],
        {
          es: 'A = Z + N \\;;\\; \\text{Carga} = p^+ - e^-',
          en: 'A = Z + N \\;;\\; \\text{Charge} = p^+ - e^-',
        },
        'atom_builder',
        [
          {
            es: 'Dos isótopos del carbono (¹²C y ¹⁴C) se diferencian en su número de:',
            en: 'Two isotopes of carbon (¹²C and ¹⁴C) differ in their number of:',
          },
          [
            { es: 'Protones', en: 'Protons' },
            { es: 'Neutrones', en: 'Neutrons' },
            { es: 'Cargas nucleares', en: 'Nuclear charges' },
          ],
          1,
          {
            es: 'Ambos tienen Z = 6 protones, pero 6 frente a 8 neutrones.',
            en: 'Both have Z = 6 protons, but 6 vs. 8 neutrons.',
          },
        ],
        [
          {
            es: 'Si un átomo neutro de cloro (Z = 17) gana 1 electrón se convierte en:',
            en: 'If a neutral chlorine atom (Z = 17) gains 1 electron, it becomes:',
          },
          [
            { es: 'Cl⁺ (catión)', en: 'Cl⁺ (cation)' },
            { es: 'Cl⁻ (anión con 18 e⁻)', en: 'Cl⁻ (anion with 18 e⁻)' },
            { es: 'Argón', en: 'Argon' },
          ],
          1,
          {
            es: 'Al ganar una carga negativa queda con carga neta −1.',
            en: 'Gaining one negative charge leaves a net charge of −1.',
          },
        ],
      ],
      [
        'eso-c-02-2',
        {
          es: 'Capas Electrónicas y Regla del Octeto',
          en: 'Electron Shells & the Octet Rule',
        },
        {
          es: 'Distribución por niveles (2, 8, 18) y búsqueda de estabilidad de gas noble.',
          en: 'Shell distribution (2, 8, 18) and achieving noble gas stability.',
        },
        [
          {
            es: 'Los electrones de la última capa (electrones de valencia) dictan el comportamiento químico.',
            en: 'Outermost-shell electrons (valence electrons) govern chemical behavior.',
          },
          {
            es: 'Regla del octeto: los átomos tienden a completar 8 electrones en su última capa.',
            en: 'Octet rule: atoms tend to complete 8 electrons in their outer shell.',
          },
          {
            es: 'Diagrama de Möller (1s, 2s, 2p, 3s, 3p…) ordena el llenado de subniveles.',
            en: 'The Aufbau order (1s, 2s, 2p, 3s, 3p…) orders subshell filling.',
          },
        ],
        [
          {
            es: 'Escribe la configuración electrónica del oxígeno (Z = 8) e indica sus electrones de valencia.',
            en: 'Write the electron configuration of oxygen (Z = 8) and state its valence electrons.',
          },
          [
            {
              es: '1s² 2s² 2p⁴ (capa 1: 2 e⁻, capa 2: 6 e⁻).',
              en: '1s² 2s² 2p⁴ (shell 1: 2 e⁻, shell 2: 6 e⁻).',
            },
            {
              es: 'Le faltan 2 electrones para el octeto ⇒ suele formar O²⁻.',
              en: 'It needs 2 more electrons for an octet ⇒ typically forms O²⁻.',
            },
          ],
          {
            es: '1s² 2s² 2p⁴ (6 e⁻ de valencia)',
            en: '1s² 2s² 2p⁴ (6 valence e⁻)',
          },
        ],
        {
          es: '\\text{Capas máx: } 2n^2 \\; (2, 8, 18, 32)',
          en: '\\text{Max per shell: } 2n^2 \\; (2, 8, 18, 32)',
        },
        'atom_builder',
        [
          {
            es: '¿Por qué los gases nobles (He, Ne, Ar) casi no reaccionan?',
            en: 'Why do noble gases (He, Ne, Ar) barely react?',
          },
          [
            { es: 'Tienen su última capa electrónica completa', en: 'Their outermost electron shell is full' },
            { es: 'No tienen electrones', en: 'They have no electrons' },
            { es: 'Son metales pesados', en: 'They are heavy metals' },
          ],
          0,
          {
            es: 'Su configuración cerrada es extraordinariamente estable.',
            en: 'Their closed-shell configuration is extraordinarily stable.',
          },
        ],
        [
          {
            es: 'El sodio (Z = 11: 2, 8, 1) alcanza el octeto más fácilmente:',
            en: 'Sodium (Z = 11: 2, 8, 1) achieves an octet most easily by:',
          },
          [
            { es: 'Perdiendo 1 electrón (Na⁺)', en: 'Losing 1 electron (Na⁺)' },
            { es: 'Ganando 7 electrones', en: 'Gaining 7 electrons' },
            { es: 'Perdiendo 1 protón', en: 'Losing 1 proton' },
          ],
          0,
          {
            es: 'Perder su único electrón externo deja completa la capa anterior (8 e⁻).',
            en: 'Losing its lone outer electron leaves the underlying shell complete (8 e⁻).',
          },
        ],
      ],
      [
        'eso-c-02-3',
        {
          es: 'Organización de la Tabla Periódica',
          en: 'Organization of the Periodic Table',
        },
        {
          es: 'Grupos (columnas), periodos (filas), metales, no metales y halógenos.',
          en: 'Groups (columns), periods (rows), metals, nonmetals, and halogens.',
        },
        [
          {
            es: 'Elementos ordenados por número atómico Z creciente.',
            en: 'Elements arranged by increasing atomic number Z.',
          },
          {
            es: 'Mismo grupo = mismos electrones de valencia ⇒ propiedades químicas muy similares.',
            en: 'Same group = same valence electrons ⇒ very similar chemical properties.',
          },
          {
            es: 'Grupo 1: alcalinos; Grupo 2: alcalinotérreos; Grupo 17: halógenos; Grupo 18: gases nobles.',
            en: 'Group 1: alkali metals; Group 2: alkaline earths; Group 17: halogens; Group 18: noble gases.',
          },
        ],
        [
          {
            es: 'Un elemento está en el Periodo 3, Grupo 17. ¿De cuál se trata?',
            en: 'An element is in Period 3, Group 17. Which element is it?',
          },
          [
            {
              es: '3 capas y 7 electrones de valencia ⇒ 2 + 8 + 7 = 17 ⇒ Cloro (Cl).',
              en: '3 shells and 7 valence electrons ⇒ 2 + 8 + 7 = 17 ⇒ Chlorine (Cl).',
            },
          ],
          { es: 'Cloro (Cl, Z = 17)', en: 'Chlorine (Cl, Z = 17)' },
        ],
        {
          es: '\\text{Periodo} = \\text{nº de capas} \\;;\\; \\text{Grupo} = e^-\\text{ de valencia}',
          en: '\\text{Period} = \\text{shells} \\;;\\; \\text{Group} = \\text{valence } e^-',
        },
        'atom_builder',
        [
          {
            es: 'Los elementos del Grupo 1 (Li, Na, K) se llaman:',
            en: 'Elements in Group 1 (Li, Na, K) are called:',
          },
          [
            { es: 'Halógenos', en: 'Halogens' },
            { es: 'Metales alcalinos', en: 'Alkali metals' },
            { es: 'Gases nobles', en: 'Noble gases' },
          ],
          1,
          {
            es: 'Son metales blandos muy reactivos con agua.',
            en: 'They are soft metals that react vigorously with water.',
          },
        ],
        [
          {
            es: '¿Dónde se sitúan los no metales en la tabla periódica?',
            en: 'Where are nonmetals located on the periodic table?',
          },
          [
            { es: 'A la izquierda', en: 'On the left side' },
            { es: 'En la zona superior derecha (más el H)', en: 'In the upper-right region (plus H)' },
            { es: 'En la parte inferior', en: 'Along the bottom rows' },
          ],
          1,
          {
            es: 'C, N, O, F, Cl, S y gases nobles ocupan la esquina derecha.',
            en: 'C, N, O, F, Cl, S, and noble gases occupy the upper-right corner.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-c-03',
    { es: '3º–4º ESO', en: 'Middle School · Grades 8–10' },
    {
      es: 'Tema 3: Enlace Químico y Propiedades de las Sustancias',
      en: 'Topic 3: Chemical Bonding & Properties of Substances',
    },
    {
      es: 'Enlace iónico, covalente y metálico, estructuras de Lewis y explicación de conductividad y fusión.',
      en: 'Ionic, covalent, and metallic bonding, Lewis structures, and explaining conductivity and melting points.',
    },
    'chemistry',
    [
      [
        'eso-c-03-1',
        { es: 'Enlace Iónico', en: 'Ionic Bonding' },
        {
          es: 'Transferencia electrónica entre metal y no metal formando redes cristalinas.',
          en: 'Electron transfer from a metal to a nonmetal forming crystal lattices.',
        },
        [
          {
            es: 'El metal cede electrones (catión) y el no metal los capta (anión).',
            en: 'The metal loses electrons (cation) and the nonmetal gains them (anion).',
          },
          {
            es: 'No forman moléculas aisladas sino cristales 3D unidos por atracción electrostática.',
            en: 'They do not form isolated molecules, but 3D crystals held by electrostatic attraction.',
          },
          {
            es: 'Altos puntos de fusión; conducen electricidad solo fundidos o disueltos en agua.',
            en: 'High melting points; conduct electricity only when molten or dissolved in water.',
          },
        ],
        [
          {
            es: 'Explica la formación de NaCl a partir de Na (1 e⁻ val.) y Cl (7 e⁻ val.).',
            en: 'Explain the formation of NaCl from Na (1 valence e⁻) and Cl (7 valence e⁻).',
          },
          [
            {
              es: 'Na cede 1 e⁻ formando Na⁺; Cl capta 1 e⁻ formando Cl⁻.',
              en: 'Na transfers 1 e⁻ forming Na⁺; Cl gains 1 e⁻ forming Cl⁻.',
            },
            {
              es: 'Ambos completan el octeto y se atraen en una red cúbica.',
              en: 'Both complete an octet and attract in a cubic crystal lattice.',
            },
          ],
          {
            es: 'Red cristalina iónica Na⁺Cl⁻',
            en: 'Ionic crystal lattice Na⁺Cl⁻',
          },
        ],
        {
          es: '\\text{Metal} + \\text{No metal} \\rightarrow \\text{Red cristalina iónica}',
          en: '\\text{Metal} + \\text{Nonmetal} \\rightarrow \\text{Ionic crystal lattice}',
        },
        'atom_builder',
        [
          {
            es: '¿Por qué la sal común sólida NO conduce la electricidad pero el agua salada SÍ?',
            en: 'Why does solid table salt NOT conduct electricity while salt water DOES?',
          },
          [
            {
              es: 'En sólido los iones están fijos; disueltos pueden moverse libremente',
              en: 'In a solid, ions are locked in place; dissolved, they move freely',
            },
            { es: 'El agua crea electrones', en: 'Water creates electrons' },
            { es: 'La sal sólida no tiene iones', en: 'Solid salt has no ions' },
          ],
          0,
          {
            es: 'Conducir corriente exige cargas eléctricas con libertad de movimiento.',
            en: 'Conducting electric current requires charges free to move.',
          },
        ],
        [
          {
            es: '¿Cuál de los siguientes compuestos es iónico?',
            en: 'Which of the following compounds is ionic?',
          },
          [{ es: 'CO₂', en: 'CO₂' }, { es: 'KBr', en: 'KBr' }, { es: 'CH₄', en: 'CH₄' }],
          1,
          {
            es: 'Potasio (metal alcalino) + Bromo (halógeno no metal).',
            en: 'Potassium (alkali metal) + Bromine (nonmetal halogen).',
          },
        ],
      ],
      [
        'eso-c-03-2',
        { es: 'Enlace Covalente y Moléculas', en: 'Covalent Bonding & Molecules' },
        {
          es: 'Compartición de pares de electrones entre no metales (simple, doble y triple).',
          en: 'Sharing of electron pairs between nonmetals (single, double, and triple bonds).',
        },
        [
          {
            es: 'Se forma entre no metales que comparten 1, 2 o 3 pares de electrones.',
            en: 'Forms between nonmetals that share 1, 2, or 3 pairs of electrons.',
          },
          {
            es: 'Sustancias moleculares (H₂O, O₂, CO₂) tienen bajos puntos de fusión y no conducen electricidad.',
            en: 'Molecular substances (H₂O, O₂, CO₂) have low melting points and do not conduct electricity.',
          },
          {
            es: 'Redes covalentes (diamante, cuarzo) son durísimas con altísimos puntos de fusión.',
            en: 'Covalent networks (diamond, quartz) are very hard with extremely high melting points.',
          },
        ],
        [
          {
            es: 'Representa los enlaces en el agua (H₂O) y el dióxido de carbono (CO₂).',
            en: 'Represent the bonds in water (H₂O) and carbon dioxide (CO₂).',
          },
          [
            {
              es: 'H₂O: dos enlaces simples H−O−H con dos pares libres en el O.',
              en: 'H₂O: two single bonds H−O−H with two lone pairs on O.',
            },
            {
              es: 'CO₂: dos enlaces dobles O=C=O (geometría lineal).',
              en: 'CO₂: two double bonds O=C=O (linear geometry).',
            },
          ],
          { es: 'H−O−H  y  O=C=O', en: 'H−O−H  and  O=C=O' },
        ],
        {
          es: '\\text{No metal} + \\text{No metal} \\rightarrow \\text{Compartición de } e^-',
          en: '\\text{Nonmetal} + \\text{Nonmetal} \\rightarrow \\text{Sharing of } e^-',
        },
        'atom_builder',
        [
          {
            es: '¿Cuántos pares de electrones comparten los dos átomos de nitrógeno en N₂?',
            en: 'How many electron pairs are shared between the two nitrogen atoms in N₂?',
          },
          [
            { es: '1 (simple)', en: '1 (single)' },
            { es: '2 (doble)', en: '2 (double)' },
            { es: '3 (triple enlace N≡N)', en: '3 (triple bond N≡N)' },
          ],
          2,
          {
            es: 'Cada N tiene 5 e⁻ de valencia y necesita compartir 3 para llegar a 8.',
            en: 'Each N has 5 valence e⁻ and must share 3 pairs to reach 8.',
          },
        ],
        [
          {
            es: 'El diamante es extremadamente duro porque es:',
            en: 'Diamond is extraordinarily hard because it is:',
          },
          [
            { es: 'Un cristal iónico', en: 'An ionic crystal' },
            {
              es: 'Una red covalente 3D de átomos de carbono',
              en: 'A 3D covalent network of carbon atoms',
            },
            { es: 'Un metal', en: 'A metal' },
          ],
          1,
          {
            es: 'Cada carbono forma cuatro enlaces covalentes fuertes en tetraedro.',
            en: 'Each carbon forms four strong covalent bonds in a tetrahedron.',
          },
        ],
      ],
      [
        'eso-c-03-3',
        {
          es: 'Enlace Metálico y Comparativa de Materiales',
          en: 'Metallic Bonding & Material Comparison',
        },
        {
          es: 'Mar de electrones deslocalizados explicando ductilidad, brillo y conductividad.',
          en: 'Sea of delocalized electrons explaining ductility, luster, and conductivity.',
        },
        [
          {
            es: 'En metales, cationes ordenados comparten una nube móvil de electrones de valencia.',
            en: 'In metals, ordered cations share a mobile cloud of valence electrons.',
          },
          {
            es: 'La nube móvil explica la gran conductividad eléctrica y térmica en estado sólido.',
            en: 'The mobile electron sea explains high electrical and thermal conductivity as solids.',
          },
          {
            es: 'Al deformar el metal las capas deslizan sin repulsiones bruscas → maleables y dúctiles.',
            en: 'When deformed, metal layers slide without sudden repulsion → malleable and ductile.',
          },
        ],
        [
          {
            es: 'Una sustancia sólida conduce electricidad en sólido, brilla y se puede estirar en hilos. ¿Qué enlace tiene?',
            en: 'A solid conducts electricity as a solid, shines, and can be drawn into wires. What type of bonding does it have?',
          },
          [
            {
              es: 'Conductividad en sólido + ductilidad + brillo son la firma del enlace metálico.',
              en: 'Solid conductivity + ductility + luster are the signature of metallic bonding.',
            },
          ],
          { es: 'Enlace metálico', en: 'Metallic bonding' },
        ],
        {
          es: '\\text{Metal} + \\text{Metal} \\rightarrow \\text{Cationes} + \\text{mar de } e^-',
          en: '\\text{Metal} + \\text{Metal} \\rightarrow \\text{Cations} + \\text{sea of } e^-',
        },
        'atom_builder',
        [
          {
            es: '¿Qué propiedad distingue a un metal de un cristal iónico al golpearlo con un martillo?',
            en: 'What property distinguishes a metal from an ionic crystal when struck with a hammer?',
          },
          [
            {
              es: 'El metal se deforma (maleable) y el iónico se fractura (frágil)',
              en: 'The metal deforms (malleable) while the ionic crystal shatters (brittle)',
            },
            { es: 'El metal se rompe en polvo', en: 'The metal crumbles into powder' },
            { es: 'Ambos son gaseosos', en: 'Both are gases' },
          ],
          0,
          {
            es: 'Al desplazar capas en un cristal iónico coinciden iones del mismo signo y se repelen.',
            en: 'Shifting layers in an ionic crystal aligns like-charged ions, causing repulsion and cleavage.',
          },
        ],
        [
          {
            es: 'El cobre se emplea en cables eléctricos por:',
            en: 'Copper is used in electrical wiring because of:',
          },
          [
            {
              es: 'Su nube de electrones deslocalizados de alta movilidad',
              en: 'Its highly mobile cloud of delocalized electrons',
            },
            { es: 'Ser un cristal covalente', en: 'Being a covalent network crystal' },
            { es: 'No tener protones', en: 'Having no protons' },
          ],
          0,
          {
            es: 'Los electrones libres transportan corriente con mínima resistencia.',
            en: 'Free electrons carry current with minimal resistance.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-c-04',
    { es: '3º–4º ESO', en: 'Middle School · Grades 8–10' },
    {
      es: 'Tema 4: Formulación y Nomenclatura Inorgánica (IUPAC)',
      en: 'Topic 4: Inorganic Formulas & IUPAC Nomenclature',
    },
    {
      es: 'Números de oxidación, óxidos, hidruros, sales binarias, hidróxidos y oxoácidos básicos.',
      en: 'Oxidation numbers, oxides, hydrides, binary salts, hydroxides, and common oxoacids.',
    },
    'chemistry',
    [
      [
        'eso-c-04-1',
        { es: 'Óxidos e Hidruros', en: 'Oxides & Hydrides' },
        {
          es: 'Reglas de composición (prefijos) y números de oxidación (Stock) según IUPAC.',
          en: 'Composition prefixes and Stock oxidation-number naming rules under IUPAC.',
        },
        [
          {
            es: 'En óxidos el oxígeno actúa con −2; se intercambian valencias y se simplifica si es posible.',
            en: 'In oxides, oxygen has oxidation state −2; cross valences and simplify when possible.',
          },
          {
            es: 'Fe₂O₃ = trióxido de dihierro u óxido de hierro(III).',
            en: 'Fe₂O₃ = diiron trioxide or iron(III) oxide.',
          },
          {
            es: 'Hidruros metálicos (NaH) tienen H⁻¹; hidrácidos (HCl, H₂S) tienen H⁺¹.',
            en: 'Metal hydrides (NaH) have H⁻¹; binary acids (HCl, H₂S) have H⁺¹.',
          },
        ],
        [
          {
            es: 'Formula el óxido de aluminio (Al³⁺, O²⁻) y nombra CO₂.',
            en: 'Write the formula for aluminum oxide (Al³⁺, O²⁻) and name CO₂.',
          },
          [
            {
              es: 'Intercambio: Al₂O₃.',
              en: 'Cross valences: Al₂O₃.',
            },
            {
              es: 'CO₂ = dióxido de carbono.',
              en: 'CO₂ = carbon dioxide.',
            },
          ],
          { es: 'Al₂O₃ y dióxido de carbono', en: 'Al₂O₃ and carbon dioxide' },
        ],
        {
          es: '\\mathrm{M}^{x+} + \\mathrm{O}^{2-} \\rightarrow \\mathrm{M}_2\\mathrm{O}_x',
          en: '\\mathrm{M}^{x+} + \\mathrm{O}^{2-} \\rightarrow \\mathrm{M}_2\\mathrm{O}_x',
        },
        'atom_builder',
        [
          {
            es: '¿Cuál es la fórmula del óxido de hierro(II)?',
            en: 'What is the formula for iron(II) oxide?',
          },
          [{ es: 'Fe₂O₃', en: 'Fe₂O₃' }, { es: 'FeO', en: 'FeO' }, { es: 'FeO₂', en: 'FeO₂' }],
          1,
          {
            es: 'Fe²⁺ y O²⁻ dan Fe₂O₂, que se simplifica a FeO.',
            en: 'Fe²⁺ and O²⁻ give Fe₂O₂, which simplifies to FeO.',
          },
        ],
        [
          {
            es: 'El nombre sistemático (prefijos) de SO₃ es:',
            en: 'The systematic prefix name of SO₃ is:',
          },
          [
            { es: 'Óxido de azufre', en: 'Sulfur oxide' },
            { es: 'Trióxido de azufre', en: 'Sulfur trioxide' },
            { es: 'Ácido sulfúrico', en: 'Sulfuric acid' },
          ],
          1,
          {
            es: 'Indica exactamente tres oxígenos y un azufre.',
            en: 'It specifies exactly one sulfur and three oxygen atoms.',
          },
        ],
      ],
      [
        'eso-c-04-2',
        { es: 'Sales Binarias e Hidróxidos', en: 'Binary Salts & Hydroxides' },
        {
          es: 'Combinaciones metal + no metal (-uro) y bases con grupo hidróxido (OH⁻).',
          en: 'Metal + nonmetal (-ide) combinations and bases containing the hydroxide group (OH⁻).',
        },
        [
          {
            es: 'Sales binarias: no metal acabado en -uro + metal (CaCl₂ = dicloruro de calcio).',
            en: 'Binary salts: metal + nonmetal ending in -ide (CaCl₂ = calcium chloride).',
          },
          {
            es: 'Hidróxidos: metal + (OH)ₙ, donde n es la valencia del metal.',
            en: 'Hydroxides: metal + (OH)ₙ, where n is the metal’s charge.',
          },
          {
            es: 'NaOH (hidróxido de sodio) y Ca(OH)₂ son bases muy utilizadas en industria.',
            en: 'NaOH (sodium hydroxide) and Ca(OH)₂ are widely used industrial bases.',
          },
        ],
        [
          {
            es: 'Formula el hidróxido de calcio (Ca²⁺) y nombra MgCl₂.',
            en: 'Write the formula for calcium hydroxide (Ca²⁺) and name MgCl₂.',
          },
          [
            { es: 'Ca(OH)₂.', en: 'Ca(OH)₂.' },
            {
              es: 'MgCl₂ = dicloruro de magnesio / cloruro de magnesio.',
              en: 'MgCl₂ = magnesium dichloride / magnesium chloride.',
            },
          ],
          { es: 'Ca(OH)₂ y cloruro de magnesio', en: 'Ca(OH)₂ and magnesium chloride' },
        ],
        {
          es: '\\mathrm{M}^{n+} + n\\,\\mathrm{OH}^- \\rightarrow \\mathrm{M}(\\mathrm{OH})_n',
          en: '\\mathrm{M}^{n+} + n\\,\\mathrm{OH}^- \\rightarrow \\mathrm{M}(\\mathrm{OH})_n',
        },
        'ph_scale',
        [
          {
            es: '¿Cuál es la fórmula del hidróxido de aluminio (Al³⁺)?',
            en: 'What is the formula for aluminum hydroxide (Al³⁺)?',
          },
          [
            { es: 'AlOH₃', en: 'AlOH₃' },
            { es: 'Al(OH)₃', en: 'Al(OH)₃' },
            { es: 'Al₃OH', en: 'Al₃OH' },
          ],
          1,
          {
            es: 'El paréntesis indica que hay 3 grupos hidróxido completos.',
            en: 'Parentheses indicate 3 complete hydroxide groups.',
          },
        ],
        [
          {
            es: '¿Cómo se nombra KI?',
            en: 'How is KI named?',
          },
          [
            { es: 'Yoduro de potasio', en: 'Potassium iodide' },
            { es: 'Óxido de potasio', en: 'Potassium oxide' },
            { es: 'Hidruro de potasio', en: 'Potassium hydride' },
          ],
          0,
          {
            es: 'Sal binaria de potasio (K) y yodo (I).',
            en: 'Binary salt of potassium (K) and iodine (I).',
          },
        ],
      ],
      [
        'eso-c-04-3',
        { es: 'Ácidos Comunes y Oxisales Esenciales', en: 'Common Acids & Essential Oxosalts' },
        {
          es: 'Reconocimiento práctico de HCl, H₂SO₄, HNO₃, H₂CO₃ y sus sales (sulfatos, nitratos, carbonatos).',
          en: 'Practical recognition of HCl, H₂SO₄, HNO₃, H₂CO₃ and their salts (sulfates, nitrates, carbonates).',
        },
        [
          {
            es: 'HCl (ácido clorhídrico), H₂SO₄ (ácido sulfúrico), HNO₃ (ácido nítrico), H₂CO₃ (carbónico).',
            en: 'HCl (hydrochloric acid), H₂SO₄ (sulfuric acid), HNO₃ (nitric acid), H₂CO₃ (carbonic acid).',
          },
          {
            es: 'Al sustituir H⁺ por un metal se obtienen sales: Na₂SO₄ (sulfato de sodio), CaCO₃ (carbonato de calcio).',
            en: 'Replacing H⁺ with a metal gives salts: Na₂SO₄ (sodium sulfate), CaCO₃ (calcium carbonate).',
          },
          {
            es: 'Comprobar siempre que la suma de números de oxidación del compuesto neutro sea 0.',
            en: 'Always verify that the sum of oxidation numbers in a neutral compound equals 0.',
          },
        ],
        [
          {
            es: 'Halla el número de oxidación del azufre en H₂SO₄.',
            en: 'Find the oxidation number of sulfur in H₂SO₄.',
          },
          [
            {
              es: '2(+1) + x + 4(−2) = 0 ⇒ 2 + x − 8 = 0 ⇒ x = +6.',
              en: '2(+1) + x + 4(−2) = 0 ⇒ 2 + x − 8 = 0 ⇒ x = +6.',
            },
          ],
          { es: 'S actúa con +6', en: 'S has oxidation state +6' },
        ],
        {
          es: '\\sum \\text{números de oxidación} = 0',
          en: '\\sum \\text{oxidation numbers} = 0',
        },
        'ph_scale',
        [
          {
            es: '¿Cuál es la fórmula del carbonato de calcio (caliza/mármol)?',
            en: 'What is the formula for calcium carbonate (limestone/marble)?',
          },
          [
            { es: 'CaCO₃', en: 'CaCO₃' },
            { es: 'Ca(NO₃)₂', en: 'Ca(NO₃)₂' },
            { es: 'CaSO₄', en: 'CaSO₄' },
          ],
          0,
          {
            es: 'Ca²⁺ combinado con el anión carbonato CO₃²⁻.',
            en: 'Ca²⁺ paired with the carbonate anion CO₃²⁻.',
          },
        ],
        [
          {
            es: 'El número de oxidación del nitrógeno en HNO₃ es:',
            en: 'The oxidation number of nitrogen in HNO₃ is:',
          },
          [{ es: '+3', en: '+3' }, { es: '+5', en: '+5' }, { es: '−3', en: '−3' }],
          1,
          {
            es: '+1 + x + 3(−2) = 0 ⇒ x = +5.',
            en: '+1 + x + 3(−2) = 0 ⇒ x = +5.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-c-05',
    { es: '3º–4º ESO', en: 'Middle School · Grades 8–10' },
    {
      es: 'Tema 5: Reacciones Químicas, Mol y Estequiometría',
      en: 'Topic 5: Chemical Reactions, the Mole & Stoichiometry',
    },
    {
      es: 'Ley de Lavoisier, ajuste de ecuaciones, concepto de mol, masa molar y cálculos masa-masa.',
      en: 'Lavoisier’s law, balancing equations, the mole concept, molar mass, and mass-to-mass calculations.',
    },
    'chemistry',
    [
      [
        'eso-c-05-1',
        {
          es: 'Ley de Lavoisier y Ajuste de Ecuaciones',
          en: 'Lavoisier’s Law & Balancing Equations',
        },
        {
          es: 'Conservación de la masa y ajuste de coeficientes estequiométricos sin tocar subíndices.',
          en: 'Conservation of mass and balancing stoichiometric coefficients without altering subscripts.',
        },
        [
          {
            es: 'En toda reacción química la masa total de reactivos iguala la de productos (Lavoisier).',
            en: 'In any chemical reaction, total reactant mass equals total product mass (Lavoisier).',
          },
          {
            es: 'Ajustar consiste en igualar el número de átomos de cada elemento a ambos lados.',
            en: 'Balancing means matching the number of atoms of each element on both sides.',
          },
          {
            es: 'Nunca se modifican los subíndices de las fórmulas, solo los coeficientes delante.',
            en: 'Never change subscripts inside formulas; only adjust coefficients in front.',
          },
        ],
        [
          {
            es: 'Ajusta la síntesis de agua: H₂ + O₂ → H₂O.',
            en: 'Balance the synthesis of water: H₂ + O₂ → H₂O.',
          },
          [
            {
              es: 'A la izquierda hay 2 O ⇒ ponemos 2 delante de H₂O (4 H).',
              en: 'On the left there are 2 O ⇒ place 2 in front of H₂O (4 H).',
            },
            {
              es: 'Ponemos 2 delante de H₂: 2 H₂ + O₂ → 2 H₂O.',
              en: 'Place 2 in front of H₂: 2 H₂ + O₂ → 2 H₂O.',
            },
          ],
          { es: '2 H₂ + O₂ → 2 H₂O', en: '2 H₂ + O₂ → 2 H₂O' },
        ],
        {
          es: 'm_{\\text{reactivos}} = m_{\\text{productos}}',
          en: 'm_{\\text{reactants}} = m_{\\text{products}}',
        },
        'atom_builder',
        [
          {
            es: 'Al ajustar __ N₂ + __ H₂ → __ NH₃, los coeficientes mínimos son:',
            en: 'When balancing __ N₂ + __ H₂ → __ NH₃, the smallest whole-number coefficients are:',
          },
          [
            { es: '1, 3, 2', en: '1, 3, 2' },
            { es: '1, 2, 2', en: '1, 2, 2' },
            { es: '2, 3, 2', en: '2, 3, 2' },
          ],
          0,
          {
            es: '2 N y 6 H a ambos lados: N₂ + 3 H₂ → 2 NH₃.',
            en: '2 N and 6 H on both sides: N₂ + 3 H₂ → 2 NH₃.',
          },
        ],
        [
          {
            es: 'Si reaccionan completamente 12 g de C con 32 g de O₂ para dar CO₂, se forman:',
            en: 'If 12 g of C react completely with 32 g of O₂ to form CO₂, how much CO₂ is produced?',
          },
          [{ es: '20 g', en: '20 g' }, { es: '44 g', en: '44 g' }, { es: '32 g', en: '32 g' }],
          1,
          {
            es: 'Conservación de la masa: 12 + 32 = 44 g.',
            en: 'Conservation of mass: 12 + 32 = 44 g.',
          },
        ],
      ],
      [
        'eso-c-05-2',
        { es: 'El Mol y la Masa Molar', en: 'The Mole & Molar Mass' },
        {
          es: 'Número de Avogadro (6,022×10²³) y conversión entre gramos, moles y moléculas.',
          en: 'Avogadro’s number (6.022×10²³) and converting among grams, moles, and molecules.',
        },
        [
          {
            es: '1 mol contiene siempre 6,022×10²³ entidades (átomos o moléculas).',
            en: '1 mole always contains 6.022×10²³ entities (atoms or molecules).',
          },
          {
            es: 'Masa molar M (g/mol) coincide numéricamente con la masa molecular en u.',
            en: 'Molar mass M (g/mol) matches molecular mass in u numerically.',
          },
          {
            es: 'n = m / M (moles = masa en gramos / masa molar).',
            en: 'n = m / M (moles = mass in grams / molar mass).',
          },
        ],
        [
          {
            es: '¿Cuántos moles hay en 36 g de agua (M = 18 g/mol)?',
            en: 'How many moles are in 36 g of water (M = 18 g/mol)?',
          },
          [
            {
              es: 'n = 36 / 18 = 2 moles de H₂O.',
              en: 'n = 36 / 18 = 2 moles of H₂O.',
            },
          ],
          { es: '2 moles', en: '2 moles' },
        ],
        {
          es: 'n = \\frac{m}{M} \\;;\\; N = n \\cdot N_A',
          en: 'n = \\frac{m}{M} \\;;\\; N = n \\cdot N_A',
        },
        'atom_builder',
        [
          {
            es: 'La masa molar del CO₂ (C = 12, O = 16) es:',
            en: 'The molar mass of CO₂ (C = 12, O = 16) is:',
          },
          [
            { es: '28 g/mol', en: '28 g/mol' },
            { es: '44 g/mol', en: '44 g/mol' },
            { es: '32 g/mol', en: '32 g/mol' },
          ],
          1,
          {
            es: '12 + 2·16 = 44 g/mol.',
            en: '12 + 2·16 = 44 g/mol.',
          },
        ],
        [
          {
            es: '¿Qué tiene más moléculas: 1 mol de H₂ o 1 mol de CO₂?',
            en: 'Which has more molecules: 1 mole of H₂ or 1 mole of CO₂?',
          },
          [
            { es: '1 mol de CO₂', en: '1 mole of CO₂' },
            { es: '1 mol de H₂', en: '1 mole of H₂' },
            {
              es: 'Tienen exactamente el mismo número (N_A)',
              en: 'They have the exact same number (N_A)',
            },
          ],
          2,
          {
            es: 'Un mol de cualquier sustancia contiene siempre 6,022×10²³ partículas.',
            en: 'One mole of any substance always contains 6.022×10²³ particles.',
          },
        ],
      ],
      [
        'eso-c-05-3',
        {
          es: 'Cálculos Estequiométricos y Ácidos-Bases',
          en: 'Stoichiometric Calculations & Acids-Bases',
        },
        {
          es: 'Proporciones molares en reacciones reales y neutralización ácido + base → sal + agua.',
          en: 'Mole ratios in real reactions and acid + base → salt + water neutralization.',
        },
        [
          {
            es: 'Paso 1: pasa gramos a moles; Paso 2: usa proporción molar; Paso 3: pasa moles a gramos.',
            en: 'Step 1: convert grams to moles; Step 2: use mole ratio; Step 3: convert moles to grams.',
          },
          {
            es: 'La escala de pH va de 0 (muy ácido) a 14 (muy básico), con pH = 7 neutro.',
            en: 'The pH scale runs from 0 (strongly acidic) to 14 (strongly basic), with pH = 7 neutral.',
          },
          {
            es: 'Neutralización: HCl + NaOH → NaCl + H₂O.',
            en: 'Neutralization: HCl + NaOH → NaCl + H₂O.',
          },
        ],
        [
          {
            es: 'En 2 H₂ + O₂ → 2 H₂O, ¿cuántos moles de H₂O se producen con 3 moles de O₂ (H₂ en exceso)?',
            en: 'In 2 H₂ + O₂ → 2 H₂O, how many moles of H₂O form from 3 moles of O₂ (excess H₂)?',
          },
          [
            {
              es: 'Proporción 1 mol O₂ → 2 mol H₂O.',
              en: 'Ratio 1 mol O₂ → 2 mol H₂O.',
            },
            {
              es: '3 × 2 = 6 moles de H₂O (108 g).',
              en: '3 × 2 = 6 moles of H₂O (108 g).',
            },
          ],
          { es: '6 moles de H₂O', en: '6 moles of H₂O' },
        ],
        {
          es: '\\text{Ácido} + \\text{Base} \\rightarrow \\text{Sal} + \\mathrm{H_2O}',
          en: '\\text{Acid} + \\text{Base} \\rightarrow \\text{Salt} + \\mathrm{H_2O}',
        },
        'ph_scale',
        [
          {
            es: 'El zumo de limón (pH ≈ 2,5) es una disolución:',
            en: 'Lemon juice (pH ≈ 2.5) is a solution that is:',
          },
          [
            { es: 'Ácida', en: 'Acidic' },
            { es: 'Neutra', en: 'Neutral' },
            { es: 'Básica', en: 'Basic' },
          ],
          0,
          {
            es: 'Todo pH menor que 7 indica carácter ácido.',
            en: 'Any pH below 7 indicates acidic character.',
          },
        ],
        [
          {
            es: 'Una reacción que libera calor al entorno (como la combustión) es:',
            en: 'A reaction that releases heat to its surroundings (such as combustion) is:',
          },
          [
            { es: 'Endotérmica', en: 'Endothermic' },
            { es: 'Exotérmica', en: 'Exothermic' },
            { es: 'Neutra', en: 'Neutral' },
          ],
          1,
          {
            es: 'Exotérmica significa salida de energía térmica hacia fuera.',
            en: 'Exothermic means thermal energy flows outward.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-c-06',
    { es: '4º ESO', en: 'Middle School · Grade 10' },
    {
      es: 'Tema 6: Introducción a la Química del Carbono',
      en: 'Topic 6: Introduction to Organic Chemistry',
    },
    {
      es: 'Tetravalencia del carbono, hidrocarburos (alcanos, alquenos, alquinos) y grupos funcionales cotidianos.',
      en: 'Tetravalence of carbon, hydrocarbons (alkanes, alkenes, alkynes), and everyday functional groups.',
    },
    'chemistry',
    [
      [
        'eso-c-06-1',
        {
          es: 'El Átomo de Carbono y los Alcanos',
          en: 'The Carbon Atom & Alkanes',
        },
        {
          es: 'Por qué el carbono forma millones de compuestos, cadenas lineales y prefijos met-, et-, prop-, but-.',
          en: 'Why carbon forms millions of compounds, straight chains, and prefixes meth-, eth-, prop-, but-.',
        },
        [
          {
            es: 'El carbono tiene 4 electrones de valencia y forma siempre 4 enlaces covalentes.',
            en: 'Carbon has 4 valence electrons and always forms 4 covalent bonds.',
          },
          {
            es: 'Alcanos (solo enlaces simples C−C): fórmula general CₙH₂ₙ₊₂.',
            en: 'Alkanes (single C−C bonds only): general formula CₙH₂ₙ₊₂.',
          },
          {
            es: 'Prefijos: met (1C), et (2C), prop (3C), but (4C), pent (5C), hex (6C).',
            en: 'Prefixes: meth (1C), eth (2C), prop (3C), but (4C), pent (5C), hex (6C).',
          },
        ],
        [
          {
            es: 'Escribe la fórmula del propano y del butano.',
            en: 'Write the chemical formulas of propane and butane.',
          },
          [
            {
              es: 'Propano (n = 3): C₃H₈ (CH₃−CH₂−CH₃).',
              en: 'Propane (n = 3): C₃H₈ (CH₃−CH₂−CH₃).',
            },
            {
              es: 'Butano (n = 4): C₄H₁₀.',
              en: 'Butane (n = 4): C₄H₁₀.',
            },
          ],
          { es: 'C₃H₈ y C₄H₁₀', en: 'C₃H₈ and C₄H₁₀' },
        ],
        {
          es: '\\text{Alcanos: } \\mathrm{C}_n\\mathrm{H}_{2n+2}',
          en: '\\text{Alkanes: } \\mathrm{C}_n\\mathrm{H}_{2n+2}',
        },
        'atom_builder',
        [
          {
            es: '¿Cuántos enlaces covalentes forma cada átomo de carbono en compuestos orgánicos estables?',
            en: 'How many covalent bonds does each carbon atom form in stable organic compounds?',
          },
          [{ es: '2', en: '2' }, { es: '4', en: '4' }, { es: '6', en: '6' }],
          1,
          {
            es: 'La tetravalencia del carbono permite cadenas, anillos y enlaces múltiples.',
            en: 'Carbon’s tetravalence enables chains, rings, and multiple bonds.',
          },
        ],
        [
          {
            es: 'El compuesto CH₄ es el componente principal del gas natural y se llama:',
            en: 'The compound CH₄ is the main component of natural gas and is called:',
          },
          [
            { es: 'Etano', en: 'Ethane' },
            { es: 'Metano', en: 'Methane' },
            { es: 'Propano', en: 'Propane' },
          ],
          1,
          {
            es: '1 carbono + sufijo -ano = metano.',
            en: '1 carbon + -ane suffix = methane.',
          },
        ],
      ],
      [
        'eso-c-06-2',
        {
          es: 'Alquenos, Alquinos e Hidrocarburos Cíclicos',
          en: 'Alkenes, Alkynes & Cyclic Hydrocarbons',
        },
        {
          es: 'Enlaces dobles (-eno) y triples (-ino) e importancia del eteno y acetileno.',
          en: 'Double (-ene) and triple (-yne) bonds and the role of ethene and acetylene.',
        },
        [
          {
            es: 'Alquenos (un enlace doble C=C): terminación -eno (CₙH₂ₙ).',
            en: 'Alkenes (one C=C double bond): ending -ene (CₙH₂ₙ).',
          },
          {
            es: 'Alquinos (un enlace triple C≡C): terminación -ino (CₙH₂ₙ₋₂).',
            en: 'Alkynes (one C≡C triple bond): ending -yne (CₙH₂ₙ₋₂).',
          },
          {
            es: 'La numeración de la cadena da el localizador más bajo al enlace múltiple.',
            en: 'Chain numbering gives the lowest locant to the multiple bond.',
          },
        ],
        [
          {
            es: 'Nombra CH₂=CH−CH₂−CH₃.',
            en: 'Name CH₂=CH−CH₂−CH₃.',
          },
          [
            {
              es: 'Cadena de 4 carbonos (but-) con doble enlace en posición 1 ⇒ but-1-eno.',
              en: '4-carbon chain (but-) with a double bond at position 1 ⇒ but-1-ene.',
            },
          ],
          { es: 'but-1-eno', en: 'but-1-ene' },
        ],
        {
          es: '\\text{Alquenos: } \\mathrm{C}_n\\mathrm{H}_{2n} \\;;\\; \\text{Alquinos: } \\mathrm{C}_n\\mathrm{H}_{2n-2}',
          en: '\\text{Alkenes: } \\mathrm{C}_n\\mathrm{H}_{2n} \\;;\\; \\text{Alkynes: } \\mathrm{C}_n\\mathrm{H}_{2n-2}',
        },
        'atom_builder',
        [
          {
            es: '¿Qué fórmula molecular corresponde al etino (acetileno)?',
            en: 'Which molecular formula corresponds to ethyne (acetylene)?',
          },
          [{ es: 'C₂H₆', en: 'C₂H₆' }, { es: 'C₂H₄', en: 'C₂H₄' }, { es: 'C₂H₂', en: 'C₂H₂' }],
          2,
          {
            es: 'H−C≡C−H tiene 2 carbonos y 2 hidrógenos.',
            en: 'H−C≡C−H has 2 carbons and 2 hydrogens.',
          },
        ],
        [
          {
            es: 'El sufijo -eno indica la presencia de:',
            en: 'The suffix -ene indicates the presence of:',
          },
          [
            { es: 'Un enlace doble C=C', en: 'A C=C double bond' },
            { es: 'Un grupo alcohol', en: 'An alcohol group' },
            { es: 'Solo enlaces simples', en: 'Single bonds only' },
          ],
          0,
          {
            es: 'Por ejemplo eteno (etileno), base del polietileno.',
            en: 'For example ethene (ethylene), the monomer for polyethylene.',
          },
        ],
      ],
      [
        'eso-c-06-3',
        {
          es: 'Grupos Funcionales Cotidianos y Biomoléculas',
          en: 'Everyday Functional Groups & Biomolecules',
        },
        {
          es: 'Alcoholes (−OH), ácidos carboxílicos (−COOH), glúcidos, lípidos y proteínas.',
          en: 'Alcohols (−OH), carboxylic acids (−COOH), carbohydrates, lipids, and proteins.',
        },
        [
          {
            es: 'Alcoholes: grupo −OH (etanol CH₃−CH₂OH).',
            en: 'Alcohols: −OH group (ethanol CH₃−CH₂OH).',
          },
          {
            es: 'Ácidos carboxílicos: grupo −COOH (ácido etanoico/acético del vinagre).',
            en: 'Carboxylic acids: −COOH group (ethanoic/acetic acid in vinegar).',
          },
          {
            es: 'Las biomoléculas orgánicas constituyen la química de los seres vivos.',
            en: 'Organic biomolecules form the chemistry of living organisms.',
          },
        ],
        [
          {
            es: 'Identifica el grupo funcional de CH₃−CH₂−OH y nómbralo.',
            en: 'Identify the functional group in CH₃−CH₂−OH and name the compound.',
          },
          [
            {
              es: 'Contiene −OH sobre cadena de 2 carbonos ⇒ etanol.',
              en: 'Contains −OH on a 2-carbon chain ⇒ ethanol.',
            },
          ],
          { es: 'Alcohol (etanol)', en: 'Alcohol (ethanol)' },
        ],
        {
          es: '\\text{Alcohol: } \\mathrm{R-OH} \\;;\\; \\text{Ácido: } \\mathrm{R-COOH}',
          en: '\\text{Alcohol: } \\mathrm{R-OH} \\;;\\; \\text{Acid: } \\mathrm{R-COOH}',
        },
        'atom_builder',
        [
          {
            es: 'El ácido responsable del sabor agrio del vinagre es el ácido etanoico (acético), cuyo grupo es:',
            en: 'The acid responsible for the sour taste of vinegar is ethanoic (acetic) acid, whose group is:',
          },
          [{ es: '−OH', en: '−OH' }, { es: '−COOH', en: '−COOH' }, { es: '−NH₂', en: '−NH₂' }],
          1,
          {
            es: 'El grupo carboxilo −COOH confiere carácter ácido débil.',
            en: 'The carboxyl group −COOH gives weak acidic character.',
          },
        ],
        [
          {
            es: 'La combustión completa de cualquier hidrocarburo produce siempre:',
            en: 'Complete combustion of any hydrocarbon always produces:',
          },
          [
            { es: 'CO₂ y H₂O', en: 'CO₂ and H₂O' },
            { es: 'O₂ y N₂', en: 'O₂ and N₂' },
            { es: 'Sal y agua', en: 'Salt and water' },
          ],
          0,
          {
            es: 'El carbono se oxida a CO₂ y el hidrógeno a H₂O liberando energía.',
            en: 'Carbon oxidizes to CO₂ and hydrogen to H₂O, releasing energy.',
          },
        ],
      ],
    ],
  ],
];
