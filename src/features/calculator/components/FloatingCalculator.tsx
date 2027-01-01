"use client";

import { usePathname } from "next/navigation";
import { Calculator, X } from "lucide-react";
import { useCalculator } from "../hooks/useCalculator";
import { ScientificCalcTab } from "./ScientificCalcTab";

export function FloatingCalculator() {
  const pathname = usePathname();
  const calc = useCalculator();

  const buttonOffset =
    pathname === "/dasbor" ? "bottom-[4.25rem] right-4" : "bottom-5 right-5";
  const panelOffset =
    pathname === "/dasbor" ? "bottom-[7.5rem] right-4" : "bottom-20 right-5";

  return (
    <>
      {calc.isOpen && (
        <section
          aria-label="Kalkulator STEM Pilar"
          className={`fixed ${panelOffset} z-40 w-[332px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md`}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              <Calculator className="h-3.5 w-3.5 text-[#3B5BDB]" />
              Kalkulator Ilmiah STEM
            </h2>

            <button
              type="button"
              onClick={() => calc.setIsOpen(false)}
              aria-label="Tutup Kalkulator STEM"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <ScientificCalcTab
            expression={calc.expression}
            result={calc.result}
            copied={calc.copied}
            onChangeExpression={calc.setExpression}
            onInsertToken={calc.insertToken}
            onClear={calc.clearAll}
            onBackspace={calc.backspace}
            onEvaluate={calc.evaluate}
            onCopyResult={() => void calc.copyResult()}
          />
        </section>
      )}

      <button
        type="button"
        onClick={() => calc.setIsOpen((prev) => !prev)}
        aria-label="Buka Kalkulator STEM"
        aria-expanded={calc.isOpen}
        className={`fixed ${buttonOffset} z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#3B5BDB] text-white shadow-lg shadow-[#3B5BDB]/25 transition hover:bg-[#2F4AC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2`}
      >
        <Calculator className="h-5 w-5" />
      </button>
    </>
  );
}
