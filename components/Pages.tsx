"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { subjectById } from "@/lib/data";
import { daysUntil, groups, type GroupId, type Settings } from "@/lib/groups";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import {
  formatTargetDateId,
  getDaysUntilTka,
  profileService,
} from "@/src/services/profileService";
import { SubjectViz } from "./viz";
import { Subjects, widgets, type Stats } from "./Dashboard";
import type { SubjectId } from "@/lib/data";

type Go = (r: string) => void;
const pill = "rounded-full border border-line px-3 py-1.5 text-xs transition hover:border-accent hover:text-accent";
const Title = ({ children }: { children: React.ReactNode }) => <h1 className="mb-5 text-3xl font-semibold tracking-tight">{children}</h1>;

export function Home({ stats, settings, go, last }: { stats: Stats; settings: Settings; go: Go; last?: { subject: SubjectId; topic: number } }) {
  const router = useRouter();
  const { user } = useAuth();
  const [tkaDate, setTkaDate] = useState("");

  useEffect(() => {
    if (!user) {
      setTkaDate("");
      return;
    }
    let active = true;
    profileService.getSettings(user.id).then((saved) => {
      if (active) setTkaDate(saved.tkaTargetDate);
    });
    return () => { active = false; };
  }, [user]);

  const w = widgets(go);
  const resolvedDate = tkaDate || settings.tka;
  const days = resolvedDate ? getDaysUntilTka(resolvedDate) : daysUntil(settings.tka);
  const formattedTarget = formatTargetDateId(resolvedDate);
  const displayName = user?.fullName || settings.name || "Pelajar";
  const profileBadge = user?.profile
    ? `Kelas ${user.profile.grade} • ${user.profile.school}`
    : null;

  return (
    <div className="space-y-5">
      <div className="grid items-stretch gap-4 md:grid-cols-3">
        <section className="card flex flex-col justify-between md:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Halo, {displayName}
              </h1>
              {profileBadge && (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                  {profileBadge}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-500">
              {last
                ? `Lanjutkan materi terakhir: ${subjectById(last.subject).topics[last.topic].title}`
                : "Pilih mata pelajaran di bawah untuk mulai eksplorasi 3D dan latihan."}
            </p>
          </div>
          {last && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => go(`learn/${last.subject}/${last.topic}`)}
                className="btn-primary rounded-full px-5 py-2 text-sm font-semibold"
              >
                Lanjutkan belajar
              </button>
            </div>
          )}
        </section>

        <button
          type="button"
          data-tour="tka"
          onClick={() => router.push("/pengaturan")}
          className="card group flex flex-col justify-between text-left hover:border-[#F97316]/40"
        >
          <div>
            <span className="block text-4xl font-extrabold tracking-tight text-[#F97316]">
              {days === null ? "?" : `H-${days}`}
            </span>
            <span className="mt-1 block text-sm font-medium text-slate-700">
              {days === null ? "Tanggal TKA belum diatur" : "menuju TKA"}
            </span>
            {formattedTarget && (
              <span className="mt-0.5 block text-xs text-slate-500">
                Target: {formattedTarget}
              </span>
            )}
          </div>
          <span className="mt-4 inline-block text-xs font-semibold text-[#3B5BDB] group-hover:underline">
            Ubah di Pengaturan →
          </span>
        </button>
      </div>
      <Subjects stats={stats} go={go} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[w.practice, w.streak, w.xp, w.missions, w.accuracy, w.time, w.topics, w.tree, w.videos, w.games, w.next, w.rewards, ].map((c, i) => <div key={i} className={`grid ${[6, 10, 11].includes(i) ? "sm:col-span-2" : ""}`}>{c}</div>)}
      </div>
    </div>
  );
}

