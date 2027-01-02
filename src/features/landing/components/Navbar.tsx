"use client";

import { useEffect, useState } from "react";
import GlassButton from "../../../../components/ui/glass-button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LogOut, Menu, Settings, X } from "lucide-react";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { useAuth } from "../../auth/context/AuthContext";

const LINKS = [
  { id: "tentang", label: "Cara Belajar" },
  { id: "keunggulan", label: "Visi & Materi" },
  { id: "fitur", label: "Testimoni" },
];

/* Scroll to the point where a section has finished animating, so everything is on screen at once. */
function showSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const vh = window.innerHeight;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = (node: Element) => node.getBoundingClientRect().top + window.scrollY;
  const board = el.querySelector("[data-board]");
  let y = top(el);
  if (!calm && board) y = top(board) - vh * 0.22;
  else if (!calm) y += (el.offsetHeight - vh) * (id === "tentang" ? 0.95 : 0.685);
  window.scrollTo({ top: y, behavior: calm ? "auto" : "smooth" });
  return true;
}

/** Tracks the section in view and makes every "#section" link (navbar and footer) land fully. */
function useSections() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setActive([...LINKS].reverse().find((l) => (document.getElementById(l.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4)?.id ?? "");
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest("a")?.getAttribute("href") ?? "";
      const id = href.split("#")[1];
      if (id && LINKS.some((l) => l.id === id) && showSection(id)) e.preventDefault();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return active;
}

export function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const activeSection = useSections();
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

        <ul className="hidden items-center gap-2 text-sm font-medium md:flex">
          {LINKS.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`rounded-full px-4 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    isActive
                      ? "bg-slate-100 font-semibold text-[#3B5BDB]"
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
              <GlassButton size="sm" className="kuis-glass" contentClassName="font-bold" onClick={() => router.push("/daftar")}>Daftar →</GlassButton>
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
            {LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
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
                Daftar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
