import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { GlassCard } from "../../../components/ui/GlassCard";

export function AdminAccessNotice() {
  return (
    <GlassCard className="mx-auto max-w-lg rounded-3xl p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F97316]/10 text-[#F97316]">
        <ShieldAlert className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900">
        Halaman ini khusus untuk Admin Pilar.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Akunmu saat ini terdaftar sebagai Pelajar. Untuk mencoba panel kelola kelas saat demo, masuk menggunakan akun{" "}
        <span className="font-semibold text-slate-800">admin@pilar.id</span>.
      </p>
      <div className="mt-6">
        <Link
          href="/dasbor"
          className="inline-flex items-center gap-2 rounded-full bg-[#3B5BDB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2F4AC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Dasbor
        </Link>
      </div>
    </GlassCard>
  );
}
