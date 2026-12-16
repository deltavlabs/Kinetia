import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples, type TopicTuple } from '../syllabusBuilder';

const CS_PRI: TopicTuple[] = [
  [
    'pri-cs-01',
    { es: 'Bloque 1 · Pensamiento Computacional', en: 'Unit 1 · Computational Thinking' },
    { es: 'Tema 1: Secuencias, Patrones y Algoritmos Visuales', en: 'Topic 1: Sequences, Patterns & Visual Algorithms' },
    {
      es: 'Aprende a dar instrucciones paso a paso sin ambigüedad y a detectar patrones repetitivos.',
      en: 'Learn to write clear step-by-step instructions without ambiguity and spot repeating patterns.',
    },
    'quiz',
    [
      [
        'pri-cs-01-1',
        { es: '¿Qué es un algoritmo paso a paso?', en: 'What Is a Step-by-Step Algorithm?' },
        {
          es: 'Un algoritmo es una lista ordenada y finita de instrucciones claras para resolver una tarea.',
          en: 'An algorithm is an ordered, finite list of clear instructions to solve a task.',
        },
        [
          {
            es: 'Cada paso debe ser exacto: "avanza 2 casillas" es claro; "muévete un poco" es ambiguo.',
            en: 'Each step must be unambiguous: "move forward 2 squares" is clear; "move a bit" is vague.',
          },
          {
            es: 'El orden importa: ponerte los calcetines antes que los zapatos cambia el resultado.',
            en: 'Order matters: putting socks on before shoes changes the outcome completely.',
          },
          {
            es: 'Todo algoritmo tiene un inicio, pasos ordenados y un final.',
            en: 'Every algorithm has a clear start, ordered steps, and an end.',
          },
        ],
        [
          {
            es: 'Un robot debe llegar a una estrella situada 3 casillas al frente y 1 a la derecha.',
            en: 'A robot needs to reach a star located 3 squares ahead and 1 square to its right.',
          },
          [
            { es: 'Paso 1: Avanzar 3 casillas.', en: 'Step 1: Move forward 3 squares.' },
            { es: 'Paso 2: Girar 90° a la derecha.', en: 'Step 2: Turn 90° right.' },
            { es: 'Paso 3: Avanzar 1 casilla.', en: 'Step 3: Move forward 1 square.' },
          ],
          {
            es: 'Avanzar 3 → Girar derecha → Avanzar 1',
            en: 'Forward 3 → Turn right → Forward 1',
          },
        ],
        {
          es: '\\text{Algoritmo} = \\text{Inicio} \\rightarrow \\text{Pasos ordenados} \\rightarrow \\text{Fin}',
          en: '\\text{Algorithm} = \\text{Start} \\rightarrow \\text{Ordered steps} \\rightarrow \\text{End}',
        },
        'vector_sum',
        [
          {
            es: '¿Qué característica debe cumplir todo algoritmo?',
            en: 'What property must every valid algorithm have?',
          },
          [
            { es: 'Pasos ordenados, claros y finitos', en: 'Ordered, unambiguous, and finite steps' },
            { es: 'Tener infinitos pasos sin final', en: 'Infinite steps with no ending' },
            { es: 'Ejecutarse siempre al azar', en: 'Running purely at random' },
            { es: 'No tener ningún orden', en: 'Having no fixed order' },
          ],
          0,
          {
            es: 'Un algoritmo define pasos claros, ordenados y finitos para lograr un objetivo.',
            en: 'An algorithm defines clear, ordered, finite steps to achieve a goal.',
          },
        ],
        [
          {
            es: 'Si un robot está mirando al Norte y gira 90° a la derecha, ¿hacia dónde mira?',
            en: 'If a robot faces North and turns 90° clockwise (right), which way does it face?',
          },
          [
            { es: 'Este', en: 'East' },
            { es: 'Oeste', en: 'West' },
            { es: 'Sur', en: 'South' },
            { es: 'Norte', en: 'North' },
          ],
          0,
          {
            es: 'Girar 90° en sentido horario desde el Norte orienta al robot hacia el Este.',
            en: 'Turning 90° clockwise from North points the robot East.',
          },
        ],
        [
          {
            es: '¿Por qué falla una receta si intercambias "hornear" con "mezclar ingredientes"?',
            en: 'Why does a recipe fail if you swap "bake" and "mix ingredients"?',
          },
          [
            { es: 'Porque el orden de la secuencia altera el resultado', en: 'Because changing sequence order alters the outcome' },
            { es: 'Porque el horno siempre borra datos', en: 'Because ovens erase data' },
            { es: 'Porque las recetas no son secuencias', en: 'Because recipes have no steps' },
            { es: 'Porque los ingredientes se multiplican', en: 'Because ingredients multiply' },
          ],
          0,
          {
            es: 'En programación secuencial, cambiar el orden produce salidas distintas o erróneas.',
            en: 'In sequential programs, reordering steps produces wrong or completely different outputs.',
          },
        ],
        [
          {
            es: '¿Qué acción convierte un problema grande en partes más fáciles de resolver?',
            en: 'Which skill breaks a large problem down into smaller, easier subproblems?',
          },
          [
            { es: 'Descomposición', en: 'Decomposition' },
            { es: 'Compilación cuántica', en: 'Quantum compilation' },
            { es: 'Sobrecarga eléctrica', en: 'Electrical overload' },
            { es: 'Aleatoriedad', en: 'Random guessing' },
          ],
          0,
          {
            es: 'Descomponer divide un reto complejo en subproblemas manejables.',
            en: 'Decomposition splits a big challenge into small, manageable pieces.',
          },
        ],
      ],
      [
        'pri-cs-01-2',
        { es: 'Bucles simples: repetir sin copiar', en: 'Simple Loops: Repeat Without Copying' },
        {
          es: 'Cuando una acción se repite varias veces, usamos un bucle para escribir un código más corto y limpio.',
          en: 'When an action repeats, loops let us write shorter, cleaner instructions.',
        },
        [
          {
            es: 'En lugar de escribir "Avanzar" 5 veces, escribimos: Repetir 5 veces [Avanzar].',
            en: 'Instead of writing "Move forward" 5 times, write: Repeat 5 times [Move forward].',
          },
          {
            es: 'Un cuadrado se dibuja repitiendo 4 veces: [Avanzar L, Girar 90°].',
            en: 'A square is drawn by repeating 4 times: [Move L, Turn 90°].',
          },
          {
            es: 'Los bucles ahorran tiempo y evitan errores humanos al copiar.',
            en: 'Loops save time and prevent copy-paste mistakes.',
          },
        ],
        [
          {
            es: '¿Cómo dibujarías un cuadrado de lado 4 pasos con un bucle?',
            en: 'How would you draw a square of side length 4 using a loop?',
          },
          [
            { es: 'Un cuadrado tiene 4 lados iguales y 4 giros de 90°.', en: 'A square has 4 equal sides and four 90° corners.' },
            { es: 'Repetir 4 veces: [Avanzar 4, Girar 90°].', en: 'Repeat 4 times: [Move 4, Turn 90°].' },
          ],
          {
            es: 'Repetir 4 veces [Avanzar 4, Girar 90°]',
            en: 'Repeat 4 times [Move 4, Turn 90°]',
          },
        ],
        {
          es: '\\text{Repetir } N \\text{ veces } \\{ \\text{Instrucción} \\}',
          en: '\\text{Repeat } N \\text{ times } \\{ \\text{Instruction} \\}',
        },
        'fraction_visual',
        [
          {
            es: 'Si ejecutas "Repetir 6 veces [Sumar 2]" empezando en 0, ¿qué número obtienes?',
            en: 'If you run "Repeat 6 times [Add 2]" starting from 0, what number do you get?',
          },
          ['12', '8', '6', '24'],
          0,
          { es: '6 repeticiones × 2 = 12.', en: '6 repetitions × 2 = 12.' },
        ],
        [
          {
            es: '¿Cuántos grados debe girar un robot en cada esquina de un cuadrado?',
            en: 'How many degrees must a robot turn at each corner of a square?',
          },
          ['90°', '45°', '180°', '60°'],
          0,
          { es: '360° / 4 esquinas = 90° por giro.', en: '360° / 4 corners = 90° per turn.' },
        ],
        [
          {
            es: '¿Cuál es la principal ventaja de usar un bucle?',
            en: 'What is the main advantage of using a loop?',
          },
          [
            { es: 'Evitar repetir instrucciones y facilitar cambios', en: 'Avoiding repeated code and making updates easy' },
            { es: 'Hacer que el programa sea más lento', en: 'Making the program run slower' },
            { es: 'Eliminar todas las variables', en: 'Deleting every variable' },
            { es: 'Dibujar solo líneas curvas', en: 'Drawing only curved lines' },
          ],
          0,
          {
            es: 'Los bucles compactan instrucciones repetitivas y reducen fallos.',
            en: 'Loops keep repetitive instructions compact and less error-prone.',
          },
        ],
        [
          {
            es: 'Para dibujar un triángulo equilátero, el robot repite 3 veces [Avanzar, Girar exterior X°]. ¿Cuánto vale X?',
            en: 'To draw an equilateral triangle, a robot repeats 3 times [Move, Exterior Turn X°]. What is X?',
          },
          ['120°', '60°', '90°', '180°'],
          0,
          {
            es: 'El giro exterior de un polígono regular de 3 lados es 360° / 3 = 120°.',
            en: 'The exterior turn angle of a 3-sided regular polygon is 360° / 3 = 120°.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-cs-02',
    { es: 'Bloque 2 · Decisiones y Datos', en: 'Unit 2 · Decisions & Data' },
    { es: 'Tema 2: Condicionales Si/Sino y Variables', en: 'Topic 2: If/Else Conditionals & Variables' },
    {
      es: 'Enseña a tus programas a tomar decisiones inteligentes y guardar puntuaciones en cajas llamadas variables.',
      en: 'Teach programs to make smart choices and store scores inside labeled boxes called variables.',
    },
    'quiz',
    [
      [
        'pri-cs-02-1',
        { es: 'Decisiones lógicas: SI ocurre algo, ENTONCES...', en: 'Logical Decisions: IF Something Happens, THEN...' },
        {
          es: 'Las estructuras condicionales permiten que un programa actúe diferente según lo que perciba.',
          en: 'Conditionals let a program choose different actions depending on current state or input.',
        },
        [
          {
            es: 'SI (llueve) ENTONCES llevar paraguas; SINO llevar gafas de sol.',
            en: 'IF (raining) THEN bring umbrella; ELSE wear sunglasses.',
          },
          {
            es: 'Una condición siempre se evalúa como Verdadero (True) o Falso (False).',
            en: 'Every condition evaluates to either True or False.',
          },
          {
            es: 'Los videojuegos usan condicionales para detectar si un personaje toca una moneda.',
            en: 'Video games use conditionals to check whether a player touches a coin.',
          },
        ],
        [
          {
            es: 'Si puntos >= 10 gana trofeo; si no, sigue jugando. Un jugador tiene 12 puntos.',
            en: 'If score >= 10 win trophy; else keep playing. A player has 12 points.',
          },
          [
            { es: 'Comprobamos 12 >= 10 → Verdadero.', en: 'Check 12 >= 10 → True.' },
            { es: 'Se ejecuta la rama ENTONCES: gana trofeo.', en: 'The THEN branch runs: player wins the trophy.' },
          ],
          { es: 'Gana trofeo', en: 'Wins trophy' },
        ],
        {
          es: '\\text{SI } (\\text{condición}) \\text{ ENTONCES } A \\text{ SINO } B',
          en: '\\text{IF } (\\text{condition}) \\text{ THEN } A \\text{ ELSE } B',
        },
        'fraction_visual',
        [
          {
            es: 'En "SI (vidas == 0) ENTONCES Game Over SINO Continuar", si vidas = 2, ¿qué pasa?',
            en: 'In "IF (lives == 0) THEN Game Over ELSE Continue", if lives = 2, what happens?',
          },
          [
            { es: 'Continuar', en: 'Continue' },
            { es: 'Game Over', en: 'Game Over' },
            { es: 'Se apaga la pantalla', en: 'Screen turns off' },
            { es: 'vidas pasa a 10', en: 'lives becomes 10' },
          ],
          0,
          {
            es: 'Como 2 == 0 es falso, se ejecuta la rama SINO: Continuar.',
            en: 'Since 2 == 0 is false, the ELSE branch runs: Continue.',
          },
        ],
        [
          {
            es: '¿Qué dos valores posibles tiene una condición lógica?',
            en: 'What two possible truth values can a logical condition have?',
          },
          [
            { es: 'Verdadero o Falso', en: 'True or False' },
            { es: 'Rojo o Azul', en: 'Red or Blue' },
            { es: 'Par o Impar', en: 'Even or Odd' },
            { es: 'Alto o Bajo', en: 'High or Low' },
          ],
          0,
          {
            es: 'Toda expresión booleana devuelve Verdadero (true) o Falso (false).',
            en: 'Every boolean condition evaluates to true or false.',
          },
        ],
        [
          {
            es: 'Si un robot debe esquivar un muro, ¿qué bloque necesita?',
            en: 'If a robot must dodge a wall ahead, which logic block does it need?',
          },
          [
            { es: 'SI (hay muro delante) ENTONCES girar', en: 'IF (wall ahead) THEN turn' },
            { es: 'Repetir 0 veces avanzar', en: 'Repeat 0 times move forward' },
            { es: 'Borrar la pantalla', en: 'Clear the screen' },
            { es: 'Sumar 1 al reloj', en: 'Add 1 to the clock' },
          ],
          0,
          {
            es: 'Un condicional detecta el obstáculo y dispara la maniobra de giro.',
            en: 'A conditional detects the obstacle and triggers the turning action.',
          },
        ],
        [
          {
            es: '¿Cuándo es verdadera la condición "(llave == sí) Y (puerta == cerrada)"?',
            en: 'When is the condition "(hasKey == true) AND (doorLocked == true)" true?',
          },
          [
            { es: 'Solo cuando ambas son verdaderas', en: 'Only when both conditions are true' },
            { es: 'Cuando al menos una es falsa', en: 'Whenever at least one is false' },
            { es: 'Siempre es verdadera', en: 'Always true' },
            { es: 'Nunca puede evaluarse', en: 'It can never be evaluated' },
          ],
          0,
          {
            es: 'El operador lógico Y (AND) exige que las dos condiciones sean verdaderas.',
            en: 'Logical AND requires both parts to be true simultaneously.',
          },
        ],
      ],
      [
        'pri-cs-02-2',
        { es: 'Variables: cajas con nombre para guardar datos', en: 'Variables: Named Boxes That Hold Data' },
        {
          es: 'Una variable almacena un dato (como tus puntos o tu nombre) que puede cambiar mientras juegas.',
          en: 'A variable stores a value (like your score or name) that can update as a program runs.',
        },
        [
          {
            es: 'Crear variable: puntos = 0.',
            en: 'Create variable: score = 0.',
          },
          {
            es: 'Actualizar valor: puntos = puntos + 10.',
            en: 'Update value: score = score + 10.',
          },
          {
            es: 'Dar nombres claros como "vidas" o "tiempo" hace el código fácil de leer.',
            en: 'Using clear names like "lives" or "timer" makes code easy to understand.',
          },
        ],
        [
          {
            es: 'Empiezas con monedas = 5. Recoges 3 monedas y gastas 2.',
            en: 'You start with coins = 5. You collect 3 coins and spend 2.',
          },
          [
            { es: '5 + 3 = 8 monedas.', en: '5 + 3 = 8 coins.' },
            { es: '8 − 2 = 6 monedas finales.', en: '8 − 2 = 6 final coins.' },
          ],
          { es: 'monedas = 6', en: 'coins = 6' },
        ],
        'x \\leftarrow x + \\Delta',
        'fraction_visual',
        [
          {
            es: 'Si x = 4 y ejecutamos "x = x + 3", ¿qué valor tiene x ahora?',
            en: 'If x = 4 and we run "x = x + 3", what value does x hold now?',
          },
          ['7', '4', '3', '12'],
          0,
          {
            es: 'El nuevo valor de x es el valor anterior (4) más 3 = 7.',
            en: 'The new value of x is its previous value (4) plus 3 = 7.',
          },
        ],
        [
          {
            es: '¿Qué nombre de variable es más claro para guardar la puntuación de un juego?',
            en: 'Which variable name is clearest for storing a game score?',
          },
          [
            { es: 'puntuacion', en: 'playerScore' },
            { es: 'cosa1', en: 'thing1' },
            { es: 'zzz', en: 'zzz' },
            { es: '123', en: '123' },
          ],
          0,
          {
            es: 'Los nombres descriptivos explican qué dato guarda la variable.',
            en: 'Descriptive names clearly communicate what the variable represents.',
          },
        ],
        [
          {
            es: 'Si vidas = 3 y un enemigo quita 1 vida dos veces, ¿cuántas vidas quedan?',
            en: 'If lives = 3 and a hazard removes 1 life twice, how many lives remain?',
          },
          ['1', '2', '0', '3'],
          0,
          {
            es: '3 − 1 − 1 = 1 vida restante.',
            en: '3 − 1 − 1 = 1 life remaining.',
          },
        ],
        [
          {
            es: '¿Qué tipo de dato es el texto "Kinetia"?',
            en: 'What data type is the text "Kinetia"?',
          },
          [
            { es: 'Cadena de texto (string)', en: 'Text string' },
            { es: 'Número entero', en: 'Integer' },
            { es: 'Booleano', en: 'Boolean' },
            { es: 'Fracción', en: 'Fraction' },
          ],
          0,
          {
            es: 'Las palabras y frases entre comillas son cadenas de texto (strings).',
            en: 'Words and phrases inside quotes are text strings.',
          },
        ],
      ],
    ],
  ],
  [
    'pri-cs-03',
    { es: 'Bloque 3 · Código Binario y Depuración', en: 'Unit 3 · Binary Code & Debugging' },
    { es: 'Tema 3: Ceros, Unos y Cazadores de Bugs', en: 'Topic 3: Zeros, Ones & Bug Hunters' },
    {
      es: 'Descubre cómo los ordenadores representan números con 0 y 1 y cómo encontrar fallos en un programa.',
      en: 'See how computers count with 0s and 1s and how to track down bugs in code.',
    },
    'quiz',
    [
      [
        'pri-cs-03-1',
        { es: 'El idioma secreto de los ordenadores: bits (0 y 1)', en: 'Computers’ Secret Language: Bits (0 & 1)' },
        {
          es: 'Los ordenadores solo entienden dos estados eléctricos: apagado (0) y encendido (1).',
          en: 'Computers store everything using two electrical states: off (0) and on (1).',
        },
        [
          {
            es: 'Un bit vale 0 o 1. Con 4 bits podemos contar del 0 al 15.',
            en: 'A single bit is 0 or 1. With 4 bits we can count from 0 to 15.',
          },
          {
            es: 'Los pesos de 4 bits son 8, 4, 2 y 1 de izquierda a derecha.',
            en: 'The place values of 4 bits are 8, 4, 2, and 1 from left to right.',
          },
          {
            es: 'Por ejemplo, 0101 en binario es 0×8 + 1×4 + 0×2 + 1×1 = 5.',
            en: 'For example, binary 0101 equals 0×8 + 1×4 + 0×2 + 1×1 = 5.',
          },
        ],
        [
          {
            es: 'Convierte el número binario 1010 a decimal.',
            en: 'Convert the binary number 1010 to decimal.',
          },
          [
            { es: 'Pesos: 8, 4, 2, 1.', en: 'Place values: 8, 4, 2, 1.' },
            { es: '1×8 + 0×4 + 1×2 + 0×1 = 10.', en: '1×8 + 0×4 + 1×2 + 0×1 = 10.' },
          ],
          '10',
        ],
        'N_{10} = 8b_3 + 4b_2 + 2b_1 + b_0',
        'fraction_visual',
        [
          {
            es: '¿Qué número decimal representa el binario 0110?',
            en: 'What decimal number does binary 0110 represent?',
          },
          ['6', '4', '9', '3'],
          0,
          { es: '0×8 + 1×4 + 1×2 + 0×1 = 6.', en: '0×8 + 1×4 + 1×2 + 0×1 = 6.' },
        ],
        [
          {
            es: '¿Cómo se llama la unidad mínima de información (0 o 1)?',
            en: 'What is the smallest unit of digital information (0 or 1) called?',
          },
          [
            { es: 'Bit', en: 'Bit' },
            { es: 'Metro', en: 'Meter' },
            { es: 'Voltio', en: 'Volt' },
            { es: 'Gramo', en: 'Gram' },
          ],
          0,
          {
            es: 'Bit viene de "binary digit" (dígito binario).',
            en: 'Bit stands for "binary digit".',
          },
        ],
        [
          {
            es: '¿Cuántos bits forman un byte?',
            en: 'How many bits make up one byte?',
          },
          [
            { es: '8 bits', en: '8 bits' },
            { es: '2 bits', en: '2 bits' },
            { es: '10 bits', en: '10 bits' },
            { es: '100 bits', en: '100 bits' },
          ],
          0,
          {
            es: 'Un byte estándar agrupa exactamente 8 bits.',
            en: 'One standard byte groups exactly 8 bits.',
          },
        ],
        [
          {
            es: '¿Qué número decimal es el binario 1111?',
            en: 'What decimal number equals binary 1111?',
          },
          ['15', '16', '8', '11'],
          0,
          { es: '8 + 4 + 2 + 1 = 15.', en: '8 + 4 + 2 + 1 = 15.' },
        ],
      ],
      [
        'pri-cs-03-2',
        { es: 'Depuración (Debugging): cazar errores paso a paso', en: 'Debugging: Hunting Bugs Step by Step' },
        {
          es: 'Un bug es un error en nuestras instrucciones; depurar significa encontrarlo y corregirlo.',
          en: 'A bug is a mistake in instructions; debugging means tracking it down and fixing it.',
        },
        [
          {
            es: 'Ejecuta el programa paso a paso observando en qué línea falla.',
            en: 'Step through the program line by line to spot where behavior diverges.',
          },
          {
            es: 'Comprueba los valores de tus variables en cada etapa.',
            en: 'Inspect variable values at each stage.',
          },
          {
            es: 'Prueba casos límite: ¿qué pasa si el número es 0?',
            en: 'Test edge cases: what happens if the input is 0?',
          },
        ],
        [
          {
            es: 'Un programa debía sumar 2 + 3 pero devolvió 6 porque tenía un "*" en vez de "+".',
            en: 'A program was meant to add 2 + 3 but returned 6 because it used "*" instead of "+".',
          },
          [
            { es: 'Comparamos salida esperada (5) vs real (6).', en: 'Compare expected output (5) vs actual (6).' },
            { es: 'Cambiamos el operador * por +.', en: 'Replace operator * with +.' },
          ],
          { es: 'Corregir * por + → resultado 5', en: 'Replace * with + → result 5' },
        ],
        {
          es: '\\text{Depurar} = \\text{Observar} \\rightarrow \\text{Aislar} \\rightarrow \\text{Corregir} \\rightarrow \\text{Probar}',
          en: '\\text{Debug} = \\text{Observe} \\rightarrow \\text{Isolate} \\rightarrow \\text{Fix} \\rightarrow \\text{Test}',
        },
        'fraction_visual',
        [
          {
            es: '¿Qué significa "depurar" (debug) un programa?',
            en: 'What does it mean to "debug" a program?',
          },
          [
            { es: 'Buscar y corregir errores en el código', en: 'Finding and fixing errors in code' },
            { es: 'Borrar el ordenador entero', en: 'Erasing the entire hard drive' },
            { es: 'Apagar el monitor', en: 'Turning off the monitor' },
            { es: 'Escribir más rápido sin probar', en: 'Typing faster without testing' },
          ],
          0,
          {
            es: 'Depurar es el proceso sistemático de localizar y reparar bugs.',
            en: 'Debugging is the systematic process of locating and fixing bugs.',
          },
        ],
        [
          {
            es: 'Si un bucle debía contar 1, 2, 3, 4 pero cuenta 1, 2, 3, ¿qué tipo de error es?',
            en: 'If a loop should count 1, 2, 3, 4 but stops at 1, 2, 3, what bug is that?',
          },
          [
            { es: 'Error por uno (off-by-one)', en: 'Off-by-one error' },
            { es: 'Error de batería', en: 'Battery failure' },
            { es: 'Fallo de pantalla', en: 'Display glitch' },
            { es: 'Virus informático', en: 'Computer virus' },
          ],
          0,
          {
            es: 'Detenerse una iteración antes o después se conoce como error off-by-one.',
            en: 'Stopping one iteration too early or too late is an off-by-one error.',
          },
        ],
        [
          {
            es: '¿Cuál es la mejor forma de comprobar que un bug quedó arreglado?',
            en: 'What is the best way to verify a bug is truly fixed?',
          },
          [
            { es: 'Volver a ejecutar pruebas con distintos datos', en: 'Re-run tests with multiple inputs and edge cases' },
            { es: 'No volver a abrir el programa', en: 'Never open the program again' },
            { es: 'Cambiar el color del botón', en: 'Change the button color' },
            { es: 'Reiniciar el router', en: 'Restart the Wi-Fi router' },
          ],
          0,
          {
            es: 'Siempre se valida la corrección ejecutando casos de prueba.',
            en: 'Fixes are always verified by running test cases.',
          },
        ],
        [
          {
            es: '¿Por qué conviene probar un programa después de cada pequeño cambio?',
            en: 'Why should you test a program after every small change?',
          },
          [
            { es: 'Para detectar el error justo donde se introdujo', en: 'To catch any new bug right where it was introduced' },
            { es: 'Para gastar más electricidad', en: 'To burn extra electricity' },
            { es: 'Para ocultar los fallos', en: 'To hide defects' },
            { es: 'Porque solo se puede probar una vez al día', en: 'Because tests run once a day' },
          ],
          0,
          {
            es: 'Probar en pasos pequeños acota inmediatamente el origen de cualquier bug.',
            en: 'Testing in small increments pinpoints the exact source of a regression.',
          },
        ],
      ],
    ],
  ],
];

const CS_ESO: TopicTuple[] = [
  [
    'eso-cs-01',
    { es: 'Bloque 1 · Fundamentos de Programación', en: 'Unit 1 · Programming Foundations' },
    { es: 'Tema 1: Variables, Tipos de Datos y Operadores', en: 'Topic 1: Variables, Data Types & Operators' },
    {
      es: 'Domina enteros, flotantes, booleanos, cadenas y operadores aritméticos y módulo (%).',
      en: 'Master integers, floats, booleans, strings, arithmetic operators, and modulo (%).',
    },
    'quiz',
    [
      [
        'eso-cs-01-1',
        { es: 'Tipos de datos y operador módulo (%)', en: 'Data Types & the Modulo Operator (%)' },
        {
          es: 'Elegir el tipo de dato adecuado y usar el resto (%) permite resolver problemas de paridad y ciclos.',
          en: 'Choosing the right data type and using remainder (%) solves parity and cyclic problems.',
        },
        [
          {
            es: 'Tipos básicos: int (enteros), float (decimales), bool (true/false), str (texto).',
            en: 'Primitive types: int (integers), float (decimals), bool (true/false), str (text).',
          },
          {
            es: 'El operador módulo (a % b) devuelve el resto de dividir a entre b.',
            en: 'The modulo operator (a % b) returns the remainder when dividing a by b.',
          },
          {
            es: 'Un número n es par si y solo si n % 2 == 0.',
            en: 'An integer n is even if and only if n % 2 == 0.',
          },
        ],
        [
          {
            es: 'Calcula 17 % 5 y comprueba si 17 es divisible por 5.',
            en: 'Compute 17 % 5 and check if 17 is divisible by 5.',
          },
          [
            { es: '17 = 5 × 3 + 2, por tanto el resto es 2.', en: '17 = 5 × 3 + 2, so the remainder is 2.' },
            { es: 'Como 2 ≠ 0, no es divisible por 5.', en: 'Since 2 ≠ 0, 17 is not divisible by 5.' },
          ],
          { es: '17 % 5 = 2 (no divisible)', en: '17 % 5 = 2 (not divisible)' },
        ],
        {
          es: 'a \\bmod b = \\text{resto}(a \\div b)',
          en: 'a \\bmod b = \\text{remainder}(a \\div b)',
        },
        'fraction_visual',
        [
          { es: '¿Cuál es el resultado de 23 % 4?', en: 'What is the result of 23 % 4?' },
          ['3', '5', '1', '0'],
          0,
          { es: '4 × 5 = 20, y 23 − 20 = 3.', en: '4 × 5 = 20, and 23 − 20 = 3.' },
        ],
        [
          {
            es: '¿Qué expresión comprueba si un número n es múltiplo de 3?',
            en: 'Which expression checks whether integer n is a multiple of 3?',
          },
          ['n % 3 == 0', 'n / 3 == 0', 'n * 3 == 0', 'n % 3 == 1'],
          0,
          {
            es: 'Un múltiplo de 3 deja resto cero al dividirlo por 3.',
            en: 'Any multiple of 3 leaves remainder zero when divided by 3.',
          },
        ],
        [
          {
            es: '¿Qué tipo de dato almacena el valor 3.1416?',
            en: 'Which data type stores the value 3.1416?',
          },
          [
            { es: 'Número decimal (float)', en: 'Floating-point number (float)' },
            { es: 'Booleano (bool)', en: 'Boolean (bool)' },
            { es: 'Carácter único', en: 'Single character' },
            { es: 'Nulo', en: 'Null' },
          ],
          0,
          {
            es: 'Los números con parte fraccionaria se representan en coma flotante (float).',
            en: 'Numbers with fractional parts are represented as floating-point values (float).',
          },
        ],
        [
          {
            es: '¿Cuál es el valor de la expresión booleana (5 > 3) && (2 == 4)?',
            en: 'What is the value of the boolean expression (5 > 3) && (2 == 4)?',
          },
          ['false', 'true', '5', 'undefined'],
          0,
          {
            es: 'true && false evalúa siempre a false.',
            en: 'true && false always evaluates to false.',
          },
        ],
      ],
      [
        'eso-cs-01-2',
        { es: 'Álgebra de Boole y Tablas de Verdad', en: 'Boolean Algebra & Truth Tables' },
        {
          es: 'Los operadores AND (&&), OR (||) y NOT (!) combinan condiciones complejas con rigor matemático.',
          en: 'Operators AND (&&), OR (||), and NOT (!) combine logical conditions with formal precision.',
        },
        [
          {
            es: 'AND (∧): verdadero solo si ambas entradas son verdaderas.',
            en: 'AND (∧): true only when both inputs are true.',
          },
          {
            es: 'OR (∨): verdadero si al menos una entrada es verdadera.',
            en: 'OR (∨): true if at least one input is true.',
          },
          {
            es: 'Leyes de De Morgan: !(A && B) ≡ (!A) || (!B).',
            en: 'De Morgan’s laws: !(A && B) ≡ (!A) || (!B).',
          },
        ],
        [
          {
            es: 'Evalúa !(false || true) && true.',
            en: 'Evaluate !(false || true) && true.',
          },
          ['false || true = true.', '!(true) = false.', 'false && true = false.'],
          'false',
        ],
        '\\neg(A \\land B) = (\\neg A) \\lor (\\neg B)',
        'ohm_slider',
        [
          {
            es: '¿Cuál es el resultado de (true || false) && !false?',
            en: 'What is the result of (true || false) && !false?',
          },
          [
            { es: 'true', en: 'true' },
            { es: 'false', en: 'false' },
            { es: '0', en: '0' },
            { es: 'Error de sintaxis', en: 'Syntax error' },
          ],
          0,
          {
            es: 'true || false = true; !false = true; true && true = true.',
            en: 'true || false = true; !false = true; true && true = true.',
          },
        ],
        [
          {
            es: 'Según De Morgan, ¿a qué equivale !(A || B)?',
            en: 'By De Morgan’s law, what is !(A || B) equivalent to?',
          },
          ['(!A) && (!B)', '(!A) || (!B)', 'A && B', 'A || !B'],
          0,
          {
            es: 'Negar una disyunción equivale a la conjunción de las negaciones.',
            en: 'Negating an OR distributes into an AND of the negated terms.',
          },
        ],
        [
          {
            es: '¿Qué operador devuelve true solo cuando las dos entradas son distintas?',
            en: 'Which operator returns true only when its two boolean inputs differ?',
          },
          ['XOR', 'AND', 'OR', 'NOT'],
          0,
          {
            es: 'XOR (OR exclusivo) vale 1 únicamente si A ≠ B.',
            en: 'XOR (exclusive OR) evaluates to true only when A ≠ B.',
          },
        ],
        [
          {
            es: 'Si A = true y B = false, ¿cuánto vale (!A) || (!B)?',
            en: 'If A = true and B = false, what is (!A) || (!B)?',
          },
          [
            { es: 'true', en: 'true' },
            { es: 'false', en: 'false' },
            { es: 'null', en: 'null' },
            { es: 'Depende del compilador', en: 'Depends on compiler' },
          ],
          0,
          {
            es: '!A es false y !B es true; false || true = true.',
            en: '!A is false and !B is true; false || true = true.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-cs-02',
    { es: 'Bloque 2 · Control de Flujo y Funciones', en: 'Unit 2 · Control Flow & Functions' },
    { es: 'Tema 2: Bucles for/while y Funciones Modulares', en: 'Topic 2: for/while Loops & Modular Functions' },
    {
      es: 'Automatiza cálculos iterativos y encapsula lógica reutilizable mediante parámetros y retornos.',
      en: 'Automate repeated calculations and encapsulate reusable logic with parameters and return values.',
    },
    'quiz',
    [
      [
        'eso-cs-02-1',
        { es: 'Bucles determinados (for) e indeterminados (while)', en: 'Counted Loops (for) & Condition Loops (while)' },
        {
          es: 'Usa for cuando conoces el número de repeticiones y while cuando dependes de una condición dinámica.',
          en: 'Use for loops when iteration counts are known and while loops when stopping depends on a live condition.',
        },
        [
          {
            es: 'for (i = 1; i <= n; i++) acumula sumas o recorre listas.',
            en: 'for (i = 1; i <= n; i++) accumulates totals or iterates over sequences.',
          },
          {
            es: 'while (condición) sigue ejecutándose mientras la condición sea verdadera.',
            en: 'while (condition) keeps running as long as condition stays true.',
          },
          {
            es: 'Un while cuya condición nunca cambia produce un bucle infinito.',
            en: 'A while loop whose condition never becomes false creates an infinite loop.',
          },
        ],
        [
          {
            es: 'Traza: suma = 0; for (i = 1; i <= 4; i++) suma += i.',
            en: 'Trace: sum = 0; for (i = 1; i <= 4; i++) sum += i.',
          },
          ['i=1 → 1; i=2 → 3; i=3 → 6; i=4 → 10.'],
          { es: 'suma = 10', en: 'sum = 10' },
        ],
        '\\sum_{i=1}^{n} i = \\frac{n(n + 1)}{2}',
        'slope_tangent',
        [
          {
            es: '¿Cuántas veces se ejecuta: for (i = 0; i < 5; i++)?',
            en: 'How many times does the loop body execute: for (i = 0; i < 5; i++)?',
          },
          [
            { es: '5 veces', en: '5 times' },
            { es: '4 veces', en: '4 times' },
            { es: '6 veces', en: '6 times' },
            { es: 'Infinitas veces', en: 'Infinitely many times' },
          ],
          0,
          {
            es: 'i toma los valores 0, 1, 2, 3, 4: exactamente 5 iteraciones.',
            en: 'i takes values 0, 1, 2, 3, 4: exactly 5 iterations.',
          },
        ],
        [
          {
            es: '¿Qué riesgo existe en un bucle while si no actualizas la variable de control?',
            en: 'What risk occurs in a while loop if you forget to update the loop variable?',
          },
          [
            { es: 'Bucle infinito', en: 'Infinite loop' },
            { es: 'División exacta', en: 'Exact division' },
            { es: 'Compresión automática', en: 'Automatic compression' },
            { es: 'Ahorro de RAM', en: 'Extra RAM savings' },
          ],
          0,
          {
            es: 'Si la condición permanece siempre true, el bucle nunca termina.',
            en: 'If the condition stays true forever, the loop never terminates.',
          },
        ],
        [
          {
            es: '¿Qué hace la instrucción "break" dentro de un bucle?',
            en: 'What does the "break" statement do inside a loop?',
          },
          [
            { es: 'Termina el bucle inmediatamente', en: 'Exits the loop immediately' },
            { es: 'Duplica las iteraciones', en: 'Doubles the iterations' },
            { es: 'Reinicia las variables a cero', en: 'Resets all variables to zero' },
            { es: 'Borra la función', en: 'Deletes the enclosing function' },
          ],
          0,
          {
            es: 'break interrumpe el bucle más interno y salta a la instrucción siguiente.',
            en: 'break exits the innermost loop immediately and resumes after it.',
          },
        ],
        [
          {
            es: 'Si suma = 1 y repetimos 3 veces suma = suma * 2, ¿cuál es el resultado?',
            en: 'If total = 1 and we repeat total = total * 2 three times, what is the result?',
          },
          ['8', '6', '4', '16'],
          0,
          { es: '1 → 2 → 4 → 8 (equivalente a 2³).', en: '1 → 2 → 4 → 8 (which equals 2³).' },
        ],
      ],
      [
        'eso-cs-02-2',
        { es: 'Funciones, parámetros y valor de retorno', en: 'Functions, Parameters & Return Values' },
        {
          es: 'Dividir un programa en funciones con entradas (parámetros) y salida (return) mejora legibilidad y pruebas.',
          en: 'Splitting programs into functions with inputs (parameters) and outputs (return) improves modularity and testing.',
        },
        [
          {
            es: 'Una función recibe argumentos, los procesa y devuelve un resultado con return.',
            en: 'A function takes arguments, processes them, and hands back a result via return.',
          },
          {
            es: 'Las variables creadas dentro de una función son locales a su ámbito (scope).',
            en: 'Variables declared inside a function belong to its local scope.',
          },
          {
            es: 'Las funciones puras devuelven siempre lo mismo para los mismos argumentos.',
            en: 'Pure functions always produce the same output for identical inputs.',
          },
        ],
        [
          {
            es: 'Dada f(x) = 2x + 1, evalúa f(f(3)).',
            en: 'Given f(x) = 2x + 1, evaluate f(f(3)).',
          },
          [
            { es: 'Primero f(3) = 2(3) + 1 = 7.', en: 'First f(3) = 2(3) + 1 = 7.' },
            { es: 'Luego f(7) = 2(7) + 1 = 15.', en: 'Then f(7) = 2(7) + 1 = 15.' },
          ],
          '15',
        ],
        {
          es: '\\text{función } f(x)\\;\\{\\;\\text{devolver resultado};\\;\\}',
          en: '\\text{function } f(x)\\;\\{\\;\\text{return result};\\;\\}',
        },
        'slope_tangent',
        [
          {
            es: 'Si def doble(n): return n * 2, ¿qué devuelve doble(doble(5))?',
            en: 'If def double(n): return n * 2, what does double(double(5)) return?',
          },
          ['20', '10', '25', '7'],
          0,
          { es: 'doble(5) = 10 y doble(10) = 20.', en: 'double(5) = 10 and double(10) = 20.' },
        ],
        [
          {
            es: '¿Qué ocurre con el código escrito después de un return ejecutado?',
            en: 'What happens to statements placed after an executed return?',
          },
          [
            { es: 'No se ejecuta (código inalcanzable)', en: 'They do not run (unreachable code)' },
            { es: 'Se ejecuta dos veces', en: 'They run twice' },
            { es: 'Se ejecuta antes del return', en: 'They run before the return' },
            { es: 'Borra los parámetros', en: 'They erase the parameters' },
          ],
          0,
          {
            es: 'return finaliza la ejecución de la función y entrega el valor al llamador.',
            en: 'return exits the function immediately and hands the result back to the caller.',
          },
        ],
        [
          {
            es: '¿Para qué sirven los parámetros de una función?',
            en: 'What are function parameters used for?',
          },
          [
            { es: 'Pasar datos de entrada variables a la misma lógica', en: 'Passing varying input values into reusable logic' },
            { es: 'Aumentar el peso del archivo', en: 'Increasing file size' },
            { es: 'Evitar el uso de números', en: 'Avoiding numbers' },
            { es: 'Detener el reloj del sistema', en: 'Stopping the system clock' },
          ],
          0,
          {
            es: 'Los parámetros generalizan una función para trabajar con distintos datos.',
            en: 'Parameters generalize a function so it works on different inputs.',
          },
        ],
        [
          {
            es: '¿Qué caracteriza a una función pura?',
            en: 'What defines a pure function?',
          },
          [
            { es: 'Misma entrada produce siempre misma salida sin efectos secundarios', en: 'Same inputs always produce the same output with no side effects' },
            { es: 'Modifica variables globales al azar', en: 'Randomly mutates global variables' },
            { es: 'Nunca acepta parámetros', en: 'Never accepts parameters' },
            { es: 'Solo funciona con números primos', en: 'Works only on prime numbers' },
          ],
          0,
          {
            es: 'Las funciones puras son deterministas y no alteran estado externo.',
            en: 'Pure functions are deterministic and leave external state untouched.',
          },
        ],
      ],
    ],
  ],
  [
    'eso-cs-03',
    { es: 'Bloque 3 · Listas y Búsqueda', en: 'Unit 3 · Arrays & Search' },
    { es: 'Tema 3: Arrays, Índices y Búsqueda Lineal', en: 'Topic 3: Arrays, Indexing & Linear Search' },
    {
      es: 'Almacena colecciones ordenadas de datos y recórrelas para encontrar máximos, promedios o elementos clave.',
      en: 'Store ordered collections and scan through them to find maxima, averages, or target items.',
    },
    'quiz',
    [
      [
        'eso-cs-03-1',
        { es: 'Arrays (listas) e indexación desde cero', en: 'Arrays & Zero-Based Indexing' },
        {
          es: 'Un array guarda múltiples elementos bajo un mismo nombre, accesibles en O(1) mediante su índice.',
          en: 'An array stores multiple elements under one name, each reachable in O(1) via its index.',
        },
        [
          {
            es: 'En la mayoría de lenguajes, el primer elemento está en arr[0] y el último en arr[n - 1].',
            en: 'In most languages, the first element lives at arr[0] and the last at arr[n - 1].',
          },
          {
            es: 'Acceder a arr[n] provoca un error fuera de rango (IndexOutOfBounds).',
            en: 'Reading arr[n] causes an out-of-bounds error (IndexOutOfBounds).',
          },
          {
            es: 'Podemos recorrer todos los elementos con un bucle de 0 a length - 1.',
            en: 'We iterate over all items with an index running from 0 to length - 1.',
          },
        ],
        [
          {
            es: 'Dado notas = [7, 9, 6, 10], halla notas[2] y la longitud.',
            en: 'Given scores = [7, 9, 6, 10], find scores[2] and its length.',
          },
          [
            { es: 'Índice 0→7, 1→9, 2→6, 3→10.', en: 'Index 0→7, 1→9, 2→6, 3→10.' },
            { es: 'notas[2] = 6 y length = 4.', en: 'scores[2] = 6 and length = 4.' },
          ],
          { es: 'notas[2] = 6, length = 4', en: 'scores[2] = 6, length = 4' },
        ],
        'arr[0],\\; arr[1],\\; \\dots,\\; arr[n - 1]',
        'matrix_scale',
        [
          {
            es: 'En arr = [10, 20, 30, 40], ¿qué elemento está en arr[1]?',
            en: 'In arr = [10, 20, 30, 40], which value is at arr[1]?',
          },
          ['20', '10', '30', '40'],
          0,
          {
            es: 'Como la indexación empieza en 0, el índice 1 corresponde al segundo elemento (20).',
            en: 'Because indexing starts at 0, index 1 refers to the second element (20).',
          },
        ],
        [
          {
            es: 'Si un array tiene 8 elementos, ¿cuál es el índice del último elemento?',
            en: 'If an array has 8 elements, what is the index of the last element?',
          },
          ['7', '8', '9', '1'],
          0,
          {
            es: 'El último índice siempre es length − 1 = 7.',
            en: 'The final index is always length − 1 = 7.',
          },
        ],
        [
          {
            es: '¿Qué devuelve una búsqueda lineal si el elemento no está en la lista?',
            en: 'What does a linear search typically return when the target is not found?',
          },
          [
            { es: '−1 (o no encontrado)', en: '−1 (not found sentinel)' },
            { es: '0', en: '0' },
            { es: 'La longitud al cuadrado', en: 'Length squared' },
            { es: 'El primer elemento', en: 'The first item' },
          ],
          0,
          {
            es: 'Por convención se devuelve −1 cuando el elemento buscado no existe.',
            en: 'By convention, −1 signals that no matching index exists.',
          },
        ],
        [
          {
            es: 'En el peor caso, ¿cuántas comparaciones hace una búsqueda lineal en 100 elementos?',
            en: 'In the worst case, how many comparisons does linear search perform on 100 elements?',
          },
          ['100', '1', '7', '10000'],
          0,
          {
            es: 'En el peor caso debe revisar todos los n elementos: complejidad O(n).',
            en: 'Worst case scans every element: O(n) comparisons.',
          },
        ],
      ],
      [
        'eso-cs-03-2',
        { es: 'Representación binaria y hexadecimal en informática', en: 'Binary & Hexadecimal Number Systems' },
        {
          es: 'Aprende a convertir entre base 2, base 10 y base 16 (usada en colores web y direcciones de memoria).',
          en: 'Convert cleanly between base 2, base 10, and base 16 (used in web colors and memory addresses).',
        },
        [
          {
            es: 'Hexadecimal usa 16 símbolos: 0–9 y A (10), B (11), C (12), D (13), E (14), F (15).',
            en: 'Hexadecimal uses 16 symbols: 0–9 plus A (10), B (11), C (12), D (13), E (14), F (15).',
          },
          {
            es: 'Cada dígito hexadecimal equivale exactamente a 4 bits (un nibble).',
            en: 'Each hex digit corresponds to exactly 4 bits (one nibble).',
          },
          {
            es: 'Por ejemplo, #FF en RGB es 15×16 + 15 = 255 (máxima intensidad de canal).',
            en: 'For example, #FF in RGB equals 15×16 + 15 = 255 (full channel brightness).',
          },
        ],
        [
          {
            es: 'Convierte el número hexadecimal 2A₁₆ a decimal.',
            en: 'Convert the hexadecimal number 2A₁₆ to decimal.',
          },
          ['2×16 + 10×1 = 32 + 10 = 42.'],
          '42',
        ],
        {
          es: '\\text{1 dígito hex} = 4\\text{ bits} \\quad \\cdot \\quad \\text{FF}_{16} = 255_{10}',
          en: '\\text{1 hex digit} = 4\\text{ bits} \\quad \\cdot \\quad \\text{FF}_{16} = 255_{10}',
        },
        'fraction_visual',
        [
          {
            es: '¿Qué valor decimal tiene el dígito hexadecimal C?',
            en: 'What decimal value does the hexadecimal digit C represent?',
          },
          ['12', '10', '13', '15'],
          0,
          { es: 'A=10, B=11, C=12, D=13, E=14, F=15.', en: 'A=10, B=11, C=12, D=13, E=14, F=15.' },
        ],
        [
          {
            es: '¿Qué color representa el código RGB hexadecimal #0000FF?',
            en: 'Which color does the hexadecimal RGB code #0000FF represent?',
          },
          [
            { es: 'Azul puro', en: 'Pure blue' },
            { es: 'Rojo puro', en: 'Pure red' },
            { es: 'Verde puro', en: 'Pure green' },
            { es: 'Blanco', en: 'White' },
          ],
          0,
          {
            es: 'R=00, G=00, B=FF (255) corresponde al azul puro.',
            en: 'R=00, G=00, B=FF (255) gives pure blue.',
          },
        ],
        [
          {
            es: '¿Cuántos bits equivalen a 2 dígitos hexadecimales (como 1 byte)?',
            en: 'How many bits equal 2 hexadecimal digits (1 byte)?',
          },
          [
            { es: '8 bits', en: '8 bits' },
            { es: '4 bits', en: '4 bits' },
            { es: '16 bits', en: '16 bits' },
            { es: '2 bits', en: '2 bits' },
          ],
          0,
          {
            es: 'Cada dígito hex son 4 bits; 2 × 4 = 8 bits = 1 byte.',
            en: 'Each hex digit is 4 bits; 2 × 4 = 8 bits = 1 byte.',
          },
        ],
        [
          {
            es: '¿Cuál es el equivalente binario de A₁₆ (10 decimal)?',
            en: 'What is the binary equivalent of A₁₆ (decimal 10)?',
          },
          ['1010', '1100', '1001', '1110'],
          0,
          { es: '8 + 2 = 10 → 1010₂.', en: '8 + 2 = 10 → 1010₂.' },
        ],
      ],
    ],
  ],
];

const CS_BACH: TopicTuple[] = [
  [
    'bac-cs-01',
    { es: 'Bloque 1 · Algoritmia y Complejidad', en: 'Unit 1 · Algorithms & Complexity' },
    { es: 'Tema 1: Búsqueda Binaria, Ordenación y Notación Big-O', en: 'Topic 1: Binary Search, Sorting & Big-O Notation' },
    {
      es: 'Analiza el rendimiento asintótico O(1), O(log n), O(n), O(n log n) y O(n²) en algoritmos clásicos.',
      en: 'Analyze asymptotic runtime O(1), O(log n), O(n), O(n log n), and O(n²) across classic algorithms.',
    },
    'quiz',
    [
      [
        'bac-cs-01-1',
        { es: 'Búsqueda binaria y crecimiento logarítmico O(log n)', en: 'Binary Search & Logarithmic Growth O(log n)' },
        {
          es: 'En un array ordenado, dividir el intervalo por la mitad en cada paso encuentra cualquier dato en log₂(n) pasos.',
          en: 'On a sorted array, halving the search window each step locates any item in at most log₂(n) steps.',
        },
        [
          {
            es: 'Requisito indispensable: los datos deben estar previamente ordenados.',
            en: 'Essential requirement: the input array must already be sorted.',
          },
          {
            es: 'En 1 millón de elementos, la búsqueda binaria necesita como máximo 20 comparaciones.',
            en: 'Across 1 million items, binary search needs at most 20 comparisons.',
          },
          {
            es: 'Recurrente: T(n) = T(n/2) + O(1) ⇒ T(n) = O(log n).',
            en: 'Recurrence: T(n) = T(n/2) + O(1) ⇒ T(n) = O(log n).',
          },
        ],
        [
          {
            es: '¿Cuántas comparaciones máximas necesita la búsqueda binaria en una lista de 1024 elementos?',
            en: 'How many comparisons does binary search take at most on a sorted list of 1,024 elements?',
          },
          ['log₂(1024) = 10'],
          { es: '≈ 10 comparaciones', en: '≈ 10 comparisons' },
        ],
        'T(n) = O(\\log_2 n)',
        'slope_tangent',
        [
          {
            es: '¿Qué condición previa exige la búsqueda binaria?',
            en: 'What precondition does binary search require?',
          },
          [
            { es: 'El array debe estar ordenado', en: 'The array must be sorted' },
            { es: 'Los elementos deben ser todos positivos', en: 'All elements must be positive' },
            { es: 'El tamaño debe ser múltiplo de 10', en: 'Length must be a multiple of 10' },
            { es: 'No debe haber números pares', en: 'No even numbers allowed' },
          ],
          0,
          {
            es: 'Sin orden previo no se puede descartar una mitad del intervalo.',
            en: 'Without sorted order, you cannot safely discard half the search range.',
          },
        ],
        [
          {
            es: '¿Cuál de estas complejidades crece MÁS despacio cuando n es grande?',
            en: 'Which of these complexities grows the SLOWEST as n grows large?',
          },
          ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
          0,
          {
            es: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
            en: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
          },
        ],
        [
          {
            es: '¿Cuál es la complejidad temporal de acceder a arr[i] por índice?',
            en: 'What is the time complexity of reading arr[i] directly by index?',
          },
          ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          0,
          {
            es: 'La dirección de memoria se calcula en un paso aritmético directo: O(1).',
            en: 'Memory offset is computed in a single arithmetic step: O(1).',
          },
        ],
        [
          {
            es: 'Si duplicas el tamaño n de un array ordenado, ¿cuántos pasos extra suma la búsqueda binaria?',
            en: 'If you double the size n of a sorted array, how many extra steps does binary search add?',
          },
          [
            { es: 'Solo 1 paso más', en: 'Just 1 extra step' },
            { es: 'El doble de pasos', en: 'Twice as many steps' },
            { es: 'Cuatro veces más pasos', en: 'Four times as many steps' },
            { es: 'n pasos más', en: 'n extra steps' },
          ],
          0,
          { es: 'log₂(2n) = log₂(n) + 1.', en: 'log₂(2n) = log₂(n) + 1.' },
        ],
      ],
      [
        'bac-cs-01-2',
        { es: 'Algoritmos de ordenación: Burbuja vs MergeSort', en: 'Sorting Algorithms: Bubble Sort vs MergeSort' },
        {
          es: 'Compara métodos cuadráticos O(n²) con algoritmos divide y vencerás de eficiencia O(n log n).',
          en: 'Contrast quadratic O(n²) sorts with divide-and-conquer O(n log n) sorting algorithms.',
        },
        [
          {
            es: 'Bubble Sort e Insertion Sort comparan vecinos y cuestan O(n²) en el caso medio/peor.',
            en: 'Bubble Sort and Insertion Sort take O(n²) in average and worst cases.',
          },
          {
            es: 'MergeSort divide en dos mitades, ordena recursivamente y mezcla en O(n): total O(n log n).',
            en: 'MergeSort splits in two halves, sorts recursively, and merges in O(n): total O(n log n).',
          },
          {
            es: 'QuickSort tiene promedio O(n log n) y usa poca memoria adicional (in-place).',
            en: 'QuickSort averages O(n log n) with very low in-place auxiliary memory.',
          },
        ],
        [
          {
            es: 'Compara el orden de operaciones para n = 1000 entre O(n²) y O(n log₂ n).',
            en: 'Compare operation counts for n = 1,000 between O(n²) and O(n log₂ n).',
          },
          [
            { es: 'n² = 1 000 000.', en: 'n² = 1,000,000.' },
            { es: 'n log₂ n ≈ 1000 × 10 = 10 000 (100× más rápido).', en: 'n log₂ n ≈ 1,000 × 10 = 10,000 (100× faster).' },
          ],
          { es: '10 000 vs 1 000 000 operaciones', en: '10,000 vs 1,000,000 operations' },
        ],
        '\\text{MergeSort: } T(n) = 2T(n/2) + O(n) = O(n \\log n)',
        'slope_tangent',
        [
          {
            es: '¿Cuál es la complejidad en el peor caso de MergeSort?',
            en: 'What is the worst-case time complexity of MergeSort?',
          },
          ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
          0,
          {
            es: 'MergeSort siempre divide por la mitad, garantizando O(n log n) incluso en el peor caso.',
            en: 'MergeSort always splits evenly in half, guaranteeing O(n log n) even in the worst case.',
          },
        ],
        [
          {
            es: '¿Qué paradigma algorítmico emplean MergeSort y QuickSort?',
            en: 'Which algorithmic paradigm do MergeSort and QuickSort follow?',
          },
          [
            { es: 'Divide y vencerás', en: 'Divide and conquer' },
            { es: 'Fuerza bruta pura', en: 'Pure brute force' },
            { es: 'Búsqueda lineal', en: 'Linear scan' },
            { es: 'Programación sin funciones', en: 'Functionless scripting' },
          ],
          0,
          {
            es: 'Dividen el problema en subproblemas menores y combinan sus soluciones.',
            en: 'They split an input into smaller subproblems and combine their sorted results.',
          },
        ],
        [
          {
            es: '¿Cuál es el coste medio de Bubble Sort en una lista desordenada?',
            en: 'What is the average time complexity of Bubble Sort on an unsorted list?',
          },
          ['O(n²)', 'O(log n)', 'O(1)', 'O(n log n)'],
          0,
          {
            es: 'Dos bucles anidados sobre n elementos producen coste cuadrático O(n²).',
            en: 'Nested passes over n elements give quadratic O(n²) work.',
          },
        ],
        [
          {
            es: '¿Qué ventaja tiene Insertion Sort sobre arrays casi ordenados?',
            en: 'What advantage does Insertion Sort have on nearly sorted arrays?',
          },
          [
            { es: 'Se acerca a O(n) en el mejor caso', en: 'It approaches O(n) linear time in the best case' },
            { es: 'Siempre cuesta O(2ⁿ)', en: 'It always takes O(2ⁿ)' },
            { es: 'Requiere O(n²) memoria extra', en: 'It requires O(n²) extra memory' },
            { es: 'Solo ordena cadenas de texto', en: 'It only sorts text strings' },
          ],
          0,
          {
            es: 'Si el array ya está ordenado, Insertion Sort solo realiza n−1 comparaciones.',
            en: 'When input is nearly sorted, Insertion Sort does barely O(n) work.',
          },
        ],
      ],
    ],
  ],
  [
    'bac-cs-02',
    { es: 'Bloque 2 · Recursividad y Estructuras Lineales', en: 'Unit 2 · Recursion & Linear Data Structures' },
    { es: 'Tema 2: Recursividad, Pilas (LIFO) y Colas (FIFO)', en: 'Topic 2: Recursion, Stacks (LIFO) & Queues (FIFO)' },
    {
      es: 'Resuelve problemas recursivos con caso base y aplica pilas y colas en compiladores y sistemas operativos.',
      en: 'Solve recursive problems with base cases and apply stacks, queues, and hash maps.',
    },
    'quiz',
    [
      [
        'bac-cs-02-1',
        { es: 'Recursividad y pila de llamadas (Call Stack)', en: 'Recursion & the Call Stack' },
        {
          es: 'Una función recursiva se llama a sí misma sobre una instancia menor hasta alcanzar el caso base.',
          en: 'A recursive function calls itself on a smaller subproblem until hitting a base case.',
        },
        [
          {
            es: 'Toda recursión válida necesita: 1) Caso base y 2) Paso recursivo que acerque al caso base.',
            en: 'Every sound recursion needs: (1) a base case and (2) progress toward that base case.',
          },
          {
            es: 'Sin caso base ocurre desbordamiento de pila (Stack Overflow).',
            en: 'Missing the base case triggers a Stack Overflow.',
          },
          {
            es: 'Ejemplo clásico: n! = n · (n − 1)! con 0! = 1.',
            en: 'Classic example: n! = n · (n − 1)! with base case 0! = 1.',
          },
        ],
        [
          {
            es: 'Calcula factorial(4) mediante recursión.',
            en: 'Evaluate factorial(4) recursively.',
          },
          ['4 × factorial(3) = 4 × 3 × 2 × 1 = 24.'],
          '24',
        ],
        'f(n) = n \\cdot f(n - 1), \\quad f(0) = 1',
        'fraction_visual',
        [
          {
            es: '¿Qué ocurre si una función recursiva no tiene caso base?',
            en: 'What happens if a recursive function lacks a base case?',
          },
          [
            { es: 'Desbordamiento de pila (Stack Overflow)', en: 'Stack Overflow' },
            { es: 'Devuelve 0 automáticamente', en: 'Automatically returns 0' },
            { es: 'Se convierte en O(1)', en: 'Becomes O(1)' },
            { es: 'Ordena la memoria', en: 'Sorts RAM' },
          ],
          0,
          {
            es: 'Las llamadas infinitas agotan el espacio reservado para el call stack.',
            en: 'Unbounded nested calls exhaust the call stack.',
          },
        ],
        [
          {
            es: 'En la sucesión de Fibonacci F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2), ¿cuánto vale F(6)?',
            en: 'In the Fibonacci sequence F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2), what is F(6)?',
          },
          ['8', '5', '13', '6'],
          0,
          { es: '0, 1, 1, 2, 3, 5, 8 ⇒ F(6) = 8.', en: '0, 1, 1, 2, 3, 5, 8 ⇒ F(6) = 8.' },
        ],
        [
          {
            es: '¿Qué estructura de datos utiliza el procesador para recordar dónde volver tras cada llamada?',
            en: 'Which data structure tracks return addresses across nested function calls?',
          },
          [
            { es: 'Una pila (Stack)', en: 'A Stack (Call Stack)' },
            { es: 'Una cola circular', en: 'A circular queue' },
            { es: 'Un grafo no dirigido', en: 'An undirected graph' },
            { es: 'Una tabla hash', en: 'A hash table' },
          ],
          0,
          {
            es: 'La última función llamada es la primera en terminar (LIFO).',
            en: 'The last function called is the first to return (LIFO).',
          },
        ],
        [
          {
            es: '¿Cuál es el valor de 0! definido como caso base del factorial?',
            en: 'What is 0! defined as for the factorial base case?',
          },
          [
            { es: '1', en: '1' },
            { es: '0', en: '0' },
            { es: '−1', en: '−1' },
            { es: 'Infinito', en: 'Infinity' },
          ],
          0,
          {
            es: 'Por definición combinatoria y algebraica, 0! = 1.',
            en: 'By combinatorial and algebraic convention, 0! = 1.',
          },
        ],
      ],
      [
        'bac-cs-02-2',
        { es: 'Pilas (LIFO), Colas (FIFO) y Tablas Hash', en: 'Stacks (LIFO), Queues (FIFO) & Hash Tables' },
        {
          es: 'Elige la estructura óptima según el patrón de acceso: deshacer (Stack), turnos (Queue) o búsqueda rápida (HashMap).',
          en: 'Pick the right data structure by access pattern: Undo (Stack), scheduling (Queue), or O(1) lookup (HashMap).',
        },
        [
          {
            es: 'Pila (Stack): Last In, First Out — operaciones push/pop en O(1).',
            en: 'Stack: Last In, First Out — O(1) push and pop.',
          },
          {
            es: 'Cola (Queue): First In, First Out — operaciones enqueue/dequeue en O(1).',
            en: 'Queue: First In, First Out — O(1) enqueue and dequeue.',
          },
          {
            es: 'Tabla Hash (HashMap): asocia claves a valores con búsqueda promedio O(1).',
            en: 'Hash Table (HashMap): maps keys to values in O(1) average lookup time.',
          },
        ],
        [
          {
            es: 'Inserta A, B, C en una pila y extrae un elemento. ¿Cuál sale?',
            en: 'Push A, B, C onto a stack, then pop one item. Which item comes out?',
          },
          [
            { es: 'El último en entrar fue C.', en: 'C was pushed last.' },
            { es: 'Al hacer pop(), sale C y quedan [A, B].', en: 'Popping removes C, leaving [A, B].' },
          ],
          { es: 'Sale C', en: 'C is popped' },
        ],
        '\\text{Stack: LIFO } O(1) \\cdot \\text{Queue: FIFO } O(1) \\cdot \\text{Hash: } O(1)',
        'matrix_scale',
        [
          {
            es: '¿Qué estructura implementa la función "Deshacer (Ctrl+Z)" de un editor?',
            en: 'Which structure naturally implements "Undo (Ctrl+Z)" in an editor?',
          },
          [
            { es: 'Pila (Stack - LIFO)', en: 'Stack (LIFO)' },
            { es: 'Cola (Queue - FIFO)', en: 'Queue (FIFO)' },
            { es: 'Árbol binario de búsqueda', en: 'Binary search tree' },
            { es: 'Matriz dispersa', en: 'Sparse matrix' },
          ],
          0,
          {
            es: 'La última acción realizada es la primera en deshacerse (LIFO).',
            en: 'The most recent edit is the first one undone (LIFO).',
          },
        ],
        [
          {
            es: '¿Qué estructura gestiona una cola de impresión donde el primero que llega se imprime primero?',
            en: 'Which structure handles a print spooler so the first job submitted prints first?',
          },
          [
            { es: 'Cola (Queue - FIFO)', en: 'Queue (FIFO)' },
            { es: 'Pila (Stack - LIFO)', en: 'Stack (LIFO)' },
            { es: 'Montículo (Heap)', en: 'Heap' },
            { es: 'Lista circular inversa', en: 'Reversed circular list' },
          ],
          0,
          {
            es: 'FIFO (First In, First Out) respeta estrictamente el orden de llegada.',
            en: 'FIFO strictly preserves arrival order.',
          },
        ],
        [
          {
            es: '¿Cuál es el tiempo promedio de búsqueda por clave en una Tabla Hash bien diseñada?',
            en: 'What is the average key lookup time in a well-sized Hash Table?',
          },
          ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
          0,
          {
            es: 'La función hash mapea la clave directamente al índice del bucket en O(1) promedio.',
            en: 'The hash function maps keys directly to bucket slots in O(1) expected time.',
          },
        ],
        [
          {
            es: '¿Cómo se llama el evento en que dos claves distintas producen el mismo índice hash?',
            en: 'What is it called when two distinct keys hash to the same bucket index?',
          },
          [
            { es: 'Colisión', en: 'Hash collision' },
            { es: 'Recursión', en: 'Recursion' },
            { es: 'Compilación', en: 'Compilation' },
            { es: 'Underflow', en: 'Underflow' },
          ],
          0,
          {
            es: 'Las colisiones se resuelven mediante encadenamiento o direccionamiento abierto.',
            en: 'Collisions are handled via chaining or open addressing.',
          },
        ],
      ],
    ],
  ],
  [
    'bac-cs-03',
    { es: 'Bloque 3 · Redes, Web y Bases de Datos', en: 'Unit 3 · Networking, Web & Databases' },
    { es: 'Tema 3: Protocolo HTTP, JSON y Consultas SQL', en: 'Topic 3: HTTP Protocol, JSON & SQL Queries' },
    {
      es: 'Comprende cómo viajan los datos por Internet y cómo se modelan y consultan bases de datos relacionales.',
      en: 'Understand how web APIs exchange data over HTTP/JSON and how relational SQL databases work.',
    },
    'quiz',
    [
      [
        'bac-cs-03-1',
        { es: 'Arquitectura Cliente-Servidor, HTTP y APIs REST', en: 'Client-Server Architecture, HTTP & REST APIs' },
        {
          es: 'Aprende los métodos HTTP (GET, POST, PUT, DELETE), códigos de estado y formato JSON.',
          en: 'Learn HTTP methods (GET, POST, PUT, DELETE), status codes, and JSON payloads.',
        },
        [
          {
            es: 'GET solicita recursos; POST crea nuevos; PUT/PATCH actualiza; DELETE elimina.',
            en: 'GET reads resources; POST creates; PUT/PATCH updates; DELETE removes.',
          },
          {
            es: 'Códigos: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.',
            en: 'Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.',
          },
          {
            es: 'HTTPS cifra la comunicación con TLS para garantizar confidencialidad e integridad.',
            en: 'HTTPS encrypts traffic with TLS to guarantee privacy and data integrity.',
          },
        ],
        [
          {
            es: 'Una API devuelve código 404 al pedir /users/999. ¿Qué significa?',
            en: 'An API returns HTTP 404 when requesting /users/999. What does this mean?',
          },
          [
            { es: 'Los códigos 4xx indican error del cliente.', en: '4xx codes denote client-side request errors.' },
            { es: '404 Not Found significa que el recurso no existe.', en: '404 Not Found means the requested resource does not exist.' },
          ],
          { es: '404 Not Found: recurso no encontrado', en: '404 Not Found: resource does not exist' },
        ],
        '\\text{HTTP} = \\text{Method} + \\text{URI} + \\text{Headers} + \\text{JSON}',
        'wave_phasor',
        [
          {
            es: '¿Qué código HTTP indica que una petición se procesó con éxito?',
            en: 'Which HTTP status code indicates a request succeeded?',
          },
          ['200 OK', '404 Not Found', '500 Internal Server Error', '403 Forbidden'],
          0,
          {
            es: 'La familia 2xx señala éxito; 200 OK es la respuesta estándar correcta.',
            en: '2xx status codes mean success; 200 OK is the standard OK response.',
          },
        ],
        [
          {
            es: '¿Qué añade HTTPS respecto a HTTP?',
            en: 'What does HTTPS add on top of plain HTTP?',
          },
          [
            { es: 'Cifrado mediante TLS/SSL', en: 'Encryption via TLS/SSL' },
            { es: 'Mayor tamaño de pantalla', en: 'Larger screen resolution' },
            { es: 'Eliminación de direcciones IP', en: 'Removal of IP addresses' },
            { es: 'Compresión exclusiva de audio', en: 'Audio-only compression' },
          ],
          0,
          {
            es: 'HTTPS protege los datos en tránsito con cifrado TLS.',
            en: 'HTTPS protects data in transit using TLS encryption.',
          },
        ],
        [
          {
            es: '¿Qué método HTTP se usa habitualmente para crear un nuevo registro en una API REST?',
            en: 'Which HTTP method is normally used to create a new record in a REST API?',
          },
          ['POST', 'GET', 'HEAD', 'OPTIONS'],
          0,
          {
            es: 'POST envía un cuerpo de datos para crear un recurso nuevo en el servidor.',
            en: 'POST submits a payload to create a new resource on the server.',
          },
        ],
        [
          {
            es: '¿Qué protocolo traduce un dominio como kinetia.edu a su dirección IP?',
            en: 'Which protocol translates a domain name like kinetia.edu into an IP address?',
          },
          ['DNS', 'SMTP', 'FTP', 'HDMI'],
          0,
          {
            es: 'DNS (Domain Name System) resuelve nombres de dominio en direcciones IP.',
            en: 'DNS (Domain Name System) resolves human-readable domains to IP addresses.',
          },
        ],
      ],
      [
        'bac-cs-03-2',
        { es: 'Bases de Datos Relacionales y SQL Básico', en: 'Relational Databases & Core SQL' },
        {
          es: 'Diseña tablas con claves primarias/foráneas y filtra registros con SELECT, WHERE y JOIN.',
          en: 'Model tables with primary/foreign keys and query rows with SELECT, WHERE, and JOIN.',
        },
        [
          {
            es: 'PRIMARY KEY identifica de forma única cada fila de una tabla.',
            en: 'PRIMARY KEY uniquely identifies every row in a table.',
          },
          {
            es: 'FOREIGN KEY enlaza una fila con la clave primaria de otra tabla.',
            en: 'FOREIGN KEY links a row to the primary key of another table.',
          },
          {
            es: 'SELECT nombre FROM alumnos WHERE nota >= 5 ORDER BY nota DESC;',
            en: 'SELECT name FROM students WHERE grade >= 5 ORDER BY grade DESC;',
          },
        ],
        [
          {
            es: 'Escribe la cláusula para filtrar productos con precio menor que 20 €.',
            en: 'Write the SQL clause to filter products whose price is under 20.',
          },
          ['SELECT * FROM products WHERE price < 20;'],
          'WHERE price < 20',
        ],
        {
          es: '\\text{SELECT } \\textit{cols} \\text{ FROM } \\textit{tabla} \\text{ WHERE } \\textit{cond} \\text{ ORDER BY } \\textit{col}',
          en: '\\text{SELECT } \\textit{cols} \\text{ FROM } \\textit{table} \\text{ WHERE } \\textit{cond} \\text{ ORDER BY } \\textit{col}',
        },
        'matrix_scale',
        [
          {
            es: '¿Qué cláusula SQL filtra filas según una condición?',
            en: 'Which SQL clause filters rows based on a condition?',
          },
          ['WHERE', 'ORDER BY', 'GROUP', 'INSERT'],
          0,
          {
            es: 'WHERE restringe las filas devueltas a las que cumplen la condición.',
            en: 'WHERE filters result rows to those matching the predicate.',
          },
        ],
        [
          {
            es: '¿Para qué sirve una clave primaria (PRIMARY KEY)?',
            en: 'What is the purpose of a PRIMARY KEY?',
          },
          [
            { es: 'Identificar unívocamente cada registro de la tabla', en: 'Uniquely identifying each row in a table' },
            { es: 'Ordenar alfabéticamente el texto', en: 'Alphabetizing strings' },
            { es: 'Guardar contraseñas en texto plano', en: 'Storing plaintext passwords' },
            { es: 'Duplicar filas automáticamente', en: 'Duplicating rows automatically' },
          ],
          0,
          {
            es: 'La clave primaria es única y no nula para cada tupla.',
            en: 'A primary key must be unique and non-null for every record.',
          },
        ],
        [
          {
            es: '¿Qué operación SQL combina filas relacionadas de dos tablas diferentes?',
            en: 'Which SQL operation combines related rows across two different tables?',
          },
          ['JOIN', 'DROP', 'ALTER', 'TRUNCATE'],
          0,
          {
            es: 'JOIN enlaza registros entre tablas a través de claves relacionadas.',
            en: 'JOIN combines rows across tables via matching key columns.',
          },
        ],
        [
          {
            es: '¿Cómo se evita la inyección SQL en una aplicación real?',
            en: 'How do production applications prevent SQL injection?',
          },
          [
            { es: 'Usando consultas parametrizadas (prepared statements)', en: 'Using parameterized queries (prepared statements)' },
            { es: 'Concatenando strings directamente', en: 'Concatenating raw user strings' },
            { es: 'Ocultando el botón enviar', en: 'Hiding the submit button' },
            { es: 'Usando solo letras mayúsculas', en: 'Writing SQL in uppercase only' },
          ],
          0,
          {
            es: 'Las consultas parametrizadas separan el código SQL de los datos del usuario.',
            en: 'Parameterized queries strictly separate SQL syntax from user-supplied values.',
          },
        ],
      ],
    ],
  ],
];

const CS_UNI: TopicTuple[] = [
  [
    'uni-cs-01',
    { es: 'Bloque 1 · Estructuras de Datos Avanzadas', en: 'Unit 1 · Advanced Data Structures' },
    { es: 'Tema 1: Árboles Balanceados, Heaps, Grafos y Hashing', en: 'Topic 1: Balanced Trees, Heaps, Graphs & Hashing' },
    {
      es: 'Domina BST, árboles AVL/Red-Black, grafos (BFS/DFS/Dijkstra), tablas hash y cotas de ordenación.',
      en: 'Master BSTs, AVL/Red-Black trees, graphs (BFS/DFS/Dijkstra), hash tables, and sorting bounds.',
    },
    'quiz',
    [
      [
        'uni-cs-01-1',
        { es: 'Árboles Binarios de Búsqueda (BST) y Heaps', en: 'Binary Search Trees (BST) & Heaps' },
        {
          es: 'En un BST el subárbol izquierdo es menor y el derecho mayor; un Heap ofrece el mínimo o máximo en O(1).',
          en: 'In a BST, left < root < right; a Heap exposes the min or max element in O(1).',
        },
        [
          {
            es: 'Un BST balanceado (AVL/Red-Black) garantiza búsqueda, inserción y borrado en O(log n).',
            en: 'Self-balancing BSTs (AVL/Red-Black) guarantee O(log n) lookup, insert, and delete.',
          },
          {
            es: 'Un recorrido in-order en un BST visita las claves en orden ascendente.',
            en: 'An in-order traversal of a BST visits keys in sorted ascending order.',
          },
          {
            es: 'Un Min-Heap extrae el mínimo en O(log n) y es clave en Dijkstra y HeapSort.',
            en: 'A Min-Heap extracts the minimum in O(log n), powering Dijkstra and HeapSort.',
          },
        ],
        [
          {
            es: 'Si insertas [5, 2, 8, 1, 3] en un BST, ¿qué devuelve el recorrido in-order?',
            en: 'If you insert [5, 2, 8, 1, 3] into a BST, what does an in-order traversal output?',
          },
          [
            { es: 'Izquierda → Raíz → Derecha ordena las claves.', en: 'Left → Root → Right visits keys in sorted order.' },
            { es: 'Resultado: 1, 2, 3, 5, 8.', en: 'Output: 1, 2, 3, 5, 8.' },
          ],
          '1, 2, 3, 5, 8',
        ],
        {
          es: '\\text{Altura AVL: } h \\le 1.44\\log_2(n) \\quad \\cdot \\quad \\text{Extraer Heap: } O(\\log n)',
          en: '\\text{AVL height: } h \\le 1.44\\log_2(n) \\quad \\cdot \\quad \\text{Heap pop: } O(\\log n)',
        },
        'matrix_scale',
        [
          {
            es: '¿Qué recorrido de un BST devuelve los elementos en orden creciente?',
            en: 'Which BST traversal yields all keys in sorted ascending order?',
          },
          [
            { es: 'In-order (izq, raíz, der)', en: 'In-order (left, root, right)' },
            { es: 'Pre-order', en: 'Pre-order' },
            { es: 'Post-order', en: 'Post-order' },
            { es: 'BFS por niveles', en: 'Level-order BFS' },
          ],
          0,
          {
            es: 'El recorrido in-order visita siempre menores, luego raíz, luego mayores.',
            en: 'In-order visits all smaller keys, then root, then larger keys.',
          },
        ],
        [
          {
            es: '¿Cuál es la complejidad del peor caso de búsqueda en un BST completamente degenerado (sin balancear)?',
            en: 'What is the worst-case search complexity in an unbalanced, degenerate BST?',
          },
          ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'],
          0,
          {
            es: 'Si se insertan claves ordenadas sin balanceo, el árbol se convierte en una lista enlazada de altura n.',
            en: 'Inserting sorted keys without balancing degenerates the tree into a linked list of height n.',
          },
        ],
        [
          {
            es: '¿Qué operación realiza un Min-Heap en tiempo O(1)?',
            en: 'Which operation does a Min-Heap support in O(1) time?',
          },
          [
            { es: 'Consultar el elemento mínimo (peek)', en: 'Peeking at the minimum element' },
            { es: 'Buscar un valor arbitrario', en: 'Searching for an arbitrary key' },
            { es: 'Ordenar todo el array', en: 'Sorting the entire array' },
            { es: 'Eliminar la mediana', en: 'Deleting the median' },
          ],
          0,
          {
            es: 'El mínimo siempre reside en la raíz del heap (índice 0).',
            en: 'The minimum always resides at the heap root (index 0).',
          },
        ],
        [
          {
            es: '¿Para qué mantienen los árboles AVL un factor de equilibrio en {−1, 0, +1}?',
            en: 'Why do AVL trees maintain a balance factor in {−1, 0, +1}?',
          },
          [
            { es: 'Garantizar altura O(log n) mediante rotaciones', en: 'To guarantee O(log n) height using tree rotations' },
            { es: 'Permitir nodos sin clave', en: 'To allow keyless nodes' },
            { es: 'Eliminar la raíz tras cada búsqueda', en: 'To delete the root after every lookup' },
            { es: 'Aumentar la altura máxima', en: 'To maximize tree depth' },
          ],
          0,
          {
            es: 'Las rotaciones simples y dobles mantienen el árbol logarítmicamente balanceado.',
            en: 'Single and double rotations keep tree height logarithmically bounded.',
          },
        ],
      ],
      [
        'uni-cs-01-2',
        { es: 'Grafos: BFS, DFS y Algoritmo de Dijkstra', en: 'Graphs: BFS, DFS & Dijkstra’s Algorithm' },
        {
          es: 'Modela redes, rutas y dependencias mediante listas de adyacencia y algoritmos de caminos mínimos.',
          en: 'Model networks, routes, and dependencies via adjacency lists and shortest-path algorithms.',
        },
        [
          {
            es: 'BFS (anchura) usa una Cola y encuentra el camino más corto en grafos no ponderados en O(V + E).',
            en: 'BFS uses a Queue and finds unweighted shortest paths in O(V + E).',
          },
          {
            es: 'DFS (profundidad) usa recursión o Pila; detecta ciclos y realiza ordenación topológica.',
            en: 'DFS uses recursion or a Stack; detects cycles and computes topological orderings.',
          },
          {
            es: 'Dijkstra con Min-Heap calcula caminos mínimos con pesos no negativos en O((V + E) log V).',
            en: 'Dijkstra with a Min-Heap finds non-negative shortest paths in O((V + E) log V).',
          },
        ],
        [
          {
            es: 'Un grafo tiene V = 5 vértices y E = 6 aristas con pesos positivos. ¿Qué algoritmo halla el camino mínimo desde el nodo 0?',
            en: 'A graph has V = 5 vertices and E = 6 edges with positive weights. Which algorithm finds shortest paths from node 0?',
          },
          [
            {
              es: 'Como todos los pesos son ≥ 0, aplicamos Dijkstra con cola de prioridad.',
              en: 'Since all edge weights are ≥ 0, Dijkstra with a priority queue applies.',
            },
          ],
          { es: 'Dijkstra en O((V+E) log V)', en: 'Dijkstra in O((V+E) log V)' },
        ],
        '\\text{BFS/DFS: } O(V + E) \\cdot \\text{Dijkstra: } O((V + E)\\log V)',
        'vector_sum',
        [
          {
            es: '¿Qué estructura de datos utiliza BFS (búsqueda en anchura)?',
            en: 'Which data structure does Breadth-First Search (BFS) rely on?',
          },
          [
            { es: 'Cola (Queue)', en: 'Queue (FIFO)' },
            { es: 'Pila (Stack)', en: 'Stack (LIFO)' },
            { es: 'Tabla Hash únicamente', en: 'Hash Table alone' },
            { es: 'Árbol AVL', en: 'AVL Tree' },
          ],
          0,
          {
            es: 'BFS explora capa por capa usando una cola FIFO.',
            en: 'BFS explores vertices level by level using a FIFO queue.',
          },
        ],
        [
          {
            es: '¿Cuándo puede fallar el algoritmo clásico de Dijkstra?',
            en: 'When can standard Dijkstra’s algorithm produce incorrect shortest paths?',
          },
          [
            { es: 'Cuando existen aristas con peso negativo', en: 'When the graph contains negative edge weights' },
            { es: 'Cuando el grafo es conexo', en: 'When the graph is connected' },
            { es: 'Cuando todos los pesos valen 1', en: 'When all edge weights equal 1' },
            { es: 'Cuando se usa lista de adyacencia', en: 'When using adjacency lists' },
          ],
          0,
          {
            es: 'Con aristas negativas conviene usar Bellman-Ford, ya que Dijkstra asume monotonicidad.',
            en: 'Negative weights violate Dijkstra’s greedy assumption; Bellman-Ford handles them safely.',
          },
        ],
        [
          {
            es: '¿Cuál es la complejidad de BFS en un grafo representado por listas de adyacencia?',
            en: 'What is BFS runtime on a graph stored as adjacency lists?',
          },
          ['O(V + E)', 'O(V² · E)', 'O(1)', 'O(2^V)'],
          0,
          {
            es: 'Cada vértice y cada arista se visitan como máximo una vez (dos en no dirigidos).',
            en: 'Every vertex and adjacency edge is examined a constant number of times: O(V + E).',
          },
        ],
        [
          {
            es: '¿Qué condición requiere un grafo para admitir una ordenación topológica?',
            en: 'What property must a graph have to admit a topological ordering?',
          },
          [
            { es: 'Ser un grafo dirigido acíclico (DAG)', en: 'Being a Directed Acyclic Graph (DAG)' },
            { es: 'Tener pesos negativos', en: 'Having negative edge weights' },
            { es: 'Ser un grafo completo no dirigido', en: 'Being an undirected complete graph' },
            { es: 'Tener exactamente 2 nodos', en: 'Having exactly 2 vertices' },
          ],
          0,
          {
            es: 'Solo los DAG carecen de dependencias circulares y permiten ordenación topológica.',
            en: 'Only DAGs have no directed cycles and allow linear dependency ordering.',
          },
        ],
      ],
      [
        'uni-cs-01-3',
        {
          es: 'Tablas Hash, Análisis Amortizado y Cota $\\Omega(n\\log n)$',
          en: 'Hash Tables, Amortized Analysis & $\\Omega(n\\log n)$ Lower Bound',
        },
        {
          es: 'Analiza el coste esperado en tablas hash, el redimensionado amortizado y por qué ordenar por comparaciones requiere $\\Omega(n\\log n)$.',
          en: 'Analyze expected hash-table lookup cost, amortized dynamic-array resizing, and why comparison sorting requires $\\Omega(n\\log n)$.',
        },
        [
          {
            es: 'Con factor de carga $\\alpha = n/m = O(1)$ y dispersión uniforme, búsqueda e inserción en tabla hash son $O(1)$ esperados.',
            en: 'With load factor $\\alpha = n/m = O(1)$ and uniform hashing, hash-table lookup and insertion take $O(1)$ expected time.',
          },
          {
            es: 'Duplicar la capacidad de un array dinámico cuesta $O(n)$ ocasionalmente, pero el coste amortizado por inserción es $O(1)$.',
            en: 'Doubling a dynamic array costs $O(n)$ occasionally, yet the amortized cost per append stays $O(1)$.',
          },
          {
            es: 'Un árbol de decisión para ordenar $n$ elementos distintos tiene $n!$ hojas, luego su altura mínima es $\\lceil \\log_2(n!) \\rceil = \\Omega(n\\log n)$.',
            en: 'A decision tree sorting $n$ distinct keys has $n!$ leaves, so its minimum height is $\\lceil \\log_2(n!) \\rceil = \\Omega(n\\log n)$.',
          },
        ],
        [
          {
            es: 'Calcula el número mínimo teórico de comparaciones en el peor caso para ordenar $n = 8$ elementos distintos.',
            en: 'Compute the theoretical worst-case minimum number of comparisons needed to sort $n = 8$ distinct elements.',
          },
          [
            {
              es: 'Existen $8! = 40\\,320$ permutaciones posibles.',
              en: 'There are $8! = 40\\,320$ possible permutations.',
            },
            {
              es: 'Como $2^{15} = 32\\,768 < 40\\,320 < 65\\,536 = 2^{16}$, se cumple $\\lceil \\log_2(8!) \\rceil = 16$.',
              en: 'Since $2^{15} = 32\\,768 < 40\\,320 < 65\\,536 = 2^{16}$, we get $\\lceil \\log_2(8!) \\rceil = 16$.',
            },
          ],
          { es: 'Al menos $16$ comparaciones', en: 'At least $16$ comparisons' },
        ],
        {
          es: '\\alpha = \\frac{n}{m} \\quad \\cdot \\quad T_{\\text{comp}}(n) = \\Omega(n\\log n)',
          en: '\\alpha = \\frac{n}{m} \\quad \\cdot \\quad T_{\\text{cmp}}(n) = \\Omega(n\\log n)',
        },
        'matrix_scale',
        [
          {
            es: '¿Cuál es el tiempo esperado de búsqueda en una tabla hash con factor de carga constante $\\alpha = O(1)$?',
            en: 'What is the expected lookup time in a hash table with constant load factor $\\alpha = O(1)$?',
          },
          [
            { es: '$O(1)$', en: '$O(1)$' },
            { es: '$O(\\log n)$', en: '$O(\\log n)$' },
            { es: '$O(n)$', en: '$O(n)$' },
            { es: '$O(n\\log n)$', en: '$O(n\\log n)$' },
          ],
          0,
          {
            es: 'Con dispersión uniforme y encadenamiento, la longitud esperada de cada cubo es $\\alpha = O(1)$.',
            en: 'Under uniform hashing with chaining, the expected bucket length is $\\alpha = O(1)$.',
          },
        ],
        [
          {
            es: 'Por el argumento del árbol de decisión, la cota inferior en el peor caso de cualquier ordenación por comparaciones es:',
            en: 'By the decision-tree argument, the worst-case lower bound for any comparison-based sort is:',
          },
          [
            { es: '$\\Omega(n)$', en: '$\\Omega(n)$' },
            { es: '$\\Omega(n\\log n)$', en: '$\\Omega(n\\log n)$' },
            { es: '$\\Omega(n^2)$', en: '$\\Omega(n^2)$' },
            { es: '$\\Omega(\\log n)$', en: '$\\Omega(\\log n)$' },
          ],
          1,
          {
            es: 'Por la aproximación de Stirling, $\\log_2(n!) = \\Theta(n\\log n)$.',
            en: 'By Stirling’s approximation, $\\log_2(n!) = \\Theta(n\\log n)$.',
          },
        ],
        [
          {
            es: '¿Cuál es el coste amortizado de añadir un elemento al final de un array dinámico que duplica su capacidad al llenarse?',
            en: 'What is the amortized cost of appending an element to a dynamic array that doubles capacity when full?',
          },
          [
            { es: '$O(1)$ amortizado', en: '$O(1)$ amortized' },
            { es: '$O(n)$ amortizado', en: '$O(n)$ amortized' },
            { es: '$O(\\log n)$ amortizado', en: '$O(\\log n)$ amortized' },
            { es: '$O(n^2)$ amortizado', en: '$O(n^2)$ amortized' },
          ],
          0,
          {
            es: 'Las copias tras $n$ inserciones suman $1 + 2 + 4 + \\dots + n < 2n$, lo que promedia menos de $3$ operaciones por inserción.',
            en: 'Copies across $n$ inserts sum to $1 + 2 + 4 + \\dots + n < 2n$, averaging under $3$ operations per append.',
          },
        ],
        [
          {
            es: '¿Por qué Counting Sort o Radix Sort pueden ordenar enteros acotados en $O(n)$, superando $\\Omega(n\\log n)$?',
            en: 'Why can Counting Sort or Radix Sort sort bounded integers in $O(n)$, beating $\\Omega(n\\log n)$?',
          },
          [
            { es: 'Porque usan recursión de cola infinita', en: 'Because they use infinite tail recursion' },
            { es: 'Porque ignoran elementos duplicados', en: 'Because they discard duplicate keys' },
            { es: 'Porque no se basan solo en comparaciones por pares, sino en indexación por dígitos/claves', en: 'Because they do not rely solely on pairwise comparisons, using direct key/digit indexing instead' },
            { es: 'Porque ejecutan MergeSort en paralelo', en: 'Because they run MergeSort in parallel' },
          ],
          2,
          {
            es: 'La cota $\\Omega(n\\log n)$ aplica exclusivamente al modelo de árbol de comparaciones binarias.',
            en: 'The $\\Omega(n\\log n)$ lower bound applies strictly to the binary comparison-tree model.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-cs-02',
    { es: 'Bloque 2 · Diseño de Algoritmos y Complejidad', en: 'Unit 2 · Algorithm Design & Complexity' },
    { es: 'Tema 2: Programación Dinámica, Greedy y Clases P/NP', en: 'Topic 2: Dynamic Programming, Greedy & P vs NP' },
    {
      es: 'Optimiza problemas combinatorios reutilizando subproblemas y clasifica la tratabilidad computacional.',
      en: 'Optimize combinatorial problems by caching subproblems and classify computational tractability.',
    },
    'quiz',
    [
      [
        'uni-cs-02-1',
        { es: 'Programación Dinámica: Memoización y Tabulación', en: 'Dynamic Programming: Memoization & Tabulation' },
        {
          es: 'Evita recalcular subproblemas solapados almacenando resultados intermedios en una tabla.',
          en: 'Avoid recomputing overlapping subproblems by storing intermediate results in a cache or table.',
        },
        [
          {
            es: 'Requiere dos propiedades: subestructura óptima y subproblemas solapados.',
            en: 'Requires two key properties: optimal substructure and overlapping subproblems.',
          },
          {
            es: 'Top-down (memoización) añade caché a la recursión; bottom-up (tabulación) rellena una tabla iterativa.',
            en: 'Top-down (memoization) caches recursive calls; bottom-up (tabulation) fills a table iteratively.',
          },
          {
            es: 'Reduce Fibonacci recursivo de O(2ⁿ) a O(n) tiempo.',
            en: 'Cuts naive recursive Fibonacci from O(2ⁿ) down to O(n) time.',
          },
        ],
        [
          {
            es: 'El problema de la Mochila 0/1 con n objetos y capacidad W se resuelve con tabla dp[i][w].',
            en: 'The 0/1 Knapsack problem with n items and capacity W is solved via table dp[i][w].',
          },
          [
            {
              es: 'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - peso[i]]).',
              en: 'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - weight[i]]).',
            },
            {
              es: 'Complejidad pseudo-polinómica O(n·W).',
              en: 'Pseudo-polynomial runtime O(n·W).',
            },
          ],
          { es: 'Complejidad O(n · W)', en: 'Complexity O(n · W)' },
        ],
        {
          es: 'dp[i] = \\operatorname{opt}(dp[j] + \\text{coste})',
          en: 'dp[i] = \\operatorname{opt}(dp[j] + \\text{cost})',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué dos propiedades caracterizan a un problema apto para Programación Dinámica?',
            en: 'Which two properties make a problem suitable for Dynamic Programming?',
          },
          [
            { es: 'Subestructura óptima y subproblemas solapados', en: 'Optimal substructure and overlapping subproblems' },
            { es: 'Datos sin orden y pesos nulos', en: 'Unsorted data and zero weights' },
            { es: 'Solo grafos desconectados', en: 'Only disconnected graphs' },
            { es: 'Complejidad constante O(1)', en: 'Constant O(1) complexity' },
          ],
          0,
          {
            es: 'Al repetirse subproblemas, guardar sus soluciones evita trabajo exponencial.',
            en: 'Caching repeated subproblems eliminates exponential recomputation.',
          },
        ],
        [
          {
            es: '¿En qué se diferencia la memoización de la tabulación?',
            en: 'How does memoization differ from tabulation?',
          },
          [
            { es: 'Memoización es top-down con caché; tabulación es bottom-up iterativa', en: 'Memoization is top-down with caching; tabulation is bottom-up iterative' },
            { es: 'Memoización borra la RAM; tabulación usa disco', en: 'Memoization clears RAM; tabulation uses disk' },
            { es: 'Tabulación es siempre exponencial', en: 'Tabulation is always exponential' },
            { es: 'No existe ninguna diferencia', en: 'There is no difference' },
          ],
          0,
          {
            es: 'Ambas alcanzan la misma complejidad asintótica pero con orden de evaluación opuesto.',
            en: 'Both achieve the same asymptotic complexity but evaluate states in opposite directions.',
          },
        ],
        [
          {
            es: '¿De qué complejidad pasa Fibonacci al añadir memoización?',
            en: 'How does Fibonacci’s runtime change when memoization is added?',
          },
          [
            { es: 'De O(2ⁿ) a O(n)', en: 'From O(2ⁿ) to O(n)' },
            { es: 'De O(n) a O(n²)', en: 'From O(n) to O(n²)' },
            { es: 'De O(1) a O(log n)', en: 'From O(1) to O(log n)' },
            { es: 'De O(n!) a O(2ⁿ)', en: 'From O(n!) to O(2ⁿ)' },
          ],
          0,
          {
            es: 'Cada F(k) para k = 0..n se calcula una única vez: O(n).',
            en: 'Each F(k) for k = 0..n is computed just once: O(n).',
          },
        ],
        [
          {
            es: '¿Qué algoritmo voraz (greedy) construye un árbol de expansión mínimo en un grafo ponderado?',
            en: 'Which greedy algorithm builds a Minimum Spanning Tree on a weighted graph?',
          },
          [
            { es: 'Kruskal o Prim', en: 'Kruskal’s or Prim’s algorithm' },
            { es: 'Bubble Sort', en: 'Bubble Sort' },
            { es: 'Búsqueda lineal', en: 'Linear Search' },
            { es: 'BFS sin pesos', en: 'Unweighted BFS' },
          ],
          0,
          {
            es: 'Tanto Prim como Kruskal eligen iterativamente aristas mínimas sin formar ciclos.',
            en: 'Both Prim and Kruskal greedily pick minimum-weight edges without creating cycles.',
          },
        ],
      ],
      [
        'uni-cs-02-2',
        { es: 'Teorema Maestro y Clases de Complejidad P, NP y NP-Completo', en: 'Master Theorem & Complexity Classes P, NP, NP-Complete' },
        {
          es: 'Resuelve recurrencias divide y vencerás y distingue entre resolver y verificar en tiempo polinómico.',
          en: 'Solve divide-and-conquer recurrences and distinguish solving vs verifying in polynomial time.',
        },
        [
          {
            es: 'Teorema Maestro para T(n) = aT(n/b) + f(n): compara f(n) con n^(log_b a).',
            en: 'Master Theorem for T(n) = aT(n/b) + f(n): compare f(n) against n^(log_b a).',
          },
          {
            es: 'P: problemas resolubles en tiempo polinómico determinista.',
            en: 'P: decision problems solvable in deterministic polynomial time.',
          },
          {
            es: 'NP: problemas cuya solución candidata puede verificarse en tiempo polinómico.',
            en: 'NP: decision problems whose candidate solution can be verified in polynomial time.',
          },
        ],
        [
          {
            es: 'Resuelve T(n) = 2T(n/2) + n con el Teorema Maestro.',
            en: 'Solve T(n) = 2T(n/2) + n using the Master Theorem.',
          },
          [
            { es: 'a = 2, b = 2 ⇒ n^(log₂ 2) = n¹ = n.', en: 'a = 2, b = 2 ⇒ n^(log₂ 2) = n¹ = n.' },
            { es: 'Como f(n) = Θ(n), caso 2 ⇒ T(n) = Θ(n log n).', en: 'Since f(n) = Θ(n), Case 2 ⇒ T(n) = Θ(n log n).' },
          ],
          'T(n) = Θ(n log n)',
        ],
        'T(n) = aT(n/b) + f(n) \\quad \\cdot \\quad \\text{P} \\subseteq \\text{NP}',
        'slope_tangent',
        [
          {
            es: '¿Qué define a la clase de complejidad NP?',
            en: 'What defines the complexity class NP?',
          },
          [
            { es: 'Soluciones verificables en tiempo polinómico', en: 'Candidate solutions verifiable in polynomial time' },
            { es: 'Problemas imposibles de verificar', en: 'Problems impossible to verify' },
            { es: 'Solo problemas no polinómicos', en: 'Only non-polynomial problems' },
            { es: 'Algoritmos de tiempo constante', en: 'Constant-time algorithms' },
          ],
          0,
          {
            es: 'NP significa Nondeterministic Polynomial time: toda solución propuesta se verifica en tiempo polinómico.',
            en: 'NP stands for Nondeterministic Polynomial time: certificates are checked in polynomial time.',
          },
        ],
        [
          {
            es: 'Según el Teorema Maestro, ¿cuál es la solución de T(n) = 4T(n/2) + n?',
            en: 'By the Master Theorem, what is the tight bound for T(n) = 4T(n/2) + n?',
          },
          ['Θ(n²)', 'Θ(n log n)', 'Θ(n)', 'Θ(log n)'],
          0,
          {
            es: 'n^(log₂ 4) = n², que domina polinómicamente a f(n) = n ⇒ Θ(n²).',
            en: 'n^(log₂ 4) = n², which polynomially dominates f(n) = n ⇒ Case 1 yields Θ(n²).',
          },
        ],
        [
          {
            es: '¿Cuál de estos problemas es un clásico NP-Completo?',
            en: 'Which of these problems is classically NP-Complete?',
          },
          [
            { es: 'SAT (Satisfacibilidad Booleana)', en: 'SAT (Boolean Satisfiability)' },
            { es: 'Ordenación por mezcla', en: 'MergeSort' },
            { es: 'Búsqueda binaria', en: 'Binary Search' },
            { es: 'Camino mínimo con Dijkstra', en: 'Dijkstra Shortest Path' },
          ],
          0,
          {
            es: 'El teorema de Cook-Levin demostró que SAT es NP-Completo.',
            en: 'The Cook–Levin theorem proved SAT is NP-Complete.',
          },
        ],
        [
          {
            es: 'Si se demostrara que existe un algoritmo polinómico para un problema NP-Completo, ¿qué implicaría?',
            en: 'If a polynomial-time algorithm were found for any NP-Complete problem, what would follow?',
          },
          [
            { es: 'Que P = NP', en: 'That P = NP' },
            { es: 'Que P está vacío', en: 'That P is empty' },
            { es: 'Que O(1) = O(2ⁿ)', en: 'That O(1) = O(2ⁿ)' },
            { es: 'Que ningún algoritmo termina', en: 'That no algorithm halts' },
          ],
          0,
          {
            es: 'Por definición de NP-completitud, resolver uno en tiempo polinómico resolvería todo NP en P.',
            en: 'By NP-completeness, solving one in polynomial time solves every problem in NP in P.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-cs-03',
    { es: 'Bloque 3 · Sistemas, Concurrencia y Arquitectura', en: 'Unit 3 · Systems, Concurrency & Architecture' },
    { es: 'Tema 3: Concurrencia, Memoria Caché y Sistemas Distribuidos', en: 'Topic 3: Concurrency, CPU Cache & Distributed Systems' },
    {
      es: 'Domina condiciones de carrera, exclusión mutua, localidad de caché y el teorema CAP.',
      en: 'Master race conditions, mutex synchronization, cache locality, and the CAP theorem.',
    },
    'quiz',
    [
      [
        'uni-cs-03-1',
        { es: 'Hilos, Condiciones de Carrera y Deadlocks', en: 'Threads, Race Conditions & Deadlocks' },
        {
          es: 'Coordina múltiples hilos de ejecución evitando corrupción de memoria compartida y bloqueos mutuos.',
          en: 'Coordinate concurrent threads safely without shared-memory corruption or mutual deadlocks.',
        },
        [
          {
            es: 'Una race condition ocurre cuando el resultado depende del orden no determinista de varios hilos.',
            en: 'A race condition occurs when correctness depends on non-deterministic thread interleaving.',
          },
          {
            es: 'Un Mutex (cerrojo) garantiza exclusión mutua en la sección crítica.',
            en: 'A Mutex enforces mutual exclusion around a critical section.',
          },
          {
            es: 'Un Deadlock requiere: exclusión mutua, espera circular, retención y espera, y no apropiación.',
            en: 'Deadlock requires 4 Coffman conditions: mutual exclusion, hold-and-wait, no preemption, circular wait.',
          },
        ],
        [
          {
            es: 'Hilo 1 bloquea A y pide B; Hilo 2 bloquea B y pide A. ¿Qué fenómeno ocurre?',
            en: 'Thread 1 holds lock A and waits for B; Thread 2 holds B and waits for A. What occurs?',
          },
          [
            { es: 'Existe espera circular con recursos retenidos.', en: 'There is a circular wait while holding locks.' },
            { es: 'Ambos hilos quedan bloqueados indefinidamente: Deadlock.', en: 'Both threads block forever: Deadlock.' },
          ],
          { es: 'Deadlock (interbloqueo)', en: 'Deadlock' },
        ],
        {
          es: '\\text{Mutex lock()} \\rightarrow \\text{Sección Crítica} \\rightarrow \\text{unlock()}',
          en: '\\text{Mutex lock()} \\rightarrow \\text{Critical Section} \\rightarrow \\text{unlock()}',
        },
        'ohm_slider',
        [
          {
            es: '¿Qué garantiza un Mutex alrededor de una sección crítica?',
            en: 'What does a Mutex guarantee around a critical section?',
          },
          [
            { es: 'Que solo un hilo acceda simultáneamente al recurso compartido', en: 'Only one thread accesses the shared resource at a time' },
            { es: 'Que el programa use el doble de núcleos', en: 'The program uses twice as many cores' },
            { es: 'Que la memoria RAM se comprima', en: 'RAM compresses automatically' },
            { es: 'Que nunca haga falta sincronización', en: 'Synchronization is never needed' },
          ],
          0,
          {
            es: 'Mutex (Mutual Exclusion) evita escrituras concurrentes inconsistentes.',
            en: 'Mutual Exclusion prevents concurrent conflicting writes to shared state.',
          },
        ],
        [
          {
            es: '¿Cómo se puede prevenir un deadlock por espera circular entre dos cerrojos A y B?',
            en: 'How can you prevent circular-wait deadlock between locks A and B?',
          },
          [
            { es: 'Adquiriendo siempre los cerrojos en el mismo orden global (A luego B)', en: 'Always acquiring locks in a consistent global order (A before B)' },
            { es: 'Añadiendo más hilos al azar', en: 'Spawning more threads randomly' },
            { es: 'Eliminando los bloques try/finally', en: 'Removing try/finally cleanup' },
            { es: 'Ignorando las excepciones', en: 'Swallowing exceptions' },
          ],
          0,
          {
            es: 'Imponer un orden total de adquisición rompe la condición de espera circular.',
            en: 'Enforcing a strict lock acquisition order breaks the circular-wait cycle.',
          },
        ],
        [
          {
            es: '¿Qué es una condición de carrera (race condition)?',
            en: 'What is a race condition?',
          },
          [
            { es: 'Fallo cuyo resultado depende de la temporización entre hilos', en: 'A bug whose outcome depends on unpredictable thread timing' },
            { es: 'Un benchmark de velocidad de CPU', en: 'A CPU speed benchmark' },
            { es: 'Un bucle for sin contador', en: 'A for loop without a counter' },
            { es: 'Una consulta SQL lenta', en: 'A slow SQL query' },
          ],
          0,
          {
            es: 'Ocurre cuando múltiples hilos leen y escriben datos compartidos sin sincronización.',
            en: 'It happens when multiple threads read/write shared state without proper synchronization.',
          },
        ],
        [
          {
            es: '¿Qué ventaja aporta la localidad espacial en la memoria caché?',
            en: 'What performance benefit comes from spatial locality in CPU caches?',
          },
          [
            { es: 'Acceder a posiciones contiguas reduce fallos de caché (cache misses)', en: 'Accessing contiguous memory reduces CPU cache misses' },
            { es: 'Aumenta la latencia del disco', en: 'Increases disk latency' },
            { es: 'Evita usar registros de CPU', en: 'Bypasses CPU registers' },
            { es: 'Borra las variables locales', en: 'Deletes local variables' },
          ],
          0,
          {
            es: 'Las líneas de caché traen bloques contiguos, por lo que recorrer arrays secuencialmente es mucho más rápido.',
            en: 'Cache lines fetch contiguous memory blocks, making sequential array scans far faster.',
          },
        ],
      ],
      [
        'uni-cs-03-2',
        { es: 'Sistemas Distribuidos y Teorema CAP', en: 'Distributed Systems & the CAP Theorem' },
        {
          es: 'Comprende el compromiso entre Consistencia, Disponibilidad y Tolerancia a Particiones en bases de datos distribuidas.',
          en: 'Understand the trade-off among Consistency, Availability, and Partition tolerance in distributed stores.',
        },
        [
          {
            es: 'CAP: ante una partición de red (P), un sistema distribuido debe elegir entre Consistencia (C) o Disponibilidad (A).',
            en: 'CAP: during a network partition (P), a distributed store must choose Consistency (C) or Availability (A).',
          },
          {
            es: 'Consistencia eventual: todas las réplicas convergen al mismo estado si cesan las escrituras.',
            en: 'Eventual consistency: all replicas converge to the same state once writes stop.',
          },
          {
            es: 'Idempotencia: ejecutar una operación varias veces produce el mismo efecto que ejecutarla una vez.',
            en: 'Idempotency: repeating an operation multiple times yields the exact same state as running it once.',
          },
        ],
        [
          {
            es: 'Un pago en red puede reintentarse si hay timeout. ¿Qué propiedad evita cobrar dos veces?',
            en: 'A network payment may be retried after a timeout. What mechanism prevents double charging?',
          },
          [
            {
              es: 'Asociar una clave de idempotencia única a la transacción.',
              en: 'Attaching a unique idempotency key to the payment transaction.',
            },
          ],
          { es: 'Clave de idempotencia', en: 'Idempotency key' },
        ],
        {
          es: '\\text{CAP: Partición } (P) \\Rightarrow \\text{Elegir } C \\text{ o } A',
          en: '\\text{CAP: Partition } (P) \\Rightarrow \\text{Choose } C \\text{ or } A',
        },
        'wave_phasor',
        [
          {
            es: 'Según el teorema CAP, durante una partición de red, ¿qué dos propiedades no pueden garantizarse simultáneamente al 100%?',
            en: 'Under the CAP theorem, during a network partition, which two guarantees cannot both hold 100%?',
          },
          [
            { es: 'Consistencia fuerte y Disponibilidad total', en: 'Strong Consistency and 100% Availability' },
            { es: 'Latencia y Ancho de banda', en: 'Latency and Bandwidth' },
            { es: 'Cifrado y Compresión', en: 'Encryption and Compression' },
            { es: 'Lectura y Escritura en RAM', en: 'RAM Read and Write' },
          ],
          0,
          {
            es: 'Ante una partición (P), el nodo aislado debe rechazar escrituras (CP) o responder con datos posiblemente obsoletos (AP).',
            en: 'Under a partition (P), an isolated node must either reject writes (CP) or risk stale reads (AP).',
          },
        ],
        [
          {
            es: '¿Qué significa que un endpoint API sea idempotente?',
            en: 'What does it mean for an API endpoint to be idempotent?',
          },
          [
            { es: 'Llamarlo N veces produce el mismo estado que llamarlo 1 vez', en: 'Calling it N times produces the same final state as calling it once' },
            { es: 'Siempre devuelve error 500', en: 'It always returns 500' },
            { es: 'Tarda tiempo exponencial', en: 'It takes exponential time' },
            { es: 'Solo acepta tráfico sin cifrar', en: 'It accepts only unencrypted traffic' },
          ],
          0,
          {
            es: 'La idempotencia permite reintentos seguros ante fallos de red.',
            en: 'Idempotency makes automatic network retries safe.',
          },
        ],
        [
          {
            es: '¿Qué técnica reparte el tráfico entrante entre varios servidores réplica?',
            en: 'Which technique distributes incoming client requests across multiple server replicas?',
          },
          [
            { es: 'Balanceo de carga (Load Balancing)', en: 'Load Balancing' },
            { es: 'Recursión infinita', en: 'Infinite recursion' },
            { es: 'Inyección SQL', en: 'SQL injection' },
            { es: 'Fragmentación de pantalla', en: 'Screen tearing' },
          ],
          0,
          {
            es: 'Un load balancer distribuye solicitudes para mejorar disponibilidad y escalabilidad.',
            en: 'A load balancer spreads traffic to improve availability and horizontal scalability.',
          },
        ],
        [
          {
            es: '¿Para qué sirve una caché distribuida como Redis delante de una base de datos?',
            en: 'Why place an in-memory cache like Redis in front of a primary database?',
          },
          [
            { es: 'Servir lecturas frecuentes en memoria con baja latencia', en: 'To serve hot reads from memory with sub-millisecond latency' },
            { es: 'Reemplazar el protocolo HTTPS', en: 'To replace HTTPS encryption' },
            { es: 'Aumentar el tamaño de los backups', en: 'To grow backup size' },
            { es: 'Impedir conexiones concurrentes', en: 'To block concurrent connections' },
          ],
          0,
          {
            es: 'Almacenar en RAM respuestas calientes reduce drásticamente la carga y latencia.',
            en: 'Keeping hot reads in RAM dramatically cuts database load and latency.',
          },
        ],
      ],
    ],
  ],
];

export function getComputerScienceCoursesByLevel(
  lang: LanguageCode = 'es'
): Record<AcademicLevelId, SubjectCourse> {
  const title = lang === 'en' ? 'Programming & Logic' : 'Programación y Lógica';
  return {
    primaria: {
      id: 'computer_science',
      levelId: 'primaria',
      title,
      tagline:
        lang === 'en'
          ? 'Visual sequences, loops, conditionals, binary, and bug hunting.'
          : 'Secuencias visuales, bucles, condicionales, binario y caza de bugs.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'primaria',
        'computer_science',
        CS_PRI,
        lang === 'en' ? 'Kinetia CS · Primary' : 'Kinetia CS · Primaria',
        lang
      ),
    },
    secundaria: {
      id: 'computer_science',
      levelId: 'secundaria',
      title,
      tagline:
        lang === 'en'
          ? 'Variables, Boolean algebra, loops, functions, arrays, and hex.'
          : 'Variables, álgebra booleana, bucles, funciones, arrays y hexadecimal.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'secundaria',
        'computer_science',
        CS_ESO,
        lang === 'en' ? 'Kinetia CS · Middle School' : 'Kinetia CS · ESO',
        lang
      ),
    },
    bachillerato: {
      id: 'computer_science',
      levelId: 'bachillerato',
      title,
      tagline:
        lang === 'en'
          ? 'Big-O complexity, sorting, recursion, stacks/queues, HTTP & SQL.'
          : 'Complejidad Big-O, ordenación, recursividad, pilas/colas, HTTP y SQL.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'computer_science',
        CS_BACH,
        lang === 'en' ? 'Kinetia CS · High School' : 'Kinetia CS · Bachillerato',
        lang
      ),
    },
    universidad: {
      id: 'computer_science',
      levelId: 'universidad',
      title,
      tagline:
        lang === 'en'
          ? 'Balanced trees, graphs, hashing, sorting bounds, DP, P/NP, concurrency & CAP.'
          : 'Árboles, grafos, hashing, ordenación, programación dinámica, P/NP, concurrencia y CAP.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples('universidad', 'computer_science', CS_UNI, 'MIT 6.006 / Kinetia CS', lang),
    },
  };
}

export const COMPUTER_SCIENCE_COURSES_BY_LEVEL: Record<AcademicLevelId, SubjectCourse> =
  getComputerScienceCoursesByLevel('es');
