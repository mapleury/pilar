"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { FormInput } from "../../../components/ui/FormInput";
import {
  getPasswordStrength,
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validateRequired,
} from "../../../utils/validation";
import { useAuth } from "../context/AuthContext";
import { useAuthForm } from "../hooks/useAuthForm";
import { AuthSplitLayout } from "../layouts/AuthSplitLayout";

type RegisterValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

function validateRegister(values: RegisterValues) {
  const errors: Partial<Record<keyof RegisterValues, string>> = {};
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

export function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const form = useAuthForm<RegisterValues>({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    validate: validateRegister,
    onSubmit: async (values) => {
      const result = await register({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      if (!result.success) {
        return result.error ?? "Gagal mendaftar. Silakan coba lagi.";
      }
      router.push("/pengaturan-awal");
      return null;
    },
  });

  const strength = getPasswordStrength(form.values.password);

  return (
    <AuthSplitLayout
      title="Buat Akun Pilar"
      subtitle="Mulai belajar Matematika, Fisika & Kimia dalam ruang 3D gratis."
      sideHeadline="Belajar Lebih Visual & Terarah"
      sideDescription="Atur target TKA dan pantau perkembangan belajarmu setiap hari."
    >
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        {form.formError && (
          <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {form.formError}
          </p>
        )}

        <FormInput
          id="reg-name"
          label="Nama Lengkap"
          placeholder="Contoh: Bima Saputra"
          leftIcon={<User className="h-4 w-4" />}
          value={form.values.fullName}
          onChange={(e) => form.setField("fullName", e.target.value)}
          onBlur={() => form.handleBlur("fullName")}
          error={form.errors.fullName}
        />

        <FormInput
          id="reg-email"
          label="Email"
          type="email"
          placeholder="nama@sekolah.sch.id"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.values.email}
          onChange={(e) => form.setField("email", e.target.value)}
          onBlur={() => form.handleBlur("email")}
          error={form.errors.email}
        />

        <div className="space-y-2">
          <FormInput
            id="reg-password"
            label="Kata Sandi"
            type="password"
            placeholder="Minimal 8 karakter"
            leftIcon={<Lock className="h-4 w-4" />}
            value={form.values.password}
            onChange={(e) => form.setField("password", e.target.value)}
            onBlur={() => form.handleBlur("password")}
            error={form.errors.password}
          />
          {strength && (
            <div className="space-y-1">
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 rounded-full transition ${
                      step <= strength.score ? strength.barClass : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-xs font-medium ${strength.textClass}`}>
                Kekuatan kata sandi: {strength.label}
              </p>
            </div>
          )}
        </div>

        <FormInput
          id="reg-confirm"
          label="Konfirmasi Kata Sandi"
          type="password"
          placeholder="Ulangi kata sandi"
          leftIcon={<Lock className="h-4 w-4" />}
          value={form.values.confirmPassword}
          onChange={(e) => form.setField("confirmPassword", e.target.value)}
          onBlur={() => form.handleBlur("confirmPassword")}
          error={form.errors.confirmPassword}
        />

        <div className="space-y-1">
          <label className="inline-flex cursor-pointer items-start gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={form.values.acceptTerms}
              onChange={(e) => form.setField("acceptTerms", e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#3B5BDB] focus:ring-[#3B5BDB]"
            />
            <span>Saya menyetujui Syarat &amp; Ketentuan serta Kebijakan Privasi Pilar.</span>
          </label>
          {form.errors.acceptTerms && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {form.errors.acceptTerms}
            </p>
          )}
        </div>

        <Button type="submit" fullWidth size="lg" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Mendaftarkan..." : "Daftar Sekarang"}
        </Button>

        <p className="pt-3 text-center text-sm text-slate-600">
          Sudah punya akun?{" "}
          <Link href="/masuk" className="font-semibold text-[#3B5BDB] hover:underline">
            Masuk
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
