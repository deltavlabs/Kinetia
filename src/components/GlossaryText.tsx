import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { tokenizeGlossaryText, type GlossaryEntry } from '../data/glossary';
import { useLanguage } from '../context/LanguageContext';
import { MathText } from './MathText';

interface GlossaryTextProps {
  text: string;
}

function GlossaryTermToken({
  surface,
  entry,
}: {
  surface: string;
  entry: GlossaryEntry;
}) {
  const { lang, t, subjectName } = useLanguage();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const tooltipId = useId();
  const open = hovered || focused || pinned;

  useEffect(() => {
    if (!open || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    if (rect.left < 180) {
      setAlign('left');
    } else if (vw - rect.right < 180) {
      setAlign('right');
    } else {
      setAlign('center');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setPinned(false);
        setHovered(false);
        setFocused(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinned(false);
        setHovered(false);
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
      ? 'right-0'
      : 'left-1/2 -translate-x-1/2';

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        data-testid={`glossary-term-${entry.id}`}
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setPinned((prev) => {
            const next = !prev;
            if (!next) {
              setHovered(false);
              setFocused(false);
            }
            return next;
          });
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="inline font-semibold text-sky-800 dark:text-sky-300 underline decoration-dotted decoration-2 decoration-sky-500/80 dark:decoration-sky-400/80 underline-offset-4 hover:text-sky-600 dark:hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xs cursor-help transition-colors"
      >
        {surface}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          data-testid={`glossary-tooltip-${entry.id}`}
          className={`absolute z-40 ${alignClass} bottom-full mb-2 w-64 sm:w-72 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-3 text-left pointer-events-none`}
        >
          <span className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold text-sky-700 dark:text-sky-400 mb-1">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3 h-3" aria-hidden="true" />
              {entry.term[lang]}
            </span>
            <span className="text-slate-400 dark:text-slate-500">
              {subjectName(entry.category)}
            </span>
          </span>
          <span className="block text-xs font-normal text-slate-700 dark:text-slate-200 leading-relaxed">
            {entry.definition[lang]}
          </span>
          <span className="block mt-1.5 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
            {t('glossary.badge')}
          </span>
        </span>
      )}
    </span>
  );
}

/**
 * Automatically highlights STEM glossary terms in lesson prose with a subtle dotted underline
 * and interactive hover/tap tooltip definitions without pulling students out of the text.
 */
export function GlossaryText({ text }: GlossaryTextProps) {
  const segments = useMemo(() => tokenizeGlossaryText(text), [text]);

  return (
    <>
      {segments.map((seg, idx) =>
        seg.entry ? (
          <GlossaryTermToken
            key={`${seg.entry.id}-${idx}`}
            surface={seg.text}
            entry={seg.entry}
          />
        ) : (
          <MathText key={idx} text={seg.text} />
        )
      )}
    </>
  );
}
