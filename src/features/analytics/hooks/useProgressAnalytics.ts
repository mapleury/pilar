"use client";

import { useEffect, useState } from "react";
import { adminService } from "../../../services/adminService";
import { analyticsService } from "../../../services/analyticsService";
import { METRICS_UPDATED_EVENT } from "../../../services/missionService";
import type { AdminQuizPackage } from "../../../types/admin";
import type { HistoryEntry } from "../../../types/analytics";
import type { SubjectFilter } from "../../../types/resources";
import {
  calculateOverallStats,
  calculateSubjectMastery,
  detectWeakTopics,
} from "../../../utils/analyticsCalculations";
import { useAuth } from "../../auth/context/AuthContext";

export function useProgressAnalytics() {
  const { user } = useAuth();
  const userKey = user?.id ?? "guest";
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [activeQuizzes, setActiveQuizzes] = useState<AdminQuizPackage[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>("Semua");

  useEffect(() => {
    let active = true;
    const load = () => {
      Promise.all([
        analyticsService.getLearningHistory(userKey),
        adminService.getQuizPackages(),
      ]).then(([entries, quizzes]) => {
        if (!active) return;
        setHistory(entries);
        setActiveQuizzes(quizzes.filter((q) => q.status === "Aktif"));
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
  const filteredHistory =
    selectedSubject === "Semua"
      ? history
      : history.filter((item) => item.subject === selectedSubject);

  return {
    overall,
    subjectMastery,
    weakTopics,
    activeQuizzes,
    filteredHistory,
    selectedSubject,
    setSelectedSubject,
  };
}
