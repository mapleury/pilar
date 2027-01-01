import type {
  AuthResult,
  LoginPayload,
  OnboardingProfile,
  RegisterPayload,
  SafeUser,
  UpdateUserProfilePayload,
  UserAccount,
} from "../types/auth";
import {
  clearSession,
  getActiveSessionId,
  readUsers,
  saveSession,
  toSafeUser,
  writeUsers,
} from "./authStorage";

function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authService = {
  async getCurrentUser(): Promise<AuthResult<SafeUser | null>> {
    const sessionId = getActiveSessionId();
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
      role: "student",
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
    saveSession(account.id, payload.rememberMe);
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
    const sessionId = getActiveSessionId();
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
    const sessionId = getActiveSessionId();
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

  async getAllUsers(): Promise<SafeUser[]> {
    return readUsers().map(toSafeUser);
  },

  async deleteStudentAccount(email: string): Promise<AuthResult<SafeUser[]>> {
    await delay(200);
    const normalized = email.trim().toLowerCase();
    const users = readUsers();
    const target = users.find((u) => u.email.toLowerCase() === normalized);
    if (!target) {
      return { success: false, error: "Akun siswa tidak ditemukan." };
    }
    if (target.role === "admin") {
      return {
        success: false,
        error: "Akun Admin tidak dapat dihapus.",
      };
    }
    if (target.id === getActiveSessionId()) {
      return {
        success: false,
        error: "Tidak dapat menghapus akun yang sedang aktif.",
      };
    }
    const nextUsers = users.filter((u) => u.id !== target.id);
    writeUsers(nextUsers);
    return { success: true, data: nextUsers.map(toSafeUser) };
  },

  async logout(): Promise<AuthResult<null>> {
    clearSession();
    return { success: true, data: null };
  },
};
