import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Flame,
  Search,
  Trophy,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import type { LeagueId, UserAccount, UserProgress } from '../types';
import {
  GLOBAL_PLAYERS_SEED,
  LEAGUES,
  buildCurrentUserPlayer,
  getFriendsLeaderboard,
  getGlobalLeaderboard,
  getLeagueForXp,
  localizeRequestTime,
  type PlayerProfile,
  type SocialState,
} from '../services/socialService';
import { UserAvatar } from '../components/UserAvatar';
import { useLanguage } from '../context/LanguageContext';

interface SocialViewProps {
  account: UserAccount;
  progress: UserProgress;
  socialState: SocialState;
  managedPlayers?: PlayerProfile[];
  onAcceptRequest: (requestId: string) => void;
  onDeclineRequest: (requestId: string) => void;
  onAddFriend: (query: string) => { ok: true; message: string } | { ok: false; error: string };
  onRemoveFriend: (playerId: string) => void;
  onOpenAuth: () => void;
}

const LEAGUE_ACCENT: Record<LeagueId, string> = {
  bronce: 'text-amber-700 dark:text-amber-500',
  plata: 'text-slate-600 dark:text-slate-300',
  oro: 'text-yellow-600 dark:text-yellow-400',
  diamante: 'text-sky-600 dark:text-sky-400',
};

