"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { FormInput } from "../../../components/ui/FormInput";
import { validateEmail } from "../../../utils/validation";
import { useAuth } from "../context/AuthContext";
import { useAuthForm } from "../hooks/useAuthForm";
import { AuthCenteredLayout } from "../layouts/AuthCenteredLayout";

type ForgotValues = { email: string };

function validateForgot(values: ForgotValues) {
  const emailErr = validateEmail(values.email);
  return emailErr ? { email: emailErr } : {};
}

export function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const form = useAuthForm<ForgotValues>({
    initialValues: { email: "" },
    validate: validateForgot,
    onSubmit: async (values) => {
      setConfirmation(null);
      const result = await requestPasswordReset(values.email);
      if (!result.success) {
        return result.error ?? "Gagal mengirim tautan reset.";
      }
      setConfirmation(
        result.message ?? "Tautan atur ulang kata sandi telah dikirim."
      );
      return null;
    },
  });

  return (
    <AuthCenteredLayout maxWidthClass="max-w-[460px]">
      <div className="mb-6 space-y-1.5 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Atur Ulang Kata Sandi
        </h1>
        <p className="text-sm text-slate-600">
          Masukkan email terdaftar untuk menerima tautan pemulihan kata sandi.
        </p>
      </div>

      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        {form.formError && (
          <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {form.formError}
          </p>
        )}

        {confirmation && (
          <div role="status" className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{confirmation}</span>
          </div>
        )}

        <FormInput
          id="forgot-email"
          label="Email Terdaftar"
          type="email"
          placeholder="pelajar@pilar.id"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.values.email}
          onChange={(e) => form.setField("email", e.target.value)}
          onBlur={() => form.handleBlur("email")}
          error={form.errors.email}
        />

        <Button type="submit" fullWidth size="lg" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Mengirim..." : "Kirim Tautan Reset"}
        </Button>

        <div className="pt-2 text-center">
          <Link
            href="/masuk"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-[#3B5BDB]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Masuk
          </Link>
        </div>
      </form>
    </AuthCenteredLayout>
  );
}
