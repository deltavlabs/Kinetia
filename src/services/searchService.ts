import { getCoursesByLevel } from '../data/curriculum';
import { EXAM_STAGE_LABELS, getOfficialExams } from '../data/examenes';
import { getFlashcards } from '../data/flashcards';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { MODULES_META } from '../engine/progress';
import type { LanguageCode } from '../locales/translations';
import type { AcademicLevelId, LabId, ModuleId, RouteId, SubjectId } from '../types';

export type SearchResultKind =
  | 'lesson'
  | 'branch'
  | 'minigame'
  | 'flashcard'
  | 'exam'
  | 'lab'
  | 'action'
  | 'language';

export interface SearchResultItem {
  id: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  badge: string;
  academicLevel?: AcademicLevelId;
  subjectId?: SubjectId;
  branchId?: string;
  lessonId?: string;
  moduleId?: ModuleId;
  examId?: string;
  labId?: LabId;
  route?: RouteId;
  languageCode?: LanguageCode;
  score: number;
}

const LAB_SEARCH_ENTRIES: Array<{
  id: LabId;
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  keywords: string;
}> = [
  {
    id: 'orbital',
    title: { es: 'Simulador Orbital "DeltaV"', en: '"DeltaV" Orbital Simulator' },
    subtitle: {
      es: 'Laboratorio interactivo de órbitas en Tierra, Luna y Marte',
      en: 'Interactive orbital playground for Earth, Moon, and Mars',
    },
    keywords: 'orbital deltav cohete espacio gravedad apogeo perigeo escape aeroespacial laboratorio rocket space orbit',
  },
  {
    id: 'circuits',
    title: { es: 'Laboratorio de Circuitos y Osciloscopio', en: 'Circuits & Oscilloscope Lab' },
    subtitle: {
      es: 'Serie, paralelo y circuito RC con electrones animados',
      en: 'Series, parallel, and RC circuits with animated electron flow',
    },
    keywords: 'circuitos osciloscopio ohm resistencias condensador rc electronica voltaje corriente laboratorio circuits oscilloscope resistor capacitor',
  },
  {
    id: 'logic',
    title: { es: 'Simulador de Puertas Lógicas', en: 'Logic Gates Simulator' },
    subtitle: {
      es: 'AND, OR, NOT, NAND, NOR, XOR con tabla de verdad en vivo',
      en: 'AND, OR, NOT, NAND, NOR, XOR with live truth table',
    },
    keywords: 'puertas logicas booleano and or xor nand nor not binario tabla verdad programacion laboratorio logic gates boolean truth table',
  },
  {
    id: 'grapher',
    title: { es: 'Graficadora Interactiva de Funciones', en: 'Interactive Function Grapher' },
    subtitle: {
      es: 'Mini-Desmos con derivada visual e integrales de Riemann',
      en: 'Interactive plotter with visual tangent derivative and Riemann integrals',
    },
    keywords: 'graficadora funciones desmos derivada tangente integral riemann matematicas calculo laboratorio graphing calculus derivative integral',
  },
  {
    id: 'formulas',
    title: { es: 'Formulario Vivo con Despeje Automático', en: 'Live Auto-Solving Formula Sheet' },
    subtitle: {
      es: 'Despeja F=ma, PV=nRT, V=IR, Tsiolkovski con KaTeX y unidades',
      en: 'Solve F=ma, PV=nRT, V=IR, Tsiolkovsky live with KaTeX and units',
    },
    keywords: 'formulario despeje automatico ecuaciones katex unidades fisica quimica laboratorio formula solver physics equations',
  },
];

