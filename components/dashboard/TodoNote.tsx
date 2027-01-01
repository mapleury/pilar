"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, X } from "lucide-react";

type Todo = { id: number; text: string; done: boolean };

/** Paper-note to-do list, saved per user and per day on this device. */
export function TodoNote({ storageKey }: { storageKey: string }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    try { setTodos(JSON.parse(localStorage.getItem(storageKey) ?? "[]")); } catch { setTodos([]); }
  }, [storageKey]);

  const save = (next: Todo[]) => {
    setTodos(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
  };
  const add = () => {
    if (!text.trim()) return;
    save([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };

  return (
    <section className="relative rounded-md border border-[#C3CDF5] bg-[#DBE3FF] p-5 shadow-md">
      {/* torn strip of black tape across the corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-1 h-6 w-20 rotate-[38deg] shadow-sm"
        style={{ background: "linear-gradient(180deg,rgba(45,45,48,.92),rgba(12,12,14,.9) 45%,rgba(38,38,42,.92))", clipPath: "polygon(3% 0,97% 4%,100% 22%,95% 38%,99% 56%,94% 74%,98% 100%,4% 96%,0 80%,5% 62%,1% 44%,6% 26%)" }}
      />
      <h2 className="border-b-2 border-rose-200 pb-2 text-lg font-bold">To-do list</h2>
      <ul className="max-h-48 overflow-y-auto overflow-x-hidden text-sm">
        <AnimatePresence initial={false}>
          {todos.map((t) => (
            <motion.li key={t.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} className="flex h-9 items-center gap-2 border-b border-[#B4C0EE]">
              <button type="button" aria-label={`Tandai ${t.text}`} aria-pressed={t.done} onClick={() => save(todos.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} className={`grid h-4 w-4 shrink-0 place-items-center rounded border-2 border-slate-900 ${t.done ? "bg-slate-900 text-white" : ""}`}>
                {t.done && <Check className="h-3 w-3" strokeWidth={4} />}
              </button>
              <span className={`min-w-0 flex-1 truncate ${t.done ? "text-slate-600 line-through" : ""}`}>{t.text}</span>
              <button type="button" aria-label={`Hapus ${t.text}`} onClick={() => save(todos.filter((x) => x.id !== t.id))} className="text-slate-600 hover:text-rose-600"><X className="h-4 w-4" /></button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="flex h-9 items-center gap-2 border-b border-[#B4C0EE] text-sm">
        <button type="button" aria-label="Tambah tugas" onClick={add}><Plus className="h-4 w-4" strokeWidth={3} /></button>
        <input aria-label="Tugas baru" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Tulis tugas, lalu Enter" className="min-w-0 flex-1 bg-transparent outline-none" />
      </div>
    </section>
  );
}
