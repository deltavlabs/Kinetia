import type { AcademicLevelId, SubjectId } from '../types';
import { es, type TranslationDictionary, type TranslationKey } from './es';
import { en } from './en';
import { fr } from './fr';
import { de } from './de';
import { pt } from './pt';

export type { TranslationDictionary, TranslationKey };

export type LanguageCode = 'es' | 'en' | 'fr' | 'de' | 'pt';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  flag: string;
  htmlLang: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', flag: '🇪🇸', htmlLang: 'es' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', flag: '🇬🇧', htmlLang: 'en' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', flag: '🇫🇷', htmlLang: 'fr' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', flag: '🇩🇪', htmlLang: 'de' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português', flag: '🇵🇹', htmlLang: 'pt' },
];

export const VALID_LANGUAGE_CODES: LanguageCode[] = ['es', 'en', 'fr', 'de', 'pt'];
export const LANGUAGE_STORAGE_KEY = 'kinetia_lang_v1';

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  es,
  en,
  fr,
  de,
  pt,
};

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === 'string' && VALID_LANGUAGE_CODES.includes(value as LanguageCode);
}

/**
 * Pure, testable language detector:
 * 1) Persisted language in localStorage (if valid).
 * 2) Browser preferred languages matching ES/EN/FR/DE/PT.
 * 3) Clean fallback to Spanish ('es').
 */
