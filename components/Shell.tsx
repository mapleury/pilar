"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Folder,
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
import { subjectById } from "@/lib/data";
import { groups } from "@/lib/groups";
import { FlameEdges } from "@/components/ui/FlameEdges";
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

const FOLDER_COLORS: Record<string, string> = { "subject/math": "#3B5BDB", "subject/physics": "#F97316", "subject/chemistry": "#93A7F0" };

/** Topic counts and sub-folders for the subject rows, taken from the lesson data. */
const FOLDERS = Object.fromEntries(
  groups.map((g) => {
    const children = g.subjects.map((id) => ({ id: `learn/${id}`, label: subjectById(id).title, count: subjectById(id).topics.length }));
    return [`subject/${g.id}`, { count: children.reduce((n, c) => n + c.count, 0), children: children.length > 1 ? children : [] }];
  }),
);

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

  const [hovered, setHovered] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>("subject/math");

  const row = (id: string, label: string, icon: ReactNode, count?: number) => {
    const active = isActive(id);
    const href = resolveHref(id);
    const props = {
      "aria-current": active ? ("page" as const) : undefined,
      onPointerEnter: () => setHovered(id),
      onPointerLeave: () => setHovered(null),
      className: `relative isolate flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border px-3 py-2.5 text-left text-sm transition ${
        active ? "border-slate-200 bg-white font-semibold text-slate-900 shadow-sm" : "border-transparent font-medium text-slate-600 hover:bg-white/70"
      }`,
    };
    const inner = (
      <>
        {(active || hovered === id) && <FlameEdges />}
        <span className="relative shrink-0">{icon}</span>
        <span className="relative min-w-0 flex-1 truncate">{label}</span>
        {count !== undefined && <span className="relative text-xs tabular-nums text-slate-500">{count}</span>}
      </>
    );
    return href ? (
      <Link href={href} prefetch onClick={() => { setOpen(false); setPendingId(id); }} {...props}>{inner}</Link>
    ) : (
      <button type="button" onClick={() => handleNav(id)} {...props}>{inner}</button>
    );
  };

  const folderIcon = (color: string) => <Folder className="h-4 w-4" fill={color} color={color} />;

  const menu = (
    <nav aria-label="Menu utama" className="space-y-4">
      {navGroups.map((group) => (
        <div key={group.title || "root"} className="space-y-0.5">
          {group.title && <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wide text-slate-500">{group.title}</p>}
          {group.items.map((item) => {
            const folder = FOLDERS[item.id];
            if (!folder) return <div key={item.id}>{row(item.id, item.label, NAV_ICONS[item.id])}</div>;
            const isOpen = expanded === item.id;
            return (
              <div key={item.id}>
                <div className="flex items-center gap-1">
                  {folder.children.length ? (
                    <button type="button" aria-label={`Buka folder ${item.label}`} aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? null : item.id)} className="grid h-8 w-6 shrink-0 place-items-center text-slate-500">
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
                    </button>
                  ) : (
                    <span className="w-6 shrink-0" />
                  )}
                  {row(item.id, item.label, folderIcon(FOLDER_COLORS[item.id]), folder.count)}
                </div>
                {isOpen && folder.children.length > 0 && (
                  <div className="ml-6 space-y-0.5 border-l border-slate-200 pl-3">
                    {folder.children.map((c) => <div key={c.id}>{row(c.id, c.label, folderIcon("#B4C0EE"), c.count)}</div>)}
                  </div>
                )}
              </div>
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
        className="fixed bottom-4 left-4 top-4 z-30 hidden w-60 overflow-y-auto rounded-3xl border border-slate-200 bg-[#F8F9FB] p-3 shadow-sm shadow-slate-900/[0.04] lg:block"
      >
        <button type="button" onClick={() => handleNav(brandTargetId)} className="mb-4 px-2 text-left">
          {brandHeader}
        </button>
        {menu}
      </aside>
      <header
        data-tour="nav"
        className="sticky top-3 z-30 mx-3 rounded-2xl border border-slate-200 bg-[#F8F9FB] p-3 shadow-sm lg:hidden"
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
        {open && <div className="mt-3 max-h-[70dvh] overflow-y-auto overscroll-contain">{menu}</div>}
      </header>
      <div className="lg:pl-[17rem]">{children}</div>
      <FloatingCalculator />
    </>
  );
}
