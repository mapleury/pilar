"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { LogOut } from "lucide-react";

export function LogoutModal({ open, onCancel, onConfirm }: { open: boolean; onCancel: () => void; onConfirm: () => void }) {
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onCancel]);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={onCancel}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="logout-title" onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-rose-600"><LogOut className="h-5 w-5" /></span>
        <h2 id="logout-title" className="mt-3 text-lg font-bold text-slate-900">Keluar dari akun?</h2>
        <p className="mt-1 text-sm text-slate-500">Kamu perlu masuk lagi untuk melanjutkan.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-sm font-semibold">
          <button type="button" autoFocus onClick={onCancel} className="rounded-full border border-slate-200 py-2.5 text-slate-700 hover:bg-slate-50">Batal</button>
          <button type="button" onClick={onConfirm} className="rounded-full bg-rose-600 py-2.5 text-white hover:bg-rose-700">Ya, keluar</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
