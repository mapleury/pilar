import type {
  AuthResult,
  LoginPayload,
  OnboardingProfile,
  RegisterPayload,
  SafeUser,
  UpdateUserProfilePayload,
  UserAccount,
} from "../types/auth";

const USERS_KEY = "pilar_auth_users_v1";
const SESSION_KEY = "pilar_auth_session_v1";

const DEMO_USER: UserAccount = {
  id: "usr-demo-pilar",
  fullName: "Pelajar Pilar",
  email: "pelajar@pilar.id",
  password: "pilar1234",
  onboardingCompleted: true,
  profile: {
    school: "SMA Negeri 1 Nusantara",
    grade: "12/SMK",
    targets: ["TKA", "Matematika", "Fisika"],
    difficulty: "Menengah",
  },
  createdAt: "2026-01-01T00:00:00.000Z",
};

function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function toSafeUser(account: UserAccount): SafeUser {
  const { password: _removed, ...safe } = account;
  void _removed;
  return safe;
}

function readUsers(): UserAccount[] {
  if (!isBrowser()) return [DEMO_USER];
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
    return [DEMO_USER];
  }
  try {
    const parsed = JSON.parse(raw) as UserAccount[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEMO_USER];
  } catch {
    return [DEMO_USER];
  }
}

function writeUsers(users: UserAccount[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveSession(userId: string): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(SESSION_KEY, userId);
}

function clearSession(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
}

export const authService = {
  async getCurrentUser(): Promise<AuthResult<SafeUser | null>> {
    if (!isBrowser()) return { success: true, data: null };
    const sessionId = window.localStorage.getItem(SESSION_KEY);
    if (!sessionId) return { success: true, data: null };
    const found = readUsers().find((u) => u.id === sessionId) ?? null;
    return { success: true, data: found ? toSafeUser(found) : null };
  },

  async register(payload: RegisterPayload): Promise<AuthResult> {
    await delay();
    const users = readUsers();
    const normalizedEmail = payload.email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return {
        success: false,
        error: "Email sudah terdaftar. Silakan masuk atau gunakan email lain.",
      };
    }
    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: normalizedEmail,
      password: payload.password,
      onboardingCompleted: false,
      createdAt: new Date().toISOString(),
    };
    writeUsers([...users, newUser]);
    saveSession(newUser.id);
    return { success: true, data: toSafeUser(newUser) };
  },

  async login(payload: LoginPayload): Promise<AuthResult> {
    await delay();
    const users = readUsers();
    const normalizedEmail = payload.email.trim().toLowerCase();
    const account = users.find(
      (u) =>
        u.email.toLowerCase() === normalizedEmail &&
        u.password === payload.password
    );
    if (!account) {
      return {
        success: false,
        error: "Email atau kata sandi salah. Akun demo: pelajar@pilar.id / pilar1234.",
      };
    }
    saveSession(account.id);
    return { success: true, data: toSafeUser(account) };
  },

  async requestPasswordReset(email: string): Promise<AuthResult<null>> {
    await delay();
    const normalizedEmail = email.trim().toLowerCase();
    const exists = readUsers().some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (!exists) {
      return {
        success: false,
        error: "Email tidak ditemukan dalam sistem Pilar.",
      };
    }
    return {
      success: true,
      data: null,
      message: `Tautan atur ulang kata sandi telah dikirim ke ${normalizedEmail}.`,
    };
  },

  async saveOnboarding(profile: OnboardingProfile): Promise<AuthResult> {
    await delay();
    if (!isBrowser()) {
      return { success: false, error: "Sesi tidak tersedia." };
    }
    const sessionId = window.localStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      return { success: false, error: "Silakan masuk terlebih dahulu." };
    }
    const users = readUsers();
    const index = users.findIndex((u) => u.id === sessionId);
    if (index === -1) {
      return { success: false, error: "Akun tidak ditemukan." };
    }
    const updated: UserAccount = {
      ...users[index],
      profile,
      onboardingCompleted: true,
    };
    const nextUsers = [...users];
    nextUsers[index] = updated;
    writeUsers(nextUsers);
    return { success: true, data: toSafeUser(updated) };
  },

  async updateUserProfile(
    partial: UpdateUserProfilePayload
  ): Promise<AuthResult> {
    await delay();
    if (!isBrowser()) {
      return { success: false, error: "Sesi tidak tersedia." };
    }
    const sessionId = window.localStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      return { success: false, error: "Silakan masuk terlebih dahulu." };
    }
    const users = readUsers();
    const index = users.findIndex((u) => u.id === sessionId);
    if (index === -1) {
      return { success: false, error: "Akun tidak ditemukan." };
    }
    const current = users[index];
    const updated: UserAccount = {
      ...current,
      fullName: partial.fullName?.trim() || current.fullName,
      profile: partial.profile ?? current.profile,
      onboardingCompleted: partial.profile ? true : current.onboardingCompleted,
    };
    const nextUsers = [...users];
    nextUsers[index] = updated;
    writeUsers(nextUsers);
    return { success: true, data: toSafeUser(updated) };
  },

  async logout(): Promise<AuthResult<null>> {
    clearSession();
    return { success: true, data: null };
  },
};
