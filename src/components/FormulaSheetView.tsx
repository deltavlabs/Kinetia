import React from 'react';
import { Printer, Sparkles } from 'lucide-react';
import { ContentFallbackNotice, useLanguage } from '../context/LanguageContext';
import type { AcademicLevelId, SubjectId } from '../types';
import { getFormulaSheet } from '../data/formulaSheets';
import { MathFormula } from './MathFormula';

interface FormulaSheetViewProps {
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  hideFallbackNotice?: boolean;
}

export const FormulaSheetView: React.FC<FormulaSheetViewProps> = ({
  levelId,
  subjectId,
  hideFallbackNotice = false,
}) => {
  const { lang, t, subjectName, stageText } = useLanguage();
  const sheet = getFormulaSheet(levelId, subjectId, lang);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {t('courses.formulaSheetEyebrow')}
            </p>
            {!(hideFallbackNotice || sheet.isBilingual) && <ContentFallbackNotice />}
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {t('courses.tabFormulas')} — {subjectName(subjectId)} ({stageText(levelId).shortLabel})
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{sheet.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-3 transition-colors shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          {t('courses.formulaSheetPrint')}
        </button>
      </div>

      {/* Printable 1-Page Sheet */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {t('courses.formulaSheetBrand')}
            </p>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {subjectName(subjectId)} · {stageText(levelId).shortLabel}
            </h4>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {sheet.subtitle}
          </span>
        </div>

        {sheet.constants.length > 0 && (
          <div className="mb-6 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 p-4 print-break-avoid">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              {t('courses.formulaSheetConstants')}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {sheet.constants.map((c) => (
                <div
                  key={c.symbol}
                  className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2"
                >
                  <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-200 overflow-x-auto">
                    <MathFormula formula={`${c.symbol} = ${c.value}`} />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {c.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="formula-sheet-print grid grid-cols-1 md:grid-cols-2 gap-4">
          {sheet.categories.map((cat) => (
            <section
              key={cat.heading}
              className="print-break-avoid rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-4"
            >
              <h5 className="text-sm font-extrabold text-slate-900 dark:text-white pb-2 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                {cat.heading}
              </h5>
              <ul className="space-y-2.5">
                {cat.entries.map((entry) => (
                  <li key={entry.name} className="text-xs">
                    <div className="font-bold text-slate-700 dark:text-slate-300">{entry.name}</div>
                    <div className="text-indigo-900 dark:text-indigo-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 mt-1 overflow-x-auto">
                      <MathFormula formula={entry.expression} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
