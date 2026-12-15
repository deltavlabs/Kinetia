export type FailedQuestionSource = 'lesson' | 'exam' | 'quiz' | 'blitz' | 'trivia' | 'daily' | 'duel';

export interface FailedQuestionItem {
  id: string;
  source: FailedQuestionSource;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  formula?: string;
  failedAt: string;
  attempts: number;
}

export type NewFailedQuestionInput = Omit<FailedQuestionItem, 'failedAt' | 'attempts'>;

export const FAILED_QUESTIONS_KEY = 'kinetia_failed_questions_v1';
const MAX_STORED_ERRORS = 120;

export function loadFailedQuestions(): FailedQuestionItem[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(FAILED_QUESTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FailedQuestionItem =>
        item &&
        typeof item.id === 'string' &&
        typeof item.prompt === 'string' &&
        Array.isArray(item.options) &&
        typeof item.correctIndex === 'number'
    );
  } catch {
    return [];
  }
}

export function saveFailedQuestions(items: FailedQuestionItem[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(FAILED_QUESTIONS_KEY, JSON.stringify(items.slice(0, MAX_STORED_ERRORS)));
  } catch {
    // Ignore quota errors
  }
}

export function recordFailedQuestion(
  existing: FailedQuestionItem[],
  incoming: NewFailedQuestionInput
): FailedQuestionItem[] {
  if (!incoming.id || !incoming.prompt || !Array.isArray(incoming.options) || incoming.options.length < 2) {
    return existing;
  }
  const now = new Date().toISOString();
  const idx = existing.findIndex((item) => item.id === incoming.id);
  let next: FailedQuestionItem[];
  if (idx >= 0) {
    const updated: FailedQuestionItem = {
      ...existing[idx],
      ...incoming,
      failedAt: now,
      attempts: (existing[idx].attempts || 1) + 1,
    };
    next = [updated, ...existing.filter((_, i) => i !== idx)];
  } else {
    const created: FailedQuestionItem = {
      ...incoming,
      failedAt: now,
      attempts: 1,
    };
    next = [created, ...existing];
  }
  const trimmed = next.slice(0, MAX_STORED_ERRORS);
  saveFailedQuestions(trimmed);
  return trimmed;
}

export function resolveFailedQuestion(existing: FailedQuestionItem[], id: string): FailedQuestionItem[] {
  const next = existing.filter((item) => item.id !== id);
  saveFailedQuestions(next);
  return next;
}

export function clearFailedQuestions(): FailedQuestionItem[] {
  saveFailedQuestions([]);
  return [];
}
