import type { SubjectId } from '../types';
import { OFFICIAL_EXAMS_EN, OFFICIAL_EXAM_REPOSITORIES_EN } from './examenesEn';

export type ExamStageId = 'secundaria' | 'bachillerato' | 'universidad';
export type ExamDifficulty = 'Estándar' | 'Alto' | 'Exigente';

export interface ExamExercise {
  id: string;
  number: number;
  title: string;
  points: number;
  topicTag: string;
  statement: string;
  subquestions: string[];
  hint: string;
  formulasUsed: string[];
  solutionSteps: string[];
  finalAnswer: string;
}

export interface OfficialExam {
  id: string;
  stage: ExamStageId;
  subjectId: SubjectId;
  subjectLabel: string;
  title: string;
  institution: string;
  institutionShort: string;
  callLabel: string;
  year: number;
  durationMin: number;
  difficulty: ExamDifficulty;
  instructions: string;
  sourceReference: string;
  exercises: ExamExercise[];
}

export interface OfficialExamRepository {
  id: string;
  title: string;
  institution: string;
  stageLabel: string;
  description: string;
  url: string;
}

export interface ExamFilterCriteria {
  stage: ExamStageId | 'all';
  subjectId: SubjectId | 'all';
  year: number | 'all';
  institution: string | 'all';
  query?: string;
}

export const EXAM_STAGE_LABELS: Record<ExamStageId, string> = {
  secundaria: 'ESO',
  bachillerato: 'Bachillerato / PAU',
  universidad: 'Universidad',
};

