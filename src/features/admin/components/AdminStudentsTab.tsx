"use client";

import { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import type { SubjectMastery, WeakTopicItem } from "../../../types/analytics";
import type { SafeUser } from "../../../types/auth";
import { AdminRemedialOverview } from "./AdminRemedialOverview";

interface AdminStudentsTabProps {
  users: SafeUser[];
  classMastery: SubjectMastery[];
  remedialTopics: WeakTopicItem[];
  onDeleteStudent: (email: string) => Promise<void>;
}

export function AdminStudentsTab({
  users,
  classMastery,
  remedialTopics,
  onDeleteStudent,
}: AdminStudentsTabProps) {
  const [query, setQuery] = useState("");
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const filteredUsers = users.filter((u) =>
    `${u.fullName} ${u.email} ${u.profile?.school ?? ""}`
      .toLowerCase()
      .includes(normalized)
  );

  return (
    <section aria-label="Siswa dan analitik remedial" className="space-y-5">
      <AdminRemedialOverview classMastery={classMastery} remedialTopics={remedialTopics} />

      <GlassCard className="overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 p-4">
          <h3 className="text-base font-bold text-slate-900">Daftar Akun Terdaftar</h3>
          <div className="relative w-full sm:w-64">
            <label htmlFor="admin-user-search" className="sr-only">Cari siswa</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input id="admin-user-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari nama, email, sekolah..." className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-[#3B5BDB] focus:bg-white focus:outline-none" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="px-5 py-3">Nama</th>
                <th scope="col" className="px-5 py-3">Email</th>
                <th scope="col" className="px-5 py-3">Kelas &amp; Sekolah</th>
                <th scope="col" className="px-5 py-3">Peran</th>
                <th scope="col" className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70">
                  <td className="break-words px-5 py-3 font-semibold text-slate-900">{u.fullName}</td>
                  <td className="break-all px-5 py-3 text-xs text-slate-600">{u.email}</td>
                  <td className="px-5 py-3 text-xs text-slate-600">
                    {u.profile ? `Kelas ${u.profile.grade} · ${u.profile.school}` : "Belum diatur"}
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={u.role === "admin" ? "orange" : "blue"}>
                      {u.role === "admin" ? "Admin" : "Pelajar"}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {u.role === "student" && (
                      confirmEmail === u.email ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => { setConfirmEmail(null); void onDeleteStudent(u.email); }}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmEmail(null)}
                            className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmEmail(u.email)}
                          aria-label={`Hapus akun ${u.fullName}`}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )
                    )}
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
