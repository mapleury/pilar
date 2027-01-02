"use client";

import { useEffect, useState } from "react";
import { analyticsService } from "../../../services/analyticsService";
import {
  METRICS_UPDATED_EVENT,
  missionService,
} from "../../../services/missionService";
import type { HistoryEntry } from "../../../types/analytics";
import {
  calculateOverallStats,
  calculateSubjectMastery,
  detectWeakTopics,
} from "../../../utils/analyticsCalculations";
import { calculateGamificationStats } from "../../../utils/gamificationCalculations";
import { useAuth } from "../../auth/context/AuthContext";

export function useDashboardMetrics() {
  const { user } = useAuth();
  const userKey = user?.id ?? "guest";
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [completedMissions, setCompletedMissions] = useState(0);

  useEffect(() => {
    let active = true;
    const load = () => {
      Promise.all([
        analyticsService.getLearningHistory(userKey),
        missionService.getMissions(userKey),
      ]).then(([entries, missions]) => {
        if (!active) return;
        setHistory(entries);
        setCompletedMissions(missions.filter((m) => m.completed).length);
      });
    };

    load();
    window.addEventListener(METRICS_UPDATED_EVENT, load);
    return () => {
      active = false;
      window.removeEventListener(METRICS_UPDATED_EVENT, load);
    };
  }, [userKey]);

  const overall = calculateOverallStats(history);
  const subjectMastery = calculateSubjectMastery(history);
  const weakTopics = detectWeakTopics(history);
  const gamification = calculateGamificationStats(history, completedMissions);

  return { overall, subjectMastery, weakTopics, gamification };
}