const QUICK_NAV_ACTIONS: Array<{
  id: string;
  kind: 'minigame' | 'action' | 'language';
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  badge: { es: string; en: string };
  keywords: string;
  moduleId?: ModuleId;
  route?: RouteId;
  languageCode?: LanguageCode;
}> = [
  {
    id: 'quick-trivia',
    kind: 'minigame',
    title: {
      es: 'Kinetia Trivia (Multijugador Online)',
      en: 'Kinetia Trivia (Online Multiplayer)',
    },
    subtitle: {
      es: 'Gira la ruleta de 8 materias y colecciona a Sigma, Newton, Alqui, Torque, Bit, Volt, Delta y Gauss',
      en: 'Spin the 8-subject wheel and collect Sigma, Newton, Alqui, Torque, Bit, Volt, Delta & Gauss',
    },
    badge: { es: 'Juego Online', en: 'Online Game' },
    keywords: 'trivia preguntados multijugador ruleta personajes sigma newton bit volt delta gauss multiplayer',
    moduleId: 'trivia',
  },
  {
    id: 'quick-daily',
    kind: 'minigame',
    title: { es: 'Kinetia Daily (Reto Diario)', en: 'Kinetia Daily (Daily Challenge)' },
    subtitle: {
      es: '5 preguntas diarias estilo Wordle idénticas para todos los jugadores',
      en: '5 daily Wordle-style STEM questions shared worldwide',
    },
    badge: { es: 'Reto Diario', en: 'Daily' },
    keywords: 'daily wordle reto diario racha compartir challenge streak',
    moduleId: 'daily',
  },
  {
    id: 'quick-duel',
    kind: 'minigame',
    title: { es: 'Crear Duelo 1v1 por Enlace', en: 'Create 1v1 Link Duel' },
    subtitle: {
      es: 'Ronda cronometrada de 5 preguntas para retar por WhatsApp o LinkedIn',
      en: 'Timed 5-question round to challenge friends via WhatsApp or LinkedIn',
    },
    badge: { es: 'Duelo 1v1', en: '1v1 Duel' },
    keywords: 'duelo 1v1 reto enlace compartir amigos duel challenge link',
    moduleId: 'duel',
  },
  {
    id: 'quick-verify',
    kind: 'action',
    title: {
      es: 'Verificador Público de Diplomas (/verify)',
      en: 'Public Certificate Verifier (/verify)',
    },
    subtitle: {
      es: 'Comprueba la autenticidad de cualquier certificado oficial de Kinetia',
      en: 'Verify the authenticity of any official Kinetia certificate',
    },
    badge: { es: 'Certificados', en: 'Certificates' },
    keywords: 'verificar diploma certificado codigo qr autenticidad verify certificate',
    route: 'verify',
  },
  {
    id: 'lang-es',
    kind: 'language',
    title: { es: 'Cambiar idioma a Español (ES)', en: 'Switch language to Español (ES)' },
    subtitle: { es: 'Activar interfaz en Español', en: 'Activate Spanish interface' },
    badge: { es: 'Idioma', en: 'Language' },
    keywords: 'idioma lenguaje español spanish es',
    languageCode: 'es',
  },
  {
    id: 'lang-en',
    kind: 'language',
    title: { es: 'Cambiar idioma a English (EN)', en: 'Switch language to English (EN)' },
    subtitle: { es: 'Activar interfaz en Inglés', en: 'Activate English UI' },
    badge: { es: 'Language', en: 'Language' },
    keywords: 'idioma language ingles english en',
    languageCode: 'en',
  },
];

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getDefaultCommandItems(lang: LanguageCode = 'es'): SearchResultItem[] {
  return [
    ...QUICK_NAV_ACTIONS.slice(0, 4).map((a, idx) => ({
      id: a.id,
      kind: a.kind,
      title: a.title[lang],
      subtitle: a.subtitle[lang],
      badge: a.badge[lang],
      moduleId: a.moduleId,
      route: a.route,
      score: 100 - idx,
    })),
    ...LAB_SEARCH_ENTRIES.slice(0, 3).map((lab, idx) => ({
      id: `lab-${lab.id}`,
      kind: 'lab' as const,
      title: lab.title[lang],
      subtitle: lab.subtitle[lang],
      badge: lang === 'en' ? 'Lab' : 'Laboratorio',
      labId: lab.id,
      score: 90 - idx,
    })),
  ];
}

