export type CalcKeyAction =
  | { type: "token"; label: string; value: string; tone?: "fn" | "op" }
  | { type: "clear"; label: string }
  | { type: "backspace"; label: string }
  | { type: "eval"; label: string };

export const CALC_KEYPAD_ROWS: CalcKeyAction[][] = [
  [
    { type: "token", label: "sin", value: "sin(", tone: "fn" },
    { type: "token", label: "cos", value: "cos(", tone: "fn" },
    { type: "token", label: "tan", value: "tan(", tone: "fn" },
    { type: "token", label: "log", value: "log(", tone: "fn" },
    { type: "clear", label: "C" },
  ],
  [
    { type: "token", label: "√", value: "√(", tone: "fn" },
    { type: "token", label: "^", value: "^", tone: "fn" },
    { type: "token", label: "(", value: "(", tone: "fn" },
    { type: "token", label: ")", value: ")", tone: "fn" },
    { type: "backspace", label: "⌫" },
  ],
  [
    { type: "token", label: "7", value: "7" },
    { type: "token", label: "8", value: "8" },
    { type: "token", label: "9", value: "9" },
    { type: "token", label: "÷", value: "÷", tone: "op" },
    { type: "token", label: "π", value: "π", tone: "fn" },
  ],
  [
    { type: "token", label: "4", value: "4" },
    { type: "token", label: "5", value: "5" },
    { type: "token", label: "6", value: "6" },
    { type: "token", label: "×", value: "×", tone: "op" },
    { type: "token", label: "−", value: "-", tone: "op" },
  ],
  [
    { type: "token", label: "1", value: "1" },
    { type: "token", label: "2", value: "2" },
    { type: "token", label: "3", value: "3" },
    { type: "token", label: "0", value: "0" },
    { type: "token", label: "+", value: "+", tone: "op" },
  ],
  [
    { type: "token", label: ".", value: "." },
    { type: "eval", label: "=" },
  ],
];