export function SubjectPage({ group, go }: { group: GroupId; go: Go }) {
  const g = groups.find((x) => x.id === group)!;
  return (
    <>
      <Title>{g.title}</Title>
      {g.subjects.map((id) => (
        <section key={id} className="mb-6">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">{subjectById(id).title}</h2><button onClick={() => go(`quiz/${id}`)} className={pill}>Kuis</button></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {subjectById(id).topics.map((t, i) => (
              <article key={t.title} className="card">
                <h3 className="text-sm font-semibold">{t.title}</h3>
                <p className="mb-3 mt-1 text-xs text-muted">{t.summary}</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => go(`path/${id}/${i}`)} className={pill}>Bertahap</button>
                  <button onClick={() => go(`learn/${id}/${i}`)} className={pill}>Materi</button>
                  <button onClick={() => go(`lab/${group}/${id}/${i}`)} className={pill}>Lab 3D</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export function Lab({ group, subject, topic, go }: { group: GroupId; subject?: SubjectId; topic: number; go: Go }) {
  const g = groups.find((x) => x.id === group)!;
  const id = subject && g.subjects.includes(subject) ? subject : g.subjects[0];
  const t = subjectById(id).topics[topic] ? topic : 0;
  return (
    <>
      <Title>Lab 3D</Title>
      <div className="mb-3 flex flex-wrap gap-2">{groups.map((x) => <button key={x.id} onClick={() => go(`lab/${x.id}`)} className={`${pill} ${x.id === group ? "!border-accent text-accent" : ""}`}>{x.title}</button>)}</div>
      <select aria-label="Topik" value={`${id}/${t}`} onChange={(e) => go(`lab/${group}/${e.target.value}`)} className="mb-4 w-full rounded-xl border border-line bg-white p-2 text-sm sm:w-96">
        {g.subjects.flatMap((s) => subjectById(s).topics.map((x, i) => <option key={`${s}/${i}`} value={`${s}/${i}`}>{subjectById(s).title}: {x.title}</option>))}
      </select>
      <SubjectViz subject={id} topic={t} />
      <p className="mt-3 text-sm text-muted">{subjectById(id).topics[t].instructions}</p>
    </>
  );
}

const soon: Record<string, [string, string[]]> = {
  games: ["Game", ["Teka-teki matematika", "Tantangan fisika", "Rakit molekul", "Misi berwaktu", "Boss challenge", "Mini-game harian"]],
  community: ["Komunitas", ["Forum diskusi", "Tanya jawab", "Kelompok belajar", "Tantangan mingguan", "Pencapaian bersama", "Papan peringkat"]],
  admin: ["Admin", ["Kelola siswa", "Kelola konten", "Kelola kuis", "Analitik performa", "Kelola papan peringkat"]],
};
const Soon = ({ items }: { items: string[] }) => <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((t) => <div key={t} className="card"><h2 className="font-semibold">{t}</h2><p className="mt-1 text-sm text-muted">Segera hadir</p></div>)}</div>;

export function Other({ page, stats, go, settings, setSettings, reset }: { page: string; stats: Stats; go: Go; settings: Settings; setSettings: (s: Settings) => void; reset: () => void }) {
  const w = widgets(go);
  const grid = (items: React.ReactNode[]) => <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((c, i) => <div key={i} className="grid">{c}</div>)}</div>;
  if (soon[page]) return <><Title>{soon[page][0]}</Title><Soon items={soon[page][1]} /></>;
  if (page === "stats") return <><Title>Statistik</Title><div className="mb-4"><Subjects stats={stats} go={go} /></div>{grid([w.accuracy, w.time, w.topics, w.next])}</>;
  if (page === "rewards") return <><Title>Hadiah</Title>{grid([w.xp, w.streak, w.missions, w.tree, w.rewards])}</>;
  if (page === "practice") return (
    <><Title>Latihan</Title>
      {grid([...groups.flatMap((g) => g.subjects).map((id) => <button key={id} onClick={() => go(`quiz/${id}`)} className="card text-left font-semibold">Kuis {subjectById(id).title}</button>), <div key="tka" className="card"><h2 className="font-semibold">Simulasi TKA berwaktu</h2><p className="text-sm text-muted">Segera hadir</p></div>])}
    </>
  );
  if (page === "library") return (
    <><Title>Rumus & video</Title><Soon items={["Video belajar"]} />
      <div className="mt-4">{grid(groups.flatMap((g) => g.subjects).flatMap((id) => subjectById(id).topics.map((t) => <div key={`${id}-${t.title}`} className="card"><h2 className="text-sm font-semibold">{t.title}</h2><ul className="mt-2 space-y-1 break-words font-mono text-xs">{t.formulas.map((f) => <li key={f}>{f}</li>)}</ul></div>)))}</div>
    </>
  );
  const input = "mt-1 block w-full rounded-xl border border-line p-2";
  return (
    <><Title>Pengaturan</Title>
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        <div className="card space-y-3 text-sm">
          <h2 className="font-semibold">Profil dan TKA</h2>
          <label className="block">Nama<input className={input} value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} /></label>
          <label className="block">Tanggal TKA<input type="date" className={input} value={settings.tka} onChange={(e) => setSettings({ ...settings, tka: e.target.value })} /></label>
        </div>
        <div className="card space-y-3 text-sm">
          <h2 className="font-semibold">Aksesibilitas</h2>
          <label className="flex gap-2"><input type="checkbox" checked={settings.calm} onChange={(e) => setSettings({ ...settings, calm: e.target.checked })} />Kurangi animasi</label>
          <button onClick={reset} className={pill}>Hapus progres</button>
        </div>
      </div>
      <div className="mt-4 max-w-3xl"><Soon items={["Preferensi belajar", "Pengingat belajar", "Kelola akun"]} /></div>
    </>
  );
}
