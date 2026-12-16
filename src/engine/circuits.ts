import type { Difficulty } from '../types';

export type LedState = 'off' | 'dim' | 'lit' | 'exploded';

export interface CircuitLevel {
  id: string;
  number: 1 | 2 | 3;
  difficulty: Difficulty;
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  mode: 'single-slider' | 'voltage-and-resistor' | 'series-slots';
  defaultVoltage: number;
  minVoltage: number;
  maxVoltage: number;
  voltageEditable: boolean;
  ledForwardVoltage: number; // V_f
  ledColorHex: string;
  ledColorName: string;
  ledColorNameEn: string;
  minSafeMa: number; // sweet spot low
  maxSafeMa: number; // sweet spot high
  burnThresholdMa: number; // explodes above this
  defaultR1: number;
  defaultR2: number;
  minR: number;
  maxR: number;
  resistorPalette: number[];
  formulaHint: string;
  formulaHintEn: string;
  successExplanation: string;
  successExplanationEn: string;
  explodedExplanation: string;
  explodedExplanationEn: string;
  dimExplanation: string;
  dimExplanationEn: string;
  offExplanation: string;
  offExplanationEn: string;
}

export const CIRCUITS_LEVELS: CircuitLevel[] = [
  {
    id: 'circuits-1',
    number: 1,
    difficulty: 'facil',
    title: 'Protege el LED rojo',
    titleEn: 'Protect the Red LED',
    brief: 'Cierra el interruptor y ajusta la resistencia para que por el LED de 2.0 V circulen entre 15 y 25 mA sin quemarlo.',
    briefEn: 'Close the switch and tune the resistor so 15 to 25 mA flows through the 2.0 V LED without burning it out.',
    mode: 'single-slider',
    defaultVoltage: 9,
    minVoltage: 9,
    maxVoltage: 9,
    voltageEditable: false,
    ledForwardVoltage: 2.0,
    ledColorHex: '#EF4444',
    ledColorName: 'LED Rojo (2.0 V)',
    ledColorNameEn: 'Red LED (2.0 V)',
    minSafeMa: 15,
    maxSafeMa: 25,
    burnThresholdMa: 30,
    defaultR1: 820,
    defaultR2: 0,
    minR: 50,
    maxR: 1000,
    resistorPalette: [100, 220, 330, 470, 680, 1000],
    formulaHint:
      'I = (V − V_LED) / R  →  Para V = 9 V, V_LED = 2 V y R = 350 Ω: I = 7 V / 350 Ω = 0.020 A = 20 mA.',
    formulaHintEn:
      'I = (V − V_LED) / R  →  For V = 9 V, V_LED = 2 V, and R = 350 Ω: I = 7 V / 350 Ω = 0.020 A = 20 mA.',
    successExplanation:
      'La resistencia absorbió los 7 V sobrantes y limitó el paso de electrones a la zona segura, logrando un brillo estable sin sobrecalentar el diodo.',
    successExplanationEn:
      'The resistor absorbed the excess 7 V and limited electron flow into the safe zone, achieving steady brightness without overheating the diode.',
    explodedExplanation:
      '¡Demasiada corriente! Con una resistencia tan baja, el exceso de electrones disparó el calor por efecto Joule (P = I²·R) y fundió el LED.',
    explodedExplanationEn:
      'Too much current! With such a low resistance, excess electron flow spiked Joule heating (P = I²·R) and burned out the LED.',
    dimExplanation:
      'Pasa muy poca corriente: la resistencia es demasiado alta y frena tantos electrones que el LED apenas alcanza a iluminarse.',
    dimExplanationEn:
      'Too little current is flowing: the resistance is too high and restricts electrons so much that the LED barely glows.',
    offExplanation:
      'El interruptor está abierto (o el voltaje no supera la barrera del LED). Sin un camino cerrado no circula corriente eléctrica.',
    offExplanationEn:
      'The switch is open (or supply voltage is below the LED forward barrier). Without a closed loop, no electric current flows.',
  },
  {
    id: 'circuits-2',
    number: 2,
    difficulty: 'medio',
    title: 'Fuente variable y LED azul',
    titleEn: 'Variable Supply & Blue LED',
    brief: 'El LED azul exige al menos 3.0 V para conducir. Ajusta la batería y la resistencia para clavar la corriente entre 18 y 22 mA.',
    briefEn: 'The blue LED requires at least 3.0 V to conduct. Adjust battery voltage and resistance to hit 18–22 mA.',
    mode: 'voltage-and-resistor',
    defaultVoltage: 5,
    minVoltage: 2,
    maxVoltage: 12,
    voltageEditable: true,
    ledForwardVoltage: 3.0,
    ledColorHex: '#0EA5E9',
    ledColorName: 'LED Azul (3.0 V)',
    ledColorNameEn: 'Blue LED (3.0 V)',
    minSafeMa: 18,
    maxSafeMa: 22,
    burnThresholdMa: 28,
    defaultR1: 600,
    defaultR2: 0,
    minR: 50,
    maxR: 1000,
    resistorPalette: [100, 150, 220, 330, 470, 680],
    formulaHint:
      'I = (V − 3.0 V) / R. Si V ≤ 3.0 V, el LED bloquea el paso (I = 0 mA). Ejemplo: V = 9 V y R = 300 Ω → I = 20.0 mA.',
    formulaHintEn:
      'I = (V − 3.0 V) / R. If V ≤ 3.0 V, the LED blocks conduction (I = 0 mA). Example: V = 9 V and R = 300 Ω → I = 20.0 mA.',
    successExplanation:
      'Superaste la barrera de 3.0 V del semiconductor azul y ajustaste la relación voltaje/resistencia con precisión milimétrica.',
    successExplanationEn:
      'You overcame the 3.0 V barrier of the blue semiconductor and tuned the voltage-to-resistance ratio with precision.',
    explodedExplanation:
      '¡Corto térmico! La diferencia (V − 3 V) sobre esa resistencia generó más de 28 mA y reventó la cápsula del LED azul.',
    explodedExplanationEn:
      'Thermal overload! The voltage drop (V − 3 V) across that resistor pushed over 28 mA and blew out the blue LED.',
    dimExplanation:
      'El LED conduce pero sigue por debajo de 18 mA. Sube el voltaje de la fuente o reduce el valor de la resistencia.',
    dimExplanationEn:
      'The LED conducts but stays below 18 mA. Raise the supply voltage or lower the resistance value.',
    offExplanation:
      'Recuerda cerrar el interruptor y asegurarte de que la fuente supere los 3.0 V de tensión directa del LED azul.',
    offExplanationEn:
      'Remember to close the switch and ensure the supply exceeds the 3.0 V forward voltage of the blue LED.',
  },
  {
    id: 'circuits-3',
    number: 3,
    difficulty: 'reto',
    title: 'Resistencias en serie a 12 V',
    titleEn: 'Series Resistors at 12 V',
    brief: 'Con una fuente fija de 12 V y un LED verde (2.2 V), elige dos resistencias comerciales en serie (R₁ + R₂) para lograr entre 18 y 22 mA.',
    briefEn: 'With a fixed 12 V supply and a green LED (2.2 V), pick two standard resistors in series (R₁ + R₂) to achieve 18–22 mA.',
    mode: 'series-slots',
    defaultVoltage: 12,
    minVoltage: 12,
    maxVoltage: 12,
    voltageEditable: false,
    ledForwardVoltage: 2.2,
    ledColorHex: '#10B981',
    ledColorName: 'LED Verde (2.2 V)',
    ledColorNameEn: 'Green LED (2.2 V)',
    minSafeMa: 18,
    maxSafeMa: 22,
    burnThresholdMa: 28,
    defaultR1: 470,
    defaultR2: 470,
    minR: 50,
    maxR: 1000,
    resistorPalette: [100, 150, 220, 270, 330, 470],
    formulaHint:
      'En serie las resistencias se suman: R_total = R₁ + R₂. Necesitas R_total ≈ (12 − 2.2) / 0.020 = 490 Ω (ej. 220 Ω + 270 Ω = 490 Ω).',
    formulaHintEn:
      'Series resistors add up: R_total = R₁ + R₂. You need R_total ≈ (12 − 2.2) / 0.020 = 490 Ω (e.g. 220 Ω + 270 Ω = 490 Ω).',
    successExplanation:
      'Al combinar dos resistencias comerciales en serie sumaste exactamente la oposición necesaria para entregar ~20 mA desde 12 V.',
    successExplanationEn:
      'Combining two standard resistors in series provided the exact total resistance needed to deliver ~20 mA from 12 V.',
    explodedExplanation:
      'La resistencia equivalente R₁ + R₂ resultó demasiado pequeña para 12 V, sobrecargando el LED verde por encima de 28 mA.',
    explodedExplanationEn:
      'The equivalent resistance R₁ + R₂ was too low for 12 V, overloading the green LED beyond 28 mA.',
    dimExplanation:
      'La suma R₁ + R₂ frena demasiado el flujo de carga. Prueba una combinación comercial más cercana a 490 Ω.',
    dimExplanationEn:
      'The sum R₁ + R₂ restricts charge flow too much. Try a standard pair closer to 490 Ω.',
    offExplanation:
      'Cierra el interruptor principal para permitir que los electrones fluyan desde la fuente de 12 V a través de R₁, R₂ y el LED.',
    offExplanationEn:
      'Close the main switch so electrons can flow from the 12 V source through R₁, R₂, and the LED.',
  },
];

