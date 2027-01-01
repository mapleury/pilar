type FnName = "sin" | "cos" | "tan" | "log" | "sqrt";

type Token =
  | { kind: "num"; value: number }
  | { kind: "const"; value: number }
  | { kind: "op"; value: "+" | "-" | "*" | "/" | "^" }
  | { kind: "paren"; value: "(" | ")" }
  | { kind: "fn"; value: FnName };

const FN_MAP: Record<FnName, (n: number) => number> = {
  sin: (n) => Math.sin(n),
  cos: (n) => Math.cos(n),
  tan: (n) => Math.tan(n),
  log: (n) => (n <= 0 ? Number.NaN : Math.log10(n)),
  sqrt: (n) => (n < 0 ? Number.NaN : Math.sqrt(n)),
};

function canImplicitMultiply(prev: Token, next: Token): boolean {
  const leftOk =
    prev.kind === "num" ||
    prev.kind === "const" ||
    (prev.kind === "paren" && prev.value === ")");
  const rightOk =
    next.kind === "const" ||
    next.kind === "fn" ||
    (next.kind === "paren" && next.value === "(");
  return leftOk && rightOk;
}

function readWord(src: string, start: number): { word: string; end: number } {
  let end = start;
  while (end < src.length && /[a-z]/i.test(src[end])) end += 1;
  return { word: src.slice(start, end).toLowerCase(), end };
}

function readNumber(src: string, start: number): { num: number; end: number } | null {
  let end = start;
  let dots = 0;
  while (end < src.length && (/\d/.test(src[end]) || src[end] === ".")) {
    if (src[end] === ".") dots += 1;
    if (dots > 1) return null;
    end += 1;
  }
  const num = Number(src.slice(start, end));
  return Number.isFinite(num) ? { num, end } : null;
}

function tokenize(raw: string): Token[] | null {
  const normalized = raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt");

  const rawTokens: Token[] = [];
  let i = 0;
  while (i < normalized.length) {
    const ch = normalized[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (/\d|\./.test(ch)) {
      const parsed = readNumber(normalized, i);
      if (!parsed) return null;
      rawTokens.push({ kind: "num", value: parsed.num });
      i = parsed.end;
      continue;
    }
    if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "^") {
      rawTokens.push({ kind: "op", value: ch });
      i += 1;
      continue;
    }
    if (ch === "(" || ch === ")") {
      rawTokens.push({ kind: "paren", value: ch });
      i += 1;
      continue;
    }
    if (/[a-z]/i.test(ch)) {
      const { word, end } = readWord(normalized, i);
      i = end;
      if (word === "pi") {
        rawTokens.push({ kind: "const", value: Math.PI });
      } else if (word in FN_MAP) {
        rawTokens.push({ kind: "fn", value: word as FnName });
      } else {
        return null;
      }
      continue;
    }
    return null;
  }

  const out: Token[] = [];
  for (const tok of rawTokens) {
    const prev = out[out.length - 1];
    if (prev && canImplicitMultiply(prev, tok)) {
      out.push({ kind: "op", value: "*" });
    }
    out.push(tok);
  }
  return out;
}

export function evaluateMathExpression(expr: string): number | null {
  const tokens = tokenize(expr);
  if (!tokens || tokens.length === 0) return null;
  let pos = 0;

  function peek(): Token | undefined {
    return tokens?.[pos];
  }

  function parsePrimary(): number | null {
    const tok = peek();
    if (!tok) return null;
    if (tok.kind === "num" || tok.kind === "const") {
      pos += 1;
      return tok.value;
    }
    if (tok.kind === "paren" && tok.value === "(") {
      pos += 1;
      const inner = parseAddSub();
      const close = peek();
      if (inner === null || !close || close.kind !== "paren" || close.value !== ")") {
        return null;
      }
      pos += 1;
      return inner;
    }
    if (tok.kind === "fn") {
      pos += 1;
      const arg = parseUnary();
      if (arg === null) return null;
      const res = FN_MAP[tok.value](arg);
      return Number.isFinite(res) ? res : null;
    }
    return null;
  }

  function parsePower(): number | null {
    const base = parsePrimary();
    if (base === null) return null;
    const next = peek();
    if (next && next.kind === "op" && next.value === "^") {
      pos += 1;
      const exp = parseUnary();
      if (exp === null) return null;
      const val = Math.pow(base, exp);
      return Number.isFinite(val) ? val : null;
    }
    return base;
  }

  function parseUnary(): number | null {
    const tok = peek();
    if (tok && tok.kind === "op" && (tok.value === "+" || tok.value === "-")) {
      pos += 1;
      const val = parseUnary();
      if (val === null) return null;
      return tok.value === "-" ? -val : val;
    }
    return parsePower();
  }

  function parseMulDiv(): number | null {
    let left = parseUnary();
    if (left === null) return null;
    while (true) {
      const tok = peek();
      if (!tok || tok.kind !== "op" || (tok.value !== "*" && tok.value !== "/")) break;
      pos += 1;
      const right = parseUnary();
      if (right === null) return null;
      if (tok.value === "/") {
        if (Math.abs(right) < 1e-12) return null;
        left /= right;
      } else {
        left *= right;
      }
      if (!Number.isFinite(left)) return null;
    }
    return left;
  }

  function parseAddSub(): number | null {
    let left = parseMulDiv();
    if (left === null) return null;
    while (true) {
      const tok = peek();
      if (!tok || tok.kind !== "op" || (tok.value !== "+" && tok.value !== "-")) break;
      pos += 1;
      const right = parseMulDiv();
      if (right === null) return null;
      left = tok.value === "+" ? left + right : left - right;
      if (!Number.isFinite(left)) return null;
    }
    return left;
  }

  const finalVal = parseAddSub();
  if (finalVal === null || pos !== tokens.length || !Number.isFinite(finalVal)) {
    return null;
  }
  return finalVal;
}

export function formatCalcResult(expr: string): string {
  const value = evaluateMathExpression(expr);
  if (value === null) return "Ekspresi tidak valid";
  const rounded = Math.round(value * 1e8) / 1e8;
  return Object.is(rounded, -0) ? "0" : String(rounded);
}
