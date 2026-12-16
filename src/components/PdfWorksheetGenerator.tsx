import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileText, Printer, RefreshCw } from 'lucide-react';
import type { AcademicLevelId, SubjectId } from '../types';
import { ACADEMIC_LEVELS } from '../data/academicLevels';
import { SUBJECT_DIRECTORY, pickDeterministicQuestions } from '../data/curriculum';
import { useLanguage } from '../context/LanguageContext';
import { MathFormula } from './MathFormula';
import { MathText } from './MathText';

interface PdfWorksheetGeneratorProps {
  defaultLevel?: AcademicLevelId;
}

export function PdfWorksheetGenerator({ defaultLevel = 'bachillerato' }: PdfWorksheetGeneratorProps) {
  const { lang, subjectName, stageText } = useLanguage();
  const isEn = lang === 'en';
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>('matematicas');
  const [levelId, setLevelId] = useState<AcademicLevelId>(defaultLevel);
  const [count, setCount] = useState<5 | 10 | 15>(10);
  const [seedNonce, setSeedNonce] = useState(1);

  const questions = useMemo(
    () =>
      pickDeterministicQuestions(`worksheet-${subjectId}-${levelId}-${count}-${seedNonce}`, count, {
        levelId,
        subjectId: subjectId === 'all' ? undefined : subjectId,
        crossSubject: subjectId === 'all',
        lang,
      }),
    [subjectId, levelId, count, seedNonce, lang]
  );

  const subjectTitle =
    subjectId === 'all'
      ? isEn
        ? 'STEM Mix (8 Subjects)'
        : 'Mix STEM (8 Asignaturas)'
      : subjectName(subjectId);
  const stageLabel = stageText(levelId).label;

  const handlePrintWorksheet = () => {
    const htmlEl = document.documentElement;
    htmlEl.classList.add('printing-worksheet');
    const cleanup = () => {
      htmlEl.classList.remove('printing-worksheet');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(cleanup, 1200);
    }, 80);
  };

  const printablePortal =
    typeof document !== 'undefined'
      ? createPortal(
          <div className="worksheet-print-root hidden">
            <div className="p-8 bg-white text-slate-900 space-y-6">
              {/* Page 1 Header */}
              <div className="border-b-2 border-slate-900 pb-4 flex items-end justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700">
                    {isEn
                      ? 'KINETIA · DeltaV Labs · Printable Practice Worksheet'
                      : 'KINETIA · DeltaV Labs · Hoja de Ejercicios Imprimible'}
                  </p>
                  <h1 className="text-2xl font-black mt-1">
                    {subjectTitle} — {stageLabel}
                  </h1>
                </div>
                <div className="text-right text-xs text-slate-600 space-y-1">
                  <div>{isEn ? 'Name: ___________________________' : 'Nombre: ___________________________'}</div>
                  <div>
                    {isEn
                      ? `Date: ____ / ____ / 2026 · ${questions.length} exercises`
                      : `Fecha: ____ / ____ / 2026 · ${questions.length} ejercicios`}
                  </div>
                </div>
              </div>

              {/* Exercises */}
              <div className="space-y-4">
                {questions.map((q, idx) => (
                  <div key={q.id} className="print-break-avoid border border-slate-300 rounded-xl p-4 space-y-2">
                    <div className="text-xs font-bold text-slate-500">
                      {isEn ? `Exercise ${idx + 1}` : `Ejercicio ${idx + 1}`} · {q.topic}
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      <MathText text={q.prompt} />
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-start gap-1.5">
                          <span className="font-bold">{String.fromCharCode(65 + oIdx)})</span>
                          <MathText text={opt} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Page 2: Answer Key & Explanations */}
              <div className="worksheet-page-break pt-4 space-y-4">
                <div className="border-b-2 border-slate-900 pb-3">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                    {isEn
                      ? 'Official Answer Key · Kinetia (kinetia-edu.vercel.app)'
                      : 'Solucionario Oficial · Kinetia (kinetia-edu.vercel.app)'}
                  </p>
                  <h2 className="text-xl font-black mt-1">
                    {isEn
                      ? `Answers & Explanations — ${subjectTitle}`
                      : `Respuestas y Explicaciones — ${subjectTitle}`}
                  </h2>
                </div>
                <div className="space-y-3">
                  {questions.map((q, idx) => (
                    <div key={`sol-${q.id}`} className="print-break-avoid border-b border-slate-200 pb-2.5 text-xs space-y-1">
                      <div className="font-bold text-slate-900">
                        {idx + 1}. {isEn ? 'Correct answer:' : 'Respuesta correcta:'}{' '}
                        <span className="text-emerald-700">
                          {String.fromCharCode(65 + q.correctIndex)}) <MathText text={q.options[q.correctIndex]} />
                        </span>
                      </div>
                      <p className="text-slate-700">
                        <MathText text={q.explanation} />
                      </p>
                      {q.formula && (
                        <div className="pt-0.5 text-sky-800">
                          <MathFormula formula={q.formula} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div data-testid="pdf-worksheet-generator" className="space-y-3.5 text-xs">
      <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-extrabold">
        <FileText className="w-4 h-4" />
        <span>
          {isEn
            ? 'PDF Practice Worksheet Generator (With Answer Key)'
            : 'Generador de Hojas de Ejercicios PDF (Con Solucionario)'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="ws-subject" className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
            {isEn ? 'Subject' : 'Asignatura'}
          </label>
          <select
            id="ws-subject"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value as SubjectId | 'all')}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:text-white"
          >
            <option value="all">{isEn ? 'STEM Mix (8 subjects)' : 'Mix STEM (8 asignaturas)'}</option>
            {Object.values(SUBJECT_DIRECTORY).map((s) => (
              <option key={s.id} value={s.id}>
                {subjectName(s.id)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ws-stage" className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
            {isEn ? 'Academic Stage' : 'Etapa Académica'}
          </label>
          <select
            id="ws-stage"
            value={levelId}
            onChange={(e) => setLevelId(e.target.value as AcademicLevelId)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:text-white"
          >
            {ACADEMIC_LEVELS.map((l) => {
              const st = stageText(l.id);
              return (
                <option key={l.id} value={l.id}>
                  {st.shortLabel} ({st.ageRange})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-slate-600 dark:text-slate-300">
          {isEn ? 'Count:' : 'Cantidad:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {([5, 10, 15] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCount(n)}
              className={`px-3 py-1 rounded-lg border font-bold cursor-pointer ${
                count === n
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {isEn ? `${n} exercises` : `${n} ejercicios`}
            </button>
          ))}
        </div>
      </div>

      {/* Preview of first 3 questions with KaTeX */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2 max-h-44 overflow-y-auto">
        <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
          {isEn
            ? `Preview (${questions.length} questions ready · Page 1 Exercises / Page 2 Solutions)`
            : `Vista previa (${questions.length} preguntas listas · Página 1 Ejercicios / Página 2 Soluciones)`}
        </div>
        {questions.slice(0, 3).map((q, idx) => (
          <div key={q.id} className="border-t border-slate-200 dark:border-slate-800 pt-1.5">
            <span className="font-bold text-slate-800 dark:text-slate-100">
              {idx + 1}. <MathText text={q.prompt} />
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSeedNonce((s) => s + 1)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {isEn ? 'Shuffle' : 'Mezclar'}
        </button>
        <button
          type="button"
          data-testid="print-worksheet-btn"
          onClick={handlePrintWorksheet}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 font-extrabold cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          {isEn ? 'Print / Save PDF' : 'Imprimir / Guardar PDF'}
        </button>
      </div>

      {printablePortal}
    </div>
  );
}
