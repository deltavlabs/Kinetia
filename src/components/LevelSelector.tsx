import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../locales/translations';
import type { Difficulty } from '../types';

export interface LevelOption {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
}

interface LevelSelectorProps {
  levels: LevelOption[];
  activeIndex: number;
  completedLevels: Record<string, boolean>;
  onSelect: (index: number) => void;
}

export function LevelSelector({
  levels,
  activeIndex,
  completedLevels,
  onSelect,
}: LevelSelectorProps) {
  const { t } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={t('common.level')}
      className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80"
    >
      {levels.map((lvl, idx) => {
        const isActive = idx === activeIndex;
        const isDone = Boolean(completedLevels[lvl.id]);
        return (
          <button
            key={lvl.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(idx)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer ${
              isActive
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>
              {lvl.number}. {t(`common.difficulty.${lvl.difficulty}` as TranslationKey)}
            </span>
            {isDone && (
              <Check
                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                aria-label={t('common.completed')}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
