"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { PixelWave } from "../../../../components/dashboard/PixelWave";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { FOOTER_COLUMNS } from "../../../data/landingData";

export function Footer() {
  const calm = !!useReducedMotion();
  return (
    <footer className="bg-white px-3 pb-3 pt-20 sm:pt-32">
      {/* slanted orange field with the same waving pixels as the "Buka Lab!" hover */}
      <div className="relative overflow-hidden rounded-3xl px-3 pb-6 pt-32 sm:px-8 sm:pt-44" style={{ clipPath: "polygon(4% 0, 100% 22%, 100% 100%, 0 100%, 0 26%)", background: "linear-gradient(to top,#FF9962 40%,#FFB489)" }}>
        <PixelWave calm={calm} />
        <div className="relative mx-auto max-w-7xl rounded-3xl bg-white p-6 sm:p-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)_auto]">
            <div><BrandLogo /></div>
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.heading}>
                <h3 className="font-semibold text-slate-900">{c.heading}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {c.links.map((l) => <li key={l.label}><Link href={l.href} className="hover:text-[#3B5BDB]">{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
            <Link href="/daftar" className="h-fit rounded-xl border border-slate-900 px-8 py-3 text-center font-medium transition hover:bg-slate-900 hover:text-white">Daftar</Link>
          </div>
          <p className="mt-14 text-sm text-slate-500">© 2027 Pilar · Eksplorasi STEM</p>
        </div>
      </div>
    </footer>
  );
}
