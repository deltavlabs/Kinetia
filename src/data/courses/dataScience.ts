import type { AcademicLevelId } from '../../types';
import type { LanguageCode } from '../../locales/translations';
import type { SubjectCourse } from '../curriculumTypes';
import { buildTopicsFromTuples, type TopicTuple } from '../syllabusBuilder';

const DS_BACH: TopicTuple[] = [
  [
    'bac-ds-01',
    { es: 'Bloque 1 · Estadística Descriptiva', en: 'Unit 1 · Descriptive Statistics' },
    {
      es: 'Tema 1: Media, Mediana, Varianza y Detección de Outliers',
      en: 'Topic 1: Mean, Median, Variance & Outlier Detection',
    },
    {
      es: 'Resume conjuntos de datos con rigor y elige medidas robustas frente a valores atípicos.',
      en: 'Summarize datasets rigorously and choose robust statistics resistant to extreme outliers.',
    },
    'quiz',
    [
      [
        'bac-ds-01-1',
        { es: 'Tendencia Central: Media vs Mediana', en: 'Central Tendency: Mean vs Median' },
        {
          es: 'Comprende cuándo la media se distorsiona por outliers y cuándo la mediana describe mejor la realidad.',
          en: 'Understand when outliers skew the mean and when the median better represents typical values.',
        },
        [
          {
            es: 'Media aritmética: $\\bar{x} = (\\sum x_i) / n$ (sensible a valores extremos).',
            en: 'Arithmetic mean: $\\bar{x} = (\\sum x_i) / n$ (sensitive to extreme values).',
          },
          {
            es: 'Mediana: valor central al ordenar los datos (robusta frente a outliers).',
            en: 'Median: middle value of sorted data (robust against outliers).',
          },
          {
            es: 'En salarios o precios de vivienda, la distribución es asimétrica y la mediana es más representativa.',
            en: 'For salaries or housing prices, skewed distributions make the median more representative.',
          },
        ],
        [
          {
            es: 'Dados los sueldos $[20, 22, 24, 26, 208]$ (en $\\text{k€}$), calcula media y mediana.',
            en: 'Given salaries $[20, 22, 24, 26, 208]$ (in $\\text{k€}$), find the mean and median.',
          },
          [
            {
              es: 'Media $= 300 / 5 = 60\\text{ k€}$ (distorsionada por $208$).',
              en: 'Mean $= 300 / 5 = 60\\text{ k€}$ (skewed by $208$).',
            },
            {
              es: 'Mediana $=$ valor central $= 24\\text{ k€}$.',
              en: 'Median $=$ middle value $= 24\\text{ k€}$.',
            },
          ],
          { es: 'Media = $60\\text{ k€}$ · Mediana = $24\\text{ k€}$', en: 'Mean = $60\\text{ k€}$ · Median = $24\\text{ k€}$' },
        ],
        {
          es: '\\bar{x} = \\frac{1}{n}\\sum x_i \\quad\\cdot\\quad \\text{Mediana} = Q_2\\;(\\text{percentil } 50)',
          en: '\\bar{x} = \\frac{1}{n}\\sum x_i \\quad\\cdot\\quad \\text{Median} = Q_2\\;(\\text{50th percentile})',
        },
        'fraction_visual',
        [
          {
            es: '¿Cuál es la mediana del conjunto ordenado $[3, 7, 9, 15, 40]$?',
            en: 'What is the median of the sorted dataset $[3, 7, 9, 15, 40]$?',
          },
          [
            { es: '$9$', en: '$9$' },
            { es: '$14.8$', en: '$14.8$' },
            { es: '$15$', en: '$15$' },
            { es: '$7$', en: '$7$' },
          ],
          0,
          {
            es: 'Con $5$ datos ordenados, el valor central (posición $3$) es $9$.',
            en: 'With $5$ sorted values, the middle entry (3rd position) is $9$.',
          },
        ],
        [
          {
            es: 'Si añades un valor extremo muy alto a una muestra, ¿qué medida cambia mucho más?',
            en: 'If you add one extremely large outlier to a sample, which statistic shifts much more?',
          },
          [
            { es: 'La media aritmética', en: 'The arithmetic mean' },
            { es: 'La mediana', en: 'The median' },
            { es: 'El rango intercuartílico', en: 'The interquartile range' },
            { es: 'El mínimo', en: 'The minimum' },
          ],
          0,
          {
            es: 'La media suma directamente todos los valores y se desplaza hacia el outlier.',
            en: 'The mean sums every value directly, pulling the average toward the outlier.',
          },
        ],
        [
          {
            es: '¿Qué mide el rango intercuartílico (IQR)?',
            en: 'What does the interquartile range (IQR) measure?',
          },
          [
            { es: '$Q_3 - Q_1$ (la dispersión del $50\\%$ central)', en: '$Q_3 - Q_1$ (the spread of the middle $50\\%$)' },
            { es: 'Máximo $-$ Mínimo', en: 'Maximum $-$ Minimum' },
            { es: 'Media $-$ Moda', en: 'Mean $-$ Mode' },
            { es: 'La suma total de los datos', en: 'The sum of all observations' },
          ],
          0,
          {
            es: '$\\text{IQR} = Q_3 - Q_1$ y sirve para identificar outliers (más allá de $1.5 \\cdot \\text{IQR}$).',
            en: '$\\text{IQR} = Q_3 - Q_1$ and flags outliers beyond $1.5 \\cdot \\text{IQR}$.',
          },
        ],
        [
          {
            es: 'Si un conjunto tiene un número par de datos $[2, 4, 8, 10]$, ¿cuál es su mediana?',
            en: 'For an even-sized sorted dataset $[2, 4, 8, 10]$, what is the median?',
          },
          [
            { es: '$6$', en: '$6$' },
            { es: '$4$', en: '$4$' },
            { es: '$8$', en: '$8$' },
            { es: '$5$', en: '$5$' },
          ],
          0,
          {
            es: 'Es el promedio de los dos valores centrales: $(4 + 8) / 2 = 6$.',
            en: 'It is the average of the two middle values: $(4 + 8) / 2 = 6$.',
          },
        ],
      ],
      [
        'bac-ds-01-2',
        { es: 'Varianza, Desviación Estándar y Puntuación Z', en: 'Variance, Standard Deviation & Z-Scores' },
        {
          es: 'Mide cuánto se dispersan los datos alrededor de la media y estandariza variables de distintas escalas.',
          en: 'Measure spread around the mean and standardize variables across different measurement units.',
        },
        [
          {
            es: 'Varianza muestral: $s^2 = \\sum(x_i - \\bar{x})^2 / (n - 1)$.',
            en: 'Sample variance: $s^2 = \\sum(x_i - \\bar{x})^2 / (n - 1)$.',
          },
          {
            es: 'Desviación estándar: $s = \\sqrt{s^2}$ (tiene las mismas unidades que los datos).',
            en: 'Standard deviation: $s = \\sqrt{s^2}$ (carries the exact same units as the data).',
          },
          {
            es: 'Puntuación $Z$: $z = (x - \\mu) / \\sigma$ indica cuántas desviaciones estándar se aleja un dato de la media.',
            en: 'Z-score: $z = (x - \\mu) / \\sigma$ tells how many standard deviations a point lies from the mean.',
          },
        ],
        [
          {
            es: 'En un examen con $\\mu = 70$ y $\\sigma = 10$, sacas $85$. Calcula tu puntuación $z$.',
            en: 'On an exam with $\\mu = 70$ and $\\sigma = 10$, you score $85$. Find your $z$-score.',
          },
          [
            {
              es: '$z = (85 - 70) / 10 = +1.5$ desviaciones estándar sobre la media.',
              en: '$z = (85 - 70) / 10 = +1.5$ standard deviations above the mean.',
            },
          ],
          { es: '$z = +1.5$', en: '$z = +1.5$' },
        ],
        {
          es: 'z = \\frac{x - \\mu}{\\sigma} \\quad\\cdot\\quad \\sigma = \\sqrt{\\frac{1}{N}\\sum(x_i - \\mu)^2}',
          en: 'z = \\frac{x - \\mu}{\\sigma} \\quad\\cdot\\quad \\sigma = \\sqrt{\\frac{1}{N}\\sum(x_i - \\mu)^2}',
        },
        'slope_tangent',
        [
          {
            es: 'Si todos los valores de una muestra son idénticos $[5, 5, 5, 5]$, ¿cuánto vale su desviación estándar?',
            en: 'If every value in a sample is identical $[5, 5, 5, 5]$, what is its standard deviation?',
          },
          [
            { es: '$0$', en: '$0$' },
            { es: '$5$', en: '$5$' },
            { es: '$1$', en: '$1$' },
            { es: '$25$', en: '$25$' },
          ],
          0,
          { es: 'No existe ninguna dispersión alrededor de la media: $\\sigma = 0$.', en: 'There is zero spread around the mean: $\\sigma = 0$.' },
        ],
        [
          {
            es: 'Si $\\mu = 100$ y $\\sigma = 15$, ¿qué puntuación $z$ corresponde a $x = 130$?',
            en: 'If $\\mu = 100$ and $\\sigma = 15$, what $z$-score corresponds to $x = 130$?',
          },
          [
            { es: '$+2.0$', en: '$+2.0$' },
            { es: '$+1.5$', en: '$+1.5$' },
            { es: '$+30$', en: '$+30$' },
            { es: '$+0.5$', en: '$+0.5$' },
          ],
          0,
          { es: '$z = (130 - 100) / 15 = 2.0$.', en: '$z = (130 - 100) / 15 = 2.0$.' },
        ],
        [
          {
            es: '¿Por qué se divide por $(n - 1)$ en la varianza muestral $s^2$ (corrección de Bessel)?',
            en: 'Why do we divide by $(n - 1)$ in sample variance $s^2$ (Bessel’s correction)?',
          },
          [
            {
              es: 'Para obtener un estimador insesgado de la varianza poblacional',
              en: 'To obtain an unbiased estimator of the population variance',
            },
            { es: 'Para hacer el número más pequeño', en: 'To make the value smaller' },
            { es: 'Porque $n$ siempre es cero', en: 'Because $n$ is always zero' },
            { es: 'Para eliminar la raíz cuadrada', en: 'To avoid taking a square root' },
          ],
          0,
          {
            es: 'Al estimar la media desde la propia muestra se pierde $1$ grado de libertad.',
            en: 'Estimating the mean from the sample itself consumes $1$ degree of freedom.',
          },
        ],
        [
          {
            es: '¿Qué ventaja tiene la desviación estándar frente a la varianza al interpretar un resultado?',
            en: 'What advantage does standard deviation have over variance when interpreting results?',
          },
          [
            {
              es: 'Se expresa en las mismas unidades originales que la variable',
              en: 'It is expressed in the exact same original units as the variable',
            },
            { es: 'Nunca puede ser cero', en: 'It can never equal zero' },
            { es: 'Siempre es mayor que la media', en: 'It is always larger than the mean' },
            { es: 'No depende de los datos', en: 'It does not depend on the data' },
          ],
          0,
          {
            es: 'La varianza está al cuadrado (ej. $\\text{m}^2$), mientras que $\\sigma$ conserva las unidades originales ($\\text{m}$).',
            en: 'Variance has squared units (e.g. $\\text{m}^2$), whereas $\\sigma$ keeps the original units ($\\text{m}$).',
          },
        ],
      ],
    ],
  ],
  [
    'bac-ds-02',
    { es: 'Bloque 2 · Probabilidad y Distribuciones', en: 'Unit 2 · Probability & Distributions' },
    {
      es: 'Tema 2: Teorema de Bayes, Distribución Binomial y Normal (Gauss)',
      en: 'Topic 2: Bayes’ Theorem, Binomial & Normal Distributions',
    },
    {
      es: 'Actualiza probabilidades con evidencia nueva y modela experimentos discretos $B(n, p)$ y continuos $N(\\mu, \\sigma)$.',
      en: 'Update probabilities with new evidence and model discrete $B(n, p)$ and continuous $N(\\mu, \\sigma)$ distributions.',
    },
    'quiz',
    [
      [
        'bac-ds-02-1',
        { es: 'Probabilidad Condicionada y Teorema de Bayes', en: 'Conditional Probability & Bayes’ Theorem' },
        {
          es: 'Evita la falacia de la tasa base calculando probabilidades a posteriori en diagnósticos y filtros de spam.',
          en: 'Avoid the base-rate fallacy by computing posterior probabilities in medical tests and spam filters.',
        },
        [
          {
            es: 'Probabilidad condicionada: $P(A|B) = P(A \\cap B) / P(B)$.',
            en: 'Conditional probability: $P(A|B) = P(A \\cap B) / P(B)$.',
          },
          {
            es: 'Teorema de Bayes: $P(A|B) = P(B|A)\\cdot P(A) / P(B)$.',
            en: 'Bayes’ theorem: $P(A|B) = P(B|A)\\cdot P(A) / P(B)$.',
          },
          {
            es: 'En enfermedades raras, incluso un test del $99\\%$ puede generar falsos positivos si la prevalencia es muy baja.',
            en: 'For rare diseases, even a $99\\%$ accurate test yields many false positives when prevalence is tiny.',
          },
        ],
        [
          {
            es: 'Dos sucesos independientes tienen $P(A) = 0.4$ y $P(B) = 0.5$. Halla $P(A \\cap B)$.',
            en: 'Two independent events satisfy $P(A) = 0.4$ and $P(B) = 0.5$. Find $P(A \\cap B)$.',
          },
          [
            {
              es: 'Por independencia: $P(A \\cap B) = 0.4 \\times 0.5 = 0.20$.',
              en: 'By independence: $P(A \\cap B) = 0.4 \\times 0.5 = 0.20$.',
            },
          ],
          { es: '$0.20$ ($20\\%$)', en: '$0.20$ ($20\\%$)' },
        ],
        {
          es: 'P(A|B) = \\frac{P(B|A)\\,P(A)}{P(B)}',
          en: 'P(A|B) = \\frac{P(B|A)\\,P(A)}{P(B)}',
        },
        'fraction_visual',
        [
          {
            es: 'Si $A$ y $B$ son sucesos independientes con $P(A) = 0.5$ y $P(B) = 0.2$, ¿cuánto vale $P(A \\cap B)$?',
            en: 'If events $A$ and $B$ are independent with $P(A) = 0.5$ and $P(B) = 0.2$, what is $P(A \\cap B)$?',
          },
          [
            { es: '$0.10$', en: '$0.10$' },
            { es: '$0.70$', en: '$0.70$' },
            { es: '$0.30$', en: '$0.30$' },
            { es: '$0.25$', en: '$0.25$' },
          ],
          0,
          { es: 'Para eventos independientes, $P(A \\cap B) = P(A)P(B) = 0.10$.', en: 'For independent events, $P(A \\cap B) = P(A)P(B) = 0.10$.' },
        ],
        [
          {
            es: 'En el Teorema de Bayes, ¿cómo se llama $P(A)$ antes de observar la evidencia $B$?',
            en: 'In Bayes’ theorem, what is $P(A)$ called before observing evidence $B$?',
          },
          [
            { es: 'Probabilidad a priori (prior)', en: 'Prior probability' },
            { es: 'Verosimilitud', en: 'Likelihood' },
            { es: 'Error cuadrático', en: 'Squared error' },
            { es: 'Varianza residual', en: 'Residual variance' },
          ],
          0,
          {
            es: '$P(A)$ es el conocimiento previo que se actualiza a la posterior $P(A|B)$.',
            en: '$P(A)$ is the prior belief that updates into the posterior $P(A|B)$.',
          },
        ],
        [
          {
            es: 'Si lanzas un dado justo y sabes que salió número par, ¿cuál es la probabilidad de que sea un $6$?',
            en: 'If you roll a fair die and know the outcome is even, what is the probability it is a $6$?',
          },
          [
            { es: '$1/3$', en: '$1/3$' },
            { es: '$1/6$', en: '$1/6$' },
            { es: '$1/2$', en: '$1/2$' },
            { es: '$2/3$', en: '$2/3$' },
          ],
          0,
          {
            es: 'El espacio reducido es $\\{2, 4, 6\\}$ ($3$ casos) y solo $1$ es seis: $1/3$.',
            en: 'The reduced sample space is $\\{2, 4, 6\\}$ ($3$ outcomes) and only $1$ is a six: $1/3$.',
          },
        ],
        [
          {
            es: '¿Qué significa que dos sucesos sean mutuamente excluyentes (disjuntos)?',
            en: 'What does it mean for two events to be mutually exclusive (disjoint)?',
          },
          [
            {
              es: '$P(A \\cap B) = 0$ (no pueden ocurrir a la vez)',
              en: '$P(A \\cap B) = 0$ (they cannot happen simultaneously)',
            },
            { es: '$P(A \\cap B) = P(A)\\cdot P(B)$', en: '$P(A \\cap B) = P(A)\\cdot P(B)$' },
            { es: '$P(A \\cup B) = 0$', en: '$P(A \\cup B) = 0$' },
            { es: 'Ambos tienen probabilidad $1$', en: 'Both have probability $1$' },
          ],
          0,
          {
            es: 'No comparten resultados elementales, por lo que $P(A \\cup B) = P(A) + P(B)$.',
            en: 'They share no outcomes, so $P(A \\cup B) = P(A) + P(B)$.',
          },
        ],
      ],
      [
        'bac-ds-02-2',
        { es: 'Distribución Normal N(μ, σ) y Regla Empírica', en: 'Normal Distribution N(μ, σ) & Empirical Rule' },
        {
          es: 'Comprende la campana de Gauss, su simetría y por qué aparece en tantos fenómenos naturales.',
          en: 'Understand the Gaussian bell curve, its symmetry, and why it appears across nature.',
        },
        [
          {
            es: 'Es simétrica respecto a la media $\\mu$ (donde coinciden media, mediana y moda).',
            en: 'It is symmetric about mean $\\mu$ (where mean, median, and mode coincide).',
          },
          {
            es: 'Regla $68\\text{-}95\\text{-}99.7$: $\\approx 68\\%$ cae en $\\mu\\pm 1\\sigma$, $\\approx 95\\%$ en $\\mu\\pm 2\\sigma$ y $\\approx 99.7\\%$ en $\\mu\\pm 3\\sigma$.',
            en: 'Empirical $68\\text{-}95\\text{-}99.7$ rule: $\\approx 68\\%$ within $\\mu\\pm 1\\sigma$, $\\approx 95\\%$ within $\\mu\\pm 2\\sigma$, $\\approx 99.7\\%$ within $\\mu\\pm 3\\sigma$.',
          },
          {
            es: 'Teorema Central del Límite: la suma de muchas variables independientes tiende a una Normal.',
            en: 'Central Limit Theorem: sums and averages of many independent variables converge to a Normal curve.',
          },
        ],
        [
          {
            es: 'Las alturas siguen $\\mathcal{N}(170\\text{ cm}, 8\\text{ cm})$. ¿En qué intervalo está aproximadamente el $95\\%$ de la población?',
            en: 'Heights follow $\\mathcal{N}(170\\text{ cm}, 8\\text{ cm})$. Which interval contains roughly $95\\%$ of people?',
          },
          [
            {
              es: '$\\mu \\pm 2\\sigma = 170 \\pm 16\\text{ cm} \\to [154\\text{ cm}, 186\\text{ cm}]$.',
              en: '$\\mu \\pm 2\\sigma = 170 \\pm 16\\text{ cm} \\to [154\\text{ cm}, 186\\text{ cm}]$.',
            },
          ],
          { es: '$[154\\text{ cm}, 186\\text{ cm}]$', en: '$[154\\text{ cm}, 186\\text{ cm}]$' },
        ],
        {
          es: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}',
          en: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}',
        },
        'slope_tangent',
        [
          {
            es: 'En una distribución Normal, ¿qué porcentaje aproximado de datos cae dentro de $\\mu \\pm 1\\sigma$?',
            en: 'In a Normal distribution, roughly what percentage of data falls within $\\mu \\pm 1\\sigma$?',
          },
          [
            { es: '$68\\%$', en: '$68\\%$' },
            { es: '$95\\%$', en: '$95\\%$' },
            { es: '$50\\%$', en: '$50\\%$' },
            { es: '$99.7\\%$', en: '$99.7\\%$' },
          ],
          0,
          {
            es: 'Regla empírica: $\\approx 68.27\\%$ en $\\pm 1\\sigma$, $\\approx 95.45\\%$ en $\\pm 2\\sigma$, $\\approx 99.73\\%$ en $\\pm 3\\sigma$.',
            en: 'Empirical rule: $\\approx 68.27\\%$ within $\\pm 1\\sigma$, $\\approx 95.45\\%$ within $\\pm 2\\sigma$, $\\approx 99.73\\%$ within $\\pm 3\\sigma$.',
          },
        ],
        [
          {
            es: '¿Qué relación cumplen la media, mediana y moda en una distribución Normal perfecta?',
            en: 'How do the mean, median, and mode compare in an ideal Normal distribution?',
          },
          [
            { es: 'Son iguales (coinciden en el centro)', en: 'They are equal (coincide at the center)' },
            { es: 'La media es siempre el doble', en: 'The mean is always double' },
            { es: 'La moda es cero', en: 'The mode is zero' },
            { es: 'No existen', en: 'They do not exist' },
          ],
          0,
          {
            es: 'La simetría unimodal hace coincidir las tres medidas en $\\mu$.',
            en: 'Unimodal symmetry aligns all three measures at $\\mu$.',
          },
        ],
        [
          {
            es: '¿Qué teorema explica por qué el promedio de muchas muestras independientes sigue una Normal?',
            en: 'Which theorem explains why averages of many independent samples approach a Normal distribution?',
          },
          [
            { es: 'Teorema Central del Límite (CLT)', en: 'Central Limit Theorem (CLT)' },
            { es: 'Ley de Ohm', en: 'Ohm’s law' },
            { es: 'Teorema de Stokes', en: 'Stokes’ theorem' },
            { es: 'Principio de Pascal', en: 'Pascal’s principle' },
          ],
          0,
          {
            es: 'El CLT garantiza la convergencia de las medias muestrales a una distribución Normal.',
            en: 'The CLT guarantees that sample means converge toward a Normal distribution.',
          },
        ],
        [
          {
            es: 'En una Normal estándar $\\mathcal{N}(0, 1)$, ¿qué probabilidad hay de obtener $z > 0$?',
            en: 'In a standard Normal $\\mathcal{N}(0, 1)$, what is the probability of $z > 0$?',
          },
          [
            { es: '$0.50$ ($50\\%$)', en: '$0.50$ ($50\\%$)' },
            { es: '$0.68$', en: '$0.68$' },
            { es: '$0.95$', en: '$0.95$' },
            { es: '$0.05$', en: '$0.05$' },
          ],
          0,
          {
            es: 'Por simetría exacta alrededor de $0$, la mitad del área está a la derecha.',
            en: 'By exact symmetry about $0$, half of the probability mass lies to the right.',
          },
        ],
      ],
      [
        'bac-ds-02-3',
        {
          es: 'Distribución Binomial $B(n, p)$ y Esperanza Matemática',
          en: 'Binomial Distribution $B(n, p)$ & Expected Value',
        },
        {
          es: 'Modela el número de éxitos en $n$ ensayos independientes de Bernoulli con probabilidad constante $p$.',
          en: 'Model the count of successes across $n$ independent Bernoulli trials with constant success probability $p$.',
        },
        [
          {
            es: 'Cada ensayo tiene solo dos resultados posibles (éxito con probabilidad $p$, fracaso con $1-p$) y es independiente de los demás.',
            en: 'Each trial has exactly two outcomes (success with probability $p$, failure with $1-p$) and is independent of all others.',
          },
          {
            es: 'La probabilidad exacta de $k$ éxitos es $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$.',
            en: 'The exact probability of $k$ successes is $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$.',
          },
          {
            es: 'Su media (esperanza) es $\\mu = np$ y su desviación típica es $\\sigma = \\sqrt{np(1 - p)}$.',
            en: 'Its expected value (mean) is $\\mu = np$ and its standard deviation is $\\sigma = \\sqrt{np(1 - p)}$.',
          },
        ],
        [
          {
            es: 'Se lanza una moneda equilibrada ($p = 0.5$) $n = 4$ veces. Calcula $P(X = 3)$ caras, la esperanza $\\mu$ y la desviación típica $\\sigma$.',
            en: 'A fair coin ($p = 0.5$) is tossed $n = 4$ times. Find $P(X = 3)$ heads, mean $\\mu$, and standard deviation $\\sigma$.',
          },
          [
            {
              es: 'Coeficiente binomial: $\\binom{4}{3} = 4$.',
              en: 'Binomial coefficient: $\\binom{4}{3} = 4$.',
            },
            {
              es: '$P(X = 3) = 4 \\cdot (0.5)^3 (0.5)^1 = 4 / 16 = 0.25$ ($25\\%$).',
              en: '$P(X = 3) = 4 \\cdot (0.5)^3 (0.5)^1 = 4 / 16 = 0.25$ ($25\\%$).',
            },
            {
              es: '$\\mu = 4 \\cdot 0.5 = 2$ y $\\sigma = \\sqrt{4 \\cdot 0.5 \\cdot 0.5} = 1$.',
              en: '$\\mu = 4 \\cdot 0.5 = 2$ and $\\sigma = \\sqrt{4 \\cdot 0.5 \\cdot 0.5} = 1$.',
            },
          ],
          { es: '$P(X = 3) = 0.25,\\; \\mu = 2,\\; \\sigma = 1$', en: '$P(X = 3) = 0.25,\\; \\mu = 2,\\; \\sigma = 1$' },
        ],
        {
          es: 'P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k} \\quad\\cdot\\quad \\mu = np \\quad\\cdot\\quad \\sigma = \\sqrt{np(1 - p)}',
          en: 'P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k} \\quad\\cdot\\quad \\mu = np \\quad\\cdot\\quad \\sigma = \\sqrt{np(1 - p)}',
        },
        'fraction_visual',
        [
          {
            es: 'Para $X \\sim B(100, 0.2)$, ¿cuánto valen su media $\\mu$ y desviación típica $\\sigma$?',
            en: 'For $X \\sim B(100, 0.2)$, what are its mean $\\mu$ and standard deviation $\\sigma$?',
          },
          [
            { es: '$\\mu = 20$ y $\\sigma = 4$', en: '$\\mu = 20$ and $\\sigma = 4$' },
            { es: '$\\mu = 20$ y $\\sigma = 16$', en: '$\\mu = 20$ and $\\sigma = 16$' },
            { es: '$\\mu = 50$ y $\\sigma = 5$', en: '$\\mu = 50$ and $\\sigma = 5$' },
            { es: '$\\mu = 80$ y $\\sigma = 4$', en: '$\\mu = 80$ and $\\sigma = 4$' },
          ],
          0,
          {
            es: '$\\mu = 100 \\cdot 0.2 = 20$ y $\\sigma = \\sqrt{100 \\cdot 0.2 \\cdot 0.8} = \\sqrt{16} = 4$.',
            en: '$\\mu = 100 \\cdot 0.2 = 20$ and $\\sigma = \\sqrt{100 \\cdot 0.2 \\cdot 0.8} = \\sqrt{16} = 4$.',
          },
        ],
        [
          {
            es: '¿Qué requisito es indispensable para modelar un experimento con la distribución Binomial $B(n, p)$?',
            en: 'Which condition is strictly required to model an experiment with a Binomial distribution $B(n, p)$?',
          },
          [
            { es: 'Que la probabilidad $p$ aumente en cada intento', en: 'Probability $p$ increases on each trial' },
            { es: 'Que los $n$ ensayos sean independientes y con la misma probabilidad de éxito $p$', en: 'The $n$ trials are independent with identical success probability $p$' },
            { es: 'Que la variable sea continua', en: 'The random variable is continuous' },
            { es: 'Que haya infinitos resultados posibles en cada ensayo', en: 'Infinitely many outcomes per trial' },
          ],
          1,
          {
            es: 'Sin independencia ni $p$ constante (por ejemplo, extracciones sin reemplazamiento), aplica la hipergeométrica y no la binomial.',
            en: 'Without independence and constant $p$ (e.g., sampling without replacement), the hypergeometric distribution applies instead.',
          },
        ],
        [
          {
            es: 'Si lanzas $3$ monedas equilibradas ($X \\sim B(3, 0.5)$), ¿cuál es la probabilidad de obtener al menos una cara $P(X \\ge 1)$?',
            en: 'If you toss $3$ fair coins ($X \\sim B(3, 0.5)$), what is the probability of getting at least one head $P(X \\ge 1)$?',
          },
          [
            { es: '$7/8$ ($0.875$)', en: '$7/8$ ($0.875$)' },
            { es: '$1/8$ ($0.125$)', en: '$1/8$ ($0.125$)' },
            { es: '$1/2$ ($0.50$)', en: '$1/2$ ($0.50$)' },
            { es: '$3/8$ ($0.375$)', en: '$3/8$ ($0.375$)' },
          ],
          0,
          {
            es: 'Por el suceso complementario: $P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.5)^3 = 1 - 1/8 = 7/8$.',
            en: 'Using the complement: $P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.5)^3 = 1 - 1/8 = 7/8$.',
          },
        ],
        [
          {
            es: 'Cuando $n$ es grande con $np \\ge 5$ y $n(1 - p) \\ge 5$, la distribución $B(n, p)$ se aproxima bien por:',
            en: 'When $n$ is large with $np \\ge 5$ and $n(1 - p) \\ge 5$, $B(n, p)$ is closely approximated by:',
          },
          [
            { es: 'Una distribución uniforme discreta', en: 'A discrete uniform distribution' },
            { es: 'Una recta determinista', en: 'A deterministic line' },
            { es: 'La distribución Normal $N\\!\\left(np,\\, \\sqrt{np(1 - p)}\\right)$ (Teorema de De Moivre–Laplace)', en: 'The Normal distribution $N\\!\\left(np,\\, \\sqrt{np(1 - p)}\\right)$ (De Moivre–Laplace Theorem)' },
            { es: 'Una exponencial negativa', en: 'A negative exponential distribution' },
          ],
          2,
          {
            es: 'Es un caso particular clásico del Teorema Central del Límite para sumas de variables Bernoulli.',
            en: 'This is a classic special case of the Central Limit Theorem for sums of Bernoulli random variables.',
          },
        ],
      ],
    ],
  ],
  [
    'bac-ds-03',
    { es: 'Bloque 3 · Correlación y Regresión', en: 'Unit 3 · Correlation & Regression' },
    {
      es: 'Tema 3: Correlación de Pearson y Regresión Lineal Simple',
      en: 'Topic 3: Pearson Correlation & Simple Linear Regression',
    },
    {
      es: 'Ajusta rectas por mínimos cuadrados y distingue correlación estadística de causalidad real.',
      en: 'Fit lines via ordinary least squares and separate statistical correlation from true causation.',
    },
    'quiz',
    [
      [
        'bac-ds-03-1',
        { es: 'Coeficiente de Correlación r y Causalidad', en: 'Correlation Coefficient r & Causation' },
        {
          es: 'Interpreta $r \\in [-1, 1]$ y aprende a detectar variables de confusión antes de sacar conclusiones.',
          en: 'Interpret $r \\in [-1, 1]$ and spot confounding variables before jumping to causal claims.',
        },
        [
          {
            es: '$r$ cercano a $+1$: relación lineal positiva fuerte; cercano a $-1$: negativa fuerte; cercano a $0$: sin relación lineal.',
            en: '$r$ near $+1$: strong positive linear relation; near $-1$: strong negative; near $0$: no linear relation.',
          },
          {
            es: 'Correlación NO implica causalidad: puede existir una tercera variable oculta (confusora).',
            en: 'Correlation does NOT imply causation: a hidden third variable (confounder) may drive both.',
          },
          {
            es: 'Ejemplo clásico: ventas de helados y ahogamientos correlacionan porque ambos suben en verano.',
            en: 'Classic example: ice-cream sales and drownings correlate because both spike in summer heat.',
          },
        ],
        [
          {
            es: 'Dos variables tienen $r = -0.92$. ¿Qué significa?',
            en: 'Two variables have Pearson correlation $r = -0.92$. What does this mean?',
          },
          [
            {
              es: 'Signo negativo: cuando una sube, la otra baja.',
              en: 'Negative sign: as one rises, the other falls.',
            },
            {
              es: '$|r| = 0.92$ indica relación lineal muy fuerte.',
              en: '$|r| = 0.92$ indicates a very strong linear association.',
            },
          ],
          { es: 'Correlación lineal negativa muy fuerte', en: 'Very strong negative linear correlation' },
        ],
        {
          es: 'r \\in [-1, +1] \\quad\\cdot\\quad R^2 = \\text{coeficiente de determinación}',
          en: 'r \\in [-1, +1] \\quad\\cdot\\quad R^2 = \\text{coefficient of determination}',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué indica un coeficiente de correlación de Pearson $r = -0.95$?',
            en: 'What does a Pearson correlation of $r = -0.95$ indicate?',
          },
          [
            {
              es: 'Fuerte relación lineal inversa (cuando una sube, la otra baja)',
              en: 'Strong inverse linear relationship (one increases while the other decreases)',
            },
            { es: 'No existe ninguna relación', en: 'No relationship exists' },
            { es: 'Relación positiva perfecta', en: 'Perfect positive relationship' },
            { es: 'Error de cálculo porque $r$ no puede ser negativo', en: 'Math error because $r$ cannot be negative' },
          ],
          0,
          {
            es: '$r$ varía entre $-1$ y $+1$; el signo indica dirección y $|r|$ indica intensidad lineal.',
            en: '$r$ ranges from $-1$ to $+1$; the sign gives direction and $|r|$ measures linear strength.',
          },
        ],
        [
          {
            es: 'Si $R^2 = 0.81$ en una regresión lineal simple, ¿qué significa?',
            en: 'If $R^2 = 0.81$ in a simple linear regression, what does it mean?',
          },
          [
            {
              es: 'El modelo explica el $81\\%$ de la variabilidad de $Y$',
              en: 'The model explains $81\\%$ of the variance in $Y$',
            },
            { es: 'El error es del $81\\%$', en: 'The error is $81\\%$' },
            { es: 'Hay $81$ datos en la muestra', en: 'There are $81$ samples' },
            { es: 'La pendiente vale $0.81$', en: 'The slope equals $0.81$' },
          ],
          0,
          {
            es: '$R^2$ mide la proporción de varianza explicada por el modelo lineal.',
            en: '$R^2$ measures the fraction of target variance captured by the linear model.',
          },
        ],
        [
          {
            es: '¿Qué error lógico comete quien concluye que el helado causa quemaduras solares porque correlacionan?',
            en: 'What logical fallacy occurs when concluding ice cream causes sunburns simply because they correlate?',
          },
          [
            {
              es: 'Confundir correlación con causalidad ignorando la variable confusora (calor/verano)',
              en: 'Mistaking correlation for causation while ignoring the confounding variable (summer heat)',
            },
            { es: 'Usar demasiados decimales', en: 'Using too many decimals' },
            { es: 'Dividir entre cero', en: 'Dividing by zero' },
            { es: 'Subestimar la media', en: 'Underestimating the mean' },
          ],
          0,
          {
            es: 'Una variable tercera (la estación veraniega) impulsa simultáneamente ambos fenómenos.',
            en: 'A third variable (hot summer weather) drives both outcomes simultaneously.',
          },
        ],
        [
          {
            es: '¿Puede existir una relación perfecta cuadrática ($y = x^2$ simétrica en $[-5, 5]$) con $r \\approx 0$?',
            en: 'Can a perfect quadratic curve ($y = x^2$ symmetric on $[-5, 5]$) have Pearson $r \\approx 0$?',
          },
          [
            {
              es: 'Sí, porque Pearson solo mide asociación lineal',
              en: 'Yes, because Pearson correlation only measures linear association',
            },
            { es: 'No, $r$ siempre vale $1$', en: 'No, $r$ always equals $1$' },
            { es: 'Solo si $x$ es constante', en: 'Only if $x$ is constant' },
            { es: 'Nunca', en: 'Never' },
          ],
          0,
          {
            es: '$r$ de Pearson detecta linealidad; relaciones no lineales simétricas pueden dar $r = 0$.',
            en: 'Pearson $r$ detects straight-line trends; symmetric U-shaped curves can yield $r = 0$.',
          },
        ],
      ],
      [
        'bac-ds-03-2',
        {
          es: 'Regresión por Mínimos Cuadrados Ordinarios (OLS)',
          en: 'Ordinary Least Squares (OLS) Regression',
        },
        {
          es: 'Encuentra la recta $\\hat{y} = \\beta_0 + \\beta_1 x$ que minimiza la suma de los errores al cuadrado.',
          en: 'Find the best-fit line $\\hat{y} = \\beta_0 + \\beta_1 x$ minimizing squared prediction errors.',
        },
        [
          {
            es: 'Residuo de cada observación: $e_i = y_i - \\hat{y}_i$.',
            en: 'Residual for each point: $e_i = y_i - \\hat{y}_i$.',
          },
          {
            es: 'OLS minimiza la función de pérdida $\\text{MSE} = \\frac{1}{n} \\sum (y_i - \\hat{y}_i)^2$.',
            en: 'OLS minimizes the loss function $\\text{MSE} = \\frac{1}{n} \\sum (y_i - \\hat{y}_i)^2$.',
          },
          {
            es: 'Extrapolar muy lejos del rango observado de datos conlleva alto riesgo de error.',
            en: 'Extrapolating far outside the observed training range carries serious risk of error.',
          },
        ],
        [
          {
            es: 'Dada la recta ajustada $\\hat{y} = 2.5x + 10$, predice $y$ para $x = 4$ y calcula el residuo si $y_{\\text{real}} = 22$.',
            en: 'Given the fitted line $\\hat{y} = 2.5x + 10$, predict $y$ at $x = 4$ and find the residual if $y_{\\text{actual}} = 22$.',
          },
          [
            { es: '$\\hat{y} = 2.5(4) + 10 = 20$.', en: '$\\hat{y} = 2.5(4) + 10 = 20$.' },
            { es: 'Residuo $e = 22 - 20 = +2$.', en: 'Residual $e = 22 - 20 = +2$.' },
          ],
          { es: '$\\hat{y} = 20$ · residuo $= +2$', en: '$\\hat{y} = 20$ · residual $= +2$' },
        ],
        {
          es: '\\hat{y} = \\beta_0 + \\beta_1 x \\quad\\cdot\\quad \\min \\sum (y_i - \\hat{y}_i)^2',
          en: '\\hat{y} = \\beta_0 + \\beta_1 x \\quad\\cdot\\quad \\min \\sum (y_i - \\hat{y}_i)^2',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué cantidad minimiza el método de Mínimos Cuadrados Ordinarios (OLS)?',
            en: 'What quantity does Ordinary Least Squares (OLS) minimize?',
          },
          [
            {
              es: 'La suma de los cuadrados de los residuos $\\sum(y_i - \\hat{y}_i)^2$',
              en: 'The sum of squared residuals $\\sum(y_i - \\hat{y}_i)^2$',
            },
            { es: 'La suma de las $x$', en: 'The sum of $x$ values' },
            { es: 'El valor máximo de $y$', en: 'The maximum of $y$' },
            { es: 'El número de variables', en: 'The number of features' },
          ],
          0,
          {
            es: 'Elevar al cuadrado penaliza errores grandes y hace la función diferenciable y convexa.',
            en: 'Squaring errors penalizes large misses and makes the objective smooth and convex.',
          },
        ],
        [
          {
            es: 'En $\\hat{y} = 3x + 5$, ¿cómo se interpreta la pendiente $\\beta_1 = 3$?',
            en: 'In $\\hat{y} = 3x + 5$, how is the slope $\\beta_1 = 3$ interpreted?',
          },
          [
            {
              es: 'Por cada unidad que aumenta $x$, $\\hat{y}$ aumenta en promedio $3$ unidades',
              en: 'For each $1$-unit increase in $x$, $\\hat{y}$ increases on average by $3$ units',
            },
            { es: 'Cuando $x = 0$, $\\hat{y}$ vale $3$', en: 'When $x = 0$, $\\hat{y}$ equals $3$' },
            { es: 'El error mínimo es $3$', en: 'The minimum error is $3$' },
            { es: 'La correlación vale $3$', en: 'The correlation equals $3$' },
          ],
          0,
          {
            es: 'La pendiente mide la tasa media de cambio de $\\hat{y}$ por unidad de $x$.',
            en: 'The slope gives the average rate of change of $\\hat{y}$ per unit change in $x$.',
          },
        ],
        [
          {
            es: '¿Por qué es peligroso extrapolar una recta lineal mucho más allá de los datos entrenados?',
            en: 'Why is it risky to extrapolate a linear fit far beyond the training domain?',
          },
          [
            {
              es: 'La tendencia real puede volverse no lineal o saturarse fuera del rango observado',
              en: 'The true relationship may turn nonlinear or saturate outside the observed range',
            },
            { es: 'La ecuación cambia de signo', en: 'The equation flips sign' },
            { es: 'El ordenador redondea a $0$', en: 'The computer rounds to $0$' },
            { es: 'No se puede sustituir $x$ en la fórmula', en: 'You cannot plug $x$ into the equation' },
          ],
          0,
          {
            es: 'Los modelos locales no garantizan validez estructural fuera del dominio muestreado.',
            en: 'Empirical fits are only supported within the domain actually sampled.',
          },
        ],
        [
          {
            es: '¿Qué mide el RMSE (Root Mean Squared Error)?',
            en: 'What does RMSE (Root Mean Squared Error) measure?',
          },
          [
            {
              es: 'La raíz del error cuadrático medio, en las mismas unidades que $Y$',
              en: 'The square root of mean squared error, expressed in the original units of $Y$',
            },
            { es: 'El porcentaje de datos faltantes', en: 'The percentage of missing entries' },
            { es: 'La correlación al cubo', en: 'Correlation cubed' },
            { es: 'La mediana de $X$', en: 'The median of $X$' },
          ],
          0,
          {
            es: '$\\text{RMSE} = \\sqrt{\\text{MSE}}$ devuelve el error típico en las unidades de la variable objetivo.',
            en: '$\\text{RMSE} = \\sqrt{\\text{MSE}}$ expresses typical error magnitude in target units.',
          },
        ],
      ],
    ],
  ],
];

