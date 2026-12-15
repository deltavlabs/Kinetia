import { CheckCircle2, AlertTriangle, Info, ArrowRight } from 'lucide-react';
import { MathText } from './MathText';

interface FeedbackBannerProps {
  tone: 'success' | 'error' | 'info';
  title: string;
  explanation: string;
  xpAwarded?: number | null;
  nextLabel?: string;
  onNext?: () => void;
}

export function FeedbackBanner({
  tone,
  title,
  explanation,
  xpAwarded,
  nextLabel,
  onNext,
}: FeedbackBannerProps) {
  const styles = {
    success:
      'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
    error:
      'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
    info:
      'bg-slate-100/90 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100',
  }[tone];

  const Icon = tone === 'success' ? CheckCircle2 : tone === 'error' ? AlertTriangle : Info;
  const iconColor =
    tone === 'success'
      ? 'text-emerald-600 dark:text-emerald-400'
      : tone === 'error'
      ? 'text-rose-600 dark:text-rose-400'
      : 'text-sky-600 dark:text-sky-400';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl border p-4 transition-all ${styles}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold leading-snug">{title}</p>
            {typeof xpAwarded === 'number' && xpAwarded > 0 && (
              <span className="text-xs font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                +{xpAwarded} XP
              </span>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm opacity-90 leading-relaxed">
            <MathText text={explanation} />
          </p>
          {onNext && nextLabel && (
            <button
              type="button"
              onClick={onNext}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
