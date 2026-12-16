type MathToken =
  | { type: 'num'; value: number }
  | { type: 'id'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

type MathAstNode =
  | { kind: 'num'; value: number }
  | { kind: 'var'; name: 'x' | 'a' | 'b' | 'c' }
  | { kind: 'unary'; op: '+' | '-'; arg: MathAstNode }
  | { kind: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: MathAstNode; right: MathAstNode }
  | { kind: 'call'; fn: (v: number) => number; arg: MathAstNode };

const SAFE_MATH_FUNCS: Record<string, (v: number) => number> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  abs: Math.abs,
  sqrt: Math.sqrt,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log10,
};

const SAFE_MATH_CONSTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

const SAFE_MATH_VARS = new Set(['x', 'a', 'b', 'c']);

function evaluateMathAst(node: MathAstNode, x: number, a: number, b: number, c: number): number {
  switch (node.kind) {
    case 'num':
      return node.value;
    case 'var':
      if (node.name === 'x') return x;
      if (node.name === 'a') return a;
      if (node.name === 'b') return b;
      return c;
    case 'unary': {
      const v = evaluateMathAst(node.arg, x, a, b, c);
      return node.op === '-' ? -v : v;
    }
    case 'binary': {
      const l = evaluateMathAst(node.left, x, a, b, c);
      const r = evaluateMathAst(node.right, x, a, b, c);
      switch (node.op) {
        case '+':
          return l + r;
        case '-':
          return l - r;
        case '*':
          return l * r;
        case '/':
          return l / r;
        case '^':
          return Math.pow(l, r);
      }
    }
    case 'call':
      return node.fn(evaluateMathAst(node.arg, x, a, b, c));
  }
}

/**
 * Pure recursive-descent mathematical expression compiler.
 * Supports x, a, b, c, pi, e, elementary functions, arithmetic, exponents, and implicit multiplication.
 * Zero dynamic code execution (no eval / new Function).
 */
export function parseAndCompileMathExpression(
  rawExpr: string
): ((x: number, a: number, b: number, c: number) => number) | null {
  const cleaned = rawExpr
    .trim()
    .replace(/,/g, '.')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi');

  if (!cleaned || cleaned.length > 120) return null;

  const rawTokens: MathToken[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i++;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || ch === '.') {
      let numStr = '';
      let dotCount = 0;
      while (i < cleaned.length && ((cleaned[i] >= '0' && cleaned[i] <= '9') || cleaned[i] === '.')) {
        if (cleaned[i] === '.') dotCount++;
        numStr += cleaned[i++];
      }
      if (dotCount > 1 || numStr === '.') return null;
      const num = Number(numStr);
      if (!Number.isFinite(num)) return null;
      rawTokens.push({ type: 'num', value: num });
      continue;
    }
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
      let id = '';
      while (
        i < cleaned.length &&
        ((cleaned[i] >= 'a' && cleaned[i] <= 'z') || (cleaned[i] >= 'A' && cleaned[i] <= 'Z'))
      ) {
        id += cleaned[i++];
      }
      const lower = id.toLowerCase();
      if (!(lower in SAFE_MATH_FUNCS) && !(lower in SAFE_MATH_CONSTS) && !SAFE_MATH_VARS.has(lower)) {
        return null;
      }
      rawTokens.push({ type: 'id', value: lower });
      continue;
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      rawTokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(') {
      rawTokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      rawTokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    return null;
  }

  if (rawTokens.length === 0 || rawTokens.length > 128) return null;

  const tokens: MathToken[] = [];
  for (let idx = 0; idx < rawTokens.length; idx++) {
    const curr = rawTokens[idx];
    const prev = tokens[tokens.length - 1];
    if (prev) {
      const prevIsValue =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'id' && !(prev.value in SAFE_MATH_FUNCS));
      const currStartsValue = curr.type === 'num' || curr.type === 'id' || curr.type === 'lparen';
      if (prevIsValue && currStartsValue) {
        tokens.push({ type: 'op', value: '*' });
      }
    }
    tokens.push(curr);
  }

  let pos = 0;
  const MAX_DEPTH = 32;

  const parseExpression = (depth: number): MathAstNode | null => {
    if (depth > MAX_DEPTH) return null;
    let left = parseTerm(depth + 1);
    if (!left) return null;
    while (pos < tokens.length) {
      const tok = tokens[pos];
      if (tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        pos++;
        const right = parseTerm(depth + 1);
        if (!right) return null;
        left = { kind: 'binary', op: tok.value, left, right };
      } else {
        break;
      }
    }
    return left;
  };

  const parseTerm = (depth: number): MathAstNode | null => {
    if (depth > MAX_DEPTH) return null;
    let left = parseUnary(depth + 1);
    if (!left) return null;
    while (pos < tokens.length) {
      const tok = tokens[pos];
      if (tok.type === 'op' && (tok.value === '*' || tok.value === '/')) {
        pos++;
        const right = parseUnary(depth + 1);
        if (!right) return null;
        left = { kind: 'binary', op: tok.value, left, right };
      } else {
        break;
      }
    }
    return left;
  };

  const parseUnary = (depth: number): MathAstNode | null => {
    if (depth > MAX_DEPTH) return null;
    const tok = tokens[pos];
    if (tok && tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      pos++;
      const arg = parseUnary(depth + 1);
      if (!arg) return null;
      return { kind: 'unary', op: tok.value, arg };
    }
    return parsePower(depth + 1);
  };

  const parsePower = (depth: number): MathAstNode | null => {
    if (depth > MAX_DEPTH) return null;
    const base = parsePrimary(depth + 1);
    if (!base) return null;
    const tok = tokens[pos];
    if (tok && tok.type === 'op' && tok.value === '^') {
      pos++;
      const exp = parseUnary(depth + 1);
      if (!exp) return null;
      return { kind: 'binary', op: '^', left: base, right: exp };
    }
    return base;
  };

  const parsePrimary = (depth: number): MathAstNode | null => {
    if (depth > MAX_DEPTH || pos >= tokens.length) return null;
    const tok = tokens[pos];
    if (tok.type === 'num') {
      pos++;
      return { kind: 'num', value: tok.value };
    }
    if (tok.type === 'lparen') {
      pos++;
      const inner = parseExpression(depth + 1);
      if (!inner) return null;
      if (pos >= tokens.length || tokens[pos].type !== 'rparen') return null;
      pos++;
      return inner;
    }
    if (tok.type === 'id') {
      pos++;
      if (tok.value in SAFE_MATH_CONSTS) {
        return { kind: 'num', value: SAFE_MATH_CONSTS[tok.value] };
      }
      if (SAFE_MATH_VARS.has(tok.value)) {
        return { kind: 'var', name: tok.value as 'x' | 'a' | 'b' | 'c' };
      }
      const fn = SAFE_MATH_FUNCS[tok.value];
      if (!fn) return null;
      if (pos >= tokens.length || tokens[pos].type !== 'lparen') return null;
      pos++;
      const arg = parseExpression(depth + 1);
      if (!arg) return null;
      if (pos >= tokens.length || tokens[pos].type !== 'rparen') return null;
      pos++;
      return { kind: 'call', fn, arg };
    }
    return null;
  };

  const ast = parseExpression(0);
  if (!ast || pos !== tokens.length) return null;

  return (x: number, a: number, b: number, c: number) => evaluateMathAst(ast, x, a, b, c);
}