export function searchCatalog(
  rawQuery: string,
  preferredLevel: AcademicLevelId = 'secundaria',
  limit = 16,
  lang: LanguageCode = 'es'
): SearchResultItem[] {
  const q = normalizeText(rawQuery);
  if (!q) return getDefaultCommandItems(lang).slice(0, limit);

  const tokens = q.split(/\s+/).filter(Boolean);
  const results: SearchResultItem[] = [];

  const matchesAllTokens = (haystack: string) => {
    const norm = normalizeText(haystack);
    return tokens.every((tok) => norm.includes(tok));
  };

  // 0. Quick Actions, Viral Games & Language Switches (ES / EN only)
  for (const act of QUICK_NAV_ACTIONS) {
    const hay = `${act.title[lang]} ${act.subtitle[lang]} ${act.title.es} ${act.title.en} ${act.keywords}`;
    if (matchesAllTokens(hay)) {
      const titleHit = normalizeText(act.title[lang]).includes(q) ? 35 : 0;
      results.push({
        id: act.id,
        kind: act.kind,
        title: act.title[lang],
        subtitle: act.subtitle[lang],
        badge: act.badge[lang],
        moduleId: act.moduleId,
        route: act.route,
        languageCode: act.languageCode,
        score: 92 + titleHit,
      });
    }
  }

  // 0.5. Interactive STEM Labs
  for (const lab of LAB_SEARCH_ENTRIES) {
    const hay = `${lab.title[lang]} ${lab.subtitle[lang]} ${lab.title.es} ${lab.title.en} ${lab.keywords}`;
    if (matchesAllTokens(hay)) {
      const titleHit = normalizeText(lab.title[lang]).includes(q) ? 32 : 0;
      results.push({
        id: `lab-${lab.id}`,
        kind: 'lab',
        title: lab.title[lang],
        subtitle: lab.subtitle[lang],
        badge: lang === 'en' ? 'Lab' : 'Laboratorio',
        labId: lab.id,
        score: 88 + titleHit,
      });
    }
  }

  const isEn = lang === 'en';

  // 1. Minigames / Simulators
  for (const mod of MODULES_META) {
    const title = isEn ? (mod.titleEn ?? mod.title) : mod.title;
    const subtitle = isEn ? (mod.subtitleEn ?? mod.subtitle) : mod.subtitle;
    const description = isEn ? (mod.descriptionEn ?? mod.description) : mod.description;
    const area = isEn ? (mod.areaEn ?? mod.area) : mod.area;
    const hay = `${title} ${subtitle} ${description} ${area} ${mod.subject} ${mod.title} ${mod.subtitle}`;
    if (matchesAllTokens(hay)) {
      const titleHit = normalizeText(title).includes(q) ? 30 : 0;
      results.push({
        id: `mod-${mod.id}`,
        kind: 'minigame',
        title,
        subtitle: description,
        badge: isEn ? 'Simulator' : 'Simulador',
        moduleId: mod.id,
        score: 80 + titleHit,
      });
    }
  }

  // 2. Branches & Lessons across all 4 academic levels & 8 subjects
  const coursesMap = getCoursesByLevel(lang);
  for (const levelMeta of ACADEMIC_LEVELS) {
    const levelBoost = levelMeta.id === preferredLevel ? 22 : 0;
    const levelShort = isEn ? levelMeta.shortLabelEn : levelMeta.shortLabel;
    const levelLabel = isEn ? levelMeta.labelEn : levelMeta.label;
    const subjects = coursesMap[levelMeta.id];
    for (const subject of subjects) {
      for (const branch of subject.branches) {
        const branchHay = `${branch.title} ${branch.description} ${subject.title} ${levelLabel}`;
        if (matchesAllTokens(branchHay)) {
          const titleHit = normalizeText(branch.title).includes(q) ? 25 : 0;
          results.push({
            id: `branch-${branch.id}`,
            kind: 'branch',
            title: branch.title,
            subtitle: `${subject.title} · ${branch.description}`,
            badge: levelShort,
            academicLevel: levelMeta.id,
            subjectId: subject.id,
            branchId: branch.id,
            score: 65 + levelBoost + titleHit,
          });
        }

        for (const lesson of branch.lessons) {
          const lessonHay = `${lesson.title} ${lesson.summary} ${lesson.formula} ${lesson.conceptSteps.join(' ')} ${branch.title} ${subject.title}`;
          if (matchesAllTokens(lessonHay)) {
            const titleHit = normalizeText(lesson.title).includes(q) ? 30 : 0;
            const formulaHit = normalizeText(lesson.formula).includes(q) ? 18 : 0;
            results.push({
              id: `lesson-${lesson.id}`,
              kind: 'lesson',
              title: lesson.title,
              subtitle: `${branch.title} · ${lesson.summary}`,
              badge: `${isEn ? 'Lesson' : 'Lección'} · ${levelShort}`,
              academicLevel: levelMeta.id,
              subjectId: subject.id,
              branchId: branch.id,
              lessonId: lesson.id,
              score: 60 + levelBoost + titleHit + formulaHit,
            });
          }
        }
      }

      // 3. Localized Flashcards for this level & subject
      for (const fc of getFlashcards(levelMeta.id, subject.id, lang)) {
        if (fc.id.startsWith('fc-auto-')) continue;
        const fcHay = `${fc.topic} ${fc.front} ${fc.back} ${fc.formula ?? ''}`;
        if (matchesAllTokens(fcHay)) {
          results.push({
            id: `fc-${fc.id}`,
            kind: 'flashcard',
            title: fc.front,
            subtitle: `${fc.topic} · ${fc.back}`,
            badge: `Flashcard · ${levelShort}`,
            academicLevel: fc.levelId,
            subjectId: fc.subjectId,
            score: 48 + (fc.levelId === preferredLevel ? 18 : 0),
          });
        }
      }
    }
  }

  // 4. Official Exams (localized)
  const localizedExams = getOfficialExams(lang);
  for (const exam of localizedExams) {
    const exTags = exam.exercises.map((e) => `${e.title} ${e.topicTag}`).join(' ');
    const stageTag = isEn
      ? exam.stage === 'secundaria'
        ? 'Secondary'
        : exam.stage === 'bachillerato'
        ? 'High School / PAU'
        : 'University'
      : EXAM_STAGE_LABELS[exam.stage];
    const examHay = `${exam.title} ${exam.subjectLabel} ${exam.institution} ${exam.institutionShort} ${exam.year} ${exam.callLabel} ${stageTag} ${exTags}`;
    if (matchesAllTokens(examHay)) {
      const titleHit = normalizeText(`${exam.title} ${exam.institutionShort} ${exam.subjectLabel}`).includes(q) ? 28 : 0;
      const levelBoost = exam.stage === preferredLevel ? 20 : 0;
      results.push({
        id: `exam-${exam.id}`,
        kind: 'exam',
        title: `${exam.title} (${exam.year})`,
        subtitle: `${exam.institution} · ${exam.subjectLabel}`,
        badge: `${isEn ? 'Exam' : 'Examen'} · ${exam.institutionShort}`,
        academicLevel: exam.stage,
        subjectId: exam.subjectId,
        examId: exam.id,
        score: 74 + titleHit + levelBoost,
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}
