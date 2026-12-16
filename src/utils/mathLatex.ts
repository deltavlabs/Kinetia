/**
 * Pure LaTeX normalization & inline math tokenization utilities for Kinetia.
 * Guarantees that both modern KaTeX expressions and legacy plain-text / Unicode
 * STEM formulas (e.g. "η_Carnot = 1 - T_c / T_h", "PV^γ", "∮ E·dS = Q_enc / ε₀",
 * "u_E = ½ε₀E²", "∇·D = ρ_libre") render cleanly with real mathematical typography.
 */

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '⁼': '=',
  '⁽': '(',
  '⁾': ')',
  'ⁿ': 'n',
  'ⁱ': 'i',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  '₌': '=',
  '₍': '(',
  '₎': ')',
  'ₐ': 'a',
  'ₑ': 'e',
  'ₒ': 'o',
  'ₓ': 'x',
  'ₕ': 'h',
  'ₖ': 'k',
  'ₗ': 'l',
  'ₘ': 'm',
  'ₙ': 'n',
  'ₚ': 'p',
  'ₛ': 's',
  'ₜ': 't',
};

const UNICODE_SYMBOL_TO_LATEX: Array<[string, string]> = [
  ['∯', '\\oint '],
  ['∮', '\\oint '],
  ['∬', '\\iint '],
  ['∭', '\\iiint '],
  ['∫', '\\int '],
  ['∑', '\\sum '],
  ['∏', '\\prod '],
  ['∇', '\\nabla '],
  ['∂', '\\partial '],
  ['∞', '\\infty '],
  ['ℏ', '\\hbar '],
  ['−', '-'],
  ['–', '-'],
  ['±', '\\pm '],
  ['∓', '\\mp '],
  ['×', '\\times '],
  ['÷', '\\div '],
  ['·', '\\cdot '],
  ['⋅', '\\cdot '],
  ['≤', '\\le '],
  ['≥', '\\ge '],
  ['≠', '\\neq '],
  ['≈', '\\approx '],
  ['≡', '\\equiv '],
  ['∝', '\\propto '],
  ['⊥', '\\perp '],
  ['∥', '\\parallel '],
  ['⟨', '\\langle '],
  ['⟩', '\\rangle '],
  ['∈', '\\in '],
  ['∉', '\\notin '],
  ['⊂', '\\subset '],
  ['⊆', '\\subseteq '],
  ['∪', '\\cup '],
  ['∩', '\\cap '],
  ['∀', '\\forall '],
  ['∃', '\\exists '],
  ['¬', '\\neg '],
  ['∧', '\\land '],
  ['∨', '\\lor '],
  ['⊕', '\\oplus '],
  ['⇒', '\\Rightarrow '],
  ['⇔', '\\Leftrightarrow '],
  ['⇌', '\\rightleftharpoons '],
  ['↔', '\\leftrightarrow '],
  ['→', '\\rightarrow '],
  ['←', '\\leftarrow '],
  ['°', '^{\\circ}'],
  ['½', '\\frac{1}{2}'],
  ['⅓', '\\frac{1}{3}'],
  ['¼', '\\frac{1}{4}'],
  ['¾', '\\frac{3}{4}'],
  ['⅔', '\\frac{2}{3}'],
  // Greek lowercase
  ['α', '\\alpha '],
  ['β', '\\beta '],
  ['γ', '\\gamma '],
  ['δ', '\\delta '],
  ['ε', '\\varepsilon '],
  ['ζ', '\\zeta '],
  ['η', '\\eta '],
  ['θ', '\\theta '],
  ['ι', '\\iota '],
  ['κ', '\\kappa '],
  ['λ', '\\lambda '],
  ['μ', '\\mu '],
  ['ν', '\\nu '],
  ['ξ', '\\xi '],
  ['π', '\\pi '],
  ['ρ', '\\rho '],
  ['σ', '\\sigma '],
  ['τ', '\\tau '],
  ['υ', '\\upsilon '],
  ['φ', '\\varphi '],
  ['ϕ', '\\phi '],
  ['χ', '\\chi '],
  ['ψ', '\\psi '],
  ['ω', '\\omega '],
  // Greek uppercase
  ['Γ', '\\Gamma '],
  ['Δ', '\\Delta '],
  ['Θ', '\\Theta '],
  ['Λ', '\\Lambda '],
  ['Ξ', '\\Xi '],
  ['Π', '\\Pi '],
  ['Σ', '\\Sigma '],
  ['Φ', '\\Phi '],
  ['Ψ', '\\Psi '],
  ['Ω', '\\Omega '],
];

