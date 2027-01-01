"use client";

import { useEffect, useState } from "react";
import { adminService } from "../../../services/adminService";
import { analyticsService } from "../../../services/analyticsService";
import { authService } from "../../../services/authService";
import { learningResourceService } from "../../../services/learningResourceService";
import type {
  AdminQuizPackage,
  AdminTab,
  NewQuizPackageInput,
} from "../../../types/admin";
import type { HistoryEntry } from "../../../types/analytics";
import type { SafeUser } from "../../../types/auth";
import type {
  FormulaItem,
  NewFormulaInput,
  NewVideoInput,
  VideoItem,
} from "../../../types/resources";
import {
  calculateOverallStats,
  calculateSubjectMastery,
  detectWeakTopics,
} from "../../../utils/analyticsCalculations";

const VALID_TABS: AdminTab[] = ["students", "content", "quizzes"];

export function useAdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("students");
  const [users, setUsers] = useState<SafeUser[]>([]);
  const [formulas, setFormulas] = useState<FormulaItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [quizzes, setQuizzes] = useState<AdminQuizPackage[]>([]);
  const [classHistory, setClassHistory] = useState<HistoryEntry[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tabParam = new URLSearchParams(window.location.search).get("tab") as AdminTab | null;
      if (tabParam && VALID_TABS.includes(tabParam)) setActiveTab(tabParam);
    }
    let active = true;
    Promise.all([
      authService.getAllUsers(),
      learningResourceService.getAllFormulas(),
      learningResourceService.getAllVideos(),
      adminService.getQuizPackages(),
      analyticsService.getClassAggregateHistory(),
    ]).then(([u, f, v, q, h]) => {
      if (!active) return;
      setUsers(u);
      setFormulas(f);
      setVideos(v);
      setQuizzes(q);
      setClassHistory(h);
    });
    return () => { active = false; };
  }, []);

  const notify = (msg: string) => {
    setErrorMsg(null);
    setFeedback(msg);
  };

  const removeStudent = async (email: string) => {
    const res = await authService.deleteStudentAccount(email);
    if (!res.success || !res.data) {
      setFeedback(null);
      setErrorMsg(res.error ?? "Gagal menghapus akun siswa.");
      return;
    }
    setUsers(res.data);
    setClassHistory(await analyticsService.getClassAggregateHistory());
    notify(`Akun siswa ${email} berhasil dihapus.`);
  };

  const createFormula = async (input: NewFormulaInput) => {
    setFormulas(await learningResourceService.addCustomFormula(input));
    notify("Rumus baru ditambahkan & langsung tampil di Pustaka Rumus.");
  };

  const removeFormula = async (id: string) => {
    setFormulas(await learningResourceService.deleteCustomFormula(id));
    notify("Rumus kustom dihapus dari Pustaka Rumus.");
  };

  const createVideo = async (input: NewVideoInput): Promise<boolean> => {
    const res = await learningResourceService.addCustomVideo(input);
    if (!res.success || !res.data) {
      setFeedback(null);
      setErrorMsg(res.error ?? "Gagal menambahkan video.");
      return false;
    }
    setVideos(res.data);
    notify("Video belajar baru ditambahkan & langsung tampil di Pustaka Video.");
    return true;
  };

  const removeVideo = async (id: string) => {
    setVideos(await learningResourceService.deleteCustomVideo(id));
    notify("Video kustom dihapus dari Pustaka Video.");
  };

  const createQuiz = async (input: NewQuizPackageInput) => {
    setQuizzes(await adminService.addQuizPackage(input));
    notify("Paket kuis TKA baru berhasil ditambahkan.");
  };

  const toggleQuiz = async (id: string) => {
    setQuizzes(await adminService.toggleQuizStatus(id));
  };

  const removeQuiz = async (id: string) => {
    setQuizzes(await adminService.deleteQuizPackage(id));
    notify("Paket kuis berhasil dihapus.");
  };

  const studentCount = users.filter((u) => u.role === "student").length;
  const activeQuizCount = quizzes.filter((q) => q.status === "Aktif").length;
  const classOverall = calculateOverallStats(classHistory);
  const classMastery = calculateSubjectMastery(classHistory);
  const remedialTopics = detectWeakTopics(classHistory);

  return {
    activeTab,
    users,
    formulas,
    videos,
    quizzes,
    studentCount,
    activeQuizCount,
    classOverall,
    classMastery,
    remedialTopics,
    feedback,
    errorMsg,
    setActiveTab,
    removeStudent,
    createFormula,
    removeFormula,
    createVideo,
    removeVideo,
    createQuiz,
    toggleQuiz,
    removeQuiz,
  };
}
