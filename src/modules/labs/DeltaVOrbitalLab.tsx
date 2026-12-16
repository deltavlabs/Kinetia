import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Pause, Play, Rocket, RotateCcw, Sparkles } from 'lucide-react';
import {
  PLANETS,
  createInitialOrbitalState,
  predictOrbitTrajectory,
  stepOrbitalStateRK4,
  type OrbitalState,
  type PlanetId,
} from './labsEngines';
import { MathFormula } from '../../components/MathFormula';
import { useLanguage } from '../../context/LanguageContext';

const PLANET_NAMES_EN: Record<PlanetId, string> = {
  earth: 'Earth',
  moon: 'Moon',
  mars: 'Mars',
};

export function DeltaVOrbitalLab() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [planetId, setPlanetId] = useState<PlanetId>('earth');
  const [altitudeKm, setAltitudeKm] = useState(PLANETS.earth.defaultAltitudeKm);
  const [speedKms, setSpeedKms] = useState(PLANETS.earth.defaultSpeedKms);
  const [angleDeg, setAngleDeg] = useState(0);
  const [running, setRunning] = useState(true);
  const [simState, setSimState] = useState<OrbitalState>(() =>
    createInitialOrbitalState('earth', PLANETS.earth.defaultAltitudeKm, PLANETS.earth.defaultSpeedKms, 0)
  );
  const [crashed, setCrashed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<Array<{ xKm: number; yKm: number }>>([]);
  const simStateRef = useRef<OrbitalState>(simState);

  const planet = PLANETS[planetId];

  const prediction = useMemo(
    () => predictOrbitTrajectory(planetId, altitudeKm, speedKms, angleDeg),
    [planetId, altitudeKm, speedKms, angleDeg]
  );

  const resetOrbit = (
    pId = planetId,
    alt = altitudeKm,
    spd = speedKms,
    ang = angleDeg,
    autoPlay = true
  ) => {
    const next = createInitialOrbitalState(pId, alt, spd, ang);
    simStateRef.current = next;
    trailRef.current = [{ xKm: next.xKm, yKm: next.yKm }];
    setSimState(next);
    setCrashed(false);
    setRunning(autoPlay);
  };

  const handlePlanetChange = (nextId: PlanetId) => {
    const cfg = PLANETS[nextId];
    setPlanetId(nextId);
    setAltitudeKm(cfg.defaultAltitudeKm);
    setSpeedKms(cfg.defaultSpeedKms);
    setAngleDeg(0);
    resetOrbit(nextId, cfg.defaultAltitudeKm, cfg.defaultSpeedKms, 0, true);
  };

  // Re-initialize spacecraft whenever launch parameters change
  useEffect(() => {
    resetOrbit(planetId, altitudeKm, speedKms, angleDeg, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [altitudeKm, speedKms, angleDeg]);

  // Animation loop
  useEffect(() => {
    let rafId = 0;
    let frameCount = 0;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      // Dynamic scale so planet + orbit fit comfortably
      const maxExtentKm = Math.max(
        planet.radiusKm * 2.8,
        ...prediction.points.slice(0, 120).map((p) => Math.hypot(p.xKm, p.yKm) * 1.15)
      );
      const clampedExtent = Math.min(maxExtentKm, planet.radiusKm * 6.5);
      const scale = (Math.min(w, h) * 0.45) / clampedExtent;

      // Deep space background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      // Subtle deterministic starfield
      ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 197 + 31) % w);
        const sy = ((i * 113 + 67) % h);
        const sr = (i % 3 === 0 ? 1.5 : 0.9);
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Atmosphere glow
      const planetRpx = Math.max(18, planet.radiusKm * scale);
      if (planet.atmosphereKm > 0) {
        const atmoRpx = (planet.radiusKm + planet.atmosphereKm * 2.5) * scale;
        const grad = ctx.createRadialGradient(cx, cy, planetRpx * 0.9, cx, cy, Math.max(planetRpx + 10, atmoRpx));
        grad.addColorStop(0, planet.atmosphereColor);
        grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(planetRpx + 10, atmoRpx), 0, Math.PI * 2);
        ctx.fill();
      }

      // Planet disc
      const bodyGrad = ctx.createRadialGradient(
        cx - planetRpx * 0.3,
        cy - planetRpx * 0.3,
        planetRpx * 0.15,
        cx,
        cy,
        planetRpx
      );
      bodyGrad.addColorStop(0, planet.accentColor);
      bodyGrad.addColorStop(0.55, planet.surfaceColor);
      bodyGrad.addColorStop(1, '#0F172A');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, planetRpx, 0, Math.PI * 2);
      ctx.fill();

      // Predicted trajectory (dashed)
      if (prediction.points.length > 1) {
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle =
          prediction.status === 'impact'
            ? 'rgba(244, 63, 94, 0.7)'
            : prediction.status === 'escape'
            ? 'rgba(251, 191, 36, 0.75)'
            : 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        prediction.points.forEach((pt, idx) => {
          const px = cx + pt.xKm * scale;
          const py = cy + pt.yKm * scale;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      }

      // Live spacecraft trail
      const trail = trailRef.current;
      if (trail.length > 1) {
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        trail.forEach((pt, idx) => {
          const px = cx + pt.xKm * scale;
          const py = cy + pt.yKm * scale;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      // Spacecraft marker + velocity vector
      const cur = simStateRef.current;
      const sx = cx + cur.xKm * scale;
      const sy = cy + cur.yKm * scale;

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + cur.vxKms * 3.5, sy + cur.vyKms * 3.5);
      ctx.stroke();

      ctx.fillStyle = crashed ? '#F43F5E' : '#F8FAFC';
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const tick = () => {
      if (running && !crashed) {
        // Advance several physics sub-steps per frame for smooth orbits
        const subStepSec = planetId === 'moon' ? 8 : 16;
        let cur = simStateRef.current;
        let hit = false;
        for (let s = 0; s < 3; s++) {
          cur = stepOrbitalStateRK4(cur, planet.muKm3s2, subStepSec);
          const r = Math.hypot(cur.xKm, cur.yKm);
          if (r <= planet.radiusKm + planet.atmosphereKm * 0.5) {
            hit = true;
            break;
          }
          if (r > planet.radiusKm * 10) {
            // Loop back nicely if it flew far off-screen
            cur = createInitialOrbitalState(planetId, altitudeKm, speedKms, angleDeg);
            trailRef.current = [];
            break;
          }
        }
        simStateRef.current = cur;
        trailRef.current.push({ xKm: cur.xKm, yKm: cur.yKm });
        if (trailRef.current.length > 220) trailRef.current.shift();
        if (hit) setCrashed(true);

        frameCount += 1;
        if (frameCount % 6 === 0) {
          setSimState(cur);
        }
      }
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [running, crashed, planet, planetId, altitudeKm, speedKms, angleDeg, prediction]);

  const liveSpeedKms = Math.hypot(simState.vxKms, simState.vyKms);
  const liveAltitudeKm = Math.max(0, Math.hypot(simState.xKm, simState.yKm) - planet.radiusKm);

  const maxSpeedSlider = planetId === 'earth' ? 13 : planetId === 'mars' ? 7 : 3.5;
  const minSpeedSlider = planetId === 'earth' ? 3 : planetId === 'mars' ? 1.5 : 0.6;
  const maxAltSlider = planetId === 'earth' ? 6000 : planetId === 'mars' ? 4000 : 2000;

  return (
    <div data-testid="lab-deltav-orbital" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Canvas Stage */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-md">
          <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-400">
              <Rocket className="w-4 h-4" />
              <span>{isEn ? 'DeltaV Orbital Simulator' : 'Simulador Orbital DeltaV'} · {isEn ? PLANET_NAMES_EN[planetId] : planet.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? (isEn ? 'Pause' : 'Pausar') : (isEn ? 'Resume' : 'Reanudar')}
              </button>
              <button
                type="button"
                onClick={() => resetOrbit()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isEn ? 'Relaunch' : 'Relanzar'}
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={640}
            height={420}
            className="w-full h-[300px] sm:h-[380px] block"
          />

          {/* Status banner */}
          <div
            className={`px-4 py-2.5 text-xs font-bold flex items-center justify-between gap-2 ${
              prediction.status === 'impact' || crashed
                ? 'bg-rose-950/90 text-rose-200 border-t border-rose-800'
                : prediction.status === 'escape'
                ? 'bg-amber-950/90 text-amber-200 border-t border-amber-800'
                : 'bg-emerald-950/80 text-emerald-200 border-t border-emerald-800'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              {prediction.status === 'impact' || crashed ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  {isEn
                    ? 'Atmospheric / surface impact: increase Δv impulse or reduce injection angle.'
                    : 'Impacto atmosférico / superficie: sube el impulso Δv o reduce el ángulo de entrada.'}
                </>
              ) : prediction.status === 'escape' ? (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  {isEn
                    ? 'Escape velocity exceeded! Hyperbolic interplanetary trajectory.'
                    : '¡Velocidad de escape superada! Trayectoria hiperbólica interplanetaria.'}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  {isEn
                    ? `Stable orbit (${prediction.eccentricity < 0.05 ? 'near-circular' : 'elliptical'}, e = ${prediction.eccentricity.toFixed(2)})`
                    : `Órbita estable (${prediction.eccentricity < 0.05 ? 'casi circular' : 'elíptica'}, e = ${prediction.eccentricity.toFixed(2)})`}
                </>
              )}
            </span>
          </div>
        </div>

        {/* Live Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <div className="text-[11px] font-bold uppercase text-slate-500">{isEn ? 'Current speed' : 'Velocidad actual'}</div>
            <div className="font-mono text-lg font-black text-sky-600 dark:text-sky-400">
              {liveSpeedKms.toFixed(2)} km/s
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <div className="text-[11px] font-bold uppercase text-slate-500">{isEn ? 'Current altitude' : 'Altitud actual'}</div>
            <div className="font-mono text-lg font-black text-slate-900 dark:text-white">
              {Math.round(liveAltitudeKm)} km
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <div className="text-[11px] font-bold uppercase text-slate-500">{isEn ? 'Apogee' : 'Apogeo'}</div>
            <div className="font-mono text-lg font-black text-emerald-600 dark:text-emerald-400">
              {Number.isFinite(prediction.apogeeKm) ? `${Math.round(prediction.apogeeKm)} km` : '∞ (Escape)'}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <div className="text-[11px] font-bold uppercase text-slate-500">{isEn ? 'Perigee' : 'Perigeo'}</div>
            <div className="font-mono text-lg font-black text-amber-600 dark:text-amber-400">
              {Math.round(prediction.perigeeKm)} km
            </div>
          </div>
        </div>
      </div>

      {/* Controls & KaTeX Equations */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isEn ? 'Celestial Body' : 'Cuerpo Celeste'}
            </span>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {(['earth', 'moon', 'mars'] as PlanetId[]).map((pid) => (
                <button
                  key={pid}
                  type="button"
                  data-testid={`orbital-planet-${pid}`}
                  onClick={() => handlePlanetChange(pid)}
                  className={`rounded-xl border py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    planetId === pid
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {isEn ? PLANET_NAMES_EN[pid] : PLANETS[pid].name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{isEn ? 'Orbital impulse (Δv)' : 'Impulso orbital (Δv)'}</span>
                <span className="font-mono text-sky-600 dark:text-sky-400">{speedKms.toFixed(2)} km/s</span>
              </div>
              <input
                type="range"
                aria-label={isEn ? 'Orbital impulse delta-v' : 'Impulso orbital delta-v'}
                min={minSpeedSlider}
                max={maxSpeedSlider}
                step={0.05}
                value={speedKms}
                onChange={(e) => setSpeedKms(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Circular: {prediction.circularSpeedKms.toFixed(2)} km/s</span>
                <span>Escape: {prediction.escapeSpeedKms.toFixed(2)} km/s</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{isEn ? 'Initial altitude' : 'Altitud inicial'}</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">{altitudeKm} km</span>
              </div>
              <input
                type="range"
                aria-label={isEn ? 'Initial altitude' : 'Altitud inicial'}
                min={150}
                max={maxAltSlider}
                step={50}
                value={altitudeKm}
                onChange={(e) => setAltitudeKm(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{isEn ? 'Injection angle' : 'Ángulo de inyección'}</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">{angleDeg}°</span>
              </div>
              <input
                type="range"
                aria-label={isEn ? 'Injection angle' : 'Ángulo de inyección'}
                min={-35}
                max={35}
                step={1}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setSpeedKms(Number(prediction.circularSpeedKms.toFixed(2)));
                setAngleDeg(0);
              }}
              className="rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              {isEn ? 'Set Circular Orbit' : 'Ajustar a Órbita Circular'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSpeedKms(Number((prediction.escapeSpeedKms + 0.3).toFixed(2)));
                setAngleDeg(0);
              }}
              className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              {isEn ? 'Test Interplanetary Escape' : 'Probar Escape Interplanetario'}
            </button>
          </div>
        </div>

        {/* KaTeX Astrodynamics Formula Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-5 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isEn ? 'Astrodynamics Equations (Vis-Viva)' : 'Ecuaciones de Astrodinámica (Vis-Viva)'}
          </p>
          <MathFormula
            displayMode
            formula="v_{\text{circ}} = \sqrt{\frac{GM}{r}} \quad ; \quad v_{\text{esc}} = \sqrt{\frac{2GM}{r}}"
          />
          <MathFormula
            displayMode
            formula="v^2 = GM \left(\frac{2}{r} - \frac{1}{a}\right)"
          />
          {prediction.periodMin && (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isEn ? 'Estimated orbital period:' : 'Período orbital estimado:'}{' '}
              <strong className="text-slate-900 dark:text-white">{prediction.periodMin.toFixed(1)} min</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
