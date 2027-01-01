"use client";

import { subjectById, type SubjectId } from "@/lib/data";
import { groups, type GroupId } from "@/lib/groups";
import { PageHeader, Tabs, panel } from "./PageKit";
import { SubjectViz } from "./viz";

export function Lab({ group, subject, topic, go }: { group: GroupId; subject?: SubjectId; topic: number; go: (r: string) => void }) {
  const g = groups.find((x) => x.id === group)!;
  const id = subject && g.subjects.includes(subject) ? subject : g.subjects[0];
  const t = subjectById(id).topics[topic] ? topic : 0;
  const physics = group === "physics";
  return (
    <div className="space-y-3">
      <PageHeader title="Lab 3D" sub="Geser, putar, dan amati apa yang berubah." color={physics ? "#F97316" : "#3B5BDB"} art={physics ? "/assets/banner-physics.svg" : group === "math" ? "/assets/banner-math.svg" : "/assets/banner.svg"} />
      <Tabs label="Mata pelajaran" value={group} items={groups.map((x) => ({ id: x.id, label: x.title }))} onChange={(x) => go(`lab/${x}`)} />
      {g.subjects.length > 1 && <Tabs label="Bab" value={id} items={g.subjects.map((s) => ({ id: s, label: subjectById(s).title }))} onChange={(s) => go(`lab/${group}/${s}/0`)} />}
      <Tabs label="Topik" value={String(t)} items={subjectById(id).topics.map((x, i) => ({ id: String(i), label: x.title }))} onChange={(i) => go(`lab/${group}/${id}/${i}`)} />
      <div className={`${panel} !p-3 sm:!p-4`}><SubjectViz subject={id} topic={t} /></div>
      <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-orange-200 bg-orange-50 px-5 py-3">
        <p className="min-w-0 flex-1 basis-64 text-sm"><b>Coba ini. </b>{subjectById(id).topics[t].instructions}</p>
        <button className="chip" onClick={() => go(`learn/${id}/${t}`)}>Baca materinya</button>
        <button className="chip" onClick={() => go(`quiz/${id}`)}>Kuis</button>
      </div>
    </div>
  );
}
