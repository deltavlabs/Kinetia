import type { TopicTuple } from '../syllabusBuilder';

export const MATH_PRI: TopicTuple[] = [
  [
    'pri-m-01',
    { es: 'Ciclo Inicial–Medio', en: 'Early–Mid Primary' },
    {
      es: 'Tema 1: Números, Cálculo Mental y Multiplicación',
      en: 'Topic 1: Numbers, Mental Math & Multiplication',
    },
    {
      es: 'Valor posicional, suma con llevadas, multiplicación visual y repartos exactos.',
      en: 'Place value, addition with carrying, visual multiplication, and equal sharing.',
    },
    'quiz',
    [
      [
        'pri-m-01-1',
        {
          es: 'Unidades, Decenas, Centenas y Millares',
          en: 'Ones, Tens, Hundreds & Thousands',
        },
        {
          es: 'Entiende cómo cada posición vale 10 veces más que la anterior.',
          en: 'Understand how each place value is 10 times greater than the one to its right.',
        },
        [
          {
            es: 'En 345: hay 3 centenas (300), 4 decenas (40) y 5 unidades (5).',
            en: 'In 345: there are 3 hundreds (300), 4 tens (40), and 5 ones (5).',
          },
          {
            es: 'Diez unidades forman 1 decena; diez decenas forman 1 centena.',
            en: 'Ten ones make 1 ten; ten tens make 1 hundred.',
          },
          {
            es: 'Descomponer números hace las sumas mentales rapidísimas.',
            en: 'Breaking numbers apart makes mental addition super fast.',
          },
        ],
        [
          {
            es: 'Descompón 482 y súmale 15 mentalmente.',
            en: 'Break apart 482 and mentally add 15.',
          },
          [
            {
              es: '482 = 400 + 80 + 2.',
              en: '482 = 400 + 80 + 2.',
            },
            {
              es: '482 + 10 = 492; 492 + 5 = 497.',
              en: '482 + 10 = 492; 492 + 5 = 497.',
            },
          ],
          { es: '497', en: '497' },
        ],
        '482 = 400 + 80 + 2',
        'fraction_visual',
        [
          {
            es: '¿Cuánto vale la cifra 7 en el número 2740?',
            en: 'What is the value of the digit 7 in the number 2,740?',
          },
          ['70', '700', '7'],
          1,
          {
            es: 'Está en la posición de las centenas: 7 × 100 = 700.',
            en: 'It sits in the hundreds place: 7 × 100 = 700.',
          },
        ],
        [
          {
            es: '¿Qué número se forma con 5 centenas, 0 decenas y 6 unidades?',
            en: 'Which number is formed by 5 hundreds, 0 tens, and 6 ones?',
          },
          ['560', '506', '56'],
          1,
          { es: '500 + 0 + 6 = 506.', en: '500 + 0 + 6 = 506.' },
        ],
      ],
      [
        'pri-m-01-2',
        {
          es: 'Multiplicar como Rectángulos de Piezas',
          en: 'Multiplying as Rectangular Arrays',
        },
        {
          es: 'Visualiza las tablas como filas y columnas y usa la propiedad conmutativa.',
          en: 'Visualize multiplication tables as rows and columns using the commutative property.',
        },
        [
          {
            es: '4 × 6 es un rectángulo de 4 filas con 6 piezas en cada fila (24 piezas).',
            en: '4 × 6 is a rectangle of 4 rows with 6 tiles in each row (24 tiles).',
          },
          {
            es: 'El orden no cambia el resultado: 4 × 6 = 6 × 4.',
            en: 'Order does not change the product: 4 × 6 = 6 × 4.',
          },
          {
            es: 'Para multiplicar por 10, 100 o 1000 añadimos uno, dos o tres ceros.',
            en: 'To multiply whole numbers by 10, 100, or 1,000, append one, two, or three zeros.',
          },
        ],
        [
          {
            es: 'En una caja hay 6 filas con 8 lápices cada una. ¿Cuántos lápices hay?',
            en: 'A box has 6 rows with 8 pencils in each row. How many pencils are there?',
          },
          [{ es: '6 × 8 = 48 lápices.', en: '6 × 8 = 48 pencils.' }],
          { es: '48 lápices', en: '48 pencils' },
        ],
        'a \\times b = b \\times a',
        'fraction_visual',
        [
          {
            es: '¿Cuántos chocolates hay en una tableta de 7 filas por 4 columnas?',
            en: 'How many squares are in a chocolate bar with 7 rows and 4 columns?',
          },
          ['28', '24', '11'],
          0,
          { es: '7 × 4 = 28 onzas de chocolate.', en: '7 × 4 = 28 chocolate squares.' },
        ],
        [
          { es: '¿Cuánto es 35 × 100?', en: 'What is 35 × 100?' },
          ['350', '3500', '35000'],
          1,
          {
            es: 'Al multiplicar por 100 desplazamos dos posiciones (dos ceros).',
            en: 'Multiplying by 100 shifts the digits two places left (appending two zeros).',
          },
        ],
      ],
      [
        'pri-m-01-3',
        {
          es: 'Dividir y Repartir en Partes Iguales',
          en: 'Dividing & Sharing Equally',
        },
        {
          es: 'División exacta, resto y comprobación Dividendo = divisor × cociente + resto.',
          en: 'Exact division, remainders, and checking with Dividend = divisor × quotient + remainder.',
        },
        [
          {
            es: 'Dividir es repartir en partes iguales: 20 caramelos entre 4 amigos = 5 cada uno.',
            en: 'Dividing means sharing equally: 20 candies among 4 friends = 5 each.',
          },
          {
            es: 'Si sobran piezas que no se pueden repartir por igual, eso es el resto.',
            en: 'Leftover pieces that cannot be shared equally form the remainder.',
          },
          {
            es: 'El resto siempre debe ser más pequeño que el divisor.',
            en: 'The remainder must always be smaller than the divisor.',
          },
        ],
        [
          {
            es: 'Repartes 26 cromos entre 4 amigos en partes iguales. ¿Cuántos tocan y cuántos sobran?',
            en: 'You share 26 trading cards equally among 4 friends. How many does each get and how many are left over?',
          },
          [
            {
              es: '4 × 6 = 24 y faltan 2 hasta 26.',
              en: '4 × 6 = 24, leaving 2 to reach 26.',
            },
            {
              es: 'Tocan 6 cromos a cada uno y sobran 2.',
              en: 'Each friend gets 6 cards and 2 are left over.',
            },
          ],
          { es: '6 cada uno y resto 2', en: '6 each and remainder 2' },
        ],
        {
          es: '\\text{Dividendo} = \\text{divisor} \\times \\text{cociente} + \\text{resto}',
          en: '\\text{Dividend} = \\text{divisor} \\times \\text{quotient} + \\text{remainder}',
        },
        'fraction_visual',
        [
          {
            es: 'Repartes 36 galletas en cajas de 6. ¿Cuántas cajas llenas?',
            en: 'You pack 36 cookies into boxes of 6. How many full boxes do you fill?',
          },
          ['5', '6', '7'],
          1,
          { es: '36 ÷ 6 = 6 cajas exactas.', en: '36 ÷ 6 = 6 full boxes.' },
        ],
        [
          {
            es: 'Al dividir entre 5, ¿puede quedar un resto de 6?',
            en: 'When dividing by 5, can you have a remainder of 6?',
          },
          [
            {
              es: 'No, el resto debe ser menor que 5',
              en: 'No, the remainder must be less than 5',
            },
            { es: 'Sí, siempre', en: 'Yes, always' },
            { es: 'Solo en lunes', en: 'Only on Mondays' },
          ],
          0,
          {
            es: 'Con 6 todavía podrías repartir 1 más a cada uno quedando resto 1.',
            en: 'With 6 left over you could still give 1 more to each of the 5, leaving remainder 1.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-m-02',
    { es: 'Ciclo Medio–Superior', en: 'Mid–Upper Primary' },
    {
      es: 'Tema 2: Fracciones, Mitades y Decimales',
      en: 'Topic 2: Fractions, Halves & Decimals',
    },
    {
      es: 'Fracciones con porciones visuales, equivalentes, suma de igual denominador y números decimales.',
      en: 'Visual fraction slices, equivalent fractions, like-denominator addition, and decimals.',
    },
    'quiz',
    [
      [
        'pri-m-02-1',
        {
          es: 'Entendiendo las Fracciones con Porciones',
          en: 'Understanding Fractions with Slices',
        },
        {
          es: 'Numerador (cuántas partes coges) y denominador (en cuántas partes iguales se divide).',
          en: 'Numerator (parts taken) and denominator (total equal parts in a whole).',
        },
        [
          {
            es: 'El denominador (abajo) dice en cuántos trozos iguales partimos la pizza.',
            en: 'The denominator (bottom) tells how many equal slices the pizza is cut into.',
          },
          {
            es: 'El numerador (arriba) dice cuántos trozos cogemos.',
            en: 'The numerator (top) tells how many slices we take.',
          },
          {
            es: 'Si numerador = denominador (4/4), tienes la unidad completa (1).',
            en: 'When numerator = denominator (4/4), you have 1 complete whole.',
          },
        ],
        [
          {
            es: 'Una barra de chocolate tiene 8 trozos iguales y te comes 3. ¿Qué fracción queda?',
            en: 'A chocolate bar has 8 equal pieces and you eat 3. What fraction is left?',
          },
          [
            {
              es: 'Quedan 8 − 3 = 5 trozos de 8 ⇒ 5/8.',
              en: '8 − 3 = 5 pieces out of 8 remain ⇒ 5/8.',
            },
          ],
          { es: 'Quedan 5/8', en: '5/8 remains' },
        ],
        {
          es: '\\text{Fracción} = \\frac{\\text{Partes cogidas}}{\\text{Partes totales iguales}}',
          en: '\\text{Fraction} = \\frac{\\text{Parts taken}}{\\text{Total equal parts}}',
        },
        'fraction_visual',
        [
          {
            es: '¿Qué fracción es más grande: 1/2 o 1/4?',
            en: 'Which fraction is larger: 1/2 or 1/4?',
          },
          [
            { es: '1/2 (la mitad)', en: '1/2 (one half)' },
            { es: '1/4 (un cuarto)', en: '1/4 (one quarter)' },
            { es: 'Son iguales', en: 'They are equal' },
          ],
          0,
          {
            es: 'Al partir en menos trozos, cada trozo es más grande.',
            en: 'Cutting into fewer pieces makes each piece larger.',
          },
        ],
        [
          {
            es: '¿Cuántos cuartos necesitas para formar 1 pizza entera?',
            en: 'How many quarters do you need to make 1 whole pizza?',
          },
          ['2', '4', '8'],
          1,
          { es: '4/4 = 1 unidad completa.', en: '4/4 = 1 complete whole.' },
        ],
      ],
      [
        'pri-m-02-2',
        {
          es: 'Fracciones Equivalentes y Sumas Sencillas',
          en: 'Equivalent Fractions & Simple Sums',
        },
        {
          es: 'Distintas fracciones que representan la misma cantidad (1/2 = 2/4 = 3/6).',
          en: 'Different fractions representing the exact same amount (1/2 = 2/4 = 3/6).',
        },
        [
          {
            es: 'Multiplicando arriba y abajo por el mismo número obtienes una fracción equivalente.',
            en: 'Multiplying top and bottom by the same whole number produces an equivalent fraction.',
          },
          {
            es: 'Para sumar fracciones con igual denominador, sumas los numeradores y mantienes el denominador.',
            en: 'To add fractions with the same denominator, add the numerators and keep the denominator.',
          },
          {
            es: 'Ejemplos cotidianos: 1/2 hora = 30 min; 1/4 hora = 15 min.',
            en: 'Everyday examples: 1/2 hour = 30 min; 1/4 hour = 15 min.',
          },
        ],
        [
          {
            es: 'Suma 2/6 + 3/6 y comprueba si 2/4 equivale a 1/2.',
            en: 'Add 2/6 + 3/6 and check whether 2/4 equals 1/2.',
          },
          [
            { es: '2/6 + 3/6 = 5/6.', en: '2/6 + 3/6 = 5/6.' },
            {
              es: '2/4 dividido por 2 arriba y abajo da 1/2 ⇒ sí son equivalentes.',
              en: 'Dividing 2/4 by 2 top and bottom gives 1/2 ⇒ yes, they are equivalent.',
            },
          ],
          { es: '5/6 y Sí, 2/4 = 1/2', en: '5/6 and Yes, 2/4 = 1/2' },
        ],
        '\\frac{a}{c} + \\frac{b}{c} = \\frac{a + b}{c}',
        'fraction_visual',
        [
          {
            es: '¿Qué fracción es equivalente a 1/3?',
            en: 'Which fraction is equivalent to 1/3?',
          },
          ['2/6', '2/5', '3/6'],
          0,
          {
            es: 'Multiplicando numerador y denominador por 2 resulta 2/6.',
            en: 'Multiplying numerator and denominator by 2 gives 2/6.',
          },
        ],
        [
          { es: '¿Cuánto es 3/8 + 2/8?', en: 'What is 3/8 + 2/8?' },
          ['5/16', '5/8', '6/8'],
          1,
          {
            es: 'El tamaño de los trozos (octavos) no cambia: 3 + 2 = 5 octavos.',
            en: 'The slice size (eighths) stays the same: 3 + 2 = 5 eighths.',
          },
        ],
      ],
      [
        'pri-m-02-3',
        { es: 'Números Decimales y Dinero', en: 'Decimal Numbers & Money' },
        {
          es: 'Décimas, centésimas y operaciones con euros y céntimos.',
          en: 'Tenths, hundredths, and everyday money calculations.',
        },
        [
          {
            es: '1 euro = 100 céntimos; 0,50 € es exactamente medio euro (1/2).',
            en: '1 euro = 100 cents; €0.50 is exactly half a euro (1/2).',
          },
          {
            es: 'La primera cifra tras la coma son décimas (0,1); la segunda, centésimas (0,01).',
            en: 'The first digit after the decimal point is tenths (0.1); the second is hundredths (0.01).',
          },
          {
            es: 'Para sumar o restar decimales siempre alineamos la coma decimal.',
            en: 'To add or subtract decimals, always line up the decimal points.',
          },
        ],
        [
          {
            es: 'Compras un cuaderno de 2,40 € y un lápiz de 0,85 €. ¿Cuánto pagas en total?',
            en: 'You buy a €2.40 notebook and a €0.85 pencil. How much do you pay in total?',
          },
          [{ es: '2,40 + 0,85 = 3,25 €.', en: '2.40 + 0.85 = €3.25.' }],
          { es: '3,25 €', en: '€3.25' },
        ],
        {
          es: '1\\,\\text{unidad} = 10\\,\\text{décimas} = 100\\,\\text{centésimas}',
          en: '1\\,\\text{unit} = 10\\,\\text{tenths} = 100\\,\\text{hundredths}',
        },
        'fraction_visual',
        [
          {
            es: '¿Qué número es mayor: 1,5 o 1,25?',
            en: 'Which number is greater: 1.5 or 1.25?',
          },
          [
            { es: '1,5 (equivale a 1,50)', en: '1.5 (equals 1.50)' },
            { es: '1,25', en: '1.25' },
            { es: 'Son iguales', en: 'They are equal' },
          ],
          0,
          {
            es: 'Comparamos décimas: 5 décimas es mayor que 2 décimas.',
            en: 'Compare tenths: 5 tenths is greater than 2 tenths.',
          },
        ],
        [
          {
            es: 'Si pagas 3,60 € con un billete de 5 €, te devuelven:',
            en: 'If you pay €3.60 with a €5 bill, your change is:',
          },
          [
            { es: '1,40 €', en: '€1.40' },
            { es: '2,40 €', en: '€2.40' },
            { es: '1,60 €', en: '€1.60' },
          ],
          0,
          { es: '5,00 − 3,60 = 1,40 €.', en: '5.00 − 3.60 = €1.40.' },
        ],
      ],
    ],
  ],
  [
    'pri-m-03',
    { es: 'Ciclo Medio–Superior', en: 'Mid–Upper Primary' },
    {
      es: 'Tema 3: Geometría, Ángulos, Perímetros y Áreas',
      en: 'Topic 3: Geometry, Angles, Perimeters & Areas',
    },
    {
      es: 'Polígonos, tipos de ángulos, simetrías y cálculo de perímetro y área de rectángulos y triángulos.',
      en: 'Polygons, angle types, symmetry, and perimeter and area of rectangles and triangles.',
    },
    'vectors',
    [
      [
        'pri-m-03-1',
        { es: 'Ángulos y Figuras Geométricas', en: 'Angles & Geometric Shapes' },
        {
          es: 'Ángulo recto (90°), agudo, obtuso, llano y clasificación de triángulos y cuadriláteros.',
          en: 'Right (90°), acute, obtuse, and straight angles; classifying triangles and quadrilaterals.',
        },
        [
          {
            es: 'Ángulo recto = 90° (esquina de un folio); agudo < 90°; obtuso > 90°; llano = 180°.',
            en: 'Right angle = 90° (sheet corner); acute < 90°; obtuse > 90°; straight = 180°.',
          },
          {
            es: 'Triángulo equilátero: 3 lados iguales; isósceles: 2 iguales; escaleno: los 3 distintos.',
            en: 'Equilateral triangle: 3 equal sides; isosceles: 2 equal; scalene: all 3 different.',
          },
          {
            es: 'Los cuadriláteros (cuadrado, rectángulo, rombo, trapecio) tienen 4 lados.',
            en: 'Quadrilaterals (square, rectangle, rhombus, trapezoid) have 4 sides.',
          },
        ],
        [
          {
            es: '¿Qué ángulo forman las agujas del reloj a las 3 en punto?',
            en: 'What angle do the clock hands form at 3 o’clock?',
          },
          [
            {
              es: 'Un cuarto de vuelta completa (360° ÷ 4) = 90° (ángulo recto).',
              en: 'One quarter of a full turn (360° ÷ 4) = 90° (right angle).',
            },
          ],
          { es: '90° (ángulo recto)', en: '90° (right angle)' },
        ],
        {
          es: '\\text{Vuelta completa} = 360^{\\circ} \\; ; \\; \\text{Recto} = 90^{\\circ}',
          en: '\\text{Full turn} = 360^{\\circ} \\; ; \\; \\text{Right angle} = 90^{\\circ}',
        },
        'vector_sum',
        [
          { es: 'Un ángulo de 45° es un ángulo:', en: 'A 45° angle is:' },
          [
            { es: 'Agudo', en: 'Acute' },
            { es: 'Recto', en: 'Right' },
            { es: 'Obtuso', en: 'Obtuse' },
          ],
          0,
          { es: 'Es menor de 90°.', en: 'It measures less than 90°.' },
        ],
        [
          { es: 'Un polígono de 6 lados se llama:', en: 'A 6-sided polygon is called a:' },
          [
            { es: 'Pentágono', en: 'Pentagon' },
            { es: 'Hexágono', en: 'Hexagon' },
            { es: 'Octógono', en: 'Octagon' },
          ],
          1,
          { es: 'Como las celdas de un panal de abejas.', en: 'Like the cells of a honeycomb.' },
        ],
      ],
      [
        'pri-m-03-2',
        {
          es: 'Perímetro y Área de Cuadrados y Rectángulos',
          en: 'Perimeter & Area of Squares & Rectangles',
        },
        {
          es: 'Diferencia entre el borde (perímetro) y la superficie interior (área).',
          en: 'Distinguishing the outer boundary (perimeter) from the inner surface (area).',
        },
        [
          {
            es: 'Perímetro = suma de todos los lados exteriores (se mide en cm, m).',
            en: 'Perimeter = sum of all outer side lengths (measured in cm, m).',
          },
          {
            es: 'Área del rectángulo = base × altura (se mide en cm², m²).',
            en: 'Area of a rectangle = base × height (measured in cm², m²).',
          },
          {
            es: 'Área del triángulo = (base × altura) ÷ 2 (la mitad de un rectángulo).',
            en: 'Area of a triangle = (base × height) ÷ 2 (half of a rectangle).',
          },
        ],
        [
          {
            es: 'Un jardín rectangular mide 8 m de largo y 5 m de ancho. Halla perímetro y área.',
            en: 'A rectangular garden is 8 m long and 5 m wide. Find its perimeter and area.',
          },
          [
            {
              es: 'Perímetro = 8 + 5 + 8 + 5 = 26 m de valla.',
              en: 'Perimeter = 8 + 5 + 8 + 5 = 26 m of fence.',
            },
            {
              es: 'Área = 8 × 5 = 40 m² de césped.',
              en: 'Area = 8 × 5 = 40 m² of grass.',
            },
          ],
          { es: 'Perímetro = 26 m ; Área = 40 m²', en: 'Perimeter = 26 m ; Area = 40 m²' },
        ],
        {
          es: 'P = \\sum \\text{lados} \\; ; \\; A_{\\text{rect}} = b \\times h \\; ; \\; A_{\\text{tri}} = \\frac{b \\times h}{2}',
          en: 'P = \\sum \\text{sides} \\; ; \\; A_{\\text{rect}} = b \\times h \\; ; \\; A_{\\text{tri}} = \\frac{b \\times h}{2}',
        },
        'matrix_scale',
        [
          {
            es: '¿Cuál es el área de un triángulo de base 6 cm y altura 4 cm?',
            en: 'What is the area of a triangle with base 6 cm and height 4 cm?',
          },
          ['24 cm²', '12 cm²', '10 cm²'],
          1,
          { es: '(6 × 4) ÷ 2 = 12 cm².', en: '(6 × 4) ÷ 2 = 12 cm².' },
        ],
        [
          {
            es: 'Para poner una valla alrededor de un patio necesitas calcular su:',
            en: 'To put a fence around a yard, you need to calculate its:',
          },
          [
            { es: 'Perímetro', en: 'Perimeter' },
            { es: 'Área', en: 'Area' },
            { es: 'Peso', en: 'Weight' },
          ],
          0,
          { es: 'La valla rodea el contorno exterior.', en: 'The fence runs along the outer boundary.' },
        ],
      ],
      [
        'pri-m-03-3',
        {
          es: 'Círculo, Simetría y Coordenadas en el Mapa',
          en: 'Circle, Symmetry & Map Coordinates',
        },
        {
          es: 'Radio, diámetro, ejes de simetría y localización en cuadrícula (x, y).',
          en: 'Radius, diameter, lines of symmetry, and locating points on an (x, y) grid.',
        },
        [
          {
            es: 'El diámetro es el doble del radio: D = 2 × r.',
            en: 'Diameter is twice the radius: D = 2 × r.',
          },
          {
            es: 'Una figura es simétrica si al doblarla por su eje ambas mitades coinciden.',
            en: 'A figure is symmetric if folding along its axis makes both halves match exactly.',
          },
          {
            es: 'En un mapa de coordenadas (x, y), primero avanzamos en horizontal y luego subimos en vertical.',
            en: 'On a coordinate grid (x, y), we move across horizontally first and then up vertically.',
          },
        ],
        [
          {
            es: 'Una rueda de bici tiene un radio de 30 cm. ¿Cuánto mide su diámetro?',
            en: 'A bicycle wheel has a radius of 30 cm. How long is its diameter?',
          },
          [{ es: 'Diámetro = 2 × 30 cm = 60 cm.', en: 'Diameter = 2 × 30 cm = 60 cm.' }],
          { es: '60 cm', en: '60 cm' },
        ],
        {
          es: '\\text{Diámetro} = 2 \\times \\text{radio}',
          en: '\\text{Diameter} = 2 \\times \\text{radius}',
        },
        'vector_sum',
        [
          {
            es: 'Si el diámetro de un plato es 24 cm, su radio mide:',
            en: 'If a plate’s diameter is 24 cm, its radius is:',
          },
          ['12 cm', '48 cm', '6 cm'],
          0,
          {
            es: 'El radio es siempre la mitad del diámetro.',
            en: 'The radius is always half the diameter.',
          },
        ],
        [
          {
            es: 'Para llegar al tesoro en (4, 3) desde (0, 0) caminas:',
            en: 'To reach treasure at (4, 3) from (0, 0), you walk:',
          },
          [
            { es: '4 pasos derecha y 3 arriba', en: '4 steps right and 3 up' },
            { es: '3 derecha y 4 arriba', en: '3 right and 4 up' },
            { es: '7 en diagonal', en: '7 diagonally' },
          ],
          0,
          {
            es: 'La primera coordenada es horizontal (X) y la segunda vertical (Y).',
            en: 'The first coordinate is horizontal (X) and the second is vertical (Y).',
          },
        ],
      ],
    ],
  ],
  [
    'pri-m-04',
    { es: 'Ciclo Superior', en: 'Upper Primary' },
    {
      es: 'Tema 4: Medidas, Tiempo y Gráficas de Datos',
      en: 'Topic 4: Measurements, Time & Data Charts',
    },
    {
      es: 'Longitud (mm–km), masa (g–kg), capacidad (mL–L), horas y lectura de gráficos de barras.',
      en: 'Length (mm–km), mass (g–kg), capacity (mL–L), telling time, and reading bar charts.',
    },
    'quiz',
    [
      [
        'pri-m-04-1',
        {
          es: 'Unidades de Longitud, Masa y Capacidad',
          en: 'Units of Length, Mass & Capacity',
        },
        {
          es: 'Escalera métrica decimal (×10 al bajar, ÷10 al subir).',
          en: 'Metric conversion ladder (×10 going down steps, ÷10 going up).',
        },
        [
          {
            es: '1 km = 1000 m ; 1 m = 100 cm ; 1 cm = 10 mm.',
            en: '1 km = 1,000 m ; 1 m = 100 cm ; 1 cm = 10 mm.',
          },
          {
            es: '1 kg = 1000 g ; medio kilo = 500 g ; un cuarto de kilo = 250 g.',
            en: '1 kg = 1,000 g ; half a kilo = 500 g ; a quarter kilo = 250 g.',
          },
          {
            es: '1 L = 1000 mL (cuatro vasos de 250 mL hacen 1 litro).',
            en: '1 L = 1,000 mL (four 250 mL glasses make 1 liter).',
          },
        ],
        [
          {
            es: '¿Cuántos vasos de 250 mL llenas con una botella de 1,5 L?',
            en: 'How many 250 mL glasses can you fill from a 1.5 L bottle?',
          },
          [
            { es: '1,5 L = 1500 mL.', en: '1.5 L = 1,500 mL.' },
            { es: '1500 ÷ 250 = 6 vasos.', en: '1,500 ÷ 250 = 6 glasses.' },
          ],
          { es: '6 vasos', en: '6 glasses' },
        ],
        '1\\,\\text{km} = 1000\\,\\text{m} \\; ; \\; 1\\,\\text{kg} = 1000\\,\\text{g} \\; ; \\; 1\\,\\text{L} = 1000\\,\\text{mL}',
        'fraction_visual',
        [
          {
            es: '¿Cuántos centímetros hay en 2,5 metros?',
            en: 'How many centimeters are in 2.5 meters?',
          },
          ['25 cm', '250 cm', '2500 cm'],
          1,
          { es: '2,5 × 100 = 250 cm.', en: '2.5 × 100 = 250 cm.' },
        ],
        [
          {
            es: '¿Cuánto pesan en total 1 kg y 350 g de naranjas en gramos?',
            en: 'What is the total mass in grams of 1 kg and 350 g of oranges?',
          },
          ['1350 g', '1035 g', '450 g'],
          0,
          { es: '1000 g + 350 g = 1350 g.', en: '1,000 g + 350 g = 1,350 g.' },
        ],
      ],
      [
        'pri-m-04-2',
        { es: 'El Reloj y Cálculo de Tiempos', en: 'Clocks & Elapsed Time' },
        {
          es: 'Horas, minutos y segundos (sistema sexagesimal de 60 en 60).',
          en: 'Hours, minutes, and seconds in the base-60 time system.',
        },
        [
          {
            es: '1 hora = 60 minutos ; 1 minuto = 60 segundos.',
            en: '1 hour = 60 minutes ; 1 minute = 60 seconds.',
          },
          {
            es: 'Un cuarto de hora = 15 min ; media hora = 30 min ; tres cuartos = 45 min.',
            en: 'Quarter hour = 15 min ; half hour = 30 min ; three quarters = 45 min.',
          },
          {
            es: 'Para sumar tiempos, si pasas de 60 minutos conviertes 60 min en 1 hora.',
            en: 'When adding times, carry every 60 minutes over as 1 extra hour.',
          },
        ],
        [
          {
            es: 'Una película empieza a las 17:40 y dura 1 hora y 35 minutos. ¿A qué hora acaba?',
            en: 'A movie starts at 17:40 and lasts 1 hour and 35 minutes. What time does it end?',
          },
          [
            { es: '17:40 + 1 h = 18:40.', en: '17:40 + 1 h = 18:40.' },
            {
              es: '18:40 + 20 min = 19:00; + 15 min = 19:15.',
              en: '18:40 + 20 min = 19:00; + 15 min = 19:15.',
            },
          ],
          { es: '19:15', en: '19:15' },
        ],
        '1\\,\\text{h} = 60\\,\\text{min} \\; ; \\; 1\\,\\text{min} = 60\\,\\text{s}',
        'fraction_visual',
        [
          {
            es: '¿Cuántos minutos son 2 horas y media?',
            en: 'How many minutes are in 2 and a half hours?',
          },
          ['120 min', '150 min', '230 min'],
          1,
          { es: '120 + 30 = 150 minutos.', en: '120 + 30 = 150 minutes.' },
        ],
        [
          {
            es: '¿Cuántos segundos hay en 3 minutos?',
            en: 'How many seconds are in 3 minutes?',
          },
          ['180 s', '300 s', '60 s'],
          0,
          { es: '3 × 60 = 180 segundos.', en: '3 × 60 = 180 seconds.' },
        ],
      ],
      [
        'pri-m-04-3',
        {
          es: 'Gráficos de Barras y Promedio Intuitivo',
          en: 'Bar Charts & Intuitive Averages',
        },
        {
          es: 'Lectura de encuestas, pictogramas y cálculo de la media en problemas sencillos.',
          en: 'Reading survey charts, pictograms, and finding the mean in simple problems.',
        },
        [
          {
            es: 'La barra más alta indica el dato más frecuente (la moda).',
            en: 'The tallest bar shows the most frequent value (the mode).',
          },
          {
            es: 'Para hallar el promedio (media) sumas todos los valores y repartes entre cuántos hay.',
            en: 'To find the mean (average), add all values and divide by how many values there are.',
          },
          {
            es: 'Los gráficos permiten comparar datos de un solo vistazo.',
            en: 'Charts let you compare data at a single glance.',
          },
        ],
        [
          {
            es: 'En 3 partidas consigues 10, 14 y 12 puntos. ¿Cuál es tu puntuación media?',
            en: 'Across 3 games you score 10, 14, and 12 points. What is your average score?',
          },
          [
            { es: 'Suma = 10 + 14 + 12 = 36.', en: 'Sum = 10 + 14 + 12 = 36.' },
            { es: '36 ÷ 3 = 12 puntos de media.', en: '36 ÷ 3 = 12 points average.' },
          ],
          { es: '12 puntos', en: '12 points' },
        ],
        {
          es: '\\text{Media} = \\frac{\\text{Suma de datos}}{\\text{Cantidad de datos}}',
          en: '\\text{Mean} = \\frac{\\text{Sum of values}}{\\text{Number of values}}',
        },
        'fraction_visual',
        [
          {
            es: 'Si en una clase 12 eligen fútbol, 8 baloncesto y 5 tenis, ¿cuántos alumnos votaron en total?',
            en: 'If 12 students pick soccer, 8 pick basketball, and 5 pick tennis, how many students voted in total?',
          },
          ['20', '25', '12'],
          1,
          { es: '12 + 8 + 5 = 25 alumnos.', en: '12 + 8 + 5 = 25 students.' },
        ],
        [
          { es: 'La media de 4 y 10 es:', en: 'The mean of 4 and 10 is:' },
          ['6', '7', '8'],
          1,
          {
            es: '(4 + 10) ÷ 2 = 7 (justo el punto medio).',
            en: '(4 + 10) ÷ 2 = 7 (right at the midpoint).',
          },
        ],
      ],
    ],
  ],
];

export const MATH_ESO: TopicTuple[] = [
  [
    'eso-m-01',
    { es: '1º–2º ESO', en: 'Middle School · Yr 1–2' },
    {
      es: 'Tema 1: Números Reales, Fracciones y Potencias',
      en: 'Topic 1: Real Numbers, Fractions & Exponents',
    },
    {
      es: 'Jerarquía de operaciones, fracciones irreducibles, porcentajes, potencias y notación científica.',
      en: 'Order of operations, simplest-form fractions, percentages, powers, and scientific notation.',
    },
    'vectors',
    [
      [
        'eso-m-01-1',
        {
          es: 'Fracciones, Decimales y Porcentajes',
          en: 'Fractions, Decimals & Percentages',
        },
        {
          es: 'Equivalencia entre fracciones, números decimales exactos/periódicos y aumentos o descuentos.',
          en: 'Converting fractions and terminating/repeating decimals, plus percentage increases and discounts.',
        },
        [
          {
            es: 'Una fracción a/b es irreducible cuando mcd(a, b) = 1.',
            en: 'A fraction a/b is in simplest form when gcd(a, b) = 1.',
          },
          {
            es: 'Para calcular un porcentaje p % de N multiplicamos N · (p / 100).',
            en: 'To find p% of N, multiply N · (p / 100).',
          },
          {
            es: 'Un descuento del 20 % equivale a multiplicar directamente por 0,80.',
            en: 'A 20% discount is equivalent to multiplying directly by 0.80.',
          },
        ],
        [
          {
            es: 'Un portátil de 500 € tiene un descuento del 15 %. ¿Cuánto cuesta finalmente?',
            en: 'A €500 laptop has a 15% discount. What is the final price?',
          },
          [
            {
              es: 'Índice de variación: 1 − 0,15 = 0,85.',
              en: 'Multiplier: 1 − 0.15 = 0.85.',
            },
            { es: '500 × 0,85 = 425 €.', en: '500 × 0.85 = €425.' },
          ],
          { es: '425 €', en: '€425' },
        ],
        {
          es: '\\text{Precio final} = \\text{Precio inicial} \\cdot \\left(1 \\pm \\frac{r}{100}\\right)',
          en: '\\text{Final price} = \\text{Initial price} \\cdot \\left(1 \\pm \\frac{r}{100}\\right)',
        },
        'fraction_visual',
        [
          {
            es: '¿Cuál es la fracción irreducible equivalente a 18/24?',
            en: 'What is the simplest fraction equivalent to 18/24?',
          },
          ['3/4', '6/8', '9/12'],
          0,
          {
            es: 'Dividiendo numerador y denominador entre mcd(18,24) = 6 queda 3/4.',
            en: 'Dividing numerator and denominator by gcd(18, 24) = 6 gives 3/4.',
          },
        ],
        [
          {
            es: 'Si un precio de 80 € sube un 10 % y luego baja un 10 %, el precio final es:',
            en: 'If an €80 price rises by 10% and then drops by 10%, the final price is:',
          },
          [
            { es: '80 €', en: '€80' },
            { es: '79,20 €', en: '€79.20' },
            { es: '81 €', en: '€81' },
          ],
          1,
          {
            es: '80 × 1,10 × 0,90 = 79,20 € porque el segundo 10 % se aplica sobre 88 €.',
            en: '80 × 1.10 × 0.90 = €79.20 because the second 10% applies to €88.',
          },
        ],
      ],
      [
        'eso-m-01-2',
        {
          es: 'Potencias, Raíces y Notación Científica',
          en: 'Powers, Roots & Scientific Notation',
        },
        {
          es: 'Propiedades de exponentes enteros y escritura de números astronómicos y microscópicos.',
          en: 'Integer exponent rules and writing astronomical and microscopic numbers.',
        },
        [
          {
            es: 'aᵐ · aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐ·ⁿ.',
            en: 'aᵐ · aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐ·ⁿ.',
          },
          {
            es: 'Exponente negativo invierte la base: a⁻ⁿ = 1 / aⁿ.',
            en: 'A negative exponent takes the reciprocal: a⁻ⁿ = 1 / aⁿ.',
          },
          {
            es: 'Notación científica: a × 10ⁿ con 1 ≤ |a| < 10.',
            en: 'Scientific notation: a × 10ⁿ with 1 ≤ |a| < 10.',
          },
        ],
        [
          {
            es: 'Expresa 0,00045 en notación científica y simplifica (2×10⁵)·(3×10⁻²).',
            en: 'Write 0.00045 in scientific notation and simplify (2×10⁵)·(3×10⁻²).',
          },
          [
            {
              es: 'Movemos la coma 4 lugares a la derecha: 4,5 × 10⁻⁴.',
              en: 'Shift the decimal point 4 places right: 4.5 × 10⁻⁴.',
            },
            { es: '(2·3) × 10^(5−2) = 6 × 10³.', en: '(2·3) × 10^(5−2) = 6 × 10³.' },
          ],
          { es: '4,5 × 10⁻⁴ y 6 × 10³', en: '4.5 × 10⁻⁴ and 6 × 10³' },
        ],
        'a^{m} \\cdot a^{n} = a^{m+n} \\; ; \\; a^{-n} = \\frac{1}{a^{n}}',
        'fraction_visual',
        [
          { es: '¿Cuánto vale (2³)² / 2⁴?', en: 'What is (2³)² / 2⁴?' },
          ['2', '4', '8'],
          1,
          { es: '2⁶ / 2⁴ = 2² = 4.', en: '2⁶ / 2⁴ = 2² = 4.' },
        ],
        [
          {
            es: 'La distancia Tierra-Sol (150 000 000 km) en notación científica es:',
            en: 'The Earth–Sun distance (150,000,000 km) in scientific notation is:',
          },
          ['15 × 10⁷ km', '1,5 × 10⁸ km', '0,15 × 10⁹ km'],
          1,
          {
            es: 'La mantisa debe estar entre 1 y 10: 1,5 × 10⁸.',
            en: 'The coefficient must lie between 1 and 10: 1.5 × 10⁸.',
          },
        ],
      ],
      [
        'eso-m-01-3',
        {
          es: 'Proporcionalidad Directa, Inversa y Repartos',
          en: 'Direct & Inverse Proportion and Scaling',
        },
        {
          es: 'Regla de tres razonada, constante de proporcionalidad y escalas de planos.',
          en: 'Proportional reasoning, constants of proportionality, and map scales.',
        },
        [
          {
            es: 'Proporcionalidad directa: y / x = k (al duplicar x se duplica y).',
            en: 'Direct proportion: y / x = k (doubling x doubles y).',
          },
          {
            es: 'Proporcionalidad inversa: x · y = k (al duplicar obreros se divide el tiempo entre 2).',
            en: 'Inverse proportion: x · y = k (doubling workers halves the time).',
          },
          {
            es: 'En un mapa a escala 1 : 50 000, 1 cm equivale a 500 m reales.',
            en: 'On a 1 : 50,000 map scale, 1 cm equals 500 m in reality.',
          },
        ],
        [
          {
            es: '4 impresoras 3D fabrican un lote en 6 horas. ¿Cuánto tardan 6 impresoras iguales?',
            en: '4 3D printers produce a batch in 6 hours. How long do 6 identical printers take?',
          },
          [
            {
              es: 'Es proporcionalidad inversa: 4 × 6 = 6 × t.',
              en: 'This is inverse proportion: 4 × 6 = 6 × t.',
            },
            { es: 't = 24 / 6 = 4 horas.', en: 't = 24 / 6 = 4 hours.' },
          ],
          { es: '4 horas', en: '4 hours' },
        ],
        {
          es: '\\text{Directa}: y = k\\cdot x \\; ; \\; \\text{Inversa}: x\\cdot y = k',
          en: '\\text{Direct}: y = k\\cdot x \\; ; \\; \\text{Inverse}: x\\cdot y = k',
        },
        'fraction_visual',
        [
          {
            es: 'Si 3 kg de cobre cuestan 24 €, 5 kg costarán:',
            en: 'If 3 kg of copper cost €24, 5 kg will cost:',
          },
          ['35 €', '40 €', '45 €'],
          1,
          {
            es: 'Precio por kg = 8 € ⇒ 5 × 8 = 40 €.',
            en: 'Price per kg = €8 ⇒ 5 × 8 = €40.',
          },
        ],
        [
          {
            es: 'A mayor velocidad constante, el tiempo para recorrer 120 km es:',
            en: 'At higher constant speed, the time to travel 120 km is:',
          },
          [
            { es: 'Directamente proporcional', en: 'Directly proportional' },
            { es: 'Inversamente proporcional', en: 'Inversely proportional' },
            { es: 'Constante', en: 'Constant' },
          ],
          1,
          {
            es: 'v · t = 120 ⇒ proporcionalidad inversa.',
            en: 'v · t = 120 ⇒ inverse proportion.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-m-02',
    { es: '2º–3º ESO', en: 'Middle School · Yr 2–3' },
    {
      es: 'Tema 2: Álgebra, Polinomios y Ecuaciones',
      en: 'Topic 2: Algebra, Polynomials & Equations',
    },
    {
      es: 'Expresiones algebraicas, identidades notables, ecuaciones de 1º y 2º grado y sistemas lineales.',
      en: 'Algebraic expressions, special identities, linear & quadratic equations, and 2×2 systems.',
    },
    'vectors',
    [
      [
        'eso-m-02-1',
        { es: 'Polinomios e Identidades Notables', en: 'Polynomials & Special Identities' },
        {
          es: 'Suma, producto y factorización usando (a ± b)² y suma por diferencia.',
          en: 'Adding, multiplying, and factoring with (a ± b)² and difference of squares.',
        },
        [
          {
            es: '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b².',
            en: '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b².',
          },
          {
            es: '(a + b)(a − b) = a² − b².',
            en: '(a + b)(a − b) = a² − b².',
          },
          {
            es: 'Sacar factor común simplifica fracciones algebraicas y revela raíces inmediatas.',
            en: 'Factoring out a common factor simplifies algebraic fractions and reveals immediate roots.',
          },
        ],
        [
          {
            es: 'Desarrolla (2x − 3)² y factoriza x² − 25.',
            en: 'Expand (2x − 3)² and factor x² − 25.',
          },
          [
            { es: '(2x − 3)² = 4x² − 12x + 9.', en: '(2x − 3)² = 4x² − 12x + 9.' },
            { es: 'x² − 25 = (x + 5)(x − 5).', en: 'x² − 25 = (x + 5)(x − 5).' },
          ],
          { es: '4x² − 12x + 9 y (x+5)(x−5)', en: '4x² − 12x + 9 and (x+5)(x−5)' },
        ],
        '(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\; ; \\; a^2 - b^2 = (a+b)(a-b)',
        'slope_tangent',
        [
          {
            es: '¿Cuál es el desarrollo correcto de (x + 4)²?',
            en: 'What is the correct expansion of (x + 4)²?',
          },
          ['x² + 16', 'x² + 8x + 16', 'x² + 4x + 8'],
          1,
          {
            es: 'No olvides el doble producto 2·x·4 = 8x.',
            en: 'Don’t forget the cross term 2·x·4 = 8x.',
          },
        ],
        [
          { es: 'La factorización de 9x² − 1 es:', en: 'The factorization of 9x² − 1 is:' },
          ['(3x − 1)²', '(3x + 1)(3x − 1)', '3(x² − 1)'],
          1,
          {
            es: 'Es una diferencia de cuadrados (3x)² − 1².',
            en: 'It is a difference of squares: (3x)² − 1².',
          },
        ],
      ],
      [
        'eso-m-02-2',
        { es: 'Ecuaciones de 1º y 2º Grado', en: 'Linear & Quadratic Equations' },
        {
          es: 'Despeje seguro, fórmula cuadrática y análisis del discriminante Δ = b² − 4ac.',
          en: 'Isolating variables, the quadratic formula, and analyzing the discriminant Δ = b² − 4ac.',
        },
        [
          {
            es: 'En ax² + bx + c = 0: x = [−b ± √(b² − 4ac)] / (2a).',
            en: 'For ax² + bx + c = 0: x = [−b ± √(b² − 4ac)] / (2a).',
          },
          {
            es: 'Si Δ > 0 hay 2 raíces reales; Δ = 0 hay 1 raíz doble; Δ < 0 no hay raíces reales.',
            en: 'If Δ > 0 there are 2 real roots; Δ = 0 gives 1 repeated root; Δ < 0 gives no real roots.',
          },
          {
            es: 'Ecuaciones incompletas (b = 0 o c = 0) se resuelven sin fórmula.',
            en: 'Incomplete quadratics (b = 0 or c = 0) can be solved directly without the formula.',
          },
        ],
        [
          { es: 'Resuelve x² − 5x + 6 = 0.', en: 'Solve x² − 5x + 6 = 0.' },
          [
            { es: 'a = 1, b = −5, c = 6 ⇒ Δ = 25 − 24 = 1.', en: 'a = 1, b = −5, c = 6 ⇒ Δ = 25 − 24 = 1.' },
            { es: 'x = (5 ± 1)/2 ⇒ x₁ = 3, x₂ = 2.', en: 'x = (5 ± 1)/2 ⇒ x₁ = 3, x₂ = 2.' },
          ],
          { es: 'x₁ = 3, x₂ = 2', en: 'x₁ = 3, x₂ = 2' },
        ],
        'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        'slope_tangent',
        [
          {
            es: '¿Cuántas soluciones reales tiene x² + 2x + 5 = 0?',
            en: 'How many real solutions does x² + 2x + 5 = 0 have?',
          },
          [
            '2',
            '1',
            { es: 'Ninguna (Δ = −16 < 0)', en: 'None (Δ = −16 < 0)' },
          ],
          2,
          { es: 'El discriminante es 4 − 20 = −16 < 0.', en: 'The discriminant is 4 − 20 = −16 < 0.' },
        ],
        [
          { es: 'Las soluciones de x² − 9x = 0 son:', en: 'The solutions of x² − 9x = 0 are:' },
          [
            { es: 'x = 0 y x = 9', en: 'x = 0 and x = 9' },
            { es: 'Solo x = 9', en: 'Only x = 9' },
            'x = ±3',
          ],
          0,
          {
            es: 'Sacando factor común x(x − 9) = 0 ⇒ x = 0 o x = 9.',
            en: 'Factoring x(x − 9) = 0 yields x = 0 or x = 9.',
          },
        ],
      ],
      [
        'eso-m-02-3',
        {
          es: 'Sistemas de Ecuaciones Lineales 2×2',
          en: '2×2 Systems of Linear Equations',
        },
        {
          es: 'Métodos de sustitución, igualación y reducción e interpretación gráfica como corte de rectas.',
          en: 'Substitution, comparison, and elimination methods, plus graphical intersection of lines.',
        },
        [
          {
            es: 'Cada ecuación lineal representa una recta en el plano cartesiano.',
            en: 'Each linear equation represents a straight line in the Cartesian plane.',
          },
          {
            es: 'Si las rectas se cortan en un punto → solución única; paralelas → sin solución.',
            en: 'Intersecting lines give a unique solution; parallel distinct lines have no solution.',
          },
          {
            es: 'El método de reducción elimina una incógnita sumando ecuaciones convenientemente multiplicadas.',
            en: 'Elimination removes one variable by adding scaled multiples of the equations.',
          },
        ],
        [
          {
            es: 'Resuelve: x + y = 10 ; x − y = 2.',
            en: 'Solve: x + y = 10 ; x − y = 2.',
          },
          [
            {
              es: 'Sumamos ambas ecuaciones: 2x = 12 ⇒ x = 6.',
              en: 'Add both equations: 2x = 12 ⇒ x = 6.',
            },
            {
              es: 'Sustituimos: 6 + y = 10 ⇒ y = 4.',
              en: 'Substitute back: 6 + y = 10 ⇒ y = 4.',
            },
          ],
          { es: 'x = 6, y = 4', en: 'x = 6, y = 4' },
        ],
        'a_1 x + b_1 y = c_1 \\; ; \\; a_2 x + b_2 y = c_2',
        'slope_tangent',
        [
          {
            es: 'Dos rectas paralelas distintas forman un sistema:',
            en: 'Two distinct parallel lines form a system that is:',
          },
          [
            { es: 'Compatible determinado', en: 'Consistent with unique solution' },
            { es: 'Incompatible (sin solución)', en: 'Inconsistent (no solution)' },
            { es: 'Con infinitas soluciones', en: 'Infinitely many solutions' },
          ],
          1,
          {
            es: 'Al no cortarse nunca, no existe (x, y) que cumpla ambas.',
            en: 'Because they never intersect, no point (x, y) satisfies both.',
          },
        ],
        [
          {
            es: 'En el sistema 2x + y = 7 ; y = 3, el valor de x es:',
            en: 'In the system 2x + y = 7 ; y = 3, the value of x is:',
          },
          ['2', '4', '5'],
          0,
          { es: '2x + 3 = 7 ⇒ 2x = 4 ⇒ x = 2.', en: '2x + 3 = 7 ⇒ 2x = 4 ⇒ x = 2.' },
        ],
      ],
    ],
  ],
  [
    'eso-m-03',
    { es: '2º–4º ESO', en: 'Middle School · Yr 2–4' },
    {
      es: 'Tema 3: Geometría Plana, Pitágoras y Semejanza',
      en: 'Topic 3: Plane Geometry, Pythagoras & Similarity',
    },
    {
      es: 'Teorema de Pitágoras, teorema de Tales, áreas y volúmenes de cuerpos geométricos.',
      en: 'Pythagorean theorem, Thales’ intercept theorem, areas, and volumes of 3D solids.',
    },
    'vectors',
    [
      [
        'eso-m-03-1',
        {
          es: 'Teorema de Pitágoras y Aplicaciones',
          en: 'Pythagorean Theorem & Applications',
        },
        {
          es: 'Relación entre catetos e hipotenusa en triángulos rectángulos y diagonales.',
          en: 'Relationship between legs and hypotenuse in right triangles and diagonals.',
        },
        [
          {
            es: 'En todo triángulo rectángulo: h² = c₁² + c₂².',
            en: 'In every right triangle: c² = a² + b².',
          },
          {
            es: 'Ternas pitagóricas frecuentes: (3, 4, 5), (5, 12, 13) y (6, 8, 10).',
            en: 'Common Pythagorean triples: (3, 4, 5), (5, 12, 13), and (6, 8, 10).',
          },
          {
            es: 'Permite hallar alturas de triángulos isósceles, apotemas y distancias entre puntos.',
            en: 'Used to find heights of isosceles triangles, apothems, and distances between points.',
          },
        ],
        [
          {
            es: 'Una escalera de 5 m apoya su pie a 3 m de la pared. ¿Qué altura alcanza?',
            en: 'A 5 m ladder rests 3 m from a wall. How high up the wall does it reach?',
          },
          [
            { es: 'h² = 5² − 3² = 25 − 9 = 16.', en: 'h² = 5² − 3² = 25 − 9 = 16.' },
            { es: 'h = √16 = 4 m.', en: 'h = √16 = 4 m.' },
          ],
          { es: '4 m', en: '4 m' },
        ],
        'a^2 + b^2 = c^2',
        'vector_sum',
        [
          {
            es: '¿Cuánto mide la hipotenusa de un triángulo rectángulo de catetos 6 cm y 8 cm?',
            en: 'What is the hypotenuse of a right triangle with legs 6 cm and 8 cm?',
          },
          ['10 cm', '14 cm', '12 cm'],
          0,
          { es: '√(36 + 64) = √100 = 10 cm.', en: '√(36 + 64) = √100 = 10 cm.' },
        ],
        [
          {
            es: 'Un triángulo de lados 5, 6 y 8 cm, ¿es rectángulo?',
            en: 'Is a triangle with sides 5, 6, and 8 cm a right triangle?',
          },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No (5² + 6² = 61 ≠ 64)', en: 'No (5² + 6² = 61 ≠ 64)' },
            { es: 'Solo si es equilátero', en: 'Only if equilateral' },
          ],
          1,
          {
            es: '61 ≠ 64, por tanto es obtusángulo.',
            en: '61 ≠ 64, so it is obtuse.',
          },
        ],
      ],
      [
        'eso-m-03-2',
        { es: 'Teorema de Tales y Semejanza', en: 'Thales’ Theorem & Similarity' },
        {
          es: 'Triángulos semejantes, razón de semejanza k, razón de áreas k² y de volúmenes k³.',
          en: 'Similar triangles, scale factor k, area ratio k², and volume ratio k³.',
        },
        [
          {
            es: 'Dos figuras semejantes tienen ángulos iguales y lados proporcionales con razón k.',
            en: 'Similar figures have equal angles and proportional sides with scale factor k.',
          },
          {
            es: 'Si las longitudes se multiplican por k, el área se multiplica por k² y el volumen por k³.',
            en: 'If lengths scale by k, areas scale by k² and volumes scale by k³.',
          },
          {
            es: 'Tales permite medir alturas inaccesibles usando sombras.',
            en: 'Thales’ theorem lets us measure inaccessible heights using shadows.',
          },
        ],
        [
          {
            es: 'Un árbol proyecta sombra de 6 m mientras un palo de 1,5 m da sombra de 0,75 m. Halla la altura.',
            en: 'A tree casts a 6 m shadow while a 1.5 m stick casts a 0.75 m shadow. Find the tree height.',
          },
          [{ es: 'h / 6 = 1,5 / 0,75 = 2 ⇒ h = 12 m.', en: 'h / 6 = 1.5 / 0.75 = 2 ⇒ h = 12 m.' }],
          { es: '12 m', en: '12 m' },
        ],
        '\\frac{A\'}{A} = k^2 \\; ; \\; \\frac{V\'}{V} = k^3',
        'fraction_visual',
        [
          {
            es: 'Si duplicamos todas las aristas de un cubo (k = 2), su volumen aumenta un factor de:',
            en: 'If we double every edge of a cube (k = 2), its volume increases by a factor of:',
          },
          ['2', '4', '8 (2³)'],
          2,
          {
            es: 'Al crecer en largo, ancho y alto, V′ = 2³·V = 8V.',
            en: 'Scaling length, width, and height gives V′ = 2³·V = 8V.',
          },
        ],
        [
          {
            es: 'La razón entre las áreas de dos círculos de radios 2 cm y 6 cm (k = 3) es:',
            en: 'The ratio of areas of two circles with radii 2 cm and 6 cm (k = 3) is:',
          },
          ['3', '6', '9'],
          2,
          { es: 'k² = 3² = 9.', en: 'k² = 3² = 9.' },
        ],
      ],
      [
        'eso-m-03-3',
        {
          es: 'Áreas y Volúmenes de Prismas, Cilindros y Esferas',
          en: 'Surface Areas & Volumes of Prisms, Cylinders & Spheres',
        },
        {
          es: 'Cálculo práctico de superficies y capacidades en geometría 3D.',
          en: 'Practical calculation of surface area and capacity in 3D geometry.',
        },
        [
          {
            es: 'Prisma/cilindro: V = A_base · h.',
            en: 'Prism/cylinder: V = A_base · h.',
          },
          {
            es: 'Pirámide/cono: V = (1/3) · A_base · h.',
            en: 'Pyramid/cone: V = (1/3) · A_base · h.',
          },
          {
            es: 'Esfera de radio r: A = 4πr² ; V = (4/3)πr³.',
            en: 'Sphere of radius r: A = 4πr² ; V = (4/3)πr³.',
          },
        ],
        [
          {
            es: 'Calcula el volumen de un cilindro de radio r = 3 cm y altura h = 10 cm.',
            en: 'Calculate the volume of a cylinder with radius r = 3 cm and height h = 10 cm.',
          },
          [{ es: 'V = π·r²·h = π·9·10 = 90π ≈ 282,7 cm³.', en: 'V = π·r²·h = π·9·10 = 90π ≈ 282.7 cm³.' }],
          { es: '90π ≈ 282,7 cm³', en: '90π ≈ 282.7 cm³' },
        ],
        {
          es: 'V_{\\text{cil}} = \\pi r^2 h \\; ; \\; V_{\\text{cono}} = \\frac{1}{3}\\pi r^2 h \\; ; \\; V_{\\text{esf}} = \\frac{4}{3}\\pi r^3',
          en: 'V_{\\text{cyl}} = \\pi r^2 h \\; ; \\; V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h \\; ; \\; V_{\\text{sph}} = \\frac{4}{3}\\pi r^3',
        },
        'matrix_scale',
        [
          {
            es: 'Un cono y un cilindro tienen igual base y altura. El volumen del cono es:',
            en: 'A cone and a cylinder have the same base and height. The cone’s volume is:',
          },
          [
            { es: 'La mitad del cilindro', en: 'Half of the cylinder' },
            { es: 'La tercera parte del cilindro', en: 'One third of the cylinder' },
            { es: 'Igual al cilindro', en: 'Equal to the cylinder' },
          ],
          1,
          {
            es: 'El factor 1/3 relaciona pirámides y conos con sus prismas/cilindros.',
            en: 'The factor 1/3 relates pyramids and cones to matching prisms and cylinders.',
          },
        ],
        [
          { es: '1 litro equivale exactamente a:', en: '1 liter is exactly equal to:' },
          ['1 cm³', '1 dm³ (1000 cm³)', '1 m³'],
          1,
          {
            es: 'Un cubo de 10 cm de lado tiene 1000 cm³ = 1 L.',
            en: 'A cube 10 cm on a side holds 1,000 cm³ = 1 L.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-m-04',
    { es: '3º–4º ESO', en: 'Middle School · Yr 3–4' },
    {
      es: 'Tema 4: Funciones Lineales, Cuadráticas y Gráficas',
      en: 'Topic 4: Linear & Quadratic Functions and Graphs',
    },
    {
      es: 'Lectura de gráficas, rectas y = mx + n, parábolas y modelización de fenómenos cotidianos.',
      en: 'Reading graphs, lines y = mx + b, parabolas, and modeling real-world relationships.',
    },
    'ballistics',
    [
      [
        'eso-m-04-1',
        { es: 'Características de una Función', en: 'Features of a Function' },
        {
          es: 'Dominio, recorrido, crecimiento, máximos, mínimos y continuidad.',
          en: 'Domain, range, increasing/decreasing intervals, extrema, and continuity.',
        },
        [
          {
            es: 'Una función asigna a cada valor de x (variable independiente) un único valor de y = f(x).',
            en: 'A function assigns each input x (independent variable) a single output y = f(x).',
          },
          {
            es: 'Los cortes con el eje X resuelven f(x) = 0; el corte con Y es (0, f(0)).',
            en: 'X-intercepts solve f(x) = 0; the Y-intercept is (0, f(0)).',
          },
          {
            es: 'La tasa de variación media TVM[a,b] = [f(b) − f(a)] / (b − a) mide el ritmo medio de cambio.',
            en: 'Average rate of change [f(b) − f(a)] / (b − a) measures average change over [a, b].',
          },
        ],
        [
          {
            es: 'Para f(x) = x² − 4, halla los puntos de corte con los ejes.',
            en: 'For f(x) = x² − 4, find the axis intercepts.',
          },
          [
            {
              es: 'Eje Y (x = 0): f(0) = −4 ⇒ (0, −4).',
              en: 'Y-axis (x = 0): f(0) = −4 ⇒ (0, −4).',
            },
            {
              es: 'Eje X (y = 0): x² − 4 = 0 ⇒ (2, 0) y (−2, 0).',
              en: 'X-axis (y = 0): x² − 4 = 0 ⇒ (2, 0) and (−2, 0).',
            },
          ],
          {
            es: 'Eje Y: (0,−4) ; Eje X: (−2,0) y (2,0)',
            en: 'Y-axis: (0, −4) ; X-axis: (−2, 0) and (2, 0)',
          },
        ],
        {
          es: '\\text{TVM}[a,b] = \\frac{f(b) - f(a)}{b - a}',
          en: '\\text{ARC}[a,b] = \\frac{f(b) - f(a)}{b - a}',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué condición gráfica garantiza que una curva sea una función y = f(x)?',
            en: 'Which graphical test guarantees a curve represents a function y = f(x)?',
          },
          [
            {
              es: 'Cualquier recta vertical la corta como máximo en 1 punto',
              en: 'Every vertical line intersects it at most once',
            },
            { es: 'Debe pasar por el origen', en: 'It must pass through the origin' },
            { es: 'Debe ser recta', en: 'It must be a straight line' },
          ],
          0,
          {
            es: 'Es la prueba de la recta vertical: un único valor y por cada x.',
            en: 'Vertical line test: at most one output y per input x.',
          },
        ],
        [
          {
            es: 'El dominio de f(x) = 1 / (x − 3) es:',
            en: 'The domain of f(x) = 1 / (x − 3) is:',
          },
          [
            { es: 'Todo ℝ', en: 'All of ℝ' },
            'ℝ − {3}',
            'x > 3',
          ],
          1,
          {
            es: 'No se puede dividir por cero cuando x = 3.',
            en: 'Division by zero is undefined at x = 3.',
          },
        ],
      ],
      [
        'eso-m-04-2',
        {
          es: 'Función Lineal y Afín: Pendiente y Ordenada',
          en: 'Linear Functions: Slope & Y-Intercept',
        },
        {
          es: 'Rectas y = m·x + n, rectas paralelas y ecuación punto-pendiente.',
          en: 'Lines y = mx + b, parallel lines, and the point-slope equation.',
        },
        [
          {
            es: 'm = (y₂ − y₁)/(x₂ − x₁) es la pendiente (inclinación); n es la ordenada en el origen.',
            en: 'm = (y₂ − y₁)/(x₂ − x₁) is the slope (steepness); b is the y-intercept.',
          },
          {
            es: 'Si m > 0 es creciente; m < 0 decreciente; m = 0 recta horizontal constante.',
            en: 'If m > 0 the line rises; m < 0 it falls; m = 0 is a horizontal constant line.',
          },
          {
            es: 'Dos rectas son paralelas si tienen exactamente la misma pendiente m.',
            en: 'Two non-vertical lines are parallel if they have the exact same slope m.',
          },
        ],
        [
          {
            es: 'Halla la ecuación de la recta que pasa por (1, 3) y (3, 7).',
            en: 'Find the equation of the line passing through (1, 3) and (3, 7).',
          },
          [
            { es: 'm = (7 − 3) / (3 − 1) = 4 / 2 = 2.', en: 'm = (7 − 3) / (3 − 1) = 4 / 2 = 2.' },
            { es: 'y − 3 = 2(x − 1) ⇒ y = 2x + 1.', en: 'y − 3 = 2(x − 1) ⇒ y = 2x + 1.' },
          ],
          'y = 2x + 1',
        ],
        {
          es: 'y = m\\cdot x + n \\; ; \\; m = \\frac{\\Delta y}{\\Delta x}',
          en: 'y = m\\cdot x + b \\; ; \\; m = \\frac{\\Delta y}{\\Delta x}',
        },
        'slope_tangent',
        [
          {
            es: '¿Cuál es la pendiente de una recta paralela a y = −3x + 5?',
            en: 'What is the slope of a line parallel to y = −3x + 5?',
          },
          ['5', '−3', '1/3'],
          1,
          {
            es: 'Las rectas paralelas comparten idéntica pendiente m = −3.',
            en: 'Parallel lines share the exact same slope m = −3.',
          },
        ],
        [
          {
            es: 'En la recta y = 4x − 2, el punto de corte con el eje Y es:',
            en: 'For the line y = 4x − 2, the y-intercept is:',
          },
          ['(0, 4)', '(0, −2)', '(2, 0)'],
          1,
          {
            es: 'Al sustituir x = 0 queda y = n = −2.',
            en: 'Setting x = 0 gives y = b = −2.',
          },
        ],
      ],
      [
        'eso-m-04-3',
        { es: 'Función Cuadrática (Parábolas)', en: 'Quadratic Functions (Parabolas)' },
        {
          es: 'Vértice x_v = −b/(2a), eje de simetría, concavidad y aplicaciones en trayectorias.',
          en: 'Vertex x_v = −b/(2a), axis of symmetry, concavity, and projectile paths.',
        },
        [
          {
            es: 'f(x) = ax² + bx + c describe una parábola abierta hacia arriba si a > 0 y hacia abajo si a < 0.',
            en: 'f(x) = ax² + bx + c opens upward if a > 0 and downward if a < 0.',
          },
          {
            es: 'El vértice está en x_v = −b / (2a) y da el mínimo o máximo absoluto.',
            en: 'The vertex sits at x_v = −b / (2a), giving the global minimum or maximum.',
          },
          {
            es: 'La altura de un balón lanzado al aire sigue una parábola con a < 0.',
            en: 'The height of a thrown ball follows a downward-opening parabola (a < 0).',
          },
        ],
        [
          {
            es: 'Encuentra el vértice de f(x) = −x² + 4x + 1.',
            en: 'Find the vertex of f(x) = −x² + 4x + 1.',
          },
          [
            { es: 'x_v = −4 / (2·(−1)) = 2.', en: 'x_v = −4 / (2·(−1)) = 2.' },
            {
              es: 'y_v = −(2)² + 4(2) + 1 = 5 (máximo porque a = −1 < 0).',
              en: 'y_v = −(2)² + 4(2) + 1 = 5 (maximum since a = −1 < 0).',
            },
          ],
          { es: 'Vértice (2, 5) — Máximo', en: 'Vertex (2, 5) — Maximum' },
        ],
        'x_v = -\\frac{b}{2a}',
        'ballistic_decomp',
        [
          {
            es: 'Si una parábola tiene a = −2, su vértice representa un:',
            en: 'If a parabola has a = −2, its vertex represents a:',
          },
          [
            { es: 'Máximo absoluto', en: 'Global maximum' },
            { es: 'Mínimo absoluto', en: 'Global minimum' },
            { es: 'Punto de corte con X', en: 'X-intercept' },
          ],
          0,
          {
            es: 'Con a < 0 las ramas apuntan hacia abajo y el vértice es la cima.',
            en: 'With a < 0 the branches open downward and the vertex is the peak.',
          },
        ],
        [
          {
            es: 'El eje de simetría de y = x² − 6x + 5 es la recta:',
            en: 'The axis of symmetry of y = x² − 6x + 5 is the line:',
          },
          ['x = 3', 'x = −3', 'x = 6'],
          0,
          { es: 'x_v = −(−6)/(2·1) = 3.', en: 'x_v = −(−6)/(2·1) = 3.' },
        ],
      ],
    ],
  ],
  [
    'eso-m-05',
    { es: '4º ESO', en: 'Middle School · Yr 4' },
    {
      es: 'Tema 5: Trigonometría y Vectores en el Plano',
      en: 'Topic 5: Trigonometry & 2D Vectors',
    },
    {
      es: 'Razones trigonométricas sin, cos, tan, resolución de triángulos rectángulos y vectores 2D.',
      en: 'Trigonometric ratios sin, cos, tan, solving right triangles, and 2D vectors.',
    },
    'vectors',
    [
      [
        'eso-m-05-1',
        { es: 'Seno, Coseno y Tangente', en: 'Sine, Cosine & Tangent' },
        {
          es: 'Definiciones en triángulos rectángulos e identidad fundamental sin²α + cos²α = 1.',
          en: 'Right-triangle definitions and the Pythagorean identity sin²α + cos²α = 1.',
        },
        [
          {
            es: 'sin α = cateto opuesto / hipotenusa ; cos α = cateto contiguo / hipotenusa.',
            en: 'sin α = opposite / hypotenuse ; cos α = adjacent / hypotenuse.',
          },
          {
            es: 'tan α = sin α / cos α = opuesto / contiguo.',
            en: 'tan α = sin α / cos α = opposite / adjacent.',
          },
          {
            es: 'Identidad fundamental: sin²α + cos²α = 1.',
            en: 'Fundamental identity: sin²α + cos²α = 1.',
          },
        ],
        [
          {
            es: 'Desde 20 m de un edificio miras su azotea con 45° de elevación. ¿Qué altura tiene?',
            en: 'Standing 20 m from a building, you look at its roof at a 45° elevation angle. How tall is it?',
          },
          [{ es: 'tan(45°) = h / 20 ⇒ 1 = h / 20 ⇒ h = 20 m.', en: 'tan(45°) = h / 20 ⇒ 1 = h / 20 ⇒ h = 20 m.' }],
          'h = 20 m',
        ],
        '\\sin^2\\alpha + \\cos^2\\alpha = 1 \\; ; \\; \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}',
        'ballistic_decomp',
        [
          { es: '¿Cuánto vale sin(30°)?', en: 'What is sin(30°)?' },
          ['1/2 (0.5)', '√3/2', '1'],
          0,
          {
            es: 'Ángulo notable clave: sin(30°) = 0,5 y cos(60°) = 0,5.',
            en: 'Key standard angle: sin(30°) = 0.5 and cos(60°) = 0.5.',
          },
        ],
        [
          {
            es: 'Si sin α = 0,6 en un ángulo agudo, ¿cuánto vale cos α?',
            en: 'If sin α = 0.6 for an acute angle, what is cos α?',
          },
          ['0.4', '0.8', '0.6'],
          1,
          {
            es: 'cos α = √(1 − 0,36) = √0,64 = 0,8.',
            en: 'cos α = √(1 − 0.36) = √0.64 = 0.8.',
          },
        ],
      ],
      [
        'eso-m-05-2',
        {
          es: 'Resolución de Triángulos y Ángulos Notables',
          en: 'Solving Right Triangles & Special Angles',
        },
        {
          es: 'Cálculo de lados y ángulos desconocidos con arcoseno/arcotangente en problemas reales.',
          en: 'Finding unknown sides and angles with inverse trig functions in real problems.',
        },
        [
          {
            es: 'Conociendo 1 lado y 1 ángulo agudo, o 2 lados, queda determinado todo el triángulo rectángulo.',
            en: 'Knowing 1 side and 1 acute angle, or 2 sides, determines the entire right triangle.',
          },
          {
            es: 'La suma de ángulos internos de cualquier triángulo siempre es 180°.',
            en: 'The interior angles of any triangle always sum to 180°.',
          },
          {
            es: 'En rampas, la pendiente porcentual equivale a 100 · tan α.',
            en: 'For ramps, percent grade equals 100 · tan α.',
          },
        ],
        [
          {
            es: 'Una rampa de 10 m de longitud se eleva con 30°. ¿Qué altura sube?',
            en: 'A 10 m ramp rises at an angle of 30°. How high does it climb?',
          },
          [{ es: 'h = 10 · sin(30°) = 10 · 0,5 = 5 m.', en: 'h = 10 · sin(30°) = 10 · 0.5 = 5 m.' }],
          'h = 5 m',
        ],
        {
          es: '\\text{opuesto} = h\\sin\\alpha \\; ; \\; \\text{contiguo} = h\\cos\\alpha',
          en: '\\text{opposite} = h\\sin\\alpha \\; ; \\; \\text{adjacent} = h\\cos\\alpha',
        },
        'vector_sum',
        [
          {
            es: 'Un triángulo rectángulo tiene un ángulo agudo de 35°. El otro ángulo agudo mide:',
            en: 'A right triangle has an acute angle of 35°. The other acute angle measures:',
          },
          ['55°', '65°', '145°'],
          0,
          { es: '90° − 35° = 55°.', en: '90° − 35° = 55°.' },
        ],
        [
          {
            es: 'Para hallar el ángulo conociendo el cateto opuesto y el contiguo usamos:',
            en: 'To find an angle from its opposite and adjacent legs, we use:',
          },
          ['arctan (tan⁻¹)', 'arcsin', 'arccos'],
          0,
          {
            es: 'La tangente relaciona ambos catetos directamente.',
            en: 'Tangent directly relates the opposite and adjacent sides.',
          },
        ],
      ],
      [
        'eso-m-05-3',
        { es: 'Vectores en el Plano Cartesiano', en: 'Vectors in the Cartesian Plane' },
        {
          es: 'Componentes, módulo, suma gráfica (regla del paralelogramo) y suma analítica.',
          en: 'Components, magnitude, graphical addition (parallelogram rule), and analytic addition.',
        },
        [
          {
            es: 'Un vector v = (v_x, v_y) tiene módulo |v| = √(v_x² + v_y²).',
            en: 'A vector v = (v_x, v_y) has magnitude |v| = √(v_x² + v_y²).',
          },
          {
            es: 'Suma componente a componente: (a, b) + (c, d) = (a+c, b+d).',
            en: 'Component-wise addition: (a, b) + (c, d) = (a+c, b+d).',
          },
          {
            es: 'Los vectores describen desplazamientos, velocidades y fuerzas.',
            en: 'Vectors describe displacements, velocities, and forces.',
          },
        ],
        [
          {
            es: 'Suma u = (3, 1) y v = (1, 2) y halla el módulo de la resultante.',
            en: 'Add u = (3, 1) and v = (1, 2) and find the resultant’s magnitude.',
          },
          [
            { es: 'R = (3+1, 1+2) = (4, 3).', en: 'R = (3+1, 1+2) = (4, 3).' },
            { es: '|R| = √(4² + 3²) = √25 = 5.', en: '|R| = √(4² + 3²) = √25 = 5.' },
          ],
          'R = (4, 3), |R| = 5',
        ],
        '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}',
        'vector_sum',
        [
          {
            es: 'El vector que va del punto A(1, 2) al B(5, 5) es:',
            en: 'The vector from point A(1, 2) to B(5, 5) is:',
          },
          ['(4, 3)', '(6, 7)', '(−4, −3)'],
          0,
          { es: 'AB = B − A = (5−1, 5−2) = (4, 3).', en: 'AB = B − A = (5−1, 5−2) = (4, 3).' },
        ],
        [
          {
            es: 'Al multiplicar v = (2, −3) por el escalar −2 resulta:',
            en: 'Multiplying v = (2, −3) by the scalar −2 yields:',
          },
          ['(−4, 6)', '(−4, −6)', '(4, −6)'],
          0,
          {
            es: 'Se multiplica cada componente cambiando el sentido del vector.',
            en: 'Multiply each component by −2, reversing the vector’s direction.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-m-06',
    { es: '3º–4º ESO', en: 'Middle School · Yr 3–4' },
    {
      es: 'Tema 6: Estadística Descriptiva y Probabilidad',
      en: 'Topic 6: Descriptive Statistics & Probability',
    },
    {
      es: 'Media, mediana, moda, desviación típica, regla de Laplace y diagramas de árbol.',
      en: 'Mean, median, mode, standard deviation, Laplace’s rule, and probability trees.',
    },
    'quiz',
    [
      [
        'eso-m-06-1',
        {
          es: 'Parámetros de Centralización: Media, Mediana y Moda',
          en: 'Measures of Center: Mean, Median & Mode',
        },
        {
          es: 'Tablas de frecuencias, histogramas e interpretación crítica de promedios.',
          en: 'Frequency tables, histograms, and critical interpretation of averages.',
        },
        [
          {
            es: 'Media x̄ = (∑ xᵢ) / N; sensible a valores extremos.',
            en: 'Mean x̄ = (∑ xᵢ) / N; sensitive to extreme outliers.',
          },
          {
            es: 'Mediana: valor central al ordenar los datos; robusta frente a atípicos.',
            en: 'Median: middle value of sorted data; robust against outliers.',
          },
          {
            es: 'Moda: valor con mayor frecuencia absoluta.',
            en: 'Mode: value occurring with the highest frequency.',
          },
        ],
        [
          {
            es: 'Halla media, mediana y moda de las notas: 5, 6, 6, 8, 10.',
            en: 'Find the mean, median, and mode of the scores: 5, 6, 6, 8, 10.',
          },
          [
            {
              es: 'Media = (5+6+6+8+10)/5 = 35/5 = 7.',
              en: 'Mean = (5+6+6+8+10)/5 = 35/5 = 7.',
            },
            {
              es: 'Ordenados, el dato central (3º) es 6 (mediana); el más repetido es 6 (moda).',
              en: 'Sorted, the middle (3rd) score is 6 (median); most frequent is 6 (mode).',
            },
          ],
          {
            es: 'Media = 7, Mediana = 6, Moda = 6',
            en: 'Mean = 7, Median = 6, Mode = 6',
          },
        ],
        '\\bar{x} = \\frac{\\sum x_i f_i}{N}',
        'fraction_visual',
        [
          {
            es: '¿Qué medida representa mejor el salario típico si una sola persona gana 100 veces más?',
            en: 'Which measure best represents a typical salary if one person earns 100 times more than everyone else?',
          },
          [
            { es: 'La media', en: 'The mean' },
            { es: 'La mediana', en: 'The median' },
            { es: 'El rango', en: 'The range' },
          ],
          1,
          {
            es: 'La mediana no se distorsiona por valores extremos aislados.',
            en: 'The median is not skewed by isolated extreme values.',
          },
        ],
        [
          {
            es: 'La mediana de los datos ordenados {2, 4, 8, 10} es:',
            en: 'The median of the sorted dataset {2, 4, 8, 10} is:',
          },
          ['4', '6', '8'],
          1,
          {
            es: 'Con número par de datos, es la media de los dos centrales: (4+8)/2 = 6.',
            en: 'With an even count, it is the mean of the two middle values: (4 + 8) / 2 = 6.',
          },
        ],
      ],
      [
        'eso-m-06-2',
        {
          es: 'Dispersión: Rango, Varianza y Desviación Típica',
          en: 'Spread: Range, Variance & Standard Deviation',
        },
        {
          es: 'Cómo medir si los datos están agrupados cerca de la media o muy dispersos.',
          en: 'Measuring whether data cluster tightly around the mean or spread out widely.',
        },
        [
          {
            es: 'Varianza σ² = [∑ (xᵢ − x̄)²] / N.',
            en: 'Variance σ² = [∑ (xᵢ − x̄)²] / N.',
          },
          {
            es: 'Desviación típica σ = √σ² tiene las mismas unidades que los datos.',
            en: 'Standard deviation σ = √σ² has the same units as the data.',
          },
          {
            es: 'Coeficiente de variación CV = σ / x̄ compara dispersión entre magnitudes distintas.',
            en: 'Coefficient of variation CV = σ / x̄ compares spread across different scales.',
          },
        ],
        [
          {
            es: 'Calcula σ de {4, 6, 8} (media x̄ = 6).',
            en: 'Compute σ for {4, 6, 8} (mean x̄ = 6).',
          },
          [
            {
              es: 'Desviaciones al cuadrado: (4−6)²=4, (6−6)²=0, (8−6)²=4.',
              en: 'Squared deviations: (4−6)²=4, (6−6)²=0, (8−6)²=4.',
            },
            {
              es: 'σ² = 8/3 ≈ 2,67 ⇒ σ ≈ 1,63.',
              en: 'σ² = 8/3 ≈ 2.67 ⇒ σ ≈ 1.63.',
            },
          ],
          { es: 'σ ≈ 1,63', en: 'σ ≈ 1.63' },
        ],
        '\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{N}}',
        'fraction_visual',
        [
          {
            es: 'Si todos los alumnos de una clase sacan exactamente un 7, la desviación típica σ es:',
            en: 'If every student in a class scores exactly 7, the standard deviation σ is:',
          },
          ['7', '0', '1'],
          1,
          {
            es: 'No hay dispersión respecto a la media, así que σ = 0.',
            en: 'There is zero spread around the mean, so σ = 0.',
          },
        ],
        [
          {
            es: 'La desviación típica σ siempre cumple:',
            en: 'Standard deviation σ always satisfies:',
          },
          [
            'σ ≥ 0',
            { es: 'Puede ser negativa', en: 'Can be negative' },
            { es: 'Es mayor que la media', en: 'Is larger than the mean' },
          ],
          0,
          {
            es: 'Al ser una raíz cuadrada de suma de cuadrados, nunca es negativa.',
            en: 'As the square root of a sum of squares, it is never negative.',
          },
        ],
      ],
      [
        'eso-m-06-3',
        {
          es: 'Probabilidad: Regla de Laplace y Diagramas de Árbol',
          en: 'Probability: Laplace’s Rule & Tree Diagrams',
        },
        {
          es: 'Sucesos compuestos, sucesos independientes y probabilidad condicionada intuitiva.',
          en: 'Compound events, independent events, and intuitive conditional probability.',
        },
        [
          {
            es: 'Regla de Laplace (sucesos equiprobables): P(A) = casos favorables / casos posibles.',
            en: 'Laplace’s rule (equally likely outcomes): P(A) = favorable / total outcomes.',
          },
          {
            es: 'Suceso contrario: P(Aᶜ) = 1 − P(A).',
            en: 'Complement event: P(Aᶜ) = 1 − P(A).',
          },
          {
            es: 'En un árbol de probabilidad, se multiplican probabilidades a lo largo de una rama y se suman ramas favorables.',
            en: 'In a probability tree, multiply along a branch and add across favorable branches.',
          },
        ],
        [
          {
            es: 'Se lanzan dos monedas equilibradas. ¿Probabilidad de sacar al menos una cara?',
            en: 'Two fair coins are tossed. What is the probability of getting at least one heads?',
          },
          [
            {
              es: 'Casos: {CC, CX, XC, XX} (4 totales).',
              en: 'Outcomes: {HH, HT, TH, TT} (4 total).',
            },
            {
              es: 'Contrario (ninguna cara = XX): 1/4 ⇒ P = 1 − 1/4 = 3/4 (75 %).',
              en: 'Complement (no heads = TT): 1/4 ⇒ P = 1 − 1/4 = 3/4 (75%).',
            },
          ],
          { es: '3/4 (75 %)', en: '3/4 (75%)' },
        ],
        {
          es: 'P(A) = \\frac{\\text{Favorables}}{\\text{Posibles}} \\; ; \\; P(A^c) = 1 - P(A)',
          en: 'P(A) = \\frac{\\text{Favorable}}{\\text{Possible}} \\; ; \\; P(A^c) = 1 - P(A)',
        },
        'fraction_visual',
        [
          {
            es: 'Al lanzar un dado de 6 caras, la probabilidad de sacar un número mayor que 4 es:',
            en: 'When rolling a fair 6-sided die, the probability of rolling a number greater than 4 is:',
          },
          ['1/3', '1/2', '2/3'],
          0,
          {
            es: 'Casos favorables {5, 6}: 2/6 = 1/3.',
            en: 'Favorable outcomes {5, 6}: 2/6 = 1/3.',
          },
        ],
        [
          {
            es: 'La probabilidad de sacar dos seises seguidos al lanzar un dado dos veces es:',
            en: 'The probability of rolling two sixes in a row on two fair dice rolls is:',
          },
          ['1/12', '1/36', '2/6'],
          1,
          {
            es: 'Sucesos independientes: (1/6) × (1/6) = 1/36.',
            en: 'Independent events: (1/6) × (1/6) = 1/36.',
          },
        ],
      ],
    ],
  ],
];
