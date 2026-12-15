import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileCheck2, Gamepad2, Layers, Search, Sparkles, X } from 'lucide-react';
import { searchCatalog, type SearchResultItem } from '../services/searchService';
import type { AcademicLevelId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface GlobalSearchModalProps {
  open: boolean;
  academicLevel: AcademicLevelId;
  onClose: () => void;
  onSelectResult: (item: SearchResultItem) => void;
}

const QUICK_TERMS = ['PAU', 'MIT', 'Ohm', 'Derivadas', 'Átomo', 'PV = nRT', 'Maxwell'];

export function GlobalSearchModal({
  open,
  academicLevel,
  onClose,
  onSelectResult,
}: GlobalSearchModalProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(
    () => searchCatalog(query, academicLevel, 14),
    [query, academicLevel]
  );

  if (!open) return null;

  const renderIcon = (kind: SearchResultItem['kind']) => {
    if (kind === 'exam') return <FileCheck2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
    if (kind === 'minigame') return <Gamepad2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    if (kind === 'flashcard') return <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
    if (kind === 'branch') return <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
    return <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.searchAria')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            data-testid="global-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4">
          {!query.trim() ? (
            <div className="p-2 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('search.quickLabel')}
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-sky-400 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">{t('search.hint')}</p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t('search.noResults', { query })}
            </div>
          ) : (
            <div data-testid="global-search-results" className="space-y-1.5">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors flex items-start gap-3"
                >
                  <div className="mt-0.5 shrink-0">{renderIcon(item.kind)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {item.title}
                      </p>
                      <span className="shrink-0 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
