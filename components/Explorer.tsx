"use client";

import { MotionConfig, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { subjectById, subjects, type SubjectId } from "@/lib/data";
import { Quiz } from "./Quiz";
import { StepLearn } from "./StepLearn";
import { Tour } from "./Tour";
import { Workspace } from "./Workspace";
import { firstTopics } from "@/lib/topicState";
import { clearProgress, loadProgress, saveProgress } from "@/lib/storage";
import {
  awardActivity,
  defaultGamification,
  loadGamification,
  saveGamification,
  type GamificationState,
} from "@/lib/gamification";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import { analyticsService } from "@/src/services/analyticsService";

import { Shell } from "./Shell";
import { Other } from "./Pages";
import { Lab } from "./LabPage";
import { PracticeHub } from "./PracticeHub";
import { TkaSim, TKA_KEY } from "./TkaSim";
import { SubjectPage } from "./SubjectPage";
import { DashboardHome } from "./dashboard/DashboardHome";
import { defaultSettings, groups, loadSettings, saveSettings, type GroupId, type Settings } from "@/lib/groups";

export function Explorer() {
  const { user } = useAuth();
  const userKey = user?.id ?? "guest";
  const [route, setRoute] = useState("home");
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [id, setId] = useState<SubjectId>("geometry");
  const [topics, setTopics] = useState<Record<SubjectId, number>>(firstTopics);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [best, setBest] = useState<Partial<Record<SubjectId, { score: number; total: number }>>>({});

  const [last, setLast] = useState<{ subject: SubjectId; topic: number } | undefined>();
  const [gamification, setGamification] = useState<GamificationState>(() => defaultGamification());
  const [hydrated, setHydrated] = useState(false);

  // Restore saved progress per user account after mount.
  useEffect(() => {
    setHydrated(false);
    const saved = loadProgress(userKey);
    if (saved) {
      const valid = (sid: SubjectId, t: number) => subjects.some((x) => x.id === sid && Number.isInteger(t) && t >= 0 && t < x.topics.length);
      setTopics(Object.fromEntries(subjects.map((x) => [x.id, valid(x.id, saved.topics?.[x.id]) ? saved.topics[x.id] : 0])) as Record<SubjectId, number>);
      setVisited(new Set((saved.visited ?? []).filter((k) => { const [sid, t] = [k.slice(0, k.lastIndexOf("-")) as SubjectId, Number(k.slice(k.lastIndexOf("-") + 1))]; return valid(sid, t); })));
      setBest(Object.fromEntries(Object.entries(saved.best ?? {}).filter(([k, v]) => subjects.some((x) => x.id === k) && v && v.total > 0)));
      setLast(saved.last && valid(saved.last.subject, saved.last.topic) ? saved.last : undefined);
      setId(subjects.some((x) => x.id === saved.id) ? saved.id : "geometry");
    } else {
      setTopics(firstTopics());
      setVisited(new Set());
      setBest({});
      setLast(undefined);
      setId("geometry");
    }
    setSettings(loadSettings());
    setGamification(loadGamification());
    setHydrated(true);
  }, [userKey]);

  useEffect(() => {
    if (hydrated) saveProgress({ id, topics, visited: [...visited], best, last }, userKey);
  }, [hydrated, id, topics, visited, best, last, userKey]);

  useEffect(() => {
    if (hydrated) saveGamification(gamification);
  }, [hydrated, gamification]);

  useEffect(() => { if (hydrated) saveSettings(settings); }, [hydrated, settings]);

  // Each page is a URL hash, so the browser back button works.
  useEffect(() => {
    const read = () => { if (sessionStorage.getItem(TKA_KEY) && window.location.hash !== "#tka") { window.location.hash = "tka"; return; } setRoute(window.location.hash.slice(1) || "home"); window.scrollTo({ top: 0 }); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const go = (r: string) => { window.location.hash = r; };

  const [page, a, b, c] = route.split("/");
  const study = page === "learn" || page === "path" || page === "quiz";
  const sid = subjects.find((s) => s.id === (page === "lab" ? b : a))?.id;
  const rawTopic = page === "lab" ? c : b;
  const topic = sid ? (rawTopic !== undefined && subjectById(sid).topics[Number(rawTopic)] ? Number(rawTopic) : topics[sid]) : 0;
  const group: GroupId = groups.find((g) => g.id === a)?.id ?? "math";

  // Opening a lesson or a lab counts as visiting that topic.
  useEffect(() => {
    if (!hydrated || !sid || !["learn", "path", "lab"].includes(page)) return;
    setId(sid);
    setTopics((p) => ({ ...p, [sid]: topic }));
    const key = `${sid}-${topic}`;
    const isNew = !visited.has(key);
    const nextVisited = new Set(visited).add(key);
    setVisited(nextVisited);
    setLast({ subject: sid, topic });
    if (isNew || page === "lab") {
      setGamification((g) =>
        awardActivity(g, {
          xp: isNew ? 15 : 5,
          mission: "lab_2",
          badge: nextVisited.size >= 5 ? "explorer_5" : undefined,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, page, sid, topic]);

  const reset = () => {
    if (!window.confirm("Hapus semua progres dan skor kuis yang tersimpan?")) return;
    clearProgress(userKey);
    setTopics(firstTopics());
    setVisited(new Set()); setBest({}); setLast(undefined); setId("geometry");
    setGamification(defaultGamification());
    go("home");
  };

  const onGameResult = (gameId: string, score: number, won: boolean, isDaily = false) => {
    const badgeMap: Record<string, string> = {
      math: "math_wiz",
      physics: "physics_ace",
      molecule: "molecule_master",
      boss: "boss_slayer",
      timed: "timed_runner",
    };
    setGamification((g) =>
      awardActivity(g, {
        xp: won ? 60 : 25,
        mission: "game_1",
        badge: won ? badgeMap[gameId] : undefined,
        highScore: { gameId, score },
        countGame: true,
        dailyBonusClaim: isDaily,
      }),
    );
  };

  const stats = { visited, best };
  const subject = sid && study ? subjectById(sid) : undefined;
  const back = () => go(`subject/${groups.find((g) => g.subjects.includes(subject!.id))!.id}`);
  const setTopic = (t: number) => go(`${page}/${sid}/${t}`);
  const navRoute = page === "subject" ? route : page === "lab" ? "lab/math" : page === "tka" ? "practice" : subject ? `subject/${groups.find((g) => g.subjects.includes(subject.id))!.id}` : page;

  return (
    <MotionConfig reducedMotion={settings.calm ? "always" : "user"}>
      <div className="min-h-screen bg-[#F6F8FC]">
        <Shell route={navRoute} go={go}>
          <motion.main key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6">
            {page === "home" ? <DashboardHome stats={stats} settings={settings} go={go} last={last} gamification={gamification} />
              : page === "subject" ? <SubjectPage group={group} go={go} visited={visited} last={last} />
              : page === "practice" ? <PracticeHub best={best} go={go} />
              : page === "tka" ? <TkaSim userKey={userKey} onExit={() => go("practice")} />
              : page === "lab" ? <Lab group={group} subject={sid} topic={topic} go={go} />
              : subject && page === "path" ? <StepLearn key={`${sid}-${topic}`} subject={subject} topic={topic} onTopic={setTopic} onBack={back} />
              : subject && page === "learn" ? <Workspace subject={subject} topic={topic} onTopic={setTopic} onBack={back} onQuiz={() => go(`quiz/${sid}`)} />
              : subject ? (
                <Quiz key={subject.id} subject={subject} onBack={() => go(`learn/${subject.id}`)}
                  onNext={() => go(`quiz/${subjects[(subjects.findIndex((s) => s.id === subject.id) + 1) % subjects.length].id}`)}
                  onFinish={(score, total) => {
                    setBest((p) => (!p[subject.id] || score / total >= p[subject.id]!.score / p[subject.id]!.total ? { ...p, [subject.id]: { score, total } } : p));
                    setGamification((g) => awardActivity(g, { xp: 40 + score * 5, mission: "quiz_1", badge: "first_quiz" }));
                    void analyticsService.recordQuizSession(userKey, subject.id, score, total);
                  }} />
              ) : <Other page={page} stats={stats} go={go} settings={settings} setSettings={setSettings} reset={reset} gamification={gamification} onGameResult={onGameResult} />}
          </motion.main>
        </Shell>
      </div>
      {hydrated && (page === "home" || page === "learn") && <Tour key={page} id={page} />}
    </MotionConfig>
  );
}
