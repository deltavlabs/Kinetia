import React, { useMemo } from 'react';
import katex from 'katex';
import { normalizeToLatex } from '../utils/mathLatex';

export interface MathFormulaProps {
  /** Equation in LaTeX or legacy plain-text/Unicode STEM notation */
  formula: string;
  /** Display block mode (centered larger math) vs inline mode */
  displayMode?: boolean;
  /** Optional accessible label */
  ariaLabel?: string;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  formula,
  displayMode = false,
  ariaLabel,
  className = '',
}) => {
  const html = useMemo(() => {
    const normalized = normalizeToLatex(formula);
    if (!normalized) return '';
    try {
      return katex.renderToString(normalized, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
        maxExpand: 1000,
        maxSize: 50,
        output: 'htmlAndMathml',
      });
    } catch {
      return '';
    }
  }, [formula, displayMode]);

  if (!formula) return null;

  if (!html) {
    return (
      <span className={`text-slate-900 dark:text-slate-100 ${className}`}>
        {formula}
      </span>
    );
  }

  if (displayMode) {
    return (
      <div
        role="math"
        aria-label={ariaLabel ?? formula}
        className={`kinetia-math-block overflow-x-auto max-w-full py-0.5 text-slate-900 dark:text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      role="math"
      aria-label={ariaLabel ?? formula}
      className={`kinetia-math-inline inline-block align-baseline max-w-full overflow-x-auto text-current ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
