"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Atom,
  Award,
  BarChart3,
  BookOpen,
  Box,
  Calculator,
  ClipboardCheck,
  FlaskConical,
  Gamepad2,
  Home,
  LogOut,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/BrandLogo";
import { useAuth } from "@/src/features/auth/context/AuthContext";

interface NavItem {
  id: string;
  label: string;
  soon?: boolean;
}

const NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
  { title: "", items: [{ id: "home", label: "Beranda" }] },
  {
    title: "Belajar",
    items: [
      { id: "subject/math", label: "Matematika" },
      { id: "subject/physics", label: "Fisika" },
      { id: "subject/chemistry", label: "Kimia" },
      { id: "lab/math", label: "Lab 3D" },
      { id: "library", label: "Rumus & video" },
    ],
  },
  {
    title: "Latihan",
    items: [
      { id: "practice", label: "Kuis & TKA" },
      { id: "games", label: "Game", soon: true },
    ],
  },
  {
    title: "Progres",
    items: [
      { id: "stats", label: "Statistik" },
      { id: "rewards", label: "Hadiah" },
    ],
  },
  {
    title: "Lainnya",
    items: [
      { id: "community", label: "Komunitas" },
      { id: "admin", label: "Admin", soon: true },
      { id: "settings", label: "Pengaturan" },
    ],
  },
];

const NAV_ICONS: Record<string, ReactNode> = {
  home: <Home className="h-4 w-4 shrink-0" />,
  "subject/math": <Calculator className="h-4 w-4 shrink-0" />,
  "subject/physics": <Atom className="h-4 w-4 shrink-0" />,
  "subject/chemistry": <FlaskConical className="h-4 w-4 shrink-0" />,
  "lab/math": <Box className="h-4 w-4 shrink-0" />,
  library: <BookOpen className="h-4 w-4 shrink-0" />,
  practice: <ClipboardCheck className="h-4 w-4 shrink-0" />,
  games: <Gamepad2 className="h-4 w-4 shrink-0" />,
  stats: <BarChart3 className="h-4 w-4 shrink-0" />,
  rewards: <Award className="h-4 w-4 shrink-0" />,
  community: <Users className="h-4 w-4 shrink-0" />,
  admin: <ShieldCheck className="h-4 w-4 shrink-0" />,
  settings: <Settings className="h-4 w-4 shrink-0" />,
};

export function Shell({
  route,
  go,
  children,
}: {
  route: string;
  go: (r: string) => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const isActive = (id: string) => {
    if (pathname === "/pengaturan") return id === "settings";
    if (pathname === "/rumus-video") return id === "library";
    if (pathname === "/komunitas") return id === "community";
    if (pathname === "/riwayat") return id === "stats";
    return pathname === "/dasbor" && route === id;
  };

  const handleNav = (id: string) => {
    setOpen(false);
    if (id === "settings") {
      router.push("/pengaturan");
      return;
    }
    if (id === "library") {
      router.push("/rumus-video");
      return;
    }
    if (id === "community") {
      router.push("/komunitas");
      return;
    }
    if (id === "stats") {
      router.push("/riwayat");
      return;
    }
    if (pathname !== "/dasbor") {
      router.push(id === "home" ? "/dasbor" : `/dasbor#${id}`);
      return;
    }
    go(id);
  };

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    router.push("/masuk");
  };

  const menu = (
    <nav aria-label="Menu utama" className="space-y-3.5">
      {NAV_GROUPS.map((group) => (
        <div key={group.title || "root"} className="space-y-0.5">
          {group.title && (
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {group.title}
            </p>
          )}
          {group.items.map((item) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  active
                    ? "bg-[#3B5BDB] text-white shadow-sm shadow-[#3B5BDB]/20"
                    : "text-slate-700 hover:bg-slate-100/90 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  {NAV_ICONS[item.id]}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.soon && !active && (
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                    Segera
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}

      {user && (
        <div className="border-t border-slate-200/80 pt-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Keluar
          </button>
        </div>
      )}
    </nav>
  );

  return (
    <>
      <aside
        data-tour="nav"
        className="fixed bottom-4 left-4 top-4 z-30 hidden w-60 overflow-y-auto rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-sm shadow-slate-900/[0.04] lg:block"
      >
        <button type="button" onClick={() => handleNav("home")} className="mb-4 px-2">
          <BrandLogo size="sm" />
        </button>
        {menu}
      </aside>
      <header
        data-tour="nav"
        className="sticky top-3 z-30 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-sm lg:hidden"
      >
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => handleNav("home")}>
            <BrandLogo size="sm" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700"
          >
            {open ? "Tutup" : "Menu"}
          </button>
        </div>
        {open && <div className="mt-3 max-h-[70vh] overflow-y-auto">{menu}</div>}
      </header>
      <div className="lg:pl-[17rem]">{children}</div>
    </>
  );
}
