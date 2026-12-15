import test from 'node:test';
import assert from 'node:assert/strict';
import { GLOSSARY_ENTRIES, tokenizeGlossaryText } from '../data/glossary';
import { getCurriculumForLevel } from '../data/curriculum';
import {
  buildLinkedInCertUrl,
  createOrGetDemoCertificate,
  getStageCompletionStats,
  getSubjectCompletionStats,
  syncEarnedCertificates,
  verifyCertificateById,
} from './certificatesService';
import {
  buildBackupPayload,
  parseAndValidateBackupJson,
  sanitizeExternalUrl,
} from './backupAndPrefsService';
import { createDefaultProgress } from '../engine/progress';

test('Glossary tokenizer matches STEM terms case/accent-insensitively with word boundaries', () => {
  const sample =
    'La Ley de Ohm relaciona el voltaje con la resistencia; la derivada mide cambios y la entropía crece.';
  const segs = tokenizeGlossaryText(sample);
  const matchedIds = segs.filter((s) => s.entry).map((s) => s.entry!.id);
  assert.ok(matchedIds.includes('ley-de-ohm'));
  assert.ok(matchedIds.includes('voltaje'));
  assert.ok(matchedIds.includes('resistencia'));
  assert.ok(matchedIds.includes('derivada'));
  assert.ok(matchedIds.includes('entropia'));
  // Reconstructing segments reproduces exact input string
  assert.equal(segs.map((s) => s.text).join(''), sample);
});

test('All glossary entries provide non-empty definitions across all 5 languages', () => {
  assert.ok(GLOSSARY_ENTRIES.length >= 20);
  for (const entry of GLOSSARY_ENTRIES) {
    for (const lang of ['es', 'en', 'fr', 'de', 'pt'] as const) {
      assert.ok(entry.term[lang].trim().length > 0, `Missing term ${entry.id}.${lang}`);
      assert.ok(entry.definition[lang].trim().length > 10, `Missing definition ${entry.id}.${lang}`);
    }
  }
});

test('Certificates service auto-unlocks Level 1 Subject and Level 2 Stage Honors diplomas', () => {
  const primariaSubjects = getCurriculumForLevel('primaria');
  const completedLessons: Record<string, boolean> = {};

  // Complete 100% of first subject only
  const firstSubj = primariaSubjects[0];
  for (const br of firstSubj.branches) {
    for (const lesson of br.lessons) {
      completedLessons[lesson.id] = true;
    }
  }

  const subjStats = getSubjectCompletionStats('primaria', firstSubj.id, completedLessons);
  assert.equal(subjStats.isComplete, true);
  assert.equal(subjStats.pct, 100);

  const step1 = syncEarnedCertificates([], 'Ada Lovelace', completedLessons, new Date('2026-05-10T12:00:00Z'));
  assert.equal(step1.newlyIssued.length, 1);
  assert.equal(step1.newlyIssued[0].tier, 'subject');
  assert.match(step1.newlyIssued[0].id, /^CERT-2026-[A-Z]{3}-\d{4}$/);

  // Complete ALL remaining subjects in Primaria -> triggers Level 2 Stage Honors Diploma
  for (const subj of primariaSubjects) {
    for (const br of subj.branches) {
      for (const lesson of br.lessons) {
        completedLessons[lesson.id] = true;
      }
    }
  }
  const stageStats = getStageCompletionStats('primaria', completedLessons);
  assert.equal(stageStats.isComplete, true);

  const step2 = syncEarnedCertificates(
    step1.certificates,
    'Ada Lovelace',
    completedLessons,
    new Date('2026-05-12T12:00:00Z')
  );
  const honors = step2.certificates.find((c) => c.tier === 'stage' && c.academicLevel === 'primaria');
  assert.ok(honors, 'Expected Level 2 Stage Honors Diploma to be issued');
  assert.match(honors.id, /^HON-2026-PRI-\d{4}$/);
  assert.equal(honors.subjectsCompleted?.length, primariaSubjects.length);

  // Verification lookup (case-insensitive)
  assert.equal(verifyCertificateById(step2.certificates, honors.id.toLowerCase())?.id, honors.id);
  assert.equal(verifyCertificateById(step2.certificates, 'CERT-9999-NOPE-0000'), null);

  // LinkedIn URL format check
  const linkedInUrl = buildLinkedInCertUrl(honors, 'https://kinetia.example/');
  assert.ok(linkedInUrl.startsWith('https://www.linkedin.com/profile/add?'));
  assert.ok(linkedInUrl.includes('startTask=CERTIFICATION_NAME'));
  assert.ok(linkedInUrl.includes(`certId=${honors.id}`));
  assert.ok(linkedInUrl.includes('organizationName=Kinetia+STEM+Academy'));
});

test('Demo certificates can be created, verified, and backed up/restored via JSON', () => {
  const demo = createOrGetDemoCertificate([], 'stage', 'Alan Turing', 'bachillerato', 'fisica');
  assert.equal(demo.certificate.isDemo, true);
  assert.equal(demo.certificate.tier, 'stage');
  assert.equal(verifyCertificateById(demo.certificates, demo.certificate.id)?.studentName, 'Alan Turing');

  const progress = { ...createDefaultProgress('dark', 'bachillerato'), xp: 420, coins: 90 };
  const payload = buildBackupPayload({
    progress,
    studyTools: { favorites: {}, notes: {}, plannedExams: [] },
    certificates: demo.certificates,
    a11y: { highContrast: true, highReadability: true },
    account: {
      id: 'acc_1',
      username: 'alan',
      displayName: 'Alan Turing',
      email: 'alan@example.com',
      isGuest: false,
      friendCode: 'KIN-1234',
      avatar: { color: 'sky', icon: 'orbit' },
      academicLevel: 'bachillerato',
      createdAt: '2026-01-01T00:00:00Z',
    },
  });

  const restored = parseAndValidateBackupJson(JSON.stringify(payload));
  assert.equal(restored.ok, true);
  if (restored.ok) {
    assert.equal(restored.data.progress.xp, 420);
    assert.equal(restored.data.a11y.highContrast, true);
    assert.equal(restored.data.a11y.highReadability, true);
    assert.equal(restored.data.certificates.length, 1);
    assert.equal(restored.data.certificates[0].id, demo.certificate.id);
  }

  // Reject malformed/wrong-schema JSON safely
  assert.equal(parseAndValidateBackupJson('{not json').ok, false);
  assert.equal(parseAndValidateBackupJson(JSON.stringify({ schema: 'other' })).ok, false);

  // Reject javascript: URLs in creator profile links
  assert.equal(
    sanitizeExternalUrl('javascript:alert(1)', 'https://github.com/default'),
    'https://github.com/default'
  );
  assert.equal(
    sanitizeExternalUrl('https://github.com/kinetia-dev', 'https://github.com/default'),
    'https://github.com/kinetia-dev'
  );
});