export const OFFICIAL_EXAMS: OfficialExam[] = [
  {
    id: 'pau-ucm-mat-2024',
    stage: 'bachillerato',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas II',
    title: 'EvAU / PAU Matemáticas II — Modelo Completo',
    institution: 'Universidad Complutense de Madrid (UCM)',
    institutionShort: 'UCM',
    callLabel: 'Convocatoria Ordinaria (Junio)',
    year: 2024,
    durationMin: 90,
    difficulty: 'Alto',
    instructions:
      'Responda razonadamente a los 4 bloques (2,5 puntos cada uno). Se valorará el rigor en el planteamiento, la notación matemática y la interpretación de resultados.',
    sourceReference: 'Modelo tipo EvAU Distrito de Madrid (UCM)',
    exercises: [
      {
        id: 'ucm-mat24-1',
        number: 1,
        title: 'Discusión de sistema con parámetro (Rouché-Frobenius)',
        points: 2.5,
        topicTag: 'Álgebra Lineal',
        statement:
          'Considere el sistema lineal dependiente del parámetro real m:\n  x + y + m·z = 1\n  x + m·y + z = m\n  m·x + y + z = m²',
        subquestions: [
          'a) Discuta el sistema según los valores reales de m (1,5 puntos).',
          'b) Resuelva el sistema para m = 0 (1 punto).',
        ],
        hint: 'Calcule primero det(A) factorizándolo en términos de (m − 1) y (m + 2). Analice aparte los valores críticos m = 1 y m = −2.',
        formulasUsed: [
          'det(A) = −(m − 1)²(m + 2)',
          'Teorema de Rouché-Frobenius: rg(A) = rg(A*) = n ⇒ SCD',
        ],
        solutionSteps: [
          'Escribimos la matriz de coeficientes A = [[1,1,m],[1,m,1],[m,1,1]] y calculamos det(A) = m + m + m − m³ − 1 − 1 = −m³ + 3m − 2.',
          'Factorizamos el polinomio: det(A) = −(m − 1)²(m + 2). Se anula en m = 1 y m = −2.',
          'Caso m ≠ 1 y m ≠ −2: det(A) ≠ 0 ⇒ rg(A) = rg(A*) = 3 ⇒ Sistema Compatible Determinado (solución única).',
          'Caso m = 1: las tres ecuaciones son idénticas (x + y + z = 1) ⇒ rg(A) = rg(A*) = 1 < 3 ⇒ Compatible Indeterminado (2 parámetros).',
          'Caso m = −2: sumando las 3 filas resulta 0 = 1 − 2 + 4 = 3 (contradicción) ⇒ rg(A) = 2 ≠ rg(A*) = 3 ⇒ Sistema Incompatible.',
          'Para m = 0: x + y = 1 ; x + z = 0 ; y + z = 0 ⇒ z = −x, y = x ⇒ 2x = 1 ⇒ x = 1/2, y = 1/2, z = −1/2.',
        ],
        finalAnswer:
          'm ∉ {1, −2}: SCD · m = 1: SCI · m = −2: SI · Para m = 0: (x, y, z) = (1/2, 1/2, −1/2)',
      },
      {
        id: 'ucm-mat24-2',
        number: 2,
        title: 'Geometría 3D: Distancia punto-plano y recta perpendicular',
        points: 2.5,
        topicTag: 'Geometría Analítica',
        statement:
          'Dados el punto P(2, −1, 3) y el plano π: 2x − y + 2z − 5 = 0:',
        subquestions: [
          'a) Calcule la distancia del punto P al plano π (1 punto).',
          'b) Halle las coordenadas del punto P′, proyección ortogonal de P sobre π (1,5 puntos).',
        ],
        hint: 'El vector normal n = (2, −1, 2) sirve como vector director de la recta perpendicular que pasa por P.',
        formulasUsed: [
          'd(P, π) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)',
          'Recta perpendicular: (x, y, z) = P + t·n',
        ],
        solutionSteps: [
          'Evaluamos el numerador: |2(2) − (−1) + 2(3) − 5| = |4 + 1 + 6 − 5| = 6.',
          'Módulo del vector normal: |n| = √(2² + (−1)² + 2²) = √9 = 3.',
          'Distancia: d(P, π) = 6 / 3 = 2 unidades.',
          'Recta perpendicular r por P con dirección n: x = 2 + 2t, y = −1 − t, z = 3 + 2t.',
          'Sustituimos r en π: 2(2+2t) − (−1−t) + 2(3+2t) − 5 = 0 ⇒ 4 + 4t + 1 + t + 6 + 4t − 5 = 0 ⇒ 9t + 6 = 0 ⇒ t = −2/3.',
          'Sustituimos t = −2/3: P′ = (2 − 4/3, −1 + 2/3, 3 − 4/3) = (2/3, −1/3, 5/3).',
        ],
        finalAnswer: 'd(P, π) = 2 u · Proyección ortogonal P′ = (2/3, −1/3, 5/3)',
      },
      {
        id: 'ucm-mat24-3',
        number: 3,
        title: 'Optimización de una función racional',
        points: 2.5,
        topicTag: 'Análisis / Derivadas',
        statement:
          'Se desea fabricar un depósito cilíndrico cerrado de chapa con volumen fijo V = 16π m³. Determine el radio r y la altura h que minimizan la superficie total de chapa empleada.',
        subquestions: [
          'a) Exprese el área total S(r) como función de una sola variable r (1 punto).',
          'b) Obtenga las dimensiones óptimas y justifique que corresponden a un mínimo (1,5 puntos).',
        ],
        hint: 'Despeje h = 16/r² desde V = πr²h y sustitúyalo en S = 2πr² + 2πrh.',
        formulasUsed: ['V = πr²h', 'S = 2πr² + 2πrh', 'S′(r) = 0 y S″(r) > 0'],
        solutionSteps: [
          'De V = πr²h = 16π despejamos h = 16 / r² (con r > 0).',
          'Área total (dos tapas + pared lateral): S(r) = 2πr² + 2πr·(16/r²) = 2πr² + 32π/r.',
          'Derivamos: S′(r) = 4πr − 32π/r² = 0 ⇒ 4πr³ = 32π ⇒ r³ = 8 ⇒ r = 2 m.',
          'Segunda derivada: S″(r) = 4π + 64π/r³. En r = 2, S″(2) = 12π > 0 ⇒ mínimo absoluto.',
          'Altura óptima: h = 16 / 2² = 4 m (nótese que h = 2r, diámetro igual a altura).',
        ],
        finalAnswer: 'Radio r = 2 m, Altura h = 4 m (Superficie mínima S = 24π m²)',
      },
      {
        id: 'ucm-mat24-4',
        number: 4,
        title: 'Área encerrada entre dos curvas',
        points: 2.5,
        topicTag: 'Cálculo Integral',
        statement:
          'Calcule el área de la región acotada comprendida entre la parábola f(x) = 4 − x² y la recta g(x) = x + 2.',
        subquestions: [
          'a) Halle los puntos de intersección de ambas gráficas (0,75 puntos).',
          'b) Plantee y evalúe la integral definida que proporciona el área (1,75 puntos).',
        ],
        hint: 'Iguale 4 − x² = x + 2 para obtener los límites de integración y verifique cuál queda por encima en ese intervalo.',
        formulasUsed: ['A = ∫ₐᵇ |f(x) − g(x)| dx', 'Regla de Barrow'],
        solutionSteps: [
          'Intersección: 4 − x² = x + 2 ⇒ x² + x − 2 = 0 ⇒ (x + 2)(x − 1) = 0 ⇒ x = −2 y x = 1.',
          'En x = 0 ∈ (−2, 1): f(0) = 4 > g(0) = 2, luego la parábola está por encima.',
          'A = ∫_(−2)¹ [(4 − x²) − (x + 2)] dx = ∫_(−2)¹ (2 − x − x²) dx.',
          'Primitiva: F(x) = 2x − x²/2 − x³/3.',
          'F(1) = 2 − 1/2 − 1/3 = 7/6 ; F(−2) = −4 − 2 + 8/3 = −10/3 = −20/6.',
          'Área = 7/6 − (−20/6) = 27/6 = 9/2 = 4,5 u².',
        ],
        finalAnswer: 'Área = 9/2 = 4,5 u²',
      },
    ],
  },
  {
    id: 'pau-ugr-fis-2024',
    stage: 'bachillerato',
    subjectId: 'fisica',
    subjectLabel: 'Física',
    title: 'PEvAU Física — Convocatoria Ordinaria',
    institution: 'Universidad de Granada (UGR / Distrito Único Andaluz)',
    institutionShort: 'UGR',
    callLabel: 'Convocatoria Ordinaria (Junio)',
    year: 2024,
    durationMin: 90,
    difficulty: 'Alto',
    instructions:
      'Desarrolle 4 ejercicios (2,5 puntos cada uno). Datos: G = 6,67×10⁻¹¹ N·m²/kg², M_T = 5,97×10²⁴ kg, R_T = 6370 km, h = 6,63×10⁻³⁴ J·s, c = 3×10⁸ m/s, e = 1,6×10⁻¹⁹ C.',
    sourceReference: 'Modelo oficial PEvAU Andalucía (UGR)',
    exercises: [
      {
        id: 'ugr-fis24-1',
        number: 1,
        title: 'Satélite en órbita circular y energía de lanzamiento',
        points: 2.5,
        topicTag: 'Campo Gravitatorio',
        statement:
          'Un satélite meteorológico de 800 kg describe una órbita circular a una altitud h = 630 km sobre la superficie terrestre.',
        subquestions: [
          'a) Calcule la velocidad orbital y el periodo de revolución (1,25 puntos).',
          'b) Calcule la energía mecánica total del satélite en órbita (1,25 puntos).',
        ],
        hint: 'Sume el radio de la Tierra a la altitud: r = R_T + h = 7000 km = 7×10⁶ m.',
        formulasUsed: [
          'v = √(GM_T / r)',
          'T = 2πr / v',
          'E_m = −G·M_T·m / (2r)',
        ],
        solutionSteps: [
          'Radio orbital: r = 6370 km + 630 km = 7000 km = 7,0×10⁶ m.',
          'Velocidad orbital: v = √[(6,67×10⁻¹¹ · 5,97×10²⁴) / 7×10⁶] = √(5,688×10⁷) ≈ 7542 m/s.',
          'Periodo: T = 2π·(7×10⁶) / 7542 ≈ 5831 s ≈ 97,2 minutos.',
          'Energía mecánica en órbita circular: E_m = −G·M_T·m / (2r) = −(6,67×10⁻¹¹ · 5,97×10²⁴ · 800) / (1,4×10⁷).',
          'E_m ≈ −2,275×10¹⁰ J = −22,75 GJ (negativa por ser sistema ligado).',
        ],
        finalAnswer: 'v ≈ 7542 m/s · T ≈ 5831 s (97,2 min) · E_m ≈ −2,28×10¹⁰ J',
      },
      {
        id: 'ugr-fis24-2',
        number: 2,
        title: 'Selector de velocidades y radio ciclotrónico',
        points: 2.5,
        topicTag: 'Electromagnetismo',
        statement:
          'Un protón (m = 1,67×10⁻²⁷ kg, q = 1,6×10⁻¹⁹ C) entra con velocidad v = 4×10⁵ m/s perpendicularmente a un campo magnético uniforme B = 0,2 T.',
        subquestions: [
          'a) Determine el radio de la trayectoria circular y la frecuencia de giro (1,5 puntos).',
          'b) ¿Qué campo eléctrico perpendicular habría que añadir para que siguiera en línea recta? (1 punto).',
        ],
        hint: 'Iguale qvB = mv²/R para el radio y qE = qvB para anular la fuerza de Lorentz.',
        formulasUsed: ['R = mv / (|q|B)', 'f = |q|B / (2πm)', 'E = v·B'],
        solutionSteps: [
          'Radio de giro: R = (1,67×10⁻²⁷ · 4×10⁵) / (1,6×10⁻¹⁹ · 0,2) = 6,68×10⁻²² / 3,2×10⁻²⁰ ≈ 0,0209 m = 2,09 cm.',
          'Frecuencia ciclotrónica: f = (1,6×10⁻¹⁹ · 0,2) / (2π · 1,67×10⁻²⁷) ≈ 3,05×10⁶ Hz = 3,05 MHz.',
          'Para movimiento rectilíneo: F_E + F_B = 0 ⇒ qE = qvB ⇒ E = v·B.',
          'E = (4×10⁵) · 0,2 = 8×10⁴ V/m perpendicular tanto a v como a B.',
        ],
        finalAnswer: 'R ≈ 2,09 cm · f ≈ 3,05 MHz · E = 8×10⁴ V/m',
      },
      {
        id: 'ugr-fis24-3',
        number: 3,
        title: 'Formación de imágenes en una lente convergente',
        points: 2.5,
        topicTag: 'Óptica Geométrica',
        statement:
          'Un objeto luminoso de 4 cm de altura se coloca a 30 cm delante de una lente delgada convergente de distancia focal f′ = +20 cm.',
        subquestions: [
          'a) Calcule la posición y el tamaño de la imagen aplicando el convenio de signos DIN (1,5 puntos).',
          'b) Indique si la imagen es real o virtual, derecha o invertida (1 punto).',
        ],
        hint: 'Recuerde que en el convenio DIN un objeto a la izquierda tiene s = −30 cm y f′ = +20 cm.',
        formulasUsed: ['1/s′ − 1/s = 1/f′', 'β = y′/y = s′/s'],
        solutionSteps: [
          'Datos DIN: y = +4 cm, s = −30 cm, f′ = +20 cm.',
          '1/s′ = 1/f′ + 1/s = 1/20 + 1/(−30) = (3 − 2)/60 = +1/60 ⇒ s′ = +60 cm.',
          'Aumento lateral: β = s′/s = 60 / (−30) = −2.',
          'Tamaño de la imagen: y′ = β · y = −2 · 4 = −8 cm.',
          'Como s′ > 0 es una imagen REAL; como y′ < 0 está INVERTIDA y es el doble de grande.',
        ],
        finalAnswer: 's′ = +60 cm · y′ = −8 cm (Imagen real, invertida y mayor)',
      },
      {
        id: 'ugr-fis24-4',
        number: 4,
        title: 'Efecto fotoeléctrico sobre cesio',
        points: 2.5,
        topicTag: 'Física Cuántica',
        statement:
          'Una placa de cesio cuyo trabajo de extracción es W₀ = 2,1 eV se ilumina con luz ultravioleta de longitud de onda λ = 300 nm.',
        subquestions: [
          'a) Calcule la energía de los fotones incidentes en eV y julios (1 punto).',
          'b) Halle la energía cinética máxima de los fotoelectrones y el potencial de frenado V₀ (1,5 puntos).',
        ],
        hint: 'Convierta W₀ = 2,1 eV a julios multiplicando por 1,6×10⁻¹⁹ J/eV antes de aplicar Einstein.',
        formulasUsed: ['E_f = h·c / λ', 'E_c,max = E_f − W₀', 'e·V₀ = E_c,max'],
        solutionSteps: [
          'E_f = (6,63×10⁻³⁴ · 3×10⁸) / (300×10⁻⁹) = 6,63×10⁻¹⁹ J.',
          'En eV: E_f = 6,63×10⁻¹⁹ / 1,6×10⁻¹⁹ ≈ 4,14 eV.',
          'Como E_f (4,14 eV) > W₀ (2,1 eV), hay emisión fotoeléctrica.',
          'E_c,max = 4,14 − 2,1 = 2,04 eV = 3,26×10⁻¹⁹ J.',
          'Potencial de frenado: V₀ = E_c,max / e = 2,04 V.',
        ],
        finalAnswer: 'E_f = 4,14 eV · E_c,max = 2,04 eV (3,26×10⁻¹⁹ J) · V₀ = 2,04 V',
      },
    ],
  },
  {
    id: 'pau-ub-qui-2024',
    stage: 'bachillerato',
    subjectId: 'quimica',
    subjectLabel: 'Química',
    title: 'PAU Química — Prueba de Acceso Universitaria',
    institution: 'Universitat de Barcelona (UB / Generalitat)',
    institutionShort: 'UB',
    callLabel: 'Convocatoria Ordinaria (Junio)',
    year: 2024,
    durationMin: 90,
    difficulty: 'Alto',
    instructions:
      'Resuelva los 4 problemas de manera justificada. Datos: R = 0,082 atm·L/(mol·K), E°(Cu²⁺/Cu) = +0,34 V, E°(Zn²⁺/Zn) = −0,76 V.',
    sourceReference: 'Modelo tipo PAU Cataluña (UB)',
    exercises: [
      {
        id: 'ub-qui24-1',
        number: 1,
        title: 'Equilibrio químico gaseoso (Kc y Kp)',
        points: 2.5,
        topicTag: 'Equilibrio Químico',
        statement:
          'En un matraz de 2 L a 400 K se introducen 0,5 mol de PCl₅(g), estableciéndose el equilibrio:\n  PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)\nEn el equilibrio se ha disociado el 40 % del PCl₅ inicial.',
        subquestions: [
          'a) Calcule los moles de cada especie y el valor de Kc (1,5 puntos).',
          'b) Calcule Kp a 400 K y la presión total en el matraz (1 punto).',
        ],
        hint: 'Construya la tabla ICE con n₀ = 0,5 y x = 0,40 × 0,5 = 0,20 mol.',
        formulasUsed: [
          'Kc = [PCl₃][Cl₂] / [PCl₅]',
          'Kp = Kc · (RT)^(Δn)',
          'P_total = n_total · R · T / V',
        ],
        solutionSteps: [
          'x = 0,40 · 0,50 = 0,20 mol disociados.',
          'Moles equilibrio: n(PCl₅) = 0,30; n(PCl₃) = 0,20; n(Cl₂) = 0,20 ⇒ n_total = 0,70 mol.',
          'Concentraciones (V = 2 L): [PCl₅] = 0,15 M; [PCl₃] = 0,10 M; [Cl₂] = 0,10 M.',
          'Kc = (0,10 · 0,10) / 0,15 = 0,0667 mol/L.',
          'Δn = (1 + 1) − 1 = +1 ⇒ Kp = 0,0667 · (0,082 · 400)¹ ≈ 2,19 atm.',
          'Presión total: P = (0,70 · 0,082 · 400) / 2 ≈ 11,48 atm.',
        ],
        finalAnswer: 'Kc = 0,067 · Kp = 2,19 · P_total = 11,48 atm',
      },
      {
        id: 'ub-qui24-2',
        number: 2,
        title: 'Equilibrio ácido-base de un ácido débil',
        points: 2.5,
        topicTag: 'Ácido-Base',
        statement:
          'Se dispone de una disolución acuosa 0,10 M de ácido acético (CH₃COOH), con Ka = 1,8×10⁻⁵ a 25 °C.',
        subquestions: [
          'a) Calcule el pH y el grado de disociación α (1,5 puntos).',
          'b) Calcule el volumen de NaOH 0,20 M necesario para neutralizar 50 mL de este ácido (1 punto).',
        ],
        hint: 'Como Ka ≪ c₀, puede aproximar [H₃O⁺] ≈ √(Ka · c₀) y comprobar que α < 5 %.',
        formulasUsed: [
          'Ka = c₀·α² / (1 − α) ≈ c₀·α²',
          'pH = −log[H₃O⁺]',
          'V_a·M_a = V_b·M_b',
        ],
        solutionSteps: [
          'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺.',
          '[H₃O⁺] ≈ √(1,8×10⁻⁵ · 0,10) = √(1,8×10⁻⁶) = 1,34×10⁻³ M.',
          'Grado de disociación: α = 1,34×10⁻³ / 0,10 = 0,0134 (1,34 % < 5 %, aproximación válida).',
          'pH = −log(1,34×10⁻³) ≈ 2,87.',
          'Neutralización 1:1: n_ácido = 0,050 L · 0,10 M = 0,005 mol ⇒ V_NaOH = 0,005 / 0,20 = 0,025 L = 25 mL.',
        ],
        finalAnswer: 'pH = 2,87 · α = 1,34 % · V(NaOH) = 25 mL',
      },
      {
        id: 'ub-qui24-3',
        number: 3,
        title: 'Pila galvánica y espontaneidad redox',
        points: 2.5,
        topicTag: 'Electroquímica',
        statement:
          'Se construye una pila galvánica en condiciones estándar con electrodos de Zn en Zn²⁺ 1 M y Cu en Cu²⁺ 1 M.',
        subquestions: [
          'a) Escriba las semirreacciones de ánodo y cátodo, la reacción global y la notación de la pila (1,5 puntos).',
          'b) Calcule la fem estándar E° y ΔG° de la reacción (F = 96485 C/mol) (1 punto).',
        ],
        hint: 'La especie con mayor E° (+0,34 V) se reduce en el cátodo.',
        formulasUsed: ['E°_pila = E°_cat − E°_an', 'ΔG° = −n·F·E°'],
        solutionSteps: [
          'Cátodo (reducción, mayor E°): Cu²⁺(ac) + 2e⁻ → Cu(s).',
          'Ánodo (oxidación): Zn(s) → Zn²⁺(ac) + 2e⁻.',
          'Global: Zn(s) + Cu²⁺(ac) → Zn²⁺(ac) + Cu(s). Notación: Zn(s) | Zn²⁺(1M) || Cu²⁺(1M) | Cu(s).',
          'E° = 0,34 − (−0,76) = +1,10 V (espontánea).',
          'ΔG° = −(2)(96485)(1,10) = −212 267 J/mol ≈ −212,3 kJ/mol.',
        ],
        finalAnswer: 'E° = +1,10 V · ΔG° = −212,3 kJ/mol',
      },
      {
        id: 'ub-qui24-4',
        number: 4,
        title: 'Química orgánica: isomería y reacciones',
        points: 2.5,
        topicTag: 'Química Orgánica',
        statement:
          'Considere el compuesto orgánico A: CH₃−CH=CH₂ (propeno).',
        subquestions: [
          'a) Formule y nombre el producto mayoritario al reaccionar A con HBr (regla de Markovnikov) (1,25 puntos).',
          'b) Escriba dos isómeros de función con fórmula molecular C₃H₆O y nómbrelos (1,25 puntos).',
        ],
        hint: 'En adición de HBr a alquenos asimétricos, el H va al carbono con más hidrógenos.',
        formulasUsed: ['Regla de Markovnikov', 'Isomería aldehído ↔ cetona'],
        solutionSteps: [
          'CH₃−CH=CH₂ + HBr → CH₃−CHBr−CH₃ (2-bromopropano) como producto mayoritario vía carbocatión secundario.',
          'Para C₃H₆O, un aldehído es el propanal: CH₃−CH₂−CHO.',
          'Su isómero de función cetona es la propanona (acetona): CH₃−CO−CH₃.',
        ],
        finalAnswer: 'a) 2-bromopropano · b) Propanal y propanona (acetona)',
      },
    ],
  },
  {
    id: 'pau-upm-tec-2023',
    stage: 'bachillerato',
    subjectId: 'ingenieria',
    subjectLabel: 'Tecnología e Ingeniería II',
    title: 'EvAU Tecnología e Ingeniería II — Convocatoria Extraordinaria',
    institution: 'Universidad Politécnica de Madrid (UPM)',
    institutionShort: 'UPM',
    callLabel: 'Convocatoria Extraordinaria (Julio)',
    year: 2023,
    durationMin: 90,
    difficulty: 'Alto',
    instructions:
      'Resuelva los 4 bloques técnicos indicando claramente las unidades del SI en cada paso.',
    sourceReference: 'Modelo tipo EvAU Madrid — Escuela Técnica Superior UPM',
    exercises: [
      {
        id: 'upm-tec23-1',
        number: 1,
        title: 'Ensayo de tracción en probeta de acero',
        points: 2.5,
        topicTag: 'Materiales',
        statement:
          'Una probeta cilíndrica de acero de sección S₀ = 100 mm² y longitud inicial L₀ = 50 mm soporta en régimen elástico una carga F = 21 kN alargándose ΔL = 0,05 mm.',
        subquestions: [
          'a) Calcule la tensión unitaria σ en MPa y la deformación ε (1,25 puntos).',
          'b) Determine el módulo de Young E en GPa (1,25 puntos).',
        ],
        hint: 'Recuerde que 1 N/mm² = 1 MPa.',
        formulasUsed: ['σ = F / S₀', 'ε = ΔL / L₀', 'E = σ / ε'],
        solutionSteps: [
          'σ = 21 000 N / 100 mm² = 210 N/mm² = 210 MPa.',
          'ε = 0,05 mm / 50 mm = 0,001 = 10⁻³ (adimensional).',
          'E = 210 MPa / 10⁻³ = 210 000 MPa = 210 GPa (valor característico del acero estructural).',
        ],
        finalAnswer: 'σ = 210 MPa · ε = 10⁻³ · E = 210 GPa',
      },
      {
        id: 'upm-tec23-2',
        number: 2,
        title: 'Máquina frigorífica y coeficiente de eficiencia (COP)',
        points: 2.5,
        topicTag: 'Termodinámica Técnica',
        statement:
          'Una cámara frigorífica mantiene su interior a T_f = −3 °C en un local a T_c = 27 °C, extrayendo 3600 kJ/h del interior con un compresor de 0,4 kW.',
        subquestions: [
          'a) Calcule el COP real y el COP máximo de Carnot (1,5 puntos).',
          'b) Determine el calor cedido al exterior cada hora (1 punto).',
        ],
        hint: 'Convierta las temperaturas a Kelvin (270 K y 300 K) y pase 3600 kJ/h a kW dividiendo por 3600 s/h.',
        formulasUsed: [
          'COP_real = Q̇_f / Ẇ',
          'COP_Carnot = T_f / (T_c − T_f)',
          'Q̇_c = Q̇_f + Ẇ',
        ],
        solutionSteps: [
          'T_f = 270 K ; T_c = 300 K.',
          'Potencia frigorífica: Q̇_f = 3600 kJ / 3600 s = 1,0 kW.',
          'COP_real = 1,0 / 0,4 = 2,5.',
          'COP_Carnot = 270 / (300 − 270) = 270 / 30 = 9,0.',
          'Potencia calorífica cedida: Q̇_c = 1,0 + 0,4 = 1,4 kW ⇒ en 1 h cede 5040 kJ.',
        ],
        finalAnswer: 'COP_real = 2,5 · COP_Carnot = 9,0 · Q_c = 5040 kJ/h',
      },
      {
        id: 'upm-tec23-3',
        number: 3,
        title: 'Simplificación lógica por Mapa de Karnaugh',
        points: 2.5,
        topicTag: 'Electrónica Digital',
        statement:
          'Un sistema de seguridad industrial de 3 sensores (A, B, C) activa la alarma F = 1 para los minitérminos m(1, 3, 5, 7) y m(6).',
        subquestions: [
          'a) Construya la tabla de verdad y el mapa de Karnaugh (1 punto).',
          'b) Obtenga la función lógica mínima F en suma de productos (1,5 puntos).',
        ],
        hint: 'Los minitérminos 1, 3, 5 y 7 corresponden a todas las filas impares (C = 1).',
        formulasUsed: ['Grupo de 4 unos ⇒ elimina 2 variables', 'Grupo de 2 unos ⇒ elimina 1 variable'],
        solutionSteps: [
          'Minitérminos 1(001), 3(011), 5(101), 7(111) forman un bloque de 4 donde siempre vale C = 1 ⇒ término C.',
          'El minitérmino 6(110) se agrupa con 7(111) formando un par donde A = 1 y B = 1 ⇒ término A·B.',
          'Función simplificada: F(A, B, C) = C + A·B (solo requiere 1 puerta AND y 1 puerta OR).',
        ],
        finalAnswer: 'F(A, B, C) = C + A·B',
      },
      {
        id: 'upm-tec23-4',
        number: 4,
        title: 'Diagrama de bloques y control en lazo cerrado',
        points: 2.5,
        topicTag: 'Control Automático',
        statement:
          'Un sistema de control de velocidad tiene planta G(s) = 4 / (s + 2) y realimentación negativa con sensor H(s) = 0,5.',
        subquestions: [
          'a) Obtenga la función de transferencia en lazo cerrado M(s) = Y(s)/R(s) (1,5 puntos).',
          'b) Analice su estabilidad y calcule la ganancia estática M(0) (1 punto).',
        ],
        hint: 'Aplique la fórmula de realimentación negativa M(s) = G(s) / [1 + G(s)H(s)].',
        formulasUsed: ['M(s) = G / (1 + G·H)', 'Estabilidad: polos con Re(s) < 0'],
        solutionSteps: [
          'G(s)·H(s) = [4/(s+2)]·0,5 = 2/(s+2).',
          'M(s) = [4/(s+2)] / [1 + 2/(s+2)] = 4 / (s + 4).',
          'Polo único en s = −4 < 0 (semiplano izquierdo) ⇒ sistema asintóticamente estable.',
          'Ganancia estática: M(0) = 4 / 4 = 1.',
        ],
        finalAnswer: 'M(s) = 4 / (s + 4) · Estable (polo s = −4) · M(0) = 1',
      },
    ],
  },
  {
    id: 'pau-ugr-mat-2023',
    stage: 'bachillerato',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas II',
    title: 'PEvAU Matemáticas II — Convocatoria Extraordinaria',
    institution: 'Universidad de Granada (UGR / Distrito Único Andaluz)',
    institutionShort: 'UGR',
    callLabel: 'Convocatoria Extraordinaria (Julio)',
    year: 2023,
    durationMin: 90,
    difficulty: 'Alto',
    instructions: 'Responda a los 4 ejercicios detallando los teoremas aplicados.',
    sourceReference: 'Modelo PEvAU Andalucía (UGR)',
    exercises: [
      {
        id: 'ugr-mat23-1',
        number: 1,
        title: 'Límite por L’Hôpital y continuidad',
        points: 2.5,
        topicTag: 'Límites y Continuidad',
        statement:
          'Sea f(x) = (eˣ − e⁻ˣ − 2x) / x³ para x ≠ 0 y f(0) = k.',
        subquestions: [
          'a) Determine el valor de k para que f sea continua en x = 0 (2,5 puntos).',
        ],
        hint: 'Aplique la regla de L’Hôpital tres veces consecutivas verificando en cada paso la indeterminación 0/0.',
        formulasUsed: ['lim(x→0) f(x) = f(0)', 'Regla de L’Hôpital'],
        solutionSteps: [
          'Indeterminación 0/0. 1ª L’Hôpital: lim (eˣ + e⁻ˣ − 2) / (3x²) (sigue 0/0).',
          '2ª L’Hôpital: lim (eˣ − e⁻ˣ) / (6x) (sigue 0/0).',
          '3ª L’Hôpital: lim (eˣ + e⁻ˣ) / 6 = (1 + 1) / 6 = 2/6 = 1/3.',
          'Para continuidad en x = 0 debe ser k = 1/3.',
        ],
        finalAnswer: 'k = 1/3',
      },
      {
        id: 'ugr-mat23-2',
        number: 2,
        title: 'Ecuación matricial y matriz inversa',
        points: 2.5,
        topicTag: 'Matrices',
        statement:
          'Dadas A = [[2, 1], [1, 1]] y B = [[3, 0], [1, 2]], resuelva la ecuación matricial A·X + B = 2·I.',
        subquestions: [
          'a) Compruebe que A es invertible y calcule A⁻¹ (1,25 puntos).',
          'b) Despeje X y obtenga sus elementos (1,25 puntos).',
        ],
        hint: 'Multiplique por la izquierda por A⁻¹: X = A⁻¹·(2I − B).',
        formulasUsed: ['A⁻¹ = (1/det A)·adj(A)ᵀ', 'X = A⁻¹·(2I − B)'],
        solutionSteps: [
          'det(A) = 2·1 − 1·1 = 1 ≠ 0 ⇒ existe A⁻¹ = [[1, −1], [−1, 2]].',
          '2I − B = [[2,0],[0,2]] − [[3,0],[1,2]] = [[−1, 0], [−1, 0]].',
          'X = [[1, −1], [−1, 2]] · [[−1, 0], [−1, 0]] = [[0, 0], [−1, 0]].',
        ],
        finalAnswer: 'A⁻¹ = [[1, −1], [−1, 2]] · X = [[0, 0], [−1, 0]]',
      },
      {
        id: 'ugr-mat23-3',
        number: 3,
        title: 'Integración por partes',
        points: 2.5,
        topicTag: 'Integrales',
        statement: 'Calcule la integral definida I = ∫₁ᵉ x · ln(x) dx.',
        subquestions: [
          'a) Halle una primitiva mediante integración por partes (1,5 puntos).',
          'b) Evalúe entre x = 1 y x = e (1 punto).',
        ],
        hint: 'Elija u = ln(x) y dv = x dx (regla ALPES).',
        formulasUsed: ['∫ u dv = u·v − ∫ v du'],
        solutionSteps: [
          'u = ln(x) ⇒ du = (1/x)dx ; dv = x dx ⇒ v = x²/2.',
          '∫ x ln(x) dx = (x²/2)ln(x) − ∫ (x/2) dx = (x²/2)ln(x) − x²/4.',
          'En x = e: e²/2 − e²/4 = e²/4. En x = 1: 0 − 1/4 = −1/4.',
          'I = e²/4 − (−1/4) = (e² + 1) / 4 ≈ 2,097.',
        ],
        finalAnswer: 'I = (e² + 1) / 4 ≈ 2,097',
      },
      {
        id: 'ugr-mat23-4',
        number: 4,
        title: 'Probabilidad total y Teorema de Bayes',
        points: 2.5,
        topicTag: 'Probabilidad',
        statement:
          'Una fábrica tiene dos líneas A (60 % producción, 2 % defectuosos) y B (40 % producción, 5 % defectuosos).',
        subquestions: [
          'a) Probabilidad de que una pieza elegida al azar sea defectuosa (1,25 puntos).',
          'b) Si resultó defectuosa, ¿cuál es la probabilidad de que proceda de la línea B? (1,25 puntos).',
        ],
        hint: 'Dibuje el árbol de probabilidad y aplique Probabilidad Total y luego Bayes.',
        formulasUsed: ['P(D) = P(A)P(D|A) + P(B)P(D|B)', 'P(B|D) = P(B)P(D|B)/P(D)'],
        solutionSteps: [
          'P(D) = 0,60·0,02 + 0,40·0,05 = 0,012 + 0,020 = 0,032 (3,2 %).',
          'P(B|D) = 0,020 / 0,032 = 20 / 32 = 5/8 = 0,625 (62,5 %).',
        ],
        finalAnswer: 'a) P(D) = 0,032 (3,2 %) · b) P(B|D) = 0,625 (62,5 %)',
      },
    ],
  },
  {
    id: 'uni-mit-calc1-2024',
    stage: 'universidad',
    subjectId: 'matematicas',
    subjectLabel: 'Cálculo I (18.01)',
    title: 'Final Exam — Single Variable Calculus (18.01)',
    institution: 'MIT OpenCourseWare',
    institutionShort: 'MIT OCW',
    callLabel: 'Examen Final de Grado',
    year: 2024,
    durationMin: 120,
    difficulty: 'Exigente',
    instructions:
      'Examen universitario completo de Cálculo en una variable basado en el temario MIT OCW 18.01 (adaptado al español). Justifique cada paso.',
    sourceReference: 'MIT OpenCourseWare — 18.01 Single Variable Calculus',
    exercises: [
      {
        id: 'mit-c1-1',
        number: 1,
        title: 'Desarrollo de Taylor y cálculo de límite',
        points: 2.5,
        topicTag: 'Series de Taylor',
        statement:
          'Obtenga el polinomio de Maclaurin de orden 4 de cos(x) y utilícelo para calcular lim(x→0) [cos(x) − 1 + x²/2] / x⁴.',
        subquestions: [
          'a) Deduzca P₄(x) de cos(x) (1 punto).',
          'b) Evalúe el límite exacto con análisis de resto O(x⁶) (1,5 puntos).',
        ],
        hint: 'Sustituya cos(x) = 1 − x²/2! + x⁴/4! + O(x⁶) directamente en el numerador.',
        formulasUsed: ['cos(x) = 1 − x²/2 + x⁴/24 + O(x⁶)'],
        solutionSteps: [
          'Derivadas en 0: cos(0)=1, −sin(0)=0, −cos(0)=−1, sin(0)=0, cos(0)=1 ⇒ P₄(x) = 1 − x²/2 + x⁴/24.',
          'Numerador: [1 − x²/2 + x⁴/24 + O(x⁶)] − 1 + x²/2 = x⁴/24 + O(x⁶).',
          'Dividiendo por x⁴ y tomando x → 0 resulta 1/24.',
        ],
        finalAnswer: 'P₄(x) = 1 − x²/2 + x⁴/24 · Límite = 1/24',
      },
      {
        id: 'mit-c1-2',
        number: 2,
        title: 'Teorema Fundamental del Cálculo y regla de la cadena',
        points: 2.5,
        topicTag: 'Cálculo Integral',
        statement: 'Sea F(x) = ∫ₓ^(x²) e^(−t²) dt para x > 0. Halle F′(x) y los puntos críticos de F en (0, ∞).',
        subquestions: [
          'a) Calcule F′(x) usando el Primer Teorema Fundamental (1,5 puntos).',
          'b) Resuelva F′(x) = 0 para x > 0 (1 punto).',
        ],
        hint: 'Divida la integral en ∫ₓ⁰ + ∫₀^(x²) y derive ambos límites aplicando la regla de la cadena.',
        formulasUsed: ['d/dx ∫_(g(x))^(h(x)) f(t)dt = f(h(x))h′(x) − f(g(x))g′(x)'],
        solutionSteps: [
          'F′(x) = e^(−(x²)²)·(2x) − e^(−x²)·(1) = 2x·e^(−x⁴) − e^(−x²).',
          'Puntos críticos en (0, ∞): 2x·e^(−x⁴) = e^(−x²) ⇒ 2x = e^(x⁴ − x²).',
          'Sea h(x) = 2x − e^(x⁴ − x²). En x → 0⁺, h(x) → −1 < 0; en x = 1, h(1) = 2 − 1 = +1 > 0; en x = 2, h(2) = 4 − e¹² < 0.',
          'Por el Teorema de Bolzano existen exactamente dos puntos críticos positivos: x₁ ≈ 0,430 (mínimo local) y x₂ ≈ 1,258 (máximo local).',
        ],
        finalAnswer: 'F′(x) = 2x·e^(−x⁴) − e^(−x²) · Puntos críticos en (0, ∞): x₁ ≈ 0,430 y x₂ ≈ 1,258',
      },
      {
        id: 'mit-c1-3',
        number: 3,
        title: 'Integral impropia y convergencia',
        points: 2.5,
        topicTag: 'Integrales Impropias',
        statement: 'Determine si converge la integral impropia I = ∫₁^∞ [ln(x) / x²] dx y, en caso afirmativo, calcule su valor exacto.',
        subquestions: [
          'a) Calcule la primitiva por integración por partes (1,5 puntos).',
          'b) Evalúe el límite cuando b → ∞ (1 punto).',
        ],
        hint: 'Elija u = ln(x) y dv = x⁻² dx.',
        formulasUsed: ['∫₁^∞ f(x)dx = lim(b→∞) ∫₁ᵇ f(x)dx'],
        solutionSteps: [
          'u = ln(x) ⇒ du = dx/x ; dv = x⁻²dx ⇒ v = −1/x.',
          'Primitiva: −ln(x)/x + ∫ x⁻²dx = −(ln x + 1)/x.',
          'Evaluando en [1, b]: [−(ln b + 1)/b] − [−1/1].',
          'Por L’Hôpital, lim(b→∞) (ln b)/b = 0 ⇒ I = 0 + 1 = 1 (convergente).',
        ],
        finalAnswer: 'Convergente · I = 1',
      },
      {
        id: 'mit-c1-4',
        number: 4,
        title: 'Radio e intervalo de convergencia de serie de potencias',
        points: 2.5,
        topicTag: 'Series de Potencias',
        statement: 'Halle el radio de convergencia R y el intervalo de convergencia de ∑(n=1..∞) [(x − 2)ⁿ / (n · 3ⁿ)].',
        subquestions: [
          'a) Aplique el criterio del cociente (D’Alembert) para hallar R (1,5 puntos).',
          'b) Analice los extremos del intervalo (1 punto).',
        ],
        hint: 'Pruebe por separado x = 5 (serie armónica) y x = −1 (serie armónica alternada).',
        formulasUsed: ['L = lim |aₙ₊₁ / aₙ| < 1'],
        solutionSteps: [
          '|aₙ₊₁/aₙ| = [|x−2|/3] · [n/(n+1)] → |x−2|/3 < 1 ⇒ |x−2| < 3 ⇒ R = 3 (intervalo abierto (−1, 5)).',
          'Extremo x = 5: ∑ 1/n (serie armónica, DIVERGE).',
          'Extremo x = −1: ∑ (−1)ⁿ / n (serie alternada de Leibniz, CONVERGE).',
        ],
        finalAnswer: 'R = 3 · Intervalo de convergencia: [−1, 5)',
      },
    ],
  },
  {
    id: 'uni-mit-linalg-2023',
    stage: 'universidad',
    subjectId: 'matematicas',
    subjectLabel: 'Álgebra Lineal (18.06)',
    title: 'Final Exam — Linear Algebra (18.06)',
    institution: 'MIT OpenCourseWare',
    institutionShort: 'MIT OCW',
    callLabel: 'Examen Final de Grado',
    year: 2023,
    durationMin: 120,
    difficulty: 'Exigente',
    instructions: 'Problemas clásicos de Álgebra Lineal (Gilbert Strang / MIT 18.06).',
    sourceReference: 'MIT OpenCourseWare — 18.06 Linear Algebra',
    exercises: [
      {
        id: 'mit-la-1',
        number: 1,
        title: 'Los cuatro subespacios fundamentales',
        points: 2.5,
        topicTag: 'Espacios Vectoriales',
        statement: 'Sea A = [[1, 2, 3], [2, 4, 6]] (matriz 2×3). Determine una base y la dimensión de Col(A) y Ker(A).',
        subquestions: [
          'a) Halle rango y base de Col(A) (1 punto).',
          'b) Halle una base de Ker(A) y compruebe el Teorema de la Dimensión (1,5 puntos).',
        ],
        hint: 'La fila 2 es el doble de la fila 1 ⇒ rango = 1 y existen 2 variables libres.',
        formulasUsed: ['dim(Col A) + dim(Ker A) = n'],
        solutionSteps: [
          'Reducción de Gauss: [[1, 2, 3], [0, 0, 0]] ⇒ 1 pivote ⇒ rg(A) = 1.',
          'Base de Col(A) = {(1, 2)ᵀ}, dim = 1.',
          'x₁ + 2x₂ + 3x₃ = 0 ⇒ x₁ = −2x₂ − 3x₃. Base de Ker(A) = {(−2, 1, 0)ᵀ, (−3, 0, 1)ᵀ}, dim = 2.',
          'Comprobación: 1 + 2 = 3 = nº de columnas.',
        ],
        finalAnswer: 'rg(A) = 1 · dim(Ker A) = 2 · Base Ker = {(−2,1,0), (−3,0,1)}',
      },
      {
        id: 'mit-la-2',
        number: 2,
        title: 'Regresión por mínimos cuadrados',
        points: 2.5,
        topicTag: 'Ortogonalidad',
        statement: 'Ajuste la mejor recta y = C + D·t por mínimos cuadrados a los puntos (0, 1), (1, 1) y (2, 4).',
        subquestions: [
          'a) Plantee las ecuaciones normales AᵀA x̂ = Aᵀb (1,25 puntos).',
          'b) Resuelva para C y D (1,25 puntos).',
        ],
        hint: 'A = [[1,0],[1,1],[1,2]] y b = [1, 1, 4]ᵀ.',
        formulasUsed: ['Aᵀ A x̂ = Aᵀ b'],
        solutionSteps: [
          'AᵀA = [[3, 3], [3, 5]] ; Aᵀb = [6, 9]ᵀ.',
          'Sistema: 3C + 3D = 6 ⇒ C + D = 2 ; 3C + 5D = 9.',
          'Restando 3(C+D)=6 de 3C+5D=9 queda 2D = 3 ⇒ D = 1,5 ; C = 0,5.',
        ],
        finalAnswer: 'Recta óptima: y = 0,5 + 1,5·t',
      },
      {
        id: 'mit-la-3',
        number: 3,
        title: 'Diagonalización y potencia Aⁿ',
        points: 2.5,
        topicTag: 'Autovalores',
        statement: 'Diagonalice la matriz de Markov A = [[0,8 , 0,3], [0,2 , 0,7]] y halle lim(k→∞) Aᵏ.',
        subquestions: [
          'a) Calcule autovalores y autovectores (1,5 puntos).',
          'b) Determine el estado estacionario al iterar k → ∞ (1 punto).',
        ],
        hint: 'En toda matriz de Markov por columnas, λ₁ = 1 es siempre autovalor y tr(A) = λ₁ + λ₂.',
        formulasUsed: ['tr(A) = λ₁ + λ₂', 'Aᵏ = P Dᵏ P⁻¹'],
        solutionSteps: [
          'Columnas suman 1 ⇒ λ₁ = 1. Traza = 1,5 ⇒ λ₂ = 0,5.',
          'Autovector λ₁ = 1: (−0,2)x + 0,3y = 0 ⇒ v₁ = (3, 2)ᵀ (normalizado de probabilidad: (0,6, 0,4)ᵀ).',
          'Como λ₂ = 0,5 ⇒ 0,5ᵏ → 0 cuando k → ∞, todas las columnas de A^∞ convergen al estado estacionario.',
        ],
        finalAnswer: 'λ₁ = 1, λ₂ = 0,5 · A^∞ = [[0,6 , 0,6], [0,4 , 0,4]]',
      },
      {
        id: 'mit-la-4',
        number: 4,
        title: 'Valores singulares (SVD) de una matriz',
        points: 2.5,
        topicTag: 'SVD y Teorema Espectral',
        statement: 'Calcule los valores singulares σ₁, σ₂ de A = [[3, 0], [0, −4]].',
        subquestions: [
          'a) Forme AᵀA y calcule sus autovalores (1,25 puntos).',
          'b) Ordene los valores singulares σ₁ ≥ σ₂ ≥ 0 (1,25 puntos).',
        ],
        hint: 'Los valores singulares son siempre NO negativos: σᵢ = √λᵢ(AᵀA).',
        formulasUsed: ['σᵢ = √λᵢ(AᵀA)'],
        solutionSteps: [
          'AᵀA = [[9, 0], [0, 16]] ⇒ autovalores 16 y 9.',
          'Valores singulares ordenados: σ₁ = √16 = 4, σ₂ = √9 = 3.',
        ],
        finalAnswer: 'σ₁ = 4, σ₂ = 3 (aunque un autovalor de A era −4)',
      },
    ],
  },
  {
    id: 'uni-upm-em-2024',
    stage: 'universidad',
    subjectId: 'fisica',
    subjectLabel: 'Electromagnetismo',
    title: 'Examen Final — Física II (Electromagnetismo y Ondas)',
    institution: 'Universidad Politécnica de Madrid (UPM)',
    institutionShort: 'UPM',
    callLabel: 'Convocatoria Ordinaria (Grado Ingeniería)',
    year: 2024,
    durationMin: 120,
    difficulty: 'Exigente',
    instructions: 'Examen tipo de 1º/2º curso de Grado en Ingeniería Industrial / Telecomunicación (UPM).',
    sourceReference: 'UPM OpenCourseWare — Física II',
    exercises: [
      {
        id: 'upm-em24-1',
        number: 1,
        title: 'Ley de Gauss en esfera aislante cargada',
        points: 2.5,
        topicTag: 'Electrostática',
        statement:
          'Una esfera maciza aislante de radio R tiene densidad volumétrica uniforme ρ. Determine E(r) para r < R y r > R.',
        subquestions: [
          'a) Aplique la Ley de Gauss en el interior (r < R) (1,25 puntos).',
          'b) Obtenga el campo exterior (r > R) y compruebe continuidad en r = R (1,25 puntos).',
        ],
        hint: 'Para r < R, la carga encerrada es solo la fracción Q_enc = ρ · (4/3)πr³.',
        formulasUsed: ['∯ E·dS = Q_enc / ε₀'],
        solutionSteps: [
          'Interior (r < R): E·(4πr²) = [ρ·(4/3)πr³] / ε₀ ⇒ E(r) = ρ·r / (3ε₀) (crece linealmente).',
          'Exterior (r > R): Q_total = ρ·(4/3)πR³ ⇒ E(r) = ρR³ / (3ε₀r²) = Q_total / (4πε₀r²).',
          'En r = R ambas expresiones dan ρR / (3ε₀) ⇒ continuo.',
        ],
        finalAnswer: 'r < R: E = ρr/(3ε₀) · r > R: E = ρR³/(3ε₀r²)',
      },
      {
        id: 'upm-em24-2',
        number: 2,
        title: 'Ley de Ampère en cable coaxial',
        points: 2.5,
        topicTag: 'Magnetostática',
        statement:
          'Un cable coaxial lleva corriente I por el conductor interno (radio a) y retorna −I por la malla externa (radio b > a). Halle B(r) para a < r < b y r > b.',
        subquestions: [
          'a) Calcule B en la región dieléctrica entre conductores (1,25 puntos).',
          'b) Calcule B en el exterior del cable coaxial r > b (1,25 puntos).',
        ],
        hint: 'Aplique ∮ B·dl = μ₀·I_enc en circunferencias centradas en el eje.',
        formulasUsed: ['B·(2πr) = μ₀·I_enc'],
        solutionSteps: [
          'Para a < r < b: I_enc = I ⇒ B(r) = μ₀I / (2πr).',
          'Para r > b: I_enc = I − I = 0 ⇒ B(r) = 0 (el cable coaxial confina totalmente el campo magnético, evitando interferencias).',
        ],
        finalAnswer: 'a < r < b: B = μ₀I/(2πr) · r > b: B = 0',
      },
      {
        id: 'upm-em24-3',
        number: 3,
        title: 'Inducción electromagnética en barra deslizante',
        points: 2.5,
        topicTag: 'Ley de Faraday',
        statement:
          'Una barra metálica de longitud L = 0,5 m desliza a v = 4 m/s sobre raíles conductores con R = 2 Ω en un campo perpendicular B = 0,8 T.',
        subquestions: [
          'a) Calcule la fem inducida y la corriente I (1,25 puntos).',
          'b) Calcule la fuerza externa necesaria para mantener velocidad constante (1,25 puntos).',
        ],
        hint: 'ε = B·L·v y la fuerza magnética frenadora es F = I·L·B.',
        formulasUsed: ['ε = B·L·v', 'I = ε / R', 'F = I·L·B'],
        solutionSteps: [
          'ε = 0,8 · 0,5 · 4 = 1,6 V.',
          'I = 1,6 / 2 = 0,8 A.',
          'F = I·L·B = 0,8 · 0,5 · 0,8 = 0,32 N (potencia mecánica F·v = 1,28 W = I²R potencia disipada).',
        ],
        finalAnswer: 'ε = 1,6 V · I = 0,8 A · F_ext = 0,32 N',
      },
      {
        id: 'upm-em24-4',
        number: 4,
        title: 'Onda electromagnética plana y vector de Poynting',
        points: 2.5,
        topicTag: 'Ecuaciones de Maxwell',
        statement:
          'Una onda EM plana en el vacío tiene E(x,t) = 600·cos(kx − ωt) ĵ (V/m).',
        subquestions: [
          'a) Halle la amplitud y dirección del campo magnético B (1,25 puntos).',
          'b) Calcule la intensidad media I = ⟨S⟩ (μ₀ = 4π×10⁻⁷) (1,25 puntos).',
        ],
        hint: 'E₀ = c·B₀ y la dirección de propagación es E × B = +î.',
        formulasUsed: ['B₀ = E₀ / c', 'I = E₀² / (2μ₀c)'],
        solutionSteps: [
          'B₀ = 600 / (3×10⁸) = 2×10⁻⁶ T = 2 μT.',
          'Como propagación es +î y E va según +ĵ, para que ĵ × k̂ = +î debe ser B según +k̂.',
          'I = 600² / (2 · 4π×10⁻⁷ · 3×10⁸) ≈ 477,5 W/m².',
        ],
        finalAnswer: 'B₀ = 2 μT (dirección +k̂) · I ≈ 477,5 W/m²',
      },
    ],
  },
  {
    id: 'uni-upm-est-2023',
    stage: 'universidad',
    subjectId: 'ingenieria',
    subjectLabel: 'Resistencia de Materiales',
    title: 'Parcial Final — Estática y Resistencia de Materiales',
    institution: 'Universidad Politécnica de Madrid (UPM)',
    institutionShort: 'UPM',
    callLabel: 'Examen Final (Grado Ingeniería Mecánica/Civil)',
    year: 2023,
    durationMin: 120,
    difficulty: 'Exigente',
    instructions: 'Dibuje siempre el diagrama de sólido libre antes de plantear ecuaciones de equilibrio.',
    sourceReference: 'UPM — Mecánica de Estructuras y Resistencia de Materiales',
    exercises: [
      {
        id: 'upm-est23-1',
        number: 1,
        title: 'Viga biapoyada con carga uniforme',
        points: 2.5,
        topicTag: 'Diagramas V y M',
        statement:
          'Una viga biapoyada de luz L = 6 m soporta una carga repartida uniforme q = 8 kN/m.',
        subquestions: [
          'a) Calcule las reacciones en los apoyos A y B (1 punto).',
          'b) Determine las expresiones de V(x), M(x) y el momento flector máximo (1,5 puntos).',
        ],
        hint: 'Carga total Q = q·L = 48 kN simétrica; M_max ocurre en el centro x = L/2.',
        formulasUsed: ['V(x) = R_A − qx', 'M(x) = R_A·x − ½qx²', 'M_max = qL²/8'],
        solutionSteps: [
          'Por simetría R_A = R_B = (8 · 6)/2 = 24 kN.',
          'V(x) = 24 − 8x (se anula en x = 3 m).',
          'M(x) = 24x − 4x² ⇒ M_max = M(3) = 72 − 36 = 36 kN·m (también qL²/8 = 8·36/8 = 36 kN·m).',
        ],
        finalAnswer: 'R_A = R_B = 24 kN · M_max = 36 kN·m en x = 3 m',
      },
      {
        id: 'upm-est23-2',
        number: 2,
        title: 'Dimensionamiento a flexión (Ley de Navier)',
        points: 2.5,
        topicTag: 'Flexión',
        statement:
          'La viga anterior (M_max = 36 kN·m) tiene sección rectangular de ancho b = 10 cm y canto h = 24 cm.',
        subquestions: [
          'a) Calcule el momento de inercia I_z = bh³/12 (1 punto).',
          'b) Calcule la tensión normal máxima σ_max y compruebe si cumple σ_adm = 40 MPa (1,5 puntos).',
        ],
        hint: 'Use metros (b = 0,10 m, h = 0,24 m, y_max = h/2 = 0,12 m).',
        formulasUsed: ['I_z = bh³/12', 'σ_max = M_max · (h/2) / I_z'],
        solutionSteps: [
          'I_z = 0,10 · (0,24)³ / 12 = 1,152×10⁻⁴ m⁴.',
          'σ_max = (36×10³ · 0,12) / (1,152×10⁻⁴) = 37,5×10⁶ Pa = 37,5 MPa.',
          'Como 37,5 MPa ≤ 40 MPa, la sección CUMPLE con seguridad.',
        ],
        finalAnswer: 'I_z = 1,152×10⁻⁴ m⁴ · σ_max = 37,5 MPa ≤ 40 MPa (CUMPLE)',
      },
      {
        id: 'upm-est23-3',
        number: 3,
        title: 'Torsión en eje de transmisión',
        points: 2.5,
        topicTag: 'Torsión',
        statement:
          'Un eje macizo circular de diámetro d = 40 mm transmite un par torsor T = 500 N·m.',
        subquestions: [
          'a) Calcule el momento polar de inercia J = πd⁴/32 (1 punto).',
          'b) Obtenga la tensión cortante máxima τ_max en MPa (1,5 puntos).',
        ],
        hint: 'r = d/2 = 0,02 m.',
        formulasUsed: ['J = πd⁴ / 32', 'τ_max = T·r / J = 16T / (πd³)'],
        solutionSteps: [
          'J = π · (0,04)⁴ / 32 ≈ 2,513×10⁻⁷ m⁴.',
          'τ_max = (500 · 0,02) / (2,513×10⁻⁷) ≈ 39,8 MPa.',
        ],
        finalAnswer: 'J ≈ 2,51×10⁻⁷ m⁴ · τ_max ≈ 39,8 MPa',
      },
      {
        id: 'upm-est23-4',
        number: 4,
        title: 'Carga crítica de pandeo de Euler',
        points: 2.5,
        topicTag: 'Pandeo',
        statement:
          'Un pilar biarticulado de acero (E = 200 GPa) tiene L = 4 m y momento de inercia mínimo I = 2×10⁻⁶ m⁴.',
        subquestions: [
          'a) Calcule la carga crítica de Euler P_cr (1,5 puntos).',
          'b) Si el pilar se empotrara en ambos extremos (L_eff = L/2), ¿en qué factor aumentaría P_cr? (1 punto).',
        ],
        hint: 'P_cr = π²EI / (L_eff)².',
        formulasUsed: ['P_cr = π² E I / L_eff²'],
        solutionSteps: [
          'Biarticulado (L_eff = L = 4 m): P_cr = π² · (200×10⁹) · (2×10⁻⁶) / 16 ≈ 246,7 kN.',
          'Biempotrado (L_eff = L/2): dividir el denominador por 4 multiplica P_cr por 4 (≈ 987 kN).',
        ],
        finalAnswer: 'P_cr ≈ 246,7 kN · Biempotrado: ×4 (≈ 987 kN)',
      },
    ],
  },
  {
    id: 'uni-ub-qfis-2024',
    stage: 'universidad',
    subjectId: 'quimica',
    subjectLabel: 'Química Física',
    title: 'Examen Final — Termodinámica y Cinética Química',
    institution: 'Universitat de Barcelona (UB)',
    institutionShort: 'UB',
    callLabel: 'Convocatoria Ordinaria (Grado en Química)',
    year: 2024,
    durationMin: 120,
    difficulty: 'Exigente',
    instructions: 'Datos: R = 8,314 J/(mol·K), F = 96485 C/mol.',
    sourceReference: 'Facultad de Química — Universitat de Barcelona',
    exercises: [
      {
        id: 'ub-qf24-1',
        number: 1,
        title: 'Energía libre de Gibbs y constante de equilibrio',
        points: 2.5,
        topicTag: 'Termodinámica Química',
        statement:
          'Una reacción tiene ΔH° = −40,0 kJ/mol y ΔS° = −100 J/(mol·K) (supuestos constantes con T).',
        subquestions: [
          'a) Calcule ΔG° a 298 K y diga si es espontánea en condiciones estándar (1,25 puntos).',
          'b) Halle la temperatura de equilibrio T_eq a partir de la cual deja de ser espontánea (1,25 puntos).',
        ],
        hint: 'Cuide las unidades: pase ΔS° a −0,100 kJ/(mol·K).',
        formulasUsed: ['ΔG° = ΔH° − T·ΔS°', 'T_eq = ΔH° / ΔS°'],
        solutionSteps: [
          'ΔG°(298 K) = −40,0 − 298·(−0,100) = −40,0 + 29,8 = −10,2 kJ/mol < 0 ⇒ espontánea.',
          'ΔG° = 0 ⇒ T_eq = (−40,0) / (−0,100) = 400 K (126,85 °C). Por encima de 400 K ΔG° > 0.',
        ],
        finalAnswer: 'ΔG°(298 K) = −10,2 kJ/mol (espontánea) · T_eq = 400 K',
      },
      {
        id: 'ub-qf24-2',
        number: 2,
        title: 'Cinética de 1º orden y ecuación de Arrhenius',
        points: 2.5,
        topicTag: 'Cinética',
        statement:
          'La descomposición de N₂O₅ sigue cinética de primer orden con k = 3,465×10⁻⁴ s⁻¹ a 300 K.',
        subquestions: [
          'a) Calcule la vida media t₁/₂ en minutos (1,25 puntos).',
          'b) ¿Qué porcentaje de N₂O₅ queda sin reaccionar tras 100 minutos? (1,25 puntos).',
        ],
        hint: 't₁/₂ = ln(2) / k y [A]/[A]₀ = e^(−kt).',
        formulasUsed: ['t₁/₂ = ln 2 / k', '[A]/[A]₀ = (1/2)^(t / t₁/₂)'],
        solutionSteps: [
          't₁/₂ = 0,693 / (3,465×10⁻⁴) = 2000 s = 33,33 minutos.',
          '100 minutos equivalen exactamente a 3 vidas medias (100 / 33,33 = 3).',
          'Fracción restante: (1/2)³ = 1/8 = 12,5 %.',
        ],
        finalAnswer: 't₁/₂ = 33,3 min · Restante tras 100 min = 12,5 %',
      },
      {
        id: 'ub-qf24-3',
        number: 3,
        title: 'Disolución tampón (Henderson-Hasselbalch)',
        points: 2.5,
        topicTag: 'Equilibrio Ácido-Base',
        statement:
          'Se prepara 1 L de tampón con 0,30 mol de NH₃ y 0,20 mol de NH₄Cl (pK_a del NH₄⁺ = 9,25).',
        subquestions: [
          'a) Calcule el pH inicial del tampón (1,25 puntos).',
          'b) Calcule el pH tras añadir 0,05 mol de HCl sin cambio de volumen (1,25 puntos).',
        ],
        hint: 'El HCl fuerte reacciona cuantitativamente con NH₃ convirtiéndolo en NH₄⁺.',
        formulasUsed: ['pH = pK_a + log([Base]/[Ácido])'],
        solutionSteps: [
          'pH_inicial = 9,25 + log(0,30 / 0,20) = 9,25 + 0,176 = 9,43.',
          'Tras añadir 0,05 mol HCl: n(NH₃) = 0,25 mol; n(NH₄⁺) = 0,25 mol.',
          'pH_final = 9,25 + log(0,25 / 0,25) = 9,25 (solo bajó 0,18 unidades).',
        ],
        finalAnswer: 'pH_inicial = 9,43 · pH_final = 9,25',
      },
      {
        id: 'ub-qf24-4',
        number: 4,
        title: 'Ecuación de Nernst en pila de concentración',
        points: 2.5,
        topicTag: 'Electroquímica',
        statement:
          'Calcule el potencial E a 25 °C de la pila de concentración Ag | Ag⁺(0,01 M) || Ag⁺(1,0 M) | Ag.',
        subquestions: [
          'a) Indique qué semicelda actúa de cátodo y calcule E (2,5 puntos).',
        ],
        hint: 'E° = 0 V, n = 1, y el proceso espontáneo tiende a igualar concentraciones (reducción en la más concentrada).',
        formulasUsed: ['E = E° − (0,0592 / n) log([diluida]/[concentrada])'],
        solutionSteps: [
          'Cátodo: semicelda 1,0 M (se reduce Ag⁺). Ánodo: semicelda 0,01 M.',
          'Q = 0,01 / 1,0 = 10⁻² ⇒ log Q = −2.',
          'E = 0 − (0,0592 / 1)·(−2) = +0,1184 V ≈ 118 mV.',
        ],
        finalAnswer: 'Cátodo: 1,0 M · E = +0,118 V',
      },
    ],
  },
  {
    id: 'eso-mat-4-2024',
    stage: 'secundaria',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas 4º ESO',
    title: 'Evaluación Final Global — Matemáticas Académicas 4º ESO',
    institution: 'Currículo Oficial ESO (Modelo Estatal)',
    institutionShort: 'ESO Oficial',
    callLabel: 'Evaluación Final Ordinaria',
    year: 2024,
    durationMin: 60,
    difficulty: 'Estándar',
    instructions: 'Resuelva los 4 ejercicios con todos los cálculos intermedios.',
    sourceReference: 'Currículo Oficial LOMLOE 4º ESO',
    exercises: [
      {
        id: 'eso-m24-1',
        number: 1,
        title: 'Ecuaciones de 2º grado y sistemas',
        points: 2.5,
        topicTag: 'Álgebra',
        statement:
          'a) Resuelve 2x² − 7x + 3 = 0.\nb) Resuelve el sistema: 2x + y = 9 ; x − y = 3.',
        subquestions: [
          'a) Ecuación cuadrática (1,25 puntos).',
          'b) Sistema lineal 2×2 (1,25 puntos).',
        ],
        hint: 'En el sistema, suma directamente las dos ecuaciones para eliminar y.',
        formulasUsed: ['x = [−b ± √(b² − 4ac)] / (2a)'],
        solutionSteps: [
          'Δ = (−7)² − 4(2)(3) = 49 − 24 = 25 ⇒ x = (7 ± 5)/4 ⇒ x₁ = 3, x₂ = 1/2.',
          'Sumando el sistema: 3x = 12 ⇒ x = 4. Luego 4 − y = 3 ⇒ y = 1.',
        ],
        finalAnswer: 'a) x = 3 y x = 1/2 · b) x = 4, y = 1',
      },
      {
        id: 'eso-m24-2',
        number: 2,
        title: 'Trigonometría aplicada a alturas',
        points: 2.5,
        topicTag: 'Trigonometría',
        statement:
          'Desde un punto del suelo a 30 m de la base de una torre de comunicaciones se observa su cima con un ángulo de elevación de 60°.',
        subquestions: [
          'a) Calcula la altura exacta y aproximada de la torre (1,5 puntos).',
          'b) Calcula la longitud del cable tensor recto desde ese punto a la cima (1 punto).',
        ],
        hint: 'tan(60°) = √3 ≈ 1,732 y cos(60°) = 0,5.',
        formulasUsed: ['tan α = h / d', 'cos α = d / L'],
        solutionSteps: [
          'h = 30 · tan(60°) = 30√3 ≈ 51,96 m.',
          'L = 30 / cos(60°) = 30 / 0,5 = 60 m.',
        ],
        finalAnswer: 'Altura h ≈ 51,96 m · Cable L = 60 m',
      },
      {
        id: 'eso-m24-3',
        number: 3,
        title: 'Estudio de una parábola',
        points: 2.5,
        topicTag: 'Funciones',
        statement: 'Dada la función cuadrática f(x) = x² − 4x + 3:',
        subquestions: [
          'a) Halla las coordenadas de su vértice e indica si es máximo o mínimo (1,25 puntos).',
          'b) Halla los puntos de corte con los ejes X e Y (1,25 puntos).',
        ],
        hint: 'x_v = −b/(2a) y como a = 1 > 0 la parábola abre hacia arriba.',
        formulasUsed: ['x_v = −b/(2a)'],
        solutionSteps: [
          'x_v = 4/2 = 2; y_v = 4 − 8 + 3 = −1 ⇒ Vértice (2, −1), mínimo absoluto.',
          'Corte Y: (0, 3). Corte X: x² − 4x + 3 = 0 ⇒ (1, 0) y (3, 0).',
        ],
        finalAnswer: 'Vértice (2, −1) mínimo · Cortes: (0,3), (1,0), (3,0)',
      },
      {
        id: 'eso-m24-4',
        number: 4,
        title: 'Probabilidad compuesta sin reemplazamiento',
        points: 2.5,
        topicTag: 'Probabilidad',
        statement: 'Una urna contiene 3 bolas rojas y 5 azules. Se extraen 2 bolas seguidas sin devolución.',
        subquestions: [
          'a) Probabilidad de que ambas sean rojas (1,25 puntos).',
          'b) Probabilidad de que sean de distinto color (1,25 puntos).',
        ],
        hint: 'Tras sacar la primera bola quedan 7 bolas en la urna.',
        formulasUsed: ['P(A ∩ B) = P(A)·P(B|A)'],
        solutionSteps: [
          'P(RR) = (3/8)·(2/7) = 6/56 = 3/28 ≈ 10,7 %.',
          'P(RA) + P(AR) = (3/8)(5/7) + (5/8)(3/7) = 30/56 = 15/28 ≈ 53,6 %.',
        ],
        finalAnswer: 'a) 3/28 (10,7 %) · b) 15/28 (53,6 %)',
      },
    ],
  },
  {
    id: 'eso-fq-4-2024',
    stage: 'secundaria',
    subjectId: 'fisica',
    subjectLabel: 'Física y Química 4º ESO',
    title: 'Evaluación Final Global — Física y Química 4º ESO',
    institution: 'Currículo Oficial ESO (Modelo Estatal)',
    institutionShort: 'ESO Oficial',
    callLabel: 'Evaluación Final Ordinaria',
    year: 2024,
    durationMin: 60,
    difficulty: 'Estándar',
    instructions: 'Use g = 9,8 m/s². Exprese todas las respuestas en el Sistema Internacional.',
    sourceReference: 'Currículo Oficial LOMLOE 4º ESO',
    exercises: [
      {
        id: 'eso-fq24-1',
        number: 1,
        title: 'Frenado de un vehículo (MRUA)',
        points: 2.5,
        topicTag: 'Cinemática',
        statement:
          'Un automóvil circula a 72 km/h y frena con aceleración constante a = −4 m/s² hasta detenerse.',
        subquestions: [
          'a) ¿Cuánto tiempo tarda en detenerse? (1,25 puntos).',
          'b) ¿Qué distancia recorre durante la frenada? (1,25 puntos).',
        ],
        hint: 'Primero pasa 72 km/h a m/s dividiendo por 3,6.',
        formulasUsed: ['v = v₀ + a·t', 'Δx = v₀t + ½at²'],
        solutionSteps: [
          'v₀ = 72 / 3,6 = 20 m/s ; v_f = 0.',
          '0 = 20 − 4t ⇒ t = 5 s.',
          'Δx = 20·5 + ½(−4)(5²) = 100 − 50 = 50 m.',
        ],
        finalAnswer: 't = 5 s · Distancia de frenado = 50 m',
      },
      {
        id: 'eso-fq24-2',
        number: 2,
        title: '2ª Ley de Newton con rozamiento',
        points: 2.5,
        topicTag: 'Dinámica',
        statement:
          'Se arrastra horizontalmente una caja de 20 kg aplicando F = 100 N sobre un suelo con μ = 0,2.',
        subquestions: [
          'a) Calcula la fuerza de rozamiento F_r (1,25 puntos).',
          'b) Calcula la aceleración de la caja (1,25 puntos).',
        ],
        hint: 'En plano horizontal sin fuerzas inclinadas, N = m·g.',
        formulasUsed: ['F_r = μ·m·g', 'F − F_r = m·a'],
        solutionSteps: [
          'N = 20 · 9,8 = 196 N ⇒ F_r = 0,2 · 196 = 39,2 N.',
          'a = (100 − 39,2) / 20 = 60,8 / 20 = 3,04 m/s².',
        ],
        finalAnswer: 'F_r = 39,2 N · a = 3,04 m/s²',
      },
      {
        id: 'eso-fq24-3',
        number: 3,
        title: 'Circuito mixto y Ley de Ohm',
        points: 2.5,
        topicTag: 'Electricidad',
        statement:
          'Una batería de 12 V alimenta una resistencia R₁ = 4 Ω en serie con un bloque paralelo de R₂ = 6 Ω y R₃ = 3 Ω.',
        subquestions: [
          'a) Calcula la resistencia equivalente total del circuito (1,25 puntos).',
          'b) Calcula la corriente total I y la potencia entregada por la batería (1,25 puntos).',
        ],
        hint: 'Resuelve primero el paralelo 6 Ω ‖ 3 Ω y suma el resultado a R₁.',
        formulasUsed: ['1/R_p = 1/R₂ + 1/R₃', 'I = V / R_eq', 'P = V·I'],
        solutionSteps: [
          '1/R_p = 1/6 + 1/3 = 3/6 ⇒ R_p = 2 Ω.',
          'R_eq = 4 + 2 = 6 Ω.',
          'I = 12 / 6 = 2 A ; P = 12 · 2 = 24 W.',
        ],
        finalAnswer: 'R_eq = 6 Ω · I = 2 A · P = 24 W',
      },
      {
        id: 'eso-fq24-4',
        number: 4,
        title: 'Estequiometría de combustión del metano',
        points: 2.5,
        topicTag: 'Química / Estequiometría',
        statement:
          'En la combustión completa de 32 g de metano CH₄ (M = 16 g/mol) con oxígeno en exceso:\n  CH₄ + 2 O₂ → CO₂ + 2 H₂O',
        subquestions: [
          'a) ¿Cuántos moles de CH₄ reaccionan? (1 punto).',
          'b) ¿Cuántos gramos de agua H₂O (M = 18 g/mol) se producen? (1,5 puntos).',
        ],
        hint: 'Por cada 1 mol de CH₄ se forman 2 moles de H₂O.',
        formulasUsed: ['n = m / M'],
        solutionSteps: [
          'n(CH₄) = 32 / 16 = 2 moles.',
          'Proporción 1:2 ⇒ n(H₂O) = 4 moles.',
          'm(H₂O) = 4 · 18 = 72 g de agua.',
        ],
        finalAnswer: 'a) 2 mol CH₄ · b) 72 g de H₂O',
      },
    ],
  },
  {
    id: 'pau-ucm-fis-2023',
    stage: 'bachillerato',
    subjectId: 'fisica',
    subjectLabel: 'Física',
    title: 'EvAU Física — Convocatoria Ordinaria',
    institution: 'Universidad Complutense de Madrid (UCM)',
    institutionShort: 'UCM',
    callLabel: 'Convocatoria Ordinaria (Junio)',
    year: 2023,
    durationMin: 90,
    difficulty: 'Alto',
    instructions: 'Resuelva los 4 problemas de bloques de Ondas, Inducción, Gravitación y Óptica.',
    sourceReference: 'Modelo tipo EvAU Madrid (UCM)',
    exercises: [
      {
        id: 'ucm-fis23-1',
        number: 1,
        title: 'Onda armónica viajera en una cuerda',
        points: 2.5,
        topicTag: 'Ondas',
        statement:
          'Una onda transversal sigue la ecuación y(x,t) = 0,04 · sin(10π·t − 2π·x) en unidades del SI.',
        subquestions: [
          'a) Determine amplitud, frecuencia, longitud de onda y velocidad de propagación (1,5 puntos).',
          'b) Calcule la velocidad máxima de vibración de un punto de la cuerda (1 punto).',
        ],
        hint: 'Compare directamente con A·sin(ωt − kx) donde ω = 2πf y k = 2π/λ.',
        formulasUsed: ['f = ω/(2π)', 'λ = 2π/k', 'v = λ·f', 'v_y,max = A·ω'],
        solutionSteps: [
          'A = 0,04 m; ω = 10π rad/s ⇒ f = 5 Hz.',
          'k = 2π rad/m ⇒ λ = 1 m; v = λ·f = 5 m/s (sentido +X).',
          'v_y,max = A·ω = 0,04 · 10π ≈ 1,26 m/s.',
        ],
        finalAnswer: 'A = 0,04 m · f = 5 Hz · λ = 1 m · v = 5 m/s · v_y,max ≈ 1,26 m/s',
      },
      {
        id: 'ucm-fis23-2',
        number: 2,
        title: 'Ley de Faraday en espira rotatoria',
        points: 2.5,
        topicTag: 'Inducción Electromagnética',
        statement:
          'Una bobina de N = 50 espiras y área S = 0,02 m² gira a ω = 100 rad/s en un campo B = 0,4 T.',
        subquestions: [
          'a) Exprese el flujo magnético Φ(t) y la fem inducida ε(t) (1,5 puntos).',
          'b) Calcule la fem máxima generada (1 punto).',
        ],
        hint: 'Φ(t) = N·B·S·cos(ωt) y ε(t) = −dΦ/dt.',
        formulasUsed: ['ε(t) = N·B·S·ω·sin(ωt)', 'ε_max = N·B·S·ω'],
        solutionSteps: [
          'Φ(t) = 50 · 0,4 · 0,02 · cos(100t) = 0,4 · cos(100t) Wb.',
          'ε(t) = −dΦ/dt = 40 · sin(100t) V ⇒ ε_max = 40 V.',
        ],
        finalAnswer: 'ε(t) = 40·sin(100t) V · ε_max = 40 V',
      },
      {
        id: 'ucm-fis23-3',
        number: 3,
        title: 'Velocidad de escape en Marte',
        points: 2.5,
        topicTag: 'Gravitación',
        statement:
          'Marte tiene masa M = 6,42×10²³ kg y radio R = 3390 km.',
        subquestions: [
          'a) Calcule la aceleración gravitatoria g en la superficie de Marte (1,25 puntos).',
          'b) Determine la velocidad de escape desde la superficie marciana (1,25 puntos).',
        ],
        hint: 'v_esc = √(2GM/R) = √(2gR).',
        formulasUsed: ['g = GM/R²', 'v_esc = √(2GM/R)'],
        solutionSteps: [
          'g = (6,67×10⁻¹¹ · 6,42×10²³) / (3,39×10⁶)² = 3,726 m/s² ≈ 3,73 m/s².',
          'v_esc = √(2GM/R) = √[(2 · 6,67×10⁻¹¹ · 6,42×10²³) / (3,39×10⁶)] ≈ 5026 m/s ≈ 5,03 km/s.',
        ],
        finalAnswer: 'g_Marte ≈ 3,73 m/s² · v_esc ≈ 5,03 km/s',
      },
      {
        id: 'ucm-fis23-4',
        number: 4,
        title: 'Ángulo límite en fibra óptica',
        points: 2.5,
        topicTag: 'Óptica Ondulatoria',
        statement:
          'Una fibra óptica tiene núcleo de índice n₁ = 1,52 y revestimiento n₂ = 1,44.',
        subquestions: [
          'a) Calcule el ángulo límite de reflexión total interna (1,5 puntos).',
          'b) Calcule la velocidad de la luz dentro del núcleo (1 punto).',
        ],
        hint: 'sin(θ_L) = n₂ / n₁.',
        formulasUsed: ['sin θ_L = n₂ / n₁', 'v = c / n₁'],
        solutionSteps: [
          'sin θ_L = 1,44 / 1,52 ≈ 0,9474 ⇒ θ_L ≈ 71,3°.',
          'v = 3×10⁸ / 1,52 ≈ 1,97×10⁸ m/s.',
        ],
        finalAnswer: 'θ_L ≈ 71,3° · v_núcleo ≈ 1,97×10⁸ m/s',
      },
    ],
  },
];

