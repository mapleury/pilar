import type {
  HistoryEntry,
  OverallAnalytics,
  SubjectMastery,
  WeakTopicItem,
} from "../types/analytics";
import type { SubjectKey } from "../types/resources";

const SUBJECT_LIST: SubjectKey[] = ["Matematika", "Fisika", "Kimia"];
const WEAK_THRESHOLD = 70;
const TARGET_SESSIONS_PER_SUBJECT = 4;

export function formatStudyDuration(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safe / 60);
  const minutes = safe % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}j`;
  return `${hours}j ${minutes}m`;
}

export function calculateSubjectMastery(
  history: HistoryEntry[]
): SubjectMastery[] {
  return SUBJECT_LIST.map((subject) => {
    const entries = history.filter((item) => item.subject === subject);
    if (entries.length === 0) {
      return {
        subject,
        masteryPercent: 0,
        accuracyPercent: 0,
        completedSessions: 0,
      };
    }
    const avgAccuracy = Math.round(
      entries.reduce((sum, item) => sum + item.accuracy, 0) / entries.length
    );
    const completionRatio = Math.min(
      1,
      entries.length / TARGET_SESSIONS_PER_SUBJECT
    );
    const masteryPercent = Math.round(
      avgAccuracy * 0.7 + completionRatio * 30
    );
    return {
      subject,
      masteryPercent,
      accuracyPercent: avgAccuracy,
      completedSessions: entries.length,
    };
  });
}

export function calculateOverallStats(
  history: HistoryEntry[]
): OverallAnalytics {
  if (history.length === 0) {
    return {
      averageMastery: 0,
      overallAccuracy: 0,
      formattedStudyTime: "0m",
      completedSessions: 0,
    };
  }
  const masteryList = calculateSubjectMastery(history);
  const averageMastery = Math.round(
    masteryList.reduce((sum, item) => sum + item.masteryPercent, 0) /
      masteryList.length
  );
  const overallAccuracy = Math.round(
    history.reduce((sum, item) => sum + item.accuracy, 0) / history.length
  );
  const totalMinutes = history.reduce(
    (sum, item) => sum + item.durationMinutes,
    0
  );
  return {
    averageMastery,
    overallAccuracy,
    formattedStudyTime: formatStudyDuration(totalMinutes),
    completedSessions: history.length,
  };
}

export function detectWeakTopics(history: HistoryEntry[]): WeakTopicItem[] {
  const byTopic = new Map<string, { subject: SubjectKey; topic: string; scores: number[] }>();
  for (const entry of history) {
    const key = `${entry.subject}::${entry.topic}`;
    const existing = byTopic.get(key);
    if (existing) {
      existing.scores.push(entry.accuracy);
    } else {
      byTopic.set(key, {
        subject: entry.subject,
        topic: entry.topic,
        scores: [entry.accuracy],
      });
    }
  }

  const weak: WeakTopicItem[] = [];
  byTopic.forEach((group, key) => {
    const avg = Math.round(
      group.scores.reduce((sum, val) => sum + val, 0) / group.scores.length
    );
    if (avg >= WEAK_THRESHOLD) return;
    const isVeryLow = avg < 60;
    weak.push({
      id: key,
      subject: group.subject,
      topic: group.topic,
      accuracy: avg,
      recommendation: isVeryLow
        ? "Ulangi rumus dasar dan contoh soal sebelum mencoba kuis lagi."
        : "Kerjakan latihan ulang untuk menaikkan akurasi di atas 70%.",
      actionHref: isVeryLow ? "/rumus-video" : "/dasbor",
      actionLabel: isVeryLow ? "Pelajari Rumus →" : "Latihan Ulang →",
    });
  });

  return weak.sort((a, b) => a.accuracy - b.accuracy);
}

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
