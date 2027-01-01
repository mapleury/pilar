import type { AdminQuizPackage, QuizDifficulty } from "../types/admin";

export const QUIZ_DIFFICULTY_OPTIONS: QuizDifficulty[] = [
  "Dasar",
  "Menengah",
  "Lanjut",
];

export const SEED_QUIZ_PACKAGES: AdminQuizPackage[] = [
  {
    id: "qz-tka-mat-3d",
    title: "Simulasi TKA: Dimensi Tiga & Vektor Ruang",
    subject: "Matematika",
    difficulty: "Menengah",
    questionCount: 15,
    durationMinutes: 30,
    status: "Aktif",
  },
  {
    id: "qz-tka-mat-kuadrat",
    title: "Latihan Intensif Fungsi Kuadrat & Deret",
    subject: "Matematika",
    difficulty: "Dasar",
    questionCount: 12,
    durationMinutes: 25,
    status: "Aktif",
  },
  {
    id: "qz-tka-fis-kinematika",
    title: "Paket TKA Fisika: Gerak Parabola & Hukum Newton",
    subject: "Fisika",
    difficulty: "Menengah",
    questionCount: 15,
    durationMinutes: 35,
    status: "Aktif",
  },
  {
    id: "qz-tka-fis-listrik",
    title: "Uji Kompetensi Rangkaian Arus Searah & Energi",
    subject: "Fisika",
    difficulty: "Lanjut",
    questionCount: 20,
    durationMinutes: 40,
    status: "Draft",
  },
  {
    id: "qz-tka-kim-stoik",
    title: "Remedial & Pengayaan Stoikiometri + VSEPR",
    subject: "Kimia",
    difficulty: "Menengah",
    questionCount: 15,
    durationMinutes: 30,
    status: "Aktif",
  },
];
