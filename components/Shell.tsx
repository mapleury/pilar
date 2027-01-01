"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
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
import { FloatingCalculator } from "@/src/features/calculator/components/FloatingCalculator";

interface NavItem {
  id: string;
  label: string;
  soon?: boolean;
}

const STUDENT_NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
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
      { id: "games", label: "Game" },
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
      { id: "settings", label: "Pengaturan" },
    ],
  },
];

const ADMIN_NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Panel Admin",
    items: [
      { id: "admin", label: "Dasbor Admin" },
      { id: "community", label: "Komunitas" },
      { id: "library", label: "Rumus & Video" },
      { id: "settings", label: "Pengaturan Admin" },
    ],
  },
  {
    title: "Pratinjau Pelajar",
    items: [{ id: "home", label: "Lihat Dasbor Pelajar" }],
  },
];

const PAGE_ROUTES: Record<string, string> = {
  settings: "/pengaturan",
  library: "/rumus-video",
  community: "/komunitas",
  stats: "/riwayat",
  admin: "/admin",
};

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
  const [pendingId, setPendingId] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const navGroups = isAdmin ? ADMIN_NAV_GROUPS : STUDENT_NAV_GROUPS;
  const brandTargetId = isAdmin ? "admin" : "home";

  useEffect(() => {
    setPendingId(null);
  }, [pathname, route]);

  useEffect(() => {
    ["/dasbor", ...Object.values(PAGE_ROUTES)].forEach((href) => {
      router.prefetch(href);
    });
  }, [router]);

  const isActive = (id: string) => {
    if (pendingId) return pendingId === id;
    const mappedPath = PAGE_ROUTES[id];
    if (mappedPath) return pathname === mappedPath;
    return pathname === "/dasbor" && route === id;
  };

  const resolveHref = (id: string): string | null => {
    if (PAGE_ROUTES[id]) return PAGE_ROUTES[id];
    if (pathname !== "/dasbor") {
      return id === "home" ? "/dasbor" : `/dasbor#${id}`;
    }
    return null;
  };

  const handleNav = (id: string) => {
    setOpen(false);
    const targetHref = resolveHref(id);
    if (targetHref) {
      setPendingId(id);
      router.push(targetHref);
      return;
    }
    go(id);
  };

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    router.push("/masuk");
  };

  const brandHeader = (
    <span className="inline-flex items-center gap-2">
      <BrandLogo size="sm" />
      {isAdmin && (
        <span className="rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-2 py-0.5 text-[10px] font-bold text-[#EA580C]">
          Mode Admin
        </span>
      )}
    </span>
  );

  const menu = (
    <nav aria-label="Menu utama" className="space-y-3.5">
      {navGroups.map((group) => (
        <div key={group.title || "root"} className="space-y-0.5">
          {group.title && (
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {group.title}
            </p>
          )}
          {group.items.map((item) => {
            const active = isActive(item.id);
            const href = resolveHref(item.id);
            const itemClass = `flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
              active
                ? "bg-[#3B5BDB] text-white shadow-sm shadow-[#3B5BDB]/20"
                : "text-slate-700 hover:bg-slate-100/90 hover:text-slate-900"
            }`;
            const inner = (
              <>
                <span className="flex items-center gap-2.5 truncate">
                  {NAV_ICONS[item.id]}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.soon && !active && (
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                    Segera
                  </span>
                )}
              </>
            );
            if (href) {
              return (
                <Link
                  key={item.id}
                  href={href}
                  prefetch
                  onClick={() => { setOpen(false); setPendingId(item.id); }}
                  aria-current={active ? "page" : undefined}
                  className={itemClass}
                >
                  {inner}
                </Link>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? "page" : undefined}
                className={itemClass}
              >
                {inner}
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
        <button type="button" onClick={() => handleNav(brandTargetId)} className="mb-4 px-2 text-left">
          {brandHeader}
        </button>
        {menu}
      </aside>
      <header
        data-tour="nav"
        className="sticky top-3 z-30 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-sm lg:hidden"
      >
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => handleNav(brandTargetId)} className="text-left">
            {brandHeader}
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
      <FloatingCalculator />
    </>
  );
}