const DS_UNI: TopicTuple[] = [
  [
    'uni-ds-01',
    { es: 'Bloque 1 · Inferencia Estadística', en: 'Unit 1 · Statistical Inference' },
    {
      es: 'Tema 1: Intervalos de Confianza, p-Valor y Tests A/B',
      en: 'Topic 1: Confidence Intervals, p-Values, A/B Tests & MLE',
    },
    {
      es: 'Toma decisiones basadas en datos controlando errores Tipo I ($\\alpha$), potencia estadística y tamaño muestral.',
      en: 'Make data-driven decisions while controlling Type I error ($\\alpha$), power, and Bayesian/MLE estimation.',
    },
    'quiz',
    [
      [
        'uni-ds-01-1',
        { es: 'Contraste de Hipótesis, p-Valor y Errores Tipo I/II', en: 'Hypothesis Testing, p-Values & Type I/II Errors' },
        {
          es: 'Interpreta correctamente el p-valor y diseña experimentos sin caer en p-hacking.',
          en: 'Interpret $p$-values rigorously and run valid A/B experiments without $p$-hacking.',
        },
        [
          {
            es: 'Hipótesis nula ($H_0$): no hay efecto; alternativa ($H_1$): existe diferencia real.',
            en: 'Null hypothesis ($H_0$): no real effect; alternative ($H_1$): a real difference exists.',
          },
          {
            es: 'p-valor: probabilidad de observar un dato tan o más extremo asumiendo que $H_0$ es cierta.',
            en: '$p$-value: probability of seeing data at least as extreme assuming $H_0$ is true.',
          },
          {
            es: 'Error Tipo I ($\\alpha$): falso positivo (rechazar $H_0$ cierta). Error Tipo II ($\\beta$): falso negativo.',
            en: 'Type I error ($\\alpha$): false positive (rejecting true $H_0$). Type II error ($\\beta$): false negative.',
          },
        ],
        [
          {
            es: 'Un test A/B devuelve $p = 0.018$ con nivel de significación $\\alpha = 0.05$. ¿Qué decides?',
            en: 'An A/B test returns $p = 0.018$ at significance level $\\alpha = 0.05$. What is your decision?',
          },
          [
            {
              es: 'Como $p = 0.018 < \\alpha = 0.05$, rechazamos $H_0$ con evidencia estadísticamente significativa.',
              en: 'Since $p = 0.018 < \\alpha = 0.05$, reject $H_0$ with statistically significant evidence.',
            },
          ],
          { es: 'Rechazar $H_0$ ($p < \\alpha$)', en: 'Reject $H_0$ ($p < \\alpha$)' },
        ],
        {
          es: '\\text{SE} = \\frac{\\sigma}{\\sqrt{n}} \\quad\\cdot\\quad \\text{Rechazar } H_0 \\text{ si } p < \\alpha',
          en: '\\text{SE} = \\frac{\\sigma}{\\sqrt{n}} \\quad\\cdot\\quad \\text{Reject } H_0 \\text{ if } p < \\alpha',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué representa exactamente el p-valor?',
            en: 'What does a $p$-value strictly represent?',
          },
          [
            {
              es: '$P(\\text{datos así de extremos o más} \\mid H_0\\text{ es cierta})$',
              en: '$P(\\text{data at least this extreme} \\mid H_0\\text{ is true})$',
            },
            { es: 'La probabilidad de que $H_0$ sea verdadera', en: 'The probability that $H_0$ is true' },
            { es: 'El tamaño del efecto en porcentaje', en: 'Effect size in percent' },
            { es: 'La media muestral', en: 'The sample mean' },
          ],
          0,
          {
            es: 'El p-valor está condicionado a asumir $H_0$ cierta; nunca es $P(H_0\\mid\\text{datos})$.',
            en: 'A $p$-value conditions on $H_0$ being true; it is never $P(H_0\\mid\\text{data})$.',
          },
        ],
        [
          {
            es: '¿Qué es un Error Tipo I ($\\alpha$)?',
            en: 'What is a Type I error ($\\alpha$)?',
          },
          [
            {
              es: 'Rechazar la hipótesis nula cuando en realidad es cierta (falso positivo)',
              en: 'Rejecting a true null hypothesis (false positive)',
            },
            { es: 'Aceptar $H_0$ cuando es falsa', en: 'Failing to reject $H_0$ when it is false' },
            { es: 'Usar una muestra demasiado grande', en: 'Using too large a sample' },
            { es: 'Olvidar calcular la mediana', en: 'Forgetting to compute the median' },
          ],
          0,
          {
            es: 'El nivel $\\alpha$ (típicamente $0.05$) acota la tasa de falsos positivos.',
            en: 'Significance level $\\alpha$ (often $0.05$) caps the false-positive rate.',
          },
        ],
        [
          {
            es: '¿Cómo cambia el error estándar $\\text{SE} = \\sigma / \\sqrt{n}$ si cuadruplicas el tamaño muestral $n$?',
            en: 'How does standard error $\\text{SE} = \\sigma / \\sqrt{n}$ change if you quadruple sample size $n$?',
          },
          [
            { es: 'Se reduce a la mitad', en: 'It is cut in half' },
            { es: 'Se reduce a un cuarto', en: 'It drops to one-fourth' },
            { es: 'Se duplica', en: 'It doubles' },
            { es: 'No cambia', en: 'It stays unchanged' },
          ],
          0,
          {
            es: '$\\sqrt{4n} = 2\\sqrt{n}$, por lo que el error estándar se divide por $2$.',
            en: '$\\sqrt{4n} = 2\\sqrt{n}$, so the standard error is divided by $2$.',
          },
        ],
        [
          {
            es: '¿Por qué es un error mirar repetidamente el p-valor de un test A/B y pararlo en cuanto baja de $0.05$?',
            en: 'Why is repeatedly peeking at an A/B test’s $p$-value and stopping once it dips below $0.05$ flawed?',
          },
          [
            {
              es: 'Infla drásticamente la tasa real de falsos positivos (peeking)',
              en: 'It drastically inflates the true false-positive rate (peeking bias)',
            },
            { es: 'Aumenta la precisión matemática', en: 'It improves mathematical precision' },
            { es: 'Elimina el sesgo de selección', en: 'It removes selection bias' },
            { es: 'Reduce el tiempo de ejecución sin coste', en: 'It speeds up testing for free' },
          ],
          0,
          {
            es: 'El peeking sin corrección secuencial multiplica los falsos descubrimientos.',
            en: 'Unadjusted repeated peeking multiplies false discoveries well above $\\alpha$.',
          },
        ],
      ],
      [
        'uni-ds-01-2',
        { es: 'Inferencia Bayesiana y Máxima Verosimilitud (MLE)', en: 'Bayesian Inference & Maximum Likelihood (MLE)' },
        {
          es: 'Compara estimación frecuentista (MLE) con actualización bayesiana de distribuciones a posteriori.',
          en: 'Compare frequentist MLE parameter estimation with Bayesian posterior updating.',
        },
        [
          {
            es: 'MLE elige el parámetro $\\theta$ que maximiza la probabilidad de los datos observados $L(\\theta; \\text{datos})$.',
            en: 'MLE chooses parameter $\\theta$ maximizing the likelihood of observed data $L(\\theta; \\text{data})$.',
          },
          {
            es: 'Bayes combina verosimilitud y prior: $P(\\theta|D) \\propto P(D|\\theta)\\cdot P(\\theta)$.',
            en: 'Bayes combines likelihood and prior: $P(\\theta|D) \\propto P(D|\\theta)\\cdot P(\\theta)$.',
          },
          {
            es: 'Con muchos datos, la verosimilitud domina sobre el prior y ambos métodos convergen.',
            en: 'With abundant data, likelihood dominates the prior and both estimates converge.',
          },
        ],
        [
          {
            es: 'Lanzas una moneda $10$ veces y obtienes $7$ caras. ¿Cuál es el estimador MLE de $p$?',
            en: 'You flip a coin $10$ times and observe $7$ heads. What is the MLE estimate of $p$?',
          },
          [
            {
              es: '$\\hat{p}_{\\text{MLE}} = k / n = 7 / 10 = 0.70$.',
              en: '$\\hat{p}_{\\text{MLE}} = k / n = 7 / 10 = 0.70$.',
            },
          ],
          { es: '$\\hat{p} = 0.70$', en: '$\\hat{p} = 0.70$' },
        ],
        {
          es: '\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_\\theta \\log P(D \\mid \\theta)',
          en: '\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_\\theta \\log P(D \\mid \\theta)',
        },
        'slope_tangent',
        [
          {
            es: '¿Por qué se maximiza el logaritmo de la verosimilitud (log-likelihood) en lugar del producto directo?',
            en: 'Why do we maximize log-likelihood rather than the raw product of probabilities?',
          },
          [
            {
              es: 'Convierte productos en sumas y evita underflow numérico',
              en: 'It turns products into sums and prevents numerical underflow',
            },
            { es: 'Cambia la ubicación del máximo', en: 'It shifts the location of the maximum' },
            { es: 'Elimina la necesidad de datos', en: 'It removes the need for data' },
            { es: 'Hace la función negativa siempre', en: 'It makes every output negative' },
          ],
          0,
          {
            es: 'Como $\\log(x)$ es estrictamente creciente, conserva el argmax con gran estabilidad numérica.',
            en: 'Because $\\log(x)$ is strictly increasing, it preserves the exact argmax while staying numerically stable.',
          },
        ],
        [
          {
            es: 'En una muestra de $20$ ensayos Bernoulli con $14$ éxitos, ¿cuál es el MLE de la probabilidad de éxito $p$?',
            en: 'In $20$ Bernoulli trials yielding $14$ successes, what is the MLE for success probability $p$?',
          },
          [
            { es: '$0.70$', en: '$0.70$' },
            { es: '$0.50$', en: '$0.50$' },
            { es: '$14$', en: '$14$' },
            { es: '$0.30$', en: '$0.30$' },
          ],
          0,
          { es: '$\\hat{p} = 14 / 20 = 0.70$.', en: '$\\hat{p} = 14 / 20 = 0.70$.' },
        ],
        [
          {
            es: '¿Qué añade la estimación MAP (Maximum A Posteriori) respecto a MLE?',
            en: 'What does MAP (Maximum A Posteriori) add over plain MLE?',
          },
          [
            {
              es: 'Incorpora una distribución a priori $P(\\theta)$ (actuando como regularización)',
              en: 'It incorporates a prior distribution $P(\\theta)$ (acting like regularization)',
            },
            { es: 'Ignora completamente los datos', en: 'It completely ignores the data' },
            { es: 'Solo sirve para matrices cuadradas', en: 'It only works on square matrices' },
            { es: 'Elimina el teorema de Bayes', en: 'It bypasses Bayes’ theorem' },
          ],
          0,
          {
            es: 'Un prior gaussiano en MAP equivale a regularización $L_2$ (Ridge).',
            en: 'A Gaussian prior under MAP is mathematically equivalent to $L_2$ (Ridge) regularization.',
          },
        ],
        [
          {
            es: '¿Qué sucede con la influencia del prior bayesiano cuando el tamaño muestral $n \\to \\infty$?',
            en: 'What happens to the influence of a Bayesian prior as sample size $n \\to \\infty$?',
          },
          [
            {
              es: 'Se vuelve despreciable frente a la evidencia de los datos',
              en: 'It becomes negligible compared to the overwhelming data evidence',
            },
            { es: 'Aumenta hasta anular los datos', en: 'It grows until it overrides the data' },
            { es: 'Produce varianza infinita', en: 'It creates infinite variance' },
            { es: 'Fija el resultado en $0.5$', en: 'It locks the result at $0.5$' },
          ],
          0,
          {
            es: 'La información de la muestra crece con $n$ y domina la distribución posterior.',
            en: 'Data likelihood scales with $n$ and eventually dominates the posterior.',
          },
        ],
      ],
      [
        'uni-ds-01-3',
        {
          es: 'Intervalos de Confianza y Tamaño Muestral',
          en: 'Confidence Intervals & Sample Size',
        },
        {
          es: 'Cuantifica la incertidumbre de una estimación puntual mediante intervalos de confianza $z$ y $t$-Student y diseña tamaños de muestra.',
          en: 'Quantify uncertainty around a point estimate using $z$ and Student-$t$ confidence intervals and size experiments properly.',
        },
        [
          {
            es: 'Con $\\sigma$ conocida (o $n$ grande), el intervalo de confianza para la media es $\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ (para $95\\%$, $z = 1.96$).',
            en: 'With known $\\sigma$ (or large $n$), the confidence interval for the mean is $\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ (for $95\\%$, $z = 1.96$).',
          },
          {
            es: 'Cuando $\\sigma$ es desconocida y $n$ es pequeño en población normal, se usa $t_{n-1, \\alpha/2}\\frac{s}{\\sqrt{n}}$ con colas más pesadas.',
            en: 'When $\\sigma$ is unknown and $n$ is small under normality, use $t_{n-1, \\alpha/2}\\frac{s}{\\sqrt{n}}$ with heavier tails.',
          },
          {
            es: 'El margen de error $E = z_{\\alpha/2}\\sigma/\\sqrt{n}$ decrece como $1/\\sqrt{n}$: reducir el error a la mitad exige multiplicar $n$ por $4$.',
            en: 'Margin of error $E = z_{\\alpha/2}\\sigma/\\sqrt{n}$ shrinks as $1/\\sqrt{n}$: halving the error requires quadrupling $n$.',
          },
        ],
        [
          {
            es: 'Una muestra de $n = 100$ sensores mide latencia media $\\bar{x} = 50.0\\text{ ms}$ con $\\sigma = 10\\text{ ms}$. Construye el intervalo de confianza al $95\\%$ ($z = 1.96$).',
            en: 'A sample of $n = 100$ sensors has mean latency $\\bar{x} = 50.0\\text{ ms}$ with $\\sigma = 10\\text{ ms}$. Construct the $95\\%$ confidence interval ($z = 1.96$).',
          },
          [
            {
              es: 'Error estándar: $SE = \\sigma / \\sqrt{n} = 10 / \\sqrt{100} = 1.0\\text{ ms}$.',
              en: 'Standard error: $SE = \\sigma / \\sqrt{n} = 10 / \\sqrt{100} = 1.0\\text{ ms}$.',
            },
            {
              es: 'Margen de error: $E = 1.96 \\cdot 1.0 = 1.96\\text{ ms}$.',
              en: 'Margin of error: $E = 1.96 \\cdot 1.0 = 1.96\\text{ ms}$.',
            },
            {
              es: '$\\text{IC}_{95\\%} = [50.0 - 1.96,\\; 50.0 + 1.96] = [48.04,\\; 51.96]\\text{ ms}$.',
              en: '$\\text{CI}_{95\\%} = [50.0 - 1.96,\\; 50.0 + 1.96] = [48.04,\\; 51.96]\\text{ ms}$.',
            },
          ],
          { es: '$[48.04,\\; 51.96]\\text{ ms}$', en: '$[48.04,\\; 51.96]\\text{ ms}$' },
        ],
        {
          es: '\\text{IC} = \\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\quad\\cdot\\quad n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2',
          en: '\\text{CI} = \\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\quad\\cdot\\quad n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2',
        },
        'slope_tangent',
        [
          {
            es: 'Para reducir a la mitad el margen de error $E$ de un intervalo de confianza (al mismo nivel), el tamaño muestral $n$ debe:',
            en: 'To cut the margin of error $E$ of a confidence interval in half (at the same confidence level), sample size $n$ must be:',
          },
          [
            { es: 'Multiplicarse por $4$', en: 'Multiplied by $4$' },
            { es: 'Multiplicarse por $2$', en: 'Multiplied by $2$' },
            { es: 'Dividirse entre $2$', en: 'Divided by $2$' },
            { es: 'Permanecer igual', en: 'Kept unchanged' },
          ],
          0,
          {
            es: 'Como $E \\propto 1/\\sqrt{n}$, obtener $E/2$ exige $4n$ observaciones.',
            en: 'Since $E \\propto 1/\\sqrt{n}$, achieving $E/2$ requires $4n$ observations.',
          },
        ],
        [
          {
            es: 'Cuando se desconoce la desviación poblacional $\\sigma$ y el tamaño muestral $n$ es pequeño (población normal), ¿qué distribución sustituye a la Normal estándar $z$?',
            en: 'When population $\\sigma$ is unknown and sample size $n$ is small (normal population), which distribution replaces standard Normal $z$?',
          },
          [
            { es: 'Distribución Binomial', en: 'Binomial distribution' },
            { es: 'Distribución $t$ de Student con $n - 1$ grados de libertad', en: 'Student’s $t$ distribution with $n - 1$ degrees of freedom' },
            { es: 'Distribución Uniforme', en: 'Uniform distribution' },
            { es: 'Distribución de Poisson', en: 'Poisson distribution' },
          ],
          1,
          {
            es: 'La $t$ de Student incorpora la incertidumbre adicional de estimar $\\sigma$ mediante $s$.',
            en: 'Student’s $t$ accounts for the extra uncertainty introduced by estimating $\\sigma$ with sample $s$.',
          },
        ],
        [
          {
            es: 'Si aumentamos el nivel de confianza del $95\\%$ al $99\\%$ manteniendo fijos $n$ y $\\sigma$, el intervalo de confianza se vuelve:',
            en: 'If we raise the confidence level from $95\\%$ to $99\\%$ keeping $n$ and $\\sigma$ fixed, the confidence interval becomes:',
          },
          [
            { es: 'Más ancho ($z$ sube de $1.96$ a $2.576$)', en: 'Wider ($z$ rises from $1.96$ to $2.576$)' },
            { es: 'Más estrecho', en: 'Narrower' },
            { es: 'Idéntico', en: 'Unchanged' },
            { es: 'De longitud cero', en: 'Zero width' },
          ],
          0,
          {
            es: 'Mayor garantía de cobertura exige un valor crítico $z_{\\alpha/2}$ más grande, ampliando el intervalo.',
            en: 'Higher coverage guarantee requires a larger critical value $z_{\\alpha/2}$, widening the interval.',
          },
        ],
        [
          {
            es: '¿Cuál es la interpretación frecuentista correcta de un intervalo de confianza al $95\\%$?',
            en: 'What is the correct frequentist interpretation of a $95\\%$ confidence interval?',
          },
          [
            { es: 'El $95\\%$ de los datos individuales cae dentro del intervalo', en: '$95\\%$ of individual data points lie inside the interval' },
            { es: 'La media real cambia aleatoriamente el $5\\%$ de las veces', en: 'The true mean randomly jumps $5\\%$ of the time' },
            { es: 'Si repetimos el muestreo muchas veces, el $95\\%$ de los intervalos construidos así contendrán el parámetro real fijo $\\mu$', en: 'Under repeated sampling, $95\\%$ of intervals built by this procedure contain the true fixed parameter $\\mu$' },
            { es: 'Significa que el $p$-valor es $0.95$', en: 'It means the $p$-value equals $0.95$' },
          ],
          2,
          {
            es: 'El parámetro $\\mu$ es fijo; lo aleatorio es el intervalo calculado a partir de cada muestra.',
            en: 'The parameter $\\mu$ is fixed; the randomness lies in the interval computed from each sample.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-ds-02',
    { es: 'Bloque 2 · Machine Learning Supervisado', en: 'Unit 2 · Supervised Machine Learning' },
    {
      es: 'Tema 2: Overfitting, Métricas de Clasificación y Regresión Matricial',
      en: 'Topic 2: Overfitting, Classification Metrics & Matrix Regression',
    },
    {
      es: 'Controla el dilema sesgo-varianza con $L_1/L_2$, métricas ROC/F1 y la ecuación normal matricial $\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$.',
      en: 'Manage the bias–variance tradeoff using $L_1/L_2$ penalties, ROC/F1 metrics, and the matrix normal equation $\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$.',
    },
    'quiz',
    [
      [
        'uni-ds-02-1',
        { es: 'Dilema Sesgo-Varianza, Overfitting y Cross-Validation', en: 'Bias–Variance Tradeoff, Overfitting & Cross-Validation' },
        {
          es: 'Evalúa la capacidad de generalización real de un modelo sobre datos no vistos.',
          en: 'Measure true out-of-sample generalization on unseen data.',
        },
        [
          {
            es: 'Underfitting (alto sesgo): modelo demasiado simple, falla en train y test.',
            en: 'Underfitting (high bias): overly simple model fails on both train and test sets.',
          },
          {
            es: 'Overfitting (alta varianza): memoriza ruido en train, falla en test.',
            en: 'Overfitting (high variance): memorizes training noise and generalizes poorly.',
          },
          {
            es: 'Regularización Ridge ($L_2$) y Lasso ($L_1$) penalizan pesos grandes; k-fold CV estima el error real.',
            en: 'Ridge ($L_2$) and Lasso ($L_1$) penalize large weights; $k$-fold CV estimates generalization error.',
          },
        ],
        [
          {
            es: 'Un modelo logra $99.5\\%$ en entrenamiento pero solo $61\\%$ en validación. ¿Qué problema sufre?',
            en: 'A model scores $99.5\\%$ on training data but only $61\\%$ on validation. What is happening?',
          },
          [
            {
              es: 'Brecha enorme entre train y validación = sobreajuste severo (overfitting).',
              en: 'Large train-to-validation gap = severe overfitting.',
            },
          ],
          { es: 'Overfitting (alta varianza)', en: 'Overfitting (high variance)' },
        ],
        {
          es: '\\text{Error Total} = \\text{Sesgo}^2 + \\text{Varianza} + \\text{Ruido}',
          en: '\\text{Total Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Noise}',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué síntoma delata claramente el sobreajuste (overfitting)?',
            en: 'Which symptom clearly reveals overfitting?',
          },
          [
            {
              es: 'Error muy bajo en entrenamiento pero alto en datos de prueba',
              en: 'Very low training error paired with high test error',
            },
            { es: 'Error alto tanto en train como en test', en: 'High error on both train and test' },
            { es: 'Tiempo de entrenamiento de $1$ segundo', en: 'A $1$-second training time' },
            { es: 'Pocas columnas en el dataset', en: 'Few columns in the dataset' },
          ],
          0,
          {
            es: 'El modelo ha memorizado el ruido del set de entrenamiento y no generaliza.',
            en: 'The model memorized training-set noise instead of the underlying pattern.',
          },
        ],
        [
          {
            es: '¿Qué propiedad especial aporta la regularización $L_1$ (Lasso) respecto a $L_2$ (Ridge)?',
            en: 'What special property does $L_1$ (Lasso) regularization provide compared to $L_2$ (Ridge)?',
          },
          [
            {
              es: 'Tiende a llevar pesos irrelevantes exactamente a cero (selección de variables)',
              en: 'It shrinks irrelevant feature weights to exact zero (feature selection)',
            },
            { es: 'Duplica el número de variables', en: 'It doubles feature count' },
            { es: 'Nunca penaliza pesos', en: 'It never penalizes weights' },
            { es: 'Aumenta el overfitting', en: 'It increases overfitting' },
          ],
          0,
          {
            es: 'La geometría en rombo de la norma $L_1$ promueve soluciones dispersas (sparse).',
            en: 'The diamond geometry of the $L_1$ penalty yields sparse parameter vectors.',
          },
        ],
        [
          {
            es: '¿Por qué se separa un conjunto de Test que no se toca durante el ajuste de hiperparámetros?',
            en: 'Why keep a held-out Test set untouched while tuning hyperparameters?',
          },
          [
            {
              es: 'Para obtener una estimación honesta e insesgada del rendimiento en producción',
              en: 'To get an honest, unbiased estimate of real-world production performance',
            },
            { es: 'Para desperdiciar datos', en: 'To waste training data' },
            { es: 'Porque no cabe en la GPU', en: 'Because it does not fit in GPU memory' },
            { es: 'Para bajar la precisión intencionadamente', en: 'To intentionally lower accuracy' },
          ],
          0,
          {
            es: 'Ajustar sobre el test provoca fuga de datos (data leakage) y métricas engañosas.',
            en: 'Tuning on the test set leaks information and produces overly optimistic metrics.',
          },
        ],
        [
          {
            es: '¿Cómo ayuda aumentar el volumen de datos limpios frente al overfitting?',
            en: 'How does adding more clean training data help curb overfitting?',
          },
          [
            {
              es: 'Reduce la varianza del modelo y dificulta memorizar ruido',
              en: 'It lowers model variance and makes memorizing random noise harder',
            },
            { es: 'Aumenta el sesgo indefinidamente', en: 'It increases bias indefinitely' },
            { es: 'Hace innecesaria la evaluación', en: 'It makes evaluation unnecessary' },
            { es: 'Elimina las etiquetas', en: 'It strips away labels' },
          ],
          0,
          {
            es: 'Más ejemplos representativos acotan mejor la distribución subyacente real.',
            en: 'More representative samples pin down the true underlying data distribution.',
          },
        ],
      ],
      [
        'uni-ds-02-2',
        { es: 'Precisión, Recall, F1-Score y Curva ROC-AUC', en: 'Precision, Recall, F1-Score & ROC-AUC' },
        {
          es: 'Evalúa clasificadores en datasets desbalanceados (fraude, medicina) donde el accuracy engaña.',
          en: 'Evaluate classifiers on imbalanced datasets (fraud, diagnostics) where raw accuracy misleads.',
        },
        [
          {
            es: '$\\text{Precision} = \\text{TP} / (\\text{TP} + \\text{FP})$ — de los predichos positivos, cuántos aciertan.',
            en: '$\\text{Precision} = \\text{TP} / (\\text{TP} + \\text{FP})$ — fraction of predicted positives that are truly positive.',
          },
          {
            es: '$\\text{Recall (Sensibilidad)} = \\text{TP} / (\\text{TP} + \\text{FN})$ — de los positivos reales, cuántos detectamos.',
            en: '$\\text{Recall (Sensitivity)} = \\text{TP} / (\\text{TP} + \\text{FN})$ — fraction of true positives detected.',
          },
          {
            es: '$F_1 = 2 \\cdot (\\text{Precision} \\cdot \\text{Recall}) / (\\text{Precision} + \\text{Recall})$ es su media armónica.',
            en: '$F_1 = 2 \\cdot (\\text{Precision} \\cdot \\text{Recall}) / (\\text{Precision} + \\text{Recall})$ is their harmonic mean.',
          },
        ],
        [
          {
            es: 'Un detector de fraude tiene $\\text{TP} = 40$, $\\text{FP} = 10$ y $\\text{FN} = 10$. Calcula Precision y Recall.',
            en: 'A fraud detector records $\\text{TP} = 40$, $\\text{FP} = 10$, and $\\text{FN} = 10$. Find Precision and Recall.',
          },
          [
            { es: '$\\text{Precision} = 40 / (40 + 10) = 0.80$.', en: '$\\text{Precision} = 40 / (40 + 10) = 0.80$.' },
            {
              es: '$\\text{Recall} = 40 / (40 + 10) = 0.80 \\Rightarrow F_1 = 0.80$.',
              en: '$\\text{Recall} = 40 / (40 + 10) = 0.80 \\Rightarrow F_1 = 0.80$.',
            },
          ],
          {
            es: 'Precision $= 80\\%$ · Recall $= 80\\%$ · $F_1 = 0.80$',
            en: 'Precision $= 80\\%$ · Recall $= 80\\%$ · $F_1 = 0.80$',
          },
        ],
        {
          es: '\\text{Prec} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}} \\quad\\cdot\\quad \\text{Rec} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}} \\quad\\cdot\\quad F_1 = \\frac{2PR}{P+R}',
          en: '\\text{Prec} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}} \\quad\\cdot\\quad \\text{Rec} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}} \\quad\\cdot\\quad F_1 = \\frac{2PR}{P+R}',
        },
        'matrix_scale',
        [
          {
            es: 'En un dataset donde solo el $1\\%$ son fraudes, un modelo que siempre dice «no fraude» tiene $99\\%$ accuracy. ¿Cuál es su Recall de fraude?',
            en: 'In a dataset with $1\\%$ fraud, a dummy model predicting "never fraud" hits $99\\%$ accuracy. What is its fraud Recall?',
          },
          [
            { es: '$0\\%$', en: '$0\\%$' },
            { es: '$99\\%$', en: '$99\\%$' },
            { es: '$50\\%$', en: '$50\\%$' },
            { es: '$1\\%$', en: '$1\\%$' },
          ],
          0,
          { es: '$\\text{TP} = 0$, por lo que no detecta ningún fraude ($\\text{Recall} = 0\\%$).', en: '$\\text{TP} = 0$, so zero fraud cases are caught ($\\text{Recall} = 0\\%$).' },
        ],
        [
          {
            es: 'En cribado médico de una enfermedad grave, ¿qué métrica suele priorizarse para no dejar pasar enfermos?',
            en: 'In medical screening for a serious illness, which metric is prioritized to avoid missing sick patients?',
          },
          [
            { es: 'Recall (Sensibilidad)', en: 'Recall (Sensitivity)' },
            { es: 'Especificidad únicamente', en: 'Specificity alone' },
            { es: 'Accuracy bruto', en: 'Raw accuracy' },
            { es: 'Tiempo de reloj', en: 'Wall-clock runtime' },
          ],
          0,
          {
            es: 'Minimizar falsos negativos (FN) maximiza el Recall.',
            en: 'Minimizing false negatives (FN) maximizes Recall.',
          },
        ],
        [
          {
            es: '¿Qué valor tiene el área bajo la curva ROC (AUC) de un clasificador completamente aleatorio?',
            en: 'What is the ROC Area Under Curve (AUC) of a purely random classifier?',
          },
          [
            { es: '$0.50$', en: '$0.50$' },
            { es: '$1.00$', en: '$1.00$' },
            { es: '$0.00$', en: '$0.00$' },
            { es: '$0.95$', en: '$0.95$' },
          ],
          0,
          {
            es: 'La diagonal aleatoria en el plano TPR vs FPR encierra un área de $0.5$.',
            en: 'The random-chance diagonal on the TPR vs FPR plot encloses area $0.5$.',
          },
        ],
        [
          {
            es: '¿Qué promedio combina Precision y Recall en el F1-Score penalizando desequilibrios?',
            en: 'Which type of mean combines Precision and Recall in the F1-Score to penalize imbalance?',
          },
          [
            { es: 'Media armónica', en: 'Harmonic mean' },
            { es: 'Media aritmética', en: 'Arithmetic mean' },
            { es: 'Suma simple', en: 'Simple sum' },
            { es: 'Diferencia absoluta', en: 'Absolute difference' },
          ],
          0,
          {
            es: 'La media armónica es baja si cualquiera de las dos métricas es baja.',
            en: 'The harmonic mean drops sharply whenever either metric is low.',
          },
        ],
      ],
      [
        'uni-ds-02-3',
        {
          es: 'Regresión Lineal Múltiple y Ecuación Normal Matricial',
          en: 'Multiple Linear Regression & the Matrix Normal Equation',
        },
        {
          es: 'Formula mínimos cuadrados en álgebra matricial, interpreta la proyección ortogonal y evita la multicolinealidad con regularización.',
          en: 'Formulate least squares in matrix algebra, interpret orthogonal projection, and stabilize multicollinearity with regularization.',
        },
        [
          {
            es: 'Con $n$ observaciones y $p$ variables predictoras, el modelo lineal se escribe $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$.',
            en: 'With $n$ observations and $p$ predictors, the linear model is written $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$.',
          },
          {
            es: 'Minimizar $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$ da las ecuaciones normales $X^T X \\hat{\\boldsymbol{\\beta}} = X^T \\mathbf{y} \\Rightarrow \\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$.',
            en: 'Minimizing $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$ yields the normal equations $X^T X \\hat{\\boldsymbol{\\beta}} = X^T \\mathbf{y} \\Rightarrow \\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$.',
          },
          {
            es: 'Si existen columnas colineales, $X^T X$ es singular o mal condicionada; Ridge añade $\\lambda I$ garantizando invertibilidad.',
            en: 'If columns are collinear, $X^T X$ is singular or ill-conditioned; Ridge adds $\\lambda I$ to guarantee invertibility.',
          },
        ],
        [
          {
            es: 'Ajusta $\\hat{y} = \\beta_0 + \\beta_1 x$ por ecuación normal a los puntos $(0, 1)$, $(1, 3)$ y $(2, 5)$.',
            en: 'Fit $\\hat{y} = \\beta_0 + \\beta_1 x$ via the normal equation to $(0, 1)$, $(1, 3)$, and $(2, 5)$.',
          },
          [
            {
              es: 'Matriz de diseño $X = \\begin{pmatrix}1 & 0\\\\ 1 & 1\\\\ 1 & 2\\end{pmatrix}$, vector $\\mathbf{y} = (1, 3, 5)^T$.',
              en: 'Design matrix $X = \\begin{pmatrix}1 & 0\\\\ 1 & 1\\\\ 1 & 2\\end{pmatrix}$, target vector $\\mathbf{y} = (1, 3, 5)^T$.',
            },
            {
              es: '$X^T X = \\begin{pmatrix}3 & 3\\\\ 3 & 5\\end{pmatrix}$ ($\\det = 6$) y $X^T \\mathbf{y} = \\begin{pmatrix}9\\\\ 13\\end{pmatrix}$.',
              en: '$X^T X = \\begin{pmatrix}3 & 3\\\\ 3 & 5\\end{pmatrix}$ ($\\det = 6$) and $X^T \\mathbf{y} = \\begin{pmatrix}9\\\\ 13\\end{pmatrix}$.',
            },
            {
              es: '$\\hat{\\boldsymbol{\\beta}} = \\frac{1}{6}\\begin{pmatrix}5 & -3\\\\ -3 & 3\\end{pmatrix}\\begin{pmatrix}9\\\\ 13\\end{pmatrix} = \\begin{pmatrix}1\\\\ 2\\end{pmatrix} \\Rightarrow \\hat{y} = 1 + 2x$.',
              en: '$\\hat{\\boldsymbol{\\beta}} = \\frac{1}{6}\\begin{pmatrix}5 & -3\\\\ -3 & 3\\end{pmatrix}\\begin{pmatrix}9\\\\ 13\\end{pmatrix} = \\begin{pmatrix}1\\\\ 2\\end{pmatrix} \\Rightarrow \\hat{y} = 1 + 2x$.',
            },
          ],
          { es: '$\\hat{\\boldsymbol{\\beta}} = (1, 2)^T \\;\\Rightarrow\\; \\hat{y} = 1 + 2x$', en: '$\\hat{\\boldsymbol{\\beta}} = (1, 2)^T \\;\\Rightarrow\\; \\hat{y} = 1 + 2x$' },
        ],
        {
          es: '\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon} \\quad\\cdot\\quad \\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}',
          en: '\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon} \\quad\\cdot\\quad \\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}',
        },
        'matrix_scale',
        [
          {
            es: '¿Qué solución matricial cerrada minimiza $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$ cuando $X$ tiene rango completo por columnas?',
            en: 'Which closed-form matrix equation minimizes $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$ when $X$ has full column rank?',
          },
          [
            { es: '$\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}$' },
            { es: '$\\hat{\\boldsymbol{\\beta}} = X \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}} = X \\mathbf{y}$' },
            { es: '$\\hat{\\boldsymbol{\\beta}} = (X X^T)^{-1} \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}} = (X X^T)^{-1} \\mathbf{y}$' },
            { es: '$\\hat{\\boldsymbol{\\beta}} = X^T \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}} = X^T \\mathbf{y}$' },
          ],
          0,
          {
            es: 'Al igualar a cero el gradiente $-2X^T(\\mathbf{y} - X\\boldsymbol{\\beta}) = 0$ se obtiene directamente $(X^T X)^{-1} X^T \\mathbf{y}$.',
            en: 'Setting the gradient $-2X^T(\\mathbf{y} - X\\boldsymbol{\\beta}) = 0$ directly yields $(X^T X)^{-1} X^T \\mathbf{y}$.',
          },
        ],
        [
          {
            es: '¿Qué sucede con la matriz $X^T X$ cuando dos variables predictoras son perfectamente colineales (una es múltiplo exacto de la otra)?',
            en: 'What happens to $X^T X$ when two predictor features are perfectly collinear (one is an exact multiple of the other)?',
          },
          [
            { es: 'Se convierte en la matriz identidad', en: 'It becomes the identity matrix' },
            { es: 'Es singular ($\\det(X^T X) = 0$) y no existe su inversa exacta', en: 'It becomes singular ($\\det(X^T X) = 0$) and has no exact inverse' },
            { es: 'Su determinante se hace infinito', en: 'Its determinant becomes infinite' },
            { es: 'Mejora la precisión de los coeficientes', en: 'It improves coefficient stability' },
          ],
          1,
          {
            es: 'La dependencia lineal entre columnas deja $X$ sin rango completo, impidiendo invertir $X^T X$.',
            en: 'Linear dependence between columns reduces column rank, making $X^T X$ non-invertible.',
          },
        ],
        [
          {
            es: '¿Cómo modifica la regresión Ridge ($L_2$ con hiperparámetro $\\lambda > 0$) la ecuación normal para resolver la multicolinealidad?',
            en: 'How does Ridge regression ($L_2$ penalty $\\lambda > 0$) modify the normal equation to fix multicollinearity?',
          },
          [
            { es: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{y}$' },
            { es: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = (X^T X - \\lambda I)^{-1} X^T \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = (X^T X - \\lambda I)^{-1} X^T \\mathbf{y}$' },
            { es: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = \\lambda X^T \\mathbf{y}$', en: '$\\hat{\\boldsymbol{\\beta}}_{\\text{Ridge}} = \\lambda X^T \\mathbf{y}$' },
            { es: 'Elimina el término $X^T \\mathbf{y}$', en: 'It drops the $X^T \\mathbf{y}$ term' },
          ],
          0,
          {
            es: 'Sumar $\\lambda I$ desplaza todos los autovalores en $+\\lambda > 0$, haciendo la matriz estrictamente definida positiva.',
            en: 'Adding $\\lambda I$ shifts every eigenvalue up by $+\\lambda > 0$, making the matrix strictly positive definite.',
          },
        ],
        [
          {
            es: 'Geométricamente, el vector de predicciones $\\hat{\\mathbf{y}} = X\\hat{\\boldsymbol{\\beta}}$ de mínimos cuadrados es:',
            en: 'Geometrically, the least-squares prediction vector $\\hat{\\mathbf{y}} = X\\hat{\\boldsymbol{\\beta}}$ is:',
          },
          [
            { es: 'Un vector perpendicular al espacio columna $\\operatorname{Col}(X)$', en: 'A vector perpendicular to the column space $\\operatorname{Col}(X)$' },
            { es: 'Siempre el vector nulo', en: 'Always the zero vector' },
            { es: 'La proyección ortogonal de $\\mathbf{y}$ sobre el espacio columna $\\operatorname{Col}(X)$', en: 'The orthogonal projection of $\\mathbf{y}$ onto the column space $\\operatorname{Col}(X)$' },
            { es: 'El autovector mínimo de $X^T X$', en: 'The smallest eigenvector of $X^T X$' },
          ],
          2,
          {
            es: 'El residuo $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}}$ satisface $X^T \\mathbf{e} = \\mathbf{0}$, es decir, es ortogonal a toda columna de $X$.',
            en: 'The residual $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}}$ satisfies $X^T \\mathbf{e} = \\mathbf{0}$, orthogonal to every column of $X$.',
          },
        ],
      ],
    ],
  ],
  [
    'uni-ds-03',
    { es: 'Bloque 3 · Optimización y Aprendizaje Profundo', en: 'Unit 3 · Optimization & Deep Learning' },
    {
      es: 'Tema 3: Descenso por Gradiente, PCA y Redes Neuronales',
      en: 'Topic 3: Gradient Descent, Backpropagation, K-Means & PCA',
    },
    {
      es: 'Comprende cómo aprenden los modelos modernos mediante gradientes, reducción de dimensionalidad y backpropagation.',
      en: 'Understand how modern ML trains via gradients, backpropagation, clustering, and PCA.',
    },
    'quiz',
    [
      [
        'uni-ds-03-1',
        { es: 'Descenso por Gradiente y Backpropagation', en: 'Gradient Descent & Backpropagation' },
        {
          es: 'Actualiza los parámetros en dirección opuesta al gradiente para minimizar la función de pérdida.',
          en: 'Update parameters opposite the loss gradient to minimize objective loss.',
        },
        [
          {
            es: 'Regla de actualización: $\\theta_{t+1} = \\theta_t - \\eta \\cdot \\nabla L(\\theta_t)$, donde $\\eta$ es el learning rate.',
            en: 'Update rule: $\\theta_{t+1} = \\theta_t - \\eta \\cdot \\nabla L(\\theta_t)$, where $\\eta$ is the learning rate.',
          },
          {
            es: 'Backpropagation aplica la regla de la cadena del cálculo para hallar gradientes en redes multicapa.',
            en: 'Backpropagation applies the calculus chain rule to compute gradients in multilayer networks.',
          },
          {
            es: 'Un $\\eta$ demasiado grande hace divergir la pérdida; demasiado pequeño estanca el entrenamiento.',
            en: 'Too large an $\\eta$ makes training diverge; too small stalls progress.',
          },
        ],
        [
          {
            es: 'Para $L(w) = (w - 3)^2$, halla el paso de gradiente desde $w = 1$ con $\\eta = 0.2$.',
            en: 'For $L(w) = (w - 3)^2$, compute one gradient step starting at $w = 1$ with $\\eta = 0.2$.',
          },
          [
            {
              es: '$\\nabla L(w) = 2(w - 3) \\Rightarrow$ en $w = 1$ vale $-4$.',
              en: '$\\nabla L(w) = 2(w - 3) \\Rightarrow$ at $w = 1$ it equals $-4$.',
            },
            {
              es: '$w_{\\text{nuevo}} = 1 - 0.2(-4) = 1.8$.',
              en: '$w_{\\text{new}} = 1 - 0.2(-4) = 1.8$.',
            },
          ],
          { es: '$w_{\\text{nuevo}} = 1.8$', en: '$w_{\\text{new}} = 1.8$' },
        ],
        {
          es: '\\theta_{t+1} = \\theta_t - \\eta\\,\\nabla L(\\theta_t)',
          en: '\\theta_{t+1} = \\theta_t - \\eta\\,\\nabla L(\\theta_t)',
        },
        'slope_tangent',
        [
          {
            es: '¿Qué ocurre si la tasa de aprendizaje (learning rate $\\eta$) es demasiado grande?',
            en: 'What happens if the learning rate $\\eta$ is set too large?',
          },
          [
            {
              es: 'El descenso oscila y puede divergir sin converger al mínimo',
              en: 'Updates overshoot and can diverge instead of converging to the minimum',
            },
            { es: 'Siempre encuentra el mínimo global en $1$ paso', en: 'Always finds the global minimum in $1$ step' },
            { es: 'Los pesos se vuelven siempre $0$', en: 'Weights collapse to $0$' },
            { es: 'El dataset se duplica', en: 'The dataset duplicates' },
          ],
          0,
          {
            es: 'Pasos excesivos saltan por encima del valle de la función de pérdida.',
            en: 'Oversized steps bounce back and forth across the loss valley walls.',
          },
        ],
        [
          {
            es: '¿Qué regla matemática fundamenta el algoritmo de Backpropagation?',
            en: 'Which calculus rule forms the mathematical core of Backpropagation?',
          },
          [
            { es: 'La regla de la cadena de derivadas', en: 'The multivariable chain rule' },
            { es: 'La regla de tres simple', en: 'Simple cross-multiplication' },
            { es: 'La ley de gases ideales', en: 'Ideal gas law' },
            { es: 'El teorema de Pitágoras', en: 'Pythagorean theorem' },
          ],
          0,
          {
            es: 'Propaga derivadas parciales desde la pérdida final hacia cada capa anterior.',
            en: 'It propagates partial derivatives backward from the loss to every earlier layer.',
          },
        ],
        [
          {
            es: '¿Por qué se introducen funciones de activación no lineales (como ReLU) en una red neuronal?',
            en: 'Why are nonlinear activation functions (such as ReLU) required in a neural network?',
          },
          [
            {
              es: 'Sin no linealidad, apilar capas colapsa en una única transformación lineal',
              en: 'Without nonlinearity, stacking layers collapses into a single linear transformation',
            },
            { es: 'Para hacer la red más lenta', en: 'To slow down execution' },
            { es: 'Para convertir decimales en texto', en: 'To turn numbers into strings' },
            { es: 'Para eliminar el gradiente', en: 'To erase the gradient' },
          ],
          0,
          {
            es: 'Componer funciones lineales produce otra función lineal incapaz de modelar fronteras complejas.',
            en: 'Composing linear matrices gives just another linear map unable to learn curved boundaries.',
          },
        ],
        [
          {
            es: '¿Qué ventaja ofrece Stochastic/Mini-Batch Gradient Descent frente al descenso por lote completo?',
            en: 'What advantage does Mini-Batch Gradient Descent offer over full-batch Gradient Descent?',
          },
          [
            {
              es: 'Actualizaciones rápidas con menor memoria y ruido que ayuda a escapar de mínimos locales',
              en: 'Fast updates using less memory, plus gradient noise that helps escape saddle points',
            },
            { es: 'Requiere calcular todas las muestras a la vez', en: 'Requires evaluating every sample per step' },
            { es: 'No utiliza derivadas', en: 'Uses no derivatives' },
            { es: 'Solo funciona en $1$ dimensión', en: 'Works only in $1$ dimension' },
          ],
          0,
          {
            es: 'Los mini-batches aprovechan el paralelismo GPU y escalan a millones de ejemplos.',
            en: 'Mini-batches saturate GPU parallelism and scale to millions of examples.',
          },
        ],
      ],
      [
        'uni-ds-03-2',
        { es: 'Aprendizaje No Supervisado: K-Means y PCA', en: 'Unsupervised Learning: K-Means & PCA' },
        {
          es: 'Descubre agrupaciones naturales sin etiquetas y comprime datos proyectándolos sobre sus componentes principales.',
          en: 'Discover unlabeled clusters and compress high-dimensional data onto principal components.',
        },
        [
          {
            es: 'K-Means agrupa en $k$ clústeres alternando asignación al centroide más cercano y recalculo de centroides.',
            en: 'K-Means forms $k$ clusters by alternating nearest-centroid assignment and centroid updates.',
          },
          {
            es: 'PCA (Análisis de Componentes Principales) halla direcciones ortogonales (autovectores de la covarianza) de máxima varianza.',
            en: 'PCA finds orthogonal directions (covariance eigenvectors) capturing maximum variance.',
          },
          {
            es: 'Conviene estandarizar (z-score) las variables antes de aplicar PCA o K-Means.',
            en: 'Features should always be standardized ($z$-scored) before running PCA or K-Means.',
          },
        ],
        [
          {
            es: '¿Por qué debes escalar «edad ($20\\text{–}60$)» y «salario ($20\\,000\\text{–}80\\,000$)» antes de ejecutar K-Means?',
            en: 'Why must you scale "age ($20\\text{–}60$)" and "salary ($20\\,000\\text{–}80\\,000$)" before running K-Means?',
          },
          [
            {
              es: 'K-Means usa distancia euclídea: sin escalar, el salario dominaría por completo el cálculo.',
              en: 'K-Means uses Euclidean distance: without scaling, salary would completely dominate distance.',
            },
          ],
          {
            es: 'Evitar que la escala mayor domine la distancia euclídea',
            en: 'Prevent large-scale features from dominating Euclidean distance',
          },
        ],
        {
          es: '\\Sigma\\,v = \\lambda\\,v \\quad (\\text{autovectores de la matriz de covarianza})',
          en: '\\Sigma\\,v = \\lambda\\,v \\quad (\\text{covariance matrix eigenvectors})',
        },
        'matrix_scale',
        [
          {
            es: '¿Qué maximiza el primer componente principal en PCA?',
            en: 'What does the first principal component in PCA maximize?',
          },
          [
            { es: 'La varianza de los datos proyectados', en: 'The variance of the projected data' },
            { es: 'El error cuadrático', en: 'Squared error' },
            { es: 'El número de clústeres', en: 'Cluster count' },
            { es: 'La cantidad de outliers', en: 'Outlier count' },
          ],
          0,
          {
            es: 'El primer autovector apunta en la dirección de máxima varianza del dataset.',
            en: 'The top eigenvector aligns with the direction of greatest variance.',
          },
        ],
        [
          {
            es: '¿Qué tipo de aprendizaje es K-Means cuando el dataset no tiene columna objetivo (etiquetas)?',
            en: 'Which type of machine learning is K-Means when the dataset has no target labels?',
          },
          [
            { es: 'No supervisado', en: 'Unsupervised learning' },
            { es: 'Supervisado por regresión', en: 'Supervised regression' },
            { es: 'Por refuerzo puro', en: 'Pure reinforcement learning' },
            { es: 'Clasificación binaria etiquetada', en: 'Labeled binary classification' },
          ],
          0,
          {
            es: 'Agrupa observaciones basándose únicamente en similitudes geométricas.',
            en: 'It discovers clusters purely from geometric structure without target labels.',
          },
        ],
        [
          {
            es: '¿Por qué es importante estandarizar las variables antes de PCA?',
            en: 'Why is standardizing variables important prior to PCA?',
          },
          [
            {
              es: 'Para que variables con unidades grandes no acaparen artificialmente la varianza',
              en: 'So features with larger numerical units do not artificially dominate variance',
            },
            { es: 'Para ordenar las filas alfabéticamente', en: 'To sort rows alphabetically' },
            { es: 'Para convertir enteros en strings', en: 'To convert integers to strings' },
            { es: 'Para eliminar todas las correlaciones', en: 'To remove all correlations' },
          ],
          0,
          {
            es: 'Cambiar metros a milímetros multiplicaría la varianza por $10^6$ sin estandarizar.',
            en: 'Converting meters to millimeters without scaling would inflate variance by $10^6$.',
          },
        ],
        [
          {
            es: '¿Qué relación geométrica mantienen entre sí los componentes principales de PCA?',
            en: 'What geometric relationship holds between different principal components in PCA?',
          },
          [
            { es: 'Son mutuamente ortogonales (no correlacionados)', en: 'They are mutually orthogonal (uncorrelated)' },
            { es: 'Son paralelos entre sí', en: 'They are parallel to each other' },
            { es: 'Forman ángulos de $45^\\circ$', en: 'They meet at $45^\\circ$' },
            { es: 'Son siempre iguales al eje $X$', en: 'They always match the $X$ axis' },
          ],
          0,
          {
            es: 'Al ser autovectores de una matriz simétrica (covarianza), son ortogonales.',
            en: 'As eigenvectors of a symmetric covariance matrix, they are strictly orthogonal.',
          },
        ],
      ],
    ],
  ],
];

export function getDataScienceCoursesByLevel(
  lang: LanguageCode = 'es'
): Partial<Record<AcademicLevelId, SubjectCourse>> {
  const isEn = lang === 'en';
  const title = isEn ? 'Statistics & Data Science' : 'Estadística y Ciencia de Datos';
  return {
    bachillerato: {
      id: 'data_science',
      levelId: 'bachillerato',
      title,
      tagline: isEn
        ? 'Descriptive statistics, Bayes’ theorem, Binomial & Normal distributions, and linear regression.'
        : 'Estadística descriptiva, Bayes, distribuciones Binomial y Normal, y regresión lineal.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'bachillerato',
        'data_science',
        DS_BACH,
        isEn ? 'Kinetia Data · High School' : 'Kinetia Data · Bachillerato',
        lang
      ),
    },
    universidad: {
      id: 'data_science',
      levelId: 'universidad',
      title,
      tagline: isEn
        ? 'Confidence intervals, A/B testing, MLE/Bayes, matrix regression, overfitting, gradient descent, and PCA.'
        : 'Intervalos de confianza, tests A/B, MLE/Bayes, regresión matricial, overfitting, gradiente y PCA.',
      accent: 'indigo',
      isBilingual: true,
      branches: buildTopicsFromTuples(
        'universidad',
        'data_science',
        DS_UNI,
        'MIT 18.650 / Kinetia Data',
        lang
      ),
    },
  };
}

export const DATA_SCIENCE_COURSES_BY_LEVEL: Partial<Record<AcademicLevelId, SubjectCourse>> =
  getDataScienceCoursesByLevel('es');
