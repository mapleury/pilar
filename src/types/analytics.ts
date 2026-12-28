import type { SubjectKey } from "./resources";

export type HistoryActivityType = "Kuis" | "Simulasi TKA" | "Latihan";

export interface HistoryEntry {
  id: string;
  date: string;
  subject: SubjectKey;
  topic: string;
  activityType: HistoryActivityType;
  durationMinutes: number;
  accuracy: number;
}

export interface SubjectMastery {
  subject: SubjectKey;
  masteryPercent: number;
  accuracyPercent: number;
  completedSessions: number;
}

export interface WeakTopicItem {
  id: string;
  subject: SubjectKey;
  topic: string;
  accuracy: number;
  recommendation: string;
  actionHref: string;
  actionLabel: string;
}

export interface OverallAnalytics {
  averageMastery: number;
  overallAccuracy: number;
  formattedStudyTime: string;
  completedSessions: number;
}
