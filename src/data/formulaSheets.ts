import type { AcademicLevelId, SubjectId } from '../types';
import type { LanguageCode } from '../locales/translations';
import { getCurriculumForLevel } from './curriculum';

export interface FormulaEntry {
  name: string;
  expression: string;
  note: string;
}

export interface FormulaCategory {
  heading: string;
  entries: FormulaEntry[];
}

export interface SubjectFormulaSheet {
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  isBilingual?: boolean;
  constants: { symbol: string; value: string; name: string }[];
  categories: FormulaCategory[];
}

interface LocalizedConstantEntry {
  symbol: { es: string; en: string };
  value: { es: string; en: string };
  name: { es: string; en: string };
}

const CONSTANTS_BY_SUBJECT: Record<SubjectId, LocalizedConstantEntry[]> = {
  matematicas: [
    {
      symbol: { es: '\\pi', en: '\\pi' },
      value: { es: '3.14159265', en: '3.14159265' },
      name: { es: 'Número Pi', en: 'Number Pi' },
    },
    {
      symbol: { es: 'e', en: 'e' },
      value: { es: '2.71828183', en: '2.71828183' },
      name: { es: 'Base logaritmo neperiano', en: 'Natural logarithm base' },
    },
    {
      symbol: { es: '\\sqrt{2}', en: '\\sqrt{2}' },
      value: { es: '1.41421356', en: '1.41421356' },
      name: { es: 'Diagonal del cuadrado unidad', en: 'Unit square diagonal' },
    },
    {
      symbol: { es: '1\\text{ rad}', en: '1\\text{ rad}' },
      value: { es: '57.2958^\\circ', en: '57.2958^\\circ' },
      name: { es: '180° / π', en: '180° / π' },
    },
  ],
  fisica: [
    {
      symbol: { es: 'g', en: 'g' },
      value: { es: '9.81\\text{ m/s}^2', en: '9.81\\text{ m/s}^2' },
      name: { es: 'Gravedad terrestre estándar', en: 'Standard Earth gravity' },
    },
    {
      symbol: { es: 'G', en: 'G' },
      value: { es: '6.674\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2', en: '6.674\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2' },
      name: { es: 'Constante de gravitación', en: 'Gravitational constant' },
    },
    {
      symbol: { es: 'c', en: 'c' },
      value: { es: '2.998\\times 10^8\\text{ m/s}', en: '2.998\\times 10^8\\text{ m/s}' },
      name: { es: 'Velocidad de la luz en vacío', en: 'Speed of light in vacuum' },
    },
    {
      symbol: { es: 'h', en: 'h' },
      value: { es: '6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}', en: '6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}' },
      name: { es: 'Constante de Planck', en: 'Planck constant' },
    },
    {
      symbol: { es: 'k_e', en: 'k_e' },
      value: { es: '8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2', en: '8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2' },
      name: { es: 'Constante de Coulomb', en: 'Coulomb constant' },
    },
    {
      symbol: { es: 'e', en: 'e' },
      value: { es: '1.602\\times 10^{-19}\\text{ C}', en: '1.602\\times 10^{-19}\\text{ C}' },
      name: { es: 'Carga elemental', en: 'Elementary charge' },
    },
  ],
  quimica: [
    {
      symbol: { es: 'N_A', en: 'N_A' },
      value: { es: '6.022\\times 10^{23}\\text{ mol}^{-1}', en: '6.022\\times 10^{23}\\text{ mol}^{-1}' },
      name: { es: 'Número de Avogadro', en: 'Avogadro constant' },
    },
    {
      symbol: { es: 'R', en: 'R' },
      value: { es: '0.082\\text{ atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})', en: '0.082\\text{ atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})' },
      name: { es: 'Constante de gases ideales', en: 'Ideal gas constant' },
    },
    {
      symbol: { es: 'R_{\\text{SI}}', en: 'R_{\\text{SI}}' },
      value: { es: '8.314\\text{ J}/(\\text{mol}\\cdot\\text{K})', en: '8.314\\text{ J}/(\\text{mol}\\cdot\\text{K})' },
      name: { es: 'Constante de gases (SI)', en: 'Ideal gas constant (SI)' },
    },
    {
      symbol: { es: 'F', en: 'F' },
      value: { es: '96485\\text{ C/mol}', en: '96485\\text{ C/mol}' },
      name: { es: 'Constante de Faraday', en: 'Faraday constant' },
    },
    {
      symbol: { es: 'K_w\\;(25^\\circ\\text{C})', en: 'K_w\\;(25^\\circ\\text{C})' },
      value: { es: '1.0\\times 10^{-14}', en: '1.0\\times 10^{-14}' },
      name: { es: 'Producto iónico del agua', en: 'Ion product of water' },
    },
  ],
  ingenieria: [
    {
      symbol: { es: 'g', en: 'g' },
      value: { es: '9.81\\text{ m/s}^2', en: '9.81\\text{ m/s}^2' },
      name: { es: 'Aceleración gravitatoria', en: 'Gravitational acceleration' },
    },
    {
      symbol: { es: 'E_{\\text{acero}}', en: 'E_{\\text{steel}}' },
      value: { es: '200\\text{--}210\\text{ GPa}', en: '200\\text{--}210\\text{ GPa}' },
      name: { es: 'Módulo de Young típico acero', en: 'Typical steel Young modulus' },
    },
    {
      symbol: { es: '\\rho_{\\text{agua}}', en: '\\rho_{\\text{water}}' },
      value: { es: '1000\\text{ kg/m}^3', en: '1000\\text{ kg/m}^3' },
      name: { es: 'Densidad del agua dulce', en: 'Freshwater density' },
    },
    {
      symbol: { es: '\\sigma', en: '\\sigma' },
      value: { es: '5.67\\times 10^{-8}\\text{ W}/(\\text{m}^2\\cdot\\text{K}^4)', en: '5.67\\times 10^{-8}\\text{ W}/(\\text{m}^2\\cdot\\text{K}^4)' },
      name: { es: 'Constante Stefan-Boltzmann', en: 'Stefan-Boltzmann constant' },
    },
    {
      symbol: { es: 'f_{\\text{red}}', en: 'f_{\\text{grid}}' },
      value: { es: '50\\text{ Hz } (230/400\\text{ V})', en: '50\\text{ Hz } (230/400\\text{ V})' },
      name: { es: 'Red eléctrica europea', en: 'European power grid' },
    },
  ],
  computer_science: [
    {
      symbol: { es: '1\\text{ Byte}', en: '1\\text{ Byte}' },
      value: { es: '8\\text{ bits } (0\\text{--}255)', en: '8\\text{ bits } (0\\text{--}255)' },
      name: { es: 'Unidad básica de memoria', en: 'Basic memory unit' },
    },
    {
      symbol: { es: '1\\text{ KiB}', en: '1\\text{ KiB}' },
      value: { es: '2^{10} = 1024\\text{ bytes}', en: '2^{10} = 1024\\text{ bytes}' },
      name: { es: 'Kibibyte binario', en: 'Binary kibibyte' },
    },
    {
      symbol: { es: 'O(1) < O(\\log n)', en: 'O(1) < O(\\log n)' },
      value: { es: '< O(n) < O(n\\log n) < O(n^2)', en: '< O(n) < O(n\\log n) < O(n^2)' },
      name: { es: 'Jerarquía de complejidad', en: 'Complexity hierarchy' },
    },
    {
      symbol: { es: '\\text{UTF-8}', en: '\\text{UTF-8}' },
      value: { es: '1\\text{--}4\\text{ bytes/char}', en: '1\\text{--}4\\text{ bytes/char}' },
      name: { es: 'Codificación estándar web', en: 'Standard web encoding' },
    },
  ],
  electronics: [
    {
      symbol: { es: 'V_{\\text{LED}}', en: 'V_{\\text{LED}}' },
      value: { es: '1.8\\text{--}3.3\\text{ V}', en: '1.8\\text{--}3.3\\text{ V}' },
      name: { es: 'Caída directa típica LED', en: 'Typical LED forward drop' },
    },
    {
      symbol: { es: '\\tau = RC', en: '\\tau = RC' },
      value: { es: '63.2\\%\\;(1\\tau)', en: '63.2\\%\\;(1\\tau)' },
      name: { es: 'Constante de tiempo RC', en: 'RC time constant' },
    },
    {
      symbol: { es: 'V_d\\;(\\text{Si})', en: 'V_d\\;(\\text{Si})' },
      value: { es: '\\approx 0.7\\text{ V}', en: '\\approx 0.7\\text{ V}' },
      name: { es: 'Tensión umbral diodo de silicio', en: 'Silicon diode threshold voltage' },
    },
    {
      symbol: { es: 'f_c', en: 'f_c' },
      value: { es: '\\frac{1}{2\\pi RC}', en: '\\frac{1}{2\\pi RC}' },
      name: { es: 'Frecuencia de corte (-3 dB)', en: 'Cutoff frequency (-3 dB)' },
    },
  ],
  aerospace: [
    {
      symbol: { es: 'g_0', en: 'g_0' },
      value: { es: '9.80665\\text{ m/s}^2', en: '9.80665\\text{ m/s}^2' },
      name: { es: 'Gravedad estándar propulsión', en: 'Standard propulsion gravity' },
    },
    {
      symbol: { es: 'R_{\\text{Tierra}}', en: 'R_{\\text{Earth}}' },
      value: { es: '6371\\text{ km}', en: '6371\\text{ km}' },
      name: { es: 'Radio medio terrestre', en: 'Mean Earth radius' },
    },
    {
      symbol: { es: 'v_{\\text{esc}}', en: 'v_{\\text{esc}}' },
      value: { es: '11.186\\text{ km/s}', en: '11.186\\text{ km/s}' },
      name: { es: 'Velocidad de escape terrestre', en: 'Earth escape velocity' },
    },
    {
      symbol: { es: '1\\text{ UA}', en: '1\\text{ AU}' },
      value: { es: '1.496\\times 10^8\\text{ km}', en: '1.496\\times 10^8\\text{ km}' },
      name: { es: 'Distancia Tierra-Sol', en: 'Earth-Sun distance' },
    },
    {
      symbol: { es: '1\\text{ ly}', en: '1\\text{ ly}' },
      value: { es: '9.461\\times 10^{12}\\text{ km}', en: '9.461\\times 10^{12}\\text{ km}' },
      name: { es: 'Distancia luz en 1 año', en: 'Light-year distance' },
    },
  ],
  data_science: [
    {
      symbol: { es: 'z_{95\\%}', en: 'z_{95\\%}' },
      value: { es: '1.96', en: '1.96' },
      name: { es: 'Cuantil normal al 95% de confianza', en: 'Normal quantile at 95% confidence' },
    },
    {
      symbol: { es: 'z_{99\\%}', en: 'z_{99\\%}' },
      value: { es: '2.576', en: '2.576' },
      name: { es: 'Cuantil normal al 99% de confianza', en: 'Normal quantile at 99% confidence' },
    },
    {
      symbol: { es: '68\\text{-}95\\text{-}99.7', en: '68\\text{-}95\\text{-}99.7' },
      value: { es: '\\pm 1\\sigma,\\;\\pm 2\\sigma,\\;\\pm 3\\sigma', en: '\\pm 1\\sigma,\\;\\pm 2\\sigma,\\;\\pm 3\\sigma' },
      name: { es: 'Regla empírica distribución normal', en: 'Normal distribution empirical rule' },
    },
    {
      symbol: { es: 'R^2 \\in [0,1]', en: 'R^2 \\in [0,1]' },
      value: { es: '\\text{Var. explicada}', en: '\\text{Explained var.}' },
      name: { es: 'Coeficiente de determinación', en: 'Coefficient of determination' },
    },
  ],
};

