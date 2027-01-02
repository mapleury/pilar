"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { NewVideoInput, SubjectKey, VideoItem } from "../../../types/resources";

const SUBJECTS: SubjectKey[] = ["Matematika", "Fisika", "Kimia"];

interface AdminVideoManagerProps {
  videos: VideoItem[];
  onAddVideo: (input: NewVideoInput) => Promise<boolean>;
  onDeleteVideo: (id: string) => Promise<void>;
}

export function AdminVideoManager({ videos, onAddVideo, onDeleteVideo }: AdminVideoManagerProps) {
  const [form, setForm] = useState<NewVideoInput>({
    subject: "Matematika",
    topic: "",
    title: "",
    channel: "",
    duration: "10:00",
    youtubeUrlOrId: "",
    summary: "",
  });
  const [formErr, setFormErr] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const updateField = <K extends keyof NewVideoInput>(key: K, value: NewVideoInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (formErr) setFormErr(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.topic.trim() || !form.title.trim() || !form.youtubeUrlOrId.trim() || !form.summary.trim()) {
      setFormErr("Topik, judul, link YouTube, dan ringkasan wajib diisi.");
      return;
    }
    setFormErr(null);
    const ok = await onAddVideo(form);
    if (ok) {
      setForm({ ...form, topic: "", title: "", youtubeUrlOrId: "", summary: "" });
    }
  };

  const normalized = query.trim().toLowerCase();
  const filtered = videos.filter((v) =>
    `${v.title} ${v.topic} ${v.subject} ${v.channel}`.toLowerCase().includes(normalized)
  );
  const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-[#3B5BDB] focus:outline-none";

  return (
    <div className="space-y-5">
      <GlassCard className="rounded-2xl p-5">
        <h3 className="mb-3 text-base font-bold text-slate-900">Tambah Video Belajar Baru (Sinkron ke Pustaka Video)</h3>
        {formErr && <p role="alert" className="mb-3 text-xs font-semibold text-rose-600">{formErr}</p>}
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select aria-label="Mata pelajaran" value={form.subject} onChange={(e) => updateField("subject", e.target.value as SubjectKey)} className={inputCls}>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <input aria-label="Topik video" placeholder="Topik (mis. Dimensi Tiga)" value={form.topic} onChange={(e) => updateField("topic", e.target.value)} className={inputCls} />
          <input aria-label="Judul video" placeholder="Judul Video" value={form.title} onChange={(e) => updateField("title", e.target.value)} className={`${inputCls} lg:col-span-2`} />
          <input aria-label="Link YouTube" placeholder="Link / ID YouTube (youtu.be/...)" value={form.youtubeUrlOrId} onChange={(e) => updateField("youtubeUrlOrId", e.target.value)} className={`${inputCls} lg:col-span-2`} />
          <input aria-label="Nama channel" placeholder="Channel (opsional)" value={form.channel} onChange={(e) => updateField("channel", e.target.value)} className={inputCls} />
          <input aria-label="Durasi video" placeholder="Durasi (mis. 12:30)" value={form.duration} onChange={(e) => updateField("duration", e.target.value)} className={inputCls} />
          <input aria-label="Ringkasan materi" placeholder="Ringkasan singkat materi video (1 kalimat)" value={form.summary} onChange={(e) => updateField("summary", e.target.value)} className={`${inputCls} sm:col-span-2 lg:col-span-4`} />
          <div className="sm:col-span-2 lg:col-span-4">
            <Button type="submit" size="sm"><Plus className="h-4 w-4" />Tambah Video</Button>
          </div>
        </form>
      </GlassCard>

      <GlassCard className="overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 p-4">
          <h3 className="text-base font-bold text-slate-900">Daftar Video Belajar ({filtered.length})</h3>
          <div className="relative w-full sm:w-64">
            <label htmlFor="admin-video-search" className="sr-only">Cari video</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input id="admin-video-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul atau channel..." className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-[#3B5BDB] focus:bg-white focus:outline-none" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="px-5 py-3">Judul &amp; Topik</th>
                <th scope="col" className="px-5 py-3">Mapel</th>
                <th scope="col" className="px-5 py-3">Channel &amp; Durasi</th>
                <th scope="col" className="px-5 py-3">Sumber</th>
                <th scope="col" className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3"><p className="font-semibold text-slate-900">{v.title}</p><p className="text-xs text-slate-500">{v.topic}</p></td>
                  <td className="px-5 py-3"><Badge tone={SUBJECT_BADGE_TONE[v.subject]}>{v.subject}</Badge></td>
                  <td className="px-5 py-3 text-xs text-slate-600">{v.channel} · {v.duration}</td>
                  <td className="px-5 py-3"><Badge tone={v.isCustom ? "orange" : "slate"}>{v.isCustom ? "Kustom" : "Bawaan"}</Badge></td>
                  <td className="px-5 py-3 text-right">
                    {v.isCustom && (
                      <button type="button" onClick={() => void onDeleteVideo(v.id)} aria-label={`Hapus video ${v.title}`} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
