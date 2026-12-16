import type { TopicTuple } from '../syllabusBuilder';

export const BACH_MAT: TopicTuple[] = [
  [
    'bach-m-t1',
    { es: '1º Bach · Álgebra', en: 'High School · Algebra' },
    {
      es: '1. Números Reales, Logaritmos y Complejos',
      en: '1. Real Numbers, Logarithms & Complex Numbers',
    },
    {
      es: 'Logaritmos, ecuaciones exponenciales y números complejos en forma binómica, polar y De Moivre.',
      en: 'Logarithms, exponential equations, and complex numbers in rectangular, polar, and De Moivre forms.',
    },
    'vectors',
    [
      [
        'bach-m-1-1',
        {
          es: 'Logaritmos y ecuaciones exponenciales',
          en: 'Logarithms & Exponential Equations',
        },
        {
          es: 'El logaritmo en base a de b es el exponente al que hay que elevar a para obtener b.',
          en: 'The base-a logarithm of b is the exponent to which a must be raised to yield b.',
        },
        [
          {
            es: 'log_a(x·y) = log_a(x) + log_a(y) y log_a(x/y) = log_a(x) − log_a(y).',
            en: 'log_a(x·y) = log_a(x) + log_a(y) and log_a(x/y) = log_a(x) − log_a(y).',
          },
          {
            es: 'log_a(x^n) = n·log_a(x) baja incógnitas del exponente.',
            en: 'log_a(x^n) = n·log_a(x) brings unknowns down from the exponent.',
          },
          {
            es: 'Cambio de base: log_a(b) = ln(b) / ln(a).',
            en: 'Change of base: log_a(b) = ln(b) / ln(a).',
          },
        ],
        [
          { es: 'Resuelve 2^(x+1) = 32.', en: 'Solve 2^(x+1) = 32.' },
          [
            { es: '32 = 2⁵ ⇒ 2^(x+1) = 2⁵.', en: '32 = 2⁵ ⇒ 2^(x+1) = 2⁵.' },
            { es: 'x + 1 = 5 ⇒ x = 4.', en: 'x + 1 = 5 ⇒ x = 4.' },
          ],
          'x = 4',
        ],
        '\\log_a(b) = c \\Leftrightarrow a^c = b \\; ; \\; \\log_a(b) = \\frac{\\ln(b)}{\\ln(a)}',
        'slope_tangent',
        [
          { es: '¿Cuánto vale log₂(64)?', en: 'What is log₂(64)?' },
          ['5', '6', '8'],
          1,
          '2⁶ = 64.',
        ],
        [
          { es: '¿A qué equivale ln(a) − ln(b)?', en: 'What is ln(a) − ln(b) equal to?' },
          ['ln(a−b)', 'ln(a/b)', 'ln(a·b)'],
          1,
          {
            es: 'Resta de logaritmos = logaritmo del cociente.',
            en: 'Difference of logs equals the log of the quotient.',
          },
        ],
      ],
      [
        'bach-m-1-2',
        {
          es: 'Números complejos: forma binómica y polar',
          en: 'Complex Numbers: Rectangular & Polar Form',
        },
        {
          es: 'Extienden ℝ con i = √(−1) y representan rotaciones y escalados en el plano de Argand.',
          en: 'Extend ℝ using i = √(−1) to represent rotations and scalings on the Argand plane.',
        },
        [
          {
            es: 'z = a + bi, conjugado z̄ = a − bi.',
            en: 'z = a + bi, complex conjugate z̄ = a − bi.',
          },
          {
            es: 'Módulo r = √(a² + b²) y argumento θ = arctan(b/a).',
            en: 'Modulus r = √(a² + b²) and argument θ = arctan(b/a).',
          },
          {
            es: 'Euler: z = r·e^(iθ) = r(cos θ + i·sen θ).',
            en: 'Euler’s form: z = r·e^(iθ) = r(cos θ + i·sin θ).',
          },
        ],
        [
          { es: 'Pasa z = 1 + i a forma polar.', en: 'Convert z = 1 + i to polar form.' },
          [
            { es: 'r = √(1² + 1²) = √2.', en: 'r = √(1² + 1²) = √2.' },
            { es: 'θ = arctan(1/1) = 45° = π/4 rad.', en: 'θ = arctan(1/1) = 45° = π/4 rad.' },
          ],
          'z = √2_(45°)',
        ],
        {
          es: 'z = a + bi = r(\\cos\\theta + i\\sin\\theta) \\; ; \\; r = \\sqrt{a^2 + b^2}',
          en: 'z = a + bi = r(\\cos\\theta + i\\sin\\theta) \\; ; \\; r = \\sqrt{a^2 + b^2}',
        },
        'vector_sum',
        [
          { es: 'Módulo de z = 3 − 4i:', en: 'Modulus of z = 3 − 4i:' },
          ['5', '7', '√7'],
          0,
          '√(9 + 16) = 5.',
        ],
        [
          { es: '¿Cuánto vale i⁴?', en: 'What is i⁴?' },
          ['−1', '1', 'i'],
          1,
          'i⁴ = (i²)² = (−1)² = 1.',
        ],
      ],
      [
        'bach-m-1-3',
        {
          es: 'Potencias y raíces n-ésimas (De Moivre)',
          en: 'Powers & n-th Roots (De Moivre’s Theorem)',
        },
        {
          es: 'El teorema de De Moivre convierte potencias y raíces en giros regulares sobre la circunferencia.',
          en: 'De Moivre’s theorem turns powers and roots into regular rotations around the circle.',
        },
        [
          { es: '(r_θ)^n = (r^n)_(nθ).', en: '(r_θ)^n = (r^n)_(nθ).' },
          {
            es: 'Todo complejo no nulo posee n raíces n-ésimas en ℂ.',
            en: 'Every nonzero complex number has exactly n distinct n-th roots in ℂ.',
          },
          {
            es: 'Sus argumentos se separan 360°/n (o 2π/n rad).',
            en: 'Their arguments are evenly spaced by 360°/n (or 2π/n rad).',
          },
        ],
        [
          {
            es: 'Calcula (1 + i)² usando forma polar.',
            en: 'Compute (1 + i)² using polar form.',
          },
          [
            { es: '1 + i = √2_(45°).', en: '1 + i = √2_(45°).' },
            { es: '(√2)²_(90°) = 2_(90°) = 2i.', en: '(√2)²_(90°) = 2_(90°) = 2i.' },
          ],
          '2i',
        ],
        '[r(\\cos\\theta + i\\sin\\theta)]^n = r^n[\\cos(n\\theta) + i\\sin(n\\theta)]',
        'wave_phasor',
        [
          {
            es: '¿Cuántas raíces cúbicas tiene z = 8 en ℂ?',
            en: 'How many cube roots does z = 8 have in ℂ?',
          },
          ['1', '2', '3'],
          2,
          {
            es: 'En ℂ existen exactamente n raíces n-ésimas.',
            en: 'In ℂ there are always n distinct n-th roots.',
          },
        ],
        [
          { es: 'Si z = 2_(30°), z³ vale:', en: 'If z = 2_(30°), then z³ equals:' },
          ['6_(90°)', '8_(90°)', '8_(30°)'],
          1,
          { es: '2³ = 8 y 3·30° = 90°.', en: '2³ = 8 and 3·30° = 90°.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t2',
    { es: '1º Bach · Trigonometría', en: 'High School · Trigonometry' },
    {
      es: '2. Trigonometría Avanzada y Triángulos',
      en: '2. Advanced Trigonometry & Triangles',
    },
    {
      es: 'Teoremas del seno y coseno, fórmulas de ángulo doble/mitad y ecuaciones trigonométricas.',
      en: 'Laws of sines and cosines, double-angle identities, and trigonometric equations.',
    },
    'waves',
    [
      [
        'bach-m-2-1',
        { es: 'Teoremas del seno y del coseno', en: 'Laws of Sines & Cosines' },
        {
          es: 'Resuelven cualquier triángulo oblicuángulo sin necesitar ángulo recto.',
          en: 'Solve any oblique triangle without needing a right angle.',
        },
        [
          {
            es: 'Seno: a/sen(A) = b/sen(B) = c/sen(C) = 2R.',
            en: 'Law of Sines: a/sin(A) = b/sin(B) = c/sin(C) = 2R.',
          },
          {
            es: 'Coseno: a² = b² + c² − 2bc·cos(A).',
            en: 'Law of Cosines: a² = b² + c² − 2bc·cos(A).',
          },
          {
            es: 'Si A = 90°, cos(90°) = 0 recupera Pitágoras.',
            en: 'When A = 90°, cos(90°) = 0 reduces directly to Pythagoras.',
          },
        ],
        [
          { es: 'Halla a si b = 5, c = 8 y A = 60°.', en: 'Find a given b = 5, c = 8, and A = 60°.' },
          [
            { es: 'a² = 25 + 64 − 80·(0.5) = 49.', en: 'a² = 25 + 64 − 80·(0.5) = 49.' },
            { es: 'a = √49 = 7.', en: 'a = √49 = 7.' },
          ],
          'a = 7',
        ],
        'a^2 = b^2 + c^2 - 2bc\\cos(A) \\; ; \\; \\frac{a}{\\sin(A)} = \\frac{b}{\\sin(B)} = \\frac{c}{\\sin(C)}',
        'ballistic_decomp',
        [
          {
            es: 'Con dos lados y el ángulo entre ellos aplicas:',
            en: 'Given two sides and the included angle, you apply:',
          },
          [
            { es: 'Teorema del coseno', en: 'Law of Cosines' },
            { es: 'Ruffini', en: 'Ruffini’s rule' },
            { es: 'Bolzano', en: 'Bolzano’s theorem' },
          ],
          0,
          {
            es: 'Calcula directo el lado opuesto.',
            en: 'Directly yields the opposite side.',
          },
        ],
        [
          {
            es: 'Si A = 90° en a² = b² + c² − 2bc·cos(A):',
            en: 'When A = 90° in a² = b² + c² − 2bc·cos(A):',
          },
          ['a = b+c', 'a² = b²+c²', 'a² = b²−c²'],
          1,
          {
            es: 'cos(90°) = 0 anula el término cruzado.',
            en: 'cos(90°) = 0 eliminates the cross term.',
          },
        ],
      ],
      [
        'bach-m-2-2',
        { es: 'Suma de ángulos y ángulo doble', en: 'Angle-Sum & Double-Angle Identities' },
        {
          es: 'Identidades clave para física ondulatoria, cálculo integral y ecuaciones trigonométricas.',
          en: 'Essential identities for wave physics, integral calculus, and trig equations.',
        },
        [
          {
            es: 'sen(α ± β) = sen α·cos β ± cos α·sen β.',
            en: 'sin(α ± β) = sin α·cos β ± cos α·sin β.',
          },
          {
            es: 'cos(α ± β) = cos α·cos β ∓ sen α·sen β.',
            en: 'cos(α ± β) = cos α·cos β ∓ sin α·sin β.',
          },
          {
            es: 'sen(2α) = 2·sen α·cos α; cos(2α) = cos²α − sen²α.',
            en: 'sin(2α) = 2·sin α·cos α; cos(2α) = cos²α − sin²α.',
          },
        ],
        [
          {
            es: 'Calcula sen(75°) = sen(45° + 30°).',
            en: 'Compute sin(75°) = sin(45° + 30°).',
          },
          ['(√2/2)(√3/2) + (√2/2)(1/2).', '= (√6 + √2)/4.'],
          '(√6 + √2)/4',
        ],
        '\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha \\; ; \\; \\cos(2\\alpha) = \\cos^2\\alpha - \\sin^2\\alpha',
        'wave_phasor',
        [
          {
            es: '2·sen(x)·cos(x) equivale a:',
            en: '2·sin(x)·cos(x) equals:',
          },
          ['cos(2x)', { es: 'sen(2x)', en: 'sin(2x)' }, 'tan(2x)'],
          1,
          {
            es: 'Identidad del seno del ángulo doble.',
            en: 'Double-angle identity for sine.',
          },
        ],
        [
          {
            es: 'cos²(x) + sen²(x) siempre vale:',
            en: 'cos²(x) + sin²(x) always equals:',
          },
          ['0', '1', '2'],
          1,
          {
            es: 'Identidad fundamental de la circunferencia unidad.',
            en: 'Fundamental Pythagorean identity on the unit circle.',
          },
        ],
      ],
      [
        'bach-m-2-3',
        {
          es: 'Ecuaciones trigonométricas en [0, 2π)',
          en: 'Trigonometric Equations on [0, 2π)',
        },
        {
          es: 'Halla todas las soluciones periódicas analizando el signo en los cuatro cuadrantes.',
          en: 'Find all periodic solutions by checking signs across the four quadrants.',
        },
        [
          {
            es: 'Reduce la ecuación a una sola razón usando sen²x + cos²x = 1.',
            en: 'Reduce the equation to a single trig function using sin²x + cos²x = 1.',
          },
          {
            es: 'Identifica los dos cuadrantes del signo buscado.',
            en: 'Identify the two quadrants matching the required sign.',
          },
          {
            es: 'Añade + 2kπ (o + kπ para tangente), k ∈ ℤ.',
            en: 'Append + 2kπ (or + kπ for tangent), k ∈ ℤ.',
          },
        ],
        [
          {
            es: 'Resuelve 2·sen(x) − 1 = 0 en [0°, 360°).',
            en: 'Solve 2·sin(x) − 1 = 0 on [0°, 360°).',
          },
          [
            {
              es: 'sen(x) = 1/2 (cuadrantes I y II).',
              en: 'sin(x) = 1/2 (quadrants I and II).',
            },
            'x₁ = 30°, x₂ = 180° − 30° = 150°.',
          ],
          'x = 30°, 150°',
        ],
        '\\sin(x) = \\sin(\\alpha) \\Rightarrow x = \\alpha + 2k\\pi \\; \\lor \\; x = (\\pi - \\alpha) + 2k\\pi',
        'interference_demo',
        [
          {
            es: '¿En qué cuadrantes es positivo el seno?',
            en: 'In which quadrants is sine positive?',
          },
          [
            { es: '1º y 2º', en: '1st and 2nd' },
            { es: '1º y 4º', en: '1st and 4th' },
            { es: '2º y 3º', en: '2nd and 3rd' },
          ],
          0,
          { es: 'y > 0 en los cuadrantes superiores.', en: 'y > 0 in the upper quadrants.' },
        ],
        [
          { es: 'Solución de cos(x) = −1 en [0, 2π):', en: 'Solution of cos(x) = −1 on [0, 2π):' },
          ['0', 'π/2', 'π'],
          2,
          'cos(π) = −1.',
        ],
      ],
    ],
  ],
  [
    'bach-m-t3',
    { es: '2º Bach · Álgebra (EBAU)', en: 'High School · Linear Algebra' },
    {
      es: '3. Matrices, Determinantes y Matriz Inversa',
      en: '3. Matrices, Determinants & Matrix Inverse',
    },
    {
      es: 'Álgebra matricial, determinantes 2×2 y 3×3, rango, matriz inversa y ecuaciones matriciales.',
      en: 'Matrix algebra, 2×2 and 3×3 determinants, rank, matrix inversion, and matrix equations.',
    },
    'vectors',
    [
      [
        'bach-m-3-1',
        { es: 'Producto de matrices y propiedades', en: 'Matrix Multiplication & Properties' },
        {
          es: 'El producto A·B exige columnas(A) = filas(B) y no es conmutativo en general.',
          en: 'The product A·B requires cols(A) = rows(B) and is generally non-commutative.',
        },
        [
          'A_(m×n) · B_(n×p) = C_(m×p).',
          '(A·B)_ij = ∑_k a_ik·b_kj.',
          {
            es: '(A·B)ᵀ = Bᵀ·Aᵀ (invierte el orden).',
            en: '(A·B)ᵀ = Bᵀ·Aᵀ (reverses the order).',
          },
        ],
        [
          {
            es: 'Multiplica A=[[1,2],[0,3]] por B=[[2,0],[1,4]].',
            en: 'Multiply A=[[1,2],[0,3]] by B=[[2,0],[1,4]].',
          },
          [{ es: 'Fila 1: [4, 8]; Fila 2: [3, 12].', en: 'Row 1: [4, 8]; Row 2: [3, 12].' }],
          '[[4, 8], [3, 12]]',
        ],
        '(A \\cdot B)_{ij} = \\sum_k a_{ik} b_{kj} \\; ; \\; (A \\cdot B)^T = B^T A^T',
        'matrix_scale',
        [
          { es: 'Si A es 2×3 y B es 3×4, A·B es:', en: 'If A is 2×3 and B is 3×4, then A·B is:' },
          ['2×4', '3×3', '4×2'],
          0,
          {
            es: 'Filas de A (2) × columnas de B (4).',
            en: 'Rows of A (2) × columns of B (4).',
          },
        ],
        [
          { es: '¿Es siempre A·B = B·A?', en: 'Is A·B = B·A always true?' },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No', en: 'No' },
            { es: 'Solo si det ≠ 0', en: 'Only if det ≠ 0' },
          ],
          1,
          {
            es: 'El producto matricial no conmuta en general.',
            en: 'Matrix multiplication does not commute in general.',
          },
        ],
      ],
      [
        'bach-m-3-2',
        {
          es: 'Determinantes (Sarrus y adjuntos) y rango',
          en: 'Determinants (Sarrus & Cofactors) & Rank',
        },
        {
          es: 'El determinante decide si una matriz es regular (invertible) y determina su rango.',
          en: 'The determinant tells whether a matrix is invertible and determines its rank.',
        },
        [
          'det([[a,b],[c,d]]) = ad − bc.',
          {
            es: 'det(A·B) = det(A)·det(B) y det(k·A) = kⁿ·det(A).',
            en: 'det(A·B) = det(A)·det(B) and det(k·A) = kⁿ·det(A).',
          },
          {
            es: 'Rango = orden del mayor menor no nulo.',
            en: 'Rank = order of the largest nonzero minor.',
          },
        ],
        [
          { es: 'Calcula det([[3,1],[2,5]]).', en: 'Compute det([[3,1],[2,5]]).' },
          ['3·5 − 1·2 = 15 − 2 = 13 ≠ 0.'],
          'det(A) = 13',
        ],
        '\\det(A \\cdot B) = \\det(A)\\det(B) \\; ; \\; \\det(A^{-1}) = \\frac{1}{\\det(A)}',
        'matrix_scale',
        [
          { es: 'Existe A⁻¹ si y solo si:', en: 'A⁻¹ exists if and only if:' },
          [
            'det(A) = 0',
            'det(A) ≠ 0',
            { es: 'A es simétrica', en: 'A is symmetric' },
          ],
          1,
          {
            es: 'Dividimos por det(A) al hallar la inversa.',
            en: 'Computing the inverse divides by det(A).',
          },
        ],
        [
          { es: 'Si A es 3×3 y det(A) = 4, det(2A) vale:', en: 'If A is 3×3 and det(A) = 4, det(2A) equals:' },
          ['8', '16', '32'],
          2,
          '2³·4 = 32.',
        ],
      ],
      [
        'bach-m-3-3',
        {
          es: 'Inversa y ecuaciones matriciales A·X + B = C',
          en: 'Matrix Inverse & Matrix Equations A·X + B = C',
        },
        {
          es: 'Despejar X exige multiplicar siempre por el mismo lado por la inversa.',
          en: 'Solving for X requires multiplying on the matching side by the inverse.',
        },
        [
          'A⁻¹ = Adj(A)ᵀ / det(A).',
          {
            es: 'A·X = B ⇒ X = A⁻¹·B (por la izquierda).',
            en: 'A·X = B ⇒ X = A⁻¹·B (left-multiplication).',
          },
          {
            es: 'X·A = B ⇒ X = B·A⁻¹ (por la derecha).',
            en: 'X·A = B ⇒ X = B·A⁻¹ (right-multiplication).',
          },
        ],
        [
          { es: 'Despeja X en A·X − B = C·X.', en: 'Solve for X in A·X − B = C·X.' },
          ['(A − C)·X = B.', 'X = (A − C)⁻¹·B.'],
          'X = (A − C)⁻¹·B',
        ],
        'A^{-1} = \\frac{\\operatorname{Adj}(A)^T}{|A|} \\; ; \\; A X = B \\Rightarrow X = A^{-1} B',
        'matrix_scale',
        [
          { es: 'En X·A = B con |A| ≠ 0, X es:', en: 'In X·A = B with |A| ≠ 0, X equals:' },
          ['A⁻¹·B', 'B·A⁻¹', 'B − A'],
          1,
          {
            es: 'Multiplica por la derecha por A⁻¹.',
            en: 'Right-multiply both sides by A⁻¹.',
          },
        ],
        [
          { es: '¿Cuánto da A·A⁻¹?', en: 'What does A·A⁻¹ equal?' },
          ['0', { es: 'I (Identidad)', en: 'I (Identity)' }, 'det(A)'],
          1,
          { es: 'Definición de matriz inversa.', en: 'Definition of matrix inverse.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t4',
    { es: '2º Bach · Álgebra (EBAU)', en: 'High School · Linear Systems' },
    {
      es: '4. Sistemas Lineales y Rouché-Fröbenius',
      en: '4. Linear Systems & Rouché–Capelli Theorem',
    },
    {
      es: 'Discusión de sistemas con parámetros, clasificación SCD/SCI/SI, Gauss y regla de Cramer.',
      en: 'Parametric systems analysis, unique/infinite/no-solution classification, Gauss, and Cramer’s rule.',
    },
    'vectors',
    [
      [
        'bach-m-4-1',
        { es: 'Teorema de Rouché-Fröbenius', en: 'Rouché–Capelli Rank Theorem' },
        {
          es: 'Clasifica cualquier sistema lineal comparando rg(A), rg(A*) y el número de incógnitas n.',
          en: 'Classify any linear system by comparing rank(A), rank(A*), and unknowns n.',
        },
        [
          {
            es: 'rg(A) = rg(A*) = n ⇒ SCD (solución única).',
            en: 'rank(A) = rank(A*) = n ⇒ consistent with unique solution.',
          },
          {
            es: 'rg(A) = rg(A*) < n ⇒ SCI (∞ soluciones).',
            en: 'rank(A) = rank(A*) < n ⇒ consistent with infinitely many solutions.',
          },
          {
            es: 'rg(A) < rg(A*) ⇒ SI (sin solución).',
            en: 'rank(A) < rank(A*) ⇒ inconsistent (no solution).',
          },
        ],
        [
          {
            es: 'Sistema 3×3 con rg(A) = 2 y rg(A*) = 2.',
            en: '3×3 system with rank(A) = 2 and rank(A*) = 2.',
          },
          [
            {
              es: 'rg(A) = rg(A*) = 2 < 3 ⇒ SCI con 1 parámetro.',
              en: 'rank(A) = rank(A*) = 2 < 3 ⇒ infinitely many solutions (1 free parameter).',
            },
          ],
          { es: 'SCI (1 grado de libertad)', en: 'Infinitely many solutions (1 DOF)' },
        ],
        {
          es: '\\text{SCD}: \\operatorname{rg}(A)=\\operatorname{rg}(A^*)=n \\; ; \\; \\text{SCI}: \\operatorname{rg}(A)=\\operatorname{rg}(A^*)<n \\; ; \\; \\text{SI}: \\operatorname{rg}(A)\\ne \\operatorname{rg}(A^*)',
          en: '\\text{Unique}: \\operatorname{rk}(A)=\\operatorname{rk}(A^*)=n \\; ; \\; \\text{Inf}: \\operatorname{rk}(A)=\\operatorname{rk}(A^*)<n \\; ; \\; \\text{None}: \\operatorname{rk}(A)\\ne \\operatorname{rk}(A^*)',
        },
        'matrix_scale',
        [
          {
            es: 'Si rg(A)=2 y rg(A*)=3 el sistema es:',
            en: 'If rank(A) = 2 and rank(A*) = 3, the system is:',
          },
          [
            { es: 'SCD', en: 'Unique solution' },
            { es: 'SCI', en: 'Infinite solutions' },
            { es: 'Incompatible', en: 'Inconsistent (no solution)' },
          ],
          2,
          {
            es: 'Rangos distintos implican ecuación contradictoria.',
            en: 'Unequal ranks signal a contradictory equation.',
          },
        ],
        [
          {
            es: 'Un sistema homogéneo A·X = 0 siempre es:',
            en: 'A homogeneous system A·X = 0 is always:',
          },
          [
            { es: 'Incompatible', en: 'Inconsistent' },
            { es: 'Compatible', en: 'Consistent' },
            { es: 'Sin rango', en: 'Rankless' },
          ],
          1,
          { es: 'Siempre admite X = 0.', en: 'The trivial solution X = 0 always satisfies it.' },
        ],
      ],
      [
        'bach-m-4-2',
        {
          es: 'Discusión con parámetro m (problema PAU)',
          en: 'Parametric System Analysis (Exam Problem)',
        },
        {
          es: 'Iguala det(A) = 0 para localizar los únicos valores críticos donde cambia la compatibilidad.',
          en: 'Set det(A) = 0 to locate the critical parameter values where consistency changes.',
        },
        [
          {
            es: 'Calcula |A(m)| y resuelve |A(m)| = 0.',
            en: 'Compute |A(m)| and solve |A(m)| = 0.',
          },
          {
            es: 'Para m distinto de las raíces: |A| ≠ 0 ⇒ SCD.',
            en: 'For m away from the roots: |A| ≠ 0 ⇒ unique solution.',
          },
          {
            es: 'Analiza cada raíz por separado comparando rg(A) y rg(A*).',
            en: 'Check each root individually by comparing rank(A) and rank(A*).',
          },
        ],
        [
          {
            es: 'Si |A| = m² − 4 en un sistema 3×3, ¿cuándo es seguro SCD?',
            en: 'If |A| = m² − 4 in a 3×3 system, when is a unique solution guaranteed?',
          },
          [
            'm² − 4 = 0 ⇒ m = ±2.',
            {
              es: 'Para m ≠ 2 y m ≠ −2 es SCD.',
              en: 'For m ≠ 2 and m ≠ −2, the solution is unique.',
            },
          ],
          { es: 'SCD ∀ m ∈ ℝ \\ {−2, 2}', en: 'Unique ∀ m ∈ ℝ \\ {−2, 2}' },
        ],
        {
          es: '|A(m)| \\ne 0 \\Rightarrow \\text{SCD} \\; ; \\; \\text{analizar raíces de } |A(m)| = 0',
          en: '|A(m)| \\ne 0 \\Rightarrow \\text{Unique} \\; ; \\; \\text{check roots of } |A(m)| = 0',
        },
        'matrix_scale',
        [
          {
            es: 'Primer paso en un sistema cuadrado con parámetro:',
            en: 'First step for a square parametric linear system:',
          },
          [
            { es: 'Resolver |A| = 0', en: 'Solve |A| = 0' },
            { es: 'Probar m = 10', en: 'Test m = 10' },
            { es: 'Derivar', en: 'Differentiate' },
          ],
          0,
          {
            es: 'Localiza los valores críticos de caída de rango.',
            en: 'Finds the critical values where the rank drops.',
          },
        ],
        [
          {
            es: 'En un SCI con 3 incógnitas y rg = 2, ¿cuántos parámetros hay?',
            en: 'In an underdetermined consistent system with 3 unknowns and rank 2, how many free parameters are there?',
          },
          ['0', '1', '2'],
          1,
          { es: '3 − 2 = 1 parámetro libre.', en: '3 − 2 = 1 free parameter.' },
        ],
      ],
      [
        'bach-m-4-3',
        { es: 'Regla de Cramer y método de Gauss', en: 'Cramer’s Rule & Gaussian Elimination' },
        {
          es: 'Resuelve de forma exacta sistemas determinados y expresa soluciones paramétricas en SCI.',
          en: 'Solve determinate systems exactly and write parametric solutions when rank < n.',
        },
        [
          {
            es: 'Cramer: x_i = |A_i| / |A| cuando |A| ≠ 0.',
            en: 'Cramer: x_i = |A_i| / |A| whenever |A| ≠ 0.',
          },
          {
            es: 'Gauss escalona haciendo ceros bajo la diagonal.',
            en: 'Gaussian elimination creates zeros below the diagonal.',
          },
          {
            es: 'Una fila [0 0 0 | k≠0] delata incompatibilidad.',
            en: 'A row [0 0 0 | k≠0] signals an inconsistent system.',
          },
        ],
        [
          {
            es: 'Resuelve x + y = 5, 2x − y = 1 por Cramer.',
            en: 'Solve x + y = 5, 2x − y = 1 using Cramer’s rule.',
          },
          ['|A| = −3; |A_x| = −6 ⇒ x = 2; |A_y| = −9 ⇒ y = 3.'],
          '(x, y) = (2, 3)',
        ],
        'x_i = \\frac{\\det(A_i)}{\\det(A)}',
        'matrix_scale',
        [
          { es: 'Requisito de la regla de Cramer:', en: 'Requirement for Cramer’s rule:' },
          [
            'det(A) = 0',
            'det(A) ≠ 0',
            { es: 'Sistema homogéneo', en: 'Homogeneous system' },
          ],
          1,
          { es: 'Se divide por det(A).', en: 'It divides by det(A).' },
        ],
        [
          {
            es: 'En Gauss, la fila [0 0 0 | 5] indica:',
            en: 'In Gaussian elimination, the row [0 0 0 | 5] indicates:',
          },
          [
            { es: 'SCD', en: 'Unique solution' },
            { es: 'SCI', en: 'Infinite solutions' },
            { es: 'Sistema Incompatible', en: 'Inconsistent system' },
          ],
          2,
          { es: 'Equivale a 0 = 5.', en: 'Equivalent to 0 = 5.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t5',
    { es: '2º Bach · Geometría 3D', en: 'High School · 3D Geometry' },
    {
      es: '5. Vectores en ℝ³, Productos, Áreas y Volúmenes',
      en: '5. Vectors in ℝ³, Products, Areas & Volumes',
    },
    {
      es: 'Producto escalar, vectorial, mixto, ortogonalidad, áreas de triángulos y volúmenes de tetraedros.',
      en: 'Dot, cross, and scalar triple products, orthogonality, triangle areas, and tetrahedron volumes.',
    },
    'vectors',
    [
      [
        'bach-m-5-1',
        { es: 'Producto escalar, módulo y ángulo', en: 'Dot Product, Magnitude & Angle' },
        {
          es: 'Mide proyecciones, longitudes y perpendicularidad entre vectores del espacio.',
          en: 'Measure projections, lengths, and perpendicularity between 3D vectors.',
        },
        [
          'u·v = u₁v₁ + u₂v₂ + u₃v₃ = |u|·|v|·cos(α).',
          'u ⊥ v ⇔ u·v = 0.',
          '|u| = √(u₁² + u₂² + u₃²).',
        ],
        [
          {
            es: 'Halla k para que (2, k, −1) ⊥ (3, 1, 5).',
            en: 'Find k so that (2, k, −1) ⊥ (3, 1, 5).',
          },
          ['6 + k − 5 = 0 ⇒ k = −1.'],
          'k = −1',
        ],
        '\\vec{u}\\cdot\\vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 \\; ; \\; \\cos\\alpha = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}',
        'vector_sum',
        [
          {
            es: 'Si u·v = 0 (u, v ≠ 0), los vectores son:',
            en: 'If u·v = 0 (with u, v ≠ 0), the vectors are:',
          },
          [
            { es: 'Paralelos', en: 'Parallel' },
            { es: 'Perpendiculares', en: 'Perpendicular' },
            { es: 'Iguales', en: 'Equal' },
          ],
          1,
          'cos(90°) = 0.',
        ],
        [
          { es: 'Módulo de (2, −2, 1):', en: 'Magnitude of (2, −2, 1):' },
          ['3', '5', '√5'],
          0,
          '√(4 + 4 + 1) = 3.',
        ],
      ],
      [
        'bach-m-5-2',
        { es: 'Producto vectorial y áreas', en: 'Cross Product & Areas' },
        {
          es: 'Produce un vector perpendicular a ambos factores cuyo módulo mide el área del paralelogramo.',
          en: 'Produces a vector orthogonal to both factors whose magnitude is the parallelogram area.',
        },
        [
          'u × v = det([[i,j,k],[u₁,u₂,u₃],[v₁,v₂,v₃]]).',
          'u × v = −(v × u).',
          {
            es: 'Área triángulo ABC = ½|AB × AC|.',
            en: 'Triangle area ABC = ½|AB × AC|.',
          },
        ],
        [
          { es: 'Calcula (1,0,0) × (0,2,0).', en: 'Compute (1,0,0) × (0,2,0).' },
          [
            { es: 'det = (0, 0, 2); módulo 2.', en: 'det = (0, 0, 2); magnitude 2.' },
          ],
          '(0, 0, 2)',
        ],
        {
          es: '|\\vec{u}\\times\\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\alpha \\; ; \\; \\text{Área}_{\\Delta} = \\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|',
          en: '|\\vec{u}\\times\\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\alpha \\; ; \\; \\text{Area}_{\\Delta} = \\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|',
        },
        'vector_sum',
        [
          { es: 'u × v es respecto a u y v:', en: 'Relative to u and v, u × v is:' },
          [
            { es: 'Paralelo', en: 'Parallel' },
            { es: 'Perpendicular a ambos', en: 'Perpendicular to both' },
            { es: 'Siempre cero', en: 'Always zero' },
          ],
          1,
          { es: 'Regla de la mano derecha.', en: 'Right-hand rule.' },
        ],
        [
          { es: 'Si u ∥ v, u × v vale:', en: 'If u ∥ v, then u × v equals:' },
          ['(0,0,0)', '1', '|u||v|'],
          0,
          { es: 'sen(0°) = 0.', en: 'sin(0°) = 0.' },
        ],
      ],
      [
        'bach-m-5-3',
        { es: 'Producto mixto y volumen del tetraedro', en: 'Scalar Triple Product & Tetrahedron Volume' },
        {
          es: 'Determinante de tres vectores que evalúa volúmenes y coplanariedad.',
          en: 'Determinant of three vectors used to evaluate volumes and coplanarity.',
        },
        [
          '[u,v,w] = det(u, v, w).',
          {
            es: 'V_paralelepípedo = |[u,v,w]|.',
            en: 'V_parallelepiped = |[u,v,w]|.',
          },
          {
            es: 'V_tetraedro = (1/6)·|[AB, AC, AD]|.',
            en: 'V_tetrahedron = (1/6)·|[AB, AC, AD]|.',
          },
        ],
        [
          {
            es: 'Tetraedro con aristas (2,0,0), (0,3,0), (0,0,4).',
            en: 'Tetrahedron with edges (2,0,0), (0,3,0), (0,0,4).',
          },
          ['det = 24 ⇒ V = 24/6 = 4 u³.'],
          'V = 4 u³',
        ],
        {
          es: 'V_{\\text{tetraedro}} = \\frac{1}{6}|\\det(\\vec{AB}, \\vec{AC}, \\vec{AD})|',
          en: 'V_{\\text{tetrahedron}} = \\frac{1}{6}|\\det(\\vec{AB}, \\vec{AC}, \\vec{AD})|',
        },
        'matrix_scale',
        [
          { es: 'Si [u,v,w] = 0, los tres vectores son:', en: 'If [u,v,w] = 0, the three vectors are:' },
          [
            { es: 'Perpendiculares', en: 'Perpendicular' },
            { es: 'Coplanarios', en: 'Coplanar' },
            { es: 'Unitarios', en: 'Unit vectors' },
          ],
          1,
          { es: 'Volumen cero implica mismo plano.', en: 'Zero volume means they lie in one plane.' },
        ],
        [
          {
            es: 'Divisor para el volumen de un tetraedro:',
            en: 'Divisor for the volume of a tetrahedron:',
          },
          ['2', '3', '6'],
          2,
          { es: '1/6 del paralelepípedo.', en: '1/6 of the parallelepiped.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t6',
    { es: '2º Bach · Geometría 3D', en: 'High School · 3D Geometry' },
    {
      es: '6. Rectas, Planos, Posiciones y Distancias en ℝ³',
      en: '6. Lines, Planes, Positions & Distances in ℝ³',
    },
    {
      es: 'Ecuaciones de recta y plano, posiciones relativas, punto simétrico y distancias métricas.',
      en: 'Equations of lines and planes, relative positions, reflection point, and 3D distances.',
    },
    'vectors',
    [
      [
        'bach-m-6-1',
        { es: 'Ecuaciones de la recta y del plano', en: 'Equations of Lines & Planes' },
        {
          es: 'Una recta usa punto + vector director; un plano usa punto + vector normal n = (A, B, C).',
          en: 'A line uses point + direction vector; a plane uses point + normal vector n = (A, B, C).',
        },
        [
          {
            es: 'Recta: (x,y,z) = P + λ·d.',
            en: 'Line: (x,y,z) = P + λ·d.',
          },
          {
            es: 'Plano: Ax + By + Cz + D = 0 con normal n = (A,B,C).',
            en: 'Plane: Ax + By + Cz + D = 0 with normal n = (A,B,C).',
          },
          {
            es: 'Dos vectores directores del plano dan n = u × v.',
            en: 'Two direction vectors of a plane give normal n = u × v.',
          },
        ],
        [
          {
            es: 'Plano por P(1,2,0) con normal (2,−1,3).',
            en: 'Plane through P(1,2,0) with normal (2,−1,3).',
          },
          ['2(x−1) − 1(y−2) + 3z = 0 ⇒ 2x − y + 3z = 0.'],
          '2x − y + 3z = 0',
        ],
        '\\pi: Ax + By + Cz + D = 0 \\; ; \\; \\vec{n} = (A, B, C)',
        'vector_sum',
        [
          { es: 'Vector normal de 3x − 2y + z − 7 = 0:', en: 'Normal vector of 3x − 2y + z − 7 = 0:' },
          ['(3,−2,1)', '(3,2,−7)', '(−2,1,−7)'],
          0,
          { es: 'Coeficientes de x, y, z.', en: 'Coefficients of x, y, and z.' },
        ],
        [
          {
            es: 'Vectores directores independientes de una recta:',
            en: 'Independent direction vectors of a line:',
          },
          ['1', '2', '3'],
          0,
          { es: 'Subespacio de dimensión 1.', en: 'A 1-dimensional subspace.' },
        ],
      ],
      [
        'bach-m-6-2',
        { es: 'Posiciones relativas y punto simétrico', en: 'Relative Positions & Symmetric Point' },
        {
          es: 'Determina si dos rectas se cruzan y calcula proyecciones ortogonales y simétricos.',
          en: 'Detect skew lines and compute orthogonal projections and mirror points.',
        },
        [
          {
            es: 'Rectas que se cruzan ⇔ det(d_r, d_s, PQ) ≠ 0.',
            en: 'Skew lines ⇔ det(d_r, d_s, PQ) ≠ 0.',
          },
          {
            es: 'Proyección M de P sobre π: recta (P + λ·n_π) ∩ π.',
            en: 'Projection M of P onto π: intersection of (P + λ·n_π) and π.',
          },
          { es: "Simétrico: P' = 2M − P.", en: "Symmetric mirror point: P' = 2M − P." },
        ],
        [
          {
            es: "P(2,0,4) tiene proyección M(1,1,2). Halla P'.",
            en: "P(2,0,4) projects to M(1,1,2). Find P'.",
          },
          ["P' = 2(1,1,2) − (2,0,4) = (0,2,0)."],
          "P' = (0, 2, 0)",
        ],
        {
          es: "P' = 2M - P \\; ; \\; \\text{Cruzan} \\Leftrightarrow \\det(\\vec{d}_r, \\vec{d}_s, \\vec{PQ}) \\ne 0",
          en: "P' = 2M - P \\; ; \\; \\text{Skew} \\Leftrightarrow \\det(\\vec{d}_r, \\vec{d}_s, \\vec{PQ}) \\ne 0",
        },
        'vector_sum',
        [
          {
            es: "Si M es el punto medio de P y P', P' vale:",
            en: "If M is the midpoint of P and P', then P' equals:",
          },
          ['M − P', '2M − P', '(M+P)/2'],
          1,
          { es: "Despejando de M = (P+P')/2.", en: "Solving M = (P + P')/2 for P'." },
        ],
        [
          {
            es: 'Si d_r · n_π = 0, la recta es respecto al plano:',
            en: 'If d_r · n_π = 0, relative to the plane the line is:',
          },
          [
            { es: 'Perpendicular', en: 'Perpendicular' },
            { es: 'Paralela o contenida', en: 'Parallel or contained in it' },
            { es: 'Secante a 45°', en: 'Intersecting at 45°' },
          ],
          1,
          {
            es: 'Director ortogonal a la normal.',
            en: 'Direction vector is orthogonal to the plane normal.',
          },
        ],
      ],
      [
        'bach-m-6-3',
        { es: 'Distancias punto-plano y recta-recta', en: 'Point-to-Plane & Line-to-Line Distances' },
        {
          es: 'Fórmulas métricas indispensables en cualquier modelo PAU/EBAU de Geometría.',
          en: 'Essential metric formulas for 3D geometry exams.',
        },
        [
          'd(P, π) = |Ax₀+By₀+Cz₀+D| / √(A²+B²+C²).',
          'd(P, r) = |AP × d_r| / |d_r|.',
          {
            es: 'd(r, s) = |[PQ, d_r, d_s]| / |d_r × d_s| (si se cruzan).',
            en: 'd(r, s) = |[PQ, d_r, d_s]| / |d_r × d_s| (for skew lines).',
          },
        ],
        [
          'd(P(1,2,2), 2x + y − 2z + 5 = 0).',
          ['|2+2−4+5| / √(4+1+4) = 5/3.'],
          'd = 5/3 u',
        ],
        'd(P,\\pi) = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}',
        'vector_sum',
        [
          { es: 'Si d(P, π) = 0 entonces:', en: 'If d(P, π) = 0 then:' },
          [
            'P ∈ π',
            { es: 'π no existe', en: 'π does not exist' },
            'P = (0,0,0)',
          ],
          0,
          { es: 'P verifica la ecuación del plano.', en: 'P satisfies the plane equation.' },
        ],
        [
          {
            es: 'Numerador de d(r, s) cuando se cruzan:',
            en: 'Numerator of d(r, s) for skew lines:',
          },
          [
            { es: 'Producto escalar', en: 'Dot product' },
            { es: '|Producto mixto|', en: '|Scalar triple product|' },
            { es: 'Suma', en: 'Sum' },
          ],
          1,
          {
            es: 'Volumen dividido entre área de base.',
            en: 'Parallelepiped volume divided by base area.',
          },
        ],
      ],
    ],
  ],
  [
    'bach-m-t7',
    { es: '2º Bach · Análisis (EBAU)', en: 'High School · Calculus' },
    {
      es: '7. Límites, Continuidad, Bolzano y L’Hôpital',
      en: '7. Limits, Continuity, IVT (Bolzano) & L’Hôpital',
    },
    {
      es: 'Indeterminaciones, regla de L’Hôpital, continuidad a trozos, teorema de Bolzano y asíntotas.',
      en: 'Indeterminate forms, L’Hôpital’s rule, piecewise continuity, Bolzano’s theorem, and asymptotes.',
    },
    'vectors',
    [
      [
        'bach-m-7-1',
        { es: 'Indeterminaciones y Regla de L’Hôpital', en: 'Indeterminate Forms & L’Hôpital’s Rule' },
        {
          es: 'Derivar numerador y denominador por separado resuelve los límites 0/0 y ∞/∞.',
          en: 'Differentiating numerator and denominator separately resolves 0/0 and ∞/∞ limits.',
        },
        [
          {
            es: 'Verifica 0/0 o ∞/∞ antes de aplicar L’Hôpital.',
            en: 'Check for 0/0 or ∞/∞ before applying L’Hôpital’s rule.',
          },
          {
            es: 'Deriva arriba y abajo por separado (no cociente).',
            en: 'Differentiate top and bottom separately (not quotient rule).',
          },
          '1^∞ ⇒ e^(lim g(x)·(f(x)−1)).',
        ],
        [
          { es: 'lim_(x→0) (sen x − x) / x³.', en: 'lim_(x→0) (sin x − x) / x³.' },
          [
            {
              es: 'L’Hôpital ×2: (−sen x)/(6x) → −1/6.',
              en: 'L’Hôpital ×2: (−sin x)/(6x) → −1/6.',
            },
          ],
          '−1/6',
        ],
        "\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)} \\; \\text{(0/0, } \\infty/\\infty\\text{)}",
        'slope_tangent',
        [
          { es: 'lim_(x→0) sen(x)/x vale:', en: 'lim_(x→0) sin(x)/x equals:' },
          ['0', '1', '∞'],
          1,
          { es: 'L’Hôpital da cos(0)/1 = 1.', en: 'L’Hôpital gives cos(0)/1 = 1.' },
        ],
        [
          { es: 'L’Hôpital directo se aplica en:', en: 'Direct L’Hôpital applies to:' },
          ['0/0 y ∞/∞', '∞ − ∞', '0/1'],
          0,
          {
            es: 'Las demás deben transformarse primero a cociente.',
            en: 'Other forms must first be rewritten as a quotient.',
          },
        ],
      ],
      [
        'bach-m-7-2',
        { es: 'Continuidad y Teorema de Bolzano', en: 'Continuity & Bolzano’s Theorem' },
        {
          es: 'Garantiza raíces en intervalos cerrados donde una función continua cambia de signo.',
          en: 'Guarantees roots in closed intervals where a continuous function changes sign.',
        },
        [
          {
            es: 'Continuidad en x₀: límites laterales iguales a f(x₀).',
            en: 'Continuity at x₀: one-sided limits both equal f(x₀).',
          },
          {
            es: 'Bolzano: f continua en [a,b] y f(a)·f(b) < 0 ⇒ ∃c ∈ (a,b) con f(c) = 0.',
            en: 'Bolzano: f continuous on [a,b] and f(a)·f(b) < 0 ⇒ ∃c ∈ (a,b) with f(c) = 0.',
          },
          {
            es: 'Combinado con monotonía prueba unicidad de la raíz.',
            en: 'Combined with monotonicity, proves uniqueness of the root.',
          },
        ],
        [
          {
            es: 'Demuestra que x³ + x − 1 = 0 tiene raíz en (0, 1).',
            en: 'Show that x³ + x − 1 = 0 has a root in (0, 1).',
          },
          [
            {
              es: 'f continua, f(0) = −1 < 0, f(1) = 1 > 0 ⇒ Bolzano.',
              en: 'f is continuous, f(0) = −1 < 0, f(1) = 1 > 0 ⇒ Bolzano.',
            },
          ],
          '∃c ∈ (0, 1) : f(c) = 0',
        ],
        {
          es: 'f\\text{ continua en }[a,b] \\land f(a)f(b) < 0 \\Rightarrow \\exists c : f(c) = 0',
          en: 'f\\text{ continuous on }[a,b] \\land f(a)f(b) < 0 \\Rightarrow \\exists c : f(c) = 0',
        },
        'slope_tangent',
        [
          { es: 'Hipótesis clave de Bolzano en [a, b]:', en: 'Key hypothesis of Bolzano on [a, b]:' },
          [
            { es: 'f continua en [a,b]', en: 'f continuous on [a,b]' },
            'f(a) = f(b)',
            { es: 'f periódica', en: 'f periodic' },
          ],
          0,
          {
            es: 'Sin continuidad podría saltar sin tocar cero.',
            en: 'Without continuity, it could jump over zero.',
          },
        ],
        [
          {
            es: 'Límites laterales 4 y 7 indican discontinuidad:',
            en: 'One-sided limits 4 and 7 indicate a discontinuity that is:',
          },
          [
            { es: 'Evitable', en: 'Removable' },
            { es: 'De salto finito', en: 'Jump discontinuity' },
            { es: 'Asintótica', en: 'Infinite' },
          ],
          1,
          {
            es: 'Ambos existen y son finitos pero distintos.',
            en: 'Both limits exist and are finite but unequal.',
          },
        ],
      ],
      [
        'bach-m-7-3',
        {
          es: 'Asíntotas verticales, horizontales y oblicuas',
          en: 'Vertical, Horizontal & Slant Asymptotes',
        },
        {
          es: 'Describen las rectas tangentes en el infinito y los polos del dominio.',
          en: 'Describe limiting lines at infinity and vertical poles of the domain.',
        },
        [
          {
            es: 'AV: x = a donde lim f(x) = ±∞.',
            en: 'VA: x = a where lim f(x) = ±∞.',
          },
          {
            es: 'AH: y = L si lim_(x→±∞) f(x) = L finito.',
            en: 'HA: y = L if lim_(x→±∞) f(x) = finite L.',
          },
          {
            es: 'AO: y = mx + n con m = lim f(x)/x, n = lim [f(x)−mx].',
            en: 'Slant: y = mx + b with m = lim f(x)/x, b = lim [f(x)−mx].',
          },
        ],
        [
          {
            es: 'Asíntotas de f(x) = (x² + 1)/(x − 1).',
            en: 'Asymptotes of f(x) = (x² + 1)/(x − 1).',
          },
          [
            {
              es: 'AV: x = 1; m = 1, n = 1 ⇒ AO: y = x + 1.',
              en: 'VA: x = 1; m = 1, b = 1 ⇒ Slant: y = x + 1.',
            },
          ],
          { es: 'AV: x=1, AO: y=x+1', en: 'VA: x=1, Slant: y=x+1' },
        ],
        'm = \\lim \\frac{f(x)}{x} \\; ; \\; n = \\lim [f(x) - mx]',
        'slope_tangent',
        [
          { es: '¿Coexisten AH y AO en +∞?', en: 'Can a horizontal and slant asymptote coexist at +∞?' },
          [
            { es: 'Sí', en: 'Yes' },
            { es: 'No, son excluyentes', en: 'No, they are mutually exclusive' },
            { es: 'Solo en polinomios', en: 'Only for polynomials' },
          ],
          1,
          { es: 'Si tiende a L, m = 0.', en: 'If f tends to L, then m = 0.' },
        ],
        [
          { es: 'AH de (3x²+1)/(x²−4):', en: 'Horizontal asymptote of (3x²+1)/(x²−4):' },
          ['y = 3', 'y = 0', { es: 'No tiene', en: 'None' }],
          0,
          { es: 'Cociente de coeficientes principales: 3/1.', en: 'Ratio of leading coefficients: 3/1.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t8',
    { es: '2º Bach · Análisis (EBAU)', en: 'High School · Differential Calculus' },
    {
      es: '8. Derivadas, Optimización y Teoremas del Valor Medio',
      en: '8. Derivatives, Optimization & Mean Value Theorems',
    },
    {
      es: 'Regla de la cadena, recta tangente, extremos, optimización aplicada, Rolle y Lagrange.',
      en: 'Chain rule, tangent lines, extrema, applied optimization, Rolle’s and Lagrange’s theorems.',
    },
    'ballistics',
    [
      [
        'bach-m-8-1',
        { es: 'Regla de la cadena y recta tangente', en: 'Chain Rule & Tangent Line' },
        {
          es: "f'(x₀) proporciona la pendiente exacta de la curva en cada punto.",
          en: "f'(x₀) gives the exact slope of the curve at x₀.",
        },
        [
          "[f(g(x))]' = f'(g(x))·g'(x).",
          {
            es: "Recta tangente: y − f(x₀) = f'(x₀)(x − x₀).",
            en: "Tangent line: y − f(x₀) = f'(x₀)(x − x₀).",
          },
          {
            es: "Recta normal tiene pendiente −1/f'(x₀).",
            en: "Normal line has slope −1/f'(x₀).",
          },
        ],
        [
          {
            es: 'Tangente a f(x) = x² + 2x en x₀ = 1.',
            en: 'Tangent line to f(x) = x² + 2x at x₀ = 1.',
          },
          ["f(1)=3, f'(1)=4 ⇒ y − 3 = 4(x−1) ⇒ y = 4x − 1."],
          'y = 4x − 1',
        ],
        "y - f(x_0) = f'(x_0)(x - x_0)",
        'slope_tangent',
        [
          { es: 'Derivada de e^(3x):', en: 'Derivative of e^(3x):' },
          ['e^(3x)', '3e^(3x)', '3xe^(3x−1)'],
          1,
          { es: "Cadena multiplica por (3x)' = 3.", en: "Chain rule multiplies by (3x)' = 3." },
        ],
        [
          { es: 'Tangente horizontal implica:', en: 'A horizontal tangent implies:' },
          ['f(x₀)=0', "f'(x₀)=0", "f''(x₀)=0"],
          1,
          { es: 'Pendiente nula.', en: 'Zero slope.' },
        ],
      ],
      [
        'bach-m-8-2',
        { es: 'Optimización y estudio de curvatura', en: 'Optimization & Concavity' },
        {
          es: "Maximiza o minimiza magnitudes geométricas y económicas usando f' y f''.",
          en: "Maximize or minimize geometric and economic quantities using f' and f''.",
        },
        [
          {
            es: 'Escribe función objetivo en 1 variable usando la restricción.',
            en: 'Write the objective function in 1 variable using the constraint.',
          },
          {
            es: "Resuelve f'(x) = 0 para hallar puntos críticos.",
            en: "Solve f'(x) = 0 to find critical points.",
          },
          {
            es: "f''(x₀) < 0 ⇒ máximo; f''(x₀) > 0 ⇒ mínimo.",
            en: "f''(x₀) < 0 ⇒ maximum; f''(x₀) > 0 ⇒ minimum.",
          },
        ],
        [
          {
            es: 'Rectángulo de perímetro 20 m de área máxima.',
            en: 'Rectangle of perimeter 20 m with maximum area.',
          },
          ["A(x) = x(10−x) ⇒ A'=10−2x=0 ⇒ x=5, y=5."],
          '5 m × 5 m (25 m²)',
        ],
        {
          es: "f'(x_0)=0 \\land f''(x_0)<0 \\Rightarrow \\text{Máx} \\; ; \\; f''(x_0)>0 \\Rightarrow \\text{Mín}",
          en: "f'(x_0)=0 \\land f''(x_0)<0 \\Rightarrow \\text{Max} \\; ; \\; f''(x_0)>0 \\Rightarrow \\text{Min}",
        },
        'slope_tangent',
        [
          { es: "Si f'(2)=0 y f''(2)=6 > 0, en x=2 hay:", en: "If f'(2)=0 and f''(2)=6 > 0, at x=2 there is a:" },
          [
            { es: 'Máximo', en: 'Maximum' },
            { es: 'Mínimo relativo', en: 'Local minimum' },
            { es: 'Asíntota', en: 'Asymptote' },
          ],
          1,
          { es: 'Concavidad positiva = mínimo.', en: 'Upward concavity indicates a minimum.' },
        ],
        [
          { es: 'Condición necesaria de inflexión:', en: 'Necessary condition for an inflection point:' },
          ["f''(x₀)=0", 'f(x₀)=0', "f'(x₀)=1"],
          0,
          { es: 'Cambio de curvatura.', en: 'Change in concavity.' },
        ],
      ],
      [
        'bach-m-8-3',
        { es: 'Teoremas de Rolle y de Lagrange (TVM)', en: 'Rolle’s & Lagrange’s Mean Value Theorems' },
        {
          es: 'Garantizan una tasa instantánea igual a la tasa media en un punto interior.',
          en: 'Guarantee an instantaneous rate equal to the average rate at some interior point.',
        },
        [
          {
            es: "Rolle: f continua [a,b], derivable (a,b), f(a)=f(b) ⇒ ∃c : f'(c)=0.",
            en: "Rolle: f continuous on [a,b], differentiable on (a,b), f(a)=f(b) ⇒ ∃c : f'(c)=0.",
          },
          {
            es: "Lagrange: ∃c ∈ (a,b) : f'(c) = [f(b)−f(a)]/(b−a).",
            en: "MVT: ∃c ∈ (a,b) : f'(c) = [f(b)−f(a)]/(b−a).",
          },
          {
            es: 'Tangente paralela a la secante.',
            en: 'Tangent line parallel to the secant line.',
          },
        ],
        [
          { es: 'TVM para f(x) = x² en [1, 3].', en: 'MVT for f(x) = x² on [1, 3].' },
          ['(9−1)/(3−1) = 4; 2c = 4 ⇒ c = 2.'],
          'c = 2',
        ],
        "f'(c) = \\frac{f(b) - f(a)}{b - a}",
        'slope_tangent',
        [
          { es: 'Rolle garantiza si f(a)=f(b):', en: 'Rolle guarantees when f(a)=f(b):' },
          ['f(c)=0', "f'(c)=0", { es: 'f constante', en: 'f is constant' }],
          1,
          { es: 'Tangente horizontal interior.', en: 'An interior horizontal tangent.' },
        ],
        [
          {
            es: '100 km en 1 h implica velocidad instantánea en algún instante de:',
            en: '100 km in 1 h implies an instantaneous speed at some moment of:',
          },
          ['50 km/h', '100 km/h', '200 km/h'],
          1,
          { es: 'Igual a la velocidad media.', en: 'Equal to the average velocity.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t9',
    { es: '2º Bach · Cálculo Integral (EBAU)', en: 'High School · Integral Calculus' },
    {
      es: '9. Integrales Indefinidas, Barrow y Áreas',
      en: '9. Indefinite Integrals, FTC (Barrow) & Areas',
    },
    {
      es: 'Integración por partes, cambio de variable, racionales, regla de Barrow y áreas encerradas.',
      en: 'Integration by parts, u-substitution, partial fractions, definite integrals, and area between curves.',
    },
    'ballistics',
    [
      [
        'bach-m-9-1',
        { es: 'Integración por partes y cambio de variable', en: 'Integration by Parts & U-Substitution' },
        {
          es: 'Descompone productos y composiciones en primitivas inmediatas.',
          en: 'Reduce products and composite functions to standard antiderivatives.',
        },
        [
          {
            es: '∫ u·dv = u·v − ∫ v·du (regla ALPES).',
            en: '∫ u·dv = u·v − ∫ v·du (LIATE priority rule).',
          },
          {
            es: "Cambio t = g(x) ⇒ dt = g'(x)dx.",
            en: "Substitution u = g(x) ⇒ du = g'(x)dx.",
          },
          {
            es: 'Añade siempre + C en indefinidas.',
            en: 'Always include + C for indefinite integrals.',
          },
        ],
        [
          { es: '∫ x·e^x dx por partes.', en: '∫ x·e^x dx by parts.' },
          ['u = x, dv = e^x dx ⇒ x·e^x − ∫ e^x dx = e^x(x−1) + C.'],
          'e^x(x − 1) + C',
        ],
        '\\int u\\,dv = u v - \\int v\\,du',
        'slope_tangent',
        [
          { es: 'En ∫ x·ln(x) dx conviene elegir u =', en: 'In ∫ x·ln(x) dx, best choice is u =' },
          ['x', 'ln(x)', 'dx'],
          1,
          { es: 'Derivar ln(x) da 1/x.', en: 'Differentiating ln(x) simplifies to 1/x.' },
        ],
        [
          '∫ (1/x) dx =',
          ['ln|x| + C', '−1/x² + C', '1 + C'],
          0,
          { es: 'Primitiva del inverso.', en: 'Antiderivative of 1/x.' },
        ],
      ],
      [
        'bach-m-9-2',
        { es: 'Integrales racionales por fracciones simples', en: 'Rational Integrals via Partial Fractions' },
        {
          es: 'Divide P(x)/Q(x) en sumas de logaritmos y arcotangentes.',
          en: 'Split P(x)/Q(x) into sums of logarithmic and arctangent terms.',
        },
        [
          {
            es: 'Si gr(P) ≥ gr(Q) divide primero.',
            en: 'If deg(P) ≥ deg(Q), perform polynomial long division first.',
          },
          {
            es: 'Factoriza Q(x) en factores lineales y cuadráticos.',
            en: 'Factor Q(x) into linear and irreducible quadratic factors.',
          },
          '∫ A/(x−r) dx = A·ln|x−r|.',
        ],
        [
          '∫ 1/(x² − 1) dx.',
          ['½/(x−1) − ½/(x+1) ⇒ ½ ln|(x−1)/(x+1)| + C.'],
          '½ ln|(x−1)/(x+1)| + C',
        ],
        '\\frac{P(x)}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}',
        'slope_tangent',
        [
          {
            es: 'Si grado(P) > grado(Q) primero debes:',
            en: 'If deg(P) > deg(Q), first you must:',
          },
          [
            { es: 'Dividir P entre Q', en: 'Divide P by Q' },
            { es: 'Aplicar partes', en: 'Use integration by parts' },
            { es: 'Igualar a 0', en: 'Set equal to 0' },
          ],
          0,
          { es: 'Exige fracción propia.', en: 'Partial fractions require a proper fraction.' },
        ],
        [
          '∫ 1/(1+x²) dx =',
          ['ln(1+x²)+C', 'arctan(x)+C', { es: 'arcsen(x)+C', en: 'arcsin(x)+C' }],
          1,
          { es: 'Derivada de arctan(x).', en: 'Derivative of arctan(x).' },
        ],
      ],
      [
        'bach-m-9-3',
        { es: 'Regla de Barrow y área entre curvas', en: 'Definite Integrals & Area Between Curves' },
        {
          es: 'Evalúa áreas exactas integrando la diferencia superior menos inferior.',
          en: 'Compute exact areas by integrating upper curve minus lower curve.',
        },
        [
          '∫_a^b f(x) dx = F(b) − F(a).',
          {
            es: 'Halla cortes f(x) = g(x) para fijar límites.',
            en: 'Solve f(x) = g(x) to determine the integration limits.',
          },
          {
            es: 'Área = ∫_a^b |f(x) − g(x)| dx.',
            en: 'Area = ∫_a^b |f(x) − g(x)| dx.',
          },
        ],
        [
          { es: 'Área entre y = x² e y = x.', en: 'Area between y = x² and y = x.' },
          [
            {
              es: 'Cortes 0 y 1: ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 u².',
              en: 'Intersections 0 and 1: ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 u².',
            },
          ],
          '1/6 u²',
        ],
        {
          es: '\\text{Área} = \\int_a^b |f(x) - g(x)|\\,dx',
          en: '\\text{Area} = \\int_a^b |f(x) - g(x)|\\,dx',
        },
        'slope_tangent',
        [
          { es: '∫₀² 3x² dx vale:', en: '∫₀² 3x² dx equals:' },
          ['4', '8', '12'],
          1,
          '[x³]₀² = 8.',
        ],
        [
          {
            es: 'Si f cruza el eje X dentro de [a,b], para el área debes:',
            en: 'If f crosses the x-axis inside [a, b], to find area you must:',
          },
          [
            { es: 'Integrar directo', en: 'Integrate directly' },
            { es: 'Partir en la raíz y sumar valores absolutos', en: 'Split at the root and sum absolute values' },
            { es: 'Multiplicar por 2', en: 'Multiply by 2' },
          ],
          1,
          { es: 'Evita cancelación de signos.', en: 'Prevents signed areas from canceling out.' },
        ],
      ],
    ],
  ],
  [
    'bach-m-t10',
    { es: '2º Bach · Probabilidad (EBAU)', en: 'High School · Probability' },
    {
      es: '10. Probabilidad, Bayes, Binomial y Normal',
      en: '10. Probability, Bayes, Binomial & Normal Distributions',
    },
    {
      es: 'Probabilidad condicionada, probabilidad total, Bayes, Binomial B(n,p) y Normal N(μ,σ).',
      en: 'Conditional probability, law of total probability, Bayes’ theorem, Binomial B(n,p), and Normal N(μ,σ).',
    },
    'quiz',
    [
      [
        'bach-m-10-1',
        { es: 'Probabilidad total y Teorema de Bayes', en: 'Total Probability & Bayes’ Theorem' },
        {
          es: 'Actualiza probabilidades a posteriori combinando causas y efectos en árbol.',
          en: 'Update posterior probabilities combining causes and outcomes via tree diagrams.',
        },
        [
          'P(A|B) = P(A∩B)/P(B).',
          'P(B) = ∑ P(A_i)·P(B|A_i).',
          'Bayes: P(A_i|B) = P(A_i)·P(B|A_i) / P(B).',
        ],
        [
          {
            es: 'Fábricas 60%/40% con 2%/5% defectos. P(D):',
            en: 'Factories supply 60%/40% with 2%/5% defect rates. Find P(D):',
          },
          ['0.60·0.02 + 0.40·0.05 = 0.032.'],
          'P(D) = 3.2%',
        ],
        'P(A_i|B) = \\frac{P(A_i)P(B|A_i)}{\\sum_j P(A_j)P(B|A_j)}',
        'fraction_visual',
        [
          { es: 'A y B independientes ⇔', en: 'A and B are independent ⇔' },
          ['P(A∩B)=0', 'P(A∩B)=P(A)P(B)', 'P(A∪B)=1'],
          1,
          { es: 'No se condicionan mutuamente.', en: 'Neither alters the other’s probability.' },
        ],
        [
          { es: 'Bayes calcula:', en: 'Bayes’ theorem computes:' },
          [
            { es: 'P(Causa|Efecto)', en: 'P(Cause|Effect)' },
            { es: 'Integrales', en: 'Integrals' },
            { es: 'Vectores', en: 'Vectors' },
          ],
          0,
          { es: 'Invierte el sentido del árbol.', en: 'Reverses the conditioning direction in the tree.' },
        ],
      ],
      [
        'bach-m-10-2',
        { es: 'Distribución Binomial B(n, p)', en: 'Binomial Distribution B(n, p)' },
        {
          es: 'Cuenta éxitos en n ensayos independientes con probabilidad p.',
          en: 'Counts successes in n independent trials with success probability p.',
        },
        [
          'P(X=k) = C(n,k)·p^k·(1−p)^(n−k).',
          'μ = n·p; σ = √(n·p·q).',
          'P(X ≥ 1) = 1 − P(X = 0).',
        ],
        [
          {
            es: '4 lanzamientos de moneda: P(3 caras).',
            en: '4 fair coin tosses: find P(3 heads).',
          },
          ['C(4,3)·0.5⁴ = 4/16 = 0.25.'],
          '0.25',
        ],
        'P(X=k) = \\binom{n}{k} p^k q^{n-k} \\; ; \\; \\mu = np',
        'fraction_visual',
        [
          { es: 'Media de B(10, 0.3):', en: 'Mean of B(10, 0.3):' },
          ['0.3', '3', '7'],
          1,
          '10 × 0.3 = 3.',
        ],
        [
          { es: 'P(X ≥ 1) equivale a:', en: 'P(X ≥ 1) equals:' },
          ['P(X=1)', '1 − P(X=0)', 'np'],
          1,
          { es: 'Complementario de ningún éxito.', en: 'Complement of zero successes.' },
        ],
      ],
      [
        'bach-m-10-3',
        {
          es: 'Distribución Normal N(μ, σ) y tipificación',
          en: 'Normal Distribution N(μ, σ) & Z-Scores',
        },
        {
          es: 'Transforma cualquier campana gaussiana a la tabla estándar Z ~ N(0, 1).',
          en: 'Standardize any Gaussian bell curve to the standard normal Z ~ N(0, 1).',
        },
        [
          'Z = (X − μ)/σ.',
          'P(Z ≤ −a) = 1 − P(Z ≤ a).',
          {
            es: 'Regla 68-95-99.7 alrededor de μ.',
            en: 'Empirical 68–95–99.7 rule around μ.',
          },
        ],
        [
          { es: 'X ~ N(100, 15), tipifica x = 130.', en: 'X ~ N(100, 15), standardize x = 130.' },
          ['Z = (130 − 100)/15 = 2.0 (97.72%).'],
          'Z = 2.0',
        ],
        'Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)',
        'fraction_visual',
        [
          { es: 'P(Z ≤ 0) en N(0,1):', en: 'P(Z ≤ 0) in N(0, 1):' },
          ['0', '0.5', '1'],
          1,
          { es: 'Simetría respecto a la media 0.', en: 'Symmetry around mean 0.' },
        ],
        [
          { es: 'Tipificación de 65 en N(50, 10):', en: 'Z-score of 65 in N(50, 10):' },
          ['1.5', '6.5', '15'],
          0,
          '(65−50)/10 = 1.5.',
        ],
      ],
    ],
  ],
];
