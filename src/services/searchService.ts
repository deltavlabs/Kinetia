import { CURRICULUM_BY_LEVEL } from '../data/curriculum';
import { EXAM_STAGE_LABELS, OFFICIAL_EXAMS } from '../data/examenes';
import { FLASHCARDS } from '../data/flashcards';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { MODULES_META } from '../engine/progress';
import type { AcademicLevelId, ModuleId, SubjectId } from '../types';

export type SearchResultKind = 'lesson' | 'branch' | 'minigame' | 'flashcard' | 'exam';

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
  score: number;
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchCatalog(
  rawQuery: string,
  preferredLevel: AcademicLevelId = 'secundaria',
  limit = 16
): SearchResultItem[] {
  const q = normalizeText(rawQuery);
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);
  const results: SearchResultItem[] = [];

  const matchesAllTokens = (haystack: string) => {
    const norm = normalizeText(haystack);
    return tokens.every((tok) => norm.includes(tok));
  };

  // 1. Minigames / Simulators
  for (const mod of MODULES_META) {
    const hay = `${mod.title} ${mod.subtitle} ${mod.description} ${mod.subject}`;
    if (matchesAllTokens(hay)) {
      const titleHit = normalizeText(mod.title).includes(q) ? 30 : 0;
      results.push({
        id: `mod-${mod.id}`,
        kind: 'minigame',
        title: mod.title,
        subtitle: mod.description,
        badge: 'Simulador',
        moduleId: mod.id,
        score: 80 + titleHit,
      });
    }
  }

  // 2. Branches & Lessons across all 4 academic levels (boosting current level)
  for (const levelMeta of ACADEMIC_LEVELS) {
    const levelBoost = levelMeta.id === preferredLevel ? 22 : 0;
    const subjects = CURRICULUM_BY_LEVEL[levelMeta.id];
    for (const subject of subjects) {
      for (const branch of subject.branches) {
        const branchHay = `${branch.title} ${branch.description} ${subject.title} ${levelMeta.label}`;
        if (matchesAllTokens(branchHay)) {
          const titleHit = normalizeText(branch.title).includes(q) ? 25 : 0;
          results.push({
            id: `branch-${branch.id}`,
            kind: 'branch',
            title: branch.title,
            subtitle: `${subject.title} · ${branch.description}`,
            badge: levelMeta.shortLabel,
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
              subtitle: `${branch.title} · ${lesson.formula}`,
              badge: `Lección · ${levelMeta.shortLabel}`,
              academicLevel: levelMeta.id,
              subjectId: subject.id,
              branchId: branch.id,
              lessonId: lesson.id,
              score: 60 + levelBoost + titleHit + formulaHit,
            });
          }
        }
      }
    }
  }

  // 3. Flashcards
  for (const fc of FLASHCARDS) {
    const fcHay = `${fc.topic} ${fc.front} ${fc.back} ${fc.formula ?? ''}`;
    if (matchesAllTokens(fcHay)) {
      const levelBoost = fc.levelId === preferredLevel ? 18 : 0;
      results.push({
        id: `fc-${fc.id}`,
        kind: 'flashcard',
        title: fc.front,
        subtitle: `${fc.topic} · ${fc.formula ?? fc.back}`,
        badge: `Flashcard · ${fc.levelId.slice(0, 4).toUpperCase()}`,
        academicLevel: fc.levelId,
        subjectId: fc.subjectId,
        score: 48 + levelBoost,
      });
    }
  }

  // 4. Official Exams (PAU / EBAU / ESO / University)
  for (const exam of OFFICIAL_EXAMS) {
    const exTags = exam.exercises.map((e) => `${e.title} ${e.topicTag}`).join(' ');
    const examHay = `${exam.title} ${exam.subjectLabel} ${exam.institution} ${exam.institutionShort} ${exam.year} ${exam.callLabel} ${EXAM_STAGE_LABELS[exam.stage]} ${exTags}`;
    if (matchesAllTokens(examHay)) {
      const titleHit = normalizeText(`${exam.title} ${exam.institutionShort} ${exam.subjectLabel}`).includes(q) ? 28 : 0;
      const levelBoost = exam.stage === preferredLevel ? 20 : 0;
      results.push({
        id: `exam-${exam.id}`,
        kind: 'exam',
        title: `${exam.title} (${exam.year})`,
        subtitle: `${exam.institution} · ${exam.subjectLabel}`,
        badge: `Examen · ${exam.institutionShort}`,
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
