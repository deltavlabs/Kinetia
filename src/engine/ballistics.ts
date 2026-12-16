import type { Difficulty } from '../types';

export type PlanetId = 'earth' | 'mars' | 'moon';

export interface PlanetConfig {
  id: PlanetId;
  name: string;
  nameEn: string;
  gravity: number; // m/s^2
  skyTopLight: string;
  skyBottomLight: string;
  skyTopDark: string;
  skyBottomDark: string;
  groundLight: string;
  groundDark: string;
  accent: string;
}

export const PLANETS: Record<PlanetId, PlanetConfig> = {
  earth: {
    id: 'earth',
    name: 'Tierra',
    nameEn: 'Earth',
    gravity: 9.81,
    skyTopLight: '#E0F2FE',
    skyBottomLight: '#F8FAFC',
    skyTopDark: '#0C1E35',
    skyBottomDark: '#0F172A',
    groundLight: '#10B981',
    groundDark: '#065F46',
    accent: '#0284C7',
  },
  mars: {
    id: 'mars',
    name: 'Marte',
    nameEn: 'Mars',
    gravity: 3.72,
    skyTopLight: '#FFEDD5',
    skyBottomLight: '#FFF7ED',
    skyTopDark: '#2B1410',
    skyBottomDark: '#171014',
    groundLight: '#EA580C',
    groundDark: '#9A3412',
    accent: '#EA580C',
  },
  moon: {
    id: 'moon',
    name: 'Luna',
    nameEn: 'Moon',
    gravity: 1.62,
    skyTopLight: '#E2E8F0',
    skyBottomLight: '#F8FAFC',
    skyTopDark: '#090D16',
    skyBottomDark: '#111827',
    groundLight: '#64748B',
    groundDark: '#334155',
    accent: '#6366F1',
  },
};

export interface RectObstacle {
  x: number; // meters from cannon x=0
  y: number; // bottom height in meters from ground y=0
  width: number; // meters
  height: number; // meters
  label?: string;
  labelEn?: string;
}

export interface TargetZone {
  x: number; // center x in meters
  y: number; // center y in meters
  radius: number; // meters
}

export interface BallisticsLevel {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  worldWidth: number; // meters
  worldHeight: number; // meters
  cannonY: number; // meters above ground
  defaultPlanet: PlanetId;
  allowPlanetSwitch: boolean;
  defaultAngle: number;
  defaultVelocity: number;
  minVelocity: number;
  maxVelocity: number;
  target: TargetZone;
  obstacles: RectObstacle[];
  formulaHint: string;
  formulaHintEn: string;
  successExplanation: string;
  successExplanationEn: string;
  failObstacleExplanation: string;
  failObstacleExplanationEn: string;
  failMissExplanation: string;
  failMissExplanationEn: string;
}

