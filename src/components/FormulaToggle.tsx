import { useState } from 'react';
import { ChevronDown, ChevronUp, Sigma } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MathFormula } from './MathFormula';

interface FormulaToggleProps {
  formula: string;
  label?: string;
}

export function FormulaToggle({ formula, label }: FormulaToggleProps) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const displayLabel = label ?? (open ? t('common.hideFormula') : t('common.showFormula'));

  return (
    <div className="border-t border-slate-200 dark:border-slate-800 pt-3 mt-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md py-1 cursor-pointer"
      >
        <Sigma className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{displayLabel}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="mt-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-4 py-3 text-slate-900 dark:text-slate-100 leading-relaxed overflow-x-auto">
          <MathFormula formula={formula} displayMode />
        </div>
      )}
    </div>
  );
}
