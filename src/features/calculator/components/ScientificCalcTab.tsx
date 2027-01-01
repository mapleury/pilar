import type { KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";
import {
  CALC_KEYPAD_ROWS,
  type CalcKeyAction,
} from "../../../data/calculatorData";

interface ScientificCalcTabProps {
  expression: string;
  result: string;
  copied: boolean;
  onChangeExpression: (value: string) => void;
  onInsertToken: (token: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onEvaluate: () => void;
  onCopyResult: () => void;
}

function getKeyClass(key: CalcKeyAction): string {
  if (key.type === "eval") {
    return "col-span-4 bg-[#3B5BDB] text-white hover:bg-[#2F4AC2]";
  }
  if (key.type === "clear") {
    return "bg-rose-50 text-rose-600 hover:bg-rose-100";
  }
  if (key.type === "backspace") {
    return "bg-slate-100 text-slate-700 hover:bg-slate-200/80";
  }
  if (key.tone === "op") {
    return "bg-[#F97316]/10 text-[#EA580C] hover:bg-[#F97316]/20";
  }
  if (key.tone === "fn") {
    return "bg-slate-100/90 text-slate-700 hover:bg-slate-200/80";
  }
  return "border border-slate-200/80 bg-white text-slate-900 hover:bg-slate-50";
}

export function ScientificCalcTab({
  expression,
  result,
  copied,
  onChangeExpression,
  onInsertToken,
  onClear,
  onBackspace,
  onEvaluate,
  onCopyResult,
}: ScientificCalcTabProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onEvaluate();
    }
  };

  const handlePress = (key: CalcKeyAction) => {
    if (key.type === "token") onInsertToken(key.value);
    else if (key.type === "clear") onClear();
    else if (key.type === "backspace") onBackspace();
    else onEvaluate();
  };

  const isError = result === "Ekspresi tidak valid";

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-200/90 bg-[#F6F8FC] p-3">
        <label htmlFor="stem-calc-input" className="sr-only">
          Ekspresi matematika
        </label>
        <input
          id="stem-calc-input"
          type="text"
          value={expression}
          onChange={(e) => onChangeExpression(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ketik mis. sin(0) + √(16) atau 2^3"
          className="w-full bg-transparent text-right font-mono text-xs text-slate-600 placeholder:text-slate-400 focus:outline-none"
        />
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCopyResult}
            disabled={isError}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 transition hover:text-[#3B5BDB] disabled:opacity-40"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            {copied ? "Tersalin" : "Salin"}
          </button>
          <p className={`truncate font-mono text-lg font-bold ${isError ? "text-rose-600 text-xs" : "text-[#0F172A]"}`}>
            {result}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {CALC_KEYPAD_ROWS.flat().map((key) => (
          <button
            key={key.label}
            type="button"
            onClick={() => handlePress(key)}
            className={`rounded-xl py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${getKeyClass(key)}`}
          >
            {key.label}
          </button>
        ))}
      </div>
    </div>
  );
}
