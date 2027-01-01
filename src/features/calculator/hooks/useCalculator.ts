"use client";

import { useEffect, useState } from "react";
import { formatCalcResult } from "../../../utils/safeMathEval";

export function useCalculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const insertToken = (token: string) => {
    setExpression((prev) => `${prev}${token}`);
  };

  const clearAll = () => {
    setExpression("");
    setResult("0");
  };

  const backspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const evaluate = () => {
    if (!expression.trim()) {
      setResult("0");
      return;
    }
    setResult(formatCalcResult(expression));
  };

  const copyResult = async () => {
    if (result === "Ekspresi tidak valid") return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(result);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return {
    isOpen,
    expression,
    result,
    copied,
    setIsOpen,
    setExpression,
    insertToken,
    clearAll,
    backspace,
    evaluate,
    copyResult,
  };
}
