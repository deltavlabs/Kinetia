import type { LanguageCode } from '../locales/translations';

export interface GlossaryEntry {
  id: string;
  /** Primary display term per language */
  term: Record<LanguageCode, string>;
  /** Case/accent-insensitive surface forms matched in theory text */
  aliases: string[];
  /** Concise 1–2 line definition per language */
  definition: Record<LanguageCode, string>;
  /** Domain category */
  category: 'matematicas' | 'fisica' | 'quimica' | 'ingenieria';
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'derivada',
    category: 'matematicas',
    term: {
      es: 'Derivada',
      en: 'Derivative',
      fr: 'Dérivée',
      de: 'Ableitung',
      pt: 'Derivada',
    },
    aliases: ['derivada', 'derivadas', 'derivar', 'derivative', 'dérivée', 'ableitung'],
    definition: {
      es: 'Tasa de cambio instantánea de una función; geométricamente representa la pendiente de la recta tangente en un punto.',
      en: 'Instantaneous rate of change of a function; geometrically, the slope of the tangent line at a point.',
      fr: 'Taux de variation instantané d’une fonction ; géométriquement, la pente de la tangente en un point.',
      de: 'Momentane Änderungsrate einer Funktion; geometrisch die Steigung der Tangente an einem Punkt.',
      pt: 'Taxa de variação instantânea de uma função; geometricamente, o declive da reta tangente num ponto.',
    },
  },
  {
    id: 'integral',
    category: 'matematicas',
    term: {
      es: 'Integral',
      en: 'Integral',
      fr: 'Intégrale',
      de: 'Integral',
      pt: 'Integral',
    },
    aliases: ['integral', 'integrales', 'integración', 'intégrale'],
    definition: {
      es: 'Operación inversa a la derivada que acumula cantidades continuas y calcula el área exacta bajo una curva.',
      en: 'Inverse operation of differentiation that accumulates continuous quantities and computes the exact area under a curve.',
      fr: 'Opération inverse de la dérivation qui accumule des grandeurs continues et calcule l’aire sous une courbe.',
      de: 'Umkehroperation zur Ableitung, die kontinuierliche Größen summiert und die Fläche unter einer Kurve berechnet.',
      pt: 'Operação inversa da derivada que acumula grandezas contínuas e calcula a área exata sob uma curva.',
    },
  },
  {
    id: 'vector',
    category: 'fisica',
    term: {
      es: 'Vector',
      en: 'Vector',
      fr: 'Vecteur',
      de: 'Vektor',
      pt: 'Vetor',
    },
    aliases: ['vector', 'vectores', 'vectorial', 'vecteur', 'vektor', 'vetor'],
    definition: {
      es: 'Magnitud definida simultáneamente por un módulo (tamaño), una dirección y un sentido en el espacio.',
      en: 'Quantity defined simultaneously by a magnitude (length) and a direction in space.',
      fr: 'Grandeur définie simultanément par une norme (longueur), une direction et un sens dans l’espace.',
      de: 'Größe, die eindeutig durch Betrag (Länge) und Richtung im Raum festgelegt ist.',
      pt: 'Grandeza definida simultaneamente por um módulo (tamanho), uma direção e um sentido no espaço.',
    },
  },
  {
    id: 'ley-de-ohm',
    category: 'ingenieria',
    term: {
      es: 'Ley de Ohm',
      en: "Ohm's Law",
      fr: "Loi d'Ohm",
      de: 'Ohmsches Gesetz',
      pt: 'Lei de Ohm',
    },
    aliases: ['ley de ohm', "ohm's law", "loi d'ohm", 'ohmsches gesetz', 'lei de ohm'],
    definition: {
      es: 'Relación fundamental en circuitos (V = I · R): el voltaje es proporcional a la corriente y a la resistencia.',
      en: 'Fundamental circuit relation (V = I · R): voltage equals current multiplied by electrical resistance.',
      fr: 'Relation fondamentale des circuits (U = R · I) : la tension est proportionnelle au courant et à la résistance.',
      de: 'Grundgesetz der Elektrotechnik (U = R · I): Spannung ist proportional zu Stromstärke und Widerstand.',
      pt: 'Relação fundamental em circuitos (V = I · R): a tensão é proporcional à corrente e à resistência.',
    },
  },
  {
    id: 'entropia',
    category: 'fisica',
    term: {
      es: 'Entropía',
      en: 'Entropy',
      fr: 'Entropie',
      de: 'Entropie',
      pt: 'Entropia',
    },
    aliases: ['entropía', 'entropia', 'entropy', 'entropie'],
    definition: {
      es: 'Magnitud termodinámica que mide la dispersión de energía y el número de microestados posibles de un sistema.',
      en: 'Thermodynamic measure of energy dispersal and the number of accessible microstates in a system.',
      fr: 'Grandeur thermodynamique mesurant la dispersion de l’énergie et le désordre microscopique d’un système.',
      de: 'Thermodynamische Größe für die Energieverteilung und die Anzahl möglicher Mikrozustände eines Systems.',
      pt: 'Grandeza termodinâmica que mede a dispersão de energia e o número de microestados de um sistema.',
    },
  },
  {
    id: 'mol',
    category: 'quimica',
    term: {
      es: 'Mol',
      en: 'Mole',
      fr: 'Mole',
      de: 'Mol',
      pt: 'Mol',
    },
    aliases: ['mol', 'moles', 'mole', 'molar'],
    definition: {
      es: 'Unidad de cantidad de sustancia del SI equivalente a 6,022 × 10²³ partículas (número de Avogadro).',
      en: 'SI unit of amount of substance containing exactly 6.022 × 10²³ elementary particles (Avogadro’s constant).',
      fr: 'Unité SI de quantité de matière contenant exactement 6,022 × 10²³ entités élémentaires (constante d’Avogadro).',
      de: 'SI-Einheit der Stoffmenge mit genau 6,022 × 10²³ Teilchen (Avogadro-Konstante).',
      pt: 'Unidade do SI de quantidade de substância equivalente a 6,022 × 10²³ partículas (constante de Avogadro).',
    },
  },
  {
    id: 'estequiometria',
    category: 'quimica',
    term: {
      es: 'Estequiometría',
      en: 'Stoichiometry',
      fr: 'Stœchiométrie',
      de: 'Stöchiometrie',
      pt: 'Estequiometria',
    },
    aliases: ['estequiometría', 'estequiometria', 'estequiométrico', 'stoichiometry', 'stœchiométrie', 'stöchiometrie'],
    definition: {
      es: 'Cálculo de las proporciones exactas de masa y moles entre reactivos y productos en una reacción química.',
      en: 'Calculation of exact mass and molar proportions between reactants and products in a chemical reaction.',
      fr: 'Calcul des proportions exactes en masse et en moles entre réactifs et produits d’une réaction chimique.',
      de: 'Berechnung der exakten Massen- und Stoffmengenverhältnisse zwischen Edukten und Produkten einer Reaktion.',
      pt: 'Cálculo das proporções exatas de massa e moles entre reagentes e produtos numa reação química.',
    },
  },
  {
    id: 'inercia',
    category: 'fisica',
    term: {
      es: 'Inercia',
      en: 'Inertia',
      fr: 'Inertie',
      de: 'Trägheit',
      pt: 'Inércia',
    },
    aliases: ['inercia', 'inertia', 'inertie', 'trägheit', 'inércia'],
    definition: {
      es: 'Tendencia de todo cuerpo a conservar su estado de reposo o movimiento rectilíneo uniforme si no actúa fuerza neta.',
      en: 'Tendency of any object to preserve its state of rest or uniform motion unless acted on by a net external force.',
      fr: 'Tendance d’un corps à conserver son état de repos ou de mouvement rectiligne uniforme sans force nette.',
      de: 'Eigenschaft eines Körpers, seinen Ruhe- oder gleichförmigen Bewegungszustand ohne äußere Kraft beizubehalten.',
      pt: 'Tendência de um corpo manter o seu estado de repouso ou movimento retilíneo uniforme sem força resultante.',
    },
  },
  {
    id: 'aceleracion',
    category: 'fisica',
    term: {
      es: 'Aceleración',
      en: 'Acceleration',
      fr: 'Accélération',
      de: 'Beschleunigung',
      pt: 'Aceleração',
    },
    aliases: ['aceleración', 'aceleracion', 'acceleration', 'accélération', 'beschleunigung', 'aceleração'],
    definition: {
      es: 'Variación de la velocidad por unidad de tiempo (a = dv/dt), medida en m/s².',
      en: 'Rate of change of velocity per unit time (a = dv/dt), measured in m/s².',
      fr: 'Variation de la vitesse par unité de temps (a = dv/dt), mesurée en m/s².',
      de: 'Änderung der Geschwindigkeit pro Zeiteinheit (a = dv/dt), gemessen in m/s².',
      pt: 'Variação da velocidade por unidade de tempo (a = dv/dt), medida em m/s².',
    },
  },
  {
    id: 'gravedad',
    category: 'fisica',
    term: {
      es: 'Gravedad',
      en: 'Gravity',
      fr: 'Gravité',
      de: 'Schwerkraft',
      pt: 'Gravidade',
    },
    aliases: ['gravedad', 'gravitatoria', 'gravitatorio', 'gravity', 'gravité', 'schwerkraft', 'gravidade'],
    definition: {
      es: 'Interacción atractiva entre masas que en la superficie terrestre produce una aceleración aproximada de 9,81 m/s².',
      en: 'Attractive interaction between masses producing an acceleration of about 9.81 m/s² near Earth’s surface.',
      fr: 'Interaction attractive entre masses produisant une accélération d’environ 9,81 m/s² à la surface terrestre.',
      de: 'Anziehungskraft zwischen Massen, die auf der Erdoberfläche etwa 9,81 m/s² Fallbeschleunigung erzeugt.',
      pt: 'Interação atrativa entre massas que na superfície terrestre produz uma aceleração de cerca de 9,81 m/s².',
    },
  },
  {
    id: 'frecuencia',
    category: 'fisica',
    term: {
      es: 'Frecuencia',
      en: 'Frequency',
      fr: 'Fréquence',
      de: 'Frequenz',
      pt: 'Frequência',
    },
    aliases: ['frecuencia', 'frequency', 'fréquence', 'frequenz', 'frequência'],
    definition: {
      es: 'Número de ciclos u oscilaciones completas que ocurren en un segundo; se mide en hercios (Hz = 1/s).',
      en: 'Number of complete cycles or oscillations occurring per second, measured in hertz (Hz = 1/s).',
      fr: 'Nombre de cycles ou d’oscillations complètes par seconde, mesuré en hertz (Hz = 1/s).',
      de: 'Anzahl vollständiger Schwingungen pro Sekunde, gemessen in Hertz (Hz = 1/s).',
      pt: 'Número de ciclos ou oscilações completas por segundo, medido em hertz (Hz = 1/s).',
    },
  },
  {
    id: 'longitud-de-onda',
    category: 'fisica',
    term: {
      es: 'Longitud de onda',
      en: 'Wavelength',
      fr: "Longueur d'onde",
      de: 'Wellenlänge',
      pt: 'Comprimento de onda',
    },
    aliases: ['longitud de onda', 'wavelength', "longueur d'onde", 'wellenlänge', 'comprimento de onda'],
    definition: {
      es: 'Distancia espacial entre dos crestas o valles consecutivos de una onda periódica (λ = v / f).',
      en: 'Spatial distance between two consecutive crests or troughs of a periodic wave (λ = v / f).',
      fr: 'Distance spatiale entre deux crêtes ou deux creux consécutifs d’une onde périodique (λ = v / f).',
      de: 'Räumlicher Abstand zwischen zwei aufeinanderfolgenden Wellenbergen einer periodischen Welle (λ = v / f).',
      pt: 'Distância espacial entre duas cristas ou vales consecutivos de uma onda periódica (λ = v / f).',
    },
  },
  {
    id: 'voltaje',
    category: 'ingenieria',
    term: {
      es: 'Voltaje',
      en: 'Voltage',
      fr: 'Tension électrique',
      de: 'Spannung',
      pt: 'Tensão elétrica',
    },
    aliases: ['voltaje', 'diferencia de potencial', 'voltage'],
    definition: {
      es: 'Diferencia de potencial eléctrico entre dos puntos que impulsa a las cargas a circular; se mide en voltios (V).',
      en: 'Electrical potential difference between two points that drives charge flow, measured in volts (V).',
      fr: 'Différence de potentiel électrique entre deux points qui met les charges en mouvement, en volts (V).',
      de: 'Elektrische Potenzialdifferenz zwischen zwei Punkten, die Ladungen antreibt, gemessen in Volt (V).',
      pt: 'Diferença de potencial elétrico entre dois pontos que impulsiona as cargas, medida em volts (V).',
    },
  },
  {
    id: 'resistencia',
    category: 'ingenieria',
    term: {
      es: 'Resistencia eléctrica',
      en: 'Electrical Resistance',
      fr: 'Résistance électrique',
      de: 'Elektrischer Widerstand',
      pt: 'Resistência elétrica',
    },
    aliases: ['resistencia', 'resistencias', 'resistor', 'resistance', 'résistance', 'widerstand', 'resistência'],
    definition: {
      es: 'Oposición de un material o componente al paso de la corriente eléctrica, medida en ohmios (Ω).',
      en: 'Opposition of a material or component to the flow of electric current, measured in ohms (Ω).',
      fr: 'Opposition d’un matériau ou composant au passage du courant électrique, mesurée en ohms (Ω).',
      de: 'Hemmung des elektrischen Stromflusses durch ein Bauteil oder Material, gemessen in Ohm (Ω).',
      pt: 'Oposição de um material ou componente à passagem da corrente elétrica, medida em ohms (Ω).',
    },
  },
  {
    id: 'torque',
    category: 'ingenieria',
    term: {
      es: 'Momento / Torque',
      en: 'Torque',
      fr: 'Couple / Moment',
      de: 'Drehmoment',
      pt: 'Momento / Binário',
    },
    aliases: ['torque', 'momento de fuerza', 'momento', 'drehmoment'],
    definition: {
      es: 'Capacidad de una fuerza para producir rotación respecto a un pivote: τ = F · d · sen(θ), en N·m.',
      en: 'Rotational effect of a force applied at a lever arm distance from a pivot: τ = F · d · sin(θ), in N·m.',
      fr: 'Capacité d’une force à provoquer une rotation autour d’un pivot : τ = F · d · sin(θ), en N·m.',
      de: 'Drehwirkung einer Kraft an einem Hebelarm um einen Drehpunkt: M = F · r · sin(θ), in N·m.',
      pt: 'Capacidade de uma força produzir rotação em torno de um pivô: τ = F · d · sen(θ), em N·m.',
    },
  },
  {
    id: 'energia-cinetica',
    category: 'fisica',
    term: {
      es: 'Energía cinética',
      en: 'Kinetic Energy',
      fr: 'Énergie cinétique',
      de: 'Kinetische Energie',
      pt: 'Energia cinética',
    },
    aliases: ['energía cinética', 'energia cinetica', 'kinetic energy', 'énergie cinétique', 'kinetische energie'],
    definition: {
      es: 'Energía asociada al movimiento de un cuerpo de masa m y velocidad v: Ec = ½ · m · v².',
      en: 'Energy possessed by a moving body of mass m and speed v: Ek = ½ · m · v².',
      fr: 'Énergie associée au mouvement d’un corps de masse m et de vitesse v : Ec = ½ · m · v².',
      de: 'Bewegungsenergie eines Körpers der Masse m mit Geschwindigkeit v: E_kin = ½ · m · v².',
      pt: 'Energia associada ao movimento de um corpo de massa m e velocidade v: Ec = ½ · m · v².',
    },
  },
  {
    id: 'matriz',
    category: 'matematicas',
    term: {
      es: 'Matriz',
      en: 'Matrix',
      fr: 'Matrice',
      de: 'Matrix',
      pt: 'Matriz',
    },
    aliases: ['matriz', 'matrices', 'matrix', 'matrice'],
    definition: {
      es: 'Arreglo rectangular de números en filas y columnas que representa transformaciones lineales y sistemas de ecuaciones.',
      en: 'Rectangular array of numbers arranged in rows and columns representing linear transformations and equation systems.',
      fr: 'Tableau rectangulaire de nombres en lignes et colonnes représentant des transformations linéaires.',
      de: 'Rechteckige Anordnung von Zahlen in Zeilen und Spalten zur Darstellung linearer Abbildungen und Gleichungssysteme.',
      pt: 'Arranjo retangular de números em linhas e colunas que representa transformações lineares e sistemas.',
    },
  },
  {
    id: 'determinante',
    category: 'matematicas',
    term: {
      es: 'Determinante',
      en: 'Determinant',
      fr: 'Déterminant',
      de: 'Determinante',
      pt: 'Determinante',
    },
    aliases: ['determinante', 'determinantes', 'determinant', 'déterminant'],
    definition: {
      es: 'Número escalar asociado a una matriz cuadrada que indica si es invertible (det ≠ 0) y su factor de escala de volumen.',
      en: 'Scalar value of a square matrix indicating invertibility (det ≠ 0) and how it scales area or volume.',
      fr: 'Scalaire associé à une matrice carrée indiquant son inversibilité (det ≠ 0) et le facteur d’échelle de volume.',
      de: 'Skalar einer quadratischen Matrix, der ihre Invertierbarkeit (det ≠ 0) und Volumenänderung angibt.',
      pt: 'Número escalar de uma matriz quadrada que indica se é invertível (det ≠ 0) e o fator de escala de volume.',
    },
  },
  {
    id: 'limite',
    category: 'matematicas',
    term: {
      es: 'Límite',
      en: 'Limit',
      fr: 'Limite',
      de: 'Grenzwert',
      pt: 'Limite',
    },
    aliases: ['límite', 'límites', 'limite', 'grenzwert'],
    definition: {
      es: 'Valor al que se aproxima una función cuando su variable independiente se acerca indefinidamente a un punto.',
      en: 'Value a function approaches as its input gets arbitrarily close to a target point or infinity.',
      fr: 'Valeur vers laquelle tend une fonction lorsque sa variable s’approche indéfiniment d’un point.',
      de: 'Wert, dem sich eine Funktion beliebig genau annähert, wenn die Variable einem Punkt zustrebt.',
      pt: 'Valor para o qual uma função tende quando a variável se aproxima indefinidamente de um ponto.',
    },
  },
  {
    id: 'ph',
    category: 'quimica',
    term: {
      es: 'pH',
      en: 'pH',
      fr: 'pH',
      de: 'pH-Wert',
      pt: 'pH',
    },
    aliases: ['ph'],
    definition: {
      es: 'Escala logarítmica de acidez (0 a 14) definida como pH = −log₁₀[H⁺]; 7 es neutro, menor es ácido y mayor es básico.',
      en: 'Logarithmic acidity scale (0–14) defined as pH = −log₁₀[H⁺]; 7 is neutral, lower is acidic, higher is basic.',
      fr: 'Échelle logarithmique d’acidité (0 à 14) définie par pH = −log₁₀[H⁺] ; 7 est neutre, < 7 acide, > 7 basique.',
      de: 'Logarithmische Säure-Base-Skala (0–14) mit pH = −log₁₀[H⁺]; 7 ist neutral, darunter sauer, darüber basisch.',
      pt: 'Escala logarítmica de acidez (0 a 14) definida como pH = −log₁₀[H⁺]; 7 é neutro, menor é ácido e maior é básico.',
    },
  },
  {
    id: 'reactivo-limitante',
    category: 'quimica',
    term: {
      es: 'Reactivo limitante',
      en: 'Limiting Reagent',
      fr: 'Réactif limitant',
      de: 'Limitierender Reaktant',
      pt: 'Reagente limitante',
    },
    aliases: ['reactivo limitante', 'limiting reagent', 'réactif limitant', 'limitierender reaktant', 'reagente limitante'],
    definition: {
      es: 'Sustancia que se consume primero por completo en una reacción química y determina la cantidad máxima de producto.',
      en: 'Reactant completely consumed first in a chemical reaction, setting the maximum amount of product formed.',
      fr: 'Réactif consommé en premier dans une réaction chimique, fixant la quantité maximale de produit formé.',
      de: 'Ausgangsstoff, der in einer Reaktion zuerst vollständig verbraucht wird und die maximale Ausbeute begrenzt.',
      pt: 'Substância que se esgota primeiro numa reação química e limita a quantidade máxima de produto formado.',
    },
  },
  {
    id: 'enlace-covalente',
    category: 'quimica',
    term: {
      es: 'Enlace covalente',
      en: 'Covalent Bond',
      fr: 'Liaison covalente',
      de: 'Kovalente Bindung',
      pt: 'Ligação covalente',
    },
    aliases: ['enlace covalente', 'enlaces covalentes', 'covalent bond', 'liaison covalente', 'kovalente bindung', 'ligação covalente'],
    definition: {
      es: 'Unión química entre átomos no metálicos que comparten uno o más pares de electrones para alcanzar estabilidad.',
      en: 'Chemical bond between non-metal atoms sharing one or more pairs of electrons to reach stability.',
      fr: 'Liaison chimique entre atomes non métalliques partageant une ou plusieurs paires d’électrons.',
      de: 'Chemische Bindung zwischen Nichtmetallatomen durch gemeinsame Nutzung von Elektronenpaaren.',
      pt: 'Ligação química entre átomos não metálicos que partilham um ou mais pares de eletrões.',
    },
  },
  {
    id: 'presion',
    category: 'fisica',
    term: {
      es: 'Presión',
      en: 'Pressure',
      fr: 'Pression',
      de: 'Druck',
      pt: 'Pressão',
    },
    aliases: ['presión', 'presion', 'pressure', 'pression', 'pressão'],
    definition: {
      es: 'Fuerza perpendicular aplicada por unidad de superficie (P = F / A), medida en pascales (Pa) o atmósferas (atm).',
      en: 'Perpendicular force applied per unit surface area (P = F / A), measured in pascals (Pa) or atmospheres (atm).',
      fr: 'Force perpendiculaire exercée par unité de surface (P = F / A), mesurée en pascals (Pa) ou atmosphères (atm).',
      de: 'Senkrecht wirkende Kraft pro Flächeneinheit (p = F / A), gemessen in Pascal (Pa) oder Atmosphären (atm).',
      pt: 'Força perpendicular aplicada por unidade de área (P = F / A), medida em pascais (Pa) ou atmosferas (atm).',
    },
  },
  {
    id: 'potencia',
    category: 'ingenieria',
    term: {
      es: 'Potencia',
      en: 'Power',
      fr: 'Puissance',
      de: 'Leistung',
      pt: 'Potência',
    },
    aliases: ['potencia', 'potencias', 'puissance', 'potência'],
    definition: {
      es: 'Rapidez con la que se transfiere energía o se realiza trabajo (P = W / t = V · I), medida en vatios (W).',
      en: 'Rate at which energy is transferred or work is done (P = W / t = V · I), measured in watts (W).',
      fr: 'Vitesse à laquelle l’énergie est transférée ou un travail est effectué (P = W / t = U · I), en watts (W).',
      de: 'Rate der Energieübertragung oder verrichteten Arbeit pro Zeit (P = W / t = U · I), in Watt (W).',
      pt: 'Rapidez com que a energia é transferida ou o trabalho é realizado (P = W / t = V · I), em watts (W).',
    },
  },
];