export function SocialView({
  account,
  progress,
  socialState,
  managedPlayers,
  onAcceptRequest,
  onDeclineRequest,
  onAddFriend,
  onRemoveFriend,
  onOpenAuth,
}: SocialViewProps) {
  const { lang, t, leagueName } = useLanguage();
  const isEn = lang === 'en';
  const formatPlayerName = (p: PlayerProfile) =>
    p.isCurrentUser && account.isGuest && p.displayName === 'Explorador Invitado' && isEn
      ? 'Guest Explorer'
      : p.displayName;
  const formatPlayerUsername = (p: PlayerProfile) =>
    p.isCurrentUser && account.isGuest && p.username === 'invitado' && isEn
      ? 'guest'
      : p.username;
  const [activeTab, setActiveTab] = useState<'global' | 'friends'>('global');
  const [leagueFilter, setLeagueFilter] = useState<LeagueId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchNotice, setSearchNotice] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const currentUserPlayer = useMemo(
    () => buildCurrentUserPlayer(account, progress.xp, progress.streakDays, progress.coins),
    [account, progress.xp, progress.streakDays, progress.coins]
  );

  const userLeague = getLeagueForXp(progress.xp);
  const globalBoard = useMemo(
    () => getGlobalLeaderboard(currentUserPlayer, leagueFilter, managedPlayers),
    [currentUserPlayer, leagueFilter, managedPlayers]
  );
  const allGlobalBoard = useMemo(
    () => getGlobalLeaderboard(currentUserPlayer, 'all', managedPlayers),
    [currentUserPlayer, managedPlayers]
  );
  const userGlobalRank = allGlobalBoard.findIndex((p) => p.isCurrentUser) + 1;

  const friendsBoard = useMemo(
    () => getFriendsLeaderboard(currentUserPlayer, socialState, managedPlayers),
    [currentUserPlayer, socialState, managedPlayers]
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onAddFriend(searchQuery);
    if (res.ok) {
      setSearchNotice({ tone: 'ok', text: res.message });
      setSearchQuery('');
    } else {
      setSearchNotice({ tone: 'err', text: res.error });
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(account.friendCode);
    } catch {
      // Fallback safely
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
            {t('social.eyebrow')}
          </p>
          <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('social.title')}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            {t('social.yourLeague')}: <strong className="text-slate-900 dark:text-white">{leagueName(userLeague.id)}</strong> ·{' '}
            <strong className="font-mono text-slate-900 dark:text-white">#{userGlobalRank}</strong> · {progress.xp} {t('common.xp')}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('social.title')}
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'global'}
            onClick={() => setActiveTab('global')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
              activeTab === 'global'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>{t('social.tabGlobal')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'friends'}
            onClick={() => setActiveTab('friends')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
              activeTab === 'friends'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>
              {t('social.tabFriends', { count: socialState.friendIds.length })}
              {socialState.incomingRequests.length > 0 ? ` · +${socialState.incomingRequests.length}` : ''}
            </span>
          </button>
        </div>
      </div>

      {account.isGuest && (
        <div className="rounded-2xl border border-sky-200 dark:border-sky-800/80 bg-sky-50/70 dark:bg-sky-950/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-sky-950 dark:text-sky-100">
            {t('social.guestBanner')}
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
          >
            {t('social.createAccount')}
          </button>
        </div>
      )}

      {/* TAB 1: GLOBAL LEADERBOARD & LEAGUES */}
      {activeTab === 'global' && (
        <div className="space-y-6">
          {/* League Tier Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {LEAGUES.map((league) => {
              const isCurrent = league.id === userLeague.id;
              return (
                <button
                  key={league.id}
                  type="button"
                  onClick={() =>
                    setLeagueFilter((cur) => (cur === league.id ? 'all' : league.id))
                  }
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    leagueFilter === league.id
                      ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/50'
                      : isCurrent
                      ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-extrabold ${LEAGUE_ACCENT[league.id]}`}>
                      {leagueName(league.id)}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      ≥ {league.minXp} XP
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {isCurrent ? t('social.yourLeague') : `≥ ${league.minXp} XP`}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {leagueFilter === 'all'
                ? t('social.tabGlobal')
                : `${t('social.tabGlobal')} · ${leagueName(leagueFilter)}`}
            </h2>
            {leagueFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setLeagueFilter('all')}
                className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                {t('exams.clearFilters')}
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {globalBoard.map((player, idx) => {
                const pLeague = getLeagueForXp(player.xp);
                const isFriend = socialState.friendIds.includes(player.id);
                return (
                  <div
                    key={player.id}
                    className={`px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 ${
                      player.isCurrentUser ? 'bg-sky-50/75 dark:bg-sky-950/40' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <span
                        className={`w-7 text-center font-mono text-sm font-extrabold tabular-nums shrink-0 ${
                          idx === 0
                            ? 'text-yellow-600 dark:text-yellow-400'
                            : idx === 1
                            ? 'text-slate-500 dark:text-slate-300'
                            : idx === 2
                            ? 'text-amber-700 dark:text-amber-500'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <UserAvatar avatar={player.avatar} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {formatPlayerName(player)} {player.isCurrentUser ? `(${t('social.you')})` : ''}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate font-mono">
                          @{formatPlayerUsername(player)} ·{' '}
                          <span className={LEAGUE_ACCENT[pLeague.id]}>{leagueName(pLeague.id)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right font-mono tabular-nums">
                        <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {player.xp} XP
                        </p>
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 inline-flex items-center gap-0.5 justify-end">
                          <Flame className="w-3 h-3" aria-hidden="true" />
                          {player.streakDays}d
                        </p>
                      </div>

                      {!player.isCurrentUser && !isFriend && (
                        <button
                          type="button"
                          onClick={() => onAddFriend(player.username)}
                          aria-label={t('social.addFriendAria', { name: player.displayName })}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                        >
                          <UserPlus className="w-4 h-4" />
                        </button>
                      )}
                      {!player.isCurrentUser && isFriend && (
                        <span
                          aria-label={t('social.alreadyFriendAria')}
                          className="p-2 text-emerald-600 dark:text-emerald-400"
                        >
                          <UserCheck className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FRIENDS SYSTEM + PRIVATE RANKING */}
      {activeTab === 'friends' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Private Friends Leaderboard */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('social.tabFriends', { count: socialState.friendIds.length })}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('social.friendsCircleNote')}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {friendsBoard.map((player, idx) => (
                  <div
                    key={player.id}
                    className={`px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 ${
                      player.isCurrentUser ? 'bg-sky-50/75 dark:bg-sky-950/40' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center font-mono text-sm font-extrabold text-slate-500 dark:text-slate-400">
                        #{idx + 1}
                      </span>
                      <UserAvatar avatar={player.avatar} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {formatPlayerName(player)} {player.isCurrentUser ? `(${t('social.you')})` : ''}
                        </p>
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                          @{formatPlayerUsername(player)} · {player.friendCode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right font-mono tabular-nums">
                        <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {player.xp} XP
                        </p>
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 inline-flex items-center gap-0.5 justify-end">
                          <Flame className="w-3 h-3" aria-hidden="true" />
                          {player.streakDays}d
                        </p>
                      </div>

                      {!player.isCurrentUser && (
                        <button
                          type="button"
                          onClick={() => onRemoveFriend(player.id)}
                          aria-label={
                            isEn
                              ? `Remove ${player.displayName} from friends`
                              : `Eliminar a ${player.displayName} de amigos`
                          }
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                        >
                          <UserMinus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Add Friends + Share Friend Code + Requests */}
          <div className="lg:col-span-5 space-y-5">
            {/* Shareable Friend Code */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('social.yourCode')}
              </h3>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5">
                <span className="font-mono text-base font-extrabold tracking-wider text-slate-900 dark:text-white">
                  {account.friendCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? '✓' : isEn ? 'Copy' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            {/* Search & Add Friend */}
            <form
              onSubmit={handleAddSubmit}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-xs"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('social.addFriendTitle')}
              </h3>
              <div className="flex gap-2">
                <label htmlFor="friend-search" className="sr-only">
                  {t('social.addFriendTitle')}
                </label>
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="friend-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('social.addFriendPlaceholder')}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors shrink-0"
                >
                  {t('social.addFriendBtn')}
                </button>
              </div>
              {searchNotice && (
                <p
                  role="status"
                  className={`text-xs font-medium ${
                    searchNotice.tone === 'ok'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {searchNotice.text}
                </p>
              )}
            </form>

            {/* Incoming Friend Requests */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t('social.tabRequests', { count: socialState.incomingRequests.length })}
                </h3>
              </div>

              {socialState.incomingRequests.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  0
                </p>
              ) : (
                <div className="space-y-2.5">
                  {socialState.incomingRequests.map((req) => {
                    const sender = GLOBAL_PLAYERS_SEED.find((p) => p.id === req.fromPlayerId);
                    if (!sender) return null;
                    return (
                      <div
                        key={req.id}
                        className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <UserAvatar avatar={sender.avatar} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                              {sender.displayName}
                            </p>
                            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {sender.xp} XP · {localizeRequestTime(req.createdAt, lang)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onAcceptRequest(req.id)}
                            aria-label={`${t('social.accept')} ${sender.displayName}`}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                          >
                            {t('social.accept')}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeclineRequest(req.id)}
                            aria-label={`${t('social.decline')} ${sender.displayName}`}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