export function detectInitialLanguage(
  storage?: Storage,
  navigatorLangs?: readonly string[]
): LanguageCode {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (store) {
    try {
      const saved = store.getItem(LANGUAGE_STORAGE_KEY);
      if (isLanguageCode(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
  }

  const langs: readonly string[] =
    navigatorLangs ??
    (typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);

  for (const raw of langs) {
    if (typeof raw !== 'string') continue;
    const prefix = raw.trim().toLowerCase().split(/[-_]/)[0];
    if (isLanguageCode(prefix)) return prefix;
  }

  return 'es';
}

export function saveLanguagePreference(lang: LanguageCode, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Resolves a translation key with automatic fallback to ES then EN,
 * ensuring no empty strings or raw keys like "nav.home" ever leak to the UI.
 */
export function translateKey(
  lang: LanguageCode,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.es;
  let template = dict[key] || TRANSLATIONS.es[key] || TRANSLATIONS.en[key] || '';
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      template = template.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return template;
}

export function getLocalizedStage(lang: LanguageCode, levelId: AcademicLevelId) {
  return {
    shortLabel: translateKey(lang, `level.${levelId}.short` as TranslationKey),
    label: translateKey(lang, `level.${levelId}.label` as TranslationKey),
    ageRange: translateKey(lang, `level.${levelId}.age` as TranslationKey),
    tagline: translateKey(lang, `level.${levelId}.tagline` as TranslationKey),
    pedagogyNote: translateKey(lang, `level.${levelId}.note` as TranslationKey),
  };
}

export function getLocalizedSubjectName(lang: LanguageCode, subjectId: SubjectId): string {
  return translateKey(lang, `subject.${subjectId}` as TranslationKey);
}

const LEAGUE_NAMES: Record<string, Record<LanguageCode, string>> = {
  bronce: { es: 'Bronce', en: 'Bronze', fr: 'Bronze', de: 'Bronze', pt: 'Bronze' },
  plata: { es: 'Plata', en: 'Silver', fr: 'Argent', de: 'Silber', pt: 'Prata' },
  oro: { es: 'Oro', en: 'Gold', fr: 'Or', de: 'Gold', pt: 'Ouro' },
  diamante: { es: 'Diamante', en: 'Diamond', fr: 'Diamant', de: 'Diamant', pt: 'Diamante' },
};

export function getLocalizedLeagueName(lang: LanguageCode, leagueIdOrName: string): string {
  const normalized = leagueIdOrName.trim().toLowerCase().replace(/^liga\s+/, '');
  return LEAGUE_NAMES[normalized]?.[lang] ?? leagueIdOrName;
}

const TOPIC_PREFIX: Record<LanguageCode, string> = {
  es: 'Tema',
  en: 'Topic',
  fr: 'Thème',
  de: 'Thema',
  pt: 'Tema',
};

/**
 * Phrase glossary for clean multilingual rendering of topic titles across all 4 stages.
 * Any unrecognized Spanish remainder falls back cleanly without breaking layout.
 */
const STEM_TITLE_GLOSSARY: Array<[RegExp, Record<Exclude<LanguageCode, 'es'>, string>]> = [
  [/Números Reales, Potencias y Radicales/gi, { en: 'Real Numbers, Powers & Radicals', fr: 'Nombres Réels, Puissances et Radicaux', de: 'Reelle Zahlen, Potenzen & Wurzeln', pt: 'Números Reais, Potências e Radicais' }],
  [/Álgebra Lineal/gi, { en: 'Linear Algebra', fr: 'Algèbre Linéaire', de: 'Lineare Algebra', pt: 'Álgebra Linear' }],
  [/Matrices y Determinantes/gi, { en: 'Matrices & Determinants', fr: 'Matrices et Déterminants', de: 'Matrizen & Determinanten', pt: 'Matrizes e Determinantes' }],
  [/Sistemas de Ecuaciones Lineales/gi, { en: 'Systems of Linear Equations', fr: 'Systèmes d’Équations Linéaires', de: 'Lineare Gleichungssysteme', pt: 'Sistemas de Equações Lineares' }],
  [/Geometría Analítica/gi, { en: 'Analytic Geometry', fr: 'Géométrie Analytique', de: 'Analytische Geometrie', pt: 'Geometria Analítica' }],
  [/Límites y Continuidad/gi, { en: 'Limits & Continuity', fr: 'Limites et Continuité', de: 'Grenzwerte & Stetigkeit', pt: 'Limites e Continuidade' }],
  [/Derivadas y Aplicaciones/gi, { en: 'Derivatives & Applications', fr: 'Dérivées et Applications', de: 'Ableitungen & Anwendungen', pt: 'Derivadas e Aplicações' }],
  [/Integrales/gi, { en: 'Integrals', fr: 'Intégrales', de: 'Integrale', pt: 'Integrais' }],
  [/Cálculo Multivariable/gi, { en: 'Multivariable Calculus', fr: 'Calcul Multivariable', de: 'Mehrdimensionale Analysis', pt: 'Cálculo Multivariável' }],
  [/Ecuaciones Diferenciales/gi, { en: 'Differential Equations', fr: 'Équations Différentielles', de: 'Differentialgleichungen', pt: 'Equações Diferenciais' }],
  [/Probabilidad y Estadística/gi, { en: 'Probability & Statistics', fr: 'Probabilités et Statistiques', de: 'Wahrscheinlichkeit & Statistik', pt: 'Probabilidade e Estatística' }],
  [/Trigonometría/gi, { en: 'Trigonometry', fr: 'Trigonométrie', de: 'Trigonometrie', pt: 'Trigonometria' }],
  [/Números Complejos/gi, { en: 'Complex Numbers', fr: 'Nombres Complexes', de: 'Komplexe Zahlen', pt: 'Números Complexos' }],
  [/Cinemática/gi, { en: 'Kinematics', fr: 'Cinématique', de: 'Kinematik', pt: 'Cinemática' }],
  [/Dinámica/gi, { en: 'Dynamics', fr: 'Dynamique', de: 'Dynamik', pt: 'Dinâmica' }],
  [/Trabajo, Energía y Potencia/gi, { en: 'Work, Energy & Power', fr: 'Travail, Énergie et Puissance', de: 'Arbeit, Energie & Leistung', pt: 'Trabalho, Energia e Potência' }],
  [/Campo Gravitatorio/gi, { en: 'Gravitational Field', fr: 'Champ Gravitationnel', de: 'Gravitationsfeld', pt: 'Campo Gravitacional' }],
  [/Campo Eléctrico/gi, { en: 'Electric Field', fr: 'Champ Électrique', de: 'Elektrisches Feld', pt: 'Campo Elétrico' }],
  [/Campo Magnético/gi, { en: 'Magnetic Field', fr: 'Champ Magnétique', de: 'Magnetfeld', pt: 'Campo Magnético' }],
  [/Inducción Electromagnética/gi, { en: 'Electromagnetic Induction', fr: 'Induction Électromagnétique', de: 'Elektromagnetische Induktion', pt: 'Indução Eletromagnética' }],
  [/Electromagnetismo/gi, { en: 'Electromagnetism', fr: 'Électromagnétisme', de: 'Elektromagnetismus', pt: 'Eletromagnetismo' }],
  [/Termodinámica/gi, { en: 'Thermodynamics', fr: 'Thermodynamique', de: 'Thermodynamik', pt: 'Termodinâmica' }],
  [/Física Cuántica/gi, { en: 'Quantum Physics', fr: 'Physique Quantique', de: 'Quantenphysik', pt: 'Física Quântica' }],
  [/Física Moderna/gi, { en: 'Modern Physics', fr: 'Physique Moderne', de: 'Moderne Physik', pt: 'Física Moderna' }],
  [/Óptica Geométrica/gi, { en: 'Geometric Optics', fr: 'Optique Géométrique', de: 'Geometrische Optik', pt: 'Ótica Geométrica' }],
  [/Ondas Mecánicas/gi, { en: 'Mechanical Waves', fr: 'Ondes Mécaniques', de: 'Mechanische Wellen', pt: 'Ondas Mecânicas' }],
  [/Estequiometría/gi, { en: 'Stoichiometry', fr: 'Stœchiométrie', de: 'Stöchiometrie', pt: 'Estequiometria' }],
  [/Enlace Químico/gi, { en: 'Chemical Bonding', fr: 'Liaison Chimique', de: 'Chemische Bindung', pt: 'Ligação Química' }],
  [/Equilibrio Químico/gi, { en: 'Chemical Equilibrium', fr: 'Équilibre Chimique', de: 'Chemisches Gleichgewicht', pt: 'Equilíbrio Químico' }],
  [/Química Orgánica/gi, { en: 'Organic Chemistry', fr: 'Chimie Organique', de: 'Organische Chemie', pt: 'Química Orgânica' }],
  [/Electroquímica/gi, { en: 'Electrochemistry', fr: 'Électrochimie', de: 'Elektrochemie', pt: 'Eletroquímica' }],
  [/Ácido-Base/gi, { en: 'Acid-Base', fr: 'Acide-Base', de: 'Säure-Base', pt: 'Ácido-Base' }],
  [/Tabla Periódica/gi, { en: 'Periodic Table', fr: 'Tableau Périodique', de: 'Periodensystem', pt: 'Tabela Periódica' }],
  [/Circuitos Eléctricos/gi, { en: 'Electric Circuits', fr: 'Circuits Électriques', de: 'Elektrische Schaltungen', pt: 'Circuitos Elétricos' }],
  [/Electrónica Digital/gi, { en: 'Digital Electronics', fr: 'Électronique Numérique', de: 'Digitalelektronik', pt: 'Eletrónica Digital' }],
  [/Resistencia de Materiales/gi, { en: 'Mechanics of Materials', fr: 'Résistance des Matériaux', de: 'Festigkeitslehre', pt: 'Resistência dos Materiais' }],
  [/Mecánica de Fluidos/gi, { en: 'Fluid Mechanics', fr: 'Mécanique des Fluides', de: 'Strömungsmechanik', pt: 'Mecânica dos Fluidos' }],
  [/Sistemas de Control/gi, { en: 'Control Systems', fr: 'Systèmes de Commande', de: 'Regelungstechnik', pt: 'Sistemas de Controlo' }],
  [/Fracciones y Decimales/gi, { en: 'Fractions & Decimals', fr: 'Fractions et Décimaux', de: 'Brüche & Dezimalzahlen', pt: 'Frações e Decimais' }],
  [/Geometría Plana/gi, { en: 'Plane Geometry', fr: 'Géométrie Plane', de: 'Ebene Geometrie', pt: 'Geometria Plana' }],
  [/Máquinas Simples/gi, { en: 'Simple Machines', fr: 'Machines Simples', de: 'Einfache Maschinen', pt: 'Máquinas Simples' }],
];

export function translateTopicTitle(
  lang: LanguageCode,
  spanishTitle: string
): { text: string; isFallback: boolean } {
  if (lang === 'es') return { text: spanishTitle, isFallback: false };
  let out = spanishTitle.replace(/^Tema\s+(\d+)\s*:/i, `${TOPIC_PREFIX[lang]} $1:`);
  let matchedGlossary = false;
  for (const [pattern, map] of STEM_TITLE_GLOSSARY) {
    if (pattern.test(out)) {
      out = out.replace(pattern, map[lang]);
      matchedGlossary = true;
    }
  }
  return { text: out, isFallback: !matchedGlossary };
}