export interface CircuitReading {
  switchClosed: boolean;
  voltage: number;
  totalResistance: number;
  voltageDropResistor: number;
  currentMa: number;
  powerMw: number;
  ledState: LedState;
  isSolved: boolean;
}

export function evaluateCircuit(
  level: CircuitLevel,
  params: {
    switchClosed: boolean;
    voltage: number;
    r1: number;
    r2?: number;
  }
): CircuitReading {
  const safeV = Number.isFinite(params.voltage) ? Math.max(0, params.voltage) : 0;
  const safeR1 = Number.isFinite(params.r1) ? Math.max(1, params.r1) : 100;
  const safeR2 =
    level.mode === 'series-slots'
      ? Number.isFinite(params.r2 ?? 0)
        ? Math.max(1, params.r2 ?? 100)
        : 100
      : 0;
  const totalResistance = Math.max(1, safeR1 + safeR2);

  if (!params.switchClosed || safeV <= level.ledForwardVoltage) {
    return {
      switchClosed: params.switchClosed,
      voltage: safeV,
      totalResistance,
      voltageDropResistor: 0,
      currentMa: 0,
      powerMw: 0,
      ledState: 'off',
      isSolved: false,
    };
  }

  const voltageDropResistor = safeV - level.ledForwardVoltage;
  const currentAmps = voltageDropResistor / totalResistance;
  const currentMa = Number((currentAmps * 1000).toFixed(1));
  const powerMw = Number((voltageDropResistor * currentMa).toFixed(1));

  let ledState: LedState = 'off';
  if (currentMa > level.burnThresholdMa) {
    ledState = 'exploded';
  } else if (currentMa >= level.minSafeMa && currentMa <= level.maxSafeMa) {
    ledState = 'lit';
  } else if (currentMa >= 4) {
    ledState = 'dim';
  } else {
    ledState = 'off';
  }

  // Note: between maxSafeMa and burnThresholdMa is still bright but slightly above target band -> treat as 'dim' or warning unless in safe band
  if (currentMa > level.maxSafeMa && currentMa <= level.burnThresholdMa) {
    ledState = 'dim';
  }

  return {
    switchClosed: params.switchClosed,
    voltage: safeV,
    totalResistance,
    voltageDropResistor: Number(voltageDropResistor.toFixed(2)),
    currentMa,
    powerMw,
    ledState,
    isSolved: ledState === 'lit',
  };
}

/** Returns 3 color bands (first digit, second digit, multiplier) for visual resistor realism */
export function getResistorColorBands(ohms: number): [string, string, string] {
  const palette: Record<number, string> = {
    0: '#1E293B', // black
    1: '#92400E', // brown
    2: '#DC2626', // red
    3: '#EA580C', // orange
    4: '#EAB308', // yellow
    5: '#16A34A', // green
    6: '#2563EB', // blue
    7: '#7C3AED', // violet
    8: '#64748B', // gray
    9: '#F8FAFC', // white
  };

  const rounded = Math.max(10, Math.round(ohms));
  const digits = String(rounded);
  const d1 = Number(digits[0]) || 1;
  const d2 = Number(digits[1]) || 0;
  const mult = Math.max(0, Math.min(6, digits.length - 2));

  return [palette[d1] ?? '#92400E', palette[d2] ?? '#1E293B', palette[mult] ?? '#92400E'];
}
