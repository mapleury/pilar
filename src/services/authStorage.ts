import type { SafeUser, UserAccount } from "../types/auth";

const USERS_KEY = "pilar_auth_users_v1";
const SESSION_KEY = "pilar_auth_session_v1";

const DEMO_USER: UserAccount = {
  id: "usr-demo-pilar",
  fullName: "Pelajar Pilar",
  email: "pelajar@pilar.id",
  password: "pilar1234",
  role: "student",
  onboardingCompleted: true,
  profile: {
    school: "SMA Negeri 1 Nusantara",
    grade: "12/SMK",
    targets: ["TKA", "Matematika", "Fisika"],
    difficulty: "Menengah",
  },
  createdAt: "2026-01-01T00:00:00.000Z",
};

const DEMO_ADMIN: UserAccount = {
  id: "usr-admin-pilar",
  fullName: "Admin Pilar",
  email: "admin@pilar.id",
  password: "admin1234",
  role: "admin",
  onboardingCompleted: true,
  createdAt: "2026-01-01T00:00:00.000Z",
};

const SEED_USERS: UserAccount[] = [DEMO_USER, DEMO_ADMIN];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function toSafeUser(account: UserAccount): SafeUser {
  const { password: _removed, ...safe } = account;
  void _removed;
  return safe;
}

export function writeUsers(users: UserAccount[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function ensureAdminAndRoles(users: UserAccount[]): {
  normalized: UserAccount[];
  changed: boolean;
} {
  let changed = false;
  let foundAdmin = false;

  const normalized = users.map((u) => {
    const isAdminEmail = u.email.toLowerCase() === DEMO_ADMIN.email;
    if (isAdminEmail) {
      foundAdmin = true;
      if (u.role !== "admin" || !u.onboardingCompleted || !u.password) {
        changed = true;
        return {
          ...u,
          role: "admin" as const,
          onboardingCompleted: true,
          password: u.password || DEMO_ADMIN.password,
        };
      }
      return u;
    }
    if (!u.role) {
      changed = true;
      return { ...u, role: "student" as const };
    }
    return u;
  });

  if (!foundAdmin) {
    changed = true;
    return { normalized: [...normalized, DEMO_ADMIN], changed };
  }
  return { normalized, changed };
}

export function readUsers(): UserAccount[] {
  if (!isBrowser()) return SEED_USERS;
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) {
    writeUsers(SEED_USERS);
    return SEED_USERS;
  }
  try {
    const parsed = JSON.parse(raw) as UserAccount[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      writeUsers(SEED_USERS);
      return SEED_USERS;
    }
    const { normalized, changed } = ensureAdminAndRoles(parsed);
    if (changed) writeUsers(normalized);
    return normalized;
  } catch {
    return SEED_USERS;
  }
}

export function getActiveSessionId(): string | null {
  if (!isBrowser()) return null;
  return (
    window.localStorage.getItem(SESSION_KEY) ??
    window.sessionStorage.getItem(SESSION_KEY)
  );
}

export function saveSession(userId: string, rememberMe = true): void {
  if (!isBrowser()) return;
  if (rememberMe) {
    window.localStorage.setItem(SESSION_KEY, userId);
    window.sessionStorage.removeItem(SESSION_KEY);
    return;
  }
  window.sessionStorage.setItem(SESSION_KEY, userId);
  window.localStorage.removeItem(SESSION_KEY);
}

export function clearSession(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}