const KNOWN_UNIT_SLASHES = new Set([
  'm/s',
  'km/h',
  'km/s',
  'cm/s',
  'rad/s',
  'kg/m',
  'g/cm',
  'g/mol',
  'kg/mol',
  'mol/l',
  'mol/L',
  'j/k',
  'J/K',
  'J/kg',
  'J/mol',
  'N/m',
  'N/C',
  'V/m',
  'W/m',
  'C/mol',
  'dB/dec',
  'bit/s',
  'bits/s',
  'm/s^{2}',
  'kg/m^{3}',
  'g/cm^{3}',
  'W/m^{2}',
  'kJ/mol',
  'kcal/mol',
  'L/mol',
  'mol/s',
]);

function convertUnicodeSuperSub(input: string): string {
  const supChars = Object.keys(SUPERSCRIPT_MAP).join('');
  const subChars = Object.keys(SUBSCRIPT_MAP).join('');
  const supRe = new RegExp(`[${supChars}]+`, 'g');
  const subRe = new RegExp(`[${subChars}]+`, 'g');

  let out = input.replace(supRe, (match) => {
    const mapped = Array.from(match)
      .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
      .join('');
    return `^{${mapped}}`;
  });

  out = out.replace(subRe, (match) => {
    const mapped = Array.from(match)
      .map((ch) => SUBSCRIPT_MAP[ch] ?? ch)
      .join('');
    return `_{${mapped}}`;
  });

  return out;
}

function convertSquareRoots(input: string): string {
  let out = input;
  // √(expr) -> \sqrt{expr} (balanced parentheses)
  let safety = 0;
  while (out.includes('√(') && safety < 20) {
    safety += 1;
    const idx = out.indexOf('√(');
    let depth = 0;
    let end = -1;
    for (let i = idx + 1; i < out.length; i++) {
      if (out[i] === '(') depth += 1;
      else if (out[i] === ')') {
        depth -= 1;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) break;
    const inner = out.slice(idx + 2, end);
    out = `${out.slice(0, idx)}\\sqrt{${inner}}${out.slice(end + 1)}`;
  }
  // √token -> \sqrt{token}
  out = out.replace(/√([a-zA-Z0-9]+(?:_\{[^}]+\}|\^\{[^}]+\})?)/g, '\\sqrt{$1}');
  out = out.replace(/√/g, '\\sqrt{}');
  return out;
}

