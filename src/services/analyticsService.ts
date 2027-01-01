import { subjectById, type SubjectId } from "@/lib/data";
import { loadProgress } from "@/lib/storage";
import { SEED_LEARNING_HISTORY } from "../data/analyticsSeedData";
import type { HistoryEntry } from "../types/analytics";
import type { SubjectKey, VideoItem } from "../types/resources";
import { authService } from "./authService";
import { learningResourceService } from "./learningResourceService";
import { METRICS_UPDATED_EVENT } from "./missionService";

const HISTORY_PREFIX = "pilar_learning_history_v1_";
const DEMO_USER_ID = "usr-demo-pilar";

const SUBJECT_ID_TO_KEY: Record<SubjectId, SubjectKey> = {
  algebra: "Matematika",
  geometry: "Matematika",
  trigonometry: "Matematika",
  statistics: "Matematika",
  physics: "Fisika",
  chemistry: "Kimia",
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getInitialHistory(userKey: string): HistoryEntry[] {
  return userKey === DEMO_USER_ID ? SEED_LEARNING_HISTORY : [];
}

function readStoredHistory(userKey: string): HistoryEntry[] {
  const fallback = getInitialHistory(userKey);
  if (!isBrowser()) return fallback;
  const key = `${HISTORY_PREFIX}${userKey}`;
  const raw = window.localStorage.getItem(key);
  if (!raw) {
    window.localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredHistory(userKey: string, entries: HistoryEntry[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(
    `${HISTORY_PREFIX}${userKey}`,
    JSON.stringify(entries)
  );
}

function extractExplorerQuizEntries(userKey: string): HistoryEntry[] {
  if (!isBrowser()) return [];
  const saved = loadProgress(userKey);
  if (!saved?.best) return [];
  const today = getTodayIso();
  return Object.entries(saved.best).flatMap(([rawId, result]) => {
    if (!result || result.total <= 0) return [];
    const sid = rawId as SubjectId;
    const subject = SUBJECT_ID_TO_KEY[sid];
    if (!subject) return [];
    return [
      {
        id: `live-quiz-${sid}`,
        date: today,
        subject,
        topic: `Kuis ${subjectById(sid).title}`,
        activityType: "Kuis",
        durationMinutes: Math.max(10, result.total * 3),
        accuracy: Math.round((result.score / result.total) * 100),
      },
    ];
  });
}

function extractVisitedModuleEntries(userKey: string): HistoryEntry[] {
  if (!isBrowser()) return [];
  const saved = loadProgress(userKey);
  if (!saved?.visited?.length) return [];
  const today = getTodayIso();
  return saved.visited.flatMap((key) => {
    const splitAt = key.lastIndexOf("-");
    if (splitAt === -1) return [];
    const sid = key.slice(0, splitAt) as SubjectId;
    const topicIdx = Number(key.slice(splitAt + 1));
    const subject = SUBJECT_ID_TO_KEY[sid];
    if (!subject || !Number.isInteger(topicIdx)) return [];
    const topic = subjectById(sid).topics[topicIdx];
    if (!topic) return [];
    return [
      {
        id: `live-visit-${key}`,
        date: today,
        subject,
        topic: `Modul 3D: ${topic.title}`,
        activityType: "Latihan",
        durationMinutes: 15,
        accuracy: 100,
      },
    ];
  });
}

function extractWatchedVideoEntries(
  allVideos: VideoItem[],
  watchedIds: string[]
): HistoryEntry[] {
  const today = getTodayIso();
  return allVideos
    .filter((video) => watchedIds.includes(video.id))
    .map((video) => ({
      id: `live-video-${video.id}`,
      date: today,
      subject: video.subject,
      topic: video.title,
      activityType: "Latihan",
      durationMinutes: 12,
      accuracy: 85,
    }));
}

export const analyticsService = {
  async getLearningHistory(userKey: string): Promise<HistoryEntry[]> {
    const baseHistory = readStoredHistory(userKey);
    const [allVideos, watchedIds] = await Promise.all([
      learningResourceService.getAllVideos(),
      learningResourceService.getWatchedVideoIds(userKey),
    ]);
    const liveVideos = extractWatchedVideoEntries(allVideos, watchedIds);
    const liveVisits = extractVisitedModuleEntries(userKey);
    const recordedIds = new Set(baseHistory.map((item) => item.id));
    const liveQuizzes = extractExplorerQuizEntries(userKey).filter(
      (item) => !recordedIds.has(item.id)
    );
    return [...liveQuizzes, ...liveVisits, ...liveVideos, ...baseHistory].sort(
      (a, b) => b.date.localeCompare(a.date)
    );
  },

  async recordQuizSession(
    userKey: string,
    subjectId: SubjectId,
    score: number,
    total: number
  ): Promise<void> {
    if (total <= 0) return;
    const subject = SUBJECT_ID_TO_KEY[subjectId];
    if (!subject) return;
    const current = readStoredHistory(userKey);
    const entry: HistoryEntry = {
      id: `quiz-${subjectId}-${Date.now()}`,
      date: getTodayIso(),
      subject,
      topic: `Kuis ${subjectById(subjectId).title}`,
      activityType: "Kuis",
      durationMinutes: Math.max(10, total * 3),
      accuracy: Math.round((score / total) * 100),
    };
    writeStoredHistory(userKey, [entry, ...current]);
    if (isBrowser()) {
      window.dispatchEvent(new Event(METRICS_UPDATED_EVENT));
    }
  },

  async getClassAggregateHistory(): Promise<HistoryEntry[]> {
    const users = await authService.getAllUsers();
    const students = users.filter((u) => u.role === "student");
    const histories = await Promise.all(
      students.map((student) => analyticsService.getLearningHistory(student.id))
    );
    const merged = histories.flat();
    return merged.length > 0 ? merged : SEED_LEARNING_HISTORY;
  },
};