export const OFFICIAL_EXAM_REPOSITORIES: OfficialExamRepository[] = [
  {
    id: 'repo-ucm',
    title: 'Archivo Oficial EvAU / PAU Madrid',
    institution: 'Universidad Complutense de Madrid (UCM)',
    stageLabel: 'Bachillerato / PAU',
    description: 'Enunciados oficiales, criterios de corrección y modelos orientativos de todas las convocatorias de Madrid.',
    url: 'https://www.ucm.es/modelos-de-examen-y-criterios-generales-de-correccion',
  },
  {
    id: 'repo-ugr',
    title: 'Distrito Único Andaluz — PEvAU',
    institution: 'Universidad de Granada / Junta de Andalucía',
    stageLabel: 'Bachillerato / PAU',
    description: 'Repositorio histórico público con exámenes y orientaciones oficiales de Física, Matemáticas y Química.',
    url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_examenes_anteriores.php',
  },
  {
    id: 'repo-cat',
    title: 'Exàmens i Pautes de Correcció PAU',
    institution: 'Generalitat de Catalunya / UB',
    stageLabel: 'Bachillerato / PAU',
    description: 'Colección oficial completa de pruebas PAU con soluciones oficiales descargables en PDF.',
    url: 'https://universitats.gencat.cat/ca/pau/que-son-les-pau/examens-i-informacio-de-les-materies/',
  },
  {
    id: 'repo-upm',
    title: 'UPM OpenCourseWare (OCW)',
    institution: 'Universidad Politécnica de Madrid',
    stageLabel: 'Universidad / Ingeniería',
    description: 'Asignaturas abiertas de grado en Ingeniería con problemas resueltos y exámenes finales universitarios.',
    url: 'https://ocw.upm.es/',
  },
  {
    id: 'repo-mit',
    title: 'MIT OpenCourseWare Exams Archive',
    institution: 'Massachusetts Institute of Technology',
    stageLabel: 'Universidad / STEM',
    description: 'Exámenes parciales y finales con soluciones de 18.01, 18.06, 8.01, 8.02 y grados de ingeniería.',
    url: 'https://ocw.mit.edu/',
  },
  {
    id: 'repo-isaac',
    title: 'Isaac Physics (University of Cambridge)',
    institution: 'University of Cambridge',
    stageLabel: 'Bachillerato & Universidad',
    description: 'Banco gratuito de problemas avanzados de Física, Matemáticas y Química con pistas graduales.',
    url: 'https://isaacphysics.org/',
  },
];

