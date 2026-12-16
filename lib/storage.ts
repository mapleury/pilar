import type { SubjectId } from "./data";

export interface Saved {
  id: SubjectId;
  topics: Record<SubjectId, number>;
  visited: string[];
  best: Partial<Record<SubjectId, { score: number; total: number }>>;
  last?: { subject: SubjectId; topic: number };
}

import { ANSWERS_KEY } from "./answers";

const KEY = "math-explorer:v1";

export function loadProgress(): Saved | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

export function saveProgress(s: Saved) {
  try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable: progress stays in memory */ }
}

export function clearProgress() {
  try { for (const k of [KEY, "pilar:path:v1", ANSWERS_KEY]) window.localStorage.removeItem(k); } catch { /* ignore */ }
}
