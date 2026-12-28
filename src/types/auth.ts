export type UserRole = "student" | "admin";

export type GradeOption = "10" | "11" | "12/SMK";

export type TargetSubject = "TKA" | "Matematika" | "Fisika" | "Kimia";

export type DifficultyLevel = "Pemula" | "Menengah" | "Tantangan";

export interface OnboardingProfile {
  school: string;
  grade: GradeOption;
  targets: TargetSubject[];
  difficulty: DifficultyLevel;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  onboardingCompleted: boolean;
  profile?: OnboardingProfile;
  createdAt: string;
}

export type SafeUser = Omit<UserAccount, "password">;

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface UpdateUserProfilePayload {
  fullName?: string;
  profile?: OnboardingProfile;
}

export interface StudyReminderSettings {
  enabled: boolean;
  time: string;
  days: string[];
}

export interface AccessibilitySettings {
  fontScale: "normal" | "large";
  reducedMotion: boolean;
  highContrast: boolean;
}

export interface ProfileSettings {
  tkaTargetDate: string;
  studyReminder: StudyReminderSettings;
  accessibility: AccessibilitySettings;
}

export interface AuthResult<T = SafeUser> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
