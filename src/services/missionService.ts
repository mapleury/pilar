export interface DailyMission {
  id: string;
  label: string;
  completed: boolean;
}

const MISSIONS_PREFIX = "pilar_daily_missions_v1_";
const DEMO_USER_ID = "usr-demo-pilar";
export const METRICS_UPDATED_EVENT = "pilar:metrics-updated";

export const DEFAULT_MISSIONS: DailyMission[] = [
  { id: "m-quiz", label: "Selesaikan 1 kuis", completed: false },
  { id: "m-lab", label: "Buka 2 lab 3D", completed: false },
  { id: "m-study", label: "Belajar 20 menit", completed: false },
];

const DEMO_MISSIONS: DailyMission[] = [
  { id: "m-quiz", label: "Selesaikan 1 kuis", completed: true },
  { id: "m-lab", label: "Buka 2 lab 3D", completed: false },
  { id: "m-study", label: "Belajar 20 menit", completed: false },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getInitialMissions(userKey: string): DailyMission[] {
  return userKey === DEMO_USER_ID ? DEMO_MISSIONS : DEFAULT_MISSIONS;
}

export const missionService = {
  async getMissions(userKey: string): Promise<DailyMission[]> {
    const fallback = getInitialMissions(userKey);
    if (!isBrowser()) return fallback;
    const raw = window.localStorage.getItem(`${MISSIONS_PREFIX}${userKey}`);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw) as DailyMission[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
    } catch {
      return fallback;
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
      window.dispatchEvent(new Event(METRICS_UPDATED_EVENT));
    }
    return missions;
  },
};
