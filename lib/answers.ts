import type { AnswerRecord } from "./question";

/** Answer history for analytics. Oldest first, kept in this browser only. */
export const ANSWERS_KEY = "pilar:answers:v1";
const LIMIT = 2000;

export function loadAnswers(): AnswerRecord[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(ANSWERS_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((r) => typeof r?.id === "string" && Array.isArray(r.response)) : [];
  } catch {
    return [];
  }
}

export function saveAnswer(record: AnswerRecord) {
  try { window.localStorage.setItem(ANSWERS_KEY, JSON.stringify([...loadAnswers(), record].slice(-LIMIT))); } catch { /* storage unavailable */ }
}
