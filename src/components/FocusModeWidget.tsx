import React, { useEffect, useRef, useState } from 'react';
import {
  CloudRain,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react';
import {
  AmbientMode,
  AudioPrefs,
  playSfx,
  setAmbientSound,
  stopAmbientSound,
  updateAmbientVolume,
} from '../services/soundEngine';
import { useLanguage } from '../context/LanguageContext';

interface FocusModeWidgetProps {
  audioPrefs: AudioPrefs;
  onUpdateAudioPrefs: (next: AudioPrefs) => void;
}

type PomodoroPhase = 'study' | 'break';

export const FocusModeWidget: React.FC<FocusModeWidgetProps> = ({
  audioPrefs,
  onUpdateAudioPrefs,
}) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [studyMinutes, setStudyMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [phase, setPhase] = useState<PomodoroPhase>('study');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Stop ambient audio on unmount
  useEffect(() => {
    return () => {
      stopAmbientSound();
    };
  }, []);

  // Close popover on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  // Countdown tick
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playSfx('pomodoroDone', audioPrefs.sfxMuted);
          if (phase === 'study') {
            setCompletedPomodoros((c) => c + 1);
            setPhase('break');
            return Math.max(1, breakMinutes) * 60;
          }
          setPhase('study');
          return Math.max(1, studyMinutes) * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, studyMinutes, breakMinutes, audioPrefs.sfxMuted]);

  const totalPhaseSeconds = (phase === 'study' ? studyMinutes : breakMinutes) * 60;
  const pct = totalPhaseSeconds > 0 ? Math.max(0, Math.min(100, ((totalPhaseSeconds - secondsLeft) / totalPhaseSeconds) * 100)) : 0;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const switchPhase = (nextPhase: PomodoroPhase) => {
    setRunning(false);
    setPhase(nextPhase);
    setSecondsLeft((nextPhase === 'study' ? studyMinutes : breakMinutes) * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft((phase === 'study' ? studyMinutes : breakMinutes) * 60);
  };

  const handleStudyMinutesChange = (val: number) => {
    const clamped = Math.max(1, Math.min(90, Math.round(val || 1)));
    setStudyMinutes(clamped);
    if (phase === 'study' && !running) {
      setSecondsLeft(clamped * 60);
    }
  };

  const handleBreakMinutesChange = (val: number) => {
    const clamped = Math.max(1, Math.min(30, Math.round(val || 1)));
    setBreakMinutes(clamped);
    if (phase === 'break' && !running) {
      setSecondsLeft(clamped * 60);
    }
  };

  const selectAmbient = (mode: AmbientMode) => {
    const next: AudioPrefs = { ...audioPrefs, ambientMode: mode };
    onUpdateAudioPrefs(next);
    setAmbientSound(mode, next.ambientVolume);
  };

  const handleVolumeChange = (vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    const next: AudioPrefs = { ...audioPrefs, ambientVolume: clamped };
    onUpdateAudioPrefs(next);
    if (next.ambientMode !== 'off') {
      updateAmbientVolume(clamped);
    }
  };

  const toggleSfxMute = () => {
    const nextMuted = !audioPrefs.sfxMuted;
    onUpdateAudioPrefs({ ...audioPrefs, sfxMuted: nextMuted });
    if (!nextMuted) {
      playSfx('correct', false);
    }
  };

  const isAmbientActive = audioPrefs.ambientMode !== 'off';

  return (
    <div ref={containerRef} className="relative flex items-center gap-1" data-testid="focus-widget">
      {/* Pomodoro + Ambient Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-testid="focus-mode-trigger"
        title={t('focus.title')}
        aria-label={t('focus.title')}
        className={`flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition cursor-pointer ${
          running || isAmbientActive || open
            ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200'
            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        <Timer className="h-4 w-4 shrink-0" />
        <span className={`font-mono tabular-nums ${running ? 'inline' : 'hidden 2xl:inline'}`}>
          {running ? `${mm}:${ss}` : t('focus.shortLabel')}
        </span>
        {(running || isAmbientActive) && (
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        )}
      </button>

      {/* Discreet Global SFX Mute Toggle */}
      <button
        type="button"
        onClick={toggleSfxMute}
        data-testid="nav-sfx-toggle"
        title={audioPrefs.sfxMuted ? t('focus.unmuteSfx') : t('focus.muteSfx')}
        aria-label={audioPrefs.sfxMuted ? t('focus.unmuteSfx') : t('focus.muteSfx')}
        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
          audioPrefs.sfxMuted
            ? 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500'
            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        {audioPrefs.sfxMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      {/* Popover */}
      {open && (
        <div
          data-testid="focus-mode-panel"
          className="absolute right-0 top-11 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
              <Headphones className="h-4 w-4 text-indigo-500" />
              {t('focus.title')}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            {/* Phase switcher */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => switchPhase('study')}
                className={`rounded-lg py-1.5 text-xs font-bold transition ${
                  phase === 'study'
                    ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t('focus.studyPhase')}
              </button>
              <button
                type="button"
                onClick={() => switchPhase('break')}
                className={`rounded-lg py-1.5 text-xs font-bold transition ${
                  phase === 'break'
                    ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t('focus.breakPhase')}
              </button>
            </div>

            {/* Timer display */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-center dark:border-slate-800 dark:bg-slate-950/50">
              <div
                data-testid="focus-timer-display"
                className="font-mono text-3xl font-black tracking-tight tabular-nums text-slate-900 dark:text-white"
              >
                {mm}:{ss}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    phase === 'study' ? 'bg-indigo-600' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-2">
                <button
                  type="button"
                  data-testid="focus-timer-toggle"
                  onClick={() => setRunning((r) => !r)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white transition ${
                    running
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {running ? t('focus.pause') : t('focus.start')}
                </button>
                <button
                  type="button"
                  onClick={resetTimer}
                  aria-label={t('focus.reset')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
              {completedPomodoros > 0 && (
                <p className="mt-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {t('focus.sessionsDone', { count: completedPomodoros })}
                </p>
              )}
            </div>

            {/* Configurable minutes */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {t('focus.studyMinLabel')}
                </span>
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={studyMinutes}
                  onChange={(e) => handleStudyMinutesChange(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {t('focus.breakMinLabel')}
                </span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={breakMinutes}
                  onChange={(e) => handleBreakMinutesChange(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
            </div>

            {/* Synthesized Ambient Sound */}
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t('focus.ambientTitle')}
                </span>
                <span className="text-[10px] font-semibold text-slate-400">Web Audio</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  data-testid="focus-ambient-off"
                  onClick={() => selectAmbient('off')}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                    audioPrefs.ambientMode === 'off'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  {t('focus.ambientOff')}
                </button>
                <button
                  type="button"
                  data-testid="focus-ambient-rain"
                  onClick={() => selectAmbient('rain')}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                    audioPrefs.ambientMode === 'rain'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  <CloudRain className="h-3.5 w-3.5" />
                  {t('focus.ambientRain')}
                </button>
                <button
                  type="button"
                  data-testid="focus-ambient-brown"
                  onClick={() => selectAmbient('brown')}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                    audioPrefs.ambientMode === 'brown'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  <Waves className="h-3.5 w-3.5" />
                  {t('focus.ambientBrown')}
                </button>
              </div>

              <div className="mt-2.5 flex items-center gap-2.5">
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(audioPrefs.ambientVolume * 100)}
                  onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
                  aria-label={t('focus.volumeLabel')}
                  className="h-1.5 w-full cursor-pointer accent-indigo-600"
                />
                <span className="w-8 text-right font-mono text-[11px] font-bold text-slate-500">
                  {Math.round(audioPrefs.ambientVolume * 100)}%
                </span>
              </div>
            </div>

            {/* UI SFX toggle */}
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {t('focus.sfxLabel')}
              </span>
              <button
                type="button"
                onClick={toggleSfxMute}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  audioPrefs.sfxMuted
                    ? 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                }`}
              >
                {audioPrefs.sfxMuted ? t('focus.sfxOff') : t('focus.sfxOn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
