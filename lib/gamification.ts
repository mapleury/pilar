export const GAMIFICATION_KEY = "pilar:gamification:v1";

export type MissionId = "quiz_1" | "lab_2" | "game_1";

export interface MissionDef {
  id: MissionId;
  title: string;
  target: number;
  xpReward: number;
}

export const DAILY_MISSIONS: MissionDef[] = [
  { id: "quiz_1", title: "Selesaikan 1 kuis", target: 1, xpReward: 50 },
  { id: "lab_2", title: "Buka 2 lab / materi 3D", target: 2, xpReward: 40 },
  { id: "game_1", title: "Mainkan 1 mini-game", target: 1, xpReward: 60 },
];

export interface BadgeDef {
  id: string;
  label: string;
  desc: string;
}

export const BADGES: BadgeDef[] = [
  { id: "first_quiz", label: "Kuis pertama", desc: "Menyelesaikan kuis pertama" },
  { id: "streak_3", label: "3 hari beruntun", desc: "Belajar 3 hari berturut-turut" },
  { id: "explorer_5", label: "Penjelajah 5 topik", desc: "Membuka 5 topik berbeda" },
  { id: "math_wiz", label: "Jagoan Matematika", desc: "Menang di Teka-teki Matematika" },
  { id: "physics_ace", label: "Ahli Fisika", desc: "Menang di Tantangan Fisika" },
  { id: "molecule_master", label: "Perakit Molekul", desc: "Menang di Rakit Molekul" },
  { id: "boss_slayer", label: "Penakluk Boss", desc: "Mengalahkan Boss Challenge" },
  { id: "timed_runner", label: "Pelari Cepat", desc: "Menyelesaikan Misi Berwaktu" },
];

export interface IslandItemDef {
  id: string;
  label: string;
  desc: string;
  minXp: number;
}

export const ISLAND_ITEMS: IslandItemDef[] = [
  { id: "stone_path", label: "Batu Taman", desc: "Jalan setapak batu di sekitar pohon", minXp: 50 },
  { id: "lantern", label: "Lentera Belajar", desc: "Lentera cahaya hangat di sisi pulau", minXp: 150 },
  { id: "pond", label: "Kolam Kristal", desc: "Kolam kaca biru yang tenang", minXp: 300 },
  { id: "theme_island", label: "Tema Pulau", desc: "Pilar kaca bercahaya biru", minXp: 500 },
  { id: "observatory", label: "Menara Observasi", desc: "Mini kubah pengamatan bintang", minXp: 800 },
  { id: "sakura", label: "Pohon Sakura", desc: "Kelopak sakura di puncak pulau", minXp: 1200 },
];

export interface LeaderboardEntry {
  name: string;
  xp: number;
  isUser: boolean;
  rank: number;
}

const SAMPLE_PEERS = [
  { name: "Rani P.", xp: 920 },
  { name: "Dimas A.", xp: 760 },
  { name: "Siti N.", xp: 540 },
  { name: "Fajar K.", xp: 390 },
  { name: "Aulia R.", xp: 240 },
  { name: "Bima S.", xp: 120 },
];

/** Builds a sorted leaderboard combining local peers with the current user. */
export function buildLeaderboard(userName: string, userXp: number): LeaderboardEntry[] {
  const combined = [
    ...SAMPLE_PEERS.map((p) => ({ name: p.name, xp: p.xp, isUser: false })),
    { name: userName.trim() || "Kamu", xp: userXp, isUser: true },
  ];
  combined.sort((a, b) => b.xp - a.xp || (a.isUser ? -1 : 1));
  return combined.map((entry, idx) => ({ ...entry, rank: idx + 1 }));
}

export type DailyGameId = "math" | "physics" | "molecule" | "timed";

/** Deterministic daily featured mini-game based on YYYY-MM-DD. */
export function dailyFeaturedGame(dateKey = todayKey()): DailyGameId {
  const order: DailyGameId[] = ["math", "physics", "molecule", "timed"];
  let hash = 0;
  for (const ch of dateKey) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return order[hash % order.length];
}

export interface GamificationState {
  xp: number;
  activeDays: string[]; // YYYY-MM-DD
  missionDate: string; // YYYY-MM-DD
  missionProgress: Record<MissionId, number>;
  missionClaimed: MissionId[];
  badges: string[];
  highScores: Record<string, number>;
  gamesPlayed: number;
  dailyGameDate?: string;
}

export function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function defaultGamification(today = todayKey()): GamificationState {
  return {
    xp: 0,
    activeDays: [],
    missionDate: today,
    missionProgress: { quiz_1: 0, lab_2: 0, game_1: 0 },
    missionClaimed: [],
    badges: [],
    highScores: {},
    gamesPlayed: 0,
  };
}

/** XP required to reach level L (level 1 starts at 0 XP). */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return (level - 1) * 150 + Math.floor((level - 1) * (level - 2) * 25);
}

