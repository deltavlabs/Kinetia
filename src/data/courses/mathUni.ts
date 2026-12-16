import type { TopicTuple } from '../syllabusBuilder';

export const MATH_UNI: TopicTuple[] = [
  [
    'uni-m-01',
    { es: 'Cálculo I', en: 'Calculus I' },
    {
      es: 'Tema 1: Límites, Continuidad y Cálculo Diferencial',
      en: 'Topic 1: Limits, Continuity & Differential Calculus',
    },
    {
      es: 'Definición formal ε-δ, derivabilidad, teorema del valor medio y desarrollos de Taylor.',
      en: 'Formal ε-δ definition, differentiability, mean value theorem, and Taylor expansions.',
    },
    'vectors',
    [
      [
        'uni-m-01-1',
        {
          es: 'Definición ε-δ y Teoremas de Continuidad',
          en: 'ε-δ Definition & Continuity Theorems',
        },
        {
          es: 'Caracterización rigurosa del límite y teoremas de Bolzano y Weierstrass en compactos.',
          en: 'Rigorous limit characterization and the Bolzano and Weierstrass theorems on compact sets.',
        },
        [
          {
            es: 'lim(x→a) f(x) = L ⇔ ∀ε > 0 ∃δ > 0 : 0 < |x−a| < δ ⇒ |f(x)−L| < ε.',
            en: 'lim(x→a) f(x) = L ⇔ ∀ε > 0 ∃δ > 0 : 0 < |x−a| < δ ⇒ |f(x)−L| < ε.',
          },
          {
            es: 'Toda función continua en [a,b] alcanza máximo y mínimo absolutos (Weierstrass).',
            en: 'Every continuous function on [a,b] attains an absolute maximum and minimum (Extreme Value Theorem).',
          },
          {
            es: 'Si f(a)·f(b) < 0 y f es continua en [a,b], existe c ∈ (a,b) con f(c) = 0 (Bolzano).',
            en: 'If f(a)·f(b) < 0 and f is continuous on [a,b], there exists c ∈ (a,b) with f(c) = 0 (Bolzano).',
          },
        ],
        [
          {
            es: 'Demuestra que x³ + x − 1 = 0 tiene al menos una raíz en [0, 1].',
            en: 'Prove that x³ + x − 1 = 0 has at least one root in [0, 1].',
          },
          [
            {
              es: 'f(x) = x³ + x − 1 es polinómica ⇒ continua en [0,1].',
              en: 'f(x) = x³ + x − 1 is a polynomial ⇒ continuous on [0,1].',
            },
            {
              es: 'f(0) = −1 < 0 y f(1) = +1 > 0.',
              en: 'f(0) = −1 < 0 and f(1) = +1 > 0.',
            },
            {
              es: 'Por el Teorema de Bolzano, ∃ c ∈ (0,1) tal que f(c) = 0.',
              en: 'By Bolzano’s Theorem, ∃ c ∈ (0,1) such that f(c) = 0.',
            },
          ],
          {
            es: 'Existe al menos una raíz real c ∈ (0, 1)',
            en: 'At least one real root c ∈ (0, 1) exists',
          },
        ],
        {
          es: '\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : 0 < |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon',
          en: '\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : 0 < |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon',
        },
        'slope_tangent',
        [
          {
            es: 'Si f es continua en [a, b], Weierstrass garantiza:',
            en: 'If f is continuous on [a, b], Weierstrass’s Extreme Value Theorem guarantees:',
          },
          [
            { es: 'Que es derivable en (a, b)', en: 'That it is differentiable on (a, b)' },
            { es: 'Existencia de máximo y mínimo absolutos', en: 'Existence of absolute maximum and minimum' },
            { es: 'Que f(a) = f(b)', en: 'That f(a) = f(b)' },
          ],
          1,
          {
            es: 'Una función continua sobre un compacto [a, b] está acotada y alcanza extremos.',
            en: 'A continuous function on a compact interval [a, b] is bounded and attains extrema.',
          },
        ],
        [
          {
            es: 'La raíz de f(x) = x³ + x − 1 es única en ℝ porque:',
            en: 'The root of f(x) = x³ + x − 1 is unique in ℝ because:',
          },
          [
            { es: 'f′(x) = 3x² + 1 > 0 ∀x ∈ ℝ', en: 'f′(x) = 3x² + 1 > 0 ∀x ∈ ℝ' },
            { es: 'f(0) = −1', en: 'f(0) = −1' },
            { es: 'f es par', en: 'f is even' },
          ],
          0,
          {
            es: 'Al ser estrictamente creciente, solo puede cortar al eje X una vez.',
            en: 'Since it is strictly increasing, it can cross the x-axis only once.',
          },
        ],
      ],
      [
        'uni-m-01-2',
        {
          es: 'Teoremas de Rolle, Lagrange y L’Hôpital',
          en: 'Rolle’s, Lagrange’s & L’Hôpital’s Theorems',
        },
        {
          es: 'Relación entre variación media y derivada instantánea; resolución de indeterminaciones.',
          en: 'Relationship between average rate of change and instantaneous derivative; resolving indeterminate forms.',
        },
        [
          {
            es: 'Lagrange (TVM): ∃ c ∈ (a,b) tal que f′(c) = [f(b) − f(a)] / (b − a).',
            en: 'Lagrange (MVT): ∃ c ∈ (a,b) such that f′(c) = [f(b) − f(a)] / (b − a).',
          },
          {
            es: 'Rolle es el caso particular f(a) = f(b) ⇒ ∃ c con f′(c) = 0.',
            en: 'Rolle’s theorem is the special case f(a) = f(b) ⇒ ∃ c with f′(c) = 0.',
          },
          {
            es: 'L’Hôpital resuelve 0/0 e ∞/∞ derivando numerador y denominador.',
            en: 'L’Hôpital’s rule resolves 0/0 and ∞/∞ by differentiating numerator and denominator.',
          },
        ],
        [
          {
            es: 'Calcula lim(x→0) (eˣ − 1 − x) / x².',
            en: 'Compute lim(x→0) (eˣ − 1 − x) / x².',
          },
          [
            {
              es: 'Indeterminación 0/0. Aplicamos L’Hôpital: lim (eˣ − 1)/(2x).',
              en: '0/0 indeterminate form. Apply L’Hôpital: lim (eˣ − 1)/(2x).',
            },
            {
              es: 'Persiste 0/0. Aplicamos de nuevo: lim eˣ / 2.',
              en: 'Still 0/0. Apply again: lim eˣ / 2.',
            },
            {
              es: 'Sustituimos x = 0: 1/2.',
              en: 'Substitute x = 0: 1/2.',
            },
          ],
          { es: 'L = 1/2', en: 'L = 1/2' },
        ],
        {
          es: "f'(c) = \\frac{f(b) - f(a)}{b - a}",
          en: "f'(c) = \\frac{f(b) - f(a)}{b - a}",
        },
        'slope_tangent',
        [
          {
            es: 'lim(x→0) (1 − cos x) / x² vale:',
            en: 'lim(x→0) (1 − cos x) / x² equals:',
          },
          [{ es: '0', en: '0' }, { es: '1/2', en: '1/2' }, { es: '1', en: '1' }],
          1,
          {
            es: 'Por L’Hôpital dos veces: sin(x)/(2x) → cos(x)/2 → 1/2.',
            en: 'Applying L’Hôpital twice: sin(x)/(2x) → cos(x)/2 → 1/2.',
          },
        ],
        [
          {
            es: 'Para aplicar el Teorema de Lagrange en [a,b] se requiere:',
            en: 'To apply Lagrange’s Mean Value Theorem on [a,b], we require:',
          },
          [
            {
              es: 'Continuidad en [a,b] y derivabilidad en (a,b)',
              en: 'Continuity on [a,b] and differentiability on (a,b)',
            },
            { es: 'Solo continuidad en (a,b)', en: 'Only continuity on (a,b)' },
            { es: 'Que f(a) = 0', en: 'That f(a) = 0' },
          ],
          0,
          {
            es: 'Son las dos hipótesis exactas del TVM.',
            en: 'Those are the exact two hypotheses of the MVT.',
          },
        ],
      ],
      [
        'uni-m-01-3',
        {
          es: 'Polinomios de Taylor y Resto de Lagrange',
          en: 'Taylor Polynomials & Lagrange Remainder',
        },
        {
          es: 'Aproximación polinómica local de funciones Cⁿ con cota exacta del error.',
          en: 'Local polynomial approximation of Cⁿ functions with an exact error bound.',
        },
        [
          {
            es: 'Pₙ(x) = ∑(k=0..n) [f⁽ᵏ⁾(a) / k!] · (x − a)ᵏ.',
            en: 'Pₙ(x) = ∑(k=0..n) [f⁽ᵏ⁾(a) / k!] · (x − a)ᵏ.',
          },
          {
            es: 'El resto de Lagrange es Rₙ(x) = [f⁽ⁿ⁺¹⁾(ξ)/(n+1)!]·(x−a)ⁿ⁺¹.',
            en: 'The Lagrange remainder is Rₙ(x) = [f⁽ⁿ⁺¹⁾(ξ)/(n+1)!]·(x−a)ⁿ⁺¹.',
          },
          {
            es: 'Permite calcular límites difíciles, integrales aproximadas y linealizaciones en ingeniería.',
            en: 'Used to evaluate tough limits, approximate integrals, and linearize engineering models.',
          },
        ],
        [
          {
            es: 'Escribe el polinomio de Maclaurin de grado 3 de sin(x).',
            en: 'Write the degree-3 Maclaurin polynomial for sin(x).',
          },
          [
            {
              es: 'f(0)=0, f′(0)=1, f″(0)=0, f‴(0)=−1.',
              en: 'f(0)=0, f′(0)=1, f″(0)=0, f‴(0)=−1.',
            },
            {
              es: 'Sustituimos en ∑ f⁽ᵏ⁾(0)xᵏ/k!.',
              en: 'Substitute into ∑ f⁽ᵏ⁾(0)xᵏ/k!.',
            },
            {
              es: 'P₃(x) = x − x³/6.',
              en: 'P₃(x) = x − x³/6.',
            },
          ],
          {
            es: 'sin(x) = x − x³/3! + O(x⁵)',
            en: 'sin(x) = x − x³/3! + O(x⁵)',
          },
        ],
        {
          es: 'f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x)',
          en: 'f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x)',
        },
        'slope_tangent',
        [
          {
            es: 'El desarrollo de Maclaurin de eˣ hasta orden 2 es:',
            en: 'The Maclaurin expansion of eˣ up to order 2 is:',
          },
          [
            { es: '1 + x + x²/2', en: '1 + x + x²/2' },
            { es: '1 − x + x²/2', en: '1 − x + x²/2' },
            { es: 'x + x²/2', en: 'x + x²/2' },
          ],
          0,
          {
            es: 'Todas las derivadas de eˣ en 0 valen 1.',
            en: 'All derivatives of eˣ at 0 equal 1.',
          },
        ],
        [
          {
            es: 'Para ángulos pequeños, sin(θ) ≈ θ comete un error del orden de:',
            en: 'For small angles, sin(θ) ≈ θ incurs an error of the order of:',
          },
          [
            { es: 'θ', en: 'θ' },
            { es: 'θ²', en: 'θ²' },
            { es: 'θ³/6', en: 'θ³/6' },
          ],
          2,
          {
            es: 'El primer término omitido en la serie impar de sin(θ) es −θ³/6.',
            en: 'The first omitted term in the odd series of sin(θ) is −θ³/6.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-02',
    { es: 'Cálculo I', en: 'Calculus I' },
    {
      es: 'Tema 2: Cálculo Integral, Impropias y Series',
      en: 'Topic 2: Integral Calculus, Improper Integrals & Series',
    },
    {
      es: 'Integral de Riemann, técnicas de integración, integrales impropias y criterios de convergencia de series.',
      en: 'Riemann integration, integration techniques, improper integrals, and series convergence tests.',
    },
    'vectors',
    [
      [
        'uni-m-02-1',
        {
          es: 'Teorema Fundamental e Integración Avanzada',
          en: 'Fundamental Theorem & Advanced Integration',
        },
        {
          es: 'Sustitución trigonométrica, fracciones simples e integración por partes recurrente.',
          en: 'Trigonometric substitution, partial fractions, and repeated integration by parts.',
        },
        [
          {
            es: 'd/dx ∫ₐˣ f(t)dt = f(x) para f continua (Primer Teorema Fundamental).',
            en: 'd/dx ∫ₐˣ f(t)dt = f(x) for continuous f (First Fundamental Theorem).',
          },
          {
            es: 'Regla de Barrow: ∫ₐᵇ f(x)dx = F(b) − F(a).',
            en: 'Evaluation Theorem: ∫ₐᵇ f(x)dx = F(b) − F(a).',
          },
          {
            es: 'Funciones racionales P(x)/Q(x) se descomponen en fracciones simples según raíces de Q.',
            en: 'Rational functions P(x)/Q(x) decompose into partial fractions based on the roots of Q.',
          },
        ],
        [
          {
            es: 'Calcula ∫₀^(π/2) cos(x)·e^(sin x) dx.',
            en: 'Evaluate ∫₀^(π/2) cos(x)·e^(sin x) dx.',
          },
          [
            {
              es: 'Cambio u = sin(x) ⇒ du = cos(x)dx.',
              en: 'Substitute u = sin(x) ⇒ du = cos(x)dx.',
            },
            {
              es: 'Límites: x=0 ⇒ u=0; x=π/2 ⇒ u=1.',
              en: 'Limits: x=0 ⇒ u=0; x=π/2 ⇒ u=1.',
            },
            {
              es: '∫₀¹ eᵘ du = e¹ − e⁰ = e − 1.',
              en: '∫₀¹ eᵘ du = e¹ − e⁰ = e − 1.',
            },
          ],
          { es: 'e − 1 ≈ 1,718', en: 'e − 1 ≈ 1.718' },
        ],
        {
          es: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)',
          en: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)',
        },
        'slope_tangent',
        [
          {
            es: '¿Cuánto vale d/dx ∫₁^(x²) cos(t) dt?',
            en: 'What is d/dx ∫₁^(x²) cos(t) dt?',
          },
          [
            { es: 'cos(x²)', en: 'cos(x²)' },
            { es: '2x·cos(x²)', en: '2x·cos(x²)' },
            { es: 'sin(x²)', en: 'sin(x²)' },
          ],
          1,
          {
            es: 'Por el TFC y la regla de la cadena: f(g(x))·g′(x) = 2x·cos(x²).',
            en: 'By the FTC and chain rule: f(g(x))·g′(x) = 2x·cos(x²).',
          },
        ],
        [
          {
            es: '¿Qué técnica resuelve ∫ ln(x) dx?',
            en: 'Which technique solves ∫ ln(x) dx?',
          },
          [
            {
              es: 'Integración por partes (u = ln x, dv = dx)',
              en: 'Integration by parts (u = ln x, dv = dx)',
            },
            { es: 'Fracciones simples', en: 'Partial fractions' },
            { es: 'Sustitución u = x²', en: 'Substitution u = x²' },
          ],
          0,
          {
            es: '∫ ln(x)dx = x·ln(x) − x + C.',
            en: '∫ ln(x)dx = x·ln(x) − x + C.',
          },
        ],
      ],
      [
        'uni-m-02-2',
        {
          es: 'Integrales Impropias y Función Gamma',
          en: 'Improper Integrals & Gamma Function',
        },
        {
          es: 'Integración en intervalos infinitos o con asíntotas verticales; criterios de comparación.',
          en: 'Integration over infinite intervals or vertical asymptotes; comparison tests.',
        },
        [
          {
            es: '∫₁^∞ (1/xᵖ) dx converge si y solo si p > 1.',
            en: '∫₁^∞ (1/xᵖ) dx converges if and only if p > 1.',
          },
          {
            es: '∫₀¹ (1/xᵖ) dx converge si y solo si p < 1.',
            en: '∫₀¹ (1/xᵖ) dx converges if and only if p < 1.',
          },
          {
            es: 'La función Gamma Γ(z) = ∫₀^∞ t^(z−1)e^(−t) dt generaliza el factorial: Γ(n+1) = n!.',
            en: 'The Gamma function Γ(z) = ∫₀^∞ t^(z−1)e^(−t) dt extends the factorial: Γ(n+1) = n!.',
          },
        ],
        [
          {
            es: 'Evalúa ∫₀^∞ e^(−3x) dx.',
            en: 'Evaluate ∫₀^∞ e^(−3x) dx.',
          },
          [
            {
              es: 'lim(b→∞) [−(1/3)e^(−3x)]₀ᵇ.',
              en: 'lim(b→∞) [−(1/3)e^(−3x)]₀ᵇ.',
            },
            {
              es: 'Como lim(b→∞) e^(−3b) = 0, queda 0 − (−1/3).',
              en: 'Since lim(b→∞) e^(−3b) = 0, we get 0 − (−1/3).',
            },
          ],
          { es: '1/3 (convergente)', en: '1/3 (convergent)' },
        ],
        {
          es: '\\int_{1}^{\\infty} \\frac{dx}{x^p} < \\infty \\iff p > 1',
          en: '\\int_{1}^{\\infty} \\frac{dx}{x^p} < \\infty \\iff p > 1',
        },
        'slope_tangent',
        [
          {
            es: '¿Cuál de estas integrales impropias converge?',
            en: 'Which of these improper integrals converges?',
          },
          [
            { es: '∫₁^∞ (1/x) dx', en: '∫₁^∞ (1/x) dx' },
            { es: '∫₁^∞ (1/x²) dx', en: '∫₁^∞ (1/x²) dx' },
            { es: '∫₁^∞ (1/√x) dx', en: '∫₁^∞ (1/√x) dx' },
          ],
          1,
          {
            es: 'Solo p = 2 cumple p > 1.',
            en: 'Only p = 2 satisfies p > 1.',
          },
        ],
        [
          {
            es: '¿Cuánto vale Γ(5)?',
            en: 'What is Γ(5)?',
          },
          [{ es: '24', en: '24' }, { es: '120', en: '120' }, { es: '5', en: '5' }],
          0,
          {
            es: 'Γ(n+1) = n!, por tanto Γ(5) = 4! = 24.',
            en: 'Γ(n+1) = n!, so Γ(5) = 4! = 24.',
          },
        ],
      ],
      [
        'uni-m-02-3',
        {
          es: 'Series Numéricas y de Potencias',
          en: 'Infinite Series & Power Series',
        },
        {
          es: 'Criterios del cociente (D’Alembert), raíz (Cauchy), integral y radio de convergencia.',
          en: 'Ratio test (D’Alembert), root test (Cauchy), integral test, and radius of convergence.',
        },
        [
          {
            es: 'Condición necesaria: si ∑ aₙ converge, entonces lim aₙ = 0 (el recíproco es falso: ∑ 1/n diverge).',
            en: 'Necessary condition: if ∑ aₙ converges, then lim aₙ = 0 (the converse is false: ∑ 1/n diverges).',
          },
          {
            es: 'Criterio de D’Alembert: L = lim |aₙ₊₁/aₙ|; converge si L < 1, diverge si L > 1.',
            en: 'Ratio test: L = lim |aₙ₊₁/aₙ|; converges if L < 1, diverges if L > 1.',
          },
          {
            es: 'Serie geométrica ∑ rⁿ = 1/(1−r) para |r| < 1.',
            en: 'Geometric series ∑ rⁿ = 1/(1−r) for |r| < 1.',
          },
        ],
        [
          {
            es: 'Halla el radio de convergencia de ∑(n=0..∞) xⁿ / n!.',
            en: 'Find the radius of convergence of ∑(n=0..∞) xⁿ / n!.',
          },
          [
            {
              es: '|aₙ₊₁/aₙ| = |x| / (n+1).',
              en: '|aₙ₊₁/aₙ| = |x| / (n+1).',
            },
            {
              es: 'Cuando n → ∞, el límite es 0 < 1 para todo x ∈ ℝ.',
              en: 'As n → ∞, the limit is 0 < 1 for all x ∈ ℝ.',
            },
          ],
          { es: 'R = ∞ (converge en todo ℝ)', en: 'R = ∞ (converges on all ℝ)' },
        ],
        {
          es: 'R = \\lim_{n\\to\\infty} \\left|\\frac{c_n}{c_{n+1}}\\right| \\;;\\; \\sum_{n=0}^{\\infty} r^n = \\frac{1}{1 - r} \\; (|r| < 1)',
          en: 'R = \\lim_{n\\to\\infty} \\left|\\frac{c_n}{c_{n+1}}\\right| \\;;\\; \\sum_{n=0}^{\\infty} r^n = \\frac{1}{1 - r} \\; (|r| < 1)',
        },
        'fraction_visual',
        [
          {
            es: 'La serie armónica ∑(n=1..∞) 1/n es:',
            en: 'The harmonic series ∑(n=1..∞) 1/n is:',
          },
          [
            { es: 'Convergente a π²/6', en: 'Convergent to π²/6' },
            { es: 'Divergente', en: 'Divergent' },
            { es: 'Convergente a 2', en: 'Convergent to 2' },
          ],
          1,
          {
            es: 'Es una p-serie con p = 1 ≤ 1, por lo que diverge.',
            en: 'It is a p-series with p = 1 ≤ 1, so it diverges.',
          },
        ],
        [
          {
            es: 'La suma de ∑(n=0..∞) (1/3)ⁿ vale:',
            en: 'The sum of ∑(n=0..∞) (1/3)ⁿ equals:',
          },
          [{ es: '3/2', en: '3/2' }, { es: '1/2', en: '1/2' }, { es: '3', en: '3' }],
          0,
          {
            es: '1 / (1 − 1/3) = 1 / (2/3) = 3/2.',
            en: '1 / (1 − 1/3) = 1 / (2/3) = 3/2.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-03',
    { es: 'Cálculo II', en: 'Calculus II' },
    {
      es: 'Tema 3: Cálculo Multivariable y Campos Vectoriales',
      en: 'Topic 3: Multivariable Calculus & Vector Fields',
    },
    {
      es: 'Derivadas parciales, gradiente, integrales múltiples y teoremas de Green, Stokes y Gauss.',
      en: 'Partial derivatives, gradient, multiple integrals, and Green’s, Stokes’, and Gauss’s theorems.',
    },
    'vectors',
    [
      [
        'uni-m-03-1',
        {
          es: 'Gradiente, Derivada Direccional y Jacobiana',
          en: 'Gradient, Directional Derivative & Jacobian',
        },
        {
          es: 'Diferenciabilidad en ℝⁿ, dirección de máximo crecimiento y plano tangente.',
          en: 'Differentiability in ℝⁿ, direction of steepest ascent, and tangent plane.',
        },
        [
          {
            es: 'El gradiente ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z) apunta en la dirección de máximo crecimiento.',
            en: 'The gradient ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z) points in the direction of steepest ascent.',
          },
          {
            es: 'La derivada direccional según vector unitario u es Dᵤf = ∇f · u.',
            en: 'The directional derivative along unit vector u is Dᵤf = ∇f · u.',
          },
          {
            es: 'Los extremos relativos requieren ∇f = 0 y clasificación mediante el Hessiano H.',
            en: 'Local extrema require ∇f = 0 and classification via the Hessian matrix H.',
          },
        ],
        [
          {
            es: 'Calcula ∇f(1, 2) para f(x, y) = x²y + 3y².',
            en: 'Compute ∇f(1, 2) for f(x, y) = x²y + 3y².',
          },
          [
            {
              es: '∂f/∂x = 2xy ⇒ en (1,2) vale 4.',
              en: '∂f/∂x = 2xy ⇒ at (1,2) it equals 4.',
            },
            {
              es: '∂f/∂y = x² + 6y ⇒ en (1,2) vale 1 + 12 = 13.',
              en: '∂f/∂y = x² + 6y ⇒ at (1,2) it equals 1 + 12 = 13.',
            },
          ],
          { es: '∇f(1, 2) = (4, 13)', en: '∇f(1, 2) = (4, 13)' },
        ],
        {
          es: 'D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} \\;;\\; \\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z}\\right)',
          en: 'D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} \\;;\\; \\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z}\\right)',
        },
        'vector_sum',
        [
          {
            es: '¿Qué ángulo forma ∇f con una curva de nivel f(x,y) = k?',
            en: 'What angle does ∇f make with a level curve f(x,y) = k?',
          },
          [
            { es: '0° (paralelo)', en: '0° (parallel)' },
            { es: '45°', en: '45°' },
            { es: '90° (perpendicular)', en: '90° (perpendicular)' },
          ],
          2,
          {
            es: 'El gradiente es siempre ortogonal a las curvas/superficies de nivel.',
            en: 'The gradient is always orthogonal to level curves and level surfaces.',
          },
        ],
        [
          {
            es: 'Si det(H) > 0 y fₓₓ > 0 en un punto crítico, este es un:',
            en: 'If det(H) > 0 and fₓₓ > 0 at a critical point, it is a:',
          },
          [
            { es: 'Mínimo local', en: 'Local minimum' },
            { es: 'Máximo local', en: 'Local maximum' },
            { es: 'Punto de silla', en: 'Saddle point' },
          ],
          0,
          {
            es: 'Hessiano definido positivo implica mínimo local estricto.',
            en: 'A positive-definite Hessian implies a strict local minimum.',
          },
        ],
      ],
      [
        'uni-m-03-2',
        {
          es: 'Integrales Dobles, Triples y Cambio de Coordenadas',
          en: 'Double, Triple Integrals & Change of Coordinates',
        },
        {
          es: 'Teorema de Fubini y jacobianos en coordenadas polares, cilíndricas y esféricas.',
          en: 'Fubini’s theorem and Jacobians in polar, cylindrical, and spherical coordinates.',
        },
        [
          {
            es: 'En polares: x = r·cosθ, y = r·sinθ, con dA = r dr dθ.',
            en: 'In polar: x = r·cosθ, y = r·sinθ, with dA = r dr dθ.',
          },
          {
            es: 'En cilíndricas: dV = r dr dθ dz.',
            en: 'In cylindrical: dV = r dr dθ dz.',
          },
          {
            es: 'En esféricas: dV = ρ²·sinφ dρ dφ dθ.',
            en: 'In spherical: dV = ρ²·sinφ dρ dφ dθ.',
          },
        ],
        [
          {
            es: 'Calcula ∬_D (x² + y²) dA sobre el disco D: x² + y² ≤ 4.',
            en: 'Evaluate ∬_D (x² + y²) dA over the disk D: x² + y² ≤ 4.',
          },
          [
            {
              es: 'En polares: r ∈ [0,2], θ ∈ [0,2π], integrando = r² · (r dr dθ) = r³ dr dθ.',
              en: 'In polar: r ∈ [0,2], θ ∈ [0,2π], integrand = r² · (r dr dθ) = r³ dr dθ.',
            },
            {
              es: '∫₀^(2π) dθ · ∫₀² r³ dr = 2π · [r⁴/4]₀² = 2π · 4 = 8π.',
              en: '∫₀^(2π) dθ · ∫₀² r³ dr = 2π · [r⁴/4]₀² = 2π · 4 = 8π.',
            },
          ],
          { es: '8π', en: '8π' },
        ],
        {
          es: '\\iint f(x,y)\\,dx\\,dy = \\iint f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta',
          en: '\\iint f(x,y)\\,dx\\,dy = \\iint f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta',
        },
        'matrix_scale',
        [
          {
            es: 'El jacobiano de paso a coordenadas polares es:',
            en: 'The Jacobian determinant for polar coordinates is:',
          },
          [{ es: 'r', en: 'r' }, { es: 'r²', en: 'r²' }, { es: '1/r', en: '1/r' }],
          0,
          {
            es: 'det(∂(x,y)/∂(r,θ)) = r(cos²θ + sin²θ) = r.',
            en: 'det(∂(x,y)/∂(r,θ)) = r(cos²θ + sin²θ) = r.',
          },
        ],
        [
          {
            es: 'En coordenadas esféricas, el elemento de volumen dV es:',
            en: 'In spherical coordinates, the volume element dV is:',
          },
          [
            { es: 'ρ dρ dφ dθ', en: 'ρ dρ dφ dθ' },
            { es: 'ρ² sinφ dρ dφ dθ', en: 'ρ² sinφ dρ dφ dθ' },
            { es: 'ρ cosφ dρ dφ dθ', en: 'ρ cosφ dρ dφ dθ' },
          ],
          1,
          {
            es: 'El factor jacobiano esférico es ρ² sinφ.',
            en: 'The spherical Jacobian factor is ρ² sinφ.',
          },
        ],
      ],
      [
        'uni-m-03-3',
        {
          es: 'Teoremas de Green, Stokes y Divergencia (Gauss)',
          en: 'Green’s, Stokes’ & Divergence (Gauss) Theorems',
        },
        {
          es: 'Unificación del cálculo vectorial en curvas, superficies y volúmenes.',
          en: 'Unifying vector calculus across curves, surfaces, and volumes.',
        },
        [
          {
            es: 'Green (2D): ∮_C (P dx + Q dy) = ∬_D (∂Q/∂x − ∂P/∂y) dA.',
            en: 'Green (2D): ∮_C (P dx + Q dy) = ∬_D (∂Q/∂x − ∂P/∂y) dA.',
          },
          {
            es: 'Stokes (3D): ∮_C F·dr = ∬_S (∇ × F)·dS.',
            en: 'Stokes (3D): ∮_C F·dr = ∬_S (∇ × F)·dS.',
          },
          {
            es: 'Gauss (Divergencia): ∯_∂V F·dS = ∭_V (∇ · F) dV.',
            en: 'Gauss (Divergence): ∯_∂V F·dS = ∭_V (∇ · F) dV.',
          },
        ],
        [
          {
            es: 'Calcula el flujo de F = (x, y, z) saliente de una esfera de radio R.',
            en: 'Compute the outward flux of F = (x, y, z) across a sphere of radius R.',
          },
          [
            {
              es: 'Divergencia: ∇·F = ∂x/∂x + ∂y/∂y + ∂z/∂z = 3.',
              en: 'Divergence: ∇·F = ∂x/∂x + ∂y/∂y + ∂z/∂z = 3.',
            },
            {
              es: 'Por Gauss: Φ = ∭_V 3 dV = 3 · (4/3)πR³ = 4πR³.',
              en: 'By Gauss’s theorem: Φ = ∭_V 3 dV = 3 · (4/3)πR³ = 4πR³.',
            },
          ],
          { es: 'Φ = 4πR³', en: 'Φ = 4πR³' },
        ],
        {
          es: '\\oiint_{\\partial V} \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_{V} (\\nabla \\cdot \\mathbf{F})\\,dV',
          en: '\\oiint_{\\partial V} \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_{V} (\\nabla \\cdot \\mathbf{F})\\,dV',
        },
        'vector_sum',
        [
          {
            es: 'Si F = ∇φ es un campo conservativo, entonces ∇ × F vale:',
            en: 'If F = ∇φ is a conservative vector field, then ∇ × F equals:',
          },
          [{ es: '0', en: '0' }, { es: '1', en: '1' }, { es: '∇²φ', en: '∇²φ' }],
          0,
          {
            es: 'El rotacional de cualquier gradiente es idénticamente nulo.',
            en: 'The curl of any gradient is identically zero.',
          },
        ],
        [
          {
            es: 'El teorema de Gauss relaciona el flujo en una superficie cerrada con:',
            en: 'Gauss’s divergence theorem relates the flux across a closed surface to:',
          },
          [
            {
              es: 'La integral de volumen de la divergencia',
              en: 'The volume integral of the divergence',
            },
            { es: 'La derivada direccional', en: 'The directional derivative' },
            { es: 'El rotacional en el borde', en: 'The curl on the boundary' },
          ],
          0,
          {
            es: 'Convierte integrales de flujo cerrado en integrales triples de ∇·F.',
            en: 'It converts closed surface flux integrals into triple integrals of ∇·F.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-04',
    { es: 'Álgebra Lineal', en: 'Linear Algebra' },
    {
      es: 'Tema 4: Espacios Vectoriales y Aplicaciones Lineales',
      en: 'Topic 4: Vector Spaces & Linear Transformations',
    },
    {
      es: 'Bases, dimensión, núcleo, imagen, teorema de rango-nulidad y cambio de base.',
      en: 'Bases, dimension, kernel, image, rank-nullity theorem, and change of basis.',
    },
    'vectors',
    [
      [
        'uni-m-04-1',
        {
          es: 'Subespacios, Bases y Dimensión',
          en: 'Subspaces, Bases & Dimension',
        },
        {
          es: 'Combinaciones lineales, independencia lineal y coordenadas en distintas bases.',
          en: 'Linear combinations, linear independence, and coordinates in different bases.',
        },
        [
          {
            es: 'Un subespacio W ⊂ V contiene al 0 y es cerrado bajo suma y producto escalar.',
            en: 'A subspace W ⊂ V contains 0 and is closed under addition and scalar multiplication.',
          },
          {
            es: 'Una base es un conjunto linealmente independiente que genera todo V.',
            en: 'A basis is a linearly independent set that spans all of V.',
          },
          {
            es: 'dim(U + W) = dim(U) + dim(W) − dim(U ∩ W) (Fórmula de Grassmann).',
            en: 'dim(U + W) = dim(U) + dim(W) − dim(U ∩ W) (Grassmann’s identity).',
          },
        ],
        [
          {
            es: 'Halla la dimensión del subespacio W = {(x,y,z) ∈ ℝ³ : x + 2y − z = 0}.',
            en: 'Find the dimension of the subspace W = {(x,y,z) ∈ ℝ³ : x + 2y − z = 0}.',
          },
          [
            {
              es: '1 ecuación implícita independiente en ℝ³ ⇒ dim(W) = 3 − 1 = 2.',
              en: '1 independent implicit equation in ℝ³ ⇒ dim(W) = 3 − 1 = 2.',
            },
            {
              es: 'Despejando z = x + 2y, una base es {(1,0,1), (0,1,2)}.',
              en: 'Solving z = x + 2y gives a basis {(1,0,1), (0,1,2)}.',
            },
          ],
          { es: 'dim(W) = 2', en: 'dim(W) = 2' },
        ],
        {
          es: '\\dim(U + W) = \\dim(U) + \\dim(W) - \\dim(U \\cap W)',
          en: '\\dim(U + W) = \\dim(U) + \\dim(W) - \\dim(U \\cap W)',
        },
        'vector_sum',
        [
          {
            es: 'En ℝ⁴, cualquier base tiene exactamente:',
            en: 'In ℝ⁴, every basis has exactly:',
          },
          [
            { es: '3 vectores', en: '3 vectors' },
            { es: '4 vectores', en: '4 vectors' },
            { es: 'Infinitos vectores', en: 'Infinitely many vectors' },
          ],
          1,
          {
            es: 'Todas las bases de un espacio tienen igual cardinal: su dimensión.',
            en: 'Every basis of a vector space has the same size: its dimension.',
          },
        ],
        [
          {
            es: 'Si dos planos distintos pasan por el origen en ℝ³, su intersección tiene dimensión:',
            en: 'If two distinct planes pass through the origin in ℝ³, their intersection has dimension:',
          },
          [
            { es: '0', en: '0' },
            { es: '1 (una recta)', en: '1 (a line)' },
            { es: '2', en: '2' },
          ],
          1,
          {
            es: '2 + 2 − 3 = 1 por Grassmann.',
            en: '2 + 2 − 3 = 1 by Grassmann’s dimension formula.',
          },
        ],
      ],
      [
        'uni-m-04-2',
        {
          es: 'Núcleo, Imagen y Teorema del Rango',
          en: 'Kernel, Image & Rank-Nullity Theorem',
        },
        {
          es: 'Representación matricial de aplicaciones lineales T: V → W.',
          en: 'Matrix representation of linear maps T: V → W.',
        },
        [
          {
            es: 'Ker(T) = {v ∈ V : T(v) = 0}; Im(T) = {T(v) : v ∈ V}.',
            en: 'Ker(T) = {v ∈ V : T(v) = 0}; Im(T) = {T(v) : v ∈ V}.',
          },
          {
            es: 'Teorema de la dimensión: dim(V) = dim(Ker T) + dim(Im T).',
            en: 'Rank-Nullity Theorem: dim(V) = dim(Ker T) + dim(Im T).',
          },
          {
            es: 'T es inyectiva ⇔ Ker(T) = {0}.',
            en: 'T is injective ⇔ Ker(T) = {0}.',
          },
        ],
        [
          {
            es: 'Sea A matriz 3×5 de rango 3. ¿Cuál es la dimensión de Ker(A)?',
            en: 'Let A be a 3×5 matrix of rank 3. What is the dimension of Ker(A)?',
          },
          [
            {
              es: 'dim(Im A) = rg(A) = 3.',
              en: 'dim(Im A) = rank(A) = 3.',
            },
            {
              es: 'dim(Ker A) = n − rg(A) = 5 − 3 = 2.',
              en: 'dim(Ker A) = n − rank(A) = 5 − 3 = 2.',
            },
          ],
          { es: 'dim(Ker A) = 2', en: 'dim(Ker A) = 2' },
        ],
        {
          es: '\\dim(V) = \\dim(\\ker T) + \\operatorname{rg}(T)',
          en: '\\dim(V) = \\dim(\\ker T) + \\operatorname{rank}(T)',
        },
        'matrix_scale',
        [
          {
            es: 'Una aplicación lineal T: ℝ³ → ℝ³ con Ker(T) = {0} es:',
            en: 'A linear map T: ℝ³ → ℝ³ with Ker(T) = {0} is:',
          },
          [
            { es: 'Solo inyectiva', en: 'Only injective' },
            { es: 'Un isomorfismo (biyectiva)', en: 'An isomorphism (bijective)' },
            { es: 'Nula', en: 'The zero map' },
          ],
          1,
          {
            es: 'Entre espacios de igual dimensión finita, inyectiva equivale a biyectiva.',
            en: 'Between finite-dimensional spaces of equal dimension, injective implies bijective.',
          },
        ],
        [
          {
            es: 'El rango de una matriz coincide con:',
            en: 'The rank of a matrix equals:',
          },
          [
            { es: 'El número de filas', en: 'The number of rows' },
            { es: 'dim(Im A)', en: 'dim(Im A)' },
            { es: 'det(A)', en: 'det(A)' },
          ],
          1,
          {
            es: 'El rango es el número de columnas linealmente independientes = dim(Im A).',
            en: 'Rank is the number of linearly independent columns = dim(Im A).',
          },
        ],
      ],
      [
        'uni-m-04-3',
        {
          es: 'Producto Escalar, Ortogonalidad y Gram-Schmidt',
          en: 'Dot Product, Orthogonality & Gram-Schmidt',
        },
        {
          es: 'Proyecciones ortogonales, bases ortonormales y aproximación por mínimos cuadrados.',
          en: 'Orthogonal projections, orthonormal bases, and least-squares approximation.',
        },
        [
          {
            es: 'Gram-Schmidt ortogonaliza una base restando sucesivas proyecciones.',
            en: 'Gram-Schmidt orthogonalizes a basis by subtracting successive projections.',
          },
          {
            es: 'La solución de mínimos cuadrados de Ax ≈ b resuelve las ecuaciones normales AᵀAx̂ = Aᵀb.',
            en: 'The least-squares solution to Ax ≈ b solves the normal equations AᵀAx̂ = Aᵀb.',
          },
          {
            es: 'Una matriz ortogonal Q cumple QᵀQ = I y preserva normas y ángulos.',
            en: 'An orthogonal matrix Q satisfies QᵀQ = I and preserves lengths and angles.',
          },
        ],
        [
          {
            es: 'Proyecta v = (3, 4) sobre u = (1, 0).',
            en: 'Project v = (3, 4) onto u = (1, 0).',
          },
          [
            {
              es: 'proj_u(v) = [(v·u)/(u·u)]·u = (3/1)·(1,0) = (3, 0).',
              en: 'proj_u(v) = [(v·u)/(u·u)]·u = (3/1)·(1,0) = (3, 0).',
            },
          ],
          { es: 'proj_u(v) = (3, 0)', en: 'proj_u(v) = (3, 0)' },
        ],
        {
          es: 'A^T A \\hat{x} = A^T b \\;;\\; Q^T Q = I',
          en: 'A^T A \\hat{x} = A^T b \\;;\\; Q^T Q = I',
        },
        'vector_sum',
        [
          {
            es: 'El determinante de cualquier matriz ortogonal Q vale:',
            en: 'The determinant of any orthogonal matrix Q equals:',
          },
          [{ es: '0', en: '0' }, { es: '±1', en: '±1' }, { es: 'n', en: 'n' }],
          1,
          {
            es: 'det(QᵀQ) = (det Q)² = 1 ⇒ det(Q) = ±1.',
            en: 'det(QᵀQ) = (det Q)² = 1 ⇒ det(Q) = ±1.',
          },
        ],
        [
          {
            es: 'Mínimos cuadrados minimiza:',
            en: 'Least squares minimizes:',
          },
          [
            { es: '‖Ax − b‖₂²', en: '‖Ax − b‖₂²' },
            { es: 'det(A)', en: 'det(A)' },
            { es: 'tr(A)', en: 'tr(A)' },
          ],
          0,
          {
            es: 'Busca el vector x̂ cuya imagen Ax̂ está más próxima a b en norma euclídea.',
            en: 'It finds x̂ whose image Ax̂ is closest to b in Euclidean norm.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-05',
    { es: 'Álgebra Lineal', en: 'Linear Algebra' },
    {
      es: 'Tema 5: Autovalores, Diagonalización y SVD',
      en: 'Topic 5: Eigenvalues, Diagonalization & SVD',
    },
    {
      es: 'Polinomio característico, diagonalización, teorema espectral y descomposición en valores singulares.',
      en: 'Characteristic polynomial, diagonalization, spectral theorem, and singular value decomposition.',
    },
    'vectors',
    [
      [
        'uni-m-05-1',
        { es: 'Autovalores y Autovectores', en: 'Eigenvalues & Eigenvectors' },
        {
          es: 'Direcciones invariantes de una transformación lineal A·v = λ·v.',
          en: 'Invariant directions of a linear transformation A·v = λ·v.',
        },
        [
          {
            es: 'Los autovalores λ son raíces del polinomio característico p(λ) = det(A − λI) = 0.',
            en: 'Eigenvalues λ are roots of the characteristic polynomial p(λ) = det(A − λI) = 0.',
          },
          {
            es: 'tr(A) = ∑ λᵢ y det(A) = ∏ λᵢ.',
            en: 'tr(A) = ∑ λᵢ and det(A) = ∏ λᵢ.',
          },
          {
            es: 'Los autovectores de λ conforman Ker(A − λI) \\ {0}.',
            en: 'Eigenvectors for λ form Ker(A − λI) \\ {0}.',
          },
        ],
        [
          {
            es: 'Halla los autovalores de A = [[4, 1], [0, 2]].',
            en: 'Find the eigenvalues of A = [[4, 1], [0, 2]].',
          },
          [
            {
              es: 'Matriz triangular superior: det(A − λI) = (4−λ)(2−λ) = 0.',
              en: 'Upper triangular matrix: det(A − λI) = (4−λ)(2−λ) = 0.',
            },
            {
              es: 'Raíces directas: λ₁ = 4, λ₂ = 2.',
              en: 'Direct roots: λ₁ = 4, λ₂ = 2.',
            },
          ],
          { es: 'λ₁ = 4, λ₂ = 2', en: 'λ₁ = 4, λ₂ = 2' },
        ],
        {
          es: '\\det(A - \\lambda I) = 0 \\;;\\; A\\mathbf{v} = \\lambda\\mathbf{v}',
          en: '\\det(A - \\lambda I) = 0 \\;;\\; A\\mathbf{v} = \\lambda\\mathbf{v}',
        },
        'matrix_scale',
        [
          {
            es: 'Para A = [[3, 0], [2, 5]], la suma de autovalores es:',
            en: 'For A = [[3, 0], [2, 5]], the sum of eigenvalues is:',
          },
          [{ es: '8', en: '8' }, { es: '15', en: '15' }, { es: '2', en: '2' }],
          0,
          {
            es: 'tr(A) = 3 + 5 = 8 = λ₁ + λ₂.',
            en: 'tr(A) = 3 + 5 = 8 = λ₁ + λ₂.',
          },
        ],
        [
          {
            es: 'Si λ = 0 es autovalor de A, entonces:',
            en: 'If λ = 0 is an eigenvalue of A, then:',
          },
          [
            { es: 'A es invertible', en: 'A is invertible' },
            { es: 'det(A) = 0 (A es singular)', en: 'det(A) = 0 (A is singular)' },
            { es: 'A = I', en: 'A = I' },
          ],
          1,
          {
            es: 'El producto de autovalores es det(A), luego det(A) = 0.',
            en: 'The product of eigenvalues equals det(A), hence det(A) = 0.',
          },
        ],
      ],
      [
        'uni-m-05-2',
        {
          es: 'Diagonalización y Potencias de Matrices',
          en: 'Diagonalization & Matrix Powers',
        },
        {
          es: 'A = P·D·P⁻¹ para resolver sistemas dinámicos discretos y continuos.',
          en: 'A = P·D·P⁻¹ for solving discrete and continuous dynamical systems.',
        },
        [
          {
            es: 'A es diagonalizable si la multiplicidad geométrica iguala a la algebraica para todo λ.',
            en: 'A is diagonalizable if geometric multiplicity equals algebraic multiplicity for every λ.',
          },
          {
            es: 'Si A = PDP⁻¹, entonces Aᵏ = P·Dᵏ·P⁻¹ y e^(At) = P·e^(Dt)·P⁻¹.',
            en: 'If A = PDP⁻¹, then Aᵏ = P·Dᵏ·P⁻¹ and e^(At) = P·e^(Dt)·P⁻¹.',
          },
          {
            es: 'Si todos los autovalores son distintos, A siempre es diagonalizable.',
            en: 'If all eigenvalues are distinct, A is always diagonalizable.',
          },
        ],
        [
          {
            es: 'Si D = diag(2, 3), ¿cuánto vale D⁴?',
            en: 'If D = diag(2, 3), what is D⁴?',
          },
          [
            {
              es: 'En matrices diagonales, se eleva cada elemento de la diagonal: 2⁴ = 16, 3⁴ = 81.',
              en: 'For diagonal matrices, raise each diagonal entry to the power: 2⁴ = 16, 3⁴ = 81.',
            },
          ],
          { es: 'D⁴ = diag(16, 81)', en: 'D⁴ = diag(16, 81)' },
        ],
        {
          es: 'A = P D P^{-1} \\Rightarrow A^k = P D^k P^{-1}',
          en: 'A = P D P^{-1} \\Rightarrow A^k = P D^k P^{-1}',
        },
        'matrix_scale',
        [
          {
            es: 'Una matriz 3×3 con 3 autovalores reales distintos:',
            en: 'A 3×3 matrix with 3 distinct real eigenvalues:',
          },
          [
            { es: 'Siempre es diagonalizable', en: 'Is always diagonalizable' },
            { es: 'Nunca es diagonalizable', en: 'Is never diagonalizable' },
            { es: 'Tiene determinante 0', en: 'Has determinant 0' },
          ],
          0,
          {
            es: 'Autovectores de autovalores distintos son siempre linealmente independientes.',
            en: 'Eigenvectors corresponding to distinct eigenvalues are always linearly independent.',
          },
        ],
        [
          {
            es: 'Diagonalizar A facilita calcular:',
            en: 'Diagonalizing A makes it easy to compute:',
          },
          [
            { es: 'A¹⁰⁰ y e^(At)', en: 'A¹⁰⁰ and e^(At)' },
            { es: 'Solo A + B', en: 'Only A + B' },
            { es: 'La traspuesta', en: 'The transpose' },
          ],
          0,
          {
            es: 'Evita multiplicar matrices cien veces al reducirlo a potencias escalares.',
            en: 'It avoids multiplying matrices a hundred times by reducing to scalar powers.',
          },
        ],
      ],
      [
        'uni-m-05-3',
        {
          es: 'Teorema Espectral y Descomposición SVD',
          en: 'Spectral Theorem & SVD Decomposition',
        },
        {
          es: 'Diagonalización ortogonal de matrices simétricas y factorización A = UΣVᵀ.',
          en: 'Orthogonal diagonalization of symmetric matrices and factorization A = UΣVᵀ.',
        },
        [
          {
            es: 'Toda matriz real simétrica (A = Aᵀ) tiene autovalores reales y es diagonalizable ortogonalmente: A = QΛQᵀ.',
            en: 'Every real symmetric matrix (A = Aᵀ) has real eigenvalues and is orthogonally diagonalizable: A = QΛQᵀ.',
          },
          {
            es: 'Cualquier matriz m×n admite SVD: A = U·Σ·Vᵀ, donde σᵢ = √λᵢ(AᵀA).',
            en: 'Any m×n matrix admits an SVD: A = U·Σ·Vᵀ, where σᵢ = √λᵢ(AᵀA).',
          },
          {
            es: 'SVD sustenta PCA, compresión de imágenes y pseudoinversa de Moore-Penrose.',
            en: 'SVD underpins PCA, image compression, and the Moore-Penrose pseudoinverse.',
          },
        ],
        [
          {
            es: '¿Por qué una matriz simétrica real nunca tiene autovalores complejos no reales?',
            en: 'Why does a real symmetric matrix never have non-real complex eigenvalues?',
          },
          [
            {
              es: 'Si Av = λv, tomando conjugado transpuesto vᴴAv = λ‖v‖² es real por simetría.',
              en: 'If Av = λv, taking the conjugate transpose gives vᴴAv = λ‖v‖², which is real by symmetry.',
            },
            {
              es: 'Luego λ = λ* ⇒ λ ∈ ℝ.',
              en: 'Hence λ = λ* ⇒ λ ∈ ℝ.',
            },
          ],
          {
            es: 'Todos los autovalores de A = Aᵀ son reales',
            en: 'All eigenvalues of A = Aᵀ are real',
          },
        ],
        {
          es: 'A = Q\\Lambda Q^T \\;(\\text{simétrica}) \\;;\\; A = U\\Sigma V^T \\;(\\text{SVD})',
          en: 'A = Q\\Lambda Q^T \\;(\\text{symmetric}) \\;;\\; A = U\\Sigma V^T \\;(\\text{SVD})',
        },
        'matrix_scale',
        [
          {
            es: 'Los autovectores de autovalores distintos de una matriz simétrica son:',
            en: 'Eigenvectors for distinct eigenvalues of a symmetric matrix are:',
          },
          [
            { es: 'Paralelos', en: 'Parallel' },
            { es: 'Ortogonales', en: 'Orthogonal' },
            { es: 'Nulos', en: 'Zero' },
          ],
          1,
          {
            es: 'El Teorema Espectral garantiza una base ortonormal de autovectores.',
            en: 'The Spectral Theorem guarantees an orthonormal basis of eigenvectors.',
          },
        ],
        [
          {
            es: 'La descomposición SVD existe para:',
            en: 'The SVD decomposition exists for:',
          },
          [
            { es: 'Solo matrices cuadradas simétricas', en: 'Only symmetric square matrices' },
            { es: 'Cualquier matriz m × n', en: 'Any m × n matrix' },
            { es: 'Solo matrices invertibles', en: 'Only invertible matrices' },
          ],
          1,
          {
            es: 'SVD funciona para toda matriz rectangular o singular.',
            en: 'SVD works for every rectangular or singular matrix.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-06',
    { es: 'Ecuaciones Diferenciales', en: 'Differential Equations' },
    {
      es: 'Tema 6: Ecuaciones Diferenciales Ordinarias (EDO)',
      en: 'Topic 6: Ordinary Differential Equations (ODEs)',
    },
    {
      es: 'EDOs de primer orden, lineales de orden superior, coeficientes indeterminados y sistemas lineales.',
      en: 'First-order ODEs, higher-order linear ODEs, undetermined coefficients, and linear systems.',
    },
    'waves',
    [
      [
        'uni-m-06-1',
        {
          es: 'EDOs de Primer Orden: Separables y Lineales',
          en: 'First-Order ODEs: Separable & Linear',
        },
        {
          es: 'Factor integrante y modelización de crecimiento, enfriamiento y circuitos RC.',
          en: 'Integrating factors and modeling growth, cooling, and RC circuits.',
        },
        [
          {
            es: 'Separables: g(y)dy = f(x)dx se integran directamente a ambos lados.',
            en: 'Separable: g(y)dy = f(x)dx integrate directly on both sides.',
          },
          {
            es: 'Lineal y′ + P(x)y = Q(x): multiplicar por factor integrante μ(x) = exp(∫P(x)dx).',
            en: 'Linear y′ + P(x)y = Q(x): multiply by integrating factor μ(x) = exp(∫P(x)dx).',
          },
          {
            es: 'Teorema de Picard-Lindelöf garantiza existencia y unicidad local si f y ∂f/∂y son continuas.',
            en: 'Picard-Lindelöf theorem guarantees local existence and uniqueness when f and ∂f/∂y are continuous.',
          },
        ],
        [
          {
            es: 'Resuelve y′ + 2y = 0 con y(0) = 5.',
            en: 'Solve y′ + 2y = 0 with y(0) = 5.',
          },
          [
            {
              es: 'dy/y = −2 dx ⇒ ln|y| = −2x + C ⇒ y = K·e^(−2x).',
              en: 'dy/y = −2 dx ⇒ ln|y| = −2x + C ⇒ y = K·e^(−2x).',
            },
            {
              es: 'Con y(0) = 5 ⇒ K = 5.',
              en: 'With y(0) = 5 ⇒ K = 5.',
            },
          ],
          { es: 'y(x) = 5·e^(−2x)', en: 'y(x) = 5·e^(−2x)' },
        ],
        {
          es: "y' + P(x)y = Q(x) \\;;\\; \\mu(x) = e^{\\int P(x)\\,dx}",
          en: "y' + P(x)y = Q(x) \\;;\\; \\mu(x) = e^{\\int P(x)\\,dx}",
        },
        'slope_tangent',
        [
          {
            es: 'La solución general de y′ = k·y es:',
            en: 'The general solution of y′ = k·y is:',
          },
          [
            { es: 'y = C·e^(kx)', en: 'y = C·e^(kx)' },
            { es: 'y = k·x + C', en: 'y = k·x + C' },
            { es: 'y = C·xᵏ', en: 'y = C·xᵏ' },
          ],
          0,
          {
            es: 'La exponencial es la única función proporcional a su derivada.',
            en: 'The exponential function is the unique family proportional to its own derivative.',
          },
        ],
        [
          {
            es: 'El factor integrante de y′ + (1/x)y = x es:',
            en: 'The integrating factor for y′ + (1/x)y = x is:',
          },
          [{ es: 'x', en: 'x' }, { es: 'eˣ', en: 'eˣ' }, { es: '1/x', en: '1/x' }],
          0,
          {
            es: 'exp(∫(1/x)dx) = exp(ln x) = x.',
            en: 'exp(∫(1/x)dx) = exp(ln x) = x.',
          },
        ],
      ],
      [
        'uni-m-06-2',
        {
          es: 'EDOs Lineales de 2º Orden con Coeficientes Constantes',
          en: '2nd-Order Linear ODEs with Constant Coefficients',
        },
        {
          es: 'Ecuación característica, amortiguamiento subcrítico, crítico y sobreamortiguado.',
          en: 'Characteristic equation, underdamped, critically damped, and overdamped regimes.',
        },
        [
          {
            es: 'ay″ + by′ + cy = 0 tiene polinomio característico ar² + br + c = 0.',
            en: 'ay″ + by′ + cy = 0 has characteristic polynomial ar² + br + c = 0.',
          },
          {
            es: 'Raíces complejas α ± iβ dan soluciones oscilatorias e^(αt)(C₁cos βt + C₂sin βt).',
            en: 'Complex roots α ± iβ yield oscillatory solutions e^(αt)(C₁cos βt + C₂sin βt).',
          },
          {
            es: 'Solución general no homogénea: y = y_h + y_p.',
            en: 'General non-homogeneous solution: y = y_h + y_p.',
          },
        ],
        [
          {
            es: 'Resuelve y″ + 4y = 0.',
            en: 'Solve y″ + 4y = 0.',
          },
          [
            {
              es: 'Ecuación característica: r² + 4 = 0 ⇒ r = ±2i.',
              en: 'Characteristic equation: r² + 4 = 0 ⇒ r = ±2i.',
            },
            {
              es: 'α = 0, β = 2 ⇒ y(t) = C₁cos(2t) + C₂sin(2t).',
              en: 'α = 0, β = 2 ⇒ y(t) = C₁cos(2t) + C₂sin(2t).',
            },
          ],
          { es: 'y(t) = C₁cos(2t) + C₂sin(2t)', en: 'y(t) = C₁cos(2t) + C₂sin(2t)' },
        ],
        {
          es: "ay'' + by' + cy = 0 \\Rightarrow ar^2 + br + c = 0",
          en: "ay'' + by' + cy = 0 \\Rightarrow ar^2 + br + c = 0",
        },
        'wave_phasor',
        [
          {
            es: 'Si r² + 2r + 1 = 0 (raíz doble r = −1), la solución homogénea es:',
            en: 'If r² + 2r + 1 = 0 (double root r = −1), the homogeneous solution is:',
          },
          [
            { es: '(C₁ + C₂t)e^(−t)', en: '(C₁ + C₂t)e^(−t)' },
            { es: 'C₁e^(−t) + C₂e^t', en: 'C₁e^(−t) + C₂e^t' },
            { es: 'C₁cos(t) + C₂sin(t)', en: 'C₁cos(t) + C₂sin(t)' },
          ],
          0,
          {
            es: 'Raíz doble requiere multiplicar la segunda solución independiente por t.',
            en: 'A repeated root requires multiplying the second independent solution by t.',
          },
        ],
        [
          {
            es: 'En un oscilador forzado sin rozamiento, si ω_ext = ω₀ ocurre:',
            en: 'In an undamped forced oscillator, when ω_ext = ω₀ we observe:',
          },
          [
            { es: 'Amortiguamiento crítico', en: 'Critical damping' },
            {
              es: 'Resonancia (amplitud creciente linealmente con t)',
              en: 'Resonance (amplitude growing linearly with t)',
            },
            { es: 'Reposo instantáneo', en: 'Instantaneous rest' },
          ],
          1,
          {
            es: 'La solución particular contiene t·sin(ω₀t).',
            en: 'The particular solution contains t·sin(ω₀t).',
          },
        ],
      ],
      [
        'uni-m-06-3',
        {
          es: 'Sistemas Lineales X′ = AX y Plano de Fases',
          en: 'Linear Systems X′ = AX & Phase Plane',
        },
        {
          es: 'Clasificación de puntos de equilibrio (nodos, focos, centros, sillas) y estabilidad.',
          en: 'Classification of equilibrium points (nodes, spirals, centers, saddles) and stability.',
        },
        [
          {
            es: 'X(t) = e^(At)·X₀ resuelve el sistema lineal homogéneo.',
            en: 'X(t) = e^(At)·X₀ solves the homogeneous linear system.',
          },
          {
            es: 'El equilibrio es asintóticamente estable si Re(λᵢ) < 0 para todo autovalor.',
            en: 'The equilibrium is asymptotically stable if Re(λᵢ) < 0 for every eigenvalue.',
          },
          {
            es: 'Autovalores reales de signo opuesto forman un punto de silla inestable.',
            en: 'Real eigenvalues of opposite signs form an unstable saddle point.',
          },
        ],
        [
          {
            es: 'Analiza la estabilidad de X′ = [[-2, 0], [0, -5]] X.',
            en: 'Analyze the stability of X′ = [[-2, 0], [0, -5]] X.',
          },
          [
            {
              es: 'Autovalores: λ₁ = −2 < 0 y λ₂ = −5 < 0.',
              en: 'Eigenvalues: λ₁ = −2 < 0 and λ₂ = −5 < 0.',
            },
            {
              es: 'Todas las trayectorias convergen exponencialmente a (0,0).',
              en: 'All trajectories converge exponentially to (0,0).',
            },
          ],
          {
            es: 'Nodo sumidero asintóticamente estable',
            en: 'Asymptotically stable sink node',
          },
        ],
        {
          es: "X' = A X \\Rightarrow X(t) = e^{At} X_0",
          en: "X' = A X \\Rightarrow X(t) = e^{At} X_0",
        },
        'matrix_scale',
        [
          {
            es: 'Si los autovalores de A son ±3i (imaginarios puros), el origen es un:',
            en: 'If the eigenvalues of A are ±3i (pure imaginary), the origin is a:',
          },
          [
            { es: 'Centro (órbitas cerradas)', en: 'Center (closed orbits)' },
            { es: 'Sumidero', en: 'Sink' },
            { es: 'Punto de silla', en: 'Saddle point' },
          ],
          0,
          {
            es: 'Sin parte real, las soluciones son periódicas sin decaer ni crecer.',
            en: 'With zero real part, solutions are periodic without decaying or growing.',
          },
        ],
        [
          {
            es: 'La condición de estabilidad asintótica lineal es:',
            en: 'The condition for linear asymptotic stability is:',
          },
          [
            { es: 'det(A) = 0', en: 'det(A) = 0' },
            { es: 'Re(λᵢ) < 0 para todo i', en: 'Re(λᵢ) < 0 for all i' },
            { es: 'Im(λᵢ) = 0', en: 'Im(λᵢ) = 0' },
          ],
          1,
          {
            es: 'Parte real negativa garantiza decaimiento exponencial de perturbaciones.',
            en: 'A negative real part guarantees exponential decay of perturbations.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-07',
    { es: 'Análisis de Sistemas', en: 'Systems Analysis' },
    {
      es: 'Tema 7: Transformada de Laplace',
      en: 'Topic 7: Laplace Transform',
    },
    {
      es: 'Paso al dominio s, resolución algebraica de EDOs con condiciones iniciales y función de transferencia.',
      en: 'Mapping to the s-domain, algebraic solution of IVPs, and transfer functions.',
    },
    'circuits',
    [
      [
        'uni-m-07-1',
        {
          es: 'Definición y Propiedades de la Transformada de Laplace',
          en: 'Definition & Properties of the Laplace Transform',
        },
        {
          es: 'Conversión de derivadas e integrales en operaciones algebraicas en la variable compleja s.',
          en: 'Converting derivatives and integrals into algebraic operations in the complex variable s.',
        },
        [
          {
            es: 'ℒ{f(t)} = F(s) = ∫₀^∞ f(t)·e^(−st) dt.',
            en: 'ℒ{f(t)} = F(s) = ∫₀^∞ f(t)·e^(−st) dt.',
          },
          {
            es: 'ℒ{f′(t)} = sF(s) − f(0); ℒ{f″(t)} = s²F(s) − sf(0) − f′(0).',
            en: 'ℒ{f′(t)} = sF(s) − f(0); ℒ{f″(t)} = s²F(s) − sf(0) − f′(0).',
          },
          {
            es: 'ℒ{e^(at)} = 1/(s−a) para Re(s) > a.',
            en: 'ℒ{e^(at)} = 1/(s−a) for Re(s) > a.',
          },
        ],
        [
          {
            es: 'Calcula ℒ{3e^(−2t) + 5}.',
            en: 'Compute ℒ{3e^(−2t) + 5}.',
          },
          [
            {
              es: 'Linealidad: 3·ℒ{e^(−2t)} + 5·ℒ{1}.',
              en: 'Linearity: 3·ℒ{e^(−2t)} + 5·ℒ{1}.',
            },
            {
              es: '3/(s+2) + 5/s.',
              en: '3/(s+2) + 5/s.',
            },
          ],
          { es: 'F(s) = 3/(s+2) + 5/s', en: 'F(s) = 3/(s+2) + 5/s' },
        ],
        {
          es: '\\mathcal{L}\\{f(t)\\} = \\int_{0}^{\\infty} f(t)e^{-st}\\,dt',
          en: '\\mathcal{L}\\{f(t)\\} = \\int_{0}^{\\infty} f(t)e^{-st}\\,dt',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuál es la transformada de Laplace de f(t) = 1 (escalón unitario)?',
            en: 'What is the Laplace transform of f(t) = 1 (unit step)?',
          },
          [{ es: '1/s', en: '1/s' }, { es: '1/s²', en: '1/s²' }, { es: 's', en: 's' }],
          0,
          {
            es: '∫₀^∞ e^(−st) dt = 1/s para Re(s) > 0.',
            en: '∫₀^∞ e^(−st) dt = 1/s for Re(s) > 0.',
          },
        ],
        [
          {
            es: 'ℒ{sin(ωt)} equivale a:',
            en: 'ℒ{sin(ωt)} equals:',
          },
          [
            { es: 'ω / (s² + ω²)', en: 'ω / (s² + ω²)' },
            { es: 's / (s² + ω²)', en: 's / (s² + ω²)' },
            { es: '1 / (s − ω)', en: '1 / (s − ω)' },
          ],
          0,
          {
            es: 'El seno lleva ω en el numerador; el coseno lleva s.',
            en: 'Sine has ω in the numerator; cosine has s.',
          },
        ],
      ],
      [
        'uni-m-07-2',
        {
          es: 'Inversión, Convolución e Impulso de Dirac',
          en: 'Inversion, Convolution & Dirac Impulse',
        },
        {
          es: 'Descomposición en fracciones simples y teorema de convolución ℒ{f * g} = F(s)·G(s).',
          en: 'Partial fraction decomposition and the convolution theorem ℒ{f * g} = F(s)·G(s).',
        },
        [
          {
            es: 'La delta de Dirac δ(t) cumple ℒ{δ(t)} = 1.',
            en: 'The Dirac delta δ(t) satisfies ℒ{δ(t)} = 1.',
          },
          {
            es: 'El teorema de convolución transforma integrales de convolución en productos en s.',
            en: 'The convolution theorem turns convolution integrals into products in s.',
          },
          {
            es: 'El teorema del valor final: lim(t→∞) f(t) = lim(s→0) s·F(s) si todos los polos de s·F(s) tienen Re(s) < 0.',
            en: 'Final value theorem: lim(t→∞) f(t) = lim(s→0) s·F(s) when all poles of s·F(s) satisfy Re(s) < 0.',
          },
        ],
        [
          {
            es: 'Halla ℒ⁻¹{2 / (s + 4)}.',
            en: 'Find ℒ⁻¹{2 / (s + 4)}.',
          },
          [
            {
              es: 'Sabemos que ℒ{e^(−4t)} = 1/(s+4).',
              en: 'We know ℒ{e^(−4t)} = 1/(s+4).',
            },
            {
              es: 'Por linealidad, ℒ⁻¹{2/(s+4)} = 2e^(−4t).',
              en: 'By linearity, ℒ⁻¹{2/(s+4)} = 2e^(−4t).',
            },
          ],
          { es: 'f(t) = 2e^(−4t) (t ≥ 0)', en: 'f(t) = 2e^(−4t) (t ≥ 0)' },
        ],
        {
          es: '\\mathcal{L}\\{f * g\\} = F(s)G(s) \\;;\\; \\mathcal{L}\\{\\delta(t)\\} = 1',
          en: '\\mathcal{L}\\{f * g\\} = F(s)G(s) \\;;\\; \\mathcal{L}\\{\\delta(t)\\} = 1',
        },
        'interference_demo',
        [
          {
            es: 'La transformada de Laplace del impulso δ(t − a) (a > 0) es:',
            en: 'The Laplace transform of the delayed impulse δ(t − a) (a > 0) is:',
          },
          [
            { es: 'e^(−as)', en: 'e^(−as)' },
            { es: '1/(s−a)', en: '1/(s−a)' },
            { es: 'a·s', en: 'a·s' },
          ],
          0,
          {
            es: 'Un retardo temporal a multiplica en Laplace por e^(−as).',
            en: 'A time delay a multiplies the Laplace transform by e^(−as).',
          },
        ],
        [
          {
            es: 'La convolución en el dominio del tiempo corresponde en Laplace a:',
            en: 'Convolution in the time domain corresponds in the Laplace domain to:',
          },
          [
            { es: 'Una suma', en: 'A sum' },
            { es: 'Un producto F(s)·G(s)', en: 'A product F(s)·G(s)' },
            { es: 'Una derivada', en: 'A derivative' },
          ],
          1,
          {
            es: 'Esa es la potencia principal de Laplace para sistemas LTI.',
            en: 'That is the key power of Laplace transforms for LTI systems.',
          },
        ],
      ],
      [
        'uni-m-07-3',
        {
          es: 'Resolución de EDOs y Función de Transferencia H(s)',
          en: 'Solving ODEs & Transfer Function H(s)',
        },
        {
          es: 'Análisis entrada-salida de circuitos RLC y sistemas mecánicos.',
          en: 'Input-output analysis of RLC circuits and mechanical systems.',
        },
        [
          {
            es: 'Con condiciones iniciales nulas, H(s) = Y(s) / X(s).',
            en: 'With zero initial conditions, H(s) = Y(s) / X(s).',
          },
          {
            es: 'Los polos de H(s) son las raíces del denominador y determinan la respuesta natural.',
            en: 'The poles of H(s) are the roots of the denominator and govern the natural response.',
          },
          {
            es: 'Un sistema causal es BIBO-estable si todos sus polos cumplen Re(pᵢ) < 0.',
            en: 'A causal system is BIBO-stable if all of its poles satisfy Re(pᵢ) < 0.',
          },
        ],
        [
          {
            es: 'Obtén H(s) para un circuito RC serie con salida en el condensador: RC·v_c′ + v_c = v_in.',
            en: 'Obtain H(s) for a series RC circuit with capacitor output: RC·v_c′ + v_c = v_in.',
          },
          [
            {
              es: 'En Laplace (c.i. nulas): (RCs + 1)V_c(s) = V_in(s).',
              en: 'In Laplace domain (zero ICs): (RCs + 1)V_c(s) = V_in(s).',
            },
            {
              es: 'H(s) = 1 / (RCs + 1).',
              en: 'H(s) = 1 / (RCs + 1).',
            },
          ],
          {
            es: 'H(s) = 1 / (1 + RCs) (polo en s = −1/RC)',
            en: 'H(s) = 1 / (1 + RCs) (pole at s = −1/RC)',
          },
        ],
        {
          es: 'H(s) = \\frac{Y(s)}{X(s)}',
          en: 'H(s) = \\frac{Y(s)}{X(s)}',
        },
        'ohm_slider',
        [
          {
            es: 'El polo de H(s) = 5 / (s + 3) está en:',
            en: 'The pole of H(s) = 5 / (s + 3) is located at:',
          },
          [{ es: 's = 5', en: 's = 5' }, { es: 's = −3', en: 's = −3' }, { es: 's = 3', en: 's = 3' }],
          1,
          {
            es: 'El denominador se anula en s = −3 (semiplano izquierdo ⇒ estable).',
            en: 'The denominator vanishes at s = −3 (left half-plane ⇒ stable).',
          },
        ],
        [
          {
            es: 'Si H(s) tiene un polo en s = +2, el sistema es:',
            en: 'If H(s) has a pole at s = +2, the system is:',
          },
          [
            { es: 'Inestable (crece como e^(2t))', en: 'Unstable (grows like e^(2t))' },
            { es: 'Estable', en: 'Stable' },
            { es: 'Oscilatorio puro', en: 'Purely oscillatory' },
          ],
          0,
          {
            es: 'Polos en el semiplano derecho producen exponenciales crecientes.',
            en: 'Poles in the right half-plane produce growing exponentials.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-08',
    { es: 'Análisis Armónico', en: 'Harmonic Analysis' },
    {
      es: 'Tema 8: Series y Transformada de Fourier',
      en: 'Topic 8: Fourier Series & Fourier Transform',
    },
    {
      es: 'Descomposición espectral de señales periódicas y aperiódicas, Parseval y filtrado frecuencial.',
      en: 'Spectral decomposition of periodic and aperiodic signals, Parseval’s identity, and frequency filtering.',
    },
    'waves',
    [
      [
        'uni-m-08-1',
        {
          es: 'Series de Fourier de Funciones Periódicas',
          en: 'Fourier Series of Periodic Functions',
        },
        {
          es: 'Representación de cualquier señal periódica como suma de senos, cosenos o exponenciales.',
          en: 'Representing any periodic signal as a sum of sines, cosines, or complex exponentials.',
        },
        [
          {
            es: 'f(t) = a₀/2 + ∑ [aₙ cos(nω₀t) + bₙ sin(nω₀t)], con ω₀ = 2π/T.',
            en: 'f(t) = a₀/2 + ∑ [aₙ cos(nω₀t) + bₙ sin(nω₀t)], with ω₀ = 2π/T.',
          },
          {
            es: 'Funciones pares solo tienen cosenos (bₙ = 0); funciones impares solo senos (aₙ = 0).',
            en: 'Even functions contain only cosines (bₙ = 0); odd functions contain only sines (aₙ = 0).',
          },
          {
            es: 'En discontinuidades de salto, la serie converge al punto medio y aparece el fenómeno de Gibbs.',
            en: 'At jump discontinuities, the series converges to the midpoint and exhibits the Gibbs phenomenon.',
          },
        ],
        [
          {
            es: '¿Qué armónicos aparecen en una onda cuadrada impar de periodo T?',
            en: 'Which harmonics appear in an odd square wave of period T?',
          },
          [
            {
              es: 'Al ser impar, aₙ = 0 ∀n.',
              en: 'Because it is odd, aₙ = 0 ∀n.',
            },
            {
              es: 'Por simetría de media onda, solo sobreviven armónicos impares: n = 1, 3, 5…',
              en: 'By half-wave symmetry, only odd harmonics survive: n = 1, 3, 5…',
            },
          ],
          {
            es: 'f(t) = (4A/π) · [sin(ω₀t) + (1/3)sin(3ω₀t) + (1/5)sin(5ω₀t) + …]',
            en: 'f(t) = (4A/π) · [sin(ω₀t) + (1/3)sin(3ω₀t) + (1/5)sin(5ω₀t) + …]',
          },
        ],
        {
          es: 'f(t) = \\sum_{n=-\\infty}^{\\infty} c_n e^{i n \\omega_0 t}',
          en: 'f(t) = \\sum_{n=-\\infty}^{\\infty} c_n e^{i n \\omega_0 t}',
        },
        'wave_phasor',
        [
          {
            es: 'Si f(t) es una función par periódica, sus coeficientes de Fourier cumplen:',
            en: 'If f(t) is an even periodic function, its Fourier coefficients satisfy:',
          },
          [{ es: 'aₙ = 0', en: 'aₙ = 0' }, { es: 'bₙ = 0', en: 'bₙ = 0' }, { es: 'a₀ = 0', en: 'a₀ = 0' }],
          1,
          {
            es: 'El producto par × impar (sin) integra cero en un periodo simétrico.',
            en: 'An even × odd (sine) product integrates to zero over a symmetric period.',
          },
        ],
        [
          {
            es: 'El valor a₀/2 representa físicamente:',
            en: 'Physically, the term a₀/2 represents:',
          },
          [
            { es: 'La frecuencia máxima', en: 'The maximum frequency' },
            { es: 'El valor medio (componente DC)', en: 'The mean value (DC component)' },
            { es: 'La fase inicial', en: 'The initial phase' },
          ],
          1,
          {
            es: '(1/T)∫ f(t)dt es el promedio temporal de la señal.',
            en: '(1/T)∫ f(t)dt is the time average of the signal.',
          },
        ],
      ],
      [
        'uni-m-08-2',
        {
          es: 'Transformada Continua de Fourier',
          en: 'Continuous Fourier Transform',
        },
        {
          es: 'Espectro continuo de señales aperiódicas y dualidad tiempo-frecuencia.',
          en: 'Continuous spectrum of aperiodic signals and time-frequency duality.',
        },
        [
          {
            es: 'F(ω) = ∫_(−∞)^∞ f(t)·e^(−iωt) dt.',
            en: 'F(ω) = ∫_(−∞)^∞ f(t)·e^(−iωt) dt.',
          },
          {
            es: 'Un pulso rectangular en el tiempo tiene espectro sinc(ω) en frecuencia.',
            en: 'A rectangular time pulse has a sinc(ω) spectrum in frequency.',
          },
          {
            es: 'Comprimir en tiempo expande en frecuencia (principio de incertidumbre).',
            en: 'Compressing in time expands in frequency (uncertainty principle).',
          },
        ],
        [
          {
            es: 'Calcula la transformada de Fourier de f(t) = e^(−at)·u(t) con a > 0.',
            en: 'Compute the Fourier transform of f(t) = e^(−at)·u(t) for a > 0.',
          },
          [
            {
              es: 'F(ω) = ∫₀^∞ e^(−(a+iω)t) dt = [−e^(−(a+iω)t)/(a+iω)]₀^∞.',
              en: 'F(ω) = ∫₀^∞ e^(−(a+iω)t) dt = [−e^(−(a+iω)t)/(a+iω)]₀^∞.',
            },
            {
              es: 'Como a > 0, en ∞ se anula y resulta 1/(a + iω).',
              en: 'Since a > 0, the upper limit vanishes, yielding 1/(a + iω).',
            },
          ],
          { es: 'F(ω) = 1 / (a + iω)', en: 'F(ω) = 1 / (a + iω)' },
        ],
        {
          es: 'F(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt',
          en: 'F(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt',
        },
        'interference_demo',
        [
          {
            es: 'La transformada de Fourier de una gaussiana es:',
            en: 'The Fourier transform of a Gaussian function is:',
          },
          [
            { es: 'Un pulso cuadrado', en: 'A square pulse' },
            { es: 'Otra gaussiana', en: 'Another Gaussian' },
            { es: 'Una delta de Dirac', en: 'A Dirac delta' },
          ],
          1,
          {
            es: 'La gaussiana es autofunción de la transformada de Fourier.',
            en: 'The Gaussian is an eigenfunction of the Fourier transform.',
          },
        ],
        [
          {
            es: 'Al hacer un pulso temporal más estrecho, su ancho de banda espectral:',
            en: 'When making a time pulse narrower, its spectral bandwidth:',
          },
          [
            { es: 'Aumenta', en: 'Increases' },
            { es: 'Disminuye', en: 'Decreases' },
            { es: 'No cambia', en: 'Remains unchanged' },
          ],
          0,
          {
            es: 'Δt · Δω ≥ 1/2: señales breves requieren altas frecuencias.',
            en: 'Δt · Δω ≥ 1/2: short signals require high frequencies.',
          },
        ],
      ],
      [
        'uni-m-08-3',
        {
          es: 'Identidad de Parseval y DFT / FFT',
          en: 'Parseval’s Identity & DFT / FFT',
        },
        {
          es: 'Conservación de la energía entre dominio temporal y frecuencial y cómputo discreto.',
          en: 'Energy conservation between time and frequency domains and discrete computation.',
        },
        [
          {
            es: 'Parseval: ∫ |f(t)|² dt = (1/2π) ∫ |F(ω)|² dω.',
            en: 'Parseval: ∫ |f(t)|² dt = (1/2π) ∫ |F(ω)|² dω.',
          },
          {
            es: 'La DFT muestrea N puntos y la FFT reduce su coste de O(N²) a O(N log N).',
            en: 'The DFT samples N points, and the FFT reduces its cost from O(N²) to O(N log N).',
          },
          {
            es: 'Teorema de Nyquist-Shannon: f_muestreo > 2·f_max evita aliasing.',
            en: 'Nyquist-Shannon theorem: f_sample > 2·f_max prevents aliasing.',
          },
        ],
        [
          {
            es: 'Para digitalizar audio con frecuencias hasta 20 kHz sin aliasing, ¿qué f_s mínima hace falta?',
            en: 'To digitize audio with frequencies up to 20 kHz without aliasing, what minimum f_s is needed?',
          },
          [
            {
              es: 'Según Nyquist: f_s > 2 · 20 kHz = 40 kHz.',
              en: 'By Nyquist: f_s > 2 · 20 kHz = 40 kHz.',
            },
            {
              es: 'Por eso el estándar CD usa 44,1 kHz.',
              en: 'That is why the CD standard uses 44.1 kHz.',
            },
          ],
          { es: 'f_s > 40 kHz', en: 'f_s > 40 kHz' },
        ],
        {
          es: '\\int_{-\\infty}^{\\infty} |f(t)|^2\\,dt = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} |F(\\omega)|^2\\,d\\omega',
          en: '\\int_{-\\infty}^{\\infty} |f(t)|^2\\,dt = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} |F(\\omega)|^2\\,d\\omega',
        },
        'wave_phasor',
        [
          {
            es: 'La complejidad algorítmica de la FFT de tamaño N es:',
            en: 'The algorithmic complexity of an N-point FFT is:',
          },
          [{ es: 'O(N²)', en: 'O(N²)' }, { es: 'O(N log N)', en: 'O(N log N)' }, { es: 'O(2ᴺ)', en: 'O(2ᴺ)' }],
          1,
          {
            es: 'Cooley-Tukey divide recursivamente la DFT logrando O(N log N).',
            en: 'Cooley-Tukey recursively divides the DFT to achieve O(N log N).',
          },
        ],
        [
          {
            es: 'El aliasing se evita muestreando a una frecuencia:',
            en: 'Aliasing is avoided by sampling at a rate:',
          },
          [
            { es: 'Menor que f_max', en: 'Lower than f_max' },
            { es: 'Mayor que 2·f_max', en: 'Greater than 2·f_max' },
            { es: 'Igual a f_max/2', en: 'Equal to f_max/2' },
          ],
          1,
          {
            es: 'Criterio de Nyquist-Shannon.',
            en: 'Nyquist-Shannon sampling criterion.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-09',
    { es: 'Variable Compleja', en: 'Complex Analysis' },
    {
      es: 'Tema 9: Variable Compleja y Teorema de los Residuos',
      en: 'Topic 9: Complex Analysis & Residue Theorem',
    },
    {
      es: 'Funciones holomorfas, ecuaciones de Cauchy-Riemann, integral de Cauchy y cálculo de residuos.',
      en: 'Holomorphic functions, Cauchy-Riemann equations, Cauchy’s integral formula, and residue calculus.',
    },
    'waves',
    [
      [
        'uni-m-09-1',
        {
          es: 'Funciones Holomorfas y Cauchy-Riemann',
          en: 'Holomorphic Functions & Cauchy-Riemann',
        },
        {
          es: 'Derivabilidad compleja y funciones armónicas conjugadas.',
          en: 'Complex differentiability and harmonic conjugate functions.',
        },
        [
          {
            es: 'f(x+iy) = u(x,y) + i·v(x,y) es holomorfa si satisface uₓ = vᵧ y uᵧ = −vₓ.',
            en: 'f(x+iy) = u(x,y) + i·v(x,y) is holomorphic if it satisfies uₓ = vᵧ and uᵧ = −vₓ.',
          },
          {
            es: 'Tanto u como v cumplen la ecuación de Laplace: ∇²u = 0, ∇²v = 0.',
            en: 'Both u and v satisfy Laplace’s equation: ∇²u = 0, ∇²v = 0.',
          },
          {
            es: 'Una función holomorfa es infinitamente derivable (analítica) en su dominio.',
            en: 'A holomorphic function is infinitely differentiable (analytic) on its domain.',
          },
        ],
        [
          {
            es: 'Comprueba si f(z) = z² es holomorfa.',
            en: 'Verify whether f(z) = z² is holomorphic.',
          },
          [
            {
              es: 'z² = (x² − y²) + i(2xy) ⇒ u = x²−y², v = 2xy.',
              en: 'z² = (x² − y²) + i(2xy) ⇒ u = x²−y², v = 2xy.',
            },
            {
              es: 'uₓ = 2x = vᵧ; uᵧ = −2y = −vₓ. Se cumplen en todo ℂ.',
              en: 'uₓ = 2x = vᵧ; uᵧ = −2y = −vₓ. Satisfied across all of ℂ.',
            },
          ],
          {
            es: 'f(z) = z² es entera (holomorfa en todo ℂ)',
            en: 'f(z) = z² is entire (holomorphic on all of ℂ)',
          },
        ],
        {
          es: '\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y} \\;;\\; \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}',
          en: '\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y} \\;;\\; \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}',
        },
        'vector_sum',
        [
          {
            es: '¿Es holomorfa la función f(z) = z̄ (conjugado)?',
            en: 'Is the complex conjugate function f(z) = z̄ holomorphic?',
          },
          [
            { es: 'Sí, en todo ℂ', en: 'Yes, everywhere in ℂ' },
            { es: 'No, en ningún punto', en: 'No, nowhere in ℂ' },
            { es: 'Solo en z = 0', en: 'Only at z = 0' },
          ],
          1,
          {
            es: 'u=x, v=−y ⇒ uₓ=1 ≠ vᵧ=−1.',
            en: 'u=x, v=−y ⇒ uₓ=1 ≠ vᵧ=−1.',
          },
        ],
        [
          {
            es: 'Las partes real e imaginaria de una función holomorfa son:',
            en: 'The real and imaginary parts of a holomorphic function are:',
          },
          [
            { es: 'Funciones armónicas (∇²u = 0)', en: 'Harmonic functions (∇²u = 0)' },
            { es: 'Siempre constantes', en: 'Always constant' },
            { es: 'Lineales', en: 'Linear' },
          ],
          0,
          {
            es: 'Derivar Cauchy-Riemann da uₓₓ + uᵧᵧ = 0.',
            en: 'Differentiating Cauchy-Riemann gives uₓₓ + uᵧᵧ = 0.',
          },
        ],
      ],
      [
        'uni-m-09-2',
        {
          es: 'Teorema Integral y Fórmula de Cauchy',
          en: 'Cauchy’s Integral Theorem & Formula',
        },
        {
          es: 'Integración de contorno en ℂ e independencia del camino en dominios simplemente conexos.',
          en: 'Contour integration in ℂ and path independence on simply connected domains.',
        },
        [
          {
            es: 'Si f es holomorfa en el interior y borde de C, entonces ∮_C f(z) dz = 0.',
            en: 'If f is holomorphic inside and on contour C, then ∮_C f(z) dz = 0.',
          },
          {
            es: 'Fórmula integral de Cauchy: f(z₀) = (1/2πi) ∮_C [f(z)/(z − z₀)] dz.',
            en: 'Cauchy’s integral formula: f(z₀) = (1/2πi) ∮_C [f(z)/(z − z₀)] dz.',
          },
          {
            es: 'Los valores en el contorno determinan completamente f en el interior.',
            en: 'Boundary values completely determine f in the interior.',
          },
        ],
        [
          {
            es: 'Calcula ∮_{|z|=2} [e^z / (z − 1)] dz en sentido antihorario.',
            en: 'Evaluate ∮_{|z|=2} [e^z / (z − 1)] dz counterclockwise.',
          },
          [
            {
              es: 'z₀ = 1 está dentro del círculo |z| = 2 y f(z) = e^z es entera.',
              en: 'z₀ = 1 lies inside the circle |z| = 2 and f(z) = e^z is entire.',
            },
            {
              es: 'Por fórmula de Cauchy: 2πi · f(1) = 2πi·e.',
              en: 'By Cauchy’s integral formula: 2πi · f(1) = 2πi·e.',
            },
          ],
          { es: '2πi·e', en: '2πi·e' },
        ],
        {
          es: 'f(z_0) = \\frac{1}{2\\pi i} \\oint_C \\frac{f(z)}{z - z_0}\\,dz',
          en: 'f(z_0) = \\frac{1}{2\\pi i} \\oint_C \\frac{f(z)}{z - z_0}\\,dz',
        },
        'wave_phasor',
        [
          {
            es: '¿Cuánto vale ∮_{|z|=1} z³ dz?',
            en: 'What is the value of ∮_{|z|=1} z³ dz?',
          },
          [{ es: '2πi', en: '2πi' }, { es: '0', en: '0' }, { es: 'πi', en: 'πi' }],
          1,
          {
            es: 'z³ es holomorfa dentro del disco unidad ⇒ integral cerrada nula.',
            en: 'z³ is holomorphic inside the unit disk ⇒ closed integral is zero.',
          },
        ],
        [
          {
            es: '¿Cuánto vale ∮_{|z|=1} (1/z) dz?',
            en: 'What is the value of ∮_{|z|=1} (1/z) dz?',
          },
          [{ es: '0', en: '0' }, { es: '2πi', en: '2πi' }, { es: '1', en: '1' }],
          1,
          {
            es: 'Parametrizando z = e^(iθ) resulta ∫₀^(2π) i dθ = 2πi.',
            en: 'Parametrizing z = e^(iθ) yields ∫₀^(2π) i dθ = 2πi.',
          },
        ],
      ],
      [
        'uni-m-09-3',
        {
          es: 'Series de Laurent y Teorema de los Residuos',
          en: 'Laurent Series & Residue Theorem',
        },
        {
          es: 'Clasificación de singularidades y evaluación de integrales reales impropias mediante residuos.',
          en: 'Classification of singularities and evaluation of improper real integrals via residues.',
        },
        [
          {
            es: 'El residuo Res(f, z₀) es el coeficiente a₋₁ de (z − z₀)⁻¹ en la serie de Laurent.',
            en: 'The residue Res(f, z₀) is the coefficient a₋₁ of (z − z₀)⁻¹ in the Laurent series.',
          },
          {
            es: 'Teorema de los Residuos: ∮_C f(z) dz = 2πi · ∑ Res(f, zₖ).',
            en: 'Residue Theorem: ∮_C f(z) dz = 2πi · ∑ Res(f, zₖ).',
          },
          {
            es: 'Para un polo simple z₀: Res(f, z₀) = lim(z→z₀) (z − z₀)f(z).',
            en: 'For a simple pole z₀: Res(f, z₀) = lim(z→z₀) (z − z₀)f(z).',
          },
        ],
        [
          {
            es: 'Calcula Res(f, i) para f(z) = 1 / (z² + 1).',
            en: 'Compute Res(f, i) for f(z) = 1 / (z² + 1).',
          },
          [
            {
              es: 'z² + 1 = (z − i)(z + i), polo simple en z₀ = i.',
              en: 'z² + 1 = (z − i)(z + i), simple pole at z₀ = i.',
            },
            {
              es: 'Res(f, i) = lim(z→i) 1/(z + i) = 1/(2i) = −i/2.',
              en: 'Res(f, i) = lim(z→i) 1/(z + i) = 1/(2i) = −i/2.',
            },
          ],
          { es: 'Res(f, i) = −i/2', en: 'Res(f, i) = −i/2' },
        ],
        {
          es: '\\oint_C f(z)\\,dz = 2\\pi i \\sum_k \\operatorname{Res}(f, z_k)',
          en: '\\oint_C f(z)\\,dz = 2\\pi i \\sum_k \\operatorname{Res}(f, z_k)',
        },
        'fraction_visual',
        [
          {
            es: 'El residuo en un polo simple z₀ es el coeficiente de:',
            en: 'The residue at a simple pole z₀ is the coefficient of:',
          },
          [
            { es: '(z − z₀)⁰', en: '(z − z₀)⁰' },
            { es: '(z − z₀)⁻¹', en: '(z − z₀)⁻¹' },
            { es: '(z − z₀)⁻²', en: '(z − z₀)⁻²' },
          ],
          1,
          {
            es: 'Por definición, a₋₁ es el único término cuya integral cerrada no se anula.',
            en: 'By definition, a₋₁ is the only term whose closed contour integral does not vanish.',
          },
        ],
        [
          {
            es: 'Usando residuos en el semiplano superior, ∫_(−∞)^∞ dx/(x²+1) da:',
            en: 'Using residues in the upper half-plane, ∫_(−∞)^∞ dx/(x²+1) gives:',
          },
          [{ es: 'π', en: 'π' }, { es: '2π', en: '2π' }, { es: 'π/2', en: 'π/2' }],
          0,
          {
            es: '2πi · Res(f, i) = 2πi · (1/2i) = π.',
            en: '2πi · Res(f, i) = 2πi · (1/2i) = π.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-10',
    { es: 'Probabilidad y Estadística', en: 'Probability & Statistics' },
    {
      es: 'Tema 10: Probabilidad, Distribuciones e Inferencia',
      en: 'Topic 10: Probability, Distributions & Inference',
    },
    {
      es: 'Variables aleatorias continuas, Teorema Central del Límite, intervalos de confianza y contrastes.',
      en: 'Continuous random variables, Central Limit Theorem, confidence intervals, and hypothesis testing.',
    },
    'quiz',
    [
      [
        'uni-m-10-1',
        {
          es: 'Variables Aleatorias, Esperanza y Varianza',
          en: 'Random Variables, Expectation & Variance',
        },
        {
          es: 'Funciones de densidad f(x), distribución acumulada F(x) y momentos.',
          en: 'Probability density functions f(x), cumulative distribution F(x), and moments.',
        },
        [
          {
            es: 'Para variable continua: ∫_(−∞)^∞ f(x)dx = 1 y P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx.',
            en: 'For a continuous RV: ∫_(−∞)^∞ f(x)dx = 1 and P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx.',
          },
          {
            es: 'E[X] = ∫ x·f(x)dx y Var(X) = E[X²] − (E[X])².',
            en: 'E[X] = ∫ x·f(x)dx and Var(X) = E[X²] − (E[X])².',
          },
          {
            es: 'Distribuciones clave: Binomial, Poisson, Exponencial y Normal N(μ, σ²).',
            en: 'Key distributions: Binomial, Poisson, Exponential, and Normal N(μ, σ²).',
          },
        ],
        [
          {
            es: 'Una máquina falla según Exponencial con λ = 0,2 fallos/hora. Halla el tiempo medio entre fallos.',
            en: 'A machine fails following an Exponential distribution with λ = 0.2 failures/hour. Find the mean time between failures.',
          },
          [
            {
              es: 'En Exp(λ), la media es E[T] = 1/λ.',
              en: 'For Exp(λ), the mean is E[T] = 1/λ.',
            },
            {
              es: 'E[T] = 1 / 0,2 = 5 horas.',
              en: 'E[T] = 1 / 0.2 = 5 hours.',
            },
          ],
          { es: 'E[T] = 5 h', en: 'E[T] = 5 h' },
        ],
        {
          es: '\\operatorname{Var}(X) = E[X^2] - (E[X])^2',
          en: '\\operatorname{Var}(X) = E[X^2] - (E[X])^2',
        },
        'fraction_visual',
        [
          {
            es: 'Si X ~ Poisson(λ = 4), su varianza es:',
            en: 'If X ~ Poisson(λ = 4), its variance is:',
          },
          [{ es: '2', en: '2' }, { es: '4', en: '4' }, { es: '16', en: '16' }],
          1,
          {
            es: 'En la distribución de Poisson, media y varianza son iguales a λ.',
            en: 'In the Poisson distribution, both mean and variance equal λ.',
          },
        ],
        [
          {
            es: 'La propiedad de "falta de memoria" caracteriza a la distribución:',
            en: 'The "memoryless" property characterizes which distribution:',
          },
          [
            { es: 'Normal', en: 'Normal' },
            { es: 'Exponencial', en: 'Exponential' },
            { es: 'Uniforme', en: 'Uniform' },
          ],
          1,
          {
            es: 'P(T > s+t | T > s) = P(T > t).',
            en: 'P(T > s+t | T > s) = P(T > t).',
          },
        ],
      ],
      [
        'uni-m-10-2',
        {
          es: 'Teorema Central del Límite y Estimación',
          en: 'Central Limit Theorem & Estimation',
        },
        {
          es: 'Distribución de la media muestral X̄ y construcción de intervalos de confianza.',
          en: 'Sampling distribution of the sample mean X̄ and construction of confidence intervals.',
        },
        [
          {
            es: 'TCL: para n grande, X̄ ≈ N(μ, σ²/n) independientemente de la distribución poblacional.',
            en: 'CLT: for large n, X̄ ≈ N(μ, σ²/n) regardless of the population distribution.',
          },
          {
            es: 'Error típico de la media: SE = σ / √n.',
            en: 'Standard error of the mean: SE = σ / √n.',
          },
          {
            es: 'IC 95 % (σ conocida): X̄ ± 1,96·(σ/√n).',
            en: '95% CI (known σ): X̄ ± 1.96·(σ/√n).',
          },
        ],
        [
          {
            es: 'Con n = 100 muestras, X̄ = 50 y σ = 10, halla el IC al 95 % para μ.',
            en: 'With n = 100 samples, X̄ = 50, and σ = 10, find the 95% CI for μ.',
          },
          [
            {
              es: 'SE = 10 / √100 = 1.',
              en: 'SE = 10 / √100 = 1.',
            },
            {
              es: '50 ± 1,96 · 1 = [48,04 ; 51,96].',
              en: '50 ± 1.96 · 1 = [48.04, 51.96].',
            },
          ],
          { es: 'IC 95% = [48,04 ; 51,96]', en: '95% CI = [48.04, 51.96]' },
        ],
        {
          es: '\\text{IC} = \\bar{X} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}',
          en: '\\text{CI} = \\bar{X} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}',
        },
        'fraction_visual',
        [
          {
            es: 'Para reducir a la mitad el ancho del intervalo de confianza, el tamaño muestral n debe:',
            en: 'To cut the width of a confidence interval in half, the sample size n must be:',
          },
          [
            { es: 'Duplicarse', en: 'Doubled' },
            { es: 'Cuadruplicarse (×4)', en: 'Quadrupled (×4)' },
            { es: 'Dividirse por 2', en: 'Halved' },
          ],
          1,
          {
            es: 'Como SE ∝ 1/√n, multiplicar n por 4 reduce el margen a la mitad.',
            en: 'Since SE ∝ 1/√n, multiplying n by 4 cuts the margin of error in half.',
          },
        ],
        [
          {
            es: 'Cuando σ poblacional es desconocida y n es pequeño, se emplea la distribución:',
            en: 'When population σ is unknown and n is small, we use the:',
          },
          [
            { es: 't de Student', en: 'Student’s t distribution' },
            { es: 'Poisson', en: 'Poisson' },
            { es: 'Exponencial', en: 'Exponential' },
          ],
          0,
          {
            es: 'La t de Student con n−1 grados de libertad compensa estimar σ con s.',
            en: 'Student’s t with n−1 degrees of freedom accounts for estimating σ with s.',
          },
        ],
      ],
      [
        'uni-m-10-3',
        {
          es: 'Contrastes de Hipótesis y p-valor',
          en: 'Hypothesis Testing & p-Value',
        },
        {
          es: 'Error tipo I (α), potencia (1−β), p-valor y regresión lineal.',
          en: 'Type I error (α), power (1−β), p-value, and linear regression.',
        },
        [
          {
            es: 'H₀ (hipótesis nula) se rechaza si p-valor < α (nivel de significación).',
            en: 'H₀ (null hypothesis) is rejected if p-value < α (significance level).',
          },
          {
            es: 'Error Tipo I: rechazar H₀ siendo verdadera (probabilidad α).',
            en: 'Type I error: rejecting H₀ when it is actually true (probability α).',
          },
          {
            es: 'R² mide la proporción de varianza explicada por la recta de regresión.',
            en: 'R² measures the proportion of variance explained by the regression line.',
          },
        ],
        [
          {
            es: 'Un contraste bilateral obtiene p-valor = 0,018 con α = 0,05. ¿Cuál es la decisión?',
            en: 'A two-tailed test yields p-value = 0.018 with α = 0.05. What is the decision?',
          },
          [
            {
              es: 'Comparamos p-valor (0,018) < α (0,05).',
              en: 'Compare p-value (0.018) < α (0.05).',
            },
            {
              es: 'Existe evidencia estadísticamente significativa para rechazar H₀.',
              en: 'There is statistically significant evidence to reject H₀.',
            },
          ],
          {
            es: 'Rechazar H₀ al 5% de significación',
            en: 'Reject H₀ at the 5% significance level',
          },
        ],
        {
          es: '\\text{Rechazar } H_0 \\iff p\\text{-valor} < \\alpha',
          en: '\\text{Reject } H_0 \\iff p\\text{-value} < \\alpha',
        },
        'slope_tangent',
        [
          {
            es: 'El error Tipo I consiste en:',
            en: 'A Type I error consists of:',
          },
          [
            { es: 'Rechazar H₀ cuando es cierta', en: 'Rejecting H₀ when it is true' },
            { es: 'No rechazar H₀ cuando es falsa', en: 'Failing to reject H₀ when it is false' },
            { es: 'Cometer un error de redondeo', en: 'Making a rounding error' },
          ],
          0,
          {
            es: 'Es un falso positivo controlado por el nivel α.',
            en: 'It is a false positive controlled by the significance level α.',
          },
        ],
        [
          {
            es: 'Si p-valor = 0,24 y α = 0,05:',
            en: 'If p-value = 0.24 and α = 0.05:',
          },
          [
            { es: 'Se rechaza H₀', en: 'H₀ is rejected' },
            { es: 'No hay evidencia para rechazar H₀', en: 'Insufficient evidence to reject H₀' },
            { es: 'H₀ queda demostrada al 100 %', en: 'H₀ is proven 100%' },
          ],
          1,
          {
            es: 'Al ser p ≥ α, no se rechaza la hipótesis nula.',
            en: 'Since p ≥ α, we fail to reject the null hypothesis.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-m-11',
    { es: 'Cálculo Numérico', en: 'Numerical Analysis' },
    {
      es: 'Tema 11: Métodos Numéricos e Ingeniería Computacional',
      en: 'Topic 11: Numerical Methods & Computational Engineering',
    },
    {
      es: 'Búsqueda de raíces (Newton-Raphson), interpolación, cuadratura numérica y Runge-Kutta.',
      en: 'Root finding (Newton-Raphson), interpolation, numerical quadrature, and Runge-Kutta.',
    },
    'vectors',
    [
      [
        'uni-m-11-1',
        {
          es: 'Búsqueda de Raíces: Bisección y Newton-Raphson',
          en: 'Root Finding: Bisection & Newton-Raphson',
        },
        {
          es: 'Resolución iterativa de ecuaciones no lineales f(x) = 0 y orden de convergencia.',
          en: 'Iterative solution of nonlinear equations f(x) = 0 and order of convergence.',
        },
        [
          {
            es: 'Newton-Raphson: xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ) tiene convergencia cuadrática.',
            en: 'Newton-Raphson: xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ) achieves quadratic convergence.',
          },
          {
            es: 'Bisección siempre converge si f(a)·f(b) < 0, pero con convergencia lineal lenta.',
            en: 'Bisection always converges if f(a)·f(b) < 0, though with slow linear convergence.',
          },
          {
            es: 'El error relativo se controla mediante |xₙ₊₁ − xₙ| / |xₙ₊₁| < tol.',
            en: 'Relative error is monitored via |xₙ₊₁ − xₙ| / |xₙ₊₁| < tol.',
          },
        ],
        [
          {
            es: 'Aplica 1 iteración de Newton-Raphson para √2 (f(x) = x² − 2) partiendo de x₀ = 1,5.',
            en: 'Apply 1 iteration of Newton-Raphson for √2 (f(x) = x² − 2) starting at x₀ = 1.5.',
          },
          [
            {
              es: 'f(1,5) = 0,25; f′(1,5) = 2(1,5) = 3.',
              en: 'f(1.5) = 0.25; f′(1.5) = 2(1.5) = 3.',
            },
            {
              es: 'x₁ = 1,5 − 0,25/3 = 1,4167 (exacto: 1,4142).',
              en: 'x₁ = 1.5 − 0.25/3 = 1.4167 (exact: 1.4142).',
            },
          ],
          { es: 'x₁ ≈ 1,4167', en: 'x₁ ≈ 1.4167' },
        ],
        {
          es: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}",
          en: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}",
        },
        'slope_tangent',
        [
          {
            es: '¿Qué orden de convergencia tiene Newton-Raphson cerca de una raíz simple?',
            en: 'What is the convergence order of Newton-Raphson near a simple root?',
          },
          [
            { es: 'Lineal (1)', en: 'Linear (1)' },
            { es: 'Cuadrático (2)', en: 'Quadratic (2)' },
            { es: 'Logarítmico', en: 'Logarithmic' },
          ],
          1,
          {
            es: 'El número de cifras exactas prácticamente se duplica en cada paso.',
            en: 'The number of accurate digits roughly doubles on every step.',
          },
        ],
        [
          {
            es: 'Newton-Raphson falla si en la iteración ocurre:',
            en: 'Newton-Raphson fails during an iteration if:',
          },
          [
            { es: 'f′(xₙ) = 0', en: 'f′(xₙ) = 0' },
            { es: 'f(xₙ) = 0', en: 'f(xₙ) = 0' },
            { es: 'xₙ > 1', en: 'xₙ > 1' },
          ],
          0,
          {
            es: 'Dividir por f′(xₙ) = 0 produce tangente horizontal y divergencia.',
            en: 'Dividing by f′(xₙ) = 0 corresponds to a horizontal tangent and divergence.',
          },
        ],
      ],
      [
        'uni-m-11-2',
        {
          es: 'Interpolación y Cuadratura Numérica (Simpson)',
          en: 'Interpolation & Numerical Quadrature (Simpson)',
        },
        {
          es: 'Polinomios de Lagrange/splines y reglas del trapecio y Simpson 1/3.',
          en: 'Lagrange polynomials/splines and trapezoidal and Simpson’s 1/3 rules.',
        },
        [
          {
            es: 'Regla del trapecio: error global O(h²).',
            en: 'Trapezoidal rule: global error O(h²).',
          },
          {
            es: 'Regla de Simpson 1/3 ajusta parábolas y tiene error O(h⁴).',
            en: 'Simpson’s 1/3 rule fits parabolas and achieves O(h⁴) error.',
          },
          {
            es: 'Splines cúbicos evitan el fenómeno de Runge en interpolación de alto grado.',
            en: 'Cubic splines avoid Runge’s phenomenon in high-degree interpolation.',
          },
        ],
        [
          {
            es: 'Aproxima ∫₀² x³ dx con Simpson 1/3 usando n = 2 subintervalos (h = 1).',
            en: 'Approximate ∫₀² x³ dx with Simpson’s 1/3 rule using n = 2 subintervals (h = 1).',
          },
          [
            {
              es: 'Puntos: f(0)=0, f(1)=1, f(2)=8.',
              en: 'Points: f(0)=0, f(1)=1, f(2)=8.',
            },
            {
              es: 'I ≈ (h/3)[f(0) + 4f(1) + f(2)] = (1/3)(0 + 4 + 8) = 4 (¡exacto!).',
              en: 'I ≈ (h/3)[f(0) + 4f(1) + f(2)] = (1/3)(0 + 4 + 8) = 4 (exact!).',
            },
          ],
          { es: 'I = 4', en: 'I = 4' },
        ],
        {
          es: '\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}[f_0 + 4f_1 + 2f_2 + \\dots + f_n]',
          en: '\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}[f_0 + 4f_1 + 2f_2 + \\dots + f_n]',
        },
        'slope_tangent',
        [
          {
            es: '¿Por qué Simpson 1/3 integra exactamente polinomios de grado 3?',
            en: 'Why does Simpson’s 1/3 rule integrate cubic polynomials exactly?',
          },
          [
            {
              es: 'Por simetría de los errores de grado impar',
              en: 'Due to symmetry canceling odd-degree error terms',
            },
            { es: 'Porque usa rectas', en: 'Because it uses straight lines' },
            { es: 'Solo es exacto hasta grado 1', en: 'It is only exact up to degree 1' },
          ],
          0,
          {
            es: 'Su término de error depende de f⁽⁴⁾(ξ), que es 0 para grado ≤ 3.',
            en: 'Its error term depends on f⁽⁴⁾(ξ), which vanishes for degree ≤ 3.',
          },
        ],
        [
          {
            es: 'Las oscilaciones extremas al interpolar con un único polinomio de grado alto se llaman:',
            en: 'Extreme edge oscillations when interpolating with a single high-degree polynomial are called:',
          },
          [
            { es: 'Fenómeno de Gibbs', en: 'Gibbs phenomenon' },
            { es: 'Fenómeno de Runge', en: 'Runge’s phenomenon' },
            { es: 'Efecto Doppler', en: 'Doppler effect' },
          ],
          1,
          {
            es: 'Por eso se prefieren splines cúbicos o nodos de Chebyshev.',
            en: 'That is why cubic splines or Chebyshev nodes are preferred.',
          },
        ],
      ],
      [
        'uni-m-11-3',
        {
          es: 'Integración Numérica de EDOs: Euler y RK4',
          en: 'Numerical ODE Integration: Euler & RK4',
        },
        {
          es: 'Resolución paso a paso de sistemas dinámicos y estabilidad numérica.',
          en: 'Step-by-step integration of dynamical systems and numerical stability.',
        },
        [
          {
            es: 'Euler explícito: yₙ₊₁ = yₙ + h·f(tₙ, yₙ), error global O(h).',
            en: 'Explicit Euler: yₙ₊₁ = yₙ + h·f(tₙ, yₙ), global error O(h).',
          },
          {
            es: 'Runge-Kutta clásico (RK4) evalúa 4 pendientes intermedias y logra error global O(h⁴).',
            en: 'Classical Runge-Kutta (RK4) samples 4 intermediate slopes and achieves O(h⁴) global error.',
          },
          {
            es: 'En problemas rígidos (stiff), los métodos implícitos son necesarios para mantener estabilidad.',
            en: 'For stiff problems, implicit methods are required to preserve numerical stability.',
          },
        ],
        [
          {
            es: 'Con Euler (h = 0,5) aproxima y(0,5) para y′ = y, y(0) = 1.',
            en: 'Using Euler (h = 0.5), approximate y(0.5) for y′ = y, y(0) = 1.',
          },
          [
            {
              es: 'y₁ = y₀ + h·f(0, 1) = 1 + 0,5·1 = 1,5 (exacto e^(0,5) ≈ 1,6487).',
              en: 'y₁ = y₀ + h·f(0, 1) = 1 + 0.5·1 = 1.5 (exact e^(0.5) ≈ 1.6487).',
            },
          ],
          { es: 'y(0,5) ≈ 1,5', en: 'y(0.5) ≈ 1.5' },
        ],
        {
          es: 'y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)',
          en: 'y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)',
        },
        'ballistic_decomp',
        [
          {
            es: 'El error global del método RK4 es del orden de:',
            en: 'The global truncation error of the RK4 method is of order:',
          },
          [{ es: 'O(h)', en: 'O(h)' }, { es: 'O(h²)', en: 'O(h²)' }, { es: 'O(h⁴)', en: 'O(h⁴)' }],
          2,
          {
            es: 'Reducir el paso h a la mitad divide el error de RK4 por 16.',
            en: 'Halving the step size h reduces RK4’s error by a factor of 16.',
          },
        ],
        [
          {
            es: 'Euler explícito es más impreciso que RK4 porque:',
            en: 'Explicit Euler is less accurate than RK4 because:',
          },
          [
            {
              es: 'Solo evalúa la pendiente al inicio del paso',
              en: 'It only evaluates the slope at the start of the step',
            },
            { es: 'Usa pasos negativos', en: 'It uses negative step sizes' },
            { es: 'No funciona con EDOs lineales', en: 'It fails on linear ODEs' },
          ],
          0,
          {
            es: 'Desprecia la curvatura de la solución dentro del intervalo [tₙ, tₙ₊₁].',
            en: 'It ignores the curvature of the solution across [tₙ, tₙ₊₁].',
          },
        ],
      ],
    ],
  ],
];
