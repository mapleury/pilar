import type { SubjectKey } from "./resources";

export type AdminTab = "students" | "content" | "quizzes";

export type QuizDifficulty = "Dasar" | "Menengah" | "Lanjut";

export type QuizStatus = "Aktif" | "Draft";

export interface AdminQuizPackage {
  id: string;
  title: string;
  subject: SubjectKey;
  difficulty: QuizDifficulty;
  questionCount: number;
  durationMinutes: number;
  status: QuizStatus;
}

export interface NewQuizPackageInput {
  title: string;
  subject: SubjectKey;
  difficulty: QuizDifficulty;
  questionCount: number;
  durationMinutes: number;
}
