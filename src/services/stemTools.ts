/**
 * Pure STEM computation utilities:
 * 1) Safe recursive-descent function evaluator f(x) for the Quick Function Grapher (no eval/Function).
 * 2) Engineering Unit Converter across 7 physical categories.
 */

type Token =
  | { type: 'number'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

function tokenizeFunction(input: string): Token[] {
  const cleaned = input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .replace(/,/g, '.')
    .trim();

  const tokens: Token[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dots = 0;
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        if (cleaned[i] === '.') dots++;
        if (dots > 1) throw new Error('Invalid number');
        numStr += cleaned[i];
        i++;
      }
      const value = Number(numStr);
      if (!Number.isFinite(value)) throw new Error('Invalid number');
      tokens.push({ type: 'number', value });
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      let ident = '';
      while (i < cleaned.length && /[a-zA-Z]/.test(cleaned[i])) {
        ident += cleaned[i].toLowerCase();
        i++;
      }
      tokens.push({ type: 'ident', value: ident });
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }

    throw new Error(`Unsupported symbol: ${ch}`);
  }

  return tokens;
}

/**
 * Compiles a user-entered f(x) expression (e.g. "sin(x)", "x^2 - 4", "2*x + 1", "exp(-x^2)")
 * into a fast reusable evaluator function (in radians).
 */
export function compileMathFunction(
  expression: string
): { ok: true; fn: (x: number) => number } | { ok: false; error: string } {
  try {
    const rawExpr = expression.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, '').trim();
    const tokens = tokenizeFunction(rawExpr);
    if (tokens.length === 0) {
      return { ok: false, error: 'Empty expression' };
    }

    const evaluateAt = (xVal: number): number => {
      let pos = 0;
      const peek = () => tokens[pos];
      const consume = () => tokens[pos++];

      const parseAddSub = (): number => {
        let left = parseMulDiv();
        while (peek()?.type === 'op' && ((peek() as { value: string }).value === '+' || (peek() as { value: string }).value === '-')) {
          const op = (consume() as { type: 'op'; value: '+' | '-' }).value;
          const right = parseMulDiv();
          left = op === '+' ? left + right : left - right;
        }
        return left;
      };

      const parseMulDiv = (): number => {
        let left = parsePower();
        while (true) {
          const next = peek();
          if (next?.type === 'op' && (next.value === '*' || next.value === '/')) {
            consume();
            const right = parsePower();
            if (next.value === '/') {
              if (Math.abs(right) < 1e-12) return Number.NaN;
              left = left / right;
            } else {
              left = left * right;
            }
          } else if (next?.type === 'lparen' || next?.type === 'ident') {
            // Implicit multiplication: 2x, 3sin(x), (x+1)(x-1)
            left = left * parsePower();
          } else {
            break;
          }
        }
        return left;
      };

      const parsePower = (): number => {
        const base = parseUnary();
        if (peek()?.type === 'op' && (peek() as { value: string }).value === '^') {
          consume();
          const exp = parsePower();
          return Math.pow(base, exp);
        }
        return base;
      };

      const parseUnary = (): number => {
        const next = peek();
        if (next?.type === 'op' && next.value === '-') {
          consume();
          return -parseUnary();
        }
        if (next?.type === 'op' && next.value === '+') {
          consume();
          return parseUnary();
        }
        return parsePrimary();
      };

      const parsePrimary = (): number => {
        const tok = peek();
        if (!tok) throw new Error('Incomplete expression');

        if (tok.type === 'number') {
          consume();
          return tok.value;
        }

        if (tok.type === 'lparen') {
          consume();
          const inner = parseAddSub();
          if (peek()?.type !== 'rparen') throw new Error('Missing closing parenthesis');
          consume();
          return inner;
        }

        if (tok.type === 'ident') {
          consume();
          if (tok.value === 'x') return xVal;
          if (tok.value === 'pi') return Math.PI;
          if (tok.value === 'e') return Math.E;

          let arg: number;
          if (peek()?.type === 'lparen') {
            consume();
            arg = parseAddSub();
            if (peek()?.type !== 'rparen') throw new Error('Missing closing parenthesis');
            consume();
          } else {
            arg = parseUnary();
          }

          switch (tok.value) {
            case 'sin':
            case 'sen':
              return Math.sin(arg);
            case 'cos':
              return Math.cos(arg);
            case 'tan': {
              const c = Math.cos(arg);
              if (Math.abs(c) < 1e-6) return Number.NaN;
              return Math.tan(arg);
            }
            case 'sqrt':
              return arg < 0 ? Number.NaN : Math.sqrt(arg);
            case 'abs':
              return Math.abs(arg);
            case 'ln':
              return arg <= 0 ? Number.NaN : Math.log(arg);
            case 'log':
              return arg <= 0 ? Number.NaN : Math.log10(arg);
            case 'exp':
              return Math.exp(arg);
            default:
              throw new Error(`Unknown function: ${tok.value}`);
          }
        }

        throw new Error('Invalid syntax');
      };

      const out = parseAddSub();
      if (pos < tokens.length) throw new Error('Unexpected trailing token');
      return out;
    };

    // Probe syntax once at x = 1.2345 (throws on syntax errors, NaN is fine for domain limits)
    evaluateAt(1.2345);
    return { ok: true, fn: evaluateAt };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid function',
    };
  }
}

