"use client";

import { subjectById, type SubjectId } from "@/lib/data";
import { groups } from "@/lib/groups";

export interface Stats { visited: Set<string>; best: Partial<Record<SubjectId, { score: number; total: number }>> }
type Go = (r: string) => void;

export const Bar = ({ v }: { v: number }) => <div className="h-2 overflow-hidden rounded-full bg-soft"><div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${v}%` }} /></div>;

const percent = (ids: SubjectId[], s: Stats) => {
  const total = ids.reduce((n, id) => n + subjectById(id).topics.length + 1, 0);
  const done = ids.reduce((n, id) => n + [...s.visited].filter((k) => k.startsWith(`${id}-`)).length + (s.best[id] ? 1 : 0), 0);
  return Math.round((done / total) * 100);
};
const bestOf = (ids: SubjectId[], s: Stats) => {
  const all = ids.flatMap((id) => (s.best[id] ? [Math.round((s.best[id]!.score / s.best[id]!.total) * 100)] : []));
  return all.length ? `${Math.max(...all)}%` : "Belum ada";
};

export function Subjects({ stats, go }: { stats: Stats; go: Go }) {
  return (
    <div data-tour="subjects" className="grid gap-4 md:grid-cols-3">
      {groups.map((g) => (
        <button key={g.id} onClick={() => go(`subject/${g.id}`)} className="card group text-left">
          <span className="text-xl font-semibold">{g.title}</span>
          <span className="mb-2 mt-3 flex justify-between text-sm text-muted"><span>Progres</span><span>{percent(g.subjects, stats)}%</span></span>
          <Bar v={percent(g.subjects, stats)} />
          <span className="mt-3 block text-sm">Skor kuis terbaik: <b>{bestOf(g.subjects, stats)}</b></span>
          <span className="mt-2 block space-y-1 text-xs text-muted transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
            {g.subjects.map((id) => <span key={id} className="flex justify-between"><span>{subjectById(id).title}</span><span>{percent([id], stats)}%, kuis {bestOf([id], stats)}</span></span>)}
          </span>
        </button>
      ))}
    </div>
  );
}

/* Visual-only widgets with sample numbers. Replace `sample` when the features are built. */
const sample = {
  streak: [1, 1, 1, 1, 0, 0, 0], xp: 340, next: 500,
  missions: [["Selesaikan 1 kuis", true], ["Buka 2 lab 3D", false], ["Belajar 20 menit", false]] as const,
  topics: [["Fungsi Kuadrat", 82], ["Kinematika", 64], ["Kimia", 45]] as const,
};

const Card = ({ title, children, demo = true, wide = false }: { title: string; children: React.ReactNode; demo?: boolean; wide?: boolean }) => (
  <section className={`card ${wide ? "sm:col-span-2" : ""}`}>
    <h2 className="mb-3 flex justify-between gap-2 text-sm font-semibold">{title}{demo && <span className="font-normal text-muted">Contoh</span>}</h2>
    {children}
  </section>
);
const Rows = ({ items }: { items: readonly (readonly [string, number])[] }) => <div className="space-y-2 text-sm">{items.map(([t, v]) => <div key={t}><p className="mb-1 flex justify-between"><span>{t}</span><span className="text-muted">{v}%</span></p><Bar v={v} /></div>)}</div>;
const Big = ({ n, note }: { n: string; note: string }) => <><p className="text-4xl font-semibold">{n}</p><p className="mt-1 text-sm text-muted">{note}</p></>;
const Chips = ({ items }: { items: string[] }) => <div className="flex flex-wrap gap-2">{items.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</span>)}</div>;
const Link = ({ go, to, children }: { go: Go; to: string; children: React.ReactNode }) => <button onClick={() => go(to)} className="btn-primary mt-3 rounded-full px-4 py-2 text-sm">{children}</button>;

export function widgets(go: Go) {
  return {
    practice: <section data-tour="practice" className="card"><h2 className="mb-2 text-sm font-semibold">Latihan</h2><p className="text-sm text-muted">Kuis per materi, dengan tingkat kesulitan pilihanmu.</p><Link go={go} to="practice">Mulai latihan</Link></section>,
    streak: <Card title="Streak harian"><Big n="4 hari" note="Belajar hari ini untuk menjaganya." /><div className="mt-3 flex gap-1">{sample.streak.map((d, i) => <span key={i} className={`h-6 flex-1 rounded-md ${d ? "bg-sun" : "bg-soft"}`} />)}</div></Card>,
    xp: <Card title="XP dan pencapaian"><Big n={`${sample.xp} XP`} note={`${sample.next - sample.xp} XP lagi ke level 4`} /><div className="my-3"><Bar v={(sample.xp / sample.next) * 100} /></div><Chips items={["Kuis pertama", "3 hari beruntun"]} /></Card>,
    missions: <Card title="Misi harian"><ul className="space-y-2 text-sm">{sample.missions.map(([t, d]) => <li key={t} className="flex gap-2"><span className={`h-5 w-5 rounded-full border text-center text-xs leading-5 ${d ? "border-accent bg-accent text-white" : "border-line"}`}>{d ? "✓" : ""}</span>{t}</li>)}</ul></Card>,
    tree: <Card title="Pohon produktivitas"><svg viewBox="0 0 120 90" className="mx-auto h-28" role="img" aria-label="Pohon tahap 3"><ellipse cx="60" cy="84" rx="36" ry="5" fill="#E5E7EB" /><rect x="55" y="48" width="10" height="36" rx="4" fill="#A66A45" /><circle cx="42" cy="44" r="20" fill="#3F9E6A" /><circle cx="78" cy="44" r="20" fill="#3F9E6A" /><circle cx="60" cy="28" r="24" fill="#55B87F" /><circle cx="70" cy="30" r="4" fill="#FC9F6E" /></svg><p className="text-center text-sm text-muted">Tahap 3 dari 8</p></Card>,
    accuracy: <Card title="Akurasi"><Big n="72%" note="Dari 58 jawaban" /></Card>,
    time: <Card title="Waktu belajar"><Big n="3j 20m" note="Minggu ini" /></Card>,
    topics: <Card title="Performa per topik" wide><Rows items={sample.topics} /></Card>,
    next: <Card title="Rekomendasi" wide><p className="text-sm">Ulangi materi Kimia, akurasimu masih 45%.</p><Link go={go} to="subject/chemistry">Buka Kimia</Link></Card>,
    videos: <Card title="Video belajar" demo={false}><p className="text-sm text-muted">Segera hadir.</p><Link go={go} to="library">Lihat pustaka</Link></Card>,
    games: <Card title="Belajar lewat game" demo={false}><p className="text-sm text-muted">Segera hadir.</p><Link go={go} to="games">Lihat game</Link></Card>,
    rewards: <Card title="Hadiah" wide><Chips items={["Tema pulau (500 XP)", "Lencana Fisika (800 XP)", "Pohon sakura (1200 XP)"]} /></Card>,
  };
}
