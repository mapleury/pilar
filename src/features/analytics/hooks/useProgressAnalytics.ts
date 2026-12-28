"use client";

import { useEffect, useState } from "react";
import { analyticsService } from "../../../services/analyticsService";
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
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>("Semua");

  useEffect(() => {
    let active = true;
    analyticsService.getLearningHistory(userKey).then((entries) => {
      if (active) setHistory(entries);
    });
    return () => {
      active = false;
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
    filteredHistory,
    selectedSubject,
    setSelectedSubject,
  };
}