export function getOfficialExams(lang: 'es' | 'en' = 'es'): OfficialExam[] {
  if (lang !== 'en') return OFFICIAL_EXAMS;
  return OFFICIAL_EXAMS.map((exam) => {
    const tr = OFFICIAL_EXAMS_EN[exam.id];
    if (!tr) return exam;
    return {
      ...exam,
      subjectLabel: tr.subjectLabel,
      title: tr.title,
      institution: tr.institution,
      institutionShort: tr.institutionShort ?? exam.institutionShort,
      callLabel: tr.callLabel,
      instructions: tr.instructions,
      sourceReference: tr.sourceReference,
      exercises: exam.exercises.map((ex) => {
        const exTr = tr.exercises[ex.id];
        if (!exTr) return ex;
        return {
          ...ex,
          title: exTr.title,
          topicTag: exTr.topicTag,
          statement: exTr.statement,
          subquestions: exTr.subquestions,
          hint: exTr.hint,
          formulasUsed: exTr.formulasUsed ?? ex.formulasUsed,
          solutionSteps: exTr.solutionSteps,
          finalAnswer: exTr.finalAnswer,
        };
      }),
    };
  });
}

export function getOfficialExamRepositories(lang: 'es' | 'en' = 'es'): OfficialExamRepository[] {
  if (lang !== 'en') return OFFICIAL_EXAM_REPOSITORIES;
  return OFFICIAL_EXAM_REPOSITORIES.map((repo) => {
    const tr = OFFICIAL_EXAM_REPOSITORIES_EN[repo.id];
    if (!tr) return repo;
    return {
      ...repo,
      title: tr.title,
      institution: tr.institution,
      stageLabel: tr.stageLabel,
      description: tr.description,
    };
  });
}

export function getExamFilterOptions(exams: OfficialExam[] = OFFICIAL_EXAMS) {
  const years = Array.from(new Set(exams.map((e) => e.year))).sort((a, b) => b - a);
  const institutions = Array.from(new Set(exams.map((e) => e.institutionShort)));
  return { years, institutions };
}

export function filterExams(exams: OfficialExam[], criteria: ExamFilterCriteria): OfficialExam[] {
  const q = (criteria.query ?? '').trim().toLowerCase();
  return exams.filter((exam) => {
    if (criteria.stage !== 'all' && exam.stage !== criteria.stage) return false;
    if (criteria.subjectId !== 'all' && exam.subjectId !== criteria.subjectId) return false;
    if (criteria.year !== 'all' && exam.year !== criteria.year) return false;
    if (
      criteria.institution !== 'all' &&
      exam.institutionShort !== criteria.institution &&
      exam.institution !== criteria.institution
    ) {
      return false;
    }
    if (q) {
      const hay = `${exam.title} ${exam.subjectLabel} ${exam.institution} ${exam.institutionShort} ${exam.year} ${exam.exercises.map((ex) => `${ex.title} ${ex.topicTag}`).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
