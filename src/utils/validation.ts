const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface PasswordStrength {
  label: "Lemah" | "Sedang" | "Kuat";
  score: 1 | 2 | 3;
  barClass: string;
  textClass: string;
}

export function validateRequired(value: string, fieldLabel: string): string | null {
  if (!value.trim()) {
    return `${fieldLabel} wajib diisi.`;
  }
  return null;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Email wajib diisi.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Format email tidak valid.";
  }
  return null;
}

export function validatePassword(password: string, minLength = 8): string | null {
  if (!password) {
    return "Kata sandi wajib diisi.";
  }
  if (password.length < minLength) {
    return `Kata sandi minimal ${minLength} karakter.`;
  }
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | null {
  if (!confirmPassword) {
    return "Konfirmasi kata sandi wajib diisi.";
  }
  if (password !== confirmPassword) {
    return "Konfirmasi kata sandi tidak cocok.";
  }
  return null;
}

export function getPasswordStrength(password: string): PasswordStrength | null {
  if (!password) return null;
  let points = 0;
  if (password.length >= 8) points += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) points += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) points += 1;

  if (points <= 1) {
    return { label: "Lemah", score: 1, barClass: "bg-rose-500", textClass: "text-rose-600" };
  }
  if (points === 2) {
    return { label: "Sedang", score: 2, barClass: "bg-amber-500", textClass: "text-amber-600" };
  }
  return { label: "Kuat", score: 3, barClass: "bg-emerald-500", textClass: "text-emerald-600" };
}

export type RegisterFormFields = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

export function validateRegisterForm(
  values: RegisterFormFields
): Partial<Record<keyof RegisterFormFields, string>> {
  const errors: Partial<Record<keyof RegisterFormFields, string>> = {};
  const nameErr = validateRequired(values.fullName, "Nama lengkap");
  const emailErr = validateEmail(values.email);
  const passErr = validatePassword(values.password, 8);
  const confirmErr = validateConfirmPassword(values.password, values.confirmPassword);
  if (nameErr) errors.fullName = nameErr;
  if (emailErr) errors.email = emailErr;
  if (passErr) errors.password = passErr;
  if (confirmErr) errors.confirmPassword = confirmErr;
  if (!values.acceptTerms) errors.acceptTerms = "Setujui syarat & ketentuan untuk melanjutkan.";
  return errors;
}
