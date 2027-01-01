"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LogOut, Menu, Settings, X } from "lucide-react";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { NAV_LINKS } from "../../../data/landingData";
import { useAuth } from "../../auth/context/AuthContext";
import { useActiveSection } from "../hooks/useActiveSection";

const SECTION_IDS = ["tentang", "keunggulan", "fitur"];

export function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    router.push("/masuk");
  };

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Navigasi utama"
        className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/85 px-5 py-3 shadow-sm backdrop-blur-md"
      >
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
        >
          <BrandLogo />
        </Link>

        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.sectionId === activeSection;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`rounded-lg px-2 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    isActive
                      ? "font-semibold text-[#3B5BDB]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Link
                href="/pengaturan"
                aria-label="Pengaturan akun"
                className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <Settings className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                Keluar
              </button>
              <Link
                href={user.role === "admin" ? "/admin" : "/dasbor"}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#3B5BDB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2F4AC2]"
              >
                {user.role === "admin" ? "Panel Admin" : "Dasbor"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/masuk"
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#3B5BDB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2F4AC2]"
              >
                Daftar Gratis
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-md backdrop-blur-md md:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
            <Link
              href={user ? (user.role === "admin" ? "/admin" : "/dasbor") : "/masuk"}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-700"
            >
              {user ? (user.role === "admin" ? "Buka Panel Admin" : "Buka Dasbor") : "Masuk"}
            </Link>
            {!user && (
              <Link
                href="/daftar"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#3B5BDB] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Daftar Gratis
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
