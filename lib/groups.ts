import type { SubjectId } from "./data";

export type GroupId = "math" | "physics" | "chemistry";
export const groups: { id: GroupId; title: string; subjects: SubjectId[] }[] = [
  { id: "math", title: "Matematika", subjects: ["algebra", "geometry", "trigonometry", "statistics"] },
  { id: "physics", title: "Fisika", subjects: ["physics"] },
  { id: "chemistry", title: "Kimia", subjects: ["chemistry"] },
];

export interface Settings { name: string; tka: string; calm: boolean }
export const defaultSettings: Settings = { name: "", tka: "", calm: false };
const KEY = "pilar:settings:v1";
export function loadSettings(): Settings {
  try { return { ...defaultSettings, ...JSON.parse(window.localStorage.getItem(KEY) ?? "{}") }; } catch { return defaultSettings; }
}
export function saveSettings(s: Settings) {
  try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable */ }
}
/** Whole days from today to a YYYY-MM-DD date, or null when unset. */
export function daysUntil(date: string): number | null {
  if (!date) return null;
  const n = Math.ceil((new Date(`${date}T00:00`).getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
  return Number.isFinite(n) ? Math.max(0, Math.round(n)) : null;
}
