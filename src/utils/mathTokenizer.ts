export type FnName = "sin" | "cos" | "tan" | "log" | "sqrt";

export type MathToken =
  | { kind: "num"; value: number }
  | { kind: "const"; value: number }
  | { kind: "op"; value: "+" | "-" | "*" | "/" | "^" }
  | { kind: "paren"; value: "(" | ")" }
  | { kind: "fn"; value: FnName };

export const MATH_FUNCTIONS: Record<FnName, (n: number) => number> = {
  sin: (n) => Math.sin(n),
  cos: (n) => Math.cos(n),
  tan: (n) => Math.tan(n),
  log: (n) => (n <= 0 ? Number.NaN : Math.log10(n)),
  sqrt: (n) => (n < 0 ? Number.NaN : Math.sqrt(n)),
};

function canImplicitMultiply(prev: MathToken, next: MathToken): boolean {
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

export function tokenizeMathExpression(raw: string): MathToken[] | null {
  const normalized = raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt");

  const rawTokens: MathToken[] = [];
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
      } else if (word in MATH_FUNCTIONS) {
        rawTokens.push({ kind: "fn", value: word as FnName });
      } else {
        return null;
      }
      continue;
    }
    return null;
  }

  const out: MathToken[] = [];
  for (const tok of rawTokens) {
    const prev = out[out.length - 1];
    if (prev && canImplicitMultiply(prev, tok)) {
      out.push({ kind: "op", value: "*" });
    }
    out.push(tok);
  }
  return out;
}
