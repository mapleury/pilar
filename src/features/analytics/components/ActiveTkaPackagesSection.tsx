import Link from "next/link";
import { ClipboardCheck, Clock } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { AdminQuizPackage } from "../../../types/admin";

interface ActiveTkaPackagesSectionProps {
  packages: AdminQuizPackage[];
}

export function ActiveTkaPackagesSection({
  packages,
}: ActiveTkaPackagesSectionProps) {
  if (packages.length === 0) return null;

  return (
    <section aria-label="Paket simulasi TKA aktif dari admin" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-[#0F172A]">
          Paket Kuis &amp; Simulasi TKA Aktif
        </h2>
        <span className="text-xs font-medium text-[#64748B]">
          Dipublikasikan oleh Admin Pilar
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => (
          <article key={pkg.id}>
            <GlassCard className="flex h-full flex-col justify-between p-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={SUBJECT_BADGE_TONE[pkg.subject]}>
                    {pkg.subject}
                  </Badge>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {pkg.difficulty}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-snug text-[#0F172A]">
                  {pkg.title}
                </h3>
                <p className="inline-flex items-center gap-3 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <ClipboardCheck className="h-3.5 w-3.5 text-[#3B5BDB]" />
                    {pkg.questionCount} soal
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#F97316]" />
                    {pkg.durationMinutes} mnt
                  </span>
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <Link
                  href="/dasbor#practice"
                  className="text-xs font-semibold text-[#3B5BDB] hover:underline"
                >
                  Mulai Latihan →
                </Link>
              </div>
            </GlassCard>
          </article>
        ))}
      </div>
    </section>
  );
}
