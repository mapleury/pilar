"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { BookOpen, PlayCircle, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { FormulaItem, NewFormulaInput, NewVideoInput, SubjectKey, VideoItem } from "../../../types/resources";
import { AdminVideoManager } from "./AdminVideoManager";

const SUBJECTS: SubjectKey[] = ["Matematika", "Fisika", "Kimia"];

interface AdminContentTabProps {
  formulas: FormulaItem[];
  videos: VideoItem[];
  onAddFormula: (input: NewFormulaInput) => Promise<void>;
  onDeleteFormula: (id: string) => Promise<void>;
  onAddVideo: (input: NewVideoInput) => Promise<boolean>;
  onDeleteVideo: (id: string) => Promise<void>;
}

export function AdminContentTab({
  formulas,
  videos,
  onAddFormula,
  onDeleteFormula,
  onAddVideo,
  onDeleteVideo,
}: AdminContentTabProps) {
  const [subTab, setSubTab] = useState<"formulas" | "videos">("formulas");
  const [form, setForm] = useState<NewFormulaInput>({ subject: "Matematika", topic: "", title: "", expression: "", variables: "" });
  const [formErr, setFormErr] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const updateField = <K extends keyof NewFormulaInput>(key: K, value: NewFormulaInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (formErr) setFormErr(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.topic.trim() || !form.title.trim() || !form.expression.trim() || !form.variables.trim()) {
      setFormErr("Semua kolom rumus wajib diisi.");
      return;
    }
    setFormErr(null);
    await onAddFormula(form);
    setForm({ ...form, topic: "", title: "", expression: "", variables: "" });
  };

  const normalized = query.trim().toLowerCase();
  const filtered = formulas.filter((f) => `${f.title} ${f.topic} ${f.subject} ${f.expression}`.toLowerCase().includes(normalized));
  const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-[#3B5BDB] focus:outline-none";

  return (
    <section aria-label="Manajemen rumus dan video" className="space-y-5">
      <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
        <button type="button" onClick={() => setSubTab("formulas")} className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${subTab === "formulas" ? "bg-[#3B5BDB] text-white" : "text-slate-600 hover:text-slate-900"}`}>
          <BookOpen className="h-3.5 w-3.5" />Kelola Rumus ({formulas.length})
        </button>
        <button type="button" onClick={() => setSubTab("videos")} className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${subTab === "videos" ? "bg-[#3B5BDB] text-white" : "text-slate-600 hover:text-slate-900"}`}>
          <PlayCircle className="h-3.5 w-3.5" />Kelola Video ({videos.length})
        </button>
      </div>

      {subTab === "videos" ? (
        <AdminVideoManager videos={videos} onAddVideo={onAddVideo} onDeleteVideo={onDeleteVideo} />
      ) : (
        <>
          <GlassCard className="rounded-2xl p-5">
            <h3 className="mb-3 text-base font-bold text-slate-900">Tambah Rumus Baru (Sinkron ke Pustaka Rumus)</h3>
            {formErr && <p role="alert" className="mb-3 text-xs font-semibold text-rose-600">{formErr}</p>}
            <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <select aria-label="Mata pelajaran" value={form.subject} onChange={(e) => updateField("subject", e.target.value as SubjectKey)} className={inputCls}>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input aria-label="Topik" placeholder="Topik (mis. Kinematika)" value={form.topic} onChange={(e) => updateField("topic", e.target.value)} className={inputCls} />
              <input aria-label="Judul rumus" placeholder="Judul Rumus" value={form.title} onChange={(e) => updateField("title", e.target.value)} className={inputCls} />
              <input aria-label="Ekspresi rumus" placeholder="Rumus (mis. v = s / t)" value={form.expression} onChange={(e) => updateField("expression", e.target.value)} className={inputCls} />
              <input aria-label="Keterangan variabel" placeholder="Keterangan Variabel" value={form.variables} onChange={(e) => updateField("variables", e.target.value)} className={inputCls} />
              <div className="sm:col-span-2 lg:col-span-5">
                <Button type="submit" size="sm"><Plus className="h-4 w-4" />Tambah Rumus</Button>
              </div>
            </form>
          </GlassCard>

          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 p-4">
              <h3 className="text-base font-bold text-slate-900">Daftar Rumus ({filtered.length})</h3>
              <div className="relative w-full sm:w-64">
                <label htmlFor="admin-formula-search" className="sr-only">Cari rumus</label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="admin-formula-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul atau topik..." className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-[#3B5BDB] focus:bg-white focus:outline-none" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-5 py-3">Judul &amp; Topik</th>
                    <th scope="col" className="px-5 py-3">Mapel</th>
                    <th scope="col" className="px-5 py-3">Ekspresi</th>
                    <th scope="col" className="px-5 py-3">Sumber</th>
                    <th scope="col" className="px-5 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3"><p className="font-semibold text-slate-900">{item.title}</p><p className="text-xs text-slate-500">{item.topic}</p></td>
                      <td className="px-5 py-3"><Badge tone={SUBJECT_BADGE_TONE[item.subject]}>{item.subject}</Badge></td>
                      <td className="px-5 py-3 font-mono text-xs text-[#3B5BDB]">{item.expression}</td>
                      <td className="px-5 py-3"><Badge tone={item.isCustom ? "orange" : "slate"}>{item.isCustom ? "Kustom" : "Bawaan"}</Badge></td>
                      <td className="px-5 py-3 text-right">
                        {item.isCustom && (
                          <button type="button" onClick={() => void onDeleteFormula(item.id)} aria-label={`Hapus rumus ${item.title}`} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </>
      )}
    </section>
  );
}
