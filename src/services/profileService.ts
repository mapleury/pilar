import type { AccessibilitySettings, ProfileSettings } from "../types/auth";

const SETTINGS_PREFIX = "pilar_profile_settings_v1_";

export const DEFAULT_PROFILE_SETTINGS: ProfileSettings = {
  tkaTargetDate: "",
  studyReminder: {
    enabled: false,
    time: "19:00",
    days: ["Sen", "Rab", "Jum"],
  },
  accessibility: {
    fontScale: "normal",
    reducedMotion: false,
    highContrast: false,
  },
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function delay(ms = 240): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getDaysUntilTka(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diffMs / 86400000));
}

export function formatTargetDateId(dateStr: string): string | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(target);
}

export function applyAccessibilityToDocument(
  accessibility: AccessibilitySettings
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-font-scale", accessibility.fontScale);
  root.setAttribute("data-reduced-motion", String(accessibility.reducedMotion));
  root.setAttribute("data-high-contrast", String(accessibility.highContrast));
}

export const profileService = {
  async getSettings(userKey: string): Promise<ProfileSettings> {
    if (!isBrowser() || !userKey) return DEFAULT_PROFILE_SETTINGS;
    const raw = window.localStorage.getItem(`${SETTINGS_PREFIX}${userKey}`);
    if (!raw) return DEFAULT_PROFILE_SETTINGS;
    try {
      const parsed = JSON.parse(raw) as Partial<ProfileSettings>;
      return {
        tkaTargetDate: parsed.tkaTargetDate ?? DEFAULT_PROFILE_SETTINGS.tkaTargetDate,
        studyReminder: {
          ...DEFAULT_PROFILE_SETTINGS.studyReminder,
          ...parsed.studyReminder,
        },
        accessibility: {
          ...DEFAULT_PROFILE_SETTINGS.accessibility,
          ...parsed.accessibility,
        },
      };
    } catch {
      return DEFAULT_PROFILE_SETTINGS;
    }
  },

  async saveSettings(
    userKey: string,
    settings: ProfileSettings
  ): Promise<ProfileSettings> {
    await delay();
    if (isBrowser() && userKey) {
      window.localStorage.setItem(
        `${SETTINGS_PREFIX}${userKey}`,
        JSON.stringify(settings)
      );
    }
    applyAccessibilityToDocument(settings.accessibility);
    return settings;
  },
};
