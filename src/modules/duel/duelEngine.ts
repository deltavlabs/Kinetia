/**
 * Pure serverless 1v1 Link Duel engine.
 * Encodes seed + challenger score + time into a compact URL-safe Base64 token (`/?duel=<token>`).
 */

import type { AcademicLevelId } from '../../types';
import { pickDeterministicQuestions, type QuestionBankItem } from '../../data/curriculum';

export interface DuelChallengePayload {
  seed: string;
  challengerName: string;
  score: number; // 0..5
  timeMs: number;
  levelId: AcademicLevelId;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = typeof btoa === 'function' ? btoa(binary) : Buffer.from(bytes).toString('base64');
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(token: string): string {
  const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const padded = normalized + pad;
  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(padded, 'base64').toString('utf8');
}

export function encodeDuelPayload(payload: DuelChallengePayload): string {
  const compact = {
    s: payload.seed,
    n: payload.challengerName.slice(0, 28),
    p: Math.max(0, Math.min(5, Math.round(payload.score))),
    t: Math.max(100, Math.round(payload.timeMs)),
    l: payload.levelId,
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeDuelPayload(token: string): DuelChallengePayload | null {
  try {
    const raw = fromBase64Url(token.trim());
    const parsed = JSON.parse(raw) as {
      s?: string;
      n?: string;
      p?: number;
      t?: number;
      l?: AcademicLevelId;
    };
    if (!parsed || typeof parsed.s !== 'string' || typeof parsed.n !== 'string') {
      return null;
    }
    const validLevels: AcademicLevelId[] = ['primaria', 'secundaria', 'bachillerato', 'universidad'];
    const levelId: AcademicLevelId = validLevels.includes(parsed.l as AcademicLevelId)
      ? (parsed.l as AcademicLevelId)
      : 'bachillerato';
    return {
      seed: parsed.s,
      challengerName: parsed.n,
      score: Math.max(0, Math.min(5, Number(parsed.p) || 0)),
      timeMs: Math.max(100, Number(parsed.t) || 15000),
      levelId,
    };
  } catch {
    return null;
  }
}

export function getDuelQuestions(
  seed: string,
  levelId: AcademicLevelId,
  lang: 'es' | 'en' = 'es'
): QuestionBankItem[] {
  return pickDeterministicQuestions(`kinetia-duel-${seed}`, 5, {
    levelId,
    crossSubject: true,
    lang,
  });
}

export function compareDuelOutcome(
  myScore: number,
  myTimeMs: number,
  challengerScore: number,
  challengerTimeMs: number
): 'win' | 'loss' | 'draw' {
  if (myScore > challengerScore) return 'win';
  if (myScore < challengerScore) return 'loss';
  if (myTimeMs < challengerTimeMs) return 'win';
  if (myTimeMs > challengerTimeMs) return 'loss';
  return 'draw';
}

export function generateDuelSeed(): string {
  const rand = Math.floor(Math.random() * 1e6).toString(36).toUpperCase();
  const ts = (Date.now() % 100000).toString(36).toUpperCase();
  return `D${ts}${rand}`;
}
