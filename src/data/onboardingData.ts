import type {
  DifficultyLevel,
  GradeOption,
  TargetSubject,
} from "../types/auth";

export const GRADE_OPTIONS: GradeOption[] = ["10", "11", "12/SMK"];

export const TARGET_SUBJECT_OPTIONS: TargetSubject[] = [
  "TKA",
  "Matematika",
  "Fisika",
  "Kimia",
];

export interface DifficultyOptionItem {
  value: DifficultyLevel;
  title: string;
  description: string;
}

export const DIFFICULTY_OPTIONS: DifficultyOptionItem[] = [
  {
    value: "Pemula",
    title: "Pemula",
    description: "Mulai dari konsep dasar dan panduan visual bertahap.",
  },
  {
    value: "Menengah",
    title: "Menengah",
    description: "Kombinasi eksplorasi 3D dan latihan soal standar TKA.",
  },
  {
    value: "Tantangan",
    title: "Tantangan",
    description: "Fokus soal HOTS, simulasi cepat, dan target skor tinggi.",
  },
];