export function evaluateFunctionAtX(
  expression: string,
  x: number
): { ok: true; y: number } | { ok: false; error: string } {
  const compiled = compileMathFunction(expression);
  if (!compiled.ok) return compiled;
  const y = compiled.fn(x);
  return { ok: true, y };
}

// ============================================================
// Engineering Unit Converter (7 Categories)
// ============================================================

export type UnitCategoryId =
  | 'length'
  | 'mass'
  | 'force'
  | 'pressure'
  | 'energy'
  | 'velocity'
  | 'angle';

export interface UnitDefinition {
  id: string;
  symbol: string;
  label: string;
  labelEn: string;
  /** Multiplier to convert 1 unit into the category's SI base unit */
  toBase: number;
}

export interface UnitCategory {
  id: UnitCategoryId;
  units: UnitDefinition[];
}

export const UNIT_CATEGORIES: UnitCategory[] = [
  {
    id: 'length',
    units: [
      { id: 'm', symbol: 'm', label: 'Metro (m)', labelEn: 'Meter (m)', toBase: 1 },
      { id: 'km', symbol: 'km', label: 'Kilómetro (km)', labelEn: 'Kilometer (km)', toBase: 1000 },
      { id: 'cm', symbol: 'cm', label: 'Centímetro (cm)', labelEn: 'Centimeter (cm)', toBase: 0.01 },
      { id: 'mm', symbol: 'mm', label: 'Milímetro (mm)', labelEn: 'Millimeter (mm)', toBase: 0.001 },
      { id: 'in', symbol: 'in', label: 'Pulgada (in)', labelEn: 'Inch (in)', toBase: 0.0254 },
      { id: 'ft', symbol: 'ft', label: 'Pie (ft)', labelEn: 'Foot (ft)', toBase: 0.3048 },
      { id: 'mi', symbol: 'mi', label: 'Milla (mi)', labelEn: 'Mile (mi)', toBase: 1609.344 },
    ],
  },
  {
    id: 'mass',
    units: [
      { id: 'kg', symbol: 'kg', label: 'Kilogramo (kg)', labelEn: 'Kilogram (kg)', toBase: 1 },
      { id: 'g', symbol: 'g', label: 'Gramo (g)', labelEn: 'Gram (g)', toBase: 0.001 },
      { id: 'mg', symbol: 'mg', label: 'Miligramo (mg)', labelEn: 'Milligram (mg)', toBase: 1e-6 },
      { id: 't', symbol: 't', label: 'Tonelada (t)', labelEn: 'Metric ton (t)', toBase: 1000 },
      { id: 'lb', symbol: 'lb', label: 'Libra (lb)', labelEn: 'Pound (lb)', toBase: 0.45359237 },
      { id: 'oz', symbol: 'oz', label: 'Onza (oz)', labelEn: 'Ounce (oz)', toBase: 0.028349523125 },
    ],
  },
  {
    id: 'force',
    units: [
      { id: 'N', symbol: 'N', label: 'Newton (N)', labelEn: 'Newton (N)', toBase: 1 },
      { id: 'kN', symbol: 'kN', label: 'Kilonewton (kN)', labelEn: 'Kilonewton (kN)', toBase: 1000 },
      { id: 'lbf', symbol: 'lbf', label: 'Libra-fuerza (lbf)', labelEn: 'Pound-force (lbf)', toBase: 4.4482216152605 },
      { id: 'kgf', symbol: 'kgf', label: 'Kilogramo-fuerza (kgf)', labelEn: 'Kilogram-force (kgf)', toBase: 9.80665 },
      { id: 'dyn', symbol: 'dyn', label: 'Dina (dyn)', labelEn: 'Dyne (dyn)', toBase: 1e-5 },
    ],
  },
  {
    id: 'pressure',
    units: [
      { id: 'Pa', symbol: 'Pa', label: 'Pascal (Pa)', labelEn: 'Pascal (Pa)', toBase: 1 },
      { id: 'kPa', symbol: 'kPa', label: 'Kilopascal (kPa)', labelEn: 'Kilopascal (kPa)', toBase: 1000 },
      { id: 'bar', symbol: 'bar', label: 'Bar (bar)', labelEn: 'Bar (bar)', toBase: 100000 },
      { id: 'atm', symbol: 'atm', label: 'Atmósfera (atm)', labelEn: 'Atmosphere (atm)', toBase: 101325 },
      { id: 'psi', symbol: 'psi', label: 'PSI (lbf/in²)', labelEn: 'PSI (lbf/in²)', toBase: 6894.757293168 },
      { id: 'mmHg', symbol: 'mmHg', label: 'Torr / mmHg', labelEn: 'Torr / mmHg', toBase: 133.322387415 },
    ],
  },
  {
    id: 'energy',
    units: [
      { id: 'J', symbol: 'J', label: 'Julio (J)', labelEn: 'Joule (J)', toBase: 1 },
      { id: 'kJ', symbol: 'kJ', label: 'Kilojulio (kJ)', labelEn: 'Kilojoule (kJ)', toBase: 1000 },
      { id: 'cal', symbol: 'cal', label: 'Caloría (cal)', labelEn: 'Calorie (cal)', toBase: 4.184 },
      { id: 'kcal', symbol: 'kcal', label: 'Kilocaloría (kcal)', labelEn: 'Kilocalorie (kcal)', toBase: 4184 },
      { id: 'kWh', symbol: 'kWh', label: 'Kilovatio-hora (kWh)', labelEn: 'Kilowatt-hour (kWh)', toBase: 3600000 },
      { id: 'eV', symbol: 'eV', label: 'Electronvoltio (eV)', labelEn: 'Electronvolt (eV)', toBase: 1.602176634e-19 },
    ],
  },
  {
    id: 'velocity',
    units: [
      { id: 'ms', symbol: 'm/s', label: 'Metro/segundo (m/s)', labelEn: 'Meter/second (m/s)', toBase: 1 },
      { id: 'kmh', symbol: 'km/h', label: 'Kilómetro/hora (km/h)', labelEn: 'Kilometer/hour (km/h)', toBase: 1 / 3.6 },
      { id: 'mph', symbol: 'mph', label: 'Milla/hora (mph)', labelEn: 'Mile/hour (mph)', toBase: 0.44704 },
      { id: 'kn', symbol: 'kn', label: 'Nudo (kn)', labelEn: 'Knot (kn)', toBase: 1852 / 3600 },
      { id: 'mach', symbol: 'Mach', label: 'Mach (aire 20 °C)', labelEn: 'Mach (air 20 °C)', toBase: 343 },
    ],
  },
  {
    id: 'angle',
    units: [
      { id: 'deg', symbol: '°', label: 'Grados (°)', labelEn: 'Degrees (°)', toBase: Math.PI / 180 },
      { id: 'rad', symbol: 'rad', label: 'Radianes (rad)', labelEn: 'Radians (rad)', toBase: 1 },
      { id: 'grad', symbol: 'gon', label: 'Gradianes (gon)', labelEn: 'Gradians (gon)', toBase: Math.PI / 200 },
      { id: 'rev', symbol: 'rev', label: 'Revoluciones (rev)', labelEn: 'Revolutions (rev)', toBase: Math.PI * 2 },
    ],
  },
];

export function convertEngineeringUnit(
  value: number,
  categoryId: UnitCategoryId,
  fromUnitId: string,
  toUnitId: string
): number | null {
  if (!Number.isFinite(value)) return null;
  const cat = UNIT_CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return null;
  const from = cat.units.find((u) => u.id === fromUnitId);
  const to = cat.units.find((u) => u.id === toUnitId);
  if (!from || !to) return null;
  const baseValue = value * from.toBase;
  return baseValue / to.toBase;
}

export function formatEngineeringNumber(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e6 || abs < 1e-4) {
    return val.toExponential(4).replace(/\.?0+e/, 'e');
  }
  return Number(val.toPrecision(6)).toString();
}
