const BOOKMARKS_PREFIX = "pilar_formula_bookmarks_v1_";
const WATCHED_PREFIX = "pilar_video_watched_v1_";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readIdList(storageKey: string): string[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toggleIdInStorage(storageKey: string, id: string): string[] {
  const current = readIdList(storageKey);
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  if (isBrowser()) {
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  }
  return next;
}

export const learningResourceService = {
  async getBookmarkedFormulaIds(userKey: string): Promise<string[]> {
    return readIdList(`${BOOKMARKS_PREFIX}${userKey}`);
  },

  async toggleFormulaBookmark(userKey: string, formulaId: string): Promise<string[]> {
    return toggleIdInStorage(`${BOOKMARKS_PREFIX}${userKey}`, formulaId);
  },

  async getWatchedVideoIds(userKey: string): Promise<string[]> {
    return readIdList(`${WATCHED_PREFIX}${userKey}`);
  },

  async toggleVideoWatched(userKey: string, videoId: string): Promise<string[]> {
    return toggleIdInStorage(`${WATCHED_PREFIX}${userKey}`, videoId);
  },
};
