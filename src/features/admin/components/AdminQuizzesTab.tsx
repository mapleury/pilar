"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { GlassCard } from "../../../components/ui/GlassCard";
import { QUIZ_DIFFICULTY_OPTIONS } from "../../../data/adminQuizSeedData";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { AdminQuizPackage, NewQuizPackageInput, QuizDifficulty } from "../../../types/admin";
import type { SubjectKey } from "../../../types/resources";

const SUBJECTS: SubjectKey[] = ["Matematika", "Fisika", "Kimia"];

interface AdminQuizzesTabProps {
  quizzes: AdminQuizPackage[];
  onAddQuiz: (input: NewQuizPackageInput) => Promise<void>;
  onToggleStatus: (id: string) => Promise<void>;
  onDeleteQuiz: (id: string) => Promise<void>;
}

export function AdminQuizzesTab({ quizzes, onAddQuiz, onToggleStatus, onDeleteQuiz }: AdminQuizzesTabProps) {
  const [form, setForm] = useState<NewQuizPackageInput>({ title: "", subject: "Matematika", difficulty: "Menengah", questionCount: 15, durationMinutes: 30 });
  const [formErr, setFormErr] = useState<string | null>(null);

  const updateField = <K extends keyof NewQuizPackageInput>(key: K, value: NewQuizPackageInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (formErr) setFormErr(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormErr("Judul paket kuis wajib diisi.");
      return;
    }
    if (!Number.isFinite(form.questionCount) || form.questionCount < 1 || !Number.isFinite(form.durationMinutes) || form.durationMinutes < 1) {
      setFormErr("Jumlah soal dan durasi harus berupa angka minimal 1.");
      return;
    }
    setFormErr(null);
    await onAddQuiz(form);
    setForm((prev) => ({ ...prev, title: "" }));
  };

  const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-[#3B5BDB] focus:outline-none";

  return (
    <section aria-label="Bank kuis TKA" className="space-y-5">
      <GlassCard className="rounded-2xl p-5">
        <h3 className="mb-3 text-base font-bold text-slate-900">Tambah Paket Kuis TKA</h3>
        {formErr && <p role="alert" className="mb-3 text-xs font-semibold text-rose-600">{formErr}</p>}
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input aria-label="Judul paket kuis" placeholder="Judul Paket Kuis" value={form.title} onChange={(e) => updateField("title", e.target.value)} className={`${inputCls} lg:col-span-2`} />
          <select aria-label="Mata pelajaran" value={form.subject} onChange={(e) => updateField("subject", e.target.value as SubjectKey)} className={inputCls}>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select aria-label="Tingkat kesulitan" value={form.difficulty} onChange={(e) => updateField("difficulty", e.target.value as QuizDifficulty)} className={inputCls}>
            {QUIZ_DIFFICULTY_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input aria-label="Jumlah soal" type="number" min={1} value={form.questionCount} onChange={(e) => updateField("questionCount", Number(e.target.value))} placeholder="Soal" className={inputCls} />
            <input aria-label="Durasi menit" type="number" min={1} value={form.durationMinutes} onChange={(e) => updateField("durationMinutes", Number(e.target.value))} placeholder="Menit" className={inputCls} />
          </div>
          <div className="sm:col-span-2 lg:col-span-5">
            <Button type="submit" size="sm"><Plus className="h-4 w-4" />Simpan Paket Kuis</Button>
          </div>
        </form>
      </GlassCard>

      <GlassCard className="overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="px-5 py-3">Judul Paket</th>
                <th scope="col" className="px-5 py-3">Mapel</th>
                <th scope="col" className="px-5 py-3">Tingkat</th>
                <th scope="col" className="px-5 py-3">Komposisi</th>
                <th scope="col" className="px-5 py-3">Status</th>
                <th scope="col" className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quizzes.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-semibold text-slate-900">{pkg.title}</td>
                  <td className="px-5 py-3"><Badge tone={SUBJECT_BADGE_TONE[pkg.subject]}>{pkg.subject}</Badge></td>
                  <td className="px-5 py-3 text-xs text-slate-600">{pkg.difficulty}</td>
                  <td className="px-5 py-3 text-xs text-slate-600">{pkg.questionCount} soal · {pkg.durationMinutes} mnt</td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      onClick={() => void onToggleStatus(pkg.id)}
                      className={`rounded-full border px-3 py-0.5 text-xs font-semibold transition ${
                        pkg.status === "Aktif"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {pkg.status}
                    </button>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button type="button" onClick={() => void onDeleteQuiz(pkg.id)} aria-label={`Hapus kuis ${pkg.title}`} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  );
}
