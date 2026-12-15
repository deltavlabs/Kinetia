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
    },
    aliases: ['derivada', 'derivadas', 'derivar', 'derivative'],
    definition: {
      es: 'Tasa de cambio instantánea de una función; geométricamente representa la pendiente de la recta tangente en un punto.',
      en: 'Instantaneous rate of change of a function; geometrically, the slope of the tangent line at a point.',
    },
  },
  {
    id: 'integral',
    category: 'matematicas',
    term: {
      es: 'Integral',
      en: 'Integral',
    },
    aliases: ['integral', 'integrales', 'integración'],
    definition: {
      es: 'Operación inversa a la derivada que acumula cantidades continuas y calcula el área exacta bajo una curva.',
      en: 'Inverse operation of differentiation that accumulates continuous quantities and computes the exact area under a curve.',
    },
  },
  {
    id: 'vector',
    category: 'fisica',
    term: {
      es: 'Vector',
      en: 'Vector',
    },
    aliases: ['vector', 'vectores', 'vectorial'],
    definition: {
      es: 'Magnitud definida simultáneamente por un módulo (tamaño), una dirección y un sentido en el espacio.',
      en: 'Quantity defined simultaneously by a magnitude (length) and a direction in space.',
    },
  },
  {
    id: 'ley-de-ohm',
    category: 'ingenieria',
    term: {
      es: 'Ley de Ohm',
      en: "Ohm's Law",
    },
    aliases: ['ley de ohm', "ohm's law"],
    definition: {
      es: 'Relación fundamental en circuitos (V = I · R): el voltaje es proporcional a la corriente y a la resistencia.',
      en: 'Fundamental circuit relation (V = I · R): voltage equals current multiplied by electrical resistance.',
    },
  },
  {
    id: 'entropia',
    category: 'fisica',
    term: {
      es: 'Entropía',
      en: 'Entropy',
    },
    aliases: ['entropía', 'entropia', 'entropy'],
    definition: {
      es: 'Magnitud termodinámica que mide la dispersión de energía y el número de microestados posibles de un sistema.',
      en: 'Thermodynamic measure of energy dispersal and the number of accessible microstates in a system.',
    },
  },
  {
    id: 'mol',
    category: 'quimica',
    term: {
      es: 'Mol',
      en: 'Mole',
    },
    aliases: ['mol', 'moles', 'mole', 'molar'],
    definition: {
      es: 'Unidad de cantidad de sustancia del SI equivalente a 6,022 × 10²³ partículas (número de Avogadro).',
      en: 'SI unit of amount of substance containing exactly 6.022 × 10²³ elementary particles (Avogadro’s constant).',
    },
  },
  {
    id: 'estequiometria',
    category: 'quimica',
    term: {
      es: 'Estequiometría',
      en: 'Stoichiometry',
    },
    aliases: ['estequiometría', 'estequiometria', 'estequiométrico', 'stoichiometry'],
    definition: {
      es: 'Cálculo de las proporciones exactas de masa y moles entre reactivos y productos en una reacción química.',
      en: 'Calculation of exact mass and molar proportions between reactants and products in a chemical reaction.',
    },
  },
  {
    id: 'inercia',
    category: 'fisica',
    term: {
      es: 'Inercia',
      en: 'Inertia',
    },
    aliases: ['inercia', 'inertia'],
    definition: {
      es: 'Tendencia de todo cuerpo a conservar su estado de reposo o movimiento rectilíneo uniforme si no actúa fuerza neta.',
      en: 'Tendency of any object to preserve its state of rest or uniform motion unless acted on by a net external force.',
    },
  },
  {
    id: 'aceleracion',
    category: 'fisica',
    term: {
      es: 'Aceleración',
      en: 'Acceleration',
    },
    aliases: ['aceleración', 'aceleracion', 'acceleration'],
    definition: {
      es: 'Variación de la velocidad por unidad de tiempo (a = dv/dt), medida en m/s².',
      en: 'Rate of change of velocity per unit time (a = dv/dt), measured in m/s².',
    },
  },
  {
    id: 'gravedad',
    category: 'fisica',
    term: {
      es: 'Gravedad',
      en: 'Gravity',
    },
    aliases: ['gravedad', 'gravitatoria', 'gravitatorio', 'gravity'],
    definition: {
      es: 'Interacción atractiva entre masas que en la superficie terrestre produce una aceleración aproximada de 9,81 m/s².',
      en: 'Attractive interaction between masses producing an acceleration of about 9.81 m/s² near Earth’s surface.',
    },
  },
  {
    id: 'frecuencia',
    category: 'fisica',
    term: {
      es: 'Frecuencia',
      en: 'Frequency',
    },
    aliases: ['frecuencia', 'frequency'],
    definition: {
      es: 'Número de ciclos u oscilaciones completas que ocurren en un segundo; se mide en hercios (Hz = 1/s).',
      en: 'Number of complete cycles or oscillations occurring per second, measured in hertz (Hz = 1/s).',
    },
  },
  {
    id: 'longitud-de-onda',
    category: 'fisica',
    term: {
      es: 'Longitud de onda',
      en: 'Wavelength',
    },
    aliases: ['longitud de onda', 'wavelength'],
    definition: {
      es: 'Distancia espacial entre dos crestas o valles consecutivos de una onda periódica (λ = v / f).',
      en: 'Spatial distance between two consecutive crests or troughs of a periodic wave (λ = v / f).',
    },
  },
  {
    id: 'voltaje',
    category: 'ingenieria',
    term: {
      es: 'Voltaje',
      en: 'Voltage',
    },
    aliases: ['voltaje', 'diferencia de potencial', 'voltage'],
    definition: {
      es: 'Diferencia de potencial eléctrico entre dos puntos que impulsa a las cargas a circular; se mide en voltios (V).',
      en: 'Electrical potential difference between two points that drives charge flow, measured in volts (V).',
    },
  },
  {
    id: 'resistencia',
    category: 'ingenieria',
    term: {
      es: 'Resistencia eléctrica',
      en: 'Electrical Resistance',
    },
    aliases: ['resistencia', 'resistencias', 'resistor', 'resistance'],
    definition: {
      es: 'Oposición de un material o componente al paso de la corriente eléctrica, medida en ohmios (Ω).',
      en: 'Opposition of a material or component to the flow of electric current, measured in ohms (Ω).',
    },
  },
  {
    id: 'torque',
    category: 'ingenieria',
    term: {
      es: 'Momento / Torque',
      en: 'Torque',
    },
    aliases: ['torque', 'momento de fuerza', 'momento'],
    definition: {
      es: 'Capacidad de una fuerza para producir rotación respecto a un pivote: τ = F · d · sen(θ), en N·m.',
      en: 'Rotational effect of a force applied at a lever arm distance from a pivot: τ = F · d · sin(θ), in N·m.',
    },
  },
  {
    id: 'energia-cinetica',
    category: 'fisica',
    term: {
      es: 'Energía cinética',
      en: 'Kinetic Energy',
    },
    aliases: ['energía cinética', 'energia cinetica', 'kinetic energy'],
    definition: {
      es: 'Energía asociada al movimiento de un cuerpo de masa m y velocidad v: Ec = ½ · m · v².',
      en: 'Energy possessed by a moving body of mass m and speed v: Ek = ½ · m · v².',
    },
  },
  {
    id: 'matriz',
    category: 'matematicas',
    term: {
      es: 'Matriz',
      en: 'Matrix',
    },
    aliases: ['matriz', 'matrices', 'matrix'],
    definition: {
      es: 'Arreglo rectangular de números en filas y columnas que representa transformaciones lineales y sistemas de ecuaciones.',
      en: 'Rectangular array of numbers arranged in rows and columns representing linear transformations and equation systems.',
    },
  },
  {
    id: 'determinante',
    category: 'matematicas',
    term: {
      es: 'Determinante',
      en: 'Determinant',
    },
    aliases: ['determinante', 'determinantes', 'determinant'],
    definition: {
      es: 'Número escalar asociado a una matriz cuadrada que indica si es invertible (det ≠ 0) y su factor de escala de volumen.',
      en: 'Scalar value of a square matrix indicating invertibility (det ≠ 0) and how it scales area or volume.',
    },
  },
  {
    id: 'limite',
    category: 'matematicas',
    term: {
      es: 'Límite',
      en: 'Limit',
    },
    aliases: ['límite', 'límites', 'limite', 'limit'],
    definition: {
      es: 'Valor al que se aproxima una función cuando su variable independiente se acerca indefinidamente a un punto.',
      en: 'Value a function approaches as its input gets arbitrarily close to a target point or infinity.',
    },
  },
  {
    id: 'ph',
    category: 'quimica',
    term: {
      es: 'pH',
      en: 'pH',
    },
    aliases: ['ph'],
    definition: {
      es: 'Escala logarítmica de acidez (0 a 14) definida como pH = −log₁₀[H⁺]; 7 es neutro, menor es ácido y mayor es básico.',
      en: 'Logarithmic acidity scale (0–14) defined as pH = −log₁₀[H⁺]; 7 is neutral, lower is acidic, higher is basic.',
    },
  },
  {
    id: 'reactivo-limitante',
    category: 'quimica',
    term: {
      es: 'Reactivo limitante',
      en: 'Limiting Reagent',
    },
    aliases: ['reactivo limitante', 'limiting reagent'],
    definition: {
      es: 'Sustancia que se consume primero por completo en una reacción química y determina la cantidad máxima de producto.',
      en: 'Reactant completely consumed first in a chemical reaction, setting the maximum amount of product formed.',
    },
  },
  {
    id: 'enlace-covalente',
    category: 'quimica',
    term: {
      es: 'Enlace covalente',
      en: 'Covalent Bond',
    },
    aliases: ['enlace covalente', 'enlaces covalentes', 'covalent bond'],
    definition: {
      es: 'Unión química entre átomos no metálicos que comparten uno o más pares de electrones para alcanzar estabilidad.',
      en: 'Chemical bond between non-metal atoms sharing one or more pairs of electrons to reach stability.',
    },
  },
  {
    id: 'presion',
    category: 'fisica',
    term: {
      es: 'Presión',
      en: 'Pressure',
    },
    aliases: ['presión', 'presion', 'pressure'],
    definition: {
      es: 'Fuerza perpendicular aplicada por unidad de superficie (P = F / A), medida en pascales (Pa) o atmósferas (atm).',
      en: 'Perpendicular force applied per unit surface area (P = F / A), measured in pascals (Pa) or atmospheres (atm).',
    },
  },
  {
    id: 'potencia',
    category: 'ingenieria',
    term: {
      es: 'Potencia',
      en: 'Power',
    },
    aliases: ['potencia', 'potencias', 'power'],
    definition: {
      es: 'Rapidez con la que se transfiere energía o se realiza trabajo (P = W / t = V · I), medida en vatios (W).',
      en: 'Rate at which energy is transferred or work is done (P = W / t = V · I), measured in watts (W).',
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