export interface GlossarySegment {
  text: string;
  entry?: GlossaryEntry;
}

function stripDiacritics(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface CompiledAlias {
  normalized: string;
  entry: GlossaryEntry;
}

const COMPILED_ALIASES: CompiledAlias[] = GLOSSARY_ENTRIES.flatMap((entry) =>
  entry.aliases.map((alias) => ({
    normalized: stripDiacritics(alias),
    entry,
  }))
).sort((a, b) => b.normalized.length - a.normalized.length);

function isWordChar(ch: string | undefined): boolean {
  if (!ch) return false;
  return /[a-z0-9]/i.test(ch);
}

/**
 * Pure, deterministic tokenizer that scans prose for glossary aliases
 * (case- and accent-insensitive, word-boundary safe, longest match first).
 * Each term is highlighted at most once per paragraph to keep reading uncluttered.
 */
export function tokenizeGlossaryText(text: string): GlossarySegment[] {
  if (!text) return [];
  const norm = stripDiacritics(text);
  const segments: GlossarySegment[] = [];
  const seenEntries = new Set<string>();

  // Map normalized indices back to original string positions (handles NFD diacritic stripping safely)
  const origIndices: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const chNorm = stripDiacritics(text[i]);
    for (let k = 0; k < chNorm.length; k++) {
      origIndices.push(i);
    }
  }
  origIndices.push(text.length);

  let cursor = 0;
  let lastEmitOrig = 0;

  while (cursor < norm.length) {
    let matched: CompiledAlias | null = null;
    for (const candidate of COMPILED_ALIASES) {
      const len = candidate.normalized.length;
      if (cursor + len > norm.length) continue;
      if (seenEntries.has(candidate.entry.id)) continue;
      if (norm.startsWith(candidate.normalized, cursor)) {
        const before = cursor > 0 ? norm[cursor - 1] : undefined;
        const after = cursor + len < norm.length ? norm[cursor + len] : undefined;
        if (!isWordChar(before) && !isWordChar(after)) {
          matched = candidate;
          break;
        }
      }
    }

    if (matched) {
      const origStart = origIndices[cursor] ?? text.length;
      const origEnd = origIndices[cursor + matched.normalized.length] ?? text.length;

      if (origStart > lastEmitOrig) {
        segments.push({ text: text.slice(lastEmitOrig, origStart) });
      }
      segments.push({
        text: text.slice(origStart, origEnd),
        entry: matched.entry,
      });
      seenEntries.add(matched.entry.id);
      lastEmitOrig = origEnd;
      cursor += matched.normalized.length;
    } else {
      cursor += 1;
    }
  }

  if (lastEmitOrig < text.length) {
    segments.push({ text: text.slice(lastEmitOrig) });
  }

  return segments.length > 0 ? segments : [{ text }];
}
