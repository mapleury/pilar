"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { FadeInView } from "../../../components/ui/MotionPrimitives";
import { HeroGeometryCube } from "../../../components/illustrations/HeroGeometryCube";
import { HeroMolecule } from "../../../components/illustrations/HeroMolecule";
import { HERO_STATS, HERO_SUBJECT_PREVIEWS } from "../../../data/landingData";
import type { HeroSubjectKey } from "../../../types/landing";

const SUBJECT_KEYS: HeroSubjectKey[] = ["Matematika", "Fisika", "Kimia"];

export function HeroSection() {
  const [selectedSubject, setSelectedSubject] = useState<HeroSubjectKey>("Matematika");
  const preview = HERO_SUBJECT_PREVIEWS[selectedSubject];

  return (
    <section
      id="tentang"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-12 pt-10 sm:px-6 lg:pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <FadeInView className="space-y-6 lg:col-span-7">
          <Badge tone="blue">EKSPLORASI STEM 3D</Badge>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Kuasai Matematika, Fisika &amp; Kimia dalam{" "}
            <span className="text-[#3B5BDB]">Ruang Belajar 3D</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            Belajar konsep STEM SMA/SMK lewat model 3D yang bisa diputar,
            simulasi langsung, dan latihan terstruktur sesuai kisi-kisi TKA.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/daftar"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#3B5BDB] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2F4AC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
            >
              Jelajahi Sekarang
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dasbor"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Buka Lab 3D
            </Link>
          </div>

          <ul aria-label="Ringkasan Pilar" className="flex flex-wrap gap-2 pt-2">
            {HERO_STATS.map((stat) => (
              <li
                key={stat.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs"
              >
                <span className="font-bold text-[#3B5BDB]">{stat.value}</span>
                <span className="text-slate-600">{stat.label}</span>
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.12} className="lg:col-span-5">
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Pilih mata pelajaran">
              {SUBJECT_KEYS.map((key) => {
                const active = key === selectedSubject;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSubject(key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#3B5BDB] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>

            <div className="my-5 flex items-center justify-around">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <HeroGeometryCube className="h-36 w-36 sm:h-40 sm:w-40" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <HeroMolecule className="h-28 w-28 sm:h-32 sm:w-32" />
              </motion.div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">{preview.topic}</p>
                <span className="text-xs font-semibold text-[#F97316]">{preview.metric}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {preview.summary}
              </p>
            </div>
          </GlassCard>
        </FadeInView>
      </div>
    </section>
  );
}
