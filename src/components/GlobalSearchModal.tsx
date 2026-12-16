import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  FlaskConical,
  Gamepad2,
  Globe,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { searchCatalog, type SearchResultItem } from '../services/searchService';
import type { AcademicLevelId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface GlobalSearchModalProps {
  open: boolean;
  academicLevel: AcademicLevelId;
  onClose: () => void;
  onSelectResult: (item: SearchResultItem) => void;
}

const QUICK_TERMS_ES = ['Trivia', 'Orbital', 'Daily', 'Duelo', 'Puertas', 'PAU', 'Maxwell'];
const QUICK_TERMS_EN = ['Trivia', 'Orbital', 'Daily', 'Duel', 'Logic', 'PAU', 'Maxwell'];

export function GlobalSearchModal({
  open,
  academicLevel,
  onClose,
  onSelectResult,
}: GlobalSearchModalProps) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(
    () => searchCatalog(query, academicLevel, 14, lang),
    [query, academicLevel, lang]
  );

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onSelectResult(results[activeIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, results, activeIndex, onSelectResult]);

  if (!open) return null;

  const renderIcon = (kind: SearchResultItem['kind']) => {
    if (kind === 'lab') return <FlaskConical className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
    if (kind === 'action') return <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    if (kind === 'language') return <Globe className="w-4 h-4 text-violet-600 dark:text-violet-400" />;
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-slate-950/60 backdrop-blur-xs"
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
            placeholder={
              lang === 'en'
                ? 'Jump to course, lesson, lab, Trivia, Daily, /verify, or language...'
                : 'Ir a curso, lección, laboratorio, Trivia, Daily, /verify o idioma...'
            }
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick filter pills when empty */}
        {!query.trim() && (
          <div className="px-4 pt-3 pb-1 flex flex-wrap items-center gap-1.5">
            {(lang === 'en' ? QUICK_TERMS_EN : QUICK_TERMS_ES).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-sky-400 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results / Commands List */}
        <div className="max-h-[58vh] overflow-y-auto p-3 sm:p-4">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t('search.noResults', { query })}
            </div>
          ) : (
            <div data-testid="global-search-results" className="space-y-1">
              {!query.trim() && (
                <p className="px-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  {lang === 'en' ? 'Quick links & commands' : 'Accesos rápidos y comandos'}
                </p>
              )}
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`command-item-${idx}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onSelectResult(item);
                      onClose();
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 dark:bg-sky-950/60 ring-1 ring-sky-400/70'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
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
                );
              })}
            </div>
          )}
        </div>

        {/* Keyboard navigation legend */}
        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">↑↓</kbd>{' '}
              {lang === 'en' ? 'Navigate' : 'Navegar'}
            </span>
            <span>
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Enter</kbd>{' '}
              {lang === 'en' ? 'Open' : 'Abrir'}
            </span>
            <span>
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Esc</kbd>{' '}
              {lang === 'en' ? 'Close' : 'Cerrar'}
            </span>
          </div>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">Kinetia Command</span>
        </div>
      </div>
    </div>
  );
}