export function levelFromXp(xp: number): { level: number; currentXp: number; nextLevelXp: number; progressPct: number } {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const floor = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const span = Math.max(1, next - floor);
  return {
    level,
    currentXp: xp,
    nextLevelXp: next,
    progressPct: Math.min(100, Math.round(((xp - floor) / span) * 100)),
  };
}

/** 8-stage Productivity Tree based on XP. */
export function treeStageFromXp(xp: number): { stage: number; maxStage: number; label: string } {
  const thresholds = [0, 50, 140, 260, 420, 620, 880, 1200];
  const labels = [
    "Benih",
    "Tunas Muda",
    "Kecambah Kokoh",
    "Pohon Remaja",
    "Rimbun Hijau",
    "Berbunga",
    "Berbuah Lebat",
    "Pohon Agung",
  ];
  let stage = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) stage = i + 1;
  }
  return { stage, maxStage: 8, label: labels[stage - 1] };
}

/** Consecutive active days ending today or yesterday. */
export function computeStreak(activeDays: string[], now = new Date()): number {
  if (activeDays.length === 0) return 0;
  const set = new Set(activeDays);
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!set.has(todayKey(d))) {
    d.setDate(d.getDate() - 1);
    if (!set.has(todayKey(d))) return 0;
  }
  let streak = 0;
  while (set.has(todayKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

/** 7-day boolean array ending today (oldest -> today). */
export function weekActivity(activeDays: string[], now = new Date()): boolean[] {
  const set = new Set(activeDays);
  const out: boolean[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    out.push(set.has(todayKey(d)));
  }
  return out;
}

export function normalizeDailyMissions(state: GamificationState, today = todayKey()): GamificationState {
  if (state.missionDate === today) return state;
  return {
    ...state,
    missionDate: today,
    missionProgress: { quiz_1: 0, lab_2: 0, game_1: 0 },
    missionClaimed: [],
  };
}

export function awardActivity(
  prev: GamificationState,
  opts: {
    xp?: number;
    mission?: MissionId;
    badge?: string;
    highScore?: { gameId: string; score: number };
    countGame?: boolean;
    dailyBonusClaim?: boolean;
    today?: string;
  },
): GamificationState {
  const today = opts.today ?? todayKey();
  let next = normalizeDailyMissions(prev, today);

  const activeDays = next.activeDays.includes(today) ? next.activeDays : [...next.activeDays, today].slice(-90);
  const bonusMult = opts.dailyBonusClaim && next.dailyGameDate !== today ? 2 : 1;
  let xp = next.xp + (opts.xp ?? 0) * bonusMult;
  const dailyGameDate = opts.dailyBonusClaim ? today : next.dailyGameDate;
  const missionProgress = { ...next.missionProgress };
  const missionClaimed = [...next.missionClaimed];

  if (opts.mission) {
    const def = DAILY_MISSIONS.find((m) => m.id === opts.mission);
    missionProgress[opts.mission] = (missionProgress[opts.mission] ?? 0) + 1;
    if (def && missionProgress[opts.mission] >= def.target && !missionClaimed.includes(opts.mission)) {
      missionClaimed.push(opts.mission);
      xp += def.xpReward;
    }
  }

  const badges = [...next.badges];
  const addBadge = (id: string) => {
    if (!badges.includes(id)) badges.push(id);
  };
  if (opts.badge) addBadge(opts.badge);
  if (computeStreak(activeDays) >= 3) addBadge("streak_3");

  const highScores = { ...next.highScores };
  if (opts.highScore) {
    const cur = highScores[opts.highScore.gameId] ?? 0;
    if (opts.highScore.score > cur) highScores[opts.highScore.gameId] = opts.highScore.score;
  }

  return {
    ...next,
    xp,
    activeDays,
    missionProgress,
    missionClaimed,
    badges,
    highScores,
    gamesPlayed: next.gamesPlayed + (opts.countGame ? 1 : 0),
    dailyGameDate,
  };
}

export function loadGamification(): GamificationState {
  const base = defaultGamification();
  try {
    const raw = window.localStorage.getItem(GAMIFICATION_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<GamificationState>;
    return normalizeDailyMissions({
      ...base,
      ...parsed,
      xp: typeof parsed.xp === "number" && parsed.xp >= 0 ? parsed.xp : 0,
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
      missionProgress: { ...base.missionProgress, ...(parsed.missionProgress ?? {}) },
      missionClaimed: Array.isArray(parsed.missionClaimed) ? parsed.missionClaimed : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      highScores: parsed.highScores && typeof parsed.highScores === "object" ? parsed.highScores : {},
      gamesPlayed: typeof parsed.gamesPlayed === "number" ? parsed.gamesPlayed : 0,
    });
  } catch {
    return base;
  }
}

export function saveGamification(state: GamificationState) {
  try {
    window.localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
}
