/**
 * Safe recursive-descent scientific expression evaluator (no eval / Function).
 * Supports +, -, *, /, ^, parentheses, unary minus, constants (pi, e),
 * and functions: sin, cos, tan, sqrt, log, ln, abs.
 */

export type AngleUnit = 'deg' | 'rad';

type Token =
  | { type: 'number'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

function tokenize(input: string, lang: 'es' | 'en' = 'es'): Token[] {
  const isEn = lang === 'en';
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
      let dotCount = 0;
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        if (cleaned[i] === '.') dotCount++;
        if (dotCount > 1) throw new Error(isEn ? 'Invalid number' : 'Número inválido');
        numStr += cleaned[i];
        i++;
      }
      const value = Number(numStr);
      if (!Number.isFinite(value)) throw new Error(isEn ? 'Invalid number' : 'Número inválido');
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

    throw new Error(isEn ? `Unsupported symbol: ${ch}` : `Símbolo no soportado: ${ch}`);
  }

  return tokens;
}

export function evaluateScientificExpression(
  expression: string,
  angleUnit: AngleUnit = 'deg',
  lang: 'es' | 'en' = 'es'
): { ok: true; value: number; formatted: string } | { ok: false; error: string } {
  const isEn = lang === 'en';
  try {
    const tokens = tokenize(expression, lang);
    if (tokens.length === 0) {
      return { ok: false, error: isEn ? 'Enter an expression' : 'Escribe una operación' };
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parseAddSub = (): number => {
      let left = parseMulDiv();
      while (peek()?.type === 'op' && (peek() as { value: string }).value.match(/^[+-]$/)) {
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
            if (Math.abs(right) < 1e-12) throw new Error(isEn ? 'Division by zero' : 'División por cero');
            left = left / right;
          } else {
            left = left * right;
          }
        } else if (next?.type === 'lparen' || next?.type === 'ident') {
          // Implicit multiplication e.g. 2pi or 3(4+1)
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

    const toRad = (v: number) => (angleUnit === 'deg' ? (v * Math.PI) / 180 : v);

    const parsePrimary = (): number => {
      const tok = peek();
      if (!tok) throw new Error(isEn ? 'Incomplete expression' : 'Expresión incompleta');

      if (tok.type === 'number') {
        consume();
        return tok.value;
      }

      if (tok.type === 'lparen') {
        consume();
        const inner = parseAddSub();
        if (peek()?.type !== 'rparen') throw new Error(isEn ? 'Missing closing parenthesis' : 'Falta cerrar paréntesis');
        consume();
        return inner;
      }

      if (tok.type === 'ident') {
        consume();
        if (tok.value === 'pi') return Math.PI;
        if (tok.value === 'e') return Math.E;

        // Function call
        let arg: number;
        if (peek()?.type === 'lparen') {
          consume();
          arg = parseAddSub();
          if (peek()?.type !== 'rparen') throw new Error(isEn ? 'Missing closing parenthesis' : 'Falta cerrar paréntesis');
          consume();
        } else {
          arg = parseUnary();
        }

        switch (tok.value) {
          case 'sin':
          case 'sen':
            return Math.sin(toRad(arg));
          case 'cos':
            return Math.cos(toRad(arg));
          case 'tan': {
            const c = Math.cos(toRad(arg));
            if (Math.abs(c) < 1e-12) throw new Error(isEn ? 'Undefined tangent' : 'Tangente indefinida');
            return Math.tan(toRad(arg));
          }
          case 'sqrt':
            if (arg < 0) throw new Error(isEn ? 'Square root of negative number' : 'Raíz de número negativo');
            return Math.sqrt(arg);
          case 'log':
            if (arg <= 0) throw new Error(isEn ? 'Logarithm out of domain' : 'Logaritmo fuera de dominio');
            return Math.log10(arg);
          case 'ln':
            if (arg <= 0) throw new Error(isEn ? 'Logarithm out of domain' : 'Logaritmo fuera de dominio');
            return Math.log(arg);
          case 'abs':
            return Math.abs(arg);
          default:
            throw new Error(isEn ? `Unknown function: ${tok.value}` : `Función desconocida: ${tok.value}`);
        }
      }

      throw new Error(isEn ? 'Invalid syntax' : 'Sintaxis no válida');
    };

    const raw = parseAddSub();
    if (pos < tokens.length) {
      throw new Error(isEn ? 'Unrecognized operation' : 'Operación no reconocida');
    }
    if (!Number.isFinite(raw)) {
      return { ok: false, error: isEn ? 'Result out of range' : 'Resultado fuera de rango' };
    }

    // Clean tiny floating-point noise (e.g., sin(180°) -> 0)
    const cleaned = Math.abs(raw) < 1e-10 ? 0 : Number(raw.toPrecision(10));
    const formatted = String(cleaned);

    return { ok: true, value: cleaned, formatted };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : (isEn ? 'Calculation error' : 'Error de cálculo'),
    };
  }
}
