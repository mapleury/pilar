import Link from "next/link";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { FOOTER_COLUMNS } from "../../../data/landingData";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <BrandLogo />
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Ruang belajar STEM 3D interaktif untuk membantu pelajar Indonesia
              menguasai Matematika, Fisika, Kimia, dan TKA dengan lebih visual.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 md:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  {column.heading}
                </h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition hover:text-[#3B5BDB]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/70 pt-6 text-xs text-slate-500">
          © 2026 Pilar · Ruang Belajar STEM 3D.
        </div>
      </div>
    </footer>
  );
}
