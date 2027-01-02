import type { HistoryEntry } from "../types/analytics";

export interface GamificationStats {
  xp: number;
  level: number;
  nextLevelXp: number;
  levelProgressPercent: number;
  streakDays: number;
  streakBoxes: boolean[];
  treeStage: number;
}

export function calculateGamificationStats(
  history: HistoryEntry[],
  completedMissions: number
): GamificationStats {
  const xp = history.length * 45 + completedMissions * 25;
  const level = Math.floor(xp / 150) + 1;
  const currentLevelBase = (level - 1) * 150;
  const nextLevelXp = level * 150;
  const levelProgressPercent = Math.min(
    100,
    Math.round(((xp - currentLevelBase) / 150) * 100)
  );
  const uniqueDates = new Set(history.map((item) => item.date)).size;
  const streakDays = Math.min(7, uniqueDates);
  const streakBoxes = Array.from({ length: 7 }, (_, idx) => idx < streakDays);
  const treeStage = Math.min(8, Math.max(1, Math.floor(xp / 100) + 1));
  return {
    xp,
    level,
    nextLevelXp,
    levelProgressPercent,
    streakDays,
    streakBoxes,
    treeStage,
  };
}
