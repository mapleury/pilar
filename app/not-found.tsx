import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="pilar-surface flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-extrabold tracking-tight text-[#3B5BDB] sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-[#64748B]">
        Alamat yang kamu tuju tidak tersedia atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#3B5BDB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2F4AC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>
    </main>
  );
}
