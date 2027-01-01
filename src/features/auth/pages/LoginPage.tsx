"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import GlassButton from "../../../../components/ui/glass-button";
import { FormInput } from "../../../components/ui/FormInput";
import type { SafeUser } from "../../../types/auth";
import { validateEmail, validatePassword } from "../../../utils/validation";
import { useAuth } from "../context/AuthContext";
import { useAuthForm } from "../hooks/useAuthForm";
import { AuthSplitLayout } from "../layouts/AuthSplitLayout";

type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

function resolvePostLoginPath(account: SafeUser): string {
  if (account.role === "admin") return "/admin";
  return account.onboardingCompleted ? "/dasbor" : "/pengaturan-awal";
}

function validateLogin(values: LoginValues) {
  const errors: Partial<Record<keyof LoginValues, string>> = {};
  const emailErr = validateEmail(values.email);
  const passErr = validatePassword(values.password, 6);
  if (emailErr) errors.email = emailErr;
  if (passErr) errors.password = passErr;
  return errors;
}

export function LoginPage() {
  const router = useRouter();
  const { user, isLoading, login } = useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace(resolvePostLoginPath(user));
    }
  }, [isLoading, user, router]);

  const form = useAuthForm<LoginValues>({
    initialValues: { email: "", password: "", rememberMe: true },
    validate: validateLogin,
    onSubmit: async (values) => {
      const result = await login(values);
      if (!result.success || !result.data) {
        return result.error ?? "Gagal masuk. Silakan coba lagi.";
      }
      router.push(resolvePostLoginPath(result.data));
      return null;
    },
  });

  return (
    <AuthSplitLayout
      title="Selamat Datang Kembali"
      subtitle="Masuk ke akun Pilar untuk melanjutkan eksplorasi STEM 3D."
      sideHeadline="Lanjutkan Progres Belajarmu"
      sideDescription="Akses lab 3D Matematika, Fisika, Kimia, dan latihan soal TKA kapan saja."
    >
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        {form.formError && (
          <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {form.formError}
          </p>
        )}

        <FormInput
          id="login-email"
          label="Email"
          type="email"
          placeholder="pelajar@pilar.id"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.values.email}
          onChange={(e) => form.setField("email", e.target.value)}
          onBlur={() => form.handleBlur("email")}
          error={form.errors.email}
        />

        <FormInput
          id="login-password"
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
          leftIcon={<Lock className="h-4 w-4" />}
          value={form.values.password}
          onChange={(e) => form.setField("password", e.target.value)}
          onBlur={() => form.handleBlur("password")}
          error={form.errors.password}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              checked={form.values.rememberMe}
              onChange={(e) => form.setField("rememberMe", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#3B5BDB] focus:ring-[#3B5BDB]"
            />
            Ingat saya
          </label>
          <Link href="/lupa-kata-sandi" className="font-semibold text-[#3B5BDB] hover:underline">
            Lupa kata sandi?
          </Link>
        </div>

        <GlassButton type="submit" className="kuis-glass kuis-wide !max-w-none" contentClassName="text-center font-bold !tracking-normal" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Memproses..." : "Masuk"}
        </GlassButton>

        <p className="pt-3 text-center text-sm text-slate-600">
          Belum punya akun?{" "}
          <Link href="/daftar" className="font-semibold text-[#3B5BDB] hover:underline">
            Daftar
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
