"use client";

import { useState } from "react";
import logo from "@/assets/logo-pilar.svg";

const nav: [string, [string, string][]][] = [
  ["", [["home", "Beranda"]]],
  ["Belajar", [["subject/math", "Matematika"], ["subject/physics", "Fisika"], ["subject/chemistry", "Kimia"], ["lab/math", "Lab 3D"], ["library", "Rumus & video"]]],
  ["Latihan", [["practice", "Kuis & TKA"], ["games", "Game"]]],
  ["Progres", [["stats", "Statistik"], ["rewards", "Hadiah"]]],
  ["Lainnya", [["community", "Komunitas"], ["admin", "Admin"], ["settings", "Pengaturan"]]],
];

export function Shell({ route, go, children }: { route: string; go: (r: string) => void; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const brand = <span className="flex items-center gap-2 font-semibold"><img src={logo.src} alt="" className="h-8 w-auto" />Pilar</span>;
  const menu = (
    <nav aria-label="Menu utama" className="space-y-3">
      {nav.map(([group, items]) => (
        <div key={group}>
          {group && <p className="px-3 pb-1 text-xs text-muted">{group}</p>}
          {items.map(([r, label]) => (
            <button key={r} onClick={() => { setOpen(false); go(r); }} aria-current={route === r ? "page" : undefined}
              className={`block w-full rounded-xl px-3 py-1.5 text-left text-sm transition-all ${route === r ? "bg-accent text-white" : "hover:translate-x-0.5 hover:bg-soft"}`}>{label}</button>
          ))}
        </div>
      ))}
    </nav>
  );
  return (
    <>
      <aside data-tour="nav" className="fixed bottom-4 left-4 top-4 z-30 hidden w-56 overflow-y-auto rounded-3xl border border-line bg-white p-4 shadow-lg shadow-black/5 lg:block">
        <button onClick={() => go("home")} className="mb-4 px-3">{brand}</button>
        {menu}
      </aside>
      <header data-tour="nav" className="sticky top-3 z-30 mx-3 rounded-2xl border border-line bg-white p-3 shadow-lg shadow-black/5 lg:hidden">
        <div className="flex items-center justify-between">
          <button onClick={() => go("home")}>{brand}</button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full border border-line px-4 py-1.5 text-sm">{open ? "Tutup" : "Menu"}</button>
        </div>
        {open && <div className="mt-3 max-h-[70vh] overflow-y-auto">{menu}</div>}
      </header>
      <div className="lg:pl-64">{children}</div>
    </>
  );
}
