import { subjectById, type SubjectId } from "@/lib/data";
import { loadProgress } from "@/lib/storage";
import type { HistoryEntry } from "../types/analytics";
import type { SubjectKey, VideoItem } from "../types/resources";

export const SUBJECT_ID_TO_KEY: Record<SubjectId, SubjectKey> = {
  algebra: "Matematika",
  geometry: "Matematika",
  trigonometry: "Matematika",
  statistics: "Matematika",
  physics: "Fisika",
  chemistry: "Kimia",
};

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function extractExplorerQuizEntries(userKey: string): HistoryEntry[] {
  if (typeof window === "undefined") return [];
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

export function extractVisitedModuleEntries(userKey: string): HistoryEntry[] {
  if (typeof window === "undefined") return [];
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

export function extractWatchedVideoEntries(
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
