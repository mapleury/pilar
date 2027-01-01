import { FORMULAS_DATA, VIDEOS_DATA } from "../data/learningResourcesData";
import type {
  FormulaItem,
  NewFormulaInput,
  NewVideoInput,
  VideoItem,
} from "../types/resources";

const BOOKMARKS_PREFIX = "pilar_formula_bookmarks_v1_";
const WATCHED_PREFIX = "pilar_video_watched_v1_";
const CUSTOM_FORMULAS_KEY = "pilar_custom_formulas_v1";
const CUSTOM_VIDEOS_KEY = "pilar_custom_videos_v1";
const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJsonList<T>(storageKey: string): T[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJsonList<T>(storageKey: string, items: T[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(storageKey, JSON.stringify(items));
}

function toggleIdInStorage(storageKey: string, id: string): string[] {
  const current = readJsonList<string>(storageKey);
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  writeJsonList(storageKey, next);
  return next;
}

export function extractYoutubeId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (YT_ID_REGEX.test(trimmed)) return trimmed;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    /[?&]v=([A-Za-z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

export const learningResourceService = {
  async getAllFormulas(): Promise<FormulaItem[]> {
    return [...readJsonList<FormulaItem>(CUSTOM_FORMULAS_KEY), ...FORMULAS_DATA];
  },

  async addCustomFormula(input: NewFormulaInput): Promise<FormulaItem[]> {
    const newItem: FormulaItem = {
      id: `custom-f-${Date.now()}`,
      subject: input.subject,
      topic: input.topic.trim(),
      title: input.title.trim(),
      expression: input.expression.trim(),
      variables: input.variables.trim(),
      note: input.note?.trim() || "Ditambahkan oleh Admin Pilar.",
      isCustom: true,
    };
    const nextCustom = [newItem, ...readJsonList<FormulaItem>(CUSTOM_FORMULAS_KEY)];
    writeJsonList(CUSTOM_FORMULAS_KEY, nextCustom);
    return [...nextCustom, ...FORMULAS_DATA];
  },

  async deleteCustomFormula(id: string): Promise<FormulaItem[]> {
    const nextCustom = readJsonList<FormulaItem>(CUSTOM_FORMULAS_KEY).filter(
      (item) => item.id !== id
    );
    writeJsonList(CUSTOM_FORMULAS_KEY, nextCustom);
    return [...nextCustom, ...FORMULAS_DATA];
  },

  async getAllVideos(): Promise<VideoItem[]> {
    return [...readJsonList<VideoItem>(CUSTOM_VIDEOS_KEY), ...VIDEOS_DATA];
  },

  async addCustomVideo(
    input: NewVideoInput
  ): Promise<{ success: boolean; data?: VideoItem[]; error?: string }> {
    const youtubeId = extractYoutubeId(input.youtubeUrlOrId);
    if (!youtubeId) {
      return {
        success: false,
        error: "Link atau ID YouTube tidak valid (contoh: https://youtu.be/fNk_zzaMoSs).",
      };
    }
    const newVideo: VideoItem = {
      id: `custom-v-${Date.now()}`,
      subject: input.subject,
      topic: input.topic.trim(),
      title: input.title.trim(),
      channel: input.channel.trim() || "Admin Pilar",
      duration: input.duration.trim() || "10:00",
      youtubeId,
      summary: input.summary.trim(),
      isCustom: true,
    };
    const nextCustom = [newVideo, ...readJsonList<VideoItem>(CUSTOM_VIDEOS_KEY)];
    writeJsonList(CUSTOM_VIDEOS_KEY, nextCustom);
    return { success: true, data: [...nextCustom, ...VIDEOS_DATA] };
  },

  async deleteCustomVideo(id: string): Promise<VideoItem[]> {
    const nextCustom = readJsonList<VideoItem>(CUSTOM_VIDEOS_KEY).filter(
      (item) => item.id !== id
    );
    writeJsonList(CUSTOM_VIDEOS_KEY, nextCustom);
    return [...nextCustom, ...VIDEOS_DATA];
  },

  async getBookmarkedFormulaIds(userKey: string): Promise<string[]> {
    return readJsonList<string>(`${BOOKMARKS_PREFIX}${userKey}`);
  },

  async toggleFormulaBookmark(userKey: string, formulaId: string): Promise<string[]> {
    return toggleIdInStorage(`${BOOKMARKS_PREFIX}${userKey}`, formulaId);
  },

  async getWatchedVideoIds(userKey: string): Promise<string[]> {
    return readJsonList<string>(`${WATCHED_PREFIX}${userKey}`);
  },

  async toggleVideoWatched(userKey: string, videoId: string): Promise<string[]> {
    return toggleIdInStorage(`${WATCHED_PREFIX}${userKey}`, videoId);
  },
};
