import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Power, RotateCcw, Zap, Flame } from 'lucide-react';
import {
  CIRCUITS_LEVELS,
  evaluateCircuit,
  getResistorColorBands,
} from '../../engine/circuits';
import type { Difficulty } from '../../types';
import { LevelSelector } from '../../components/LevelSelector';
import { FormulaToggle } from '../../components/FormulaToggle';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { useLanguage } from '../../context/LanguageContext';

interface CircuitsLabProps {
  theme: 'light' | 'dark';
  completedLevels: Record<string, boolean>;
  onCompleteLevel: (levelId: string, difficulty: Difficulty) => number;
  onBack: () => void;
}

export function CircuitsLab({
  theme,
  completedLevels,
  onCompleteLevel,
  onBack,
}: CircuitsLabProps) {
  const { t, lang } = useLanguage();
  const isEn = lang === 'en';
  const [levelIdx, setLevelIdx] = useState(0);
  const level = CIRCUITS_LEVELS[levelIdx];

  const [switchClosed, setSwitchClosed] = useState(false);
  const [voltage, setVoltage] = useState(level.defaultVoltage);
  const [r1, setR1] = useState(level.defaultR1);
  const [r2, setR2] = useState(level.defaultR2);
  const [burned, setBurned] = useState(false);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const solvedForSessionRef = useRef<Record<string, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const explosionTimeRef = useRef<number>(0);

  const reading = useMemo(
    () =>
      evaluateCircuit(level, {
        switchClosed: burned ? false : switchClosed,
        voltage,
        r1,
        r2,
      }),
    [level, switchClosed, burned, voltage, r1, r2]
  );

  // Detect live explosion or safe ignition
  const rawReading = useMemo(
    () => evaluateCircuit(level, { switchClosed, voltage, r1, r2 }),
    [level, switchClosed, voltage, r1, r2]
  );

  useEffect(() => {
    if (switchClosed && !burned && rawReading.ledState === 'exploded') {
      setBurned(true);
      explosionTimeRef.current = performance.now();
    } else if (switchClosed && !burned && rawReading.isSolved) {
      if (!solvedForSessionRef.current[level.id]) {
        solvedForSessionRef.current[level.id] = true;
        const awarded = onCompleteLevel(level.id, level.difficulty);
        setXpAwarded(awarded);
      }
    }
  }, [switchClosed, burned, rawReading.ledState, rawReading.isSolved, level.id, level.difficulty, onCompleteLevel]);

  const selectLevel = useCallback((idx: number) => {
    const next = CIRCUITS_LEVELS[idx];
    setLevelIdx(idx);
    setSwitchClosed(false);
    setVoltage(next.defaultVoltage);
    setR1(next.defaultR1);
    setR2(next.defaultR2);
    setBurned(false);
    setXpAwarded(null);
  }, []);

  const handleReplaceLed = () => {
    setBurned(false);
    setSwitchClosed(false);
  };

  const handleReset = () => {
    setSwitchClosed(false);
    setVoltage(level.defaultVoltage);
    setR1(level.defaultR1);
    setR2(level.defaultR2);
    setBurned(false);
    setXpAwarded(null);
  };

  const drawStateRef = useRef({
    theme,
    level,
    switchClosed,
    burned,
    voltage,
    r1,
    r2,
    isEn,
    reading: burned ? { ...rawReading, ledState: 'exploded' as const } : reading,
  });
  drawStateRef.current = {
    theme,
    level,
    switchClosed,
    burned,
    voltage,
    r1,
    r2,
    isEn,
    reading: burned ? { ...rawReading, ledState: 'exploded' as const } : reading,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 380;

    const resize = () => {
      width = Math.max(280, container.clientWidth);
      height = Math.max(260, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let electronOffset = 0;
    let lastTime = performance.now();

    const drawResistor = (cx: number, cy: number, ohms: number, label: string, isDark: boolean) => {
      const bands = getResistorColorBands(ohms);
      const rw = 64;
      const rh = 22;
      ctx.save();
      ctx.fillStyle = isDark ? '#D6B88D' : '#E7CBA0';
      ctx.strokeStyle = isDark ? '#92400E' : '#78350F';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 6);
      ctx.fill();
      ctx.stroke();

      // 3 color bands
      const bandPositions = [-16, -2, 12];
      bands.forEach((color, idx) => {
        ctx.fillStyle = color;
        ctx.fillRect(cx + bandPositions[idx], cy - rh / 2 + 1, 6, rh - 2);
      });

      ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${label}: ${ohms} Ω`, cx, cy - rh / 2 - 8);
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const {
        theme: curTheme,
        level: lvl,
        switchClosed: swClosed,
        burned: isBurned,
        voltage: vVal,
        r1: r1Val,
        r2: r2Val,
        isEn: drawEn,
        reading: rd,
      } = drawStateRef.current;

      const isDark = curTheme === 'dark';

      // PCB / Workshop mat background
      ctx.fillStyle = isDark ? '#0B1324' : '#F8FAFC';
      ctx.fillRect(0, 0, width, height);

      // Subtle blueprint dot grid
      ctx.fillStyle = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';
      for (let gx = 20; gx < width; gx += 24) {
        for (let gy = 20; gy < height; gy += 24) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Circuit loop rectangle coordinates
      const padX = Math.max(48, width * 0.14);
      const padY = Math.max(54, height * 0.19);
      const left = padX;
      const right = width - padX;
      const top = padY;
      const bottom = height - padY;
      const midX = (left + right) / 2;
      const midY = (top + bottom) / 2;

      // Wire loop
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#334155';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(right, top);
      ctx.lineTo(right, bottom);
      ctx.lineTo(midX + 34, bottom);
      ctx.moveTo(midX - 34, bottom);
      ctx.lineTo(left, bottom);
      ctx.lineTo(left, top);
      ctx.stroke();

      // Inner copper sheen
      ctx.strokeStyle =
        swClosed && !isBurned && rd.currentMa > 0
          ? isDark
            ? 'rgba(56,189,248,0.45)'
            : 'rgba(2,132,199,0.35)'
          : isDark
          ? 'rgba(148,163,184,0.2)'
          : 'rgba(148,163,184,0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Animated Electron flow along rectangular perimeter when flowing
      const perimeter = 2 * (right - left) + 2 * (bottom - top);
      if (swClosed && !isBurned && rd.currentMa > 0.2) {
        const speedPxPerSec = Math.min(260, 26 + rd.currentMa * 5.2);
        electronOffset = (electronOffset + speedPxPerSec * dt) % perimeter;

        const pointOnLoop = (dist: number) => {
          const d = ((dist % perimeter) + perimeter) % perimeter;
          const topLen = right - left;
          const rightLen = bottom - top;
          if (d < topLen) return { x: left + d, y: top };
          if (d < topLen + rightLen) return { x: right, y: top + (d - topLen) };
          if (d < 2 * topLen + rightLen) return { x: right - (d - topLen - rightLen), y: bottom };
          return { x: left, y: bottom - (d - 2 * topLen - rightLen) };
        };

        const count = 20;
        for (let i = 0; i < count; i++) {
          const pt = pointOnLoop(electronOffset + (i * perimeter) / count);
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = rd.isSolved ? '#38BDF8' : '#FBBF24';
          ctx.fill();
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
          ctx.restore();
        }
      }

      // Left component: Battery
      ctx.save();
      ctx.fillStyle = isDark ? '#1E293B' : '#FFFFFF';
      ctx.strokeStyle = isDark ? '#64748B' : '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(left - 24, midY - 36, 48, 72, 10);
      ctx.fill();
      ctx.stroke();

      // Battery cap + top/bottom polarity
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(left - 10, midY - 43, 20, 7);
      ctx.fillStyle = '#EF4444';
      ctx.font = '700 13px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', left, midY - 16);
      ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
      ctx.fillText('−', left, midY + 26);

      ctx.fillStyle = isDark ? '#F8FAFC' : '#0F172A';
      ctx.font = '700 13px "IBM Plex Mono", monospace';
      ctx.fillText(`${vVal}V`, left, midY + 5);
      ctx.restore();

      // Top component(s): Resistor(s)
      if (lvl.mode === 'series-slots') {
        drawResistor(left + (right - left) * 0.33, top, r1Val, 'R₁', isDark);
        drawResistor(left + (right - left) * 0.67, top, r2Val, 'R₂', isDark);
      } else {
        drawResistor(midX, top, r1Val, 'R', isDark);
      }

      // Bottom component: Interactive Knife Switch
      ctx.save();
      const swLeft = midX - 32;
      const swRight = midX + 32;
      // Terminals
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(swLeft, bottom, 6, 0, Math.PI * 2);
      ctx.arc(swRight, bottom, 6, 0, Math.PI * 2);
      ctx.fill();

      // Switch blade
      ctx.strokeStyle = swClosed ? '#10B981' : '#EF4444';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(swLeft, bottom);
      if (swClosed) {
        ctx.lineTo(swRight, bottom);
      } else {
        ctx.lineTo(swRight - 6, bottom - 26);
      }
      ctx.stroke();

      ctx.fillStyle = isDark ? '#CBD5E1' : '#334155';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        swClosed
          ? (drawEn ? 'SWITCH: CLOSED' : 'INTERRUPTOR: CERRADO')
          : (drawEn ? 'SWITCH: OPEN (click here)' : 'INTERRUPTOR: ABIERTO (clic aquí)'),
        midX,
        bottom + 26
      );
      ctx.restore();

      // Right component: LED
      ctx.save();
      const ledX = right;
      const ledY = midY;

      // Halo glow when lit or dim
      if (!isBurned && swClosed && (rd.ledState === 'lit' || rd.ledState === 'dim')) {
        const glowRadius = rd.ledState === 'lit' ? 56 : 30;
        const grad = ctx.createRadialGradient(ledX, ledY, 6, ledX, ledY, glowRadius);
        grad.addColorStop(0, rd.ledState === 'lit' ? `${lvl.ledColorHex}CC` : `${lvl.ledColorHex}55`);
        grad.addColorStop(1, `${lvl.ledColorHex}00`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ledX, ledY, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // LED housing circle
      ctx.beginPath();
      ctx.arc(ledX, ledY, 22, 0, Math.PI * 2);
      if (isBurned) {
        ctx.fillStyle = '#1E293B';
      } else if (rd.ledState === 'lit') {
        ctx.fillStyle = lvl.ledColorHex;
      } else if (rd.ledState === 'dim') {
        ctx.fillStyle = `${lvl.ledColorHex}88`;
      } else {
        ctx.fillStyle = isDark ? '#334155' : '#CBD5E1';
      }
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isBurned ? '#EF4444' : isDark ? '#94A3B8' : '#334155';
      ctx.stroke();

      // Crack & funny smoke/sparks animation if burned!
      if (isBurned) {
        const sinceBoom = Math.min(2000, now - explosionTimeRef.current);
        const progress = sinceBoom / 2000;

        // Zigzag crack on LED dome
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ledX - 10, ledY - 12);
        ctx.lineTo(ledX - 2, ledY - 2);
        ctx.lineTo(ledX + 8, ledY + 11);
        ctx.moveTo(ledX + 10, ledY - 8);
        ctx.lineTo(ledX - 2, ledY - 2);
        ctx.stroke();

        // Rising smoke puffs
        for (let s = 0; s < 4; s++) {
          const puffPhase = ((now / 700 + s * 0.25) % 1);
          const px = ledX + Math.sin(now / 260 + s * 2) * 12;
          const py = ledY - 24 - puffPhase * 42;
          ctx.fillStyle = `rgba(148,163,184,${(1 - puffPhase) * 0.55})`;
          ctx.beginPath();
          ctx.arc(px, py, 6 + puffPhase * 10, 0, Math.PI * 2);
          ctx.fill();
        }

        // Initial spark burst
        if (progress < 0.45) {
          const burst = progress / 0.45;
          for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const dist = 24 + burst * 34;
            ctx.strokeStyle = k % 2 === 0 ? '#F59E0B' : '#EF4444';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(ledX + Math.cos(ang) * 20, ledY + Math.sin(ang) * 20);
            ctx.lineTo(ledX + Math.cos(ang) * dist, ledY + Math.sin(ang) * dist);
            ctx.stroke();
          }
        }
      } else {
        // Inner specular highlight
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(ledX - 7, ledY - 7, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      const ledCaption = isBurned
        ? (drawEn ? 'LED BURNED!' : '¡LED FUNDIDO!')
        : (drawEn ? lvl.ledColorNameEn : lvl.ledColorName);
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      const capW = ctx.measureText(ledCaption).width + 12;
      ctx.fillStyle = isDark ? 'rgba(11,19,36,0.92)' : 'rgba(248,250,252,0.92)';
      ctx.beginPath();
      ctx.roundRect(ledX - capW / 2, ledY + 26, capW, 18, 4);
      ctx.fill();
      ctx.fillStyle = isBurned ? '#F87171' : isDark ? '#E2E8F0' : '#0F172A';
      ctx.fillText(ledCaption, ledX, ledY + 39);
      ctx.restore();

      // Center Ammeter Gauge Card inside the circuit loop
      const gaugeW = Math.min(185, (right - left) * 0.54);
      const gaugeH = 82;
      ctx.save();
      ctx.fillStyle = isDark ? '#111C33' : '#FFFFFF';
      ctx.strokeStyle = isDark ? '#334155' : '#CBD5E1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(midX - gaugeW / 2, midY - gaugeH / 2, gaugeW, gaugeH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(drawEn ? 'AMMETER (I)' : 'AMPERÍMETRO (I)', midX, midY - 19);

      const displayMa = isBurned ? rawReading.currentMa : rd.currentMa;
      ctx.fillStyle = isBurned
        ? '#EF4444'
        : rd.isSolved
        ? '#10B981'
        : isDark
        ? '#F8FAFC'
        : '#0F172A';
      ctx.font = '700 22px "IBM Plex Mono", monospace';
      ctx.fillText(`${displayMa.toFixed(1)} mA`, midX, midY + 8);

      // Safe zone bar
      const barW = gaugeW - 28;
      const barX = midX - barW / 2;
      const barY = midY + 20;
      const maxScale = lvl.burnThresholdMa + 12;
      ctx.fillStyle = isDark ? '#1E293B' : '#E2E8F0';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, 8, 4);
      ctx.fill();

      // Green target region
      const safeX1 = barX + (lvl.minSafeMa / maxScale) * barW;
      const safeW = ((lvl.maxSafeMa - lvl.minSafeMa) / maxScale) * barW;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.38)';
      ctx.fillRect(safeX1, barY, safeW, 8);

      // Red danger region
      const burnX = barX + (lvl.burnThresholdMa / maxScale) * barW;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.fillRect(burnX, barY, barX + barW - burnX, 8);

      // Needle indicator
      const needleX = barX + Math.min(1, displayMa / maxScale) * barW;
      ctx.fillStyle = isBurned ? '#EF4444' : rd.isSolved ? '#10B981' : '#0284C7';
      ctx.beginPath();
      ctx.arc(needleX, barY + 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [rawReading.currentMa]);

  // Allow clicking directly on the switch area in Canvas
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || burned) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const bottom = rect.height - Math.max(54, rect.height * 0.19);
    const midX = rect.width / 2;
    if (Math.abs(px - midX) <= 60 && Math.abs(py - bottom) <= 42) {
      setSwitchClosed((prev) => !prev);
    }
  };

  const statusFeedback = useMemo(() => {
    if (burned) {
      return {
        tone: 'error' as const,
        title: isEn
          ? `BOOM! LED burned out (${rawReading.currentMa.toFixed(1)} mA > ${level.burnThresholdMa} mA)`
          : `¡PUM! LED quemado (${rawReading.currentMa.toFixed(1)} mA > ${level.burnThresholdMa} mA)`,
        explanation: isEn ? level.explodedExplanationEn : level.explodedExplanation,
      };
    }
    if (!switchClosed) {
      return {
        tone: 'info' as const,
        title: isEn
          ? 'Open circuit — No electron flow'
          : 'Circuito abierto — Sin flujo de electrones',
        explanation: isEn ? level.offExplanationEn : level.offExplanation,
      };
    }
    if (reading.isSolved) {
      return {
        tone: 'success' as const,
        title: isEn
          ? `LED lit in optimal zone (${reading.currentMa.toFixed(1)} mA)!`
          : `¡LED encendido en zona óptima (${reading.currentMa.toFixed(1)} mA)!`,
        explanation: isEn ? level.successExplanationEn : level.successExplanation,
      };
    }
    if (reading.currentMa === 0) {
      return {
        tone: 'error' as const,
        title: isEn ? 'Insufficient voltage for LED' : 'Voltaje insuficiente para el LED',
        explanation: isEn ? level.offExplanationEn : level.offExplanation,
      };
    }
    if (reading.currentMa > level.maxSafeMa) {
      return {
        tone: 'error' as const,
        title: isEn
          ? `High current (${reading.currentMa.toFixed(1)} mA) — Near limit`
          : `Corriente alta (${reading.currentMa.toFixed(1)} mA) — Cerca del límite`,
        explanation: isEn
          ? `You are above the target band (${level.minSafeMa}–${level.maxSafeMa} mA). Increase resistance slightly to protect the LED.`
          : `Estás por encima del rango objetivo (${level.minSafeMa}–${level.maxSafeMa} mA). Sube un poco la resistencia para proteger el LED.`,
      };
    }
    return {
      tone: 'info' as const,
      title: isEn
        ? `Dim glow (${reading.currentMa.toFixed(1)} mA)`
        : `Brillo débil (${reading.currentMa.toFixed(1)} mA)`,
      explanation: isEn ? level.dimExplanationEn : level.dimExplanation,
    };
  }, [burned, switchClosed, reading, rawReading.currentMa, level, isEn]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t('common.back')}
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('arcade.sim.circuits.title')}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t('common.level')} {level.number} / 3 · {isEn ? level.titleEn : level.title}
          </p>
        </div>

        <LevelSelector
          levels={CIRCUITS_LEVELS}
          activeIndex={levelIdx}
          completedLevels={completedLevels}
          onSelect={selectLevel}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Circuit Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div ref={containerRef} className="relative w-full h-[300px] sm:h-[400px] select-none touch-none">
              <canvas
                ref={canvasRef}
                data-testid="circuits-canvas"
                onPointerDown={handleCanvasPointerDown}
                className="block w-full h-full cursor-pointer"
              />
            </div>

            {/* Live Electrical Measurements */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Safe target' : 'Objetivo seguro'}</p>
                <p className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                  {level.minSafeMa}–{level.maxSafeMa} mA
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Total resistance' : 'Resistencia total'}</p>
                <p className="font-mono tabular-nums font-bold text-slate-900 dark:text-white text-sm">
                  {reading.totalResistance} Ω
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Voltage drop on R' : 'Caída en R'}</p>
                <p className="font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400 text-sm">
                  {reading.voltageDropResistor.toFixed(1)} V
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{isEn ? 'Breakdown limit' : 'Límite de ruptura'}</p>
                <p className="font-mono tabular-nums font-bold text-rose-700 dark:text-rose-400 text-sm">
                  &gt; {level.burnThresholdMa} mA
                </p>
              </div>
            </div>
          </div>

          <FeedbackBanner
            tone={statusFeedback.tone}
            title={statusFeedback.title}
            explanation={statusFeedback.explanation}
            xpAwarded={reading.isSolved ? xpAwarded : null}
            nextLabel={
              reading.isSolved && levelIdx < CIRCUITS_LEVELS.length - 1
                ? t('sim.nextLevel')
                : undefined
            }
            onNext={
              reading.isSolved && levelIdx < CIRCUITS_LEVELS.length - 1
                ? () => selectLevel(levelIdx + 1)
                : undefined
            }
          />
        </div>

        {/* Controls Panel */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'Electrical Challenge' : 'Reto eléctrico'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? level.briefEn : level.brief}
            </p>
          </div>

          {/* Switch / Replace Burned LED Button */}
          {burned ? (
            <button
              type="button"
              onClick={handleReplaceLed}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>{isEn ? 'Replace burned LED' : 'Reemplazar LED fundido'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSwitchClosed((prev) => !prev)}
              aria-pressed={switchClosed}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                switchClosed
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
              }`}
            >
              <Power className="w-4 h-4" aria-hidden="true" />
              <span>{switchClosed ? t('sim.switchClosed') : t('sim.switchOpen')}</span>
            </button>
          )}

          {/* Voltage control (Level 2) */}
          {level.voltageEditable && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="circuit-voltage" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t('sim.voltage')} (V)
                </label>
                <span className="font-mono tabular-nums text-sm font-bold text-amber-700 dark:text-amber-400">
                  {voltage} V
                </span>
              </div>
              <input
                id="circuit-voltage"
                type="range"
                min={level.minVoltage}
                max={level.maxVoltage}
                step={0.5}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>{level.minVoltage} V</span>
                <span>{level.maxVoltage} V</span>
              </div>
            </div>
          )}

          {/* Single Resistor Slider Mode (Level 1 & 2) */}
          {level.mode !== 'series-slots' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="circuit-r1" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {t('sim.resistance')} (R)
                  </label>
                  <span className="font-mono tabular-nums text-sm font-bold text-sky-700 dark:text-sky-400">
                    {r1} Ω
                  </span>
                </div>
                <input
                  id="circuit-r1"
                  type="range"
                  min={level.minR}
                  max={level.maxR}
                  step={10}
                  value={r1}
                  onChange={(e) => setR1(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                  <span>{level.minR} Ω</span>
                  <span>500 Ω</span>
                  <span>{level.maxR} Ω</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                  {isEn ? 'Quick standard values' : 'Valores comerciales rápidos'}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {level.resistorPalette.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setR1(val)}
                      className={`py-2 px-2 rounded-xl border text-xs font-mono font-semibold tabular-nums transition-colors ${
                        r1 === val
                          ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {val} Ω
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Series Slots Mode (Level 3) */
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {isEn ? 'Slot R₁' : 'Ranura R₁'}
                  </span>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-400">
                    {r1} Ω
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {level.resistorPalette.map((val) => (
                    <button
                      key={`r1-${val}`}
                      type="button"
                      onClick={() => setR1(val)}
                      className={`py-2 px-2 rounded-xl border text-xs font-mono font-semibold tabular-nums transition-colors ${
                        r1 === val
                          ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {val} Ω
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {isEn ? 'Slot R₂' : 'Ranura R₂'}
                  </span>
                  <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {r2} Ω
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {level.resistorPalette.map((val) => (
                    <button
                      key={`r2-${val}`}
                      type="button"
                      onClick={() => setR2(val)}
                      className={`py-2 px-2 rounded-xl border text-xs font-mono font-semibold tabular-nums transition-colors ${
                        r2 === val
                          ? 'border-emerald-600 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {val} Ω
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 rounded-xl px-3 py-2">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  R_total = R₁ + R₂
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{r1 + r2} Ω</span>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t('sim.reset')}
            </button>
          </div>

          <FormulaToggle formula={isEn ? level.formulaHintEn : level.formulaHint} />
        </div>
      </div>
    </section>
  );
}
