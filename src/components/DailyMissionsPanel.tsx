import { CheckCircle2, Coins, Gift } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../locales/translations';
import { getLocalizedMissionTitle, type DailyMissionsState } from '../services/missionsService';

interface DailyMissionsPanelProps {
  missionsState: DailyMissionsState;
  onClaim: (missionId: string) => void;
}

export function DailyMissionsPanel({ missionsState, onClaim }: DailyMissionsPanelProps) {
  const { lang, t } = useLanguage();
  const doneCount = missionsState.missions.filter((m) => m.claimed).length;

  return (
    <section
      aria-label={t('missions.title')}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gift className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('missions.title')}
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {t('missions.completedCount', { done: doneCount, total: missionsState.missions.length })}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {missionsState.missions.map((mission) => {
          const pct = Math.min(100, Math.round((mission.current / mission.target) * 100));
          const ready = mission.current >= mission.target && !mission.claimed;
          const localizedTitle =
            t(`missions.${mission.kind}` as TranslationKey) ||
            getLocalizedMissionTitle(mission, lang);

          return (
            <div
              key={mission.id}
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {localizedTitle}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {mission.current}/{mission.target}
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
                    +{mission.rewardXp} {t('common.xp')} · <Coins className="w-3 h-3" aria-hidden="true" />
                    {mission.rewardCoins}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      mission.claimed || ready ? 'bg-emerald-500' : 'bg-sky-600 dark:bg-sky-400'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {mission.claimed ? (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t('missions.claimed')}</span>
                </div>
              ) : ready ? (
                <button
                  type="button"
                  onClick={() => onClaim(mission.id)}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                >
                  {t('missions.claim')} +{mission.rewardXp} {t('common.xp')}
                </button>
              ) : (
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('missions.inProgress')}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
