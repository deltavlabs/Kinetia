import React, { useMemo } from 'react';
import { parseMathTextSegments } from '../utils/mathLatex';
import { MathFormula } from './MathFormula';

export interface MathTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

/**
 * Renders any prose paragraph, question prompt, MCQ option, flashcard, or worked example
 * mixing regular text with `$ ... $` (inline), `$$ ... $$` (block), or un-delimited
 * mathematical tokens cleanly through KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '', as = 'span' }) => {
  const segments = useMemo(() => parseMathTextSegments(text), [text]);
  const Tag = as;

  return (
    <Tag className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        if (seg.type === 'block-math') {
          return (
            <MathFormula
              key={idx}
              formula={seg.value}
              displayMode
              className="my-2"
            />
          );
        }
        return <MathFormula key={idx} formula={seg.value} displayMode={false} />;
      })}
    </Tag>
  );
};
