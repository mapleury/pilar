"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_MISSIONS,
  missionService,
  type DailyMission,
} from "../../../services/missionService";
import { useAuth } from "../../auth/context/AuthContext";

export function useDailyMissions() {
  const { user } = useAuth();
  const userKey = user?.id ?? "guest";
  const [missions, setMissions] = useState<DailyMission[]>(DEFAULT_MISSIONS);

  useEffect(() => {
    let active = true;
    missionService.getMissions(userKey).then((saved) => {
      if (active) setMissions(saved);
    });
    return () => {
      active = false;
    };
  }, [userKey]);

  const toggleMission = (id: string) => {
    setMissions((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      );
      void missionService.saveMissions(userKey, next);
      return next;
    });
  };

  const completedCount = missions.filter((m) => m.completed).length;

  return { missions, completedCount, toggleMission };
}
