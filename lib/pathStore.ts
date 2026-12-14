import type { SubjectId } from "./data";

/** How many steps of each topic the student has completed, e.g. { "geometry-0": 4 }. */
export type PathStore = Record<string, number>;

const KEY = "pilar:path:v1";

export const pathKey = (subject: SubjectId, topic: number) => `${subject}-${topic}`;

export function loadPath(): PathStore {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (typeof parsed !== "object" || parsed === null) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([, v]) => Number.isInteger(v) && (v as number) >= 0));
  } catch {
    return {};
  }
}

export function savePath(store: PathStore) {
  try { window.localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* storage unavailable: progress stays in memory */ }
}