import {
  MATH_FUNCTIONS,
  tokenizeMathExpression,
  type MathToken,
} from "./mathTokenizer";

export function evaluateMathExpression(expr: string): number | null {
  const tokens = tokenizeMathExpression(expr);
  if (!tokens || tokens.length === 0) return null;
  let pos = 0;

  function peek(): MathToken | undefined {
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
      const res = MATH_FUNCTIONS[tok.value](arg);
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