function extractBalancedForward(str: string, openIdx: number): number {
  const openCh = str[openIdx];
  const closeCh = openCh === '{' ? '}' : openCh === '(' ? ')' : ']';
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === openCh) depth += 1;
    else if (str[i] === closeCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function maskTextMacros(input: string): { masked: string; restore: (s: string) => string } {
  const blocks: string[] = [];
  let out = '';
  let i = 0;
  const macros = ['\\text{', '\\mathrm{', '\\operatorname{'];
  while (i < input.length) {
    const matchedMacro = macros.find((m) => input.startsWith(m, i));
    if (matchedMacro) {
      const braceStart = i + matchedMacro.length - 1;
      const braceEnd = extractBalancedForward(input, braceStart);
      if (braceEnd !== -1) {
        const idx = blocks.length;
        blocks.push(input.slice(i, braceEnd + 1));
        out += `\u0000TBLK${idx}\u0000`;
        i = braceEnd + 1;
        continue;
      }
    }
    out += input[i];
    i += 1;
  }
  return {
    masked: out,
    restore: (s: string) => s.replace(/\u0000TBLK(\d+)\u0000/g, (_, idx) => blocks[Number(idx)] ?? ''),
  };
}

function findLeftOperandStart(str: string, beforeSlashIdx: number): number {
  let i = beforeSlashIdx;
  while (i >= 0 && str[i] === ' ') i--;
  if (i < 0) return -1;

  let end = i;
  while (i >= 0) {
    const ch = str[i];
    if (ch === '}' || ch === ')') {
      const openCh = ch === '}' ? '{' : '(';
      let depth = 1;
      i--;
      while (i >= 0 && depth > 0) {
        if (str[i] === ch) depth++;
        else if (str[i] === openCh) depth--;
        i--;
      }
      if (depth !== 0) return -1;
      // If we just closed a brace/paren, check if there's an attached prefix like \frac, \sqrt, E_, f(x), \sin
      continue;
    }
    if (ch === '{' || ch === '(' || ch === '[' || ch === ' ') {
      // Check if preceding chars are part of a LaTeX macro like \frac or if this is a hard boundary
      break;
    }
    if ('=+-*<>≤≥,;|'.includes(ch)) {
      break;
    }
    if (ch === '\u0000') {
      // Include placeholder \u0000TBLK0\u0000 ONLY if it's a subscript/superscript attachment like Q_{\u0000TBLK0\u0000}
      // At top level (outside {}), don't merge standalone \text blocks
      const prevNull = str.lastIndexOf('\u0000', i - 1);
      if (prevNull === -1) break;
      i = prevNull - 1;
      continue;
    }
    // Check for multi-char LaTeX binary operators like \cdot, \times, \pm, \approx, \Rightarrow right before
    if (ch === '\\') {
      const cmd = str.slice(i, end + 1).match(/^\\[a-zA-Z]+/)?.[0] ?? '';
      if (
        ['\\cdot', '\\times', '\\pm', '\\mp', '\\approx', '\\equiv', '\\le', '\\ge', '\\neq', '\\rightarrow', '\\Rightarrow', '\\quad', '\\;'].includes(
          cmd
        )
      ) {
        break;
      }
      i--;
      break;
    }
    i--;
  }
  const start = i + 1;
  return start <= end ? start : -1;
}

function findRightOperandEnd(str: string, afterSlashIdx: number): number {
  let i = afterSlashIdx;
  while (i < str.length && str[i] === ' ') i++;
  if (i >= str.length) return -1;

  const start = i;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '{' || ch === '(') {
      // Only consume '(' if at start of right operand or immediately attached to an identifier/command like f(x) or \sin(x)
      if (ch === '(' && i > start && '+-*= '.includes(str[i - 1])) break;
      const closeIdx = extractBalancedForward(str, i);
      if (closeIdx === -1) return -1;
      i = closeIdx + 1;
      continue;
    }
    if (ch === '}' || ch === ')' || ch === ']' || ch === ' ') {
      break;
    }
    if ('=+-*<>≤≥,;|'.includes(ch)) {
      break;
    }
    if (ch === '\u0000') {
      const nextNull = str.indexOf('\u0000', i + 1);
      if (nextNull === -1) break;
      i = nextNull + 1;
      continue;
    }
    if (ch === '\\') {
      const cmd = str.slice(i).match(/^\\[a-zA-Z]+/)?.[0] ?? '';
      if (
        ['\\cdot', '\\times', '\\pm', '\\mp', '\\approx', '\\equiv', '\\le', '\\ge', '\\neq', '\\rightarrow', '\\Rightarrow', '\\quad', '\\;'].includes(
          cmd
        )
      ) {
        break;
      }
    }
    i++;
  }
  return i > start ? i - 1 : -1;
}

function stripSingleOuterParens(expr: string): string {
  const trimmed = expr.trim();
  if (!trimmed.startsWith('(') || !trimmed.endsWith(')')) return trimmed;
  return extractBalancedForward(trimmed, 0) === trimmed.length - 1
    ? trimmed.slice(1, -1).trim()
    : trimmed;
}

/**
 * Extracts a balanced parenthesized group or single math operand before/after a `/`
 * and turns algebraic divisions into `\frac{num}{den}` while preserving physical units.
 */
function convertAlgebraicFractions(input: string): string {
  if (!input.includes('/')) return input;

  let out = input;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    let searchFrom = 0;
    while (searchFrom < out.length) {
      const slashIdx = out.indexOf('/', searchFrom);
      if (slashIdx === -1) break;

      const start = findLeftOperandStart(out, slashIdx - 1);
      const end = findRightOperandEnd(out, slashIdx + 1);
      if (start === -1 || end === -1) {
        searchFrom = slashIdx + 1;
        continue;
      }

      const rawNum = out.slice(start, slashIdx).trim();
      const rawDen = out.slice(slashIdx + 1, end + 1).trim();
      const compactKey = `${rawNum}/${rawDen}`.replace(/\s+/g, '');

      const isStandaloneMask =
        (rawNum.startsWith('\u0000TBLK') && rawNum.endsWith('\u0000')) ||
        (rawDen.startsWith('\u0000TBLK') && rawDen.endsWith('\u0000'));
      const isProseWords =
        /^[a-zA-ZáéíóúñÁÉÍÓÚÑ]{4,}$/.test(rawNum) &&
        /^[a-zA-ZáéíóúñÁÉÍÓÚÑ]{4,}$/.test(rawDen);

      if (
        !rawNum ||
        !rawDen ||
        isStandaloneMask ||
        isProseWords ||
        KNOWN_UNIT_SLASHES.has(compactKey) ||
        KNOWN_UNIT_SLASHES.has(compactKey.toLowerCase())
      ) {
        searchFrom = slashIdx + 1;
        continue;
      }

      const cleanNum = stripSingleOuterParens(rawNum);
      const cleanDen = stripSingleOuterParens(rawDen);
      const replacement = `\\frac{${cleanNum}}{${cleanDen}}`;
      out = out.slice(0, start) + replacement + out.slice(end + 1);
      changed = true;
      searchFrom = start + replacement.length;
    }
    if (!changed) break;
  }
  return out;
}