export const BALLISTICS_LEVELS: BallisticsLevel[] = [
  {
    id: 'ballistics-1',
    number: 1,
    difficulty: 'facil',
    title: 'Tiro parabólico en la Tierra',
    titleEn: 'Projectile Motion on Earth',
    brief: 'Ajusta el ángulo y la velocidad inicial para alcanzar la diana a 60 metros bajo gravedad terrestre.',
    briefEn: 'Adjust the launch angle and initial speed to hit the target 60 meters away under Earth gravity.',
    worldWidth: 90,
    worldHeight: 48,
    cannonY: 2,
    defaultPlanet: 'earth',
    allowPlanetSwitch: false,
    defaultAngle: 35,
    defaultVelocity: 20,
    minVelocity: 8,
    maxVelocity: 40,
    target: { x: 60, y: 2.8, radius: 4.0 },
    obstacles: [],
    formulaHint:
      'x(t) = v₀·cos(θ)·t  |  y(t) = y₀ + v₀·sen(θ)·t − ½·g·t²  |  Alcance máximo a 45°: R ≈ v₀² / g',
    formulaHintEn:
      'x(t) = v₀·cos(θ)·t  |  y(t) = y₀ + v₀·sin(θ)·t − ½·g·t²  |  Max range at 45°: R ≈ v₀² / g',
    successExplanation:
      'La componente horizontal vₓ mantuvo su velocidad constante mientras la gravedad frenó y aceleró vᵧ trazando una parábola exacta hasta la diana.',
    successExplanationEn:
      'The horizontal velocity component vₓ stayed constant while gravity decelerated and accelerated vᵧ, tracing an exact parabola onto the target.',
    failObstacleExplanation: 'El proyectil chocó contra el obstáculo antes de completar su curva.',
    failObstacleExplanationEn: 'The projectile collided with the obstacle before completing its arc.',
    failMissExplanation:
      'Te quedaste corto o te pasaste: recuerda que cerca de 45° aprovechas al máximo el alcance horizontal.',
    failMissExplanationEn:
      'Too short or too far: remember that launching near 45° maximizes horizontal range.',
  },
  {
    id: 'ballistics-2',
    number: 2,
    difficulty: 'medio',
    title: 'Superar el muro en Marte',
    titleEn: 'Clearing the Wall on Mars',
    brief: 'En Marte la gravedad es menor (3.72 m/s²). Eleva el ángulo para pasar por encima del muro central y acertar en la plataforma.',
    briefEn: 'Gravity is weaker on Mars (3.72 m/s²). Raise the launch angle to clear the central wall and land on the platform.',
    worldWidth: 95,
    worldHeight: 54,
    cannonY: 2,
    defaultPlanet: 'mars',
    allowPlanetSwitch: false,
    defaultAngle: 30,
    defaultVelocity: 18,
    minVelocity: 8,
    maxVelocity: 35,
    target: { x: 74, y: 9, radius: 3.8 },
    obstacles: [
      { x: 42, y: 0, width: 5, height: 26, label: 'Muro 26 m', labelEn: '26 m Wall' },
    ],
    formulaHint:
      'Altura máxima: hₘₐₓ = y₀ + (v₀·sen(θ))² / (2·g). Con menor gravedad g, un mismo impulso alcanza mucha mayor altura.',
    formulaHintEn:
      'Maximum height: hₘₐₓ = y₀ + (v₀·sin(θ))² / (2·g). With weaker gravity g, the same impulse reaches much higher.',
    successExplanation:
      'Al aumentar el ángulo elevaste vᵧ para superar los 26 m del muro, aprovechando que la baja gravedad marciana prolonga el tiempo de vuelo.',
    successExplanationEn:
      'Raising the angle boosted vᵧ to clear the 26 m wall, using Mars’s lower gravity to extend the flight time.',
    failObstacleExplanation:
      'Impactaste contra el muro marciano. Sube el ángulo para dar más velocidad vertical vᵧ y pasar por arriba.',
    failObstacleExplanationEn:
      'You hit the Martian wall. Increase the launch angle for more vertical speed vᵧ to clear it.',
    failMissExplanation:
      'Superaste el muro pero fallaste la plataforma. Ajusta ligeramente la velocidad inicial v₀ para afinar el punto de caída.',
    failMissExplanationEn:
      'You cleared the wall but missed the platform. Fine-tune the initial speed v₀ to adjust the landing spot.',
  },
  {
    id: 'ballistics-3',
    number: 3,
    difficulty: 'reto',
    title: 'Ventana orbital en gravedad variable',
    titleEn: 'Orbital Window in Variable Gravity',
    brief: 'Elige planeta, ángulo y velocidad para cruzar la ventana entre el pilar inferior y la viga superior hasta la diana elevada.',
    briefEn: 'Choose planet, angle, and speed to thread the window between the lower pillar and upper beam to hit the elevated target.',
    worldWidth: 100,
    worldHeight: 56,
    cannonY: 2,
    defaultPlanet: 'moon',
    allowPlanetSwitch: true,
    defaultAngle: 42,
    defaultVelocity: 12,
    minVelocity: 6,
    maxVelocity: 38,
    target: { x: 82, y: 16, radius: 3.6 },
    obstacles: [
      { x: 46, y: 0, width: 5, height: 18, label: 'Pilar 18 m', labelEn: '18 m Pillar' },
      { x: 46, y: 31, width: 5, height: 25, label: 'Viga superior', labelEn: 'Upper Beam' },
    ],
    formulaHint:
      'Al pasar por x = 48.5 m el tiempo es t = x / (v₀·cos(θ)). Necesitas que 18 m < y(t) < 31 m y después coincidir con la diana.',
    formulaHintEn:
      'At x = 48.5 m the elapsed time is t = x / (v₀·cos(θ)). You need 18 m < y(t) < 31 m and then intersect the target.',
    successExplanation:
      'Equilibraste la curvatura gravitatoria con precisión: tu parábola cruzó justo por la ventana de 13 metros y descendió sobre la diana.',
    successExplanationEn:
      'You balanced the gravitational curvature with precision: your parabola threaded the 13-meter window and descended right onto the target.',
    failObstacleExplanation:
      'Chocaste con uno de los bloques de la ventana. Cambia la gravedad o ajusta ángulo y velocidad para centrar la curva entre 18 m y 31 m.',
    failObstacleExplanationEn:
      'You hit one of the window blocks. Switch gravity or adjust angle and speed to thread the arc between 18 m and 31 m.',
    failMissExplanation:
      'Cruzaste la ventana pero la trayectoria no tocó la diana. Ajusta unos pocos metros por segundo o 2° de inclinación.',
    failMissExplanationEn:
      'You threaded the window but missed the target. Adjust speed by a few m/s or shift the angle by 2°.',
  },
];

export interface ProjectileState {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
}

