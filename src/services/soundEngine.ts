export type AmbientMode = 'off' | 'rain' | 'brown';
export type SfxType = 'correct' | 'wrong' | 'levelUp' | 'pomodoroDone';

export interface AudioPrefs {
  sfxMuted: boolean;
  ambientMode: AmbientMode;
  ambientVolume: number; // 0..1
}

export const AUDIO_PREFS_KEY = 'kinetia_audio_prefs_v1';

export const DEFAULT_AUDIO_PREFS: AudioPrefs = {
  sfxMuted: false,
  ambientMode: 'off',
  ambientVolume: 0.45,
};

export function loadAudioPrefs(): AudioPrefs {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_AUDIO_PREFS;
    const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return DEFAULT_AUDIO_PREFS;
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    return {
      sfxMuted: Boolean(parsed.sfxMuted),
      ambientMode:
        parsed.ambientMode === 'rain' || parsed.ambientMode === 'brown' || parsed.ambientMode === 'off'
          ? parsed.ambientMode
          : 'off',
      ambientVolume:
        typeof parsed.ambientVolume === 'number' && Number.isFinite(parsed.ambientVolume)
          ? Math.max(0, Math.min(1, parsed.ambientVolume))
          : 0.45,
    };
  } catch {
    return DEFAULT_AUDIO_PREFS;
  }
}

export function saveAudioPrefs(prefs: AudioPrefs): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

// Singleton Web Audio state (zero external audio assets)
let audioCtx: AudioContext | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let activeLfo: OscillatorNode | null = null;
let activeGain: GainNode | null = null;
let activeMode: AmbientMode = 'off';

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopAmbientSound(): void {
  try {
    activeSource?.stop();
  } catch {
    // Already stopped
  }
  try {
    activeLfo?.stop();
  } catch {
    // Already stopped
  }
  try {
    activeSource?.disconnect();
    activeLfo?.disconnect();
    activeGain?.disconnect();
  } catch {
    // Ignore disconnect errors
  }
  activeSource = null;
  activeLfo = null;
  activeGain = null;
  activeMode = 'off';
}

function createNoiseBuffer(ctx: AudioContext, mode: 'rain' | 'brown'): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  const length = sampleRate * 4; // 4-second seamless loop
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    if (mode === 'brown') {
      let last = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = Math.max(-1, Math.min(1, last * 3.2));
      }
    } else {
      // Soft pink-weighted rain bed + occasional soft droplet transients
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        const drop = Math.random() > 0.9994 ? (Math.random() * 2 - 1) * 0.45 : 0;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.14) * 0.12 + drop));
      }
    }
    // Gentle 400-sample crossfade at loop seam to eliminate clicks
    const fade = 400;
    for (let i = 0; i < fade; i += 1) {
      const t = i / fade;
      data[i] = data[i] * t + data[length - fade + i] * (1 - t);
    }
  }
  return buffer;
}

export function setAmbientSound(mode: AmbientMode, volume: number): void {
  const safeVol = Math.max(0, Math.min(1, volume));
  if (mode === 'off' || safeVol <= 0.001) {
    stopAmbientSound();
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  if (activeMode === mode && activeGain && activeSource) {
    updateAmbientVolume(safeVol);
    return;
  }

  stopAmbientSound();

  const source = ctx.createBufferSource();
  source.buffer = createNoiseBuffer(ctx, mode);
  source.loop = true;

  const gain = ctx.createGain();
  const baseScale = mode === 'rain' ? 0.3 : 0.36;
  gain.gain.setValueAtTime(safeVol * baseScale, ctx.currentTime);

  if (mode === 'rain') {
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(1150, ctx.currentTime);
    band.Q.setValueAtTime(0.65, ctx.currentTime);

    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.setValueAtTime(3400, ctx.currentTime);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    lfoGain.gain.setValueAtTime(0.03 * safeVol, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();
    activeLfo = lfo;

    source.connect(band);
    band.connect(low);
    low.connect(gain);
  } else {
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.setValueAtTime(420, ctx.currentTime);
    source.connect(low);
    low.connect(gain);
  }

  gain.connect(ctx.destination);
  source.start();

  activeSource = source;
  activeGain = gain;
  activeMode = mode;
}

export function updateAmbientVolume(volume: number): void {
  if (!activeGain || !audioCtx || activeMode === 'off') return;
  const safeVol = Math.max(0, Math.min(1, volume));
  const baseScale = activeMode === 'rain' ? 0.3 : 0.36;
  try {
    activeGain.gain.setTargetAtTime(safeVol * baseScale, audioCtx.currentTime, 0.05);
  } catch {
    // Ignore audio context edge errors
  }
}

export function playSfx(type: SfxType, muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    wave: OscillatorType,
    peakGain: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (type === 'correct') {
    playTone(523.25, 0, 0.12, 'sine', 0.075); // C5
    playTone(659.25, 0.075, 0.16, 'sine', 0.085); // E5
  } else if (type === 'wrong') {
    playTone(220, 0, 0.11, 'triangle', 0.065);
    playTone(174.61, 0.09, 0.15, 'triangle', 0.06);
  } else if (type === 'levelUp') {
    playTone(523.25, 0, 0.14, 'sine', 0.075);
    playTone(659.25, 0.09, 0.14, 'sine', 0.08);
    playTone(783.99, 0.18, 0.16, 'sine', 0.085);
    playTone(1046.5, 0.27, 0.28, 'sine', 0.095);
  } else if (type === 'pomodoroDone') {
    playTone(440, 0, 0.28, 'sine', 0.08);
    playTone(659.25, 0.14, 0.32, 'sine', 0.085);
    playTone(880, 0.28, 0.45, 'sine', 0.09);
  }
}