/**
 * Generates a structured 1-page printable Formula Cheat Sheet ("Chuleta de 1 página")
 * automatically synchronized with every topic and subtopic of the selected academic level and subject.
 */
export function getFormulaSheet(
  levelId: AcademicLevelId,
  subjectId: SubjectId,
  lang: LanguageCode = 'es'
): SubjectFormulaSheet {
  const courses = getCurriculumForLevel(levelId, lang);
  const subject = courses.find((c) => c.id === subjectId) ?? courses[0];

  const grouped = new Map<string, FormulaEntry[]>();

  for (const branch of subject.branches) {
    const heading = branch.title;
    const entries: FormulaEntry[] = [];
    for (const lesson of branch.lessons) {
      if (lesson.formula) {
        entries.push({
          name: lesson.title,
          expression: lesson.formula,
          note: lesson.summary,
        });
      }
    }
    if (entries.length > 0) {
      grouped.set(heading, entries);
    }
  }

  const categories: FormulaCategory[] = Array.from(grouped.entries()).map(([heading, entries]) => ({
    heading,
    entries,
  }));

  const levelNames: Record<AcademicLevelId, { es: string; en: string }> = {
    primaria: { es: 'Primaria', en: 'Primary School' },
    secundaria: { es: 'Secundaria / ESO', en: 'Middle School' },
    bachillerato: { es: 'Bachillerato / PAU', en: 'High School' },
    universidad: { es: 'Universidad / Grado', en: 'University / B.Sc.' },
  };

  const localizedConstants = CONSTANTS_BY_SUBJECT[subject.id].map((c) => ({
    symbol: c.symbol[lang],
    value: c.value[lang],
    name: c.name[lang],
  }));

  return {
    levelId,
    subjectId: subject.id,
    isBilingual: subject.isBilingual,
    title:
      lang === 'en'
        ? `Formula Sheet — ${subject.title}`
        : `Hoja de Fórmulas — ${subject.title}`,
    subtitle:
      lang === 'en'
        ? `Complete 1-page summary · Stage: ${levelNames[levelId].en} · ${subject.branches.length} topics`
        : `Resumen completo de 1 página · Etapa: ${levelNames[levelId].es} · ${subject.branches.length} temas`,
    constants: levelId === 'primaria' ? localizedConstants.slice(0, 2) : localizedConstants,
    categories,
  };
}