export interface SimulationOutcome {
  hitTarget: boolean;
  hitObstacle: boolean;
  hitGround: boolean;
  outOfBounds: boolean;
  impactPoint: { x: number; y: number };
  flightTime: number;
  maxHeight: number;
  points: ProjectileState[];
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function evaluateProjectileAt(
  angleDeg: number,
  velocity: number,
  gravity: number,
  cannonY: number,
  t: number
): ProjectileState {
  const safeAngle = clampNumber(angleDeg, 1, 89);
  const safeVel = clampNumber(velocity, 0.1, 200);
  const safeG = Math.max(0.1, Number.isFinite(gravity) ? gravity : 9.81);
  const safeT = Math.max(0, Number.isFinite(t) ? t : 0);

  const rad = (safeAngle * Math.PI) / 180;
  const vx = safeVel * Math.cos(rad);
  const vy0 = safeVel * Math.sin(rad);

  const x = vx * safeT;
  const y = cannonY + vy0 * safeT - 0.5 * safeG * safeT * safeT;
  const vy = vy0 - safeG * safeT;
  const speed = Math.hypot(vx, vy);

  return { t: safeT, x, y, vx, vy, speed };
}

export function pointHitsObstacle(x: number, y: number, obstacle: RectObstacle, projectileRadius = 0.7): boolean {
  const closestX = clampNumber(x, obstacle.x, obstacle.x + obstacle.width);
  const closestY = clampNumber(y, obstacle.y, obstacle.y + obstacle.height);
  const dx = x - closestX;
  const dy = y - closestY;
  return dx * dx + dy * dy <= projectileRadius * projectileRadius;
}

export function pointHitsTarget(x: number, y: number, target: TargetZone, projectileRadius = 0.7): boolean {
  const dist = Math.hypot(x - target.x, y - target.y);
  return dist <= target.radius + projectileRadius;
}

export function simulateTrajectory(
  level: BallisticsLevel,
  angleDeg: number,
  velocity: number,
  gravity: number,
  dt = 0.025,
  maxTime = 20,
  dragCoeff = 0
): SimulationOutcome {
  const safeDt = Math.max(0.005, dt);
  const safeDrag = Math.max(0, Number.isFinite(dragCoeff) ? dragCoeff : 0);
  const points: ProjectileState[] = [];
  let maxHeight = level.cannonY;

  const initial = evaluateProjectileAt(angleDeg, velocity, gravity, level.cannonY, 0);
  let curX = initial.x;
  let curY = initial.y;
  let curVx = initial.vx;
  let curVy = initial.vy;

  for (let t = 0; t <= maxTime; t += safeDt) {
    let state: ProjectileState;
    if (safeDrag === 0) {
      state = evaluateProjectileAt(angleDeg, velocity, gravity, level.cannonY, t);
    } else {
      if (t > 0) {
        const speedNow = Math.hypot(curVx, curVy);
        const ax = -safeDrag * speedNow * curVx;
        const ay = -gravity - safeDrag * speedNow * curVy;
        curVx += ax * safeDt;
        curVy += ay * safeDt;
        curX += curVx * safeDt;
        curY += curVy * safeDt;
      }
      state = {
        t,
        x: curX,
        y: curY,
        vx: curVx,
        vy: curVy,
        speed: Math.hypot(curVx, curVy),
      };
    }

    points.push(state);
    if (state.y > maxHeight) maxHeight = state.y;

    if (pointHitsTarget(state.x, state.y, level.target)) {
      return {
        hitTarget: true,
        hitObstacle: false,
        hitGround: false,
        outOfBounds: false,
        impactPoint: { x: state.x, y: state.y },
        flightTime: t,
        maxHeight,
        points,
      };
    }

    for (const obs of level.obstacles) {
      if (pointHitsObstacle(state.x, state.y, obs)) {
        return {
          hitTarget: false,
          hitObstacle: true,
          hitGround: false,
          outOfBounds: false,
          impactPoint: { x: state.x, y: state.y },
          flightTime: t,
          maxHeight,
          points,
        };
      }
    }

    if (t > 0 && state.y <= 0) {
      return {
        hitTarget: false,
        hitObstacle: false,
        hitGround: true,
        outOfBounds: false,
        impactPoint: { x: state.x, y: 0 },
        flightTime: t,
        maxHeight,
        points,
      };
    }

    if (state.x > level.worldWidth + 5 || state.y > level.worldHeight * 2.5) {
      return {
        hitTarget: false,
        hitObstacle: false,
        hitGround: false,
        outOfBounds: true,
        impactPoint: { x: state.x, y: state.y },
        flightTime: t,
        maxHeight,
        points,
      };
    }
  }

  const last = points[points.length - 1] ?? initial;
  return {
    hitTarget: false,
    hitObstacle: false,
    hitGround: false,
    outOfBounds: true,
    impactPoint: { x: last.x, y: last.y },
    flightTime: last.t,
    maxHeight,
    points,
  };
}
