import React from 'react';
import { AlertTriangle, CheckCircle2, Megaphone, X } from 'lucide-react';
import type { GlobalAnnouncement } from '../services/adminService';
import { useLanguage } from '../context/LanguageContext';

interface GlobalAnnouncementBannerProps {
  announcement: GlobalAnnouncement;
  dismissed: boolean;
  onDismiss: () => void;
}

export const GlobalAnnouncementBanner: React.FC<GlobalAnnouncementBannerProps> = ({
  announcement,
  dismissed,
  onDismiss,
}) => {
  const { t } = useLanguage();

  if (!announcement.active || !announcement.message.trim() || dismissed) {
    return null;
  }

  const toneStyles =
    announcement.tone === 'success'
      ? 'bg-emerald-600 text-white border-emerald-700'
      : announcement.tone === 'warning'
      ? 'bg-amber-500 text-slate-950 border-amber-600'
      : 'bg-indigo-600 text-white border-indigo-700';

  const Icon =
    announcement.tone === 'success'
      ? CheckCircle2
      : announcement.tone === 'warning'
      ? AlertTriangle
      : Megaphone;

  return (
    <div
      role="status"
      data-testid="global-announcement-banner"
      className={`no-print border-b px-4 py-2 text-xs sm:text-sm font-semibold ${toneStyles}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="truncate sm:whitespace-normal">{announcement.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('common.close')}
          data-testid="global-announcement-dismiss"
          className="shrink-0 rounded-lg p-1 opacity-80 transition hover:bg-black/10 hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
