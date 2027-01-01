import { SEED_QUIZ_PACKAGES } from "../data/adminQuizSeedData";
import type { AdminQuizPackage, NewQuizPackageInput } from "../types/admin";

const QUIZZES_STORAGE_KEY = "pilar_admin_quizzes_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readQuizzes(): AdminQuizPackage[] {
  if (!isBrowser()) return SEED_QUIZ_PACKAGES;
  const raw = window.localStorage.getItem(QUIZZES_STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(
      QUIZZES_STORAGE_KEY,
      JSON.stringify(SEED_QUIZ_PACKAGES)
    );
    return SEED_QUIZ_PACKAGES;
  }
  try {
    const parsed = JSON.parse(raw) as AdminQuizPackage[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : SEED_QUIZ_PACKAGES;
  } catch {
    return SEED_QUIZ_PACKAGES;
  }
}

function writeQuizzes(items: AdminQuizPackage[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(QUIZZES_STORAGE_KEY, JSON.stringify(items));
}

export const adminService = {
  async getQuizPackages(): Promise<AdminQuizPackage[]> {
    return readQuizzes();
  },

  async addQuizPackage(input: NewQuizPackageInput): Promise<AdminQuizPackage[]> {
    const created: AdminQuizPackage = {
      id: `qz-${Date.now()}`,
      title: input.title.trim(),
      subject: input.subject,
      difficulty: input.difficulty,
      questionCount: input.questionCount,
      durationMinutes: input.durationMinutes,
      status: "Aktif",
    };
    const next = [created, ...readQuizzes()];
    writeQuizzes(next);
    return next;
  },

  async toggleQuizStatus(id: string): Promise<AdminQuizPackage[]> {
    const next = readQuizzes().map((pkg) =>
      pkg.id === id
        ? { ...pkg, status: pkg.status === "Aktif" ? ("Draft" as const) : ("Aktif" as const) }
        : pkg
    );
    writeQuizzes(next);
    return next;
  },

  async deleteQuizPackage(id: string): Promise<AdminQuizPackage[]> {
    const next = readQuizzes().filter((pkg) => pkg.id !== id);
    writeQuizzes(next);
    return next;
  },
};