/**
 * Normalizes any plain-text, Unicode, or mixed LaTeX formula string into clean KaTeX-ready LaTeX.
 */
export function normalizeToLatex(rawInput: string): string {
  if (!rawInput) return '';
  let out = rawInput.trim();

  // Strip stray outer $$...$$ or $...$
  if (out.startsWith('$$') && out.endsWith('$$') && out.length > 4) {
    out = out.slice(2, -2).trim();
  } else if (out.startsWith('$') && out.endsWith('$') && out.length > 2) {
    out = out.slice(1, -1).trim();
  }

  // Separate multiple equations divided by ";" cleanly with \quad ; \quad
  // (while ignoring semicolons inside LaTeX commands if any)
  out = out.replace(/\s*;\s*/g, ' \\quad ; \\quad ');

  // Convert Unicode superscripts & subscripts first (ε₀ -> ε_{0}, E² -> E^{2}, 10⁻¹¹ -> 10^{-11})
  out = convertUnicodeSuperSub(out);

  // Convert plain-text subscripts: X_Carnot -> X_{\text{Carnot}}, T_c -> T_{c}, m_0 -> m_{0}
  // Skip if already braced (_{...})
  out = out.replace(
    /([A-Za-z0-9\u0370-\u03FF}\)])_([A-Za-zÀ-ÿ0-9]{2,})/g,
    (_, base: string, sub: string) => {
      // Pure digits or single letter + digit (like 0, 12, x0) keep normal math italic/roman;
      // multi-letter words like Carnot, enc, libre, esc, sp, tot, neta, red, LED -> \text{...}
      if (/^[0-9]+$/.test(sub)) return `${base}_{${sub}}`;
      return `${base}_{\\text{${sub}}}`;
    }
  );
  out = out.replace(/([A-Za-z0-9\u0370-\u03FF}\)])_([A-Za-z0-9])(?![A-Za-z0-9_{])/g, '$1_{$2}');

  // Convert plain-text superscripts: PV^γ -> PV^{\gamma}, x^-2 -> x^{-2}, x^2 -> x^{2}
  out = out.replace(
    /\^(-?[A-Za-z0-9\u0370-\u03FF]+)(?![{])/g,
    (_, exp: string) => `^{${exp}}`
  );

  // Convert square roots √(...) and √x
  out = convertSquareRoots(out);

  // Unit vector hat notation like r̂, n̂, î, ĵ, k̂
  out = out.replace(/([a-zA-Z])\u0302/g, '\\hat{$1}');
  out = out.replace(/î/g, '\\hat{i}').replace(/ĵ/g, '\\hat{j}');

  // Replace Unicode math symbols and Greek letters with KaTeX commands
  for (const [sym, cmd] of UNICODE_SYMBOL_TO_LATEX) {
    if (out.includes(sym)) {
      out = out.split(sym).join(cmd);
    }
  }

  // Protect \text{...}, \mathrm{...}, \operatorname{...} before function & fraction normalization
  const { masked, restore } = maskTextMacros(out);
  out = masked;

  // Standard mathematical operators (when not already escaped with \)
  const mathFunctions = ['sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'arcsin', 'arccos', 'arctan', 'ln', 'log', 'lim', 'det', 'exp'];
  for (const fn of mathFunctions) {
    const fnRe = new RegExp(`(?<!\\\\)\\b${fn}\\b(?=\\s*[(\\[\\w\\\\])`, 'g');
    out = out.replace(fnRe, `\\${fn} `);
  }
  out = out.replace(/(?<!\\)\bsen\b(?=\s*[(\[\w\\])/g, '\\sin ');
  out = out.replace(/(?<!\\)\bcte\b/g, '\\text{cte}');
  out = out.replace(/(?<!\\)\bconst\b/g, '\\text{const}');
  // Wrap plain Spanish parenthetical qualifiers like (adiabática), (en vacío) in \text{...}
  out = out.replace(/\(([a-zA-ZáéíóúñÁÉÍÓÚÑ]{4,}(?:\s+[a-zA-ZáéíóúñÁÉÍÓÚÑ]{2,})*)\)/g, '(\\text{$1})');

  // Convert algebraic fractions a / b -> \frac{a}{b} (unless already using \frac exclusively without /)
  out = convertAlgebraicFractions(out);

  // Restore protected text macros and clean up redundant whitespace
  out = restore(out);
  out = out.replace(/\s{2,}/g, ' ').trim();

  return out;
}

export interface MathTextSegment {
  type: 'text' | 'inline-math' | 'block-math';
  value: string;
}

/**
 * Splits mixed prose + math into structured segments:
 * 1. Explicit `$$ ... $$` (block) and `$ ... $` (inline) delimiters.
 * 2. Fallback detection inside plain text for un-delimited formula fragments
 *    containing `_` subscripts (e.g. `T_c`, `Q_enc`, `ρ_libre`), `^` powers (e.g. `PV^γ`, `x^2`),
 *    or LaTeX commands (`\frac{...}{...}`, `\vec{...}`, `\sqrt{...}`) so raw notation NEVER leaks.
 */
export function parseMathTextSegments(input: string): MathTextSegment[] {
  if (!input) return [];

  // First pass: split explicit $$...$$ and $...$ (avoiding currency like "$50" followed by space)
  const explicitRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  const rawSegments: MathTextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = explicitRegex.exec(input)) !== null) {
    // Guard against plain currency like "$10 y $20": if the match starts with a digit and has spaces+words without math operators
    const inlineCandidate = match[2];
    if (
      inlineCandidate !== undefined &&
      /^\d[\d.,]*\s+[a-záéíóúñ]{2,}/i.test(inlineCandidate.trim()) &&
      !/[=\\^_/·×<>≤≥+−-]/.test(inlineCandidate)
    ) {
      continue;
    }

    if (match.index > lastIndex) {
      rawSegments.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      rawSegments.push({ type: 'block-math', value: match[1].trim() });
    } else if (match[2] !== undefined) {
      rawSegments.push({ type: 'inline-math', value: match[2].trim() });
    }
    lastIndex = explicitRegex.lastIndex;
  }

  if (lastIndex < input.length) {
    rawSegments.push({ type: 'text', value: input.slice(lastIndex) });
  }

  // Second pass: scan plain text segments for un-delimited math tokens with `_`, `^`, or `\cmd`
  const finalSegments: MathTextSegment[] = [];
  const fallbackMathTokenRe =
    /(\\(?:frac|sqrt|vec|oint|int|sum|nabla|partial|Delta|varepsilon|eta|gamma|rho|sigma|lambda|omega|theta|pi|alpha|beta|tau|mu|cdot|times|le|ge|neq|approx)\b(?:\{[^}]*\})*|[A-Za-z\u0370-\u03FF0-9]+(?:_[A-Za-zÀ-ÿ0-9{]+|\^[A-Za-z\u0370-\u03FF0-9{+-]+)(?:\s*(?:[=·×+\-/^_<>≤≥≈]\s*[A-Za-z\u0370-\u03FF0-9_{}()^+\-\\]+))*)/g;

  for (const seg of rawSegments) {
    if (seg.type !== 'text') {
      finalSegments.push(seg);
      continue;
    }

    const txt = seg.value;
    // Fast path: if there's no `_`, `^`, or `\` in the plain text segment, keep as plain text
    if (!/[_^\\]/.test(txt)) {
      finalSegments.push(seg);
      continue;
    }

    let cursor = 0;
    let m: RegExpExecArray | null;
    fallbackMathTokenRe.lastIndex = 0;
    while ((m = fallbackMathTokenRe.exec(txt)) !== null) {
      const token = m[0];
      // Skip technical snake_case IDs or URLs (e.g. http://, computer_science, user_id)
      const prevChar = m.index > 0 ? txt[m.index - 1] : '';
      if (prevChar === '/' || prevChar === '@' || prevChar === '.') {
        continue;
      }
      if (/^[a-z]{3,}_[a-z]{3,}$/.test(token)) {
        continue;
      }

      if (m.index > cursor) {
        finalSegments.push({ type: 'text', value: txt.slice(cursor, m.index) });
      }
      finalSegments.push({ type: 'inline-math', value: token });
      cursor = fallbackMathTokenRe.lastIndex;
    }
    if (cursor < txt.length) {
      finalSegments.push({ type: 'text', value: txt.slice(cursor) });
    }
  }

  return finalSegments;
}
