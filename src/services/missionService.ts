export interface DailyMission {
  id: string;
  label: string;
  completed: boolean;
}

const MISSIONS_PREFIX = "pilar_daily_missions_v1_";

export const DEFAULT_MISSIONS: DailyMission[] = [
  { id: "m-quiz", label: "Selesaikan 1 kuis", completed: true },
  { id: "m-lab", label: "Buka 2 lab 3D", completed: false },
  { id: "m-study", label: "Belajar 20 menit", completed: false },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export const missionService = {
  async getMissions(userKey: string): Promise<DailyMission[]> {
    if (!isBrowser()) return DEFAULT_MISSIONS;
    const raw = window.localStorage.getItem(`${MISSIONS_PREFIX}${userKey}`);
    if (!raw) return DEFAULT_MISSIONS;
    try {
      const parsed = JSON.parse(raw) as DailyMission[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MISSIONS;
    } catch {
      return DEFAULT_MISSIONS;
    }
  },

  async saveMissions(
    userKey: string,
    missions: DailyMission[]
  ): Promise<DailyMission[]> {
    if (isBrowser()) {
      window.localStorage.setItem(
        `${MISSIONS_PREFIX}${userKey}`,
        JSON.stringify(missions)
      );
    }
    return missions;
  },
};
