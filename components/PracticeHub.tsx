"use client";

import { ArrowRight, Timer } from "lucide-react";
import { subjectById, type SubjectId } from "@/lib/data";
import { groups } from "@/lib/groups";
import { PageHeader, SparkCard } from "./PageKit";
import GlassButton from "./ui/glass-button";

type Best = Partial<Record<SubjectId, { score: number; total: number }>>;

export function PracticeHub({ best, go }: { best: Best; go: (r: string) => void }) {
  return (
    <div className="space-y-5">
      <PageHeader title="Kuis & Simulasi" sub="Latihan per materi, atau uji dirimu dengan waktu." art="/assets/banner-math.svg" />

      <section className="card flex flex-wrap items-center gap-4 border-[#F97316]/30 bg-gradient-to-r from-orange-50 to-white">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F97316] text-white"><Timer /></span>
        <div className="min-w-0 flex-1 basis-56">
          <h2 className="text-lg font-bold">Simulasi TKA</h2>
          <p className="text-sm text-muted">Berwaktu, tanpa petunjuk, dengan perkiraan skor. Keluar layar akan dicatat.</p>
        </div>
        <GlassButton className="kuis-glass" onClick={() => go("tka")}>Buka simulasi</GlassButton>
      </section>

      {groups.map((g) => (
        <section key={g.id}>
          <h2 className="mb-2 text-base font-bold">{g.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {g.subjects.map((id) => {
              const s = subjectById(id), b = best[id];
              const pct = b ? Math.round((b.score / b.total) * 100) : 0;
              return (
                <SparkCard key={id} onClick={() => go(`quiz/${id}`)} className="!p-4">
                  <span className="flex items-center justify-between font-bold">{s.title}<ArrowRight className="h-4 w-4 text-[#3B5BDB]" /></span>
                  <span className="mt-1 block text-xs text-muted">{s.questions.length} soal. {b ? `Terbaik ${pct}%` : "Belum dicoba"}</span>
                  <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-slate-200"><span className="block h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#FFC4A3]" style={{ width: `${pct}%` }} /></span>
                </SparkCard>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
