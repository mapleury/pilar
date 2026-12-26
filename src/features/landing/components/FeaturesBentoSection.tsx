"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, PlayCircle, Search } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { ProductivityTree } from "../../../components/illustrations/ProductivityTree";
import {
  FORMULA_PREVIEWS,
  MONTHLY_STUDY_DATA,
  SUBJECT_PROGRESS,
  WEEKLY_STUDY_DATA,
} from "../../../data/landingData";

type ChartPeriod = "week" | "month";

export function FeaturesBentoSection() {
  const [expandedSubject, setExpandedSubject] = useState<string>("Matematika");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<ChartPeriod>("week");
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  const normalized = query.trim().toLowerCase();
  const filteredFormulas = FORMULA_PREVIEWS.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.formula.toLowerCase().includes(normalized)
  );

  const chartData = period === "week" ? WEEKLY_STUDY_DATA : MONTHLY_STUDY_DATA;
  const totalLabel = period === "week" ? "2 jam 45 menit" : "13 jam 15 menit";

  return (
    <section id="fitur" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
          02 / FITUR
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Fitur Utama
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Dunia 3D Mapel</h3>
              <p className="text-xs text-slate-500">Klik mata pelajaran untuk lihat bab utama</p>
            </div>
            <Badge tone="blue">3 Mapel</Badge>
          </div>
          <div className="space-y-3">
            {SUBJECT_PROGRESS.map((subject) => {
              const isOpen = expandedSubject === subject.name;
              return (
                <div key={subject.name} className="rounded-2xl border border-slate-200/80 bg-white/80 p-3.5">
                  <button
                    type="button"
                    onClick={() => setExpandedSubject(isOpen ? "" : subject.name)}
                    aria-expanded={isOpen}
                    className="w-full space-y-2 text-left"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-900">{subject.name}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                        {subject.progress}%
                        <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${subject.barClass}`} style={{ width: `${subject.progress}%` }} />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {subject.chapters.map((chapter) => (
                          <span key={chapter} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                            {chapter}
                          </span>
                        ))}
                      </div>
                      <Link href="/dasbor" className="text-xs font-semibold text-[#3B5BDB] hover:underline">
                        Buka Modul →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Bank Rumus &amp; Video</h3>
              <p className="text-xs text-slate-500">Cari rumus cepat lengkap dengan video ringkas</p>
            </div>
            <Badge tone="orange">{filteredFormulas.length} hasil</Badge>
          </div>
          <label htmlFor="formula-search" className="sr-only">Cari rumus atau materi</label>
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="formula-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari parabola, dimensi tiga, VSEPR, Newton..."
              className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/90 py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
            />
          </div>
          {filteredFormulas.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
              Tidak ada rumus yang cocok dengan &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="max-h-60 space-y-2 overflow-y-auto pr-1">
              {filteredFormulas.map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white px-4 py-2.5">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="font-mono text-xs text-[#3B5BDB]">{item.formula}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <PlayCircle className="h-4 w-4 text-[#F97316]" />
                    {item.duration}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center justify-between">
                <Badge tone="emerald">Pohon Produktivitas &amp; Analitik</Badge>
                <div className="inline-flex rounded-full border border-slate-200/80 bg-slate-50 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setPeriod("week")}
                    className={`rounded-full px-3 py-1 font-semibold transition ${period === "week" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                  >
                    Minggu Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriod("month")}
                    className={`rounded-full px-3 py-1 font-semibold transition ${period === "month" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                  >
                    Bulan Ini
                  </button>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{totalLabel}</h3>
              <p className="text-sm text-slate-600">
                Arahkan kursor atau fokus ke batang grafik untuk melihat durasi belajar harian.
              </p>
              <ProductivityTree className="h-24 w-24" />
            </div>

            <div className="md:col-span-7">
              <div className="flex h-48 items-end justify-between gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-5">
                {chartData.map((item, idx) => {
                  const isFocused = activeBarIndex === idx;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onMouseEnter={() => setActiveBarIndex(idx)}
                      onMouseLeave={() => setActiveBarIndex(null)}
                      onFocus={() => setActiveBarIndex(idx)}
                      onBlur={() => setActiveBarIndex(null)}
                      className="relative flex flex-1 flex-col items-center gap-2 focus:outline-none"
                    >
                      {isFocused && (
                        <span className="absolute -top-7 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                          {item.minutes} mnt
                        </span>
                      )}
                      <div className="flex h-28 w-full items-end justify-center">
                        <div
                          className={`w-full max-w-[36px] rounded-t-xl transition-all ${item.isToday ? "bg-[#F97316]" : "bg-[#3B5BDB]/85"} ${isFocused ? "brightness-110" : ""}`}
                          style={{ height: `${item.heightPercent}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600">{item.day}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
