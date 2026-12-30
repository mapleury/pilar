import type { SubjectId } from "./data";
import { ANSWERS_KEY } from "./answers";
import { GAMIFICATION_KEY } from "./gamification";

export interface Saved {
  id: SubjectId;
  topics: Record<SubjectId, number>;
  visited: string[];
  best: Partial<Record<SubjectId, { score: number; total: number }>>;
  last?: { subject: SubjectId; topic: number };
}

const BASE_KEY = "math-explorer:v1";

function resolveKey(userKey?: string): string {
  return userKey ? `${BASE_KEY}:${userKey}` : BASE_KEY;
}

export function loadProgress(userKey?: string): Saved | null {
  try {
    const raw = window.localStorage.getItem(resolveKey(userKey));
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

export function saveProgress(s: Saved, userKey?: string) {
  try {
    window.localStorage.setItem(resolveKey(userKey), JSON.stringify(s));
  } catch {
    /* storage unavailable: progress stays in memory */
  }
}

export function clearProgress(userKey?: string) {
  try {
    for (const k of [resolveKey(userKey), "pilar:path:v1", ANSWERS_KEY, GAMIFICATION_KEY]) {
      window.localStorage.removeItem(k);
    }
  } catch {
    /* ignore */
  }
}
