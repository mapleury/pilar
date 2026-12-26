"use client";

import { Check } from "lucide-react";
import { useDailyMissions } from "../hooks/useDailyMissions";
import { MetricWidgetCard } from "./MetricWidgetCard";

export function DailyMissionsCard() {
  const { missions, completedCount, toggleMission } = useDailyMissions();

  return (
    <MetricWidgetCard
      title="Misi harian"
      meta={`${completedCount}/${missions.length} selesai`}
    >
      <ul className="space-y-2.5 text-sm">
        {missions.map((mission) => (
          <li key={mission.id}>
            <button
              type="button"
              onClick={() => toggleMission(mission.id)}
              aria-pressed={mission.completed}
              className="flex w-full items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  mission.completed
                    ? "border-[#3B5BDB] bg-[#3B5BDB] text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {mission.completed && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
              <span
                className={
                  mission.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-700"
                }
              >
                {mission.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </MetricWidgetCard>
  );
}
